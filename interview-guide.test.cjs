const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const read=f=>fs.readFileSync(f,'utf8');
test('the core interview set links to known lessons and offers short answers',()=>{
 const context={window:{}};vm.createContext(context);
 for(const file of ['study-data.js','interview-core.js'])vm.runInContext(read(file),context);
 const {SystemLabData:data,SystemLabInterviewCore:items}=context.window;
 const modules=new Map(data.modules.map(module=>[module.id,module]));
 assert(items.length>=25);
 assert.equal(new Set(items.map(item=>item.id)).size,items.length);
 const normalized=new Set();
 for(const item of items){
   assert(modules.get(item.topic)?.lessons.some(lesson=>lesson.id===item.lesson),item.id);
   assert(item.question.trim().endsWith('?'),item.id);
   const answerLength=item.answer.trim().split(/\s+/).length;
   assert(answerLength>=20&&answerLength<=80,item.id);
   if(item.followup)assert(item.followupAnswer?.trim(),item.id);
   const question=item.question.toLowerCase();assert(!normalized.has(question),item.id);normalized.add(question);
 }
});
test('the entry page loads study data and all KB parts before the app',()=>{
 const page='index.html';
 const html=read(page);
 const scripts=['study-data.js','v2/roadmap-data.js','v2/roadmap-extension.js','v2/unified-data.js','v2/kb-source.js','v2/kb-profession.js','v2/kb-requirements.js','v2/kb-doc.js','v2/kb-db.js','v2/kb-api.js','v2/kb-security.js','v2/kb-arch.js','v2/kb-ai.js','v2/kb-core.js','v2/app.js'];
 let prev=-1;
 for(const marker of scripts){
  const pos=html.indexOf(marker);
  assert(pos>prev,marker);
  prev=pos;
 }
 assert(html.includes('v2/styles.css')&&html.includes('v2/unified.css'),page);
 assert(read('course.html').includes("location.replace('index.html'"),'course.html redirects to the KB');
});
