/**
 * 面板无缝导航共享模块（home.ts / notes.ts 共用）。
 *
 * 所有"字母页面"（Notes / Projects / Works / About）共享同一个磨砂底板
 * （#notesPanel）与同一个内容容器（#notesShell + data-notes-region 区域约定）。
 * 页面内部状态切换通过 fetch 目标页 HTML → 提取 #notesShell 各区域 → 原位替换，
 * 与 W → Notes 的原站行为一致。
 *
 * 本模块只导出函数与常量，不执行 DOM 查询（无副作用），供两个脚本各自打包内联。
 */

/** Notes 工作台的三个状态（三栏）；其余为两栏页面状态。标签已并进 archive，没有 tags 状态 */
export const NOTES_STATES = ['home', 'article', 'archive'] as const;
export type PanelStateName = (typeof NOTES_STATES)[number] | 'projects' | 'works' | 'about';

/** 字母 → 面板页面路径（站内绝对路径，不含 base；url() 会补 base 前缀） */
export const PAGE_TARGETS: Record<string, string> = {
  w: '/notes/',
  a: '/projects/',
  r: '/works/',
  m: '/about/',
};

/** 站点 base（子路径部署时由 ASTRO_BASE 提供，如 /izwarm/；本地为空） */
const siteBase = import.meta.env.BASE_URL.replace(/\/$/, '');

/** 从当前 URL 推断面板字母（w/a/r/m）；非面板路径默认 w */
export function currentPageKey(): 'w' | 'a' | 'r' | 'm' {
  const path = location.pathname;
  const rel = siteBase && path.startsWith(siteBase) ? path.slice(siteBase.length) : path;
  if (rel.startsWith('/notes')) return 'w';
  if (rel.startsWith('/projects')) return 'a';
  if (rel.startsWith('/works')) return 'r';
  if (rel.startsWith('/about')) return 'm';
  return 'w';
}

/** 面板页面路径判断（含 base 前缀）；否则视为主页等非面板路径 */
export function isPanelPath(path: string): boolean {
  const rel = siteBase && path.startsWith(siteBase) ? path.slice(siteBase.length) : path;
  return (
    rel.startsWith('/notes') ||
    rel.startsWith('/projects') ||
    rel.startsWith('/works') ||
    rel.startsWith('/about')
  );
}

// ---------- 大纲滚动高亮（替换后重新初始化） ----------
let tocObserver: IntersectionObserver | null = null;
let activeHeadingId = '';

/** 窄屏断点，与 notes.css / home.css 的 @media (max-width: 900px) 保持一致 */
export const NARROW_MAX = 900;

export function isNarrowLayout(): boolean {
  return window.innerWidth <= NARROW_MAX;
}

/**
 * 文章侧栏的两个折叠面板（大纲 / 同系列）：
 * 手机端默认收起，正文不再被"通篇只用 # 分节"的长笔记目录推到屏幕之外；
 * 桌面端始终展开（并取消 summary 的折叠行为），电脑端体验与改造前一致。
 */
export function syncArticleFolds(): void {
  const narrow = isNarrowLayout();
  document.querySelectorAll<HTMLDetailsElement>('details.notes-fold').forEach((fold) => {
    fold.open = !narrow;
  });
}

// ---------- 习题答案折叠块（<details class="answer">）----------
/**
 * 找出正文里的"答案"折叠块。
 * 1. 首选 <details class="answer">（vault 侧的统一写法）；
 * 2. 万一日后换了渲染器、class 被剥掉，退回 summary 文本恰为「答案」的 details ——
 *    笔记本身的写法没变，只是属性丢了，不该整篇失去"展开全部"。
 * 只认 details 的直接子 summary：嵌套 details 时不会把外层误判成答案块。
 */
function collectAnswerFolds(): HTMLDetailsElement[] {
  const marked = Array.from(document.querySelectorAll<HTMLDetailsElement>('details.answer'));
  if (marked.length > 0) return marked;
  return Array.from(document.querySelectorAll<HTMLDetailsElement>('.article-body details')).filter(
    (fold) => {
      const summary = fold.querySelector(':scope > summary');
      return summary !== null && (summary.textContent ?? '').trim() === '答案';
    }
  );
}

