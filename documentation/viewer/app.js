const TABS = [
  {
    id: 'product',
    label: 'Product definition',
    test: (file) => file.kind === 'md' && file.path === 'problem-stament.md',
    order: ['problem-stament.md'],
  },
  {
    id: 'founder',
    label: 'Founder',
    test: (file) => file.kind === 'md' && file.path.startsWith('founder/'),
    order: [
      'founder/idea.md',
      'founder/pitch.md',
      'founder/pitch-v2.md',
      'founder/competitors.md',
      'founder/cfo.md',
      'founder/cfo-sources.md',
      'founder/test-offer.md',
    ],
  },
  {
    id: 'board',
    label: 'Board',
    test: (file) => file.kind === 'md' && (
      file.path === 'founder/board.md' || file.path.startsWith('founder/board/')
    ),
    order: [
      'founder/board.md',
      'founder/board/brief.md',
      'founder/board/offers.md',
      'founder/board/monopoly.md',
      'founder/board/product.md',
    ],
  },
  {
    id: 'panel',
    label: 'Buyer panel',
    test: (file) => file.kind === 'md' && file.path.startsWith('founder/panel/'),
    order: ['founder/panel/results.md'],
  },
  {
    id: 'panel-v2',
    label: 'Buyer panel v2',
    test: (file) => file.kind === 'md' && file.path.startsWith('founder/panel-v2/'),
    order: ['founder/panel-v2/results.md'],
  },
];

// Founder matches every founder file, so the narrower tabs are tested first.
const TEST_ORDER = ['product', 'board', 'panel-v2', 'panel', 'founder'];

const LABELS = {
  'problem-stament.md': 'Product definition',
  'founder/idea.md': 'Idea',
  'founder/pitch.md': 'Pitch',
  'founder/pitch-v2.md': 'Pitch v2',
  'founder/competitors.md': 'Competitors',
  'founder/cfo.md': 'CFO',
  'founder/cfo-sources.md': 'CFO sources',
  'founder/test-offer.md': 'Test offer',
  'founder/board.md': 'Verdict',
  'founder/board/brief.md': 'Brief',
  'founder/board/offers.md': 'Offers',
  'founder/board/monopoly.md': 'Monopoly',
  'founder/board/product.md': 'Product',
  'founder/panel/results.md': 'Results',
  'founder/panel-v2/results.md': 'Results',
};

const tabsEl = document.getElementById('tabs');
const docListEl = document.getElementById('doc-list');
const sectionListEl = document.getElementById('section-list');
const readEl = document.getElementById('read');
const pathEl = document.getElementById('current-path');
const docEl = document.getElementById('doc');

let files = [];
let currentPath = '';
let currentTab = 'product';
let shownKey = '';
let renderToken = 0;
let shapeStamp = '';
let openMtime = null;
let sectionObserver = null;

docEl.addEventListener('click', onArticleClick);
boot();

async function boot() {
  files = await fetchIndex();
  shapeStamp = stampShape(files);
  const spec = parseHash();
  const initial = files.some((file) => file.path === spec.path)
    ? spec.path
    : firstPath('product') || files[0]?.path || '';
  await openDocument(initial, {
    push: false,
    heading: spec.path === initial ? spec.heading : '',
  });
  window.addEventListener('popstate', onHistory);
  window.setInterval(poll, 3000);
}

async function poll() {
  let next;
  try {
    next = await fetchIndex();
  } catch {
    return;
  }
  const nextShape = stampShape(next);
  const previous = files.find((file) => file.path === currentPath);
  const updated = next.find((file) => file.path === currentPath);
  files = next;
  if (nextShape !== shapeStamp) {
    shapeStamp = nextShape;
    if (currentPath && !updated) {
      await openDocument(firstPath(currentTab) || files[0]?.path || '', { push: false });
      return;
    }
    paintTabs();
    paintDocList();
  }
  if (updated && previous && updated.mtimeMs !== openMtime) {
    const top = readEl.scrollTop;
    await fillCurrent({ keepScroll: top });
  }
}

