/* Доступ к уже собранным учебным темам (roadmap + AI-расширение + study-уроки в unified-data). */
window.SYSTEM_LAB_KB_SOURCE = (() => {
  'use strict';

  const unified = window.SYSTEM_LAB_UNIFIED;
  if (!unified || !Array.isArray(unified.DATA)) {
    throw new Error('System Lab KB: не загружен unified-data.js');
  }

  const byId = new Map();
  for (const block of unified.DATA) {
    for (const topic of block.topics || []) {
      if (!byId.has(topic.id)) byId.set(topic.id, topic);
    }
  }

  const esc = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));

  const qa = (q, a) => ({ q, a });

  const cloneQuestion = item => typeof item === 'string' ? item : { ...item };

  function normalizeTopic(topic) {
    return {
      id: topic.id,
      title: topic.title,
      theory: topic.theory || '',
      questions: (topic.questions || []).map(cloneQuestion),
      tasks: [...(topic.tasks || [])]
    };
  }

  function get(id, patch = {}) {
    const source = byId.get(id);
    if (!source) throw new Error('System Lab KB: тема-источник не найдена: ' + id);
    return normalizeTopic({ ...source, ...patch });
  }

  function fresh(id, title, theory, questions = [], tasks = []) {
    if (byId.has(id)) throw new Error('System Lab KB: новая тема совпала с id источника: ' + id);
    return normalizeTopic({ id, title, theory, questions, tasks });
  }

  function appendTheory(topic, html) {
    return { ...topic, theory: (topic.theory || '') + html };
  }

  function addQuestions(topic, items) {
    return { ...topic, questions: [...(topic.questions || []), ...items.map(cloneQuestion)] };
  }

  function mergeDetails(topic, sourceId, summary) {
    const extra = byId.get(sourceId);
    if (!extra) throw new Error('System Lab KB: тема-источник не найдена: ' + sourceId);
    const block = `<details class="course-detail"><summary>${esc(summary)}</summary>${extra.theory}</details>`;
    return {
      ...topic,
      theory: (topic.theory || '') + block,
      questions: [...(topic.questions || []), ...(extra.questions || []).map(cloneQuestion)],
      tasks: [...(topic.tasks || []), ...(extra.tasks || [])]
    };
  }

  return { get, fresh, qa, esc, appendTheory, addQuestions, mergeDetails };
})();