/**
 * 「展开全部答案 / 收起全部答案」按钮。
 *
 * 单个答案块的展开/收起完全交给浏览器原生 <details>：这里不 preventDefault、
 * 不代管 open，只写按钮点击与按钮文案。
 *
 * 和 initCodeCopy 一样在每次面板换页后重跑：按钮随 [data-notes-region] 的内容被整体
 * 替换，绑在旧节点上的监听会一起消失，所以每次都得重新查一次。
 */
export function initAnswerFolds(): void {
  const button = document.querySelector<HTMLButtonElement>('[data-answer-toggle]');
  if (!button) return;
  const folds = collectAnswerFolds();
  if (folds.length === 0) {
    // 该篇没有答案块（如第 5 章只有题目）：整条工具栏不出现，不留空占位。
    // 服务端已经按正文判过一次，这里是渲染器剥 class 时的兜底。
    button.closest('.answer-toolbar')?.remove();
    return;
  }
  const label = button.querySelector<HTMLElement>('[data-answer-toggle-label]');
  const count = button.querySelector<HTMLElement>('[data-answer-toggle-count]');
  if (count) count.textContent = `${folds.length} 题`;

  const sync = (): void => {
    const allOpen = folds.every((fold) => fold.open);
    button.setAttribute('aria-expanded', allOpen ? 'true' : 'false');
    if (label) label.textContent = allOpen ? '收起全部答案' : '展开全部答案';
  };

  button.addEventListener('click', () => {
    const open = !folds.every((fold) => fold.open);
    folds.forEach((fold) => {
      fold.open = open;
    });
    sync();
  });

  // 用户自己点开/收起单个块后，按钮文案也得跟着回到正确状态。
  // details 的 toggle 事件不冒泡，但捕获阶段照样会经过祖先，所以在正文上挂一次即可。
  button
    .closest('.article')
    ?.querySelector('.article-body')
    ?.addEventListener('toggle', sync, true);
  sync();
}

/**
 * 「跟随文章」：大纲面板自己滚动，把当前项送到面板垂直居中的位置。
 *
 * 只滚 .notes-toc-wrap 这一层，不动页面：桌面端大纲是 46vh 的独立滚动区，
 * 正文在 .notes-main 里滚，两者互不干扰；手机端这层是 max-height:none / overflow:visible，
 * 整页在滚，此时若再去改滚动位置就会和用户翻正文抢滚动条，所以没有可滚区间就直接退出。
 */
function followToc(link: HTMLAnchorElement): void {
  const wrap = link.closest<HTMLElement>('.notes-toc-wrap');
  if (!wrap) return;
  if (wrap.scrollHeight - wrap.clientHeight < 1) return;
  const rect = link.getBoundingClientRect();
  // 所在分支被手动收起时元素没有盒子（rect 全 0）：看不见也就不必跟随
  if (rect.height === 0) return;

  // 用「相对面板内容顶部的偏移」算目标，而不是直接用 rect.top：
  // 平滑滚动动画进行中 rect 一直在变，但 (元素 top - 面板 top) + scrollTop 是不变量，
  // 于是连续换章节时每次都从当前真实位置继续，不会越滚越偏。
  const offsetInWrap = rect.top - wrap.getBoundingClientRect().top + wrap.scrollTop;
  const max = wrap.scrollHeight - wrap.clientHeight;
  const target = Math.max(0, Math.min(max, offsetInWrap - (wrap.clientHeight - rect.height) / 2));
  if (Math.abs(target - wrap.scrollTop) < 1) return;
  // 跟随是装饰性动效，关掉系统动效的用户直接跳到位
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  wrap.scrollTo({ top: target, behavior: reduce ? 'auto' : 'smooth' });
}

function setActiveHeading(id: string): void {
  if (!id || id === activeHeadingId) return;
  activeHeadingId = id;
  document.querySelector<HTMLAnchorElement>('.notes-toc a.active')?.classList.remove('active');
  const link = document.querySelector<HTMLAnchorElement>(`.notes-toc a[href="#${CSS.escape(id)}"]`);
  if (!link) return;
  link.classList.add('active');
  followToc(link);
}

