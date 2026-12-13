## Tools

- **uv** — Python package/tool manager (Homebrew). Use for installs.
- **`convert-documents-to-markdown` skill** — converts supported document formats to Markdown. Activate and follow this repository skill whenever a task needs the contents of a PDF, presentation, office document, spreadsheet, ebook, or CSV file. The skill uses `anydoc` and provides its current invocation and failure-handling guidance.
- **weasyprint** — the engine behind `build/pdf.py`, which is what you run: `python3 build/pdf.py output/tp-operating-model-vN.html`. The script already implements the recipe below, including the page-height search, so do not re-write it inline. The recipe and the layout gotchas are kept here because they explain what the script does and what to check in its output. Pure-Python, no browser/root dependency.
  - Install: `pip install weasyprint --break-system-packages`
  - **Recipe (binary-search the page height, then render):**
    ```python
    import weasyprint

    html_path = "output/tp-operating-model-vN.html"   # the already-built HTML
    pdf_path  = "output/tp-operating-model-vN.pdf"

    base = weasyprint.HTML(filename=html_path)

    def pages(height_px):
        css = weasyprint.CSS(string=f"""
            @page {{ size: 1064px {height_px}px; margin: 0; }}
            .toc {{ position: static; }}   /* sticky/scrolling TOC breaks on a fixed-size page */
        """)
        return len(base.render(stylesheets=[css]).pages)

    # find the shortest single-page height via binary search
    lo, hi = 1000, 60000
    assert pages(lo) > 1 and pages(hi) == 1, "widen the [lo, hi] bracket"
    while hi - lo > 20:
        mid = (lo + hi) // 2
        if pages(mid) == 1:
            hi = mid
        else:
            lo = mid
    height = hi + 80   # small safety buffer

    css = weasyprint.CSS(string=f"@page {{ size: 1064px {height}px; margin: 0; }} .toc {{ position: static; }}")
    base.write_pdf(pdf_path, stylesheets=[css])
    ```
  - **Bracket widened Aug 2026:** the old `hi = 32000` no longer brackets the document — the 10 Aug build needs ~40,600px and asserts out at 32000. Use `60000`, and widen again rather than lowering the assert if it ever fails.
  - **Why binary search instead of a fixed height:** content length changes between versions (new sections, longer tables), so a hardcoded page height either clips content or leaves a large blank tail. The search finds the tightest height that still renders as exactly 1 page, every time, without eyeballing it.
  - **Bug fixed (Jul 2026):** the loop body previously read `hi if pages(mid) == 1 else lo` (a no-op expression statement, not assigned to anything) followed by `lo, hi = (lo, mid) if pages(mid) != 1 else (lo, mid)` — both branches of that ternary evaluate to `(lo, mid)`, so `hi` collapsed to `mid` on every iteration regardless of the actual page count, converging on a height far too short (produced a `height≈1095` for a document that actually needed `≈24700`). `pdfinfo` still reported "Pages: 1" for the resulting file because weasyprint clips rather than errors — the page-count check alone did not catch it. Replaced with an explicit if/else. Caught while building `tp-operating-model-v26.pdf`; if a prior build's page height looks suspiciously small relative to its content length, it may have been produced by the buggy version — worth a visual re-check, not just a `pdfinfo` check.
  - **Width `1064px`** matches the HTML's `.wrapper{max-width:1000px}` plus its `32px` side padding — keep this in sync if the design system's wrapper width ever changes (`inputs/mrge Design System/`).
  - Sanity-check before delivering: `pdfinfo out.pdf | grep Pages` should print `1`; rasterize top/bottom with `pdftoppm -png -r 100` and spot-check visually (icons, tables, and the closing footer are the parts most likely to break silently).
  - **A `1` in `pdfinfo` only proves the page didn't overflow — it does not prove nothing overflows *within* the page.** Weasyprint will happily render a single tall page with broken internal components (see gotchas below) and still report `Pages: 1`. Tag-balance validation (open==close counts) and the page-count check are necessary but not sufficient — visually rasterize and read back several sections, not just top/bottom, before calling a build done. `pdftotext -layout` + `awk 'length($0)<6'` is a fast way to surface suspicious short/wrapped lines across the whole document without eyeballing every page.
  - **Known layout gotchas in this design system (check these specifically on every new build):**
    - **Circular step-number badges (`.step-n`) only reliably fit ~2 characters.** Single digits (`1`–`6`) and short codes (`L3`, `L4`, `L5`) fit fine. A compound label like `L1/L2` does not — it wraps inside the fixed-size circle and renders as illegible overlapping text (confirmed present in both v11 and v14 builds, in the L1/L2 step of what is now Section 04.2 — a pre-existing bug, not something introduced between those versions). Fix: either give combined levels their own non-circular badge variant, or split them into two stacked badges, or shrink the font specifically for that one badge — don't reuse the standard `.step-n` circle for anything longer than ~2 characters.
    - **`.check-row` (icon + multi-line text) must use `display:table`/`table-cell`, never `display:flex`.** Weasyprint's flexbox support duplicates/misplaces the icon when a flex row mixes a fixed-size icon span with a multi-line text block. Already fixed once (v8) — if a new check-row-style component is added anywhere, build it table-layout from the start rather than rediscovering this.
    - **Wide multi-column tables (RACI, KPI tables) need explicit sizing**, not just a responsive/auto layout: `table-layout:fixed`, a capped font-size (~8px for 9+ column tables), reduced cell padding, and a percentage width on the first column. Without this, wide tables either overflow the 1064px page width or get uncomfortably cramped without warning.
    - **Cards/roles/steps/mini-cards should keep `break-inside:avoid` even on a single-page build.** It matters less than in paginated output (no page boundary to split across), but a few of these components still rely on it interacting correctly with `grid`/`table` layout — removing it has caused regressions before. Leave it in the print stylesheet even though "print" here means "the one page," not "each of N pages."
    - **New visual components (tags/pills, badges, boxes) inherit fixed padding sized for short text.** A tag class built for a 6–10 character label (e.g. `TEAM RELEASE`, or the longer `CROSS-TEAM RELEASE` that replaced the old tier tags in Aug 2026) may not gracefully handle much longer text — check any new badge/tag/pill visually, don't assume the CSS is elastic.