function onHistory() {
  const spec = parseHash();
  if (`${spec.path}#${spec.heading}` === shownKey) return;
  if (!files.some((file) => file.path === spec.path)) return;
  openDocument(spec.path, { push: false, heading: spec.heading });
}

function selectTab(tabId) {
  currentTab = tabId;
  const inTab = ordered(filesFor(tabId), orderFor(tabId));
  paintTabs();
  paintDocList();
  if (!inTab.some((file) => file.path === currentPath)) {
    openDocument(inTab[0]?.path || '', { push: true });
  }
}

async function openDocument(filePath, { push, heading = '' } = {}) {
  if (!filePath) {
    currentPath = '';
    pathEl.textContent = '';
    docEl.replaceChildren();
    paintSectionList([]);
    return;
  }
  currentPath = filePath;
  currentTab = tabIdFor(filePath);
  shownKey = `${filePath}#${heading}`;
  writeHash(filePath, heading, push ? 'push' : 'replace');
  paintTabs();
  paintDocList();
  await fillCurrent({ heading });
}

async function fillCurrent({ heading = '', keepScroll = null } = {}) {
  const file = files.find((item) => item.path === currentPath);
  const token = ++renderToken;
  if (!file) {
    pathEl.textContent = currentPath;
    docEl.textContent = 'This file is no longer in documentation/.';
    paintSectionList([]);
    return;
  }
  pathEl.textContent = file.path;
  let text;
  try {
    const response = await fetch(rawUrl(file.path), { cache: 'no-store' });
    if (!response.ok) throw new Error('Missing file');
    text = await response.text();
  } catch {
    if (token !== renderToken) return;
    docEl.textContent = 'Could not read this file.';
    paintSectionList([]);
    return;
  }
  if (token !== renderToken) return;
  openMtime = file.mtimeMs;
  paintBody(text);
  if (heading) {
    const target = document.getElementById(heading);
    if (target) scrollIn(readEl, target);
  } else if (keepScroll !== null) {
    readEl.scrollTop = keepScroll;
  } else {
    readEl.scrollTop = 0;
  }
}

function paintBody(text) {
  docEl.replaceChildren();
  docEl.innerHTML = parseMarkdown(text);
  assignHeadingIds(docEl);
  rewriteLocalUrls(docEl, file.path);
  paintSectionList([...docEl.querySelectorAll('h2, h3')]);
}

function onArticleClick(event) {
  const link = event.target.closest('a');
  if (!link || !docEl.contains(link)) return;
  const href = link.getAttribute('href');
  if (!href || /^(https?:|mailto:)/.test(href)) return;
  if (href.startsWith('#')) {
    const target = document.getElementById(decodeURIComponent(href.slice(1)));
    if (!target) return;
    event.preventDefault();
    scrollIn(readEl, target);
    shownKey = `${currentPath}#${target.id}`;
    writeHash(currentPath, target.id, 'replace');
    markSection(target.id);
    return;
  }
  const clean = href.split('?')[0].split('#')[0];
  if (!/\.md$/i.test(clean)) return;
  event.preventDefault();
  const heading = href.includes('#') ? decodeURIComponent(href.split('#').pop()) : '';
  const next = resolveRelative(currentPath, clean);
  if (!files.some((file) => file.path === next)) return;
  openDocument(next, { push: true, heading });
}

function paintTabs() {
  const present = TABS.filter((tab) => filesFor(tab.id).length > 0);
  if (files.some((file) => tabIdFor(file.path) === 'other')) {
    present.push({ id: 'other', label: 'Other' });
  }
  tabsEl.replaceChildren();
  for (const tab of present) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = tab.label;
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-selected', tab.id === currentTab ? 'true' : 'false');
    button.addEventListener('click', () => selectTab(tab.id));
    tabsEl.append(button);
  }
}