/**
 * 首次进入 / SPA 换页后先按当前阅读位置定一次高亮。
 * 观察器只在标题"进出那条 15%~30% 的带子"时才回调：刚打开文章时第一个标题往往
 * 正好落在带子下方，于是大纲一片空白，看着像没生效。这里按"已经滚过参考线的最后一个
 * 标题"补一次，等于把观察器的稳态结果直接摆出来。
 */
function primeActiveHeading(headings: HTMLElement[]): void {
  // 整篇都在一屏里时没有"当前章节"可言，保持空白（不硬点一个）
  const scroller = headings[0].closest<HTMLElement>('.notes-main');
  const overflowY = scroller ? getComputedStyle(scroller).overflowY : '';
  const panelScrolls =
    !!scroller && (overflowY === 'auto' || overflowY === 'scroll') && scroller.scrollHeight > scroller.clientHeight + 4;
  const pageScrolls = document.documentElement.scrollHeight > window.innerHeight + 4;
  if (!panelScrolls && !pageScrolls) return;

  const line = window.innerHeight * 0.3;
  let current: HTMLElement | null = null;
  for (const heading of headings) {
    if (heading.getBoundingClientRect().top > line) break;
    current = heading;
  }
  if (current) setActiveHeading(current.id);
}

export function initToc(): void {
  tocObserver?.disconnect();
  tocObserver = null;
  activeHeadingId = '';
  const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.notes-toc a'));
  if (links.length === 0 || !('IntersectionObserver' in window)) return;
  const headings = links
    .map((a) => document.getElementById(a.getAttribute('href')?.slice(1) ?? ''))
    .filter((el): el is HTMLElement => el !== null);
  if (headings.length === 0) return;
  tocObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      const current = visible[0];
      if (!current) return;
      setActiveHeading(current.target.id);
    },
    { rootMargin: '-15% 0px -70% 0px' }
  );
  headings.forEach((h) => tocObserver?.observe(h));
  primeActiveHeading(headings);
}

/**
 * 大纲里的公式：标题在构建期只剩拍平的纯文本（headings[].text 里 $\varphi$ 是 φ、
 * 行内代码还带着反引号），所以这里直接把正文标题节点克隆进目录 —— 公式、行内代码、
 * 加粗全部原样保留，也不用在网站侧再实现一遍 github-slugger 的 id 规则。
 *
 * 克隆来的公式只有 .katex-html（构建时 output:'html'，没有 MathML 副本），
 * 而它整段带 aria-hidden，读屏会一个字都读不到，因此把拍平文本留在 aria-label 上。
 */
export function initTocMath(): void {
  document.querySelectorAll<HTMLAnchorElement>('.notes-toc a').forEach((link) => {
    // 已经换过的不再处理：拍平文本只剩 "A 和 φ"，再克隆一次只会把 aria-label 弄糙
    if (link.dataset.math === '1') return;
    const heading = document.getElementById(link.getAttribute('href')?.slice(1) ?? '');
    if (!heading || heading.querySelector('.katex') === null) return;
    const flat = link.textContent ?? '';
    // 标题里现在还夹着一枚折叠按钮（rehype-section-fold 注入）：它是空的，
    // 但克隆进目录会多出一个点不动的按钮，先摘掉
    const cloned = Array.from(heading.childNodes, (child) => child.cloneNode(true) as ChildNode).filter(
      (node) => !(node instanceof HTMLElement && node.classList.contains('art-sec-toggle'))
    );
    // 标题里的链接/图片不该跟着进目录（链接套链接是非法结构，图会撑破侧栏）
    cloned.forEach((node) => {
      if (!(node instanceof HTMLElement)) return;
      node.querySelectorAll('a').forEach((a) => a.replaceWith(...Array.from(a.childNodes)));
      node.querySelectorAll('img').forEach((img) => img.remove());
    });
    link.replaceChildren(...cloned);
    link.dataset.math = '1';
    link.setAttribute('aria-label', flat);
  });
}

// ---------- 正文分节的展开 / 收起（结构见 lib/rehype-section-fold.mjs） ----------
/**
 * 折起 / 摊开一节。状态只有一个 class（is-collapsed），动画全在 CSS 里
 * （grid-template-rows 1fr ↔ 0fr + 淡出），这里不写内联样式、不测高度。
 *
 * 按钮是标题的第一个子节点，用 :scope 限定在"本节自己的标题"上：
 * 不加 :scope 的话，收起的会是后代分节里的第一枚按钮。
 */