- **One-Pager / Poster PDF — layout recipe.** A3 landscape (`@page { size: A3 landscape; margin: 10mm 11mm; }`), content in a single `<div class="cols">` using CSS multi-column layout: `column-count: 6; column-gap: 5mm;`. Each section is its own `.blk` card (`break-inside: avoid` — critical, otherwise a block splits mid-content across columns/pages) with a numbered badge header matching the section number, including the dotted sub-section numbers (`04.1`, `04.2`, `05.1`, `06.1`, `06.2`) — note that `03` is flat and carries no sub-section badges since the 10 Aug 2026 structure fix. Tuned type scale: body `7.5pt` / line-height `1.34`; block h2 (section titles) `8.4pt`; h3 (subheadings) `7.6pt`; table text `7.2pt`; header `h1` `16.5pt`. **Superseded from v33 onward** — content growth forced a reduction to body `7.3pt` / line-height `1.31` / table `7.0pt` / h2 `8.2pt` / h3 `7.4pt`, which is at its legibility limit; start from the v33 numbers, and if they no longer fit, tighten wording or restructure rather than shrinking further. **The original scale was reached empirically — column-count 7 at a smaller size leaves the page half-empty; column-count 5 at a larger size overflows to a second page. Start from these numbers, don't re-derive from scratch.** If content grows in a future version and it no longer fits: first tighten wording (this format is headline-facts-only, not prose), then as a last resort drop the font scale slightly — always re-verify with `pdfinfo | grep Pages` (must read `1`) before delivering, the same way as the full-detail PDF above. Condense per section: 1–2 sentence framing + the load-bearing facts as short bullets/tables (e.g. role name + one-line ownership, not the full role-card prose) — the point is a scannable reference, not a shrunk copy of the full document.
