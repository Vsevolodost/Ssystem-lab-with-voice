const TOPICS=[
  {id:'requirements',title:'Требования',desc:'Как превратить ожидания заказчика в проверяемые договорённости.'},
  {id:'architecture',title:'Архитектура',desc:'Почему выбор решения — всегда компромисс, а не поиск «лучшей» технологии.'},
  {id:'data-api',title:'Данные и API',desc:'Идемпотентность, транзакции и корректная работа с повторами.'},
  {id:'reliability',title:'Надёжность',desc:'Что происходит, когда операция уже выполнена, а ответ до клиента не дошёл.'},
  {id:'ai-rag',title:'AI / RAG',desc:'Ответы только по источникам и оценка качества AI-фич.'}
];

const QA=[
  {
    topic:'requirements',
    question:'Зачем нужна спецификация?',
    short:'Это договорённость о том, что именно строим и как поймём, что получилось.',
    example:'«Отмена брони без штрафа за 24 часа» превращается в правило, сценарии, ошибки и тест.',
    traps:['Нет владельца и критерия приёмки','Не описаны исключительные потоки']
  },
  {
    topic:'architecture',
    question:'Почему не существует «лучшей» архитектуры?',
    short:'Решение выбирают под нагрузку, команду, стоимость и сроки, а не по моде.',
    example:'Модульный монолит проще микросервисов для одного продукта и маленькой команды.',
    traps:['Распределённая транзакция без нужды','Кэш без политики инвалидации']
  },
  {
    topic:'data-api',
    question:'Что такое идемпотентность API?',
    short:'Повтор того же запроса не должен создавать второй результат.',
    example:'Telegram может прислать один и тот же update дважды: ключ доставки уникален, а результат команды сохраняется в той же транзакции.',
    traps:['Ключ есть, но не связан с результатом','Повтор выбирает другую строку']
  },
  {
    topic:'reliability',
    question:'Что делать, если ответ потерян после записи?',
    short:'Операция уже произошла, но клиент думает, что нет. Повтор не должен выполнять её второй раз.',
    example:'Сначала commit и сохранённый результат, потом ответ. При потере ответа возвращаем тот же результат по ключу.',
    traps:['Держать транзакцию во время сети','Генерировать новый requestId на каждый retry']
  },
  {
    topic:'ai-rag',
    question:'Как RAG отвечает только по источникам?',
    short:'Сначала поиск похожих фрагментов, потом модель отвечает только с этим контекстом.',
    example:'Если в документах ответа нет, система отказывается, а не придумывает.',
    traps:['Нет оценки recall','Модель меняет данные без подтверждения']
  },
  {
    topic:'ai-rag',
    question:'Как оценивать качество AI-фич?',
    short:'Проверяем на примерах с эталоном, а не «на глаз» после красивого ответа.',
    example:'Для классификации отмен сравниваем предсказанный набор записей с эталоном.',
    traps:['Нет негативных примеров','Модель принимает финансовое решение']
  }
];

const $=selector=>document.querySelector(selector);
const esc=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const topicById=new Map(TOPICS.map(topic=>[topic.id,topic]));
const navEl=$('#topicNav');
let activeId=null;

function plural(count){return count===1?'вопрос':count<5&&count>1?'вопроса':'вопросов';}

function renderNav(){
  navEl.innerHTML=TOPICS.map((topic,index)=>{
    const count=QA.filter(item=>item.topic===topic.id).length;
    return `<button type="button" class="topic-item" data-topic="${topic.id}" aria-current="${topic.id===activeId}"><span class="topic-num">${String(index+1).padStart(2,'0')}</span><span class="topic-name">${esc(topic.title)}</span><span class="topic-count" aria-label="${count} ${plural(count)}">${count}</span></button>`;
  }).join('');
}

function renderTopic(){
  const topic=topicById.get(activeId);
  const items=QA.filter(item=>item.topic===activeId);
  const index=TOPICS.findIndex(item=>item.id===activeId);
  document.title=`${topic.title} · System Lab`;
  $('#topicEyebrow').textContent=`Тема ${String(index+1).padStart(2,'0')} · ${items.length} ${plural(items.length)}`;
  $('#topicTitle').textContent=topic.title;
  $('#topicDesc').textContent=topic.desc;
  $('#qaList').innerHTML=items.map((item,itemIndex)=>`
    <article class="qa-card" style="--i:${itemIndex}">
      <header class="qa-head">
        <span class="qa-num" aria-hidden="true">${String(itemIndex+1).padStart(2,'0')}</span>
        <h2>${esc(item.question)}</h2>
      </header>
      <div class="qa-answer">
        <div class="qa-block">
          <span class="qa-label">Коротко</span>
          <p class="qa-lead">${esc(item.short)}</p>
        </div>
        <div class="qa-example">
          <span class="qa-label">Пример</span>
          <p>${esc(item.example)}</p>
        </div>
        <div class="qa-traps">
          <span class="qa-label">Ловушки на интервью</span>
          <ul>${item.traps.map(trap=>`<li>${esc(trap)}</li>`).join('')}</ul>
        </div>
      </div>
    </article>`).join('');
}

function selectTopic(id,{updateHash=true}={}){
  if(!topicById.has(id)||id===activeId)return;
  activeId=id;
  navEl.querySelectorAll('.topic-item').forEach(button=>button.setAttribute('aria-current',String(button.dataset.topic===id)));
  renderTopic();
  if(updateHash&&location.hash.slice(1)!==id)history.replaceState(null,'','#'+id);
}

navEl.addEventListener('click',event=>{
  const button=event.target.closest('.topic-item');
  if(button)selectTopic(button.dataset.topic);
});
window.addEventListener('hashchange',()=>selectTopic(location.hash.slice(1),{updateHash:false}));

activeId=topicById.has(location.hash.slice(1))?location.hash.slice(1):TOPICS[0].id;
renderNav();
renderTopic();