export function setSectionCollapsed(section: HTMLElement, collapsed: boolean): void {
  section.classList.toggle('is-collapsed', collapsed);
  const toggle = section.querySelector<HTMLButtonElement>(
    ':scope > :is(h1, h2, h3, h4, h5, h6) > .art-sec-toggle'
  );
  if (!toggle) return;
  toggle.setAttribute('aria-expanded', collapsed ? 'false' : 'true');
  toggle.setAttribute('aria-label', collapsed ? '展开本节' : '收起本节');
}

/**
 * 摊开 el 所在的整条分节链（大纲 / 锚点跳到折叠节里的标题时用）。
 *
 * instant=true 时这一下不播动画：跳转要的是"最终位置"，动画期间布局一直在变，
 * 平滑滚动会瞄着中途的位置落下去，滚完还差一截。
 */
export function expandSectionsTo(el: Element | null, instant = false): void {
  const chain: HTMLElement[] = [];
  for (let node = el?.closest<HTMLElement>('.art-sec') ?? null; node; ) {
    chain.push(node);
    node = node.parentElement?.closest<HTMLElement>('.art-sec') ?? null;
  }
  const folded = chain.filter((section) => section.classList.contains('is-collapsed'));
  if (folded.length === 0) return;
  if (instant) folded.forEach((section) => section.classList.add('is-instant'));
  folded.forEach((section) => setSectionCollapsed(section, false));
  if (!instant) return;
  // 过渡是"当前样式"上的属性，加 class 后要先把这一帧的无过渡状态落实，再放开，
  // 否则这一节接下来的手动收起会一起失去动画
  void document.body.offsetWidth;
  requestAnimationFrame(() => {
    folded.forEach((section) => section.classList.remove('is-instant'));
  });
}

// ---------- 代码块 / 公式复制按钮（替换后重新初始化） ----------
/** execCommand 兜底：Clipboard API 只在安全上下文里存在（虚拟主机是 http） */
function fallbackCopy(text: string): boolean {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    /* 复制失败不阻断交互 */
  }
  ta.remove();
  return ok;
}

/**
 * 复制文本到剪贴板。
 * 优先 Clipboard API（要求安全上下文：https 或 localhost）；站点在
 * http://www.izwarm.top 上是非安全上下文，navigator.clipboard 直接是 undefined，
 * 所以 execCommand 这条兜底不能删。
 */
export function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text).then(
      () => true,
      () => fallbackCopy(text)
    );
  }
  return Promise.resolve(fallbackCopy(text));
}

function attachCopyButton(container: HTMLElement, label: string, getText: () => string): void {
  if (container.querySelector(':scope > .code-copy')) return;
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'code-copy';
  btn.title = label;
  btn.setAttribute('aria-label', label);
  const icon = document.createElement('img');
  icon.src = `${siteBase}/media/icons/copy.svg`;
  icon.alt = '';
  icon.width = 15;
  icon.height = 15;
  btn.appendChild(icon);
  btn.addEventListener('click', () => {
    const done = () => {
      btn.classList.add('copied');
      icon.src = `${siteBase}/media/icons/circled-check.svg`;
      setTimeout(() => {
        btn.classList.remove('copied');
        icon.src = `${siteBase}/media/icons/copy.svg`;
      }, 1400);
    };
    void copyText(getText()).then(done);
  });
  container.appendChild(btn);
}

export function initCodeCopy(): void {
  // 代码块：复制代码文本
  document.querySelectorAll<HTMLElement>('.article-body pre').forEach((pre) => {
    attachCopyButton(pre, '复制代码', () => pre.querySelector('code')?.innerText ?? pre.innerText);
  });
  // 行间公式：复制 LaTeX 源码（data-latex 由 rehype-math-latex 注入）
  document.querySelectorAll<HTMLElement>('.article-body .math-block').forEach((block) => {
    attachCopyButton(block, '复制公式', () => block.getAttribute('data-latex') ?? block.innerText);
  });
}

