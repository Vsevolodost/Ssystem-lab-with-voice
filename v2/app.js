const CARDS=[
{topic:"Требования",title:"Зачем нужна спецификация",easy:"Простыми словами: договорённость, что именно строим и как поймём, что получилось.",example:"«Отмена брони без штрафа за 24 часа» превращается в правило, сценарии, ошибки и тест.",traps:["Нет владельца и критерия приёмки","Не описаны исключительные потоки"],tags:"требования use case критерии"},
{topic:"Архитектура",title:"Trade-off вместо «лучшей» архитектуры",easy:"Решение выбирают под нагрузку, команду, стоимость и сроки, а не по моде.",example:"Модульный монолит проще микросервисов для одного продукта и маленькой команды.",traps:["Распределённая транзакция без нужды","Кэш без политики инвалидации"],tags:"архитектура adr масштабирование монолит микросервисы"},
{topic:"Данные и API",title:"Идемпотентность API",easy:"Повтор того же запроса не должен создавать второй результат.",example:"Telegram может прислать update дважды; ключ доставки уникален, результат команды сохраняется в той же транзакции.",traps:["Ключ есть, но не связан с результатом","Повтор выбирает другую строку"],tags:"api идемпотентность транзакции retry"},
{topic:"Надёжность",title:"Потеря ответа после записи",easy:"Самая неприятная ситуация: операция уже произошла, но клиент думает, что нет.",example:"Сначала commit и сохранённый результат, потом ответ. При потере ответа возвращаем тот же результат.",traps:["Держать транзакцию во время сети","Генерировать новый requestId на каждый retry"],tags:"надёжность идемпотентность retry sqlite транзакции"},
{topic:"AI / RAG",title:"RAG: ответ только по источникам",easy:"Сначала поиск похожих фрагментов, потом модель отвечает с этим контекстом.",example:"Если в документах ответа нет, система отказывается, а не придумывает.",traps:["Нет оценки recall","Модель меняет данные без подтверждения"],tags:"rag ai поиск llm evals"},
{topic:"AI / RAG",title:"Evals для AI-фич",easy:"Проверяем качество на примерах с эталоном, а не «на глаз» после красивого ответа.",example:"Для классификации отмен сравниваем предсказанный набор записей с эталоном.",traps:["Нет негативных примеров","Модель принимает финансовое решение"],tags:"ai evals rag agents guardrails"}];

const QUESTIONS=[
{topic:"Требования",text:"Как превратить фразу заказчика «нужно просто и удобно» в проверяемую спецификацию?",hint:"Цель, акторы, сценарии, исключения, критерии приёмки и владелец решения."},
{topic:"Архитектура",text:"Когда монолит лучше микросервисов? Защитите решение trade-offs.",hint:"Нагрузка, команда, стоимость изменений, границы и путь миграции."},
{topic:"Данные и API",text:"Спроектируйте идемпотентный POST /entries: ключ, транзакция, повтор, конкурентная запись.",hint:"Уникальный ключ, сохранённый результат, проверка прав до изменения."},
{topic:"Надёжность",text:"Ответ потерян после commit. Что показать клиенту при повторе и почему?",hint:"Тот же результат по ключу; новая команда ≠ повторная доставка."},
{topic:"AI / RAG",text:"RAG вернул слабые источники. Продолжать генерацию или отказать? Обоснуйте.",hint:"Порог evidence, recall на эталоне, риск галлюцинации."},
{topic:"AI / RAG",text:"Как оценить AI-классификатор отмен и какой критерий блокирует релиз?",hint:"Сравнение с эталоном; чужая запись = блокирующий дефект."}];

const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const cardsEl=$('#cards');
function renderCards(q=''){const needle=q.trim().toLowerCase();
  const list=CARDS.filter(c=>!needle||(c.title+' '+c.topic+' '+c.tags+' '+c.easy).toLowerCase().includes(needle));
  cardsEl.innerHTML=list.length?list.map(c=>`<article class="card"><span class="tag">${c.topic}</span><h3>${c.title}</h3><p><strong>Простыми словами.</strong> ${c.easy}</p><p><strong>Пример.</strong> ${c.example}</p><p><strong>Ловушки:</strong></p><ul>${c.traps.map(t=>`<li>${t}</li>`).join('')}</ul></article>`).join(''):'<p>Ничего не найдено. Попробуйте другой запрос.</p>';}
