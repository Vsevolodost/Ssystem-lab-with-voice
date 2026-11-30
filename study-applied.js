(() => {
  'use strict';
  const bank=window.SystemLabApplied, oldQuizzes=window.SystemLabQuizzes, oldChecks=window.SystemLabModuleChecks;
  bank.legacy={quizzes:oldQuizzes,checks:oldChecks,scenarios:window.SystemLabExtras.scenarios};
  const rotate=(question,correct,options,offset)=>{
    const order=[0,1,2].map(i=>(i+offset)%3);
    return [question,order.indexOf(correct),order.map(i=>options[i])];
  };
  const updated={};
  for(const [id,item]of Object.entries(bank.cases)){
    const seed=[...id].reduce((n,char)=>n+char.charCodeAt(0),0);
    const questions=[
      [item.context+' Какое решение лучше соответствует этим условиям?',0,item.options.map(o=>[o.label,o.why])],
      [item.context+' Изменение условий: '+item.changed+' Какое решение теперь предпочтительнее?',1,item.options.map((o,i)=>[o.label,(i===1?'Этот подход соответствует новому условию. ':'Здесь важно заново учесть изменённое условие. ')+o.why])],
      [item.context+' Какой проверочный сценарий точнее проверяет ключевое условие задачи?',0,item.options.map((o,i)=>[o.test,i===0?'Этот сценарий непосредственно проверяет требуемую гарантию. '+o.why:'Этот сценарий проверяет другую гарантию — для подхода «'+o.label+'». '+o.why])],
      [item.context+' Какой фрагмент проектного документа фиксирует нужное решение?',0,item.options.map((o,i)=>[o.contract,i===0?'Фрагмент фиксирует поведение, соответствующее исходным условиям. '+o.why:'Фрагмент описывает допустимое решение для других условий. '+o.why])]
    ];
    updated[id]=questions.map(([prompt,correct,options],i)=>rotate(prompt,correct,options,(seed+i)%3));
  }
  window.SystemLabQuizzes=updated;
  window.SystemLabExtras.scenarios={};
  window.SystemLabExtras.related.stories=[...new Set([...(window.SystemLabExtras.related.stories||[]),'3-2'])];
  window.SystemLabModuleChecks=Object.fromEntries(window.SystemLabData.modules.map(module=>[module.id,[0,1,2].map((n)=>{
    const lesson=module.lessons[n%module.lessons.length], [prompt,correct,options]=updated[lesson.id][n%2];
    return {skill:lesson.id,prompt:'Смешанный разбор. '+prompt,correct,options};
  })]));
})();
