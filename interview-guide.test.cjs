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
test('both static entry points load the data and guide before the app',()=>{
 for(const page of ['index.html','course.html']){
  const html=read(page);
  const links=['interview-core.js?v=','interview-guide.js?v=','study-app.js?v='].map(marker=>html.indexOf(marker));
  assert(0<links[0]&&links[0]<links[1]&&links[1]<links[2],page);
  assert(html.includes('interview-guide.css?v='),page);
 }
});