function paintDocList() {
  const items = ordered(filesFor(currentTab), orderFor(currentTab));
  const labels = items.map((file) => groupLabel(parentDir(file.path), currentTab));
  const showGroups = new Set(labels).size > 1;
  docListEl.replaceChildren();
  let last = '';
  items.forEach((file, index) => {
    if (showGroups && labels[index] !== last) {
      const group = document.createElement('p');
      group.className = 'group';
      group.textContent = labels[index];
      docListEl.append(group);
      last = labels[index];
    }
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = fileLabel(file);
    button.title = file.path;
    button.setAttribute('aria-current', file.path === currentPath ? 'page' : 'false');
    button.addEventListener('click', () => openDocument(file.path, { push: true }));
    docListEl.append(button);
    if (file.path === currentPath) reveal(button);
  });
}

function paintSectionList(headings) {
  if (sectionObserver) sectionObserver.disconnect();
  sectionListEl.replaceChildren();
  if (!headings.length) {
    const note = document.createElement('p');
    note.className = 'empty';
    note.textContent = 'No sections in this file.';
    sectionListEl.append(note);
    return;
  }
  for (const heading of headings) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = heading.tagName === 'H3' ? 'h3' : 'h2';
    button.textContent = heading.textContent.trim();
    button.dataset.id = heading.id;
    button.addEventListener('click', () => {
      scrollIn(readEl, heading);
      shownKey = `${currentPath}#${heading.id}`;
      writeHash(currentPath, heading.id, 'replace');
      markSection(heading.id);
    });
    sectionListEl.append(button);
  }
  sectionObserver = new IntersectionObserver(onHeadingVisible, {
    root: readEl,
    rootMargin: '0px 0px -65% 0px',
    threshold: [0, 1],
  });
  for (const heading of headings) sectionObserver.observe(heading);
  markSection(headings[0].id);
}

function onHeadingVisible(entries) {
  const visible = entries
    .filter((entry) => entry.isIntersecting)
    .sort((a, b) => a.target.getBoundingClientRect().top - b.target.getBoundingClientRect().top);
  if (visible[0]) markSection(visible[0].target.id);
}

function scrollIn(container, el) {
  const delta = el.getBoundingClientRect().top - container.getBoundingClientRect().top;
  container.scrollTop += delta - 12;
}

function reveal(el) {
  const container = scrollParent(el);
  if (!container) return;
  const elBox = el.getBoundingClientRect();
  const box = container.getBoundingClientRect();
  if (elBox.top < box.top) container.scrollTop += elBox.top - box.top;
  else if (elBox.bottom > box.bottom) container.scrollTop += elBox.bottom - box.bottom;
  if (elBox.left < box.left) container.scrollLeft += elBox.left - box.left;
  else if (elBox.right > box.right) container.scrollLeft += elBox.right - box.right;
}

function scrollParent(el) {
  let node = el.parentElement;
  while (node && node !== document.body) {
    const style = getComputedStyle(node);
    const scrolls = /(auto|scroll)/.test(`${style.overflowX} ${style.overflowY}`);
    if (scrolls) return node;
    node = node.parentElement;
  }
  return null;
}

function markSection(id) {
  for (const button of sectionListEl.querySelectorAll('button')) {
    const on = button.dataset.id === id;
    button.setAttribute('aria-current', on ? 'true' : 'false');
    if (on) reveal(button);
  }
}

function parseMarkdown(text) {
  const api = globalThis.marked;
  if (!api || typeof api.parse !== 'function') {
    throw new Error('Markdown renderer did not load');
  }
  return api.parse(text);
}

function assignHeadingIds(root) {
  const seen = new Map();
  for (const heading of root.querySelectorAll('h1, h2, h3, h4, h5, h6')) {
    const base = slugify(heading.textContent) || 'section';
    const count = seen.get(base) || 0;
    seen.set(base, count + 1);
    heading.id = count === 0 ? base : `${base}-${count}`;
  }
}

