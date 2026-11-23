window.SystemLabWorkshopUI = function(config){
  'use strict';
  const {app,layout,escape,learning,tasks,lessonUrl}=config;
  const model=window.SystemLabWorkshops, labs=model.labs;
  const forLab=lab=>tasks.filter(task=>task.workshop===lab.id);
  const records=lab=>forLab(lab).map(task=>learning.record(task));
  const href=id=>'course.html?workshop='+encodeURIComponent(id);
  function list(){
    document.title='Как устроена система · System Lab';
    layout(`<nav class="breadcrumbs"><a href="index.html">Все навыки</a></nav><div class="page-heading"><h1>Как устроена система</h1><p>Собери небольшую модель по шагам. Выбери решение, посмотри последствия и проверь, что произойдёт при сбое. Начать можно с любого разбора.</p></div><div class="workshop-grid">${labs.map(lab=>`<article class="workshop-card"><span class="quiet">Около ${lab.minutes} минут · 3 шага</span><h2><a href="${href(lab.id)}">${escape(lab.title)}</a></h2><p>${escape(lab.intro)}</p><p class="quiet">Результат: ${escape(lab.result)}</p><a class="button secondary" href="${href(lab.id)}">${model.complete(lab,records(lab))?'Пройти ещё раз':'Открыть разбор'}</a></article>`).join('')}</div>`);
  }
  function page(id){
    const lab=labs.find(item=>item.id===id);if(!lab){list();return;}
    const labTasks=forLab(lab);let active=model.complete(lab,records(lab))?0:model.unlocked(lab,records(lab)),selected=null;
    document.title=lab.title+' · System Lab';
    layout(`<nav class="breadcrumbs"><a href="index.html">Все навыки</a><a href="course.html?workshops=all">Все разборы</a></nav><div class="page-heading"><h1>${escape(lab.title)}</h1><p>${escape(lab.intro)}</p></div><p class="workshop-notice">Это интерактивная модель: запросы, база и AI здесь не запускаются. Ты проектируешь поведение системы и видишь последствия решений.</p><nav class="workshop-steps" aria-label="Шаги разбора"></nav><section id="workshop-stage" class="workshop-stage"></section><section id="workshop-result" class="workshop-result" hidden></section><section class="applicability"><h2>Где граница примера</h2><p>${escape(lab.limit)}</p><a href="${lessonUrl(lab.skill)}">Вернуться к теории по теме</a><p class="quiet">Углубиться: <a href="${escape(lab.source[1])}" target="_blank" rel="noopener noreferrer">${escape(lab.source[0])}</a></p></section>`,lab.module);
    const stage=app.querySelector('#workshop-stage'),nav=app.querySelector('.workshop-steps'),result=app.querySelector('#workshop-result');
    function render(focus=false){
      const saved=records(lab),boundary=model.unlocked(lab,saved),s=lab.steps[active];
      nav.innerHTML=lab.steps.map((item,i)=>`<button type="button" data-workshop-step="${i}" ${i>boundary?'disabled':''} ${i===active?'aria-current="step"':''}>${i+1}. ${escape(item.title)}${saved[i]?.lastCorrect?' ✓':''}</button>`).join('');
      nav.querySelectorAll('button').forEach(button=>button.addEventListener('click',()=>{active=Number(button.dataset.workshopStep);selected=null;render(true);}));
      stage.innerHTML=`<p class="quiet">Шаг ${active+1} из ${lab.steps.length}</p><h2 tabindex="-1">${escape(s.title)}</h2><p>${escape(s.explain)}</p><fieldset class="workshop-options"><legend>${escape(s.prompt)}</legend>${s.options.map((o,i)=>`<label><input type="radio" name="workshop-choice" value="${i}" ${selected===i?'checked':''}><span>${escape(o.label)}</span></label>`).join('')}</fieldset><button type="button" class="button" data-workshop-run ${selected===null?'disabled':''}>Проверить решение</button><div id="workshop-feedback" aria-live="polite"></div><div class="workshop-navigation"><button type="button" class="button secondary" data-workshop-prev ${active===0?'disabled':''}>Предыдущий шаг</button><button type="button" class="button" data-workshop-next ${active>=lab.steps.length-1||active>=boundary?'disabled':''}>Следующий шаг</button></div>`;
      // Preview is not a result: the selected option is evaluated only on explicit submit.
      stage.querySelectorAll('input').forEach(input=>input.addEventListener('change',()=>{selected=Number(input.value);stage.querySelector('[data-workshop-run]').disabled=false;stage.querySelector('#workshop-feedback').innerHTML='';}));
      stage.querySelector('[data-workshop-run]').addEventListener('click',()=>{
        const answer=s.options[selected];learning.answer(labTasks[active],selected);
        if(learning.unavailable)document.querySelector('#storage-notice').hidden=false;
        const feedback=stage.querySelector('#workshop-feedback');
        feedback.innerHTML=`<div class="feedback ${selected===s.correct?'good':'rethink'}"><strong>${selected===s.correct?'Решение выдержало проверку':'В этом решении есть проблема'}</strong><p>${escape(answer.why)}</p></div><figure class="workshop-trace"><figcaption>Что происходит в этой модели</figcaption><ol>${answer.trace.map(node=>`<li>${escape(node)}</li>`).join('')}</ol></figure><h3>Разбор вариантов</h3><ul class="option-explanations">${s.options.map((o,i)=>`<li ${i===s.correct?'class="recommended"':''}><strong>${escape(o.label)}</strong><p>${escape(o.why)}</p></li>`).join('')}</ul>${selected===s.correct?`<div class="workshop-artifact"><h3>Добавлено в проект решения</h3><p>${escape(s.artifact)}</p><p><strong>${escape(s.test)}</strong></p></div>`:'<p>Выбери другой вариант и проверь его. Следующий шаг откроется после верного решения.</p>'}`;
        const newBoundary=model.unlocked(lab,records(lab));
        stage.querySelector('[data-workshop-next]').disabled=active===lab.steps.length-1||active>=newBoundary;
        nav.querySelectorAll('button').forEach((button,i)=>{button.disabled=i>newBoundary;button.textContent=`${i+1}. ${lab.steps[i].title}${learning.record(labTasks[i])?.lastCorrect?' ✓':''}`;});
        showResult();
      });
      stage.querySelector('[data-workshop-prev]').addEventListener('click',()=>{active--;selected=null;render(true);});
      stage.querySelector('[data-workshop-next]').addEventListener('click',()=>{if(active<model.unlocked(lab,records(lab))){active++;selected=null;render(true);}});
      showResult();if(focus)stage.querySelector('h2').focus();
    }
    function showResult(){
      const done=model.complete(lab,records(lab));result.hidden=!done;
      if(!done){result.innerHTML='';return;}
      result.innerHTML=`<h2>${escape(lab.result)}</h2><p>Все три решения проверены. Вот как они складываются в один результат.</p>${lab.steps.map(s=>`<article><h3>${escape(s.title)}</h3><p>${escape(s.artifact)}</p><p class="quiet">${escape(s.test)}</p></article>`).join('')}<button type="button" class="button secondary" data-workshop-export>Скачать проект решения</button><p class="quiet">Это учебный образец, а не готовая производственная спецификация. Результаты ответов входят в общий файл прогресса; отметку «Разобрался» ты ставишь самостоятельно.</p>`;
      result.querySelector('[data-workshop-export]').addEventListener('click',()=>{
        const text=[lab.title,lab.intro,...lab.steps.flatMap(s=>[s.title,s.artifact,s.test]),'Границы примера: '+lab.limit,'Источник: '+lab.source.join(' — ')].join('\n\n');
        const blobUrl=URL.createObjectURL(new Blob([text],{type:'text/plain;charset=utf-8'}));const link=document.createElement('a');link.href=blobUrl;link.download='system-lab-'+lab.id+'.txt';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(blobUrl),1000);
      });
    }
    render();
  }
  return {list,page};
};
