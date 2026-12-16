(() => {
  'use strict';
  const storageKey='system-lab-interview-practice-v1';
  const validStatus=new Set(['ready','review']);
  const list=value=>Array.isArray(value)?value:value?[value]:[];
  window.SystemLabPractice=function({mount,core,modules,escape}){
    if(!mount)return;
    const questions=Array.isArray(core)?core.filter(q=>q?.id&&q.question&&q.answer):[];
    const byId=new Map(questions.map(q=>[q.id,q]));
    const outcomes=new Map();
    const topics=(modules||[]).filter(m=>questions.some(q=>q.topic===m.id));
    const topicTitles=new Map(topics.map(m=>[m.id,m.title]));
    const sessionMarks=new Map();
    let stored=true,selected='',size=5,mode='normal',queue=[],index=0,summary=false;
    try{
      const data=JSON.parse(localStorage.getItem(storageKey)||'{}');
      for(const [id,value] of Object.entries(data&&typeof data==='object'?data:{})){
        if(byId.has(id)&&validStatus.has(value))outcomes.set(id,value);
      }
    }catch(error){if(!(error instanceof SyntaxError))stored=false;}
    mount.innerHTML='<section class="interview-practice" aria-labelledby="interview-practice-title">'
      +'<header class="interview-practice-header"><h1 id="interview-practice-title">Тренировка собеседования</h1><p>Ответь своими словами, сравни с примером и отметь, что стоит повторить.</p></header>'
      +'<div class="interview-practice-controls"><label>Тема<select id="interview-practice-topic"><option value="">Все темы</option>'
      +topics.map(m=>'<option value="'+escape(m.id)+'">'+escape(m.title)+'</option>').join('')
      +'</select></label><label>Длина<select id="interview-practice-size"><option value="5">5 вопросов</option><option value="10">10 вопросов</option><option value="all">Все вопросы</option></select></label><button type="button" class="button secondary" id="interview-practice-repeat">Повторить сложное</button></div>'
      +'<p class="interview-practice-status" role="status" id="interview-practice-status"></p><div id="interview-practice-view"></div></section>';
    const query=selector=>mount.querySelector(selector);
    const topicSelect=query('#interview-practice-topic'), sizeSelect=query('#interview-practice-size'), repeat=query('#interview-practice-repeat');
    const status=query('#interview-practice-status'), view=query('#interview-practice-view');
    const paragraphs=value=>list(value).flatMap(part=>String(part).split(/\n\s*\n/)).map(part=>'<p>'+escape(part)+'</p>').join('');
    const button=(action,label,secondary=false)=>'<button type="button" class="button'+(secondary?' secondary':'')+'" data-practice-action="'+action+'">'+label+'</button>';
    const selectedQuestions=()=>questions.filter(q=>!selected||q.topic===selected);
    const weak=()=>selectedQuestions().filter(q=>outcomes.get(q.id)==='review');
    const statusLabel=value=>value==='ready'?'Могу ответить':value==='review'?'Повторить':'Без отметки';
    function persist(){
      if(!stored)return;
      try{localStorage.setItem(storageKey,JSON.stringify(Object.fromEntries(outcomes)));}
      catch{stored=false;}
    }
    function announce(message=''){
      repeat.disabled=weak().length===0;
      repeat.textContent='Повторить сложное'+(weak().length?' · '+weak().length:'');
      status.textContent=[message,!stored?'Отметки держатся только до закрытия страницы: браузер не сохранил их.':''].filter(Boolean).join(' ');
    }
    function start(nextMode,focus=false,onlyQuestion){
      mode=nextMode;index=0;summary=false;sessionMarks.clear();
      const pool=selectedQuestions();
      const available=[...pool.filter(q=>!outcomes.has(q.id)),...pool.filter(q=>outcomes.has(q.id))];
      queue=onlyQuestion?[onlyQuestion]:nextMode==='weak'?weak():available.slice(0,size);
      render(focus);
    }
    function showSummary(focus=true){
      summary=true;
      const ready=[...sessionMarks.values()].filter(x=>x==='ready').length;
      const review=[...sessionMarks.values()].filter(x=>x==='review').length;
      const pending=weak();
      view.innerHTML='<section class="interview-practice-summary" aria-labelledby="interview-practice-summary-title"><h2 id="interview-practice-summary-title" tabindex="-1">Итог тренировки</h2>'
        +'<p>Отмечено: '+sessionMarks.size+' из '+queue.length+'. Могу ответить: '+ready+'. Повторить: '+review+'.</p>'
        +(pending.length?'<h3>Что повторить</h3><ul class="interview-practice-weak-list">'+pending.map(q=>'<li><button type="button" class="text-button" data-practice-question="'+escape(q.id)+'">'+escape(q.question)+'</button></li>').join('')+'</ul>':'')
        +'<div class="interview-practice-actions">'+button('restart','Новая тренировка',true)+(pending.length?button('weak','Повторить сложное'):'')+'</div></section>';
      announce('Тренировка завершена.');
      if(focus)query('#interview-practice-summary-title')?.focus();
    }
    function markButtons(q){
      return '<div class="interview-practice-actions" role="group" aria-label="Самооценка ответа">'
        +'<button type="button" class="button secondary" data-practice-action="ready" aria-pressed="'+(outcomes.get(q.id)==='ready')+'">Могу ответить</button>'
        +'<button type="button" class="button secondary" data-practice-action="review" aria-pressed="'+(outcomes.get(q.id)==='review')+'">Повторить</button>'
        +'</div>';
    }
    function render(focus=false){
      if(!queue.length){view.innerHTML='<p class="interview-practice-card">В этой теме пока нет вопросов для этого режима.</p>';announce();return;}
      if(index>=queue.length){showSummary(focus);return;}
      const q=queue[index];
      const follow=q.followup;
      const rubric=q.rubric;
      const criteria=Array.isArray(rubric)?'<ul>'+rubric.map(item=>'<li>'+escape(item)+'</li>').join('')+'</ul>':paragraphs(rubric);
      view.innerHTML='<section class="interview-practice-card" aria-labelledby="interview-practice-question"><p class="overline">'
        +(mode==='weak'?'Повторение · ':'')+'Вопрос '+(index+1)+' из '+queue.length
        +(topicTitles.has(q.topic)?' · '+escape(topicTitles.get(q.topic)):'')+'</p>'
        +'<h2 id="interview-practice-question" tabindex="-1">'+escape(q.question)+'</h2>'
        +'<div class="interview-practice-draft"><label for="interview-practice-draft">Твой черновик · необязательно</label>'
        +'<textarea id="interview-practice-draft" rows="3" maxlength="4000" autocomplete="off" spellcheck="false" aria-describedby="interview-practice-draft-note"></textarea>'
        +'<p class="quiet" id="interview-practice-draft-note">Это поле никуда не отправляется и очищается при смене вопроса.</p></div>'
        +'<details class="interview-practice-answer"><summary>Показать пример ответа</summary>'+paragraphs(q.answer)
        +(rubric?'<div><h3>Что проверить в своём ответе</h3>'+criteria+'</div>':'')
        +(q.note?'<div><h3>Что не перепутать</h3>'+paragraphs(q.note)+'</div>':'')
        +(follow?'<div><h3>Что могут уточнить</h3>'+paragraphs(follow)+paragraphs(q.followupAnswer)+'</div>':'')+'</details>'
        +'<p id="interview-practice-mark" class="quiet">Твоя отметка: '+statusLabel(outcomes.get(q.id))+'</p>'+markButtons(q)
        +'<div class="interview-practice-actions">'+button('next',index+1===queue.length?'Посмотреть итог':'Следующий вопрос')
        +(index+1<queue.length?button('summary','Завершить тренировку',true):'')+'</div></section>';
      announce();
      if(focus)query('#interview-practice-question')?.focus();
    }
    topicSelect.addEventListener('change',()=>{selected=topicSelect.value;start('normal',false);announce('Выбрана тема: '+(topicTitles.get(selected)||'все темы')+'.');});
    sizeSelect.addEventListener('change',()=>{size=sizeSelect.value==='all'?Infinity:Number(sizeSelect.value);start('normal',false);});
    repeat.addEventListener('click',()=>start('weak',true));
    mount.addEventListener('click',event=>{
      const control=event.target.closest('button[data-practice-action],button[data-practice-question]');
      if(!control||!mount.contains(control))return;
      const id=control.dataset.practiceQuestion,action=control.dataset.practiceAction;
      if(id&&byId.has(id)){start('weak',true,byId.get(id));return;}
      if(action==='restart'||action==='weak'){start(action==='weak'?'weak':'normal',true);return;}
      if(summary)return;
      if(action==='summary'){showSummary();return;}
      if(action==='next'){index++;render(true);return;}
      if(!validStatus.has(action)||!queue[index])return;
      const q=queue[index];
      outcomes.set(q.id,action);sessionMarks.set(q.id,action);persist();
      query('#interview-practice-mark').textContent='Твоя отметка: '+statusLabel(action);
      for(const choice of view.querySelectorAll('button[aria-pressed]'))choice.setAttribute('aria-pressed',String(choice.dataset.practiceAction===action));
      announce('Отметка: '+statusLabel(action)+'.');
    });
    start('normal');
  };
})();
