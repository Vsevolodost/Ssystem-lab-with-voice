window.SystemLabDashboard=function({layout,modules,lessons,state,understood,read,lastKey,allTasks,learning,url,escape,searchIndex,normalize,backupMarkup,bindBackup}){
  const last=read(lastKey),lastLesson=lessons.find(lesson=>lesson.id===last);
  const next=(lastLesson&&state(last)!=='understood'?lastLesson:null)||lessons.find(lesson=>state(lesson.id)!=='understood')||lastLesson||lessons[0];
  const known=understood(lessons),opened=lessons.filter(lesson=>state(lesson.id)!=='new').length,percent=Math.round(known/lessons.length*100);
  const due=allTasks.filter(learning.due).length,mistakes=allTasks.filter(learning.mistakes).length,marked=lessons.filter(lesson=>state(lesson.id)==='review').length;
  const fullyKnown=modules.filter(module=>understood(module.lessons)===module.lessons.length).length;
  document.title='Моё обучение · System Lab';
  document.body.classList.add('dashboard-page');
  const background=document.createElement('div');background.className='dashboard-background';background.setAttribute('aria-hidden','true');
  background.innerHTML='<picture><source media="(min-width:2400px)" srcset="assets/dashboard-4k.webp"><source media="(min-width:700px)" srcset="assets/dashboard-1920.webp"><img src="assets/dashboard-mobile.webp" alt="" fetchpriority="high"></picture>';
  document.body.prepend(background);
  layout(`<header class="dashboard-heading"><h1>Моё обучение</h1><p>Системный анализ и архитектура AI-систем</p></header>
    <section class="dashboard-focus" aria-label="Продолжение обучения"><div class="dashboard-next"><span>${next.id===last?'Продолжить с места остановки':last?'Следующий шаг по программе':'Первый шаг'}</span><h2>${escape(next.title)}</h2><p>${escape(next.module.title)}</p><a class="button" href="${url(next.id)}">${last?'Продолжить обучение':'Начать обучение'}</a></div><div class="dashboard-completion"><strong>${percent}<span>%</span></strong><p><b>${known}</b> из ${lessons.length} тем<br>отмечено «Разобрался»</p><div class="completion-line" role="progressbar" aria-label="Понятные темы" aria-valuemin="0" aria-valuemax="${lessons.length}" aria-valuenow="${known}"><span style="transform:scaleX(${known/lessons.length})"></span></div></div></section>
    <section class="dashboard-metrics" aria-label="Твой прогресс"><div><strong>${opened}<small> / ${lessons.length}</small></strong><span>Уроков открывал</span></div><div><strong>${fullyKnown}<small> / ${modules.length}</small></strong><span>Разделов разобрал</span></div><a href="course.html?practice=marked"><strong>${marked}</strong><span>Тем отметил для повторения</span></a></section>
    <section class="dashboard-track"><h2>Движение по программе</h2><div class="module-track" aria-label="Прогресс по разделам">${modules.map((module,index)=>`<a href="index.html?module=${module.id}" aria-label="${escape(module.title)}: ${understood(module.lessons)} из ${module.lessons.length}" title="${escape(module.title)} · ${understood(module.lessons)}/${module.lessons.length}"><span style="transform:scaleX(${understood(module.lessons)/module.lessons.length})"></span><b>${index+1}</b></a>`).join('')}</div><p>Нажми на этап или выбери раздел слева.</p></section>
    <div class="dashboard-actions"><a class="dashboard-action" href="course.html?practice=due"><div><h2>Закрепить знания</h2><p>${due?`Вопросов к повторению: ${due}`:'Можно вернуться к вопросам из уроков'}</p></div><span class="action-count">${due}</span></a><a class="dashboard-action" href="course.html?workshops=all"><div><h2>Разобрать систему</h2><p>Восемь моделей: от API до AI-агента</p></div><svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true"><rect x="3" y="3" width="12" height="12" rx="3"/><rect x="25" y="25" width="12" height="12" rx="3"/><path d="M15 9h16v16M9 15v16h16" fill="none"/></svg></a></div>
    ${mistakes?`<a class="dashboard-error-link" href="course.html?practice=mistakes">Вернуться к ошибкам · ${mistakes}</a>`:''}
    <details class="dashboard-search"><summary>Найти тему или пример</summary><label for="dashboard-search-input">Поиск по всем материалам</label><input type="search" id="dashboard-search-input" placeholder="Например, BPMN или повтор запроса" autocomplete="off"><p id="dashboard-search-status" role="status"></p><ul id="dashboard-search-results" hidden></ul></details>
    ${backupMarkup()}
    <p class="dashboard-reference"><a href="Roadmap-SA.html">Исходный справочник</a><span>Фон: Marcel Strauß / Unsplash</span></p>`);
  const input=document.querySelector('#dashboard-search-input'),results=document.querySelector('#dashboard-search-results'),status=document.querySelector('#dashboard-search-status');
  input.addEventListener('input',()=>{
    const words=normalize(input.value.trim()).split(/\s+/).filter(Boolean);
    const matches=words.length?lessons.filter(lesson=>words.every(word=>searchIndex.get(lesson.id).includes(word))):[];
    results.hidden=!matches.length;results.innerHTML=matches.slice(0,8).map(lesson=>`<li><a href="${url(lesson.id)}">${escape(lesson.title)}<small>${escape(lesson.module.title)}</small></a></li>`).join('');
    status.textContent=!words.length?'':matches.length?`Найдено: ${matches.length}${matches.length>8?' · показаны первые 8':''}`:'Ничего не найдено. Попробуй другое слово.';
  });
  bindBackup();
};