function slugify(text) {
  return text
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function rewriteLocalUrls(root, filePath) {
  for (const image of root.querySelectorAll('img')) {
    const src = image.getAttribute('src');
    if (!src || /^(https?:|data:|\/)/.test(src)) continue;
    image.setAttribute('src', rawUrl(resolveRelative(filePath, src.split('?')[0])));
  }
}

function filesFor(tabId) {
  return files.filter((file) => tabIdFor(file.path) === tabId);
}

function tabIdFor(filePath) {
  const file = files.find((item) => item.path === filePath) || { path: filePath, kind: kindOf(filePath) };
  for (const id of TEST_ORDER) {
    const tab = TABS.find((item) => item.id === id);
    if (tab.test(file)) return tab.id;
  }
  return 'other';
}

function orderFor(tabId) {
  return TABS.find((tab) => tab.id === tabId)?.order || [];
}

function ordered(list, order) {
  const rank = new Map(order.map((filePath, index) => [filePath, index]));
  return list.slice().sort((a, b) => {
    const ra = rank.has(a.path) ? rank.get(a.path) : order.length;
    const rb = rank.has(b.path) ? rank.get(b.path) : order.length;
    if (ra !== rb) return ra - rb;
    const da = parentDir(a.path);
    const db = parentDir(b.path);
    if (da !== db) {
      if (db.startsWith(`${da}/`)) return -1;
      if (da.startsWith(`${db}/`)) return 1;
      const byDir = da.localeCompare(db, 'en');
      if (byDir !== 0) return byDir;
    }
    return a.path.localeCompare(b.path, 'en');
  });
}

function firstPath(tabId) {
  return ordered(filesFor(tabId), orderFor(tabId))[0]?.path || '';
}

function fileLabel(file) {
  if (LABELS[file.path]) return LABELS[file.path];
  const base = file.path.split('/').pop().replace(/\.[^.]+$/, '');
  if (/^P\d+$/.test(base)) return `Brief ${base}`;
  const text = base.replace(/[-_]/g, ' ');
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function groupLabel(dir, tabId) {
  if (dir.endsWith('/briefs')) return 'Briefs';
  if (tabId === 'board' && dir === 'founder') return 'Verdict';
  if (tabId === 'board' && dir === 'founder/board') return 'Memos';
  if ((tabId === 'panel' || tabId === 'panel-v2') && !dir.endsWith('/briefs')) return 'Summary';
  if (!dir) return 'Files';
  const name = dir.split('/').pop().replace(/[-_]/g, ' ');
  return name.charAt(0).toUpperCase() + name.slice(1);
}

function parentDir(filePath) {
  const index = filePath.lastIndexOf('/');
  return index === -1 ? '' : filePath.slice(0, index);
}

function kindOf() {
  return 'md';
}

function resolveRelative(fromFile, rel) {
  const base = fromFile.split('/').slice(0, -1);
  const stack = [...base];
  for (const part of rel.split('/')) {
    if (part === '..') stack.pop();
    else if (part !== '.' && part !== '') stack.push(part);
  }
  return stack.join('/');
}

function rawUrl(filePath) {
  return `/raw/${filePath.split('/').map(encodeURIComponent).join('/')}`;
}

function hashFor(filePath, heading) {
  const path = filePath.split('/').map(encodeURIComponent).join('/');
  return `#/${path}${heading ? `#${encodeURIComponent(heading)}` : ''}`;
}

function writeHash(filePath, heading, mode) {
  const next = hashFor(filePath, heading);
  if (location.hash === next) return;
  const url = `${location.pathname}${location.search}${next}`;
  if (mode === 'push') history.pushState(null, '', url);
  else history.replaceState(null, '', url);
}

function parseHash() {
  const raw = location.hash.replace(/^#/, '');
  const body = raw.startsWith('/') ? raw.slice(1) : raw;
  const splitAt = body.indexOf('#');
  const pathPart = splitAt === -1 ? body : body.slice(0, splitAt);
  const heading = splitAt === -1 ? '' : decodeURIComponent(body.slice(splitAt + 1));
  const path = pathPart.split('/').filter(Boolean).map(decodeURIComponent).join('/');
  return { path, heading };
}

async function fetchIndex() {
  const response = await fetch('/api/index', { cache: 'no-store' });
  if (!response.ok) throw new Error('Index failed');
  const data = await response.json();
  return data.files;
}

function stampShape(list) {
  return list.map((file) => `${file.path}:${file.kind}`).join('|');
}
