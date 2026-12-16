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
test('both entry pages load the compact presentation before the application', () => {
  for (const file of ['index.html', 'course.html']) {
    const page = read(file);
    const brief = page.indexOf('study-briefs.js?v=');
    assert(brief > 0 && brief < page.indexOf('study-app.js?v='), file);
    assert(page.includes('study-brief.css?v='), file);
  }
});
