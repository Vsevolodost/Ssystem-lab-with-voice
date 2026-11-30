const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const Learning=require('./study-learning.js');
function load(){const c={window:{}};vm.createContext(c);for(const file of ['study-data.js','study-enrichment.js','study-quizzes.js','study-module-checks.js','study-cases-sa.js','study-cases-systems.js','study-cases-ai.js','study-applied.js','study-artifacts.js','study-diagrams.js'])vm.runInContext(fs.readFileSync(file,'utf8'),c);return c.window;}
test('all 74 lessons have four contextual questions with stable varied positions',()=>{
 const w=load(),seen=new Set(),positions=[0,0,0];let total=0;
 for(const m of w.SystemLabData.modules)for(const l of m.lessons){const item=w.SystemLabApplied.cases[l.id];assert(item.context&&item.changed,l.id);assert.equal(item.options.length,3);assert.equal(w.SystemLabQuizzes[l.id].length,4);for(const o of item.options){assert(['label','why','contract','test'].every(key=>typeof o[key]==='string'&&o[key].trim()),l.id+' incomplete option');}for(const [prompt,correct,options]of w.SystemLabQuizzes[l.id]){const id=Learning.taskId(l.id,prompt);assert(!seen.has(id));seen.add(id);assert(options[correct]);assert.equal(options.length,3);positions[correct]++;total++;}}
 assert.equal(total,296);assert(positions.every(n=>n>80));assert.equal(Object.keys(w.SystemLabExtras.scenarios).length,0);
});
test('each lesson produces an authored project artifact, not a missing shared placeholder',()=>{
 const w=load(),texts=new Set();for(const m of w.SystemLabData.modules)for(const l of m.lessons){const doc=w.SystemLabArtifacts.get(l);assert(doc.text.length>250,l.id);assert(doc.name);texts.add(doc.text);const html=w.SystemLabArtifacts.render(l,x=>x.replace(/</g,'&lt;'));assert(html.includes('Авторский учебный образец'));assert(html.includes('data-artifact-download'));}assert.equal(texts.size,74);
});
test('legacy answer keys can be imported without being reused as new question answers',()=>{
 const w=load(),l=w.SystemLabData.modules.flatMap(m=>m.lessons).find(l=>l.id==='rest');
 const make=([prompt,correct,options])=>({id:Learning.taskId(l.id,prompt),lessonId:l.id,prompt,correct,options});
 const old=make(w.SystemLabApplied.legacy.quizzes.rest[0]),current=make(w.SystemLabQuizzes.rest[0]);assert.notEqual(old.id,current.id);
 const memory=()=>{const m=new Map();return{getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)};};
 const a=Learning.create(memory(),[l],[old],()=>1700000000000);a.answer(old,old.correct);
 const b=Learning.create(memory(),[l],[old,current]);b.restore(b.validateBackup(a.backup()));assert.equal(b.record(old).lastCorrect,true);assert.equal(b.record(current),null);
});
test('feedback renders only selected explanation, questions are optional and dashboard has no full catalogue',()=>{
 const app=fs.readFileSync('study-app.js','utf8'),feedback=app.slice(app.indexOf('function feedback('),app.indexOf('const saved=',app.indexOf('function feedback(')));
 assert(!feedback.includes('task.options.map'));assert(feedback.includes('task.options[selected]'));assert(!app.includes('quiz-score'));assert(!app.includes('Это результат тестов'));assert(app.includes('Проверить себя · необязательно'));assert(app.includes("'Вопросы по теме',true"));
 const dashboard=fs.readFileSync('study-dashboard.js','utf8');assert(!dashboard.includes('module-list'));assert(!dashboard.includes('data-skill='));assert(dashboard.includes('matches.slice(0,8)'));assert(dashboard.includes('dashboard-4k.webp'));
 const workshop=fs.readFileSync('study-workshop-ui.js','utf8');assert(!workshop.includes('Разбор вариантов'));assert(!workshop.includes('s.options.map((o,i)=>`<li'));
});
test('diagram block has exactly three requested representations',()=>{
 const w=load(),html=w.SystemLabDiagrams.render();assert.equal((html.match(/<details /g)||[]).length,3);assert(html.includes('BPMN'));assert(html.includes('Use Case Diagram'));assert(html.includes('Sequence Diagram'));assert(!html.includes('State Machine'));
});