// ---------- 面板内容无缝替换 ----------
/**
 * 目标页 HTML 预取缓存：悬停链接时先取，点击时直接命中。
 * 上限 3 页（长笔记单页可达数 MB，不能无限堆积）。
 * 内容会随同步/部署变化，所以条目只在 1 分钟内算有效；超过就重新向 CDN
 * 验证一次，免得一个开着的标签页永远停在旧首页 / 旧归档。
 */
interface CachedPage {
  html: string;
  at: number;
}
const pageCache = new Map<string, CachedPage>();
const inflight = new Map<string, Promise<string>>();
const CACHE_LIMIT = 3;
const CACHE_TTL_MS = 60_000;
/** 面板导航序号：用于丢弃被后续点击取代的过期响应 */
let navSeq = 0;

function storePage(url: string, html: string): void {
  pageCache.set(url, { html, at: Date.now() });
  while (pageCache.size > CACHE_LIMIT) {
    const oldest = pageCache.keys().next().value;
    if (oldest === undefined) break;
    pageCache.delete(oldest);
  }
}

function hasFreshPage(url: string): boolean {
  const cached = pageCache.get(url);
  return cached !== undefined && Date.now() - cached.at < CACHE_TTL_MS;
}

async function loadHtml(url: string): Promise<string> {
  if (hasFreshPage(url)) return pageCache.get(url)!.html;
  if (pageCache.has(url)) pageCache.delete(url); // 过期副本：重新向源站验证
  const running = inflight.get(url);
  if (running) return running;
  // 虚拟主机的 CDN 会把 HTML 当成静态文件长期缓存：不重新验证的话，
  // 文章已经同步/发布，首页与 Archive 仍会拿到上次缓存的旧列表（新文章 URL
  // 是新的、不受影响，所以表现为“文章页能打开，但主页/归档里没有”）。
  // no-cache 不是绕过缓存，而是要求 CDN/浏览器拿旧副本去源站验证一次，
  // 源站有新内容就立刻换新；短时效的 pageCache 仍负责悬停预取后的秒开。
  const task = fetch(url, { cache: 'no-cache' }).then(async (res) => {
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();
    storePage(url, html);
    return html;
  });
  inflight.set(url, task);
  try {
    return await task;
  } finally {
    inflight.delete(url);
  }
}

/** 悬停预取：失败静默（点击时会重新请求并按老逻辑降级整页跳转） */
export function prefetchPage(url: string): void {
  if (hasFreshPage(url) || inflight.has(url)) return;
  void loadHtml(url).catch(() => undefined);
}

export interface PanelNavOptions {
  /** 点击导航：不等网络，先切布局 + 摆骨架，正文到了再替换 */
  immediate?: boolean;
  /** 骨架卡片上的标题（取被点击链接的文本），让"立刻出现"的底板是正确的文章 */
  title?: string;
}

function isNotesState(state: string): boolean {
  return (NOTES_STATES as readonly string[]).includes(state);
}

