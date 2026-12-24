(() => {
  'use strict';

  const kb = window.SYSTEM_LAB_KB;
  if (!kb || !Array.isArray(kb.blocks) || !kb.blocks.length) return;
  const DATA = kb.blocks;

  /* Акцентные цвета для блоков — светлые оттенки под тёмную тему */
  const COLORS = {
    teal: { accent: '#5eead4', soft: 'rgba(45,212,191,.16)', border: 'rgba(45,212,191,.38)' },
    blue: { accent: '#7dd3fc', soft: 'rgba(56,189,248,.16)', border: 'rgba(56,189,248,.38)' },
    amber: { accent: '#fcd34d', soft: 'rgba(245,158,11,.16)', border: 'rgba(245,158,11,.38)' },
    rose: { accent: '#fda4af', soft: 'rgba(244,63,94,.16)', border: 'rgba(244,63,94,.38)' },
    purple: { accent: '#c4b5fd', soft: 'rgba(139,92,246,.18)', border: 'rgba(167,139,250,.4)' },
    green: { accent: '#6ee7b7', soft: 'rgba(16,185,129,.16)', border: 'rgba(16,185,129,.38)' }
  };

  const PROG_KEY = 'system-lab-v2-progress-v1';
  const ACTIVE_KEY = 'system-lab-v2-block-v1';

  /* Старые id разделов → новые (для закладок и сохранённого активного раздела) */
  const ALIASES = {
    b1: 'prof', b2: 'req', b3: 'doc', b4: 'db', b5: 'api', b6: 'api', b7: 'api',
    b8: 'arch', b9: 'ai', b10: 'fin', b11: 'arch', b12: 'prof',
    bnet: 'api', bsec: 'sec', delivery: 'prof',
    'ai-solution': 'ais', 'ai-product': 'aip', sdd: 'sdd'
  };

  /* ID тем, у которых сменилось имя, но остались дополнительные вопросы из AI-расширения */
  const EXTRA_ALIASES = {
    '11-2': 'sdd-4'
  };

  const $ = selector => document.querySelector(selector);
  const esc = value => String(value).replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));
  const plural = (n, one, few, many) => {
    const mod10 = n % 10, mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return one;
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
    return many;
  };

  const topicsOf = block => Array.isArray(block.groups)
    ? block.groups.flatMap(group => group.topics || [])
    : (block.topics || []);

  const groupsOf = block => Array.isArray(block.groups) && block.groups.length
    ? block.groups
    : (block.topics && block.topics.length ? [{ id: `${block.id}-main`, title: '', desc: '', topics: block.topics }] : []);

  const blockById = new Map(DATA.map(block => [block.id, block]));
  const navEl = $('#topicNav');
  const mainEl = $('#main');
  const searchInput = $('#courseSearch');
  const searchResults = $('#searchResults');
  const searchStatus = $('#searchStatus');
  const clearSearchBtn = $('#clearSearch');

  /* Дополнительные вопросы из AI-расширения, привязанные к существующим id тем */
  const extraQuestions = window.SYSTEM_LAB_EXTRAS && window.SYSTEM_LAB_EXTRAS.questions;
  if (extraQuestions && typeof extraQuestions === 'object') {
    const extraByTopic = new Map();
    for (const [key, list] of Object.entries(extraQuestions)) {
      if (!Array.isArray(list) || !list.length) continue;
      const target = EXTRA_ALIASES[key] || key;
      if (!extraByTopic.has(target)) extraByTopic.set(target, []);
      extraByTopic.get(target).push(...list);
    }
    for (const block of DATA) {
      for (const topic of topicsOf(block)) {
        const add = extraByTopic.get(topic.id);
        if (add && add.length) {
          topic.questions = [...(topic.questions || []), ...add];
        }
      }
    }
  }

  /* Индекс тем: blockId/topicId → { block, group, topic } и соседи по разделу */
  const topicEntries = [];
  const topicByKey = new Map();
  const blockTopics = new Map();
  for (const block of DATA) {
    const list = [];
    for (const group of groupsOf(block)) {
      for (const topic of group.topics || []) {
        const entry = { block, group, topic };
        list.push(entry);
        topicEntries.push(entry);
        topicByKey.set(`${block.id}/${topic.id}`, entry);
      }
    }
    blockTopics.set(block.id, list);
  }

  function normalizeBlock(raw) {
    if (!raw) return null;
    if (blockById.has(raw)) return raw;
    const alias = ALIASES[raw];
    return alias && blockById.has(alias) ? alias : null;
  }

  /* Маршрут: #blockId — обзор раздела, #blockId/topicId — страница темы */
  function parseRoute(raw) {
    const clean = String(raw || '').replace(/^#/, '');
    if (!clean) return null;
    const parts = clean.split('/');
    const blockId = normalizeBlock(parts[0]);
    if (!blockId) return null;
    const topicId = parts.slice(1).join('/') || null;
    if (topicId && topicByKey.has(`${blockId}/${topicId}`)) return { blockId, topicId };
    return { blockId, topicId: null };
  }

  function loadRoute() {
    const fromHash = parseRoute(location.hash);
    if (fromHash) return fromHash;
    let saved = null;
    try { saved = localStorage.getItem(ACTIVE_KEY); } catch {}
    if (saved) {
      const route = String(saved).includes('/') ? parseRoute(saved) : parseRoute(normalizeBlock(saved));
      if (route) return route;
    }
    return { blockId: DATA[0].id, topicId: null };
  }

  let prog = loadProg();
  const openTopics = new Set();
  const openAnswers = new Set();
  const initial = loadRoute();
  let activeBlock = initial.blockId;
  let activeTopicId = initial.topicId;
  const expandedBlocks = new Set([activeBlock]);

  function loadProg() {
    try {
      const parsed = JSON.parse(localStorage.getItem(PROG_KEY) || '{}');
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch {
      return {};
    }
  }

  function saveProg() {
    try { localStorage.setItem(PROG_KEY, JSON.stringify(prog)); } catch {}
  }

  function routeHash() {
    return activeTopicId ? `#${activeBlock}/${activeTopicId}` : `#${activeBlock}`;
  }

  function saveActive() {
    try { localStorage.setItem(ACTIVE_KEY, activeTopicId ? `${activeBlock}/${activeTopicId}` : activeBlock); } catch {}
  }

  function syncHash(fromHistory) {
    const hash = routeHash();
    if (location.hash === hash) return;
    if (fromHistory) history.replaceState(null, '', hash);
    else history.pushState(null, '', hash);
  }

  function colorOf(block) {
    return COLORS[block.color] || COLORS.teal;
  }

  function blockStats(block) {
    const topics = topicsOf(block);
    const total = topics.length;
    const done = topics.filter(topic => !!prog[topic.id]).length;
    return { total, done, pct: total ? Math.round(done / total * 100) : 0 };
  }

  function overall() {
    const ids = DATA.flatMap(block => topicsOf(block).map(topic => topic.id));
    const total = ids.length;
    const done = ids.filter(id => !!prog[id]).length;
    return { total, done, left: total - done, pct: total ? Math.round(done / total * 100) : 0 };
  }

  function renderNavGroups(block) {
    return groupsOf(block).map(group => {
      const topics = group.topics || [];
      if (!topics.length) return '';
      return `<div class="nav-group">
        ${group.title ? `<div class="nav-group-title">${esc(group.title)}</div>` : ''}
        <ul class="nav-topic-list">
          ${topics.map(topic => {
            const done = !!prog[topic.id];
            const current = block.id === activeBlock && topic.id === activeTopicId;
            return `<li><button type="button" class="nav-topic${done ? ' done' : ''}" data-nav-block="${block.id}" data-nav-topic="${topic.id}"${current ? ' aria-current="true"' : ''}>
              <span class="nav-topic-dot" aria-hidden="true">${done ? '✓' : ''}</span>
              <span class="nav-topic-title">${esc(topic.title)}</span>
            </button></li>`;
          }).join('')}
        </ul>
      </div>`;
    }).join('');
  }

  function renderNav() {
    if (!navEl) return;
    const ov = overall();
    $('#ovPct').textContent = ov.pct + '%';
    $('#ovTotal').textContent = ov.total;
    $('#ovBar').style.width = ov.pct + '%';

    const prevScroll = navEl.scrollTop;
    navEl.innerHTML = DATA.map(block => {
      const c = colorOf(block);
      const st = blockStats(block);
      const active = block.id === activeBlock;
      const expanded = expandedBlocks.has(block.id);
      return `<div class="nav-section" style="--accent:${c.accent};--soft:${c.soft};--border:${c.border}">
        <div class="nav-row">
          <button type="button" class="nav-item" data-block="${block.id}" ${active ? 'aria-current="true"' : ''}>
            <span class="nav-icon" aria-hidden="true">${block.icon}</span>
            <span class="nav-text">
              <span class="nav-name">${esc(block.title)}</span>
              <span class="nav-bar" aria-hidden="true"><i style="width:${st.pct}%"></i></span>
            </span>
            <span class="nav-pct" aria-label="Пройдено ${st.pct}%">${st.pct}%</span>
          </button>
          <button type="button" class="nav-expand" data-expand="${block.id}" aria-expanded="${expanded}" aria-controls="navTopics-${block.id}" aria-label="${expanded ? 'Свернуть' : 'Раскрыть'} темы раздела «${esc(block.title)}»" title="${expanded ? 'Свернуть темы' : 'Раскрыть темы'}"><span aria-hidden="true">▾</span></button>
        </div>
        <div class="nav-topics" id="navTopics-${block.id}"${expanded ? '' : ' hidden'}>${renderNavGroups(block)}</div>
      </div>`;
    }).join('');
    navEl.scrollTop = prevScroll;
  }

  function renderQuestion(topic, qo, index) {
    const key = `${topic.id}-q${index}`;
    const isString = typeof qo === 'string';
    const question = isString ? qo : qo.q;
    const answer = !isString && qo.a ? qo.a : null;

    if (!answer) {
      return `<li class="q-item"><div class="q-row static"><span class="q-bullet" aria-hidden="true">?</span><span class="q-text">${question}</span></div></li>`;
    }

    const open = openAnswers.has(key);
    return `<li class="q-item${open ? ' open' : ''}" data-qkey="${key}">
      <button type="button" class="q-row" aria-expanded="${open}" data-action="answer">
        <span class="q-bullet" aria-hidden="true">?</span>
        <span class="q-text">${question}</span>
        <span class="q-toggle"><span class="q-toggle-text">${open ? 'скрыть' : 'ответ'}</span><span class="q-arrow" aria-hidden="true">▾</span></span>
      </button>
      <div class="q-ans" ${open ? '' : 'hidden'}>${answer}</div>
    </li>`;
  }

  function renderQuestions(topic) {
    const questions = topic.questions || [];
    if (!questions.length) return '';
    return `<div class="qlabel">Вопросы с собеседований</div><ul class="qlist">${questions.map((qo, index) => renderQuestion(topic, qo, index)).join('')}</ul>`;
  }

  function renderTasks(topic) {
    const tasks = topic.tasks || [];
    if (!tasks.length) return '';
    return `<div class="task-label">Практика</div><ul class="tasks-list">${tasks.map(task => `<li>${task}</li>`).join('')}</ul>`;
  }

  /* Карточка темы в обзоре раздела (быстрый просмотр + переход на страницу темы) */
  function renderTopic(topic, blockId) {
    const done = !!prog[topic.id];
    const open = openTopics.has(topic.id);
    const questions = topic.questions || [];
    const sub = done
      ? '✓ пройдено'
      : `${questions.length} ${plural(questions.length, 'вопрос', 'вопроса', 'вопросов')}`;

    return `<article class="topic-card${open ? ' open' : ''}${done ? ' done' : ''}" data-topic="${topic.id}">
      <div class="topic-head">
        <button type="button" class="topic-check" aria-pressed="${done}" aria-label="${done ? 'Снять отметку' : 'Отметить'} «${esc(topic.title)}»" data-action="check">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </button>
        <button type="button" class="topic-toggle" aria-expanded="${open}" aria-controls="body-${topic.id}" data-action="toggle">
          <span class="topic-text">
            <span class="topic-title">${esc(topic.title)}</span>
            <span class="topic-sub">${sub}</span>
          </span>
          <span class="topic-chev" aria-hidden="true">▾</span>
        </button>
        <button type="button" class="topic-open" data-action="open-topic" data-block="${blockId}" data-topic="${topic.id}" aria-label="Открыть страницу темы «${esc(topic.title)}»" title="Открыть страницу темы">→</button>
      </div>
      <div class="topic-body" id="body-${topic.id}" ${open ? '' : 'hidden'}>
        <div class="theory">${topic.theory || ''}</div>
        ${renderQuestions(topic)}
        ${renderTasks(topic)}
      </div>
    </article>`;
  }

  function renderGroups(block) {
    if (Array.isArray(block.groups)) {
      return `<div class="subsections">${block.groups.map(group => `
        <section class="sub-block" aria-labelledby="sub-${group.id}">
          ${group.title ? `<div class="sub-head">
            <h2 class="sub-title" id="sub-${group.id}">${esc(group.title)}</h2>
            ${group.desc ? `<p class="sub-desc">${esc(group.desc)}</p>` : ''}
          </div>` : ''}
          <div class="sub-topics">${(group.topics || []).map(topic => renderTopic(topic, block.id)).join('')}</div>
        </section>`).join('')}</div>`;
    }
    return `<div class="topics-main">${(block.topics || []).map(topic => renderTopic(topic, block.id)).join('')}</div>`;
  }

  function renderBlockOverview(block) {
    const c = colorOf(block);
    const st = blockStats(block);
    const ov = overall();
    document.title = `${block.title} · System Lab`;

    const stats = `<div class="stats-row">
      <div class="stat-card"><div class="stat-val accent-teal">${ov.pct}%</div><div class="stat-label">Общий прогресс</div></div>
      <div class="stat-card"><div class="stat-val">${ov.done}</div><div class="stat-label">Пройдено тем</div></div>
      <div class="stat-card"><div class="stat-val accent-rose">${ov.left}</div><div class="stat-label">Осталось</div></div>
      <div class="stat-card"><div class="stat-val">${DATA.length}</div><div class="stat-label">Разделов всего</div></div>
    </div>`;

    const hero = `<section class="block-hero" style="--accent:${c.accent};--soft:${c.soft};--border:${c.border}" aria-labelledby="blockTitle">
      <span class="block-badge">${block.icon} ${esc(block.tag)}</span>
      <h1 class="block-h1" id="blockTitle">${esc(block.title)}</h1>
      <p class="block-desc">${esc(block.desc)}</p>
      <div class="block-progress">
        <div class="prog-track" aria-hidden="true"><div class="prog-fill" style="width:${st.pct}%"></div></div>
        <span class="block-pct">${st.pct}%</span>
        <span class="block-done">${st.done} из ${st.total} ${plural(st.total, 'темы', 'тем', 'тем')}</span>
      </div>
    </section>`;

    mainEl.innerHTML = stats + hero + renderGroups(block) + `<p class="main-note">Тема открывается на отдельной странице — выбери её в списке разделов слева или нажми «→» в карточке. Карточку можно развернуть для быстрого просмотра, а отметка слева от заголовка засчитывает тему в прогресс.</p>`;
  }

  function renderTopicPage(entry) {
    const { block, group, topic } = entry;
    const c = colorOf(block);
    const done = !!prog[topic.id];
    const questions = topic.questions || [];
    const tasks = topic.tasks || [];
    const list = blockTopics.get(block.id) || [];
    const index = list.findIndex(item => item.topic.id === topic.id);
    const prev = index > 0 ? list[index - 1] : null;
    const next = index >= 0 && index < list.length - 1 ? list[index + 1] : null;
    document.title = `${topic.title} · ${block.title} · System Lab`;

    mainEl.innerHTML = `
      <nav class="topic-crumbs" aria-label="Навигация по разделу">
        <button type="button" class="crumb-back" data-action="to-block" data-block="${block.id}">← ${esc(block.title)}</button>
        ${group.title ? `<span class="crumb-sep" aria-hidden="true">/</span><span class="crumb-group">${esc(group.title)}</span>` : ''}
      </nav>
      <article class="topic-page" style="--accent:${c.accent};--soft:${c.soft};--border:${c.border}" data-topic-page="${topic.id}">
        <header class="topic-page-head">
          <span class="topic-page-badge">${block.icon} ${esc(block.title)}</span>
          <div class="topic-page-title-row">
            <button type="button" class="topic-check topic-page-check" aria-pressed="${done}" aria-label="${done ? 'Снять отметку' : 'Отметить'} «${esc(topic.title)}»" data-action="check">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </button>
            <h1 class="topic-page-title">${esc(topic.title)}</h1>
          </div>
          <p class="topic-page-meta">${done ? '✓ Тема пройдена' : `${questions.length} ${plural(questions.length, 'вопрос', 'вопроса', 'вопросов')}${tasks.length ? ` · ${tasks.length} ${plural(tasks.length, 'практика', 'практики', 'практик')}` : ''}`}</p>
        </header>
        <div class="topic-page-body">
          <div class="theory">${topic.theory || ''}</div>
          ${renderQuestions(topic)}
          ${renderTasks(topic)}
        </div>
        <footer class="topic-pager">
          ${prev ? `<button type="button" class="pager-btn" data-action="open-topic" data-block="${block.id}" data-topic="${prev.topic.id}"><small>← Предыдущая тема</small><span>${esc(prev.topic.title)}</span></button>` : '<span></span>'}
          ${next ? `<button type="button" class="pager-btn pager-next" data-action="open-topic" data-block="${block.id}" data-topic="${next.topic.id}"><small>Следующая тема →</small><span>${esc(next.topic.title)}</span></button>` : '<span></span>'}
        </footer>
      </article>
      <p class="main-note">Нажми на вопрос, чтобы увидеть разбор. Отметка слева от заголовка засчитывает тему в прогресс; прогресс сохраняется в этом браузере.</p>`;
  }

  function renderMain() {
    const block = blockById.get(activeBlock);
    if (!block) return;
    if (activeTopicId) {
      const entry = topicByKey.get(`${activeBlock}/${activeTopicId}`);
      if (entry) {
        renderTopicPage(entry);
        return;
      }
      activeTopicId = null;
    }
    renderBlockOverview(block);
  }

  function focusInNav(selector) {
    if (!selector) return;
    const el = navEl.querySelector(selector);
    if (el) el.focus({ preventScroll: true });
  }

  function scrollToContent() {
    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const narrow = window.matchMedia && window.matchMedia('(max-width: 860px)').matches;
    if (narrow && mainEl) {
      mainEl.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  }

  function selectBlock(id, opts = {}) {
    const normalized = normalizeBlock(id);
    if (!normalized) return;
    const wasInNav = navEl && navEl.contains(document.activeElement);
    activeBlock = normalized;
    activeTopicId = null;
    expandedBlocks.add(activeBlock);
    saveActive();
    syncHash(opts.fromHistory);
    renderNav();
    renderMain();
    if (wasInNav) focusInNav(`.nav-item[data-block="${activeBlock}"]`);
    if (!opts.fromHistory) scrollToContent();
  }

  function selectTopic(blockId, topicId, opts = {}) {
    const normalized = normalizeBlock(blockId);
    if (!normalized || !topicByKey.has(`${normalized}/${topicId}`)) {
      if (normalized) selectBlock(normalized, opts);
      return;
    }
    const wasInNav = navEl && navEl.contains(document.activeElement);
    activeBlock = normalized;
    activeTopicId = topicId;
    expandedBlocks.add(activeBlock);
    saveActive();
    syncHash(opts.fromHistory);
    renderNav();
    renderMain();
    if (wasInNav) focusInNav(`.nav-topic[data-nav-block="${activeBlock}"][data-nav-topic="${topicId}"]`);
    if (!opts.fromHistory) scrollToContent();
  }

  function toggleDone(holder) {
    const id = holder.dataset.topic || holder.dataset.topicPage;
    if (!id) return;
    if (prog[id]) delete prog[id]; else prog[id] = true;
    saveProg();
    const y = window.scrollY;
    renderNav();
    renderMain();
    window.scrollTo(0, y);
  }

  /* Поиск по темам, теории и вопросам: индекс строится один раз после сборки KB */
  const SEARCH_LIMIT = 12;
  const normalizeText = value => String(value || '').toLowerCase().replace(/ё/g, 'е').replace(/\s+/g, ' ').trim();
  const stripMarkup = value => String(value || '').replace(/<[^>]*>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ');

  const searchIndex = [];
  for (const { block, group, topic } of topicEntries) {
    const questionText = (topic.questions || [])
      .map(item => typeof item === 'string' ? item : `${item.q || ''} ${item.a || ''}`)
      .join(' ');
    const plainText = stripMarkup([block.title, group.title, topic.title, topic.theory, questionText].join(' '));
    searchIndex.push({
      block,
      group,
      topic,
      title: normalizeText(topic.title),
      groupTitle: normalizeText(group.title),
      text: normalizeText(plainText)
    });
  }

  function searchKb(rawQuery) {
    const terms = normalizeText(rawQuery).split(' ').filter(Boolean).slice(0, 6);
    if (!terms.length) return { terms, total: 0, items: [] };
    const found = [];
    for (const item of searchIndex) {
      if (!terms.every(term => item.text.includes(term))) continue;
      let score = 0;
      for (const term of terms) {
        if (item.title.includes(term)) score += 8;
        else if (item.groupTitle.includes(term)) score += 3;
        else score += 1;
      }
      if (item.title.startsWith(terms[0])) score += 4;
      found.push({ ...item, score });
    }
    found.sort((a, b) => b.score - a.score || a.topic.title.localeCompare(b.topic.title, 'ru'));
    return { terms, total: found.length, items: found.slice(0, SEARCH_LIMIT) };
  }

  function renderSearch() {
    if (!searchInput || !searchResults || !searchStatus) return;
    const query = searchInput.value.trim();
    if (clearSearchBtn) clearSearchBtn.hidden = !query;
    if (!query) {
      searchResults.hidden = true;
      searchResults.innerHTML = '';
      searchStatus.textContent = '';
      return;
    }
    if (query.length < 2) {
      searchResults.hidden = true;
      searchResults.innerHTML = '';
      searchStatus.textContent = 'Введите минимум 2 символа для поиска.';
      return;
    }
    const result = searchKb(query);
    if (!result.total) {
      searchResults.hidden = true;
      searchResults.innerHTML = '';
      searchStatus.textContent = `Ничего не найдено по запросу «${query}». Попробуйте другое слово или синоним.`;
      return;
    }
    searchStatus.textContent = result.total > result.items.length
      ? `Найдено тем: ${result.total}. Показаны первые ${result.items.length}.`
      : `Найдено ${result.total} ${plural(result.total, 'тема', 'темы', 'тем')}.`;
    searchResults.innerHTML = result.items.map(item => `<li>
      <a href="#${esc(item.block.id)}/${esc(item.topic.id)}" data-search-block="${esc(item.block.id)}" data-search-topic="${esc(item.topic.id)}">
        <span>${esc(item.topic.title)}</span>
        <small>${esc(item.block.icon + ' ' + item.block.title)}${item.group.title ? ' · ' + esc(item.group.title) : ''}</small>
      </a>
    </li>`).join('');
    searchResults.hidden = false;
  }

  if (searchInput) {
    searchInput.addEventListener('input', renderSearch);
    searchInput.addEventListener('keydown', event => {
      if (event.key === 'Enter') {
        const first = searchResults && !searchResults.hidden
          ? searchResults.querySelector('a[data-search-topic]')
          : null;
        if (first) {
          event.preventDefault();
          first.click();
        }
      } else if (event.key === 'Escape') {
        searchInput.value = '';
        renderSearch();
      }
    });
  }

  if (clearSearchBtn) {
    clearSearchBtn.addEventListener('click', () => {
      if (!searchInput) return;
      searchInput.value = '';
      renderSearch();
      searchInput.focus();
    });
  }

  if (searchResults) {
    searchResults.addEventListener('click', event => {
      const link = event.target.closest('a[data-search-topic]');
      if (!link) return;
      event.preventDefault();
      searchResults.hidden = true;
      if (searchStatus) searchStatus.textContent = '';
      selectTopic(link.dataset.searchBlock, link.dataset.searchTopic);
    });
  }

  if (navEl) {
    navEl.addEventListener('click', event => {
      const expand = event.target.closest('[data-expand]');
      if (expand) {
        const id = expand.dataset.expand;
        if (expandedBlocks.has(id)) expandedBlocks.delete(id); else expandedBlocks.add(id);
        const scroll = navEl.scrollTop;
        renderNav();
        navEl.scrollTop = scroll;
        focusInNav(`[data-expand="${id}"]`);
        return;
      }

      const topic = event.target.closest('.nav-topic');
      if (topic) {
        selectTopic(topic.dataset.navBlock, topic.dataset.navTopic);
        return;
      }

      const button = event.target.closest('.nav-item');
      if (button) selectBlock(button.dataset.block);
    });
  }

  mainEl.addEventListener('click', event => {
    const check = event.target.closest('[data-action="check"]');
    if (check) {
      const holder = check.closest('.topic-card, .topic-page');
      if (holder) toggleDone(holder);
      return;
    }

    const openTopic = event.target.closest('[data-action="open-topic"]');
    if (openTopic) {
      selectTopic(openTopic.dataset.block, openTopic.dataset.topic);
      return;
    }

    const toBlock = event.target.closest('[data-action="to-block"]');
    if (toBlock) {
      selectBlock(toBlock.dataset.block);
      return;
    }

    const toggle = event.target.closest('[data-action="toggle"]');
    if (toggle) {
      const card = toggle.closest('.topic-card');
      if (!card) return;
      const id = card.dataset.topic;
      const open = !openTopics.has(id);
      if (open) openTopics.add(id); else openTopics.delete(id);
      card.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      const body = card.querySelector('.topic-body');
      if (body) body.hidden = !open;
      return;
    }

    const answer = event.target.closest('[data-action="answer"]');
    if (answer) {
      const item = answer.closest('.q-item');
      if (!item) return;
      const key = item.dataset.qkey;
      const open = !openAnswers.has(key);
      if (open) openAnswers.add(key); else openAnswers.delete(key);
      item.classList.toggle('open', open);
      answer.setAttribute('aria-expanded', String(open));
      const panel = item.querySelector('.q-ans');
      if (panel) panel.hidden = !open;
      const label = answer.querySelector('.q-toggle-text');
      if (label) label.textContent = open ? 'скрыть' : 'ответ';
    }
  });

  $('#resetBtn').addEventListener('click', () => {
    if (!confirm('Сбросить весь прогресс?')) return;
    prog = {};
    openTopics.clear();
    openAnswers.clear();
    saveProg();
    renderNav();
    renderMain();
  });

  function applyRouteFromHash() {
    const route = parseRoute(location.hash);
    if (!route) {
      const hash = routeHash();
      if (location.hash !== hash) history.replaceState(null, '', hash);
      return;
    }
    if (route.blockId === activeBlock && (route.topicId || null) === activeTopicId) return;
    if (route.topicId) selectTopic(route.blockId, route.topicId, { fromHistory: true });
    else selectBlock(route.blockId, { fromHistory: true });
  }

  window.addEventListener('hashchange', applyRouteFromHash);
  window.addEventListener('popstate', applyRouteFromHash);

  const startHash = routeHash();
  if (location.hash !== startHash) history.replaceState(null, '', startHash);
  renderNav();
  renderMain();
})();
