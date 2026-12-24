const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const workshops=require('./study-workshops.js'),learning=require('./study-learning.js');
const context={window:{}};vm.createContext(context);vm.runInContext(fs.readFileSync('study-data.js','utf8'),context);
const modules=context.window.SystemLabData.modules,lessons=modules.flatMap(m=>m.lessons);
const tasks=workshops.tasks(learning.taskId);
function storage(){const map=new Map();return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)};}
test('eight authored workshops have unique tasks, valid module/skill links and explained outcomes',()=>{
 assert.equal(workshops.labs.length,8);assert.equal(tasks.length,24);assert.equal(new Set(tasks.map(t=>t.id)).size,24);
 for(const lab of workshops.labs){assert(modules.find(m=>m.id===lab.module)?.lessons.some(l=>l.id===lab.skill),lab.id);assert.equal(lab.steps.length,3);assert(lab.intro.length>100);assert(lab.limit.length>80);assert.match(lab.source[1],/^https:\/\//);assert(!lab.source[1].includes('github.com'));for(const s of lab.steps){assert(s.options[s.correct]);assert(s.artifact.length>90);assert(s.test.startsWith('Проверка:'));assert.equal(s.options.length,3);for(const option of s.options){assert(option.why.length>35);assert.equal(option.trace.length,3);assert(option.trace.every(Boolean));}}}
});
test('stages unlock only as a contiguous sequence of correct answers',()=>{
 const lab=workshops.labs[0];assert.equal(workshops.unlocked(lab,[]),0);assert.equal(workshops.complete(lab,[]),false);
 assert.equal(workshops.unlocked(lab,[{lastCorrect:false},{lastCorrect:true}]),0);
 assert.equal(workshops.unlocked(lab,[{lastCorrect:true}]),1);
 assert.equal(workshops.unlocked(lab,[{lastCorrect:true},{lastCorrect:true}]),2);
 assert.equal(workshops.complete(lab,[{lastCorrect:true},{lastCorrect:true},{lastCorrect:true}]),true);
 assert.equal(workshops.complete(lab,[{lastCorrect:true},{lastCorrect:false},{lastCorrect:true}]),false);
});
test('workshop errors enter review and restore through the existing progress backup',()=>{
 const a=learning.create(storage(),lessons,tasks,()=>1700000000000),task=tasks[0],wrong=(task.correct+1)%3;
 a.answer(task,wrong);assert(a.mistakes(task));assert(a.due(task));
 const b=learning.create(storage(),lessons,tasks,()=>1700000000000);b.restore(b.validateBackup(a.backup()));assert.equal(b.record(task).selected,wrong);
 b.answer(task,task.correct);assert(!b.mistakes(task));assert(!b.due(task));assert.equal(b.read('system-lab-skill-v1-'+task.lessonId),null);
});
test('the entry page loads KB parts before the app, and local server serves KB assets and legacy workshops',()=>{
 const html=fs.readFileSync('index.html','utf8');
 assert(html.indexOf('v2/kb-core.js')>0);
 assert(html.indexOf('v2/kb-core.js')<html.indexOf('v2/app.js'));
 const server=fs.readFileSync('assistant-server.cjs','utf8');
 assert(server.includes("'study-workshops.js'"));assert(server.includes("'study-workshop-ui.js'"));
 assert(server.includes("'v2/app.js'"));assert(server.includes("'v2/kb-core.js'"));
});
