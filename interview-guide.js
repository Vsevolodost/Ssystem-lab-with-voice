(() => {
  'use strict';
  const synonyms={
    types:'fr nfr функциональные нефункциональные функционал требования requirement nonfunctional',
    integration:'async sync асинхронно синхронно api очередь брокер интеграции rest grpc',
    kafka:'кафка брокер топик offset офсет партиция partition consumer group консьюмер события',
    rest:'рест soap graphql api http restful',
    contracts:'openapi swagger asyncapi контракт grpc protobuf',
    entities:'er erd ерд er-диаграмма сущности связи модель данных',
    indexes:'индекс btree b-tree explain analyse план запросов',
    transactions:'acid асид транзакции изоляция уровни postgres',
    isolation:'acid транзакции изоляция read committed repeatable read serializable',
    idempotency:'идемпотентность повтор retry ретраи дубль двойное списание',
    outbox:'outbox аутбокс транзакционное событие',
    seq:'uml sequence диаграмма последовательности',
    states:'uml state статусы жизненный цикл',
    c4:'с4 c4 context container architecture adr архитектура контекст контейнер',
    identity:'authentication authorization auth аутентификация авторизация login jwt',
    jwt:'токен jwt bearer авторизация',
    architecture:'микросервисы монолит bounded context ddd домены adr',
    rag:'рэг rag retrieval embeddings векторы retrieval augmented generation'
  };
  const normalize=value=>String(value??'').toLocaleLowerCase('ru').replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  const values=value=>Array.isArray(value)?value:value?[value]:[];
  window.SystemLabInterviewGuide=function({layout,modules,lessons,escape,url}){
    const labels=new Map(modules.map(module=>[module.id,module.title]));
    const authored=Array.isArray(window.SystemLabInterviewCore)?window.SystemLabInterviewCore:[];
    const main=authored.map(item=>({...item,kind:'core',topic:labels.has(item.topic)?item.topic:lessons.find(l=>l.id===item.lesson)?.module.id}));
    const bank=lessons.filter(lesson=>lesson.question&&lesson.answer).map(lesson=>({
      id:lesson.id,kind:'bank',topic:lesson.module.id,question:lesson.question,answer:lesson.answer,lesson:lesson.id,title:lesson.title
    }));
    const priority=['core-role','core-types','core-elicitation','core-stories','core-bpmn','core-integration','core-rest','core-kafka','core-transactions','core-indexes','core-c4','core-identity'];
    const featured=main.length<=12?main:priority.map(id=>main.find(item=>item.id===id)).filter(Boolean);
    const featuredIds=new Set(featured.map(item=>item.id));
    const extra=main.filter(item=>!featuredIds.has(item.id));
    const all=[...featured,...extra,...bank];
    const topics=modules.map(module=>({id:module.id,title:module.title,count:all.filter(item=>item.topic===module.id).length})).filter(item=>item.count);
    const anchor=item=>'q-'+(item.kind==='bank'?'bank-':'')+item.id;
    const searchText=item=>normalize([item.question,...values(item.answer),...values(item.followup),...values(item.followupAnswer),...values(item.note),item.id,item.title,item.lesson,labels.get(item.topic),synonyms[item.id],synonyms[item.lesson],...values(item.synonyms)].join(' '));
    const searchMap=new Map(all.map(item=>[anchor(item),searchText(item)]));
    function paragraphs(value){return values(value).flatMap(part=>String(part).split(/\n\s*\n/)).map(part=>'<p>'+escape(part)+'</p>').join('');}
    function card(item,index){
      const id=escape(anchor(item));
      return '<details class="interview-guide-item" id="'+id+'" '+(item.kind==='core'&&featuredIds.has(item.id)&&index<2?'open':'')+'>'
        +'<summary><h3>'+escape(item.question)+'</h3></summary>'
        +'<div class="interview-guide-answer">'+paragraphs(item.answer)
        +(item.followup?'<div class="interview-guide-followup"><strong>Что могут уточнить</strong>'+paragraphs(item.followup)+paragraphs(item.followupAnswer)+'</div>':'')
        +(item.note?'<div class="interview-guide-note"><strong>Что важно не перепутать</strong>'+paragraphs(item.note)+'</div>':'')
        +'<div class="interview-guide-meta">'+(item.lesson?'<a href="'+escape(url(item.lesson))+'">Открыть тему</a>':'')+'<a href="#'+id+'" aria-label="Ссылка на вопрос: '+escape(item.question)+'">Ссылка на вопрос</a></div></div></details>';
    }
    const option=(id,title,count)=>'<option value="'+escape(id)+'">'+escape(title)+' ('+count+')</option>';
    layout('<div class="interview-guide" aria-labelledby="interview-guide-title">'
      +'<header class="interview-guide-hero"><div><p class="overline">System Lab</p><h1 id="interview-guide-title">Собеседование системного аналитика</h1><p>Типовые вопросы и примеры того, как на них ответить.</p></div><a class="interview-guide-progress" href="index.html?view=progress">Мой прогресс</a></header>'
      +'<div class="interview-guide-controls"><label class="interview-guide-search" for="interview-guide-search">Найти вопрос<input id="interview-guide-search" type="search" placeholder="Например, Kafka или требования" autocomplete="off"></label>'
      +'<label class="interview-guide-filters" for="interview-guide-category">Раздел<select id="interview-guide-category" class="interview-guide-filter">'+option('', 'Все разделы',all.length)+topics.map(item=>option(item.id,item.title,item.count)).join('')+'</select></label></div>'
      +'<p id="interview-guide-status" class="interview-guide-status" role="status" aria-live="polite"></p>'
      +'<section class="interview-guide-group" id="interview-guide-core" aria-labelledby="interview-guide-core-title"><h2 id="interview-guide-core-title">С чего начать</h2><div class="interview-guide-list">'+featured.map(card).join('')+'</div></section>'
      +'<details class="interview-guide-bank" id="interview-guide-extra"><summary>Ещё вопросы по темам · '+extra.length+'</summary><div class="interview-guide-list">'+extra.map(card).join('')+'</div></details>'
      +'<details class="interview-guide-bank" id="interview-guide-bank"><summary>Все вопросы из уроков · '+bank.length+'</summary><div class="interview-guide-list">'+bank.map(card).join('')+'</div></details>'
      +'<p id="interview-guide-empty" hidden>Ничего не найдено. Попробуй другое слово или раздел.</p></div>');
    const guide=document.querySelector('.interview-guide');
    guide.closest('.workspace')?.classList.add('interview-guide-workspace');
    const search=document.getElementById('interview-guide-search'), category=document.getElementById('interview-guide-category');
    const status=document.getElementById('interview-guide-status'), empty=document.getElementById('interview-guide-empty');
    const coreGroup=document.getElementById('interview-guide-core'), bankGroup=document.getElementById('interview-guide-bank');
    const extraGroup=document.getElementById('interview-guide-extra');
    const nodes=new Map(all.map(item=>[anchor(item),document.getElementById(anchor(item))]));
    let filtering=false;
    function apply(){
      const terms=normalize(search.value).split(' ').filter(Boolean);
      const active=terms.length>0||category.value!=='';
      let coreCount=0, extraCount=0, bankCount=0, firstMatch=null;
      for(const item of all){
        const id=anchor(item);
        const shown=(!category.value||item.topic===category.value)&&terms.every(term=>searchMap.get(id).includes(term));
        nodes.get(id).hidden=!shown;
        if(shown){if(item.kind==='bank')bankCount++;else if(featuredIds.has(item.id))coreCount++;else extraCount++;if(!firstMatch&&item.kind==='core')firstMatch=nodes.get(id);}
      }
      coreGroup.hidden=!coreCount;
      bankGroup.hidden=!bankCount;
      extraGroup.hidden=!extraCount;
      if(active&&!filtering)bankGroup.open=true;
      else if(!active&&filtering)bankGroup.open=false;
      if(active&&!filtering)extraGroup.open=true;
      else if(!active&&filtering)extraGroup.open=false;
      if(terms.length&&firstMatch){firstMatch.open=true;if(extraGroup.contains(firstMatch))extraGroup.open=true;}
      filtering=active;
      bankGroup.querySelector('summary').textContent='Все вопросы из уроков · '+bankCount;
      extraGroup.querySelector('summary').textContent='Ещё вопросы по темам · '+extraCount;
      const total=coreCount+extraCount+bankCount;
      empty.hidden=total>0;
      status.textContent=active?'Найдено: '+total:'';
    }
    function openHash(){
      const target=nodes.get(location.hash.slice(1));if(!target)return;
      if(target.hidden){search.value='';category.value='';apply();}
      if(bankGroup.contains(target))bankGroup.open=true;
      if(extraGroup.contains(target))extraGroup.open=true;
      target.open=true;
      target.querySelector('summary').focus({preventScroll:true});
      target.scrollIntoView({block:'start'});
    }
    search.addEventListener('input',apply);
    category.addEventListener('change',apply);
    guide.addEventListener('click',event=>{const link=event.target.closest('a[href^="#q-"]');if(link&&link.hash===location.hash)openHash();});
    addEventListener('hashchange',openHash);
    apply();
    if(location.hash)requestAnimationFrame(openHash);
  };
})();
