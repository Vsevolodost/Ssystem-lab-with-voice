const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const read = file => fs.readFileSync(file, 'utf8');
test('the entire catalog has a concise core, and authored overrides match existing lesson ids', () => {
  const page = { window: {} };
  vm.createContext(page);
  for (const script of ['study-data.js', 'study-briefs.js']) vm.runInContext(read(script), page);
  const lessons = page.window.SystemLabData.modules.flatMap(module => module.lessons);
  const briefs = page.window.SystemLabBriefs;
  assert.equal(lessons.length, 74);
  const ids = new Set(lessons.map(lesson => lesson.id));
  for (const id of Object.keys(briefs)) assert(ids.has(id), 'Unknown lesson: ' + id);
  for (const lesson of lessons) {
    const brief = briefs[lesson.id];
    assert((brief?.lead || lesson.gist).trim(), lesson.id);
    assert((brief?.example || lesson.example).trim(), lesson.id);
    if (!brief) continue;
    assert(brief.lead.length <= 280, lesson.id + ': long lead');
    assert(brief.points.length >= 1 && brief.points.length <= 3, lesson.id);
    assert(brief.points.every(point => point.trim() && point.length <= 220), lesson.id);
    assert(brief.example.length <= 380, lesson.id + ': long example');
  }
});
test('the entry page loads the compact KB styles and data before the application', () => {
  const page = read('index.html');
  assert(page.includes('v2/unified.css'), 'index.html');
  const order = ['study-data.js', 'v2/unified-data.js', 'v2/kb-source.js', 'v2/kb-core.js', 'v2/app.js']
    .map(marker => page.indexOf(marker));
  assert(order.every(position => position > 0), 'index.html');
  for (let index = 1; index < order.length; index++) {
    assert(order[index - 1] < order[index], 'index.html');
  }
});