renderCards(); $('#search').addEventListener('input',e=>renderCards(e.target.value));

$$('.tabs button').forEach(b=>b.addEventListener('click',()=>{$$('.tabs button').forEach(x=>x.classList.toggle('active',x===b));$$('.panel').forEach(p=>p.classList.toggle('active',p.id===b.dataset.tab)); if(b.dataset.tab==='mock')showQuestion();}));

let current=null,lastTopic='',seconds=300,timerId=null;
function pool(){const t=$('#topic').value;return t==='all'?QUESTIONS:QUESTIONS.filter(q=>q.topic===t);}
function showQuestion(){const list=pool();if(!list.length)return;let next;do{next=list[Math.floor(Math.random()*list.length)]}while(list.length>1&&next===current);current=next;
 $('#qTopic').textContent=current.topic;$('#qText').textContent=current.text;$('#hint').textContent=current.hint;$('#answer').value='';resetTimer();lastTopic=current.topic;}
function resetTimer(){clearInterval(timerId);seconds=300;drawTimer();timerId=setInterval(()=>{if(seconds>0){seconds--;drawTimer()}else clearInterval(timerId)},1000);}
function drawTimer(){$('#timer').textContent=String(Math.floor(seconds/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');}
$('#newQuestion').addEventListener('click',showQuestion);$('#topic').addEventListener('change',showQuestion);
$('#listen').addEventListener('click',()=>{if(!current)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(current.text);u.lang='ru-RU';speechSynthesis.speak(u);}catch(e){$('#voiceStatus').textContent='Синтез речи недоступен в этом браузере.';}});
$('#clearAnswer').addEventListener('click',()=>$('#answer').value='');
$('#voice').addEventListener('click',()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;const st=$('#voiceStatus');
 if(!SR){st.textContent='Голосовой ввод не поддерживается; используйте текст.';return;}
 const r=new SR();r.lang='ru-RU';r.interimResults=false;st.textContent='Слушаю…';r.onresult=e=>{$('#answer').value=( $('#answer').value+' '+e.results[0][0].transcript).trim();st.textContent='Распознано.';};r.onerror=()=>st.textContent='Не удалось распознать; используйте текст.';r.onend=()=>{if(st.textContent==='Слушаю…')st.textContent='Готово.';};try{r.start()}catch(e){st.textContent='Микрофон недоступен или запрещён.';}});

$$('.score').forEach(s=>s.addEventListener('input',()=>{$('#o-'+s.id.slice(2)).textContent=s.value;}));
const KEY='system-lab-sessions-v1';
function loadSessions(){try{return JSON.parse(localStorage.getItem(KEY)||'[]')}catch{return[]}}
function renderProgress(){const s=loadSessions();const el=$('#progressList');
 el.innerHTML=s.length?s.map(x=>`<article class="card"><span class="tag">${x.topic}</span><h3>${x.question}</h3><p>Оценка: ${x.scores.join(' · ')}/5</p><p>${x.answer||'Без текстового ответа'}</p><small>${new Date(x.at).toLocaleString('ru-RU')}</small></article>`).join(''):'<p>Пока нет сохранённых сессий. Пройдите одно mock-интервью.</p>';}
$('#saveSession').addEventListener('click',()=>{if(!current)return;const scores=['structure','depth','tradeoff','check'].map(k=>Number($('#s-'+k).value));
 const all=loadSessions();all.unshift({topic:current.topic,question:current.text,answer:$('#answer').value.trim(),scores,at:Date.now()});localStorage.setItem(KEY,JSON.stringify(all.slice(0,50)));renderProgress();$('#saveStatus').textContent='Сохранено локально.';});
$('#exportProgress').addEventListener('click',()=>{const blob=new Blob([JSON.stringify(loadSessions(),null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='system-lab-progress.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500);});
showQuestion();renderProgress();
