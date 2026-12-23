(() => {
  'use strict';

  const source = window.SYSTEM_LAB_ROADMAP;
  if (!source || !Array.isArray(source.DATA) || !source.DATA.length) return;

  /* Базовый маршрут + AI-расширение (AI Solution Architecture, AI Product Building, SDD) */
  const extras = window.SYSTEM_LAB_EXTRAS && Array.isArray(window.SYSTEM_LAB_EXTRAS.blocks)
    ? window.SYSTEM_LAB_EXTRAS.blocks
    : [];
  const DATA = (() => {
    const base = source.DATA.slice();
    if (!extras.length) return base;
    const anchor = base.findIndex(block => block.id === 'b9');
    const at = anchor === -1 ? base.length : anchor + 1;
    return [...base.slice(0, at), ...extras, ...base.slice(at)];
  })();

  /* Дополнительные AI-вопросы в классические темы */
  const extraQuestions = window.SYSTEM_LAB_EXTRAS && window.SYSTEM_LAB_EXTRAS.questions;
  if (extraQuestions && typeof extraQuestions === 'object') {
    for (const block of DATA) {
      for (const topic of block.topics) {
        const add = extraQuestions[topic.id];
        if (Array.isArray(add) && add.length) {
          topic.questions = [...(topic.questions || []), ...add];
        }
      }
    }
  }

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

  const blockById = new Map(DATA.map(block => [block.id, block]));
  const navEl = $('#topicNav');
  const mainEl = $('#main');

  let prog = loadProg();
  const openTopics = new Set();
  const openAnswers = new Set();
  let activeBlock = resolveInitialBlock();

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

  function saveActive() {
    try { localStorage.setItem(ACTIVE_KEY, activeBlock); } catch {}
  }

  function resolveInitialBlock() {
    const fromHash = location.hash.slice(1);
    if (blockById.has(fromHash)) return fromHash;
    let saved = null;
    try { saved = localStorage.getItem(ACTIVE_KEY); } catch {}
    if (saved && blockById.has(saved)) return saved;
    return DATA[0].id;
  }

  function colorOf(block) {
    return COLORS[block.color] || COLORS.teal;
  }

  function blockStats(block) {
    const total = block.topics.length;
    const done = block.topics.filter(topic => !!prog[topic.id]).length;
    return { total, done, pct: total ? Math.round(done / total * 100) : 0 };
  }

  function overall() {
    const ids = DATA.flatMap(block => block.topics.map(topic => topic.id));
    const total = ids.length;
    const done = ids.filter(id => !!prog[id]).length;
    return { total, done, left: total - done, pct: total ? Math.round(done / total * 100) : 0 };
  }

  function renderNav() {
    const ov = overall();
    $('#ovPct').textContent = ov.pct + '%';
    $('#ovTotal').textContent = ov.total;
    $('#ovBar').style.width = ov.pct + '%';

    navEl.innerHTML = DATA.map(block => {
      const c = colorOf(block);
      const st = blockStats(block);
      const active = block.id === activeBlock;
      return `<button type="button" class="nav-item" data-block="${block.id}" ${active ? 'aria-current="true"' : ''} style="--accent:${c.accent};--soft:${c.soft};--border:${c.border}">
        <span class="nav-icon" aria-hidden="true">${block.icon}</span>
        <span class="nav-text">
          <span class="nav-name">${esc(block.title)}</span>
          <span class="nav-bar" aria-hidden="true"><i style="width:${st.pct}%"></i></span>
        </span>
        <span class="nav-pct" aria-label="Пройдено ${st.pct}%">${st.pct}%</span>
      </button>`;
    }).join('');

    /* На узком экране список — горизонтальная лента: держим активный раздел в видимой области */
    if (navEl.scrollWidth > navEl.clientWidth) {
      const current = navEl.querySelector('[aria-current="true"]');
      if (current) {
        const navRect = navEl.getBoundingClientRect();
        const btnRect = current.getBoundingClientRect();
        navEl.scrollLeft += btnRect.left - navRect.left - (navEl.clientWidth - btnRect.width) / 2;
      }
    }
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

  function renderTopic(topic) {
    const done = !!prog[topic.id];
    const open = openTopics.has(topic.id);
    const questions = topic.questions || [];
    const tasks = topic.tasks || [];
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
      </div>
      <div class="topic-body" id="body-${topic.id}" ${open ? '' : 'hidden'}>
        <div class="theory">${topic.theory || ''}</div>
        ${questions.length ? `<div class="qlabel">Вопросы с собеседований</div><ul class="qlist">${questions.map((qo, index) => renderQuestion(topic, qo, index)).join('')}</ul>` : ''}
        ${tasks.length ? `<div class="task-label">Практика</div><ul class="tasks-list">${tasks.map(task => `<li>${task}</li>`).join('')}</ul>` : ''}
      </div>
    </article>`;
  }

  function renderMain() {
    const block = blockById.get(activeBlock);
    if (!block) return;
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

    mainEl.innerHTML = stats + hero + `<div class="topics-main">${block.topics.map(renderTopic).join('')}</div>
      <p class="main-note">Отмечай тему слева от заголовка — она засчитается в прогресс. Нажми на вопрос, чтобы увидеть разбор. Прогресс сохраняется в этом браузере.</p>`;
  }

  function selectBlock(id) {
    if (!blockById.has(id)) return;
    activeBlock = id;
    saveActive();
    if (location.hash.slice(1) !== id) history.replaceState(null, '', '#' + id);
    renderNav();
    renderMain();
    window.scrollTo(0, 0);
  }

  function toggleDone(card) {
    const id = card.dataset.topic;
    if (prog[id]) delete prog[id]; else prog[id] = true;
    saveProg();
    const y = window.scrollY;
    renderNav();
    renderMain();
    window.scrollTo(0, y);
  }

  navEl.addEventListener('click', event => {
    const button = event.target.closest('.nav-item');
    if (button) selectBlock(button.dataset.block);
  });

  mainEl.addEventListener('click', event => {
    const check = event.target.closest('[data-action="check"]');
    if (check) {
      const card = check.closest('.topic-card');
      if (card) toggleDone(card);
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

  window.addEventListener('hashchange', () => {
    const id = location.hash.slice(1);
    if (blockById.has(id) && id !== activeBlock) selectBlock(id);
  });

  if (location.hash.slice(1) !== activeBlock) {
    history.replaceState(null, '', '#' + activeBlock);
  }
  renderNav();
  renderMain();
})();