/** 由 URL 推断目标面板状态（含 base 前缀），用于点击后立即切布局 */
export function stateFromPath(url: string): string {
  const path = url.split(/[?#]/)[0];
  const rel = siteBase && path.startsWith(siteBase) ? path.slice(siteBase.length) : path;
  const seg = rel.split('/').filter(Boolean);
  if (seg[0] === 'notes') {
    if (seg.length <= 1) return 'home';
    if (seg[1] === 'archive') return 'archive';
    return 'article';
  }
  if (seg[0] === 'projects' || seg[0] === 'works' || seg[0] === 'about') return seg[0];
  return 'home';
}

function escapeHtml(text: string): string {
  return text.replace(/[&<>"']/g, (c) =>
    c === '&' ? '&amp;' : c === '<' ? '&lt;' : c === '>' ? '&gt;' : c === '"' ? '&quot;' : '&#39;'
  );
}

/** 骨架行：宽度错落，视觉上更像正文而不是条码 */
const LINE_WIDTHS = [96, 88, 92, 74, 90, 62, 94, 85, 70, 91, 80, 58];
function skeletonLines(count: number, offset = 0): string {
  return Array.from(
    { length: count },
    (_, i) =>
      `<span class="notes-skeleton-line" style="width:${LINE_WIDTHS[(i + offset) % LINE_WIDTHS.length]}%"></span>`
  ).join('');
}

/** 目标页 HTML 未到时的占位：文章卡先出现，正文后填 */
function skeletonMarkup(state: string, title: string): string {
  if (state === 'article') {
    return (
      '<article class="article notes-skeleton" aria-busy="true" aria-live="polite">' +
      `<h1 class="notes-skeleton-title">${escapeHtml(title) || '文章'}</h1>` +
      '<div class="notes-skeleton-chips"><span></span><span></span><span></span></div>' +
      `<div class="notes-skeleton-body">${skeletonLines(9)}</div>` +
      '<p class="notes-skeleton-hint">正在加载正文…</p>' +
      '</article>'
    );
  }
  return `<p class="notes-skeleton-hint notes-skeleton-standalone" aria-busy="true">正在加载…</p>`;
}

function leftSkeletonMarkup(): string {
  return (
    '<div class="notes-sidebar notes-skeleton">' +
    '<section class="notes-toc-wrap">' +
    '<h2 class="notes-section-label">大纲</h2>' +
    `<div class="notes-skeleton-body">${skeletonLines(8)}</div>` +
    '</section>' +
    '<section class="notes-series-wrap">' +
    '<h2 class="notes-section-label">同系列</h2>' +
    `<div class="notes-skeleton-body">${skeletonLines(3, 4)}</div>` +
    '</section>' +
    '</div>'
  );
}

/** 点击后立刻把底板摆好（布局 + 骨架 + 卡片展开动画），不等 fetch */
function showSkeleton(shellEl: HTMLElement, state: string, title: string): void {
  const main = shellEl.querySelector<HTMLElement>('[data-notes-region="main"]');
  if (!main) return;
  shellEl.dataset.notesState = state;
  shellEl.classList.toggle('is-page', !isNotesState(state));
  main.innerHTML = skeletonMarkup(state, title);
  main.scrollTop = 0;
  if (state === 'article') {
    const left = shellEl.querySelector<HTMLElement>('[data-notes-region="left"]');
    if (left) {
      left.innerHTML = leftSkeletonMarkup();
      left.scrollTop = 0;
      left.classList.remove('notes-left-fade');
    }
    main.classList.add('notes-swap-in');
    main.addEventListener('animationend', () => main.classList.remove('notes-swap-in'), { once: true });
  }
}

/** 把解析好的目标页原位替换进底板；返回是否替换成功 */
async function swapPanel(
  shellEl: HTMLElement,
  doc: Document,
  opts: { grow: boolean; prevState: string }
): Promise<boolean> {
  const next = doc.getElementById('notesShell');
  const currentMain = shellEl.querySelector<HTMLElement>('[data-notes-region="main"]');
  const nextMain = next?.querySelector<HTMLElement>('[data-notes-region="main"]');
  const currentLeft = shellEl.querySelector<HTMLElement>('[data-notes-region="left"]');
  const nextLeft = next?.querySelector<HTMLElement>('[data-notes-region="left"]');
  const currentRail = shellEl.querySelector<HTMLElement>('[data-notes-region="rail"]');
  const nextRail = next?.querySelector<HTMLElement>('[data-notes-region="rail"]');
  if (!next || !currentMain || !nextMain || !currentRail || !nextRail) return false;

  // 必须是「换页前」的状态：showSkeleton 为了切布局会提前把 dataset.notesState 改成
  // 目标状态，这里再读就会读到目标值，于是 currentState === nextState，
  // bothShared 误判为真 → 左栏不替换 —— 从文章回笔记时下方栏位仍是文章的大纲/同系列。
  // 手机上没有 hover 预取（alreadyFetched 恒为 false），showSkeleton 必然执行，
  // 所以这个 bug 在手机上是「经常」，在桌面上偶尔。
  const currentState = opts.prevState;
  const nextState = next.dataset.notesState ?? '';

  // 左栏是否替换：Notes 的 Home / Archive / Tags 共享左栏，切换时不替换；
  // 跨越文章边界（article ↔ 其他）或两栏页面 ↔ Notes 时左栏结构不同，必须替换
  const currentIsPage = !isNotesState(currentState);
  const nextIsPage = !isNotesState(nextState);
  const bothShared = !currentIsPage && !nextIsPage && currentState !== 'article' && nextState !== 'article';
  const leftWillSwap = !bothShared;

  currentMain.classList.add('notes-swap-out');
  if (leftWillSwap && currentLeft) currentLeft.classList.add('notes-left-fade');
  await new Promise((resolve) => setTimeout(resolve, 160));

  // 直接搬运已解析文档里的节点：长笔记（数 MB HTML）避免 innerHTML 二次解析
  currentMain.replaceChildren(...Array.from(nextMain.childNodes));
  currentRail.replaceChildren(...Array.from(nextRail.childNodes));

  if (leftWillSwap && currentLeft && nextLeft) {
    currentLeft.replaceChildren(...Array.from(nextLeft.childNodes));
    currentLeft.scrollTop = 0;
    void currentLeft.offsetWidth; // 强制重排，让移除 fade 类后执行淡入过渡
    currentLeft.classList.remove('notes-left-fade');
  }

  shellEl.dataset.notesState = nextState;
  shellEl.classList.toggle('is-page', nextIsPage);
  currentMain.scrollTop = 0;
  currentMain.classList.remove('notes-swap-out');

  // 进入文章时，中栏"卡片放大 + 正文淡入"，形成无缝扩张感
  // （骨架已播过展开动画时只做淡入，避免正文再缩一次）
  if (nextState === 'article' && opts.grow) {
    currentMain.classList.add('notes-swap-in');
    currentMain.addEventListener('animationend', () => currentMain.classList.remove('notes-swap-in'), {
      once: true,
    });
  }
  return true;
}

/**
 * fetch 目标面板页面，提取 #notesShell 各区域并原位替换当前底板内容。
 * - immediate：点击触发的导航，先切布局+骨架（底板立刻出现），正文到了再替换
 * - push=true 时 pushState 同步 URL（不做等待）；失败降级整页跳转
 */
export async function loadPageIntoPanel(
  url: string,
  push: boolean,
  opts: PanelNavOptions = {}
): Promise<void> {
  const shellEl = document.getElementById('notesShell');
  if (!shellEl) return;
  // 导航序号：长笔记加载期间用户又点了一篇时，先返回的旧响应不得覆盖新页面
  const seq = ++navSeq;
  // 换页前的真实状态：必须在 showSkeleton 之前取（它会提前改写 dataset.notesState）
  const prevState = shellEl.dataset.notesState ?? '';
  const alreadyFetched = hasFreshPage(url);
  if (opts.immediate && !alreadyFetched) showSkeleton(shellEl, stateFromPath(url), opts.title ?? '');
  if (push) history.pushState({}, '', url);

  let html: string;
  try {
    html = await loadHtml(url);
  } catch {
    if (seq === navSeq) window.location.href = url; // 网络/HTTP 失败：整页跳转兜底
    return;
  }
  if (seq !== navSeq) return;

  const doc = new DOMParser().parseFromString(html, 'text/html');
  const swapped = await swapPanel(shellEl, doc, { grow: !opts.immediate || alreadyFetched, prevState });
  if (!swapped) {
    if (seq === navSeq) window.location.href = url;
    return;
  }
  if (seq !== navSeq) return;

  if (doc.title) document.title = doc.title;
  // 换页完成：各 [data-notes-region] 的子节点已被整体替换（replaceChildren），
  // 挂在区域内部节点上的监听会随旧节点一起消失。这里广播一次，让依赖内部节点的
  // 交互重新绑定（系列树见 notes.ts 的 syncSeriesTree）。
  document.dispatchEvent(new CustomEvent('izwarm:panel-swap'));
  const hash = url.includes('#') ? url.slice(url.indexOf('#')) : '';
  initToc();
  initTocMath();
  initCodeCopy();
  syncArticleFolds();
  initAnswerFolds();
  if (hash) {
    const target = document.getElementById(hash.slice(1));
    if (target) {
      // 目标可能在收起的节里：先瞬时摊开沿路各节，再按最终位置滚过去
      expandSectionsTo(target, true);
      target.scrollIntoView({ block: 'start' });
    }
  }
}
