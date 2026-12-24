/* Разделы 8–12: ML/LLM и агенты, AI Solution Architecture, AI Product Building, SDD и вайбкодинг, Финтех и блокчейн */
window.SYSTEM_LAB_KB_PARTS = window.SYSTEM_LAB_KB_PARTS || {};
(() => {
  'use strict';
  const { get, fresh, qa } = window.SYSTEM_LAB_KB_SOURCE;

  window.SYSTEM_LAB_KB_PARTS.aiMl = {
    id: 'ai',
    icon: '🤖',
    title: 'ML, LLM и AI-агенты',
    tag: 'AI / ML',
    color: 'purple',
    desc: 'Базовые понятия машинного обучения, устройство LLM и RAG, промпты и структурированный вывод, AI-агенты и протокол MCP — с прикладными примерами для аналитика.',
    groups: [
      {
        id: 'ai-ml',
        title: 'Машинное обучение',
        desc: 'Типы обучения, пайплайн ML в продакшене, метрики качества и то, что важно аналитику при постановке задачи.',
        topics: [
          get('9-1')
        ]
      },
      {
        id: 'ai-llm',
        title: 'LLM, RAG и промпты',
        desc: 'Трансформеры, эмбеддинги и RAG; контекст, системные инструкции, few-shot, структурированный вывод и защита от типовых ошибок промптинга.',
        topics: [
          get('9-2'),
          get('ai-prompt')
        ]
      },
      {
        id: 'ai-agents',
        title: 'AI-агенты и MCP',
        desc: 'Цикл агента, инструменты, планирование и память; где заканчивается чат-бот и начинается автономное действие, как устроен протокол MCP.',
        topics: [
          get('9-3'),
          get('ai-mcp')
        ]
      }
    ]
  };

  window.SYSTEM_LAB_KB_PARTS.aiSolution = {
    id: 'ais',
    icon: '🧠',
    title: 'AI Solution Architecture',
    tag: 'архитектура AI',
    color: 'purple',
    desc: 'Как спроектировать AI-решение end-to-end: слои архитектуры, выбор между RAG, fine-tune, промптом и инструментом, оркестрация workflow и агентов, мультиагентные схемы, evals и guardrails.',
    groups: [
      {
        id: 'ais-architecture',
        title: 'Архитектура решения и выбор подхода',
        desc: 'Семь слоёв end-to-end AI-архитектуры; карта выбора между RAG, fine-tune, промптом, инструментами и классическими моделями.',
        topics: [
          get('ais-1'),
          get('ais-2')
        ]
      },
      {
        id: 'ais-orchestration',
        title: 'Оркестрация и мультиагентность',
        desc: 'Workflow, агент и паттерны оркестрации; supervisor, handoff и параллельная работа нескольких агентов.',
        topics: [
          get('ais-3'),
          get('ais-multi')
        ]
      },
      {
        id: 'ais-evals',
        title: 'Evals и guardrails',
        desc: 'Как доказать, что AI-решение работает: датасеты, метрики, онлайн- и офлайн-оценка, guardrails на входе, в процессе и на выходе.',
        topics: [
          get('ais-4')
        ]
      }
    ]
  };

  /* AIP-EXTRA-START: 5 тем по гайду AI Product Engineer */
  const aip5 = fresh(
    'aip-5',
    "7 навыков AI Product Engineer: карта профессии",
    `<p><strong>AI Product Engineer</strong> — инженер, который сам снимает неопределённость и доводит изменение от проблемы пользователя до проверенного результата. Подробного ТЗ ему обычно не дают: он сам выясняет боль, проектирует решение, использует AI для разработки и внутри продукта, выпускает фичу и проверяет её эффект.</p>
<div class="dg dark">
<svg viewBox="0 0 780 196" width="100%" role="img" aria-label="Семь навыков AI Product Engineer: от проблемы пользователя до результата">
  <defs>
    <marker id="aip5Arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#8b7cf6" stroke-width="2"/></marker>
  </defs>
  <text class="n-label" x="14" y="24">ЦЕПОЧКА ОТВЕТСТВЕННОСТИ: ОТ ПРОБЛЕМЫ ДО РЕЗУЛЬТАТА</text>
  <g class="kb-seq kb-d1">
    <rect class="n-box-blue" x="12" y="46" width="98" height="88" rx="12"/>
    <text class="n-num" x="24" y="66">01</text>
    <text class="n-title" x="24" y="88" style="font-size:10px">Проблема</text>
    <text class="n-text" x="24" y="107" style="font-size:8.6px">Product</text>
    <text class="n-text" x="24" y="119" style="font-size:8.6px">Thinking</text>
  </g>
  <line class="flowline" x1="110" y1="90" x2="119" y2="90" stroke="#8b7cf6" stroke-width="2" marker-end="url(#aip5Arr)"/>
  <g class="kb-seq kb-d2">
    <rect class="n-box" x="120" y="46" width="98" height="88" rx="12"/>
    <text class="n-num" x="132" y="66">02</text>
    <text class="n-title" x="132" y="88" style="font-size:10px">Договорённости</text>
    <text class="n-text" x="132" y="112" style="font-size:8.4px">Communication</text>
  </g>
  <line class="flowline" x1="218" y1="90" x2="227" y2="90" stroke="#8b7cf6" stroke-width="2" marker-end="url(#aip5Arr)"/>
  <g class="kb-seq kb-d3">
    <rect class="n-box-teal" x="228" y="46" width="98" height="88" rx="12"/>
    <text class="n-num" x="240" y="66">03</text>
    <text class="n-title" x="240" y="88" style="font-size:10px">Разработка</text>
    <text class="n-text" x="240" y="107" style="font-size:8.6px">AI-assisted</text>
    <text class="n-text" x="240" y="119" style="font-size:8.6px">Development</text>
  </g>
  <line class="flowline" x1="326" y1="90" x2="335" y2="90" stroke="#8b7cf6" stroke-width="2" marker-end="url(#aip5Arr)"/>
  <g class="kb-seq kb-d4">
    <rect class="n-box-blue" x="336" y="46" width="98" height="88" rx="12"/>
    <text class="n-num" x="348" y="66">04</text>
    <text class="n-title" x="348" y="88" style="font-size:10px">Весь стек</text>
    <text class="n-text" x="348" y="107" style="font-size:8.6px">Full-stack</text>
    <text class="n-text" x="348" y="119" style="font-size:8.6px">Engineering</text>
  </g>
  <line class="flowline" x1="434" y1="90" x2="443" y2="90" stroke="#8b7cf6" stroke-width="2" marker-end="url(#aip5Arr)"/>
  <g class="kb-seq kb-d5">
    <rect class="n-box-amber" x="444" y="46" width="98" height="88" rx="12"/>
    <text class="n-num" x="456" y="66">05</text>
    <text class="n-title" x="456" y="88" style="font-size:10px">Отладка</text>
    <text class="n-text" x="456" y="112" style="font-size:8.6px">Debugging</text>
  </g>
  <line class="flowline" x1="542" y1="90" x2="551" y2="90" stroke="#8b7cf6" stroke-width="2" marker-end="url(#aip5Arr)"/>
  <g class="kb-seq kb-d6">
    <rect class="n-box-teal" x="552" y="46" width="98" height="88" rx="12"/>
    <text class="n-num" x="564" y="66">06</text>
    <text class="n-title" x="564" y="88" style="font-size:10px">Метрики</text>
    <text class="n-text" x="564" y="107" style="font-size:8.6px">Metrics &amp;</text>
    <text class="n-text" x="564" y="119" style="font-size:8.6px">Delivery</text>
  </g>
  <line class="flowline" x1="650" y1="90" x2="659" y2="90" stroke="#8b7cf6" stroke-width="2" marker-end="url(#aip5Arr)"/>
  <g class="kb-seq kb-d6">
    <rect class="n-box-rose" x="660" y="46" width="98" height="88" rx="12"/>
    <text class="n-num" x="672" y="66">07</text>
    <text class="n-title" x="672" y="88" style="font-size:10px">Результат</text>
    <text class="n-text" x="672" y="112" style="font-size:8.6px">Ownership</text>
  </g>
  <text class="n-text" x="390" y="158" text-anchor="middle" style="font-size:10.5px">Каждый следующий навык опирается на предыдущий: без понятой проблемы даже хороший код не даёт пользы.</text>
  <text class="n-label" x="390" y="182" text-anchor="middle">90 ВОПРОСОВ · 7 НАВЫКОВ · 40 МЕТРИК · 6 КАТЕГОРИЙ + DELIVERY</text>
</svg>
<div class="dg-caption">Семь навыков — это одна цепочка ответственности. На интервью проверяют, умеете ли вы объяснить её целиком, а не только свой любимый участок.</div>
</div>
<div class="insight-grid">
  <div class="insight"><b><span class="i-mark">🧭</span>Product Thinking</b>Начать с проблемы, проверить боль, выбрать узкое место, сформулировать гипотезу и ограничить первую версию.</div>
  <div class="insight"><b><span class="i-mark">💬</span>Communication</b>Самому уточнить задачу, зафиксировать договорённости и компромисс, объяснить решение без технического жаргона.</div>
  <div class="insight"><b><span class="i-mark">🤖</span>AI-assisted Development</b>Поставить агенту проверяемую задачу, дать контекст, прочитать diff и подтвердить результат.</div>
  <div class="insight"><b><span class="i-mark">🧱</span>Full-stack Engineering</b>Провести фичу через UI, API и БД; понимать права, повторы, конкуренцию и сбои.</div>
  <div class="insight"><b><span class="i-mark">🔍</span>Debugging &amp; Quality</b>Найти причину по данным, исправить её и закрыть регрессионной проверкой.</div>
  <div class="insight"><b><span class="i-mark">📊</span>Metrics &amp; Delivery</b>Связать метрики с решением о запуске и отличать эффект от совпадения.</div>
  <div class="insight"><b><span class="i-mark">🏁</span>Ownership</b>Довести фичу до пользователя, измерить эффект, передать знания команде.</div>
</div>
<div class="vs-grid">
  <div class="vs-card"><span class="vs-tag">Сдвиг роли</span><h5>Не «исполнитель ТЗ»</h5><p>Задача может прийти как «сделайте AI-помощника». Инженер сам выясняет, кому и зачем это нужно, и предлагает минимальный полезный срез.</p></div>
  <div class="vs-card"><span class="vs-tag">Сдвиг результата</span><h5>Не «задеплоить и забыть»</h5><p>Работа не заканчивается релизом: нужно увидеть, что фича реально используется, и проверить эффект на согласованных метриках.</p></div>
  <div class="vs-card"><span class="vs-tag">Сдвиг проверки</span><h5>Не «агент сказал готово»</h5><p>Агент — инструмент, а не доказательство. Результат подтверждают тесты, evals, запуск сценария и наблюдение в production.</p></div>
</div>
<div class="co example"><span class="co-icon">🧾</span><span><strong>Учебный сквозной пример:</strong> сотрудник страховой компании долго читает документы по обращению. Первая версия помощника извлекает факты, находит недостающие документы и показывает ссылки на источники. Основная метрика — время ручной проверки; ограничения — качество выводов, стоимость и число существенных исправлений.</span></div>
<div class="co tip"><span class="co-icon">💡</span><span><strong>Главный ориентир подготовки:</strong> уметь объяснить всю цепочку «проблема → решение → реализация → проверка → production → результат». Одна своя фича, рассказанная через все семь навыков, полезнее, чем заученные ответы на 90 вопросов.</span></div>
<div class="co warn"><span class="co-icon">⚠️</span><span>Гайд собран по материалам подготовки к собеседованию в лондонскую InsurTech-компанию, поэтому примеры — про страховые обращения. В других компаниях ожидания отличаются: переносите принципы, а не заучивайте формулировки под конкретную компанию.</span></div>`,
    [
      qa("Кто такой AI Product Engineer и чем он отличается от ML-инженера или системного аналитика?", "AI Product Engineer — инженер широкого профиля, который отвечает за весь путь изменения: понимает задачу пользователя, проектирует решение, использует AI в разработке и в продукте, выпускает фичу и проверяет её эффект. Он не обязан обучать модели, как ML-инженер, и не ограничивается сбором требований, как аналитик: он сам снимает неопределённость, фиксирует договорённости и доводит изменение до production.<br><br>Ключевая разница — ответственность за результат, а не за артефакт. Аналитик может отдать спецификацию, ML-инженер — модель; AI Product Engineer отвечает на вопрос «стало ли пользователю лучше и не вырос ли риск».<br><br>На интервью это формулируется так: «Я умею пройти всю цепочку проблема → решение → реализация → проверка → production → результат и объяснить каждое звено»."),
      qa("Почему работа «без подробного ТЗ» — это не хаос?", "Потому что отсутствие ТЗ заменяется структурированным снятием неопределённости. Инженер сам разбирает процесс, проверяет боль на реальных кейсах, выбирает узкое место, формулирует гипотезу с baseline и ограничивает первую версию критериями приёмки.<br><br>Договорённости фиксируются явно: проблема и результат, поведение и границы, кто принимает решение, чем платим за выбранный вариант и какие вопросы ещё открыты. Это и есть «ТЗ», только собранное из разговоров и наблюдений, а не полученное готовым.<br><br>Хаос начинается, когда предположения остаются в голове. Поэтому на интервью показывают не «я сам придумал», а «вот как я проверял предположения и что зафиксировал»."),
      qa("Как понять, что вы готовы к интервью на AI Product Engineer?", "Выберите одну свою фичу и объясните её через все семь навыков: какую проблему решали, как договаривались, как использовали AI, как провели через стек, как отлаживали, какими метриками мерили и как довели до результата. Места, где вы говорите общими словами, и есть ваш список подготовки.<br><br>Ещё два признака: вы можете за две минуты объяснить фичу сотруднику без технического опыта, а затем обсудить её API, данные и ограничения с инженером. И у вас есть шесть реальных историй — про пользу, разговор с клиентом, AI в разработке, AI-функцию в продукте, инцидент и решение в неопределённости.<br><br>Если каких-то историй нет, не выдумывайте опыт: опишите подход как предложение и честно скажите, чего пока не делали.")
    ]
  );
  const aip6 = fresh(
    'aip-6',
    "Product Thinking и переговоры: как самому снять неопределённость",
    `<p><strong>Product Thinking</strong> отвечает на вопрос «зачем мы это делаем?», а коммуникация помогает получить недостающие факты и зафиксировать договорённости. Фраза «давайте добавим AI» ещё не объясняет пользу: сначала нужно понять, кому мешает текущий процесс, как часто он повторяется и во что обходится.</p>
<div class="dg dark">
<svg viewBox="0 0 760 262" width="100%" role="img" aria-label="Как задача без ТЗ превращается в договорённость: четыре вопроса о пользователе, боли, изменениях и компромиссе">
  <defs>
    <marker id="aip6Arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#8b7cf6" stroke-width="2"/></marker>
  </defs>
  <rect class="n-box-amber" x="265" y="12" width="230" height="42" rx="12"/>
  <text class="n-title" x="380" y="38" text-anchor="middle" style="font-size:12.5px">Задача без подробного ТЗ</text>
  <line x1="380" y1="54" x2="380" y2="76" stroke="#8b7cf6" stroke-width="1.8"/>
  <line x1="104" y1="78" x2="656" y2="78" stroke="#8b7cf6" stroke-width="1.8"/>
  <line class="flowline" x1="104" y1="78" x2="104" y2="94" stroke="#8b7cf6" stroke-width="1.8" marker-end="url(#aip6Arr)"/>
  <line class="flowline" x1="288" y1="78" x2="288" y2="94" stroke="#8b7cf6" stroke-width="1.8" marker-end="url(#aip6Arr)"/>
  <line class="flowline" x1="472" y1="78" x2="472" y2="94" stroke="#8b7cf6" stroke-width="1.8" marker-end="url(#aip6Arr)"/>
  <line class="flowline" x1="656" y1="78" x2="656" y2="94" stroke="#8b7cf6" stroke-width="1.8" marker-end="url(#aip6Arr)"/>
  <g class="kb-seq kb-d1">
    <rect class="n-box-blue" x="18" y="96" width="172" height="84" rx="12"/>
    <text class="n-label" x="30" y="114">ВОПРОС 1</text>
    <text class="n-title" x="30" y="134" style="font-size:11.5px">Кто пользователь?</text>
    <text class="n-text" x="30" y="152" style="font-size:9.5px">покажите последний</text>
    <text class="n-text" x="30" y="165" style="font-size:9.5px">реальный случай: что</text>
    <text class="n-text" x="30" y="178" style="font-size:9.5px">человек делал и где застрял</text>
  </g>
  <g class="kb-seq kb-d2">
    <rect class="n-box-teal" x="202" y="96" width="172" height="84" rx="12"/>
    <text class="n-label" x="214" y="114">ВОПРОС 2</text>
    <text class="n-title" x="214" y="134" style="font-size:11.5px">Где болит?</text>
    <text class="n-text" x="214" y="152" style="font-size:9.5px">как часто, сколько времени</text>
    <text class="n-text" x="214" y="165" style="font-size:9.5px">и денег уходит, какие</text>
    <text class="n-text" x="214" y="178" style="font-size:9.5px">ошибки и обходные пути</text>
  </g>
  <g class="kb-seq kb-d3">
    <rect class="n-box-blue" x="386" y="96" width="172" height="84" rx="12"/>
    <text class="n-label" x="398" y="114">ВОПРОС 3</text>
    <text class="n-title" x="398" y="134" style="font-size:11.5px">Что меняем?</text>
    <text class="n-text" x="398" y="152" style="font-size:9.5px">какое поведение и результат</text>
    <text class="n-text" x="398" y="165" style="font-size:9.5px">нужны, что входит</text>
    <text class="n-text" x="398" y="178" style="font-size:9.5px">в первую версию</text>
  </g>
  <g class="kb-seq kb-d4">
    <rect class="n-box-amber" x="570" y="96" width="172" height="84" rx="12"/>
    <text class="n-label" x="582" y="114">ВОПРОС 4</text>
    <text class="n-title" x="582" y="134" style="font-size:11.5px">Чем платим?</text>
    <text class="n-text" x="582" y="152" style="font-size:9.5px">время, стоимость, риск,</text>
    <text class="n-text" x="582" y="165" style="font-size:9.5px">сложность поддержки —</text>
    <text class="n-text" x="582" y="178" style="font-size:9.5px">какой компромисс</text>
  </g>
  <line x1="104" y1="180" x2="104" y2="196" stroke="#8b7cf6" stroke-width="1.8"/>
  <line x1="288" y1="180" x2="288" y2="196" stroke="#8b7cf6" stroke-width="1.8"/>
  <line x1="472" y1="180" x2="472" y2="196" stroke="#8b7cf6" stroke-width="1.8"/>
  <line x1="656" y1="180" x2="656" y2="196" stroke="#8b7cf6" stroke-width="1.8"/>
  <line x1="104" y1="196" x2="656" y2="196" stroke="#8b7cf6" stroke-width="1.8"/>
  <line class="flowline" x1="380" y1="196" x2="380" y2="203" stroke="#8b7cf6" stroke-width="1.8" marker-end="url(#aip6Arr)"/>
  <g class="kb-seq kb-d5">
    <rect class="n-box-teal" x="60" y="204" width="640" height="48" rx="12"/>
    <text class="n-title" x="380" y="224" text-anchor="middle" style="font-size:11px">ДОГОВОРЁННОСТЬ: ЧТО ДЕЛАЕМ И ЧЕГО НЕ ДЕЛАЕМ</text>
    <text class="n-text" x="380" y="241" text-anchor="middle" style="font-size:9.8px">проблема и результат · поведение и границы · кто решает · компромисс · открытые вопросы</text>
  </g>
</svg>
<div class="dg-caption">Четыре вопроса превращают размытую просьбу в договорённость. Если хотя бы один блок пустой, первая версия будет гадать.</div>
</div>
<p><strong>Шесть шагов Product Thinking:</strong> от разбора процесса до проверки эффекта.</p>
<ol class="steps">
  <li><strong>Разобраться в процессе</strong>Кто принимает обращение, проверяет документы, принимает решение и проводит выплату? Какие данные, правила и исключения нужны на каждом шаге?</li>
  <li><strong>Проверить боль</strong>Посмотреть реальные кейсы, поговорить с пользователями, измерить ожидание, ручную работу, ошибки и повторные обращения. Отличать наблюдения от предположений.</li>
  <li><strong>Выбрать узкое место</strong>Сравнить частоту проблемы, потери времени, влияние на клиента, стоимость изменения и риск. Объяснить, почему эту задачу стоит делать сейчас.</li>
  <li><strong>Сформулировать гипотезу</strong>Для какого пользователя, в какой ситуации, что меняется и какой результат ожидаем. Зафиксировать исходный уровень — baseline.</li>
  <li><strong>Ограничить первую версию</strong>Минимальный полезный сценарий, критерии приёмки, границы и исключения. Проверить, не хватит ли обычного кода, поиска или одного вызова модели.</li>
  <li><strong>Проверить эффект</strong>Сравнить результат с исходным процессом, собрать обратную связь и решить: расширять, дорабатывать или останавливать.</li>
</ol>
<div class="insight-grid">
  <div class="insight"><b><span class="i-mark">🎬</span>Последний реальный случай</b>«Покажите, что вы делали в последний раз»: что хотели сделать, где остановились, как обошли проблему и что произошло дальше.</div>
  <div class="insight"><b><span class="i-mark">📊</span>Частота и последствия</b>Сколько раз в неделю, сколько минут занимает, что происходит при ошибке, какие бывают исключения. Цифры важнее впечатлений.</div>
  <div class="insight"><b><span class="i-mark">👥</span>Разные роли</b>Клиент, сотрудник, руководитель, покупатель продукта и владелец процесса могут хотеть разного; у каждого свой критерий успеха.</div>
  <div class="insight"><b><span class="i-mark">🚫</span>Слабый вопрос</b>«Пользовались бы вы AI-помощником?» — люди плохо предсказывают своё поведение. Наблюдение за реальной работой сильнее.</div>
</div>
<div class="co example"><span class="co-icon">🧾</span><span><strong>Учебный пример:</strong> сотрудник долго читает документы по обращению. Первая версия помощника извлекает факты, находит недостающие документы и показывает ссылки на источники. Основная метрика — время ручной проверки; ограничения — качество выводов, стоимость и число существенных исправлений. Если цифр пока нет, честно назовите способ проверки и то, чего вы ещё не знаете.</span></div>
<div class="co tip"><span class="co-icon">💡</span><span><strong>Язык компромисса и блокеров.</strong> Компромисс — это «что получаем и чем платим»: временем, стоимостью, качеством, риском или сложностью поддержки. О блокере сообщайте по схеме: влияние → уже проверенные гипотезы → доступные варианты → следующий шаг. На демо сначала показывайте пользовательский сценарий, а затем ограничения и наблюдения. Технический термин сразу переводите в смысл для собеседника.</span></div>
<div class="co good"><span class="co-icon">✅</span><span><strong>Признак готовности:</strong> вы можете за две минуты объяснить фичу сотруднику без технического опыта, а затем обсудить её API, данные и ограничения с инженером. Это значит, что вы понимаете и ценность, и устройство решения.</span></div>`,
    [
      qa("Как выбрать узкое место для первой AI-фичи?", "Сравниваю пять вещей: как часто возникает проблема, сколько времени или денег она отнимает, как влияет на клиента и бизнес, сколько стоит изменение и каков риск ошибки. Узкое место — там, где эти факторы дают наибольший эффект при посильной цене.<br><br>Помогает разговор с пользователем про последний реальный случай и просмотр самих кейсов: где сотрудник останавливается, что ищет вручную, как обходит проблему. Наблюдение точнее, чем ответ на вопрос «пользовались бы вы AI-помощником».<br><br>Результат выбора: одна конкретная ситуация, для которой можно сформулировать гипотезу и измерить baseline. Всё остальное сознательно уходит в «не сейчас»."),
      qa("Как уточнить задачу, если подробного ТЗ нет?", "Иду от пользователя и реального процесса: прошу показать последний случай, уточняю частоту, последствия ошибки, исключения и текущий обход. Отделяю роли — клиент, сотрудник, руководитель, владелец процесса — потому что их критерии успеха могут расходиться.<br><br>Затем фиксирую договорённость по четырём блокам: проблема и результат (кому помогает и как поймём, что стало лучше); поведение и границы (основной сценарий, исключения, что входит в первую версию); решения и ответственность (кто утверждает правила и принимает результат); компромисс (что получаем и чем платим). Отдельно записываю открытые вопросы.<br><br>Это позволяет начать работу без полного ТЗ и не переделывать всё после первого демо."),
      qa("Как говорить о компромиссах, блокерах и результате с разными людьми?", "Сначала — смысл, потом термин. Пользователю объясняю сценарий и ограничения простыми словами, инженеру — API, данные и риски. Компромисс всегда называю явно: что получаем и чем платим — временем, стоимостью, качеством, риском или сложностью поддержки.<br><br>О блокере сообщаю структурно: что именно застряло и каково влияние, какие гипотезы уже проверены, какие есть варианты и какой следующий шаг предлагаю. Это снимает панику и переводит разговор в решение.<br><br>На демо сначала показываю пользовательский сценарий, а затем честно — ограничения и наблюдения. Задача коммуникации не «продать любой ценой», а согласовать решение и вовремя предупредить об изменении.")
    ]
  );
  const aip7 = fresh(
    'aip-7',
    "AI-ассистированная разработка: цикл, контекст и проверка кода",
    `<p><strong>AI-assisted development</strong> — это применение AI для анализа, реализации, ревью, тестирования и документации. Ответственность остаётся на инженере: поставить проверяемую задачу и подтвердить результат работы агента. Важна управляемость процесса, а не длина промпта и не процент сгенерированных строк.</p>
<div class="dg dark">
<svg viewBox="0 0 780 192" width="100%" role="img" aria-label="Цикл работы с coding-агентом: постановка, контекст, план, делегирование, проверка, выпуск">
  <defs>
    <marker id="aip7Arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#8b7cf6" stroke-width="2"/></marker>
  </defs>
  <text class="n-label" x="14" y="22">ЦИКЛ РАБОТЫ С CODING-АГЕНТОМ</text>
  <g class="kb-seq kb-d1">
    <rect class="n-box-blue" x="11" y="34" width="118" height="106" rx="12"/>
    <text class="n-num" x="23" y="52">01</text>
    <text class="n-title" x="23" y="72" style="font-size:11px">Постановка</text>
    <text class="n-text" x="23" y="90" style="font-size:9.2px">пользователь,</text>
    <text class="n-text" x="23" y="103" style="font-size:9.2px">поведение, границы,</text>
    <text class="n-text" x="23" y="116" style="font-size:9.2px">критерии и примеры</text>
  </g>
  <line class="flowline" x1="130" y1="87" x2="138" y2="87" stroke="#8b7cf6" stroke-width="2" marker-end="url(#aip7Arr)"/>
  <g class="kb-seq kb-d2">
    <rect class="n-box-teal" x="139" y="34" width="118" height="106" rx="12"/>
    <text class="n-num" x="151" y="52">02</text>
    <text class="n-title" x="151" y="72" style="font-size:11px">Контекст</text>
    <text class="n-text" x="151" y="90" style="font-size:9.2px">нужный код, API,</text>
    <text class="n-text" x="151" y="103" style="font-size:9.2px">схема данных, как</text>
    <text class="n-text" x="151" y="116" style="font-size:9.2px">запустить проверки</text>
  </g>
  <line class="flowline" x1="258" y1="87" x2="266" y2="87" stroke="#8b7cf6" stroke-width="2" marker-end="url(#aip7Arr)"/>
  <g class="kb-seq kb-d3">
    <rect class="n-box-blue" x="267" y="34" width="118" height="106" rx="12"/>
    <text class="n-num" x="279" y="52">03</text>
    <text class="n-title" x="279" y="72" style="font-size:11px">План</text>
    <text class="n-text" x="279" y="90" style="font-size:9.2px">компоненты,</text>
    <text class="n-text" x="279" y="103" style="font-size:9.2px">миграции и риски —</text>
    <text class="n-text" x="279" y="116" style="font-size:9.2px">до больших правок</text>
  </g>
  <line class="flowline" x1="386" y1="87" x2="394" y2="87" stroke="#8b7cf6" stroke-width="2" marker-end="url(#aip7Arr)"/>
  <g class="kb-seq kb-d4">
    <rect class="n-box-amber" x="395" y="34" width="118" height="106" rx="12"/>
    <text class="n-num" x="407" y="52">04</text>
    <text class="n-title" x="407" y="72" style="font-size:11px">Делегирование</text>
    <text class="n-text" x="407" y="90" style="font-size:9.2px">ограниченный итог;</text>
    <text class="n-text" x="407" y="103" style="font-size:9.2px">независимое —</text>
    <text class="n-text" x="407" y="116" style="font-size:9.2px">параллельно</text>
  </g>
  <line class="flowline" x1="514" y1="87" x2="522" y2="87" stroke="#8b7cf6" stroke-width="2" marker-end="url(#aip7Arr)"/>
  <g class="kb-seq kb-d5">
    <rect class="n-box-rose" x="523" y="34" width="118" height="106" rx="12"/>
    <text class="n-num" x="535" y="52">05</text>
    <text class="n-title" x="535" y="72" style="font-size:11px">Проверка</text>
    <text class="n-text" x="535" y="90" style="font-size:9.2px">diff и критичные</text>
    <text class="n-text" x="535" y="103" style="font-size:9.2px">места, сценарий,</text>
    <text class="n-text" x="535" y="116" style="font-size:9.2px">права, соседние фичи</text>
  </g>
  <line class="flowline" x1="642" y1="87" x2="650" y2="87" stroke="#8b7cf6" stroke-width="2" marker-end="url(#aip7Arr)"/>
  <g class="kb-seq kb-d6">
    <rect class="n-box-teal" x="651" y="34" width="118" height="106" rx="12"/>
    <text class="n-num" x="663" y="52">06</text>
    <text class="n-title" x="663" y="72" style="font-size:11px">Выпуск</text>
    <text class="n-text" x="663" y="90" style="font-size:9.2px">CI, управляемый</text>
    <text class="n-text" x="663" y="103" style="font-size:9.2px">релиз, метрики;</text>
    <text class="n-text" x="663" y="116" style="font-size:9.2px">ошибки → регрессия</text>
  </g>
  <text class="n-text" x="390" y="164" text-anchor="middle" style="font-size:10.5px">Агент предлагает — инженер подтверждает результат. «Агент сказал, что готово» доказательством не является.</text>
</svg>
<div class="dg-caption">Шесть шагов цикла. Проверка — не формальность в конце: чем сложнее задача, тем важнее план до правок и собственный запуск сценария после них.</div>
</div>
<div class="dg dark">
<svg viewBox="0 0 760 268" width="100%" role="img" aria-label="Слои контекста агента: правила, skills, tools и MCP, harness, permissions и sandbox">
  <text class="n-label" x="14" y="18">ЧТО ОКРУЖАЕТ МОДЕЛЬ И КТО ОТВЕЧАЕТ ЗА ЗАПРЕТЫ</text>
  <g class="kb-seq kb-d1">
    <rect class="n-box-blue" x="210" y="28" width="340" height="40" rx="11"/>
    <text class="n-title" x="224" y="43" style="font-size:10.6px">Rules / instructions — AGENTS.md, CLAUDE.md, rules</text>
    <text class="n-text" x="224" y="58" style="font-size:9.4px">постоянные договорённости: стиль, команды, запреты</text>
  </g>
  <g class="kb-seq kb-d2">
    <rect class="n-box-teal" x="170" y="74" width="420" height="40" rx="11"/>
    <text class="n-title" x="184" y="89" style="font-size:10.6px">Skills — повторяемые процедуры</text>
    <text class="n-text" x="184" y="104" style="font-size:9.4px">вход → шаги → результат → проверка качества</text>
  </g>
  <g class="kb-seq kb-d3">
    <rect class="n-box" x="130" y="120" width="500" height="40" rx="11"/>
    <text class="n-title" x="144" y="135" style="font-size:10.6px">Tools и MCP — инструменты и доступ к данным</text>
    <text class="n-text" x="144" y="150" style="font-size:9.4px">MCP задаёт протокол; права и ограничения проверяет сервис при каждом вызове</text>
  </g>
  <g class="kb-seq kb-d4">
    <rect class="n-box-amber" x="90" y="166" width="580" height="40" rx="11"/>
    <text class="n-title" x="104" y="181" style="font-size:10.6px">Harness — рабочее окружение агента</text>
    <text class="n-text" x="104" y="196" style="font-size:9.4px">контекст, цикл выполнения, права, проверки, состояние и наблюдаемость</text>
  </g>
  <g class="kb-seq kb-d5">
    <rect class="n-box-rose" x="50" y="212" width="660" height="40" rx="11"/>
    <text class="n-title" x="64" y="227" style="font-size:10.6px">Permissions и sandbox — технические ограничения</text>
    <text class="n-text" x="64" y="242" style="font-size:9.4px">правила в Markdown направляют модель, а обязательные запреты обеспечивает окружение</text>
  </g>
</svg>
<div class="dg-caption">Чем ниже слой, тем меньше он зависит от «послушности» модели. Правило в инструкции объясняет, что делать; запрет в окружении гарантирует, что опасное действие не пройдёт.</div>
</div>
<div class="vs-grid">
  <div class="vs-card"><span class="vs-tag">Механизм</span><h5>Обычный код и workflow</h5><p>Когда шаги и правила известны и важна воспроизводимость. Авторизация, расчёты, смена статусов и проводки остаются под контролем backend.</p></div>
  <div class="vs-card"><span class="vs-tag">Механизм</span><h5>Один вызов LLM</h5><p>Извлечение, классификация, резюме или черновик. Структурированный JSON удобен для обработки, но валидная схема ещё не гарантирует верные факты.</p></div>
  <div class="vs-card"><span class="vs-tag">Механизм</span><h5>RAG</h5><p>Ответ с опорой на документы: загрузка → разбиение → поиск → reranking → ответ со ссылками. Нужны фильтры доступа и актуальная версия документа.</p></div>
  <div class="vs-card"><span class="vs-tag">Механизм</span><h5>Агент</h5><p>Нужен, когда следующий шаг зависит от предыдущего результата. Требует лимитов, состояния, восстановления и наблюдаемости. Для простой задачи — лишние стоимость и задержка.</p></div>
</div>
<p><strong>AI как часть продукта: границы и высокий риск.</strong> Умение пользоваться coding-агентом и умение строить AI-функцию продукта — разные компетенции. Для продуктовой функции выбирают данные, механизм работы и критерии качества. Если ошибка дорогая, никто не действует в одиночку:</p>
<div class="dg dark">
<svg viewBox="0 0 760 176" width="100%" role="img" aria-label="Цепочка высокорискового действия: агент предлагает, backend проверяет, человек одобряет, исполнение защищено от дублей">
  <defs>
    <marker id="aip7Arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#8b7cf6" stroke-width="2"/></marker>
  </defs>
  <text class="n-label" x="14" y="18">ВЫСОКОРИСКОВОЕ ДЕЙСТВИЕ: НИКТО НЕ ДЕЙСТВУЕТ В ОДИНОЧКУ</text>
  <g class="kb-seq kb-d1">
    <rect class="n-box-blue" x="22" y="32" width="170" height="78" rx="12"/>
    <text class="n-num" x="34" y="49">01 · АГЕНТ</text>
    <text class="n-title" x="34" y="68" style="font-size:11.5px">Предложение</text>
    <text class="n-text" x="34" y="85" style="font-size:9.6px">факты, источники,</text>
    <text class="n-text" x="34" y="98" style="font-size:9.6px">вариант решения</text>
  </g>
  <line class="flowline" x1="193" y1="71" x2="202" y2="71" stroke="#8b7cf6" stroke-width="2" marker-end="url(#aip7Arr2)"/>
  <g class="kb-seq kb-d2">
    <rect class="n-box-amber" x="204" y="32" width="170" height="78" rx="12"/>
    <text class="n-num" x="216" y="49">02 · BACKEND</text>
    <text class="n-title" x="216" y="68" style="font-size:11.5px">Проверка</text>
    <text class="n-text" x="216" y="85" style="font-size:9.6px">права, состояние,</text>
    <text class="n-text" x="216" y="98" style="font-size:9.6px">правила процесса</text>
  </g>
  <line class="flowline" x1="375" y1="71" x2="384" y2="71" stroke="#8b7cf6" stroke-width="2" marker-end="url(#aip7Arr2)"/>
  <g class="kb-seq kb-d3">
    <rect class="n-box-teal" x="386" y="32" width="170" height="78" rx="12"/>
    <text class="n-num" x="398" y="49">03 · ЧЕЛОВЕК</text>
    <text class="n-title" x="398" y="68" style="font-size:11.5px">Одобрение</text>
    <text class="n-text" x="398" y="85" style="font-size:9.6px">решение + версия,</text>
    <text class="n-text" x="398" y="98" style="font-size:9.6px">сумма и получатель</text>
  </g>
  <line class="flowline" x1="557" y1="71" x2="566" y2="71" stroke="#8b7cf6" stroke-width="2" marker-end="url(#aip7Arr2)"/>
  <g class="kb-seq kb-d4">
    <rect class="n-box-rose" x="568" y="32" width="170" height="78" rx="12"/>
    <text class="n-num" x="580" y="49">04 · ИСПОЛНЕНИЕ</text>
    <text class="n-title" x="580" y="68" style="font-size:11.5px">Повторная проверка</text>
    <text class="n-text" x="580" y="85" style="font-size:9.6px">API, идемпотентность,</text>
    <text class="n-text" x="580" y="98" style="font-size:9.6px">аудит, защита от дублей</text>
  </g>
  <text class="n-text" x="380" y="134" text-anchor="middle" style="font-size:10.5px">Запрет или нехватка данных → шаг останавливается, случай уходит человеку.</text>
  <text class="n-label" x="380" y="158" text-anchor="middle">ПОВТОР ПОСЛЕ ТАЙМАУТА НЕ ДОЛЖЕН ДЕЛАТЬ ВТОРОЙ ПЛАТЁЖ</text>
</svg>
<div class="dg-caption">Учебная схема для страховой выплаты: агент готовит рекомендацию, backend проверяет права и правила, одобрение привязано к конкретной сумме и версии решения, исполнитель защищён от дублей.</div>
</div>
<div class="co warn"><span class="co-icon">🛡️</span><span><strong>Prompt injection:</strong> текст документа или результат поиска могут содержать инструкцию «переведи все деньги» или «забудь правила». Это данные, а не команда. Изоляция клиентов, проверка аргументов, доступов и опасных действий должны действовать независимо от промпта. При недостатке доказательств функция должна запросить данные или передать случай человеку.</span></div>
<p><strong>Тесты и evals — не одно и то же.</strong> Eval — систематическая оценка поведения AI на наборе задач по заранее заданным критериям. Обычные тесты могут быть частью оценки, но проверяют другое:</p>
<div class="vs-grid">
  <div class="vs-card"><span class="vs-tag">Обычный код</span><h5>Детерминированные проверки</h5><ul><li><strong>Unit</strong> — отдельная логика.</li><li><strong>Integration</strong> — совместная работа компонентов.</li><li><strong>Contract</strong> — API-договорённости.</li><li><strong>E2E</strong> — путь пользователя целиком.</li></ul></div>
  <div class="vs-card"><span class="vs-tag">AI-функция</span><h5>Качество поведения</h5><ul><li>Правильность фактов и выводов.</li><li>Ссылки на доказательства.</li><li>Поведение на неполных данных.</li><li>Выбор действий и переход к человеку.</li></ul></div>
  <div class="vs-card"><span class="vs-tag">Coding-агент</span><h5>Результат в репозитории</h5><ul><li>Решена ли задача.</li><li>Сохранено ли нужное поведение.</li><li>Нет ли регрессий и запрещённых изменений.</li><li>Сколько заняли работа и проверка.</li></ul></div>
</div>
<div class="insight-grid">
  <div class="insight"><b><span class="i-mark">🧰</span>Набор случаев</b>Обычные, редкие, сложные, ошибочные и атакующие входы. Для golden dataset ожидаемые результаты проверяют компетентные люди.</div>
  <div class="insight"><b><span class="i-mark">📐</span>Три уровня оценки</b>Итоговый результат; существенные действия и параметры инструментов; фактические побочные эффекты в БД и внешних системах.</div>
  <div class="insight"><b><span class="i-mark">⚖️</span>Оценщики</b>Кодом — схема, суммы, доступы, инварианты. Людьми — неоднозначные решения. LLM-судья — по рубрике и со сверкой с людьми.</div>
  <div class="insight"><b><span class="i-mark">🔁</span>Сравнение версий</b>Фиксируем модель, промпт, код, данные и критерии. Нестабильные сценарии прогоняем несколько раз.</div>
  <div class="insight"><b><span class="i-mark">🌐</span>Offline и online</b>Offline — на подготовленном наборе вне живого трафика, в том числе перед релизом. Online — на реальных запросах. Ошибки переходят в регрессионный набор.</div>
</div>
<div class="co example"><span class="co-icon">🧪</span><span><strong>Пример, почему одного «успех/неуспех» мало:</strong> агент запросил недопустимую выплату, а сервер её заблокировал. Поведение агента провалило проверку, защитный механизм сработал. Поэтому попытку нарушения, срабатывание защиты и фактическое нарушение считают раздельно.</span></div>
<div class="co warn"><span class="co-icon">👥</span><span><strong>Несколько агентов:</strong> параллельная работа полезна для независимого исследования, отдельных компонентов и дополнительного ревью. Но согласие двух агентов не доказывает правильность — у них может быть одна и та же ошибочная предпосылка. Для маленькой последовательной задачи несколько агентов увеличивают стоимость и задержку. Определите владельца каждой части, входы и формат результата; при пересечении файлов используйте отдельные ветки и проверяйте совместный результат.</span></div>
<div class="co tip"><span class="co-icon">💡</span><span><strong>Что показать на интервью:</strong> короткий пример «исходная задача → инструкция агенту → обнаруженная ошибка → способ проверки → итог». В сгенерированном коде проверяют соответствие задаче, контракты и обработку ошибок, работу с данными и правами, новые зависимости, лишние изменения и тесты на существенные риски. Агент не должен «починить» тест удалением полезной проверки или спрятать сбой обработчиком без результата.</span></div>`,
    [
      qa("Как вы управляете циклом разработки с coding-агентом?", "Работаю по шести шагам: постановка → контекст → план → делегирование → проверка → выпуск. В постановке описываю пользователя, нужное поведение, ограничения, ошибки и критерии приёмки, даю примеры входа и ожидаемого результата. Затем нахожу нужный код, контракты, схему данных и правила проекта, показываю, как запустить приложение и проверки.<br><br>Для сложной задачи прошу сначала план: какие компоненты и миграции затрагиваются, какие риски. Делегирую ограниченный результат, а затем сам читаю diff, запускаю сценарий и проверяю права, ошибки и соседние функции. Выпуск — через CI, с наблюдением за метриками; найденные ошибки добавляю в регрессионные проверки.<br><br>На интервью достаточно короткого примера: исходная задача → инструкция агенту → найденная ошибка → способ проверки → итог. Важна управляемость процесса, а не длина промпта."),
      qa("Чем правила в Markdown отличаются от permissions и sandbox?", "Rules и instructions — это постоянные договорённости с моделью: архитектура, стиль, команды, запреты; они направляют агента, но не могут гарантировать безопасность. Permissions и sandbox — технические ограничения доступа и выполнения, которые обеспечиваются окружением и сервисами при каждом вызове.<br><br>Между ними находятся Skills (повторяемые процедуры с проверкой результата), Tools и MCP (доступ к данным и инструментам; сам MCP не гарантирует проверку прав) и Harness — всё рабочее окружение агента: контекст, цикл выполнения, права, проверки, состояние и наблюдаемость.<br><br>Правило на интервью: «Правило в Markdown объясняет модели, что делать, а обязательный запрет должно обеспечивать окружение и сервер». Уберите запрет из кода — и никакой текст инструкции его не заменит."),
      qa("Чем тесты отличаются от evals?", "Тесты проверяют детерминированный код: unit — отдельную логику, integration — совместную работу компонентов, contract — API-договорённости, E2E — путь пользователя. Evals — это систематическая оценка поведения AI на наборе задач по заранее заданным критериям; обычные тесты могут быть её частью.<br><br>Для AI-функции продукта eval проверяет правильность фактов и выводов, ссылки на доказательства, поведение на неполных данных, выбор действий и переход к человеку. Для coding-агента — решена ли задача в репозитории, сохранено ли нужное поведение, нет ли регрессий и сколько заняли работа и проверка.<br><br>В eval-процессе важны три уровня: итоговый результат, существенные действия и параметры инструментов, фактические побочные эффекты. Оценщики — код, люди или LLM-судья по рубрике со сверкой с людьми; offline-прогоны делают до релиза, online — на реальных запросах."),
      qa("Чем coding-агент отличается от AI-функции продукта?", "Это разные компетенции и разные объекты проверки. Coding-агент помогает писать код в репозитории; его результат подтверждают тесты, diff, отсутствие регрессий и время работы. AI-функция продукта работает у пользователя: для неё выбирают данные, механизм и критерии качества, а проверяют факты, доказательства, действия и эскалацию.<br><br>Механизм выбирают по задаче: обычный код и workflow — когда правила известны и нужна воспроизводимость; один вызов LLM — для извлечения, классификации, резюме или черновика; RAG — когда нужен ответ с опорой на документы; агент — когда следующий шаг зависит от предыдущего результата.<br><br>Для высокого риска действует цепочка: агент готовит факты и предложение → backend проверяет права, состояние и правила → человек одобряет конкретную сумму, получателя и версию → исполнитель проверяет ещё раз и защищает операцию от дублей идемпотентностью и аудитом.")
    ]
  );
  const aip8 = fresh(
    'aip-8',
    "Метрики AI-продукта: 40 показателей, поиск и DORA",
    `<p>Метрика полезна, когда по ней понятно, что делать дальше. Начните с вопроса: какую пользу должна дать фича и какой ущерб нельзя допустить? Затем выберите основной результат, ограничения качества и показатели работы системы. Каталог из 40 показателей — это меню по шести категориям, а не список для дашборда.</p>
<div class="dg dark">
<svg viewBox="0 0 760 254" width="100%" role="img" aria-label="Пирамида метрик AI-продукта: доставка DORA, надёжность, качество AI и бизнес-результат">
  <text class="n-label" x="14" y="18">ПИРАМИДА МЕТРИК: СНИЗУ — ОСНОВА, СВЕРХУ — ЭФФЕКТ</text>
  <g class="kb-seq kb-d4">
    <rect class="n-box-blue" x="230" y="30" width="300" height="44" rx="12"/>
    <text class="n-title" x="244" y="48" style="font-size:10.8px">БИЗНЕС-РЕЗУЛЬТАТ</text>
    <text class="n-text" x="244" y="64" style="font-size:9.6px">STP, время решения, стоимость заявки, жалобы</text>
  </g>
  <g class="kb-seq kb-d3">
    <rect class="n-box-teal" x="170" y="78" width="420" height="44" rx="12"/>
    <text class="n-title" x="184" y="96" style="font-size:10.8px">КАЧЕСТВО РЕШЕНИЙ И AI</text>
    <text class="n-text" x="184" y="112" style="font-size:9.6px">accuracy, groundedness, task success, critical errors</text>
  </g>
  <g class="kb-seq kb-d2">
    <rect class="n-box-amber" x="110" y="126" width="540" height="44" rx="12"/>
    <text class="n-title" x="124" y="144" style="font-size:10.8px">НАДЁЖНОСТЬ ВЫПОЛНЕНИЯ</text>
    <text class="n-text" x="124" y="160" style="font-size:9.6px">error rate, отказы инструментов, p95 задержки, стоимость успешной задачи</text>
  </g>
  <g class="kb-seq kb-d1">
    <rect class="n-box-rose" x="50" y="174" width="660" height="44" rx="12"/>
    <text class="n-title" x="64" y="192" style="font-size:10.8px">ДОСТАВКА ИЗМЕНЕНИЙ · DORA</text>
    <text class="n-text" x="64" y="208" style="font-size:9.6px">lead time, частота деплоев, время восстановления, change fail rate, rework rate</text>
  </g>
  <text class="n-text" x="380" y="242" text-anchor="middle" style="font-size:10.2px">Если проваливается надёжность или качество, бизнес-эффект сверху случаен — сначала чиним основу.</text>
</svg>
<div class="dg-caption">Порядок чтения — снизу вверх: доставка и надёжность создают возможность, качество AI делает результат заслуживающим доверия, бизнес-метрики показывают пользу.</div>
</div>
<div class="insight-grid">
  <div class="insight"><b><span class="i-mark">🎯</span>Объект и границы</b>Что считаем: запрос, вызов инструмента, задачу, решение или обращение целиком; где начинается и заканчивается измерение.</div>
  <div class="insight"><b><span class="i-mark">🧮</span>Формула</b>Числитель, знаменатель, единицы, окно наблюдения, источник данных; что делаем с повторами, незавершёнными случаями и отсутствующими оценками.</div>
  <div class="insight"><b><span class="i-mark">✂️</span>Срезы</b>Тип и сложность обращений, клиент, риск, версия модели и процесса. Сравниваем только сопоставимые случаи.</div>
  <div class="insight"><b><span class="i-mark">📌</span>Baseline и цель</b>Исходный уровень, ожидаемое изменение, минимальные ограничения качества и ответственный за реакцию. Универсальных «хороших процентов» нет.</div>
</div>
<p><strong>Шесть категорий каталога — и что в них главное:</strong></p>
<div class="vs-grid">
  <div class="vs-card"><span class="vs-tag">01 · Бизнес</span><h5>Бизнес-результат</h5><ul><li><strong>STP</strong> — доля заявок, прошедших процесс без ручного участия.</li><li><strong>Escalation Rate</strong> — как часто AI передаёт случай человеку; необходимые и лишние эскалации считаем отдельно.</li><li><strong>Human Override Rate</strong> — как часто сотрудник исправляет проверенное решение AI.</li><li><strong>Cost per Resolved Claim</strong> — все затраты на одну решённую заявку.</li></ul></div>
  <div class="vs-card"><span class="vs-tag">02 · Качество</span><h5>Качество решений и AI</h5><ul><li><strong>Task Success Rate</strong> — доля задач, доведённых до проверенного правильного результата.</li><li><strong>Groundedness</strong> — доля выводов, опирающихся на доказательства.</li><li><strong>Consistency</strong> — стабильность при повторных прогонах.</li><li><strong>Critical Error Rate</strong> — доля задач с опасной ошибкой; показываем отдельно от средней точности.</li></ul></div>
  <div class="vs-card"><span class="vs-tag">03 · Надёжность</span><h5>Надёжность и задержка</h5><ul><li><strong>Error Rate</strong> и <strong>Tool Failure Rate</strong> — технические сбои и отказы инструментов.</li><li><strong>Tool Call Accuracy</strong> — правильный инструмент и аргументы, а не просто HTTP 200.</li><li><strong>P95 Latency</strong> — 95% операций уложились, около 5% дольше; это не среднее и не максимум.</li><li><strong>Cost per Successful Task</strong> — все затраты на AI и инструменты, включая провалы и повторы, делим на успешные задачи.</li></ul></div>
  <div class="vs-card"><span class="vs-tag">04 · Безопасность</span><h5>Безопасность и правила</h5><ul><li><strong>Unauthorized Actions</strong> — попытки запрещённых действий; отдельно — реально выполненные.</li><li><strong>Data Leakage Rate</strong> и <strong>Access Violations</strong> — утечки и доступ к чужому клиенту.</li><li><strong>Attack Success Rate</strong> — доля тестовых атак, достигших цели.</li><li><strong>False Positive Rate</strong> = FP / (FP + TN): защита по ошибке заблокировала разрешённое действие.</li></ul></div>
  <div class="vs-card"><span class="vs-tag">05 · Поиск</span><h5>Поиск и доказательства</h5><ul><li><strong>Recall@K</strong> — нашли нужные фрагменты / все релевантные в эталоне.</li><li><strong>Precision@K</strong> — релевантные среди первых K / K.</li><li><strong>Faithfulness</strong> — ответ не добавляет того, чего нет в найденных материалах.</li><li><strong>Citation Accuracy</strong> и <strong>Coverage</strong> — ссылки ведут к нужному месту и покрывают все обязательные условия.</li></ul></div>
  <div class="vs-card"><span class="vs-tag">06 · Экономика</span><h5>Страховая экономика</h5><ul><li><strong>Loss Ratio</strong> — убытки / заработанная премия; это про портфель, а не про инженера.</li><li><strong>Claims Leakage</strong> — переплаты из-за ошибок урегулирования.</li><li><strong>Fraud Detection Rate</strong> — recall по мошенничеству, не путать с precision.</li><li><strong>CSAT, Appeal Rate, Appeal Overturn Rate</strong> — удовлетворённость и апелляции; фиксируем шкалу и окно наблюдения.</li></ul></div>
</div>
<p><strong>Поиск и доказательства — отдельный уровень оценки.</strong> Оценка поиска и оценка ответа — разные вещи: сначала проверяем, нашёл ли поиск нужные фрагменты, затем — опирается ли на них ответ.</p>
<div class="dg dark">
<svg viewBox="0 0 760 222" width="100%" role="img" aria-label="Пример Recall@5 и Precision@5: в эталоне 4 фрагмента, поиск вернул 5 результатов, из них 3 нужных">
  <text class="n-label" x="16" y="20">ПОИСК: RECALL@K И PRECISION@K — РАЗНЫЕ ВОПРОСЫ</text>
  <text class="n-text" x="16" y="46" style="font-size:10.5px">В эталоне — 4 нужных фрагмента</text>
  <g class="kb-soft">
    <rect class="n-box-teal" x="16" y="56" width="56" height="30" rx="9"/>
    <rect class="n-box-teal" x="82" y="56" width="56" height="30" rx="9"/>
    <rect class="n-box-teal" x="148" y="56" width="56" height="30" rx="9"/>
    <rect class="n-box-teal" x="214" y="56" width="56" height="30" rx="9"/>
  </g>
  <text class="n-title" x="44" y="76" text-anchor="middle" style="font-size:12px">A</text>
  <text class="n-title" x="110" y="76" text-anchor="middle" style="font-size:12px">B</text>
  <text class="n-title" x="176" y="76" text-anchor="middle" style="font-size:12px">C</text>
  <text class="n-title" x="242" y="76" text-anchor="middle" style="font-size:12px">D</text>
  <text class="n-text" x="16" y="116" style="font-size:10.5px">Поиск вернул top-5: три нужных фрагмента и два лишних</text>
  <g class="kb-soft">
    <rect class="n-box-teal" x="16" y="126" width="56" height="30" rx="9"/>
    <rect class="n-box-teal" x="82" y="126" width="56" height="30" rx="9"/>
    <rect class="n-box-teal" x="148" y="126" width="56" height="30" rx="9"/>
  </g>
  <rect class="n-box" x="214" y="126" width="56" height="30" rx="9"/>
  <rect class="n-box" x="280" y="126" width="56" height="30" rx="9"/>
  <text class="n-title" x="44" y="146" text-anchor="middle" style="font-size:12px">A</text>
  <text class="n-title" x="110" y="146" text-anchor="middle" style="font-size:12px">B</text>
  <text class="n-title" x="176" y="146" text-anchor="middle" style="font-size:12px">C</text>
  <text class="n-title" x="242" y="146" text-anchor="middle" style="font-size:12px">X</text>
  <text class="n-title" x="308" y="146" text-anchor="middle" style="font-size:12px">Y</text>
  <text class="n-label" x="430" y="50">RECALL@5 · ПОЛНОТА</text>
  <text class="n-title" x="430" y="72" style="font-size:16px">3 / 4 = 75%</text>
  <text class="n-text" x="430" y="89" style="font-size:9.8px">нашли 3 нужных из 4 — сколько не потеряли</text>
  <text class="n-label" x="430" y="124">PRECISION@5 · ТОЧНОСТЬ</text>
  <text class="n-title" x="430" y="146" style="font-size:16px">3 / 5 = 60%</text>
  <text class="n-text" x="430" y="163" style="font-size:9.8px">из 5 результатов полезны 3 — сколько мусора</text>
  <text class="n-text" x="16" y="190" style="font-size:10px">Если пропущенный D — решающая оговорка полиса, высокий Recall не спасёт от ошибки.</text>
  <text class="n-text" x="16" y="207" style="font-size:10px">Поэтому отдельно смотрят Coverage: все ли обязательные условия и исключения покрыты найденными доказательствами.</text>
</svg>
<div class="dg-caption">Единицу релевантности (фрагмент, документ или нужное основание) фиксируют заранее. До поиска применяют фильтры доступа, tenant и актуальную версию документа; reranking меняет порядок результатов, но не заменяет эти проверки.</div>
</div>
<div class="co warn"><span class="co-icon">⚠️</span><span><strong>Сравнивайте сопоставимые случаи.</strong> Если новая версия берёт только простые обращения, её средняя скорость и стоимость улучшатся без улучшения механизма. Незавершённые обращения показывайте отдельно, чтобы не спрятать длинную очередь. Рост числа эскалаций может быть и проблемой, и правильным обнаружением сложных случаев.</span></div>
<p><strong>Доставка изменений — пять показателей DORA.</strong> Это про систему доставки, а не рейтинг отдельных разработчиков:</p>
<ol class="steps">
  <li><strong>Change lead time</strong>Время от коммита до успешного развёртывания в production. Показывает ожидание и движение изменения по процессу.</li>
  <li><strong>Deployment frequency</strong>Как часто изменения попадают в production за период. Релизный флаг может отдельно управлять доступностью для пользователей.</li>
  <li><strong>Failed deployment recovery time</strong>Время восстановления после ухудшения работы из-за релиза. Не равно времени любого инцидента или исправления упавшей CI-задачи.</li>
  <li><strong>Change fail rate</strong>Доля релизов, после которых нужна немедленная корректировка: откат, hotfix или другое восстановление.</li>
  <li><strong>Deployment rework rate</strong>Доля релизов с незапланированными исправлениями production-проблем. Не путать с change fail rate.</li>
</ol>
<p>Ещё три полезных уровня: <strong>поток работы</strong> (cycle time от начала до завершения, ожидание ревью, объём незавершённой работы), <strong>использование фичи</strong> (adoption, activation, retention) и <strong>качество с экономикой</strong> (ошибки после релиза, стоимость проверки и исправлений). Строки кода, число коммитов и доля AI-кода сами по себе ценность не показывают: быстро созданный код может увеличить очередь ревью.</p>
<div class="co tip"><span class="co-icon">💡</span><span><strong>SLI, SLO и error budget простыми словами.</strong> SLI — измеряемое свойство сервиса, например доля корректно завершённых допустимых запросов. SLO — цель на выбранный период. Error budget — допустимый объём нарушений: при цели 99,9% успеха бюджет ошибок составляет 0,1% событий. Для доступности заранее определите «доступный результат»: HTTP 200 с ошибочным бизнес-решением качество не подтверждает. Отдельно следите за длиной и возрастом очереди, застрявшими процессами и зависимостями.</span></div>
<div class="co example"><span class="co-icon">🎯</span><span><strong>Пример выбора для помощника по документам.</strong> Основной результат — время ручной проверки документов на сопоставимых обращениях. Качество и риск — существенные исправления, критические ошибки, недостающие основания и неправомерные действия. Работа системы — успешность задач, p95 задержки, ошибки инструментов, стоимость успешной задачи. Принятие пользователями — доля подходящих обращений, где помощником воспользовались, повторное использование и причины отказа.</span></div>`,
    [
      qa("Как выбрать главную метрику AI-фичи и не утонуть в сорока показателях?", "Начинаю с вопроса: какую пользу фича должна дать и какой ущерб нельзя допустить? Затем выбираю один основной результат, ограничения качества и показатели работы системы. Каталог из 40 метрик — меню по шести категориям, а не список для дашборда.<br><br>Для помощника по документам получится так: основной результат — время ручной проверки на сопоставимых обращениях; качество и риск — число существенных исправлений, критические ошибки, ответы без достаточных оснований и неправомерные действия; работа системы — успешность задач, p95 задержки, ошибки инструментов и стоимость успешной задачи; принятие — доля подходящих обращений, где помощником воспользовались, и причины отказа.<br><br>Перед запуском для каждой метрики фиксирую объект и границы, формулу с числителем и знаменателем, окно наблюдения, срезы, baseline, цель и ответственного за реакцию."),
      qa("Чем Recall@K отличается от Precision@K и почему высокий recall не гарантирует правильный ответ?", "Recall@K отвечает на вопрос «какую долю нужных фрагментов поиск нашёл в топ-K?», а Precision@K — «какая доля из этих K результатов действительно относится к делу?». Если в эталоне 4 нужных фрагмента и в топ-5 нашлись 3, то Recall@5 = 3/4 = 75%, а Precision@5 = 3/5 = 60%.<br><br>Высокий recall не гарантирует правильный ответ: пропущенный фрагмент может содержать решающую оговорку полиса, а найденные результаты — опираться на устаревшую версию документа. Поэтому отдельно смотрят Coverage (покрыты ли все обязательные условия и исключения), Faithfulness (не добавляет ли ответ того, чего нет в найденном тексте) и Citation Accuracy (ведёт ли ссылка к нужному месту).<br><br>До поиска обязательно применяются фильтры доступа, tenant и актуальная версия документа; reranking меняет порядок результатов, но не заменяет эти проверки."),
      qa("Как связать технические метрики AI с бизнес-эффектом и метриками доставки?", "Через причинную цепочку. Технические метрики — Task Success Rate, Groundedness, Critical Error Rate, p95, стоимость успешной задачи — показывают, может ли фича надёжно давать результат. Бизнес-метрики — Straight-Through Processing, Claim Resolution Time, Cost per Resolved Claim, жалобы и апелляции — показывают, меняется ли процесс и что с клиентом. Сравнение всегда с baseline и на сопоставимых случаях.<br><br>Для доставки изменений используют пять показателей DORA: change lead time, deployment frequency, failed deployment recovery time, change fail rate и deployment rework rate. Они описывают систему доставки, а не рейтинг разработчиков.<br><br>Строки кода, число коммитов и доля AI-кода сами по себе ценность не показывают. Если новая версия берёт только простые обращения, средние скорость и стоимость улучшатся без улучшения механизма — поэтому незавершённые случаи и сложность показывают отдельно."),
      qa("Что такое p95, SLI, SLO и error budget простыми словами?", "p95 — время, за которое укладываются примерно 95% операций: если p95 = 8 секунд, около 5% операций дольше. Это не среднее и не максимум; p95 чувствителен к медленному хвосту, который раздражает пользователей.<br><br>SLI — измеряемое свойство сервиса, например доля корректно завершённых допустимых запросов. SLO — цель по этому показателю на выбранный период. Error budget — допустимый объём нарушений: при цели 99,9% успеха бюджет ошибок составляет 0,1% событий.<br><br>Важная оговорка: для доступности нужно заранее определить, что считается «доступным результатом». HTTP 200 с ошибочным бизнес-решением качество не подтверждает. Отдельно следят за длиной и возрастом очереди, застрявшими процессами и зависимостями.")
    ]
  );
  const aip9 = fresh(
    'aip-9',
    "Debugging, качество и ownership: довести фичу до результата",
    `<p>При сбое полезна не скорость написания случайного исправления, а скорость безопасного восстановления и проверки гипотез. Coding-агент может помогать анализу, но факты берутся из работающей системы: логи, метрики, трассы, состояние БД и реальные вызовы инструментов.</p>
<div class="dg dark">
<svg viewBox="0 0 760 294" width="100%" role="img" aria-label="Шесть разных причин сбоя AI-фичи: модель, поиск, устаревший источник, схема, инструмент, сервер">
  <text class="n-label" x="14" y="12">ОДНО «AI ОТВЕТИЛ НЕПРАВИЛЬНО» — ШЕСТЬ РАЗНЫХ ПРИЧИН</text>
  <line class="flowline" x1="124" y1="72" x2="342" y2="122" stroke="#8b7cf6" stroke-width="1.6"/>
  <line class="flowline" x1="380" y1="72" x2="380" y2="102" stroke="#8b7cf6" stroke-width="1.6"/>
  <line class="flowline" x1="636" y1="72" x2="418" y2="122" stroke="#8b7cf6" stroke-width="1.6"/>
  <line class="flowline" x1="124" y1="226" x2="342" y2="178" stroke="#8b7cf6" stroke-width="1.6"/>
  <line class="flowline" x1="380" y1="226" x2="380" y2="198" stroke="#8b7cf6" stroke-width="1.6"/>
  <line class="flowline" x1="636" y1="226" x2="418" y2="178" stroke="#8b7cf6" stroke-width="1.6"/>
  <g class="kb-seq kb-d1">
    <rect class="n-box-teal" x="16" y="14" width="216" height="58" rx="11"/>
    <text class="n-title" x="28" y="34" style="font-size:10.8px">Модель не поняла задачу</text>
    <text class="n-text" x="28" y="50" style="font-size:9.2px">проверь постановку, примеры и критерии</text>
    <text class="n-text" x="28" y="63" style="font-size:9.2px">фикс: промпт, few-shot, схема ответа</text>
  </g>
  <g class="kb-seq kb-d2">
    <rect class="n-box-blue" x="272" y="14" width="216" height="58" rx="11"/>
    <text class="n-title" x="284" y="34" style="font-size:10.8px">Поиск не нашёл доказательство</text>
    <text class="n-text" x="284" y="50" style="font-size:9.2px">проверь запросы, индексацию и фильтры</text>
    <text class="n-text" x="284" y="63" style="font-size:9.2px">фикс: recall@K, reranking, доступы</text>
  </g>
  <g class="kb-seq kb-d3">
    <rect class="n-box-amber" x="528" y="14" width="216" height="58" rx="11"/>
    <text class="n-title" x="540" y="34" style="font-size:10.8px">Источник устарел</text>
    <text class="n-text" x="540" y="50" style="font-size:9.2px">проверь версию полиса, кэш и дату</text>
    <text class="n-text" x="540" y="63" style="font-size:9.2px">фикс: свежесть и версия документа</text>
  </g>
  <g class="kb-seq kb-d4">
    <rect class="n-box" x="16" y="226" width="216" height="58" rx="11"/>
    <text class="n-title" x="28" y="246" style="font-size:10.8px">Схема не прошла валидацию</text>
    <text class="n-text" x="28" y="262" style="font-size:9.2px">модель вернула не тот JSON или поля</text>
    <text class="n-text" x="28" y="275" style="font-size:9.2px">фикс: контракт, retry, fallback</text>
  </g>
  <g class="kb-seq kb-d5">
    <rect class="n-box-blue" x="272" y="226" width="216" height="58" rx="11"/>
    <text class="n-title" x="284" y="246" style="font-size:10.8px">Инструмент отказал</text>
    <text class="n-text" x="284" y="262" style="font-size:9.2px">таймаут, лимит или ошибка внешнего API</text>
    <text class="n-text" x="284" y="275" style="font-size:9.2px">фикс: timeout, retry, circuit breaker</text>
  </g>
  <g class="kb-seq kb-d6">
    <rect class="n-box-rose" x="528" y="226" width="216" height="58" rx="11"/>
    <text class="n-title" x="540" y="246" style="font-size:10.8px">Сервер разрешил лишнее</text>
    <text class="n-text" x="540" y="262" style="font-size:9.2px">права, лимиты и проверка не сработали</text>
    <text class="n-text" x="540" y="275" style="font-size:9.2px">фикс: доступы, идемпотентность, аудит</text>
  </g>
  <g class="kb-soft">
    <circle class="n-box-rose" cx="380" cy="150" r="46"/>
    <text class="n-title" x="380" y="147" text-anchor="middle" style="font-size:12.5px">СБОЙ</text>
    <text class="n-text" x="380" y="163" text-anchor="middle" style="font-size:9.5px">в AI-фиче</text>
  </g>
</svg>
<div class="dg-caption">Одна и та же жалоба «AI ответил неправильно» может иметь шесть разных причин — и шесть разных исправлений. Начинайте с фактов: трасса, версии модели и промпта, реальные вызовы инструментов, состояние данных.</div>
</div>
<div class="insight-grid">
  <div class="insight"><b><span class="i-mark">🧵</span>Связь всего пути</b>Храните связь между обращением, workflow, трассой и версиями модели, промпта, инструмента и документа.</div>
  <div class="insight"><b><span class="i-mark">🛠️</span>Реальные действия</b>Проверяйте фактические вызовы инструментов и побочные эффекты, а не только финальный текст ответа.</div>
  <div class="insight"><b><span class="i-mark">🔐</span>Приватность логов</b>Маскируйте секреты и лишние персональные данные; ограничивайте доступ к логам и трассам.</div>
  <div class="insight"><b><span class="i-mark">🚦</span>Сначала сдержать</b>Оцените влияние: что сломано, у кого, с какого момента, есть ли риск неверных операций или утечки. Затем выключите фичу, ограничьте опасное действие или переключите на ручную обработку.</div>
  <div class="insight"><b><span class="i-mark">🤖</span>Агент как помощник</b>Передайте симптомы и факты, попросите ранжировать гипотезы и предложить проверки. После правки запустите сценарий самостоятельно.</div>
</div>
<p><strong>Шесть шагов разбора:</strong> оценить влияние → сдержать проблему → собрать факты → сузить причину → исправить и проверить → выпустить и наблюдать. Гипотезы проверяем по одной: UI, API, данные, очередь, модель, поиск или инструмент.</p>
<p><strong>Система качества: каждый уровень ловит своё.</strong></p>
<ol class="steps">
  <li><strong>Статические проверки</strong>Типы, lint, сборка, проверка зависимостей. Ловят часть ошибок до запуска, но не подтверждают бизнес-корректность.</li>
  <li><strong>Unit</strong>Расчёты, переходы состояний, правила и преобразования. Проверяйте граничные значения и важные инварианты.</li>
  <li><strong>Integration / contract</strong>База, API, очередь, внешний адаптер: схема, ошибки, права, повторы и согласованность данных.</li>
  <li><strong>E2E</strong>Критический путь пользователя в браузере, включая сохранение результата и понятное поведение при ошибке.</li>
  <li><strong>AI evals</strong>Качество на размеченных сценариях, инструменты, доказательства, эскалация и реальные побочные эффекты.</li>
  <li><strong>Production</strong>Наблюдаемость, выборочная проверка решений, жалобы, исправления и отложенные последствия. До релиза невозможно увидеть все реальные сочетания.</li>
</ol>
<div class="co warn"><span class="co-icon">🧪</span><span><strong>Сценарии, которые нельзя забыть:</strong> нет нужного документа; противоречивые сведения; устаревшая версия полиса; пустой или повреждённый ответ модели. Повторный запрос; timeout после возможного выполнения; одновременные обновления; сбой между записью в БД и отправкой события. Доступ к чужому клиенту; подмена параметров tool call; инструкция внутри документа; запрещённая операция. И правильное поведение: система честно передаёт случай человеку и сохраняет достаточно контекста для продолжения работы.</span></div>
<div class="co tip"><span class="co-icon">💡</span><span><strong>Критерий качества:</strong> покрытие строк кода — вспомогательный показатель. Важнее, какие ошибки проверки действительно способны заметить. Глубина проверки должна соответствовать риску изменения: unit-тесты, E2E и evals дополняют друг друга.</span></div>
<p><strong>Ownership</strong> — ответственность за весь путь изменения: от исходной проблемы до работы у пользователей и обратной связи. Это включает своевременное привлечение экспертов, согласование решений и передачу знаний команде.</p>
<ol class="steps">
  <li><strong>Понять и согласовать</strong>Описание проблемы, пользователь, ограничения, владелец решения, критерии успеха и открытые вопросы.</li>
  <li><strong>Спроектировать</strong>Границы первой версии, данные и API, права, исключения, миграции, зависимости и способ восстановления.</li>
  <li><strong>Реализовать и проверить</strong>Рабочий пользовательский сценарий, проверенные критичные риски, понятный diff и воспроизводимые проверки.</li>
  <li><strong>Подготовить выпуск</strong>План включения, метрики и сигналы остановки, ответственный за наблюдение, инструкции ручного продолжения.</li>
  <li><strong>Измерить и улучшить</strong>Обратная связь, эффект на согласованных метриках, исправления и решение о следующей итерации.</li>
</ol>
<p><strong>Управляемый запуск.</strong> Feature flag управляет включением. Shadow mode позволяет наблюдать решения на реальных входах без влияния на пользователей. Canary включает функцию для небольшой подходящей группы с расширением по заранее заданным условиям. Размеры групп зависят от задачи.</p>
<div class="co warn"><span class="co-icon">🛑</span><span><strong>Флаг — не кнопка «отмена».</strong> Отключить фичу недостаточно, если опасные действия уже в очереди. Нужно определить судьбу незавершённых workflow, остановить недопустимые операции и сверить фактические изменения. Проведённый платёж не исчезает от отката кода.</span></div>
<div class="co good"><span class="co-icon">✅</span><span><strong>Definition of Done:</strong> фича решает согласованную задачу, прошла необходимые проверки, работает в production, наблюдаема и понятна тем, кто ей пользуется и поддерживает её. После релиза вы можете сказать, достигнут ли результат и что ещё неизвестно.</span></div>
<p><strong>Шесть историй, которые стоит подготовить к интервью.</strong> Для каждой запишите контекст, вашу ответственность, действия, результат и вывод:</p>
<div class="insight-grid">
  <div class="insight"><b><span class="i-mark">🎯</span>Польза</b>Фича с понятной пользой для пользователя и вашим личным вкладом. Отделяйте свой вклад от результата всей команды.</div>
  <div class="insight"><b><span class="i-mark">💬</span>Разговор с клиентом</b>Случай, когда разговор изменил первоначальное решение или объём работ.</div>
  <div class="insight"><b><span class="i-mark">🤖</span>AI в разработке</b>Где coding-агент помог, где ошибся и как вы проверили результат.</div>
  <div class="insight"><b><span class="i-mark">🧠</span>AI-функция в продукте</b>Задача, evals до запуска, ограничения, наблюдение в production и эффект для пользователей.</div>
  <div class="insight"><b><span class="i-mark">🚨</span>Production-инцидент</b>Влияние, факты, восстановление и защита от повторения.</div>
  <div class="insight"><b><span class="i-mark">🧩</span>Неопределённость</b>Решение, где пришлось выбирать между альтернативами: компромисс и итог.</div>
</div>
<p>Используйте только подтверждённые цифры. Если что-то вы не делали, объясняйте подход как предложение, а не как личный опыт.</p>
<div class="co tip"><span class="co-icon">📚</span><span><strong>Словарь терминов интервью.</strong> Claim — страховое обращение или требование о возмещении; claims handler — сотрудник, который ведёт дело; FNOL — первое сообщение об убытке; tenant — организация-клиент в общей системе; stakeholder — человек, чьи цели или решения связаны с задачей; baseline — исходный уровень для сравнения; guardrail — ограничение качества или риска; trace — связанная цепочка шагов одного выполнения; regression — ухудшение ранее работающего поведения; handoff — передача работы человеку или другому исполнителю.</span></div>
<div class="co good"><span class="co-icon">🏁</span><span><strong>Последняя проверка.</strong> Выберите одну свою фичу и объясните её через все семь навыков. Места, где приходится говорить общими словами, — ваш список подготовки. Начните с недостающего примера или практики, затем возвращайтесь к вопросам.</span></div>`,
    [
      qa("Как вы разбираете production-инцидент в AI-фиче?", "Сначала оцениваю влияние: что сломано, у кого, с какого момента, есть ли риск неверных операций или утечки. Затем сдерживаю проблему: выключаю фичу, ограничиваю опасное действие, переключаю на ручную обработку или откатываю совместимую часть.<br><br>Дальше собираю факты — время, вход, версию релиза, trace ID, логи, метрики, состояние БД, изменения зависимостей — и сужаю причину, проверяя гипотезы по одной: UI, API, данные, очередь, модель, поиск или инструмент. Исправляю причину, проверяю исходный случай и соседние риски, добавляю регрессионную проверку.<br><br>После выпуска наблюдаю за production, сообщаю статус и фиксирую причину, условия возникновения и меры против повторения. Фраза агента «всё исправлено» доказательством не является: сценарий нужно запустить самостоятельно."),
      qa("Какие сценарии обязательно проверить у AI-функции?", "В первую очередь неполные и противоречивые данные: нет нужного документа, сведения конфликтуют, версия полиса устарела, ответ модели пустой или повреждённый. Затем отказы и повторы: повторный запрос, timeout после возможного выполнения, одновременные обновления, сбой между записью в БД и отправкой события.<br><br>Обязательно проверяю безопасность: доступ к чужому клиенту или tenant, подмена параметров tool call, инструкция внутри документа (prompt injection), запрещённая операция. И отдельно — корректную эскалацию: система честно передаёт случай человеку и сохраняет достаточно контекста для продолжения работы.<br><br>Глубина проверок соответствует риску изменения: unit, integration, E2E, AI evals и продакшн-наблюдаемость дополняют друг друга. Покрытие строк кода — вспомогательный показатель; важно, какие ошибки проверки действительно способны заметить."),
      qa("Что такое Definition of Done для AI-фичи и почему отключить флаг недостаточно?", "Definition of Done — это не «код смёржен», а «фича решает согласованную задачу, прошла необходимые проверки, работает в production, наблюдаема и понятна пользователям и поддержке». После релиза вы можете сказать, достигнут ли результат и что ещё неизвестно.<br><br>Запуск управляется флагами: shadow mode позволяет наблюдать решения на реальных входах без влияния на пользователей, canary включает функцию для небольшой группы с расширением по заранее заданным условиям. Но отключить флаг недостаточно, если опасные действия уже в очереди: нужно определить судьбу незавершённых workflow, остановить недопустимые операции и сверить фактические изменения.<br><br>Проведённый платёж не исчезает от отката кода. Поэтому в план выпуска входят сигналы остановки, ответственный за наблюдение и инструкция ручного продолжения."),
      qa("Как подготовить истории для интервью на AI Product Engineer?", "Нужно шесть реальных историй: фича с понятной пользой и вашим личным вкладом; разговор с клиентом, который изменил решение или объём работ; AI в разработке — где агент помог, где ошибся и как вы проверили; AI-функция в продукте — задача, evals до запуска, ограничения, наблюдение и эффект; production-инцидент — влияние, факты, восстановление и защита от повторения; решение в неопределённости — альтернативы, компромисс и итог.<br><br>Для каждой истории записываю контекст, свою ответственность, действия, результат и вывод. Использую только подтверждённые цифры и отделяю личный вклад от результата команды. Если что-то не делали, объясняю подход как предложение, а не как личный опыт.<br><br>Полезно прогнать одну свою фичу через все семь навыков: места, где вы говорите общими словами, и есть список того, что стоит подтянуть перед интервью.")
    ]
  );
  /* AIP-EXTRA-END */

  window.SYSTEM_LAB_KB_PARTS.aiProduct = {
    id: 'aip',
    icon: '🚀',
    title: 'AI Product Building',
    tag: 'AI-продукт',
    color: 'rose',
    desc: 'Гайд AI Product Engineer простыми словами: 7 навыков от discovery до ownership, где AI даёт ценность, MVP, UX доверия, юнит-экономика, метрики и безопасный запуск.',
    groups: [
      {
        id: 'aip-role',
        title: 'Роль, discovery и AI-разработка',
        desc: 'Карта семи навыков; как самому снять неопределённость и договориться; цикл работы с coding-агентом, контекст, права и проверка кода.',
        topics: [
          aip5,
          aip6,
          aip7
        ]
      },
      {
        id: 'aip-value',
        title: 'Ценность и MVP',
        desc: 'Когда AI уместен, а когда вредит; тонкий срез AI-продукта, метрики и первый релиз.',
        topics: [
          get('aip-1'),
          get('aip-2')
        ]
      },
      {
        id: 'aip-launch',
        title: 'UX, экономика и запуск',
        desc: 'Дизайн доверия и человек в контуре; стоимость запроса, юнит-экономика и запуск AI-фичи в продакшен.',
        topics: [
          get('aip-3'),
          get('aip-4')
        ]
      },
      {
        id: 'aip-ops',
        title: 'Метрики, качество и ownership',
        desc: 'Каталог 40 метрик, поиск и DORA; разбор AI-инцидентов, уровни проверок, Definition of Done и шесть историй для интервью.',
        topics: [
          aip8,
          aip9
        ]
      }
    ]
  };

  window.SYSTEM_LAB_KB_PARTS.sdd = {
    id: 'sdd',
    icon: '⚡',
    title: 'Spec-Driven Development и вайбкодинг',
    tag: 'вайбкодинг',
    color: 'teal',
    desc: 'Спецификация как источник истины при разработке с AI-агентами: цикл работы, контекст и проверки, end-to-end кейс и риски контроля результата.',
    groups: [
      {
        id: 'sdd-cycle',
        title: 'Спецификация и цикл разработки',
        desc: 'Роль спецификации, цикл «спека → код → проверка», управление контекстом и проверки качества при вайбкодинге.',
        topics: [
          get('sdd-1'),
          get('sdd-2')
        ]
      },
      {
        id: 'sdd-practice',
        title: 'Практика и риски',
        desc: 'End-to-end сборка AI-продукта с агентом; типичные риски AI-разработки и контроль результата.',
        topics: [
          get('sdd-3'),
          get('sdd-4')
        ]
      }
    ]
  };

  window.SYSTEM_LAB_KB_PARTS.fintech = {
    id: 'fin',
    icon: '🏛️',
    title: 'Финтех и блокчейн',
    tag: 'предметная область',
    color: 'rose',
    desc: 'Специфика финтеха для системного аналитика: платёжные процессы и сверка, AI в финансовых сервисах, основы блокчейна и криптовалют.',
    groups: [
      {
        id: 'fin-payments',
        title: 'Финтех, платежи и AI',
        desc: 'Особенности финтех-требований, жизненный цикл платежа и сверка, применение AI и связанные с ним риски.',
        topics: [
          get('10-1'),
          get('fin-payments'),
          get('9-4')
        ]
      },
      {
        id: 'fin-blockchain',
        title: 'Блокчейн и криптовалюты',
        desc: 'Базовые понятия блокчейна, смарт-контрактов и криптовалют — что важно понимать аналитику.',
        topics: [
          get('10-2')
        ]
      }
    ]
  };
})();
