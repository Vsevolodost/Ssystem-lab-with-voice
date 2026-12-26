/* Раздел «Документация и нотации»: артефакты, UML (Use Case / Sequence / Activity / State), ERD, BPMN, C4 */
window.SYSTEM_LAB_KB_PARTS = window.SYSTEM_LAB_KB_PARTS || {};
(() => {
  'use strict';
  const { get, fresh, qa } = window.SYSTEM_LAB_KB_SOURCE;

  const docArtifacts = fresh(
    'doc-artifacts',
    "Документирование требований: единый источник правды",
    `<p><strong>Документирование требований</strong> — это не «написать один большой документ», а договориться, где лежит актуальная правда и как её быстро найти. Документ нужен не ради галочки, а чтобы бизнес, разработка, тестирование и поддержка понимали задачу одинаково.</p>
<div class="dg dark">
<svg viewBox="0 0 760 200" width="100%" role="img" aria-label="Пять уровней артефактов: бизнес-цель, требования, задачи, контракты и решения">
  <defs>
    <marker id="docArtArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#8b7cf6" stroke-width="2"/></marker>
  </defs>
  <text class="n-label" x="14" y="20">У КАЖДОГО АРТЕФАКТА — СВОЁ МЕСТО И СВОЙ ЧИТАТЕЛЬ</text>
  <g class="kb-seq kb-d1">
    <rect class="n-box-amber" x="12" y="38" width="136" height="94" rx="12"/>
    <text class="n-num" x="24" y="56">01 · ЗАЧЕМ</text>
    <text class="n-title" x="24" y="75" style="font-size:11px">BRD, бизнес-кейс</text>
    <text class="n-text" x="24" y="92" style="font-size:9px">проблема, цель,</text>
    <text class="n-text" x="24" y="106" style="font-size:9px">метрика, границы</text>
    <text class="n-num" x="24" y="123" style="font-size:8.5px">Confluence / Notion</text>
  </g>
  <line class="flowline" x1="148" y1="85" x2="158" y2="85" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docArtArr)"/>
  <g class="kb-seq kb-d2">
    <rect class="n-box-blue" x="162" y="38" width="136" height="94" rx="12"/>
    <text class="n-num" x="174" y="56">02 · ЧТО</text>
    <text class="n-title" x="174" y="75" style="font-size:11px">SRS, ТЗ</text>
    <text class="n-text" x="174" y="92" style="font-size:9px">сценарии, NFR,</text>
    <text class="n-text" x="174" y="106" style="font-size:9px">данные, приёмка</text>
    <text class="n-num" x="174" y="123" style="font-size:8.5px">база знаний</text>
  </g>
  <line class="flowline" x1="298" y1="85" x2="308" y2="85" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docArtArr)"/>
  <g class="kb-seq kb-d3">
    <rect class="n-box-teal" x="312" y="38" width="136" height="94" rx="12"/>
    <text class="n-num" x="324" y="56">03 · ЗАДАЧИ</text>
    <text class="n-title" x="324" y="75" style="font-size:11px">User Story + AC</text>
    <text class="n-text" x="324" y="92" style="font-size:9px">роль, действие,</text>
    <text class="n-text" x="324" y="106" style="font-size:9px">Given / When / Then</text>
    <text class="n-num" x="324" y="123" style="font-size:8.5px">Jira / YouTrack</text>
  </g>
  <line class="flowline" x1="448" y1="85" x2="458" y2="85" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docArtArr)"/>
  <g class="kb-seq kb-d4">
    <rect class="n-box-rose" x="462" y="38" width="136" height="94" rx="12"/>
    <text class="n-num" x="474" y="56">04 · КОНТРАКТЫ</text>
    <text class="n-title" x="474" y="75" style="font-size:11px">API, ERD, схемы</text>
    <text class="n-text" x="474" y="92" style="font-size:9px">OpenAPI, AsyncAPI,</text>
    <text class="n-text" x="474" y="106" style="font-size:9px">JSON Schema, ERD</text>
    <text class="n-num" x="474" y="123" style="font-size:8.5px">git рядом с кодом</text>
  </g>
  <line class="flowline" x1="598" y1="85" x2="608" y2="85" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docArtArr)"/>
  <g class="kb-seq kb-d5">
    <rect class="n-box" x="612" y="38" width="136" height="94" rx="12"/>
    <text class="n-num" x="624" y="56">05 · РЕШЕНИЯ</text>
    <text class="n-title" x="624" y="75" style="font-size:11px">ADR, реестр</text>
    <text class="n-text" x="624" y="92" style="font-size:9px">контекст, варианты,</text>
    <text class="n-text" x="624" y="106" style="font-size:9px">выбор, последствия</text>
    <text class="n-num" x="624" y="123" style="font-size:8.5px">git + база знаний</text>
  </g>
  <text class="n-label" x="380" y="176" text-anchor="middle">ОДИН ИСТОЧНИК ПРАВДЫ · ID, ВЛАДЕЛЕЦ, СТАТУС И СВЯЗИ</text>
</svg>
<div class="dg-caption">Артефакты живут на разных уровнях, но ссылаются друг на друга. У каждого требования есть ID, владелец, статус и связи с целью и проверкой.</div>
</div>
<ol class="steps">
  <li><strong>Один источник правды</strong>Выберите место, где лежит актуальная версия требований, а в остальных местах ставьте ссылки. Копии в чатах и письмах быстро расходятся.</li>
  <li><strong>Паспорт требования</strong>У каждого требования есть ID, формулировка, источник, владелец, приоритет и статус. Так понятно, кто решает спор и что уже сделано.</li>
  <li><strong>Связи и трассировка</strong>Цель → требование → задача → API → тест. Связи помогают понять, что затронет изменение, и доказать, что всё проверено.</li>
  <li><strong>Контракты — в git</strong>OpenAPI, AsyncAPI, JSON Schema и ERD хранятся рядом с кодом и проходят ревью. Документ и реализация не разъезжаются.</li>
  <li><strong>Актуальность</strong>В документе видны версия, дата и автор; устаревшие версии уходят в архив с пометкой, а не остаются рядом с актуальными.</li>
</ol>
<table>
  <thead><tr><th>Артефакт</th><th>Когда нужен</th><th>Что внутри</th><th>Где хранить</th></tr></thead>
  <tbody>
    <tr><td style="white-space:nowrap">BRD / бизнес-кейс</td><td>Старт инициативы, защита бюджета</td><td>Проблема, цели, метрики, границы, ограничения, риски</td><td>Confluence / Notion, база знаний</td></tr>
    <tr><td style="white-space:nowrap">SRS / ТЗ</td><td>Средний или крупный проект</td><td>Функциональность, NFR, данные, интерфейсы, приёмка</td><td>База знаний + ссылки на реестр и контракты</td></tr>
    <tr><td style="white-space:nowrap">ЧТЗ / feature spec</td><td>Фича, экран, API, отчёт</td><td>Сценарии, форматы, маппинг полей, ошибки, критерии приёмки</td><td>Рядом с задачей в Jira / Confluence</td></tr>
    <tr><td style="white-space:nowrap">User Story + AC</td><td>Итерационная разработка</td><td>Роль, действие, ценность, Given / When / Then</td><td>Jira / YouTrack / Linear</td></tr>
    <tr><td style="white-space:nowrap">OpenAPI / AsyncAPI</td><td>API и события</td><td>Эндпоинты, схемы, коды, каналы, примеры</td><td>Git рядом с кодом</td></tr>
    <tr><td style="white-space:nowrap">ADR</td><td>Архитектурные решения</td><td>Контекст, варианты, решение, последствия</td><td>Git: docs/adr</td></tr>
    <tr><td style="white-space:nowrap">Реестр и глоссарий</td><td>Управление объёмом и терминами</td><td>ID, владелец, статус, связи, определения терминов</td><td>Jira / Confluence / специализированный инструмент</td></tr>
  </tbody>
</table>
<p><strong>User Story или Use Case?</strong> User Story — короткая потребность: «Как оператор, я хочу видеть историю обещаний, чтобы не переспрашивать клиента» плюс критерии приёмки. Она удобна для бэклога и обсуждения с бизнесом, но плохо держит сложные ветвления. Use Case — формальный сценарий: актор, предусловие, основной поток, альтернативы и исключения, постусловие. Его берут для сложной логики, интеграций и приёмки.</p>
<p><strong>ТЗ или ЧТЗ?</strong> ТЗ описывает проект или крупный модуль целиком: цели, границы, функциональность, ограничения, архитектурные рамки. ЧТЗ детализирует конкретную фичу, экран, API или отчёт: сценарии, форматы, маппинг, ошибки, критерии приёмки. ЧТЗ достаточно, когда общая архитектура уже есть, а изменение локальное.</p>
<div class="co example"><span class="co-icon">🏦</span><span><strong>Пример.</strong> Фича «Обещание платежа»: в BRD — цель снизить просрочку на 20%; в SRS — сценарий оформления, права ролей, NFR и правила; в Jira — User Story с критериями приёмки; в OpenAPI — контракт создания и отмены обещания; в ADR — почему события пишутся через Outbox. Всё связано по ID.</span></div>
<div class="co tip"><span class="co-icon">💡</span><span><strong>Проверка хорошего ЧТЗ:</strong> дайте его тестировщику и попросите написать 2–3 тест-кейса. Если они совпадают с вашим пониманием — документ готов. Если расходятся — значит, в тексте есть двусмысленность.</span></div>
<div class="co warn"><span class="co-icon">⚠️</span><span>Не дублируйте требования в Confluence, Jira и письме одновременно. Один источник правды, остальные — ссылки. Иначе через месяц никто не будет понимать, какая версия актуальна.</span></div>`,
    [
      qa("Где и в каком формате лучше хранить требования?", "Формат выбирают под уровень и читателя. Бизнес-цели и контекст — в базе знаний (Confluence / Notion) как BRD или бизнес-кейс. Системные требования — в SRS / ТЗ или в наборе связанных артефактов: реестр требований, сценарии, OpenAPI / AsyncAPI, схемы данных. Пользовательские истории и задачи — в трекере (Jira / YouTrack) с критериями приёмки. Архитектурные решения — в ADR в git рядом с кодом.<br><br>Ключевое — единый источник правды и трассировка: у каждого требования есть ID, владелец, статус и ссылки на цель и тесты. Машиночитаемые контракты хранят в git и версионируют вместе с кодом, описательные документы — в базе знаний с историей версий.<br><br>Не нужно гнаться за одним «идеальным шаблоном». Важно, чтобы команда могла быстро найти актуальную версию, понять причину появления требования и увидеть, где оно проверяется."),
      qa("Чем User Story отличается от Use Case и что выбрать?", "User Story — короткая потребность пользователя: «Как оператор, я хочу видеть историю обещаний, чтобы не переспрашивать клиента» плюс критерии приёмки. Она хороша для бэклога, приоритизации и разговора с бизнесом, но плохо описывает сложные ветвления и исключения.<br><br>Use Case — формальный сценарий: актор, предусловие, основной поток, альтернативные и исключительные потоки, постусловие. Его выбирают, когда логика сложная, есть интеграции, много ошибок и нужна приёмка с тестировщиками и смежными командами.<br><br>На практике они дополняют друг друга: крупные работы ведутся эпиками и историями, а сложные сценарии (например, оформление обещания платежа с проверками и отказами) описываются Use Case или сценарной таблицей."),
      qa("Чем ТЗ отличается от ЧТЗ и когда достаточно ЧТЗ?", "ТЗ — документ верхнего уровня на проект или крупный модуль: цели, границы, функциональность, ограничения, архитектурные рамки, этапы. ЧТЗ (частное техническое задание) детализирует конкретную фичу, экран, API или отчёт: сценарии, форматы данных, маппинг полей, ошибки, критерии приёмки.<br><br>ЧТЗ достаточно, когда есть общая архитектура и понятный контекст продукта, а работа локальна: новая интеграция, доработка экрана, изменение расчёта. Для нового крупного продукта или смены платформы нужен документ верхнего уровня, иначе потеряются границы и нефункциональные требования.<br><br>Многие команды заменяют тяжёлое ТЗ набором живых артефактов: SRS / реестр требований, OpenAPI, схемы данных, ADR, критерии приёмки. Главное — чтобы у требований была структура, владельцы и проверяемость."),
      qa("Как поддерживать документы актуальными и не плодить копии?", "Назначьте один источник правды для каждого типа артефактов и в остальных местах ставьте ссылки. У документов и требований должны быть владелец, версия, дата и статус: черновик, на согласовании, согласовано, устарело. Устаревшие версии уходят в архив с пометкой, а не лежат рядом с актуальными.<br><br>Изменения проводите через явный процесс: зафиксировать запрос, оценить влияние по связям, получить решение владельца и обновить документы, тесты и задачи. Полезно автоматизировать проверку ссылок и контрактов в CI, чтобы код и OpenAPI не разъезжались.<br><br>Проверка простая: новый человек в команде должен за 10–15 минут найти по ID актуальное требование, его владельца, связанные тесты и причину последнего изменения.")
    ]
  );

  const umlUsecase = get('uml-usecase', {
    title: "Use Case Diagram: кто пользуется системой и зачем",
    theory: `<p><strong>Use Case Diagram</strong> показывает, <em>кто</em> взаимодействует с системой и <em>какие цели</em> в ней преследует. Она отвечает на вопросы «что входит в границы системы» и «для кого она работает», но не описывает порядок шагов и внутреннюю реализацию.</p>
<div class="dg dark">
<svg viewBox="0 0 760 292" width="100%" role="img" aria-label="Use Case диаграмма системы взыскания: оператор, система уведомлений и варианты использования">
  <defs>
    <marker id="docUcArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#8b7cf6" stroke-width="2"/></marker>
    <marker id="docUcArr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#fcd34d" stroke-width="2"/></marker>
  </defs>
  <text class="n-label" x="14" y="18">КТО ПОЛЬЗУЕТСЯ СИСТЕМОЙ И КАКИЕ ЦЕЛИ ДОСТИГАЕТ</text>
  <rect x="200" y="30" width="360" height="246" rx="16" fill="rgba(139,92,246,.07)" stroke="rgba(167,139,250,.45)" stroke-width="1.5" stroke-dasharray="6 5"/>
  <text class="n-title" x="380" y="52" text-anchor="middle" style="font-size:11px">Система «Взыскание»</text>
  <g class="kb-seq kb-d1">
    <circle cx="80" cy="112" r="12" fill="rgba(252,211,77,.18)" stroke="#fcd34d" stroke-width="1.6"/>
    <line x1="80" y1="124" x2="80" y2="160" stroke="#fcd34d" stroke-width="1.6"/>
    <line x1="58" y1="136" x2="102" y2="136" stroke="#fcd34d" stroke-width="1.6"/>
    <line x1="80" y1="160" x2="64" y2="188" stroke="#fcd34d" stroke-width="1.6"/>
    <line x1="80" y1="160" x2="96" y2="188" stroke="#fcd34d" stroke-width="1.6"/>
    <text class="n-text" x="80" y="208" text-anchor="middle" style="font-size:10.5px;fill:#f2f4ff">Оператор</text>
  </g>
  <g class="kb-seq kb-d2">
    <ellipse class="n-box-blue" cx="300" cy="94" rx="82" ry="22"/>
    <text class="n-text" x="300" y="98" text-anchor="middle" style="font-size:10px">Просмотреть дело</text>
  </g>
  <g class="kb-seq kb-d3">
    <ellipse class="n-box-teal" cx="382" cy="162" rx="102" ry="26"/>
    <text class="n-text" x="382" y="166" text-anchor="middle" style="font-size:10px">Оформить обещание платежа</text>
  </g>
  <g class="kb-seq kb-d4">
    <ellipse class="n-box" cx="292" cy="238" rx="78" ry="21"/>
    <text class="n-text" x="292" y="242" text-anchor="middle" style="font-size:10px">Проверить права</text>
  </g>
  <g class="kb-seq kb-d5">
    <ellipse class="n-box-rose" cx="488" cy="230" rx="60" ry="20"/>
    <text class="n-text" x="488" y="234" text-anchor="middle" style="font-size:10px">Отправить SMS</text>
  </g>
  <rect class="n-box-rose" x="598" y="196" width="144" height="58" rx="10"/>
  <text class="n-text" x="670" y="218" text-anchor="middle" style="font-size:9.5px;fill:#f2f4ff">Система</text>
  <text class="n-text" x="670" y="234" text-anchor="middle" style="font-size:9.5px;fill:#f2f4ff">уведомлений</text>
  <line x1="108" y1="144" x2="224" y2="100" stroke="rgba(252,211,77,.55)" stroke-width="1.6"/>
  <line x1="106" y1="150" x2="282" y2="162" stroke="rgba(252,211,77,.55)" stroke-width="1.6"/>
  <line x1="598" y1="224" x2="550" y2="228" stroke="rgba(253,164,175,.55)" stroke-width="1.6"/>
  <line class="flowline" x1="346" y1="186" x2="312" y2="218" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docUcArr)"/>
  <text class="n-label" x="318" y="204" text-anchor="end" style="font-size:8.5px">«include»</text>
  <line class="flowline" x1="452" y1="216" x2="428" y2="188" stroke="#fcd34d" stroke-width="2" marker-end="url(#docUcArr2)"/>
  <text class="n-label" x="474" y="206" text-anchor="middle" style="font-size:8.5px;fill:#fcd34d">«extend»</text>
</svg>
<div class="dg-caption">Акторы — снаружи границы, варианты использования — внутри. «include» — обязательный общий шаг, «extend» — необязательное расширение при условии.</div>
</div>
<table>
  <thead><tr><th style="width:145px">Элемент</th><th>Как выглядит</th><th>Что означает</th><th>О чём помнить</th></tr></thead>
  <tbody>
    <tr><td><strong>Актор</strong></td><td>Фигурка человека с подписью роли</td><td>Роль человека или внешней системы, получающая ценность от системы</td><td>Не конкретный сотрудник и не внутренний сервис</td></tr>
    <tr><td><strong>Граница системы</strong></td><td>Прямоугольник вокруг овалов</td><td>Что входит в ответственность системы</td><td>Всё снаружи — акторы и внешние системы</td></tr>
    <tr><td><strong>Use case</strong></td><td>Овал с названием</td><td>Цель, которую актор достигает в системе</td><td>Глагол + объект, а не экран и не кнопка; без ветвлений внутри</td></tr>
    <tr><td><strong>Ассоциация</strong></td><td>Линия от актора к овалу</td><td>Кто инициирует сценарий или получает результат</td><td>У каждого актора есть хотя бы одна цель, а у овала — инициатор</td></tr>
    <tr><td><strong>«include»</strong></td><td>Стрелка от базового use case к включаемому</td><td>Обязательный общий шаг</td><td>Выносят реально повторяющийся шаг, а не ради красоты</td></tr>
    <tr><td><strong>«extend»</strong></td><td>Стрелка от расширения к базовому</td><td>Необязательный сценарий при условии</td><td>Указывайте условие: когда именно подключается расширение</td></tr>
  </tbody>
</table>
<ol class="steps">
  <li><strong>Проведите границу</strong>Решите, что входит в систему, а что остаётся снаружи: внешние сервисы, партнёры, каналы связи.</li>
  <li><strong>Найдите акторов</strong>Перечислите роли людей и внешние системы, которые получают пользу или обслуживают систему. Не рисуйте внутренние компоненты как акторов.</li>
  <li><strong>Сформулируйте цели</strong>Название use case — глагол + объект: «оформить обещание», «просмотреть дело». Это цель, а не экран и не кнопка.</li>
  <li><strong>Разложите связи</strong>Соедините акторов с их целями. Общий обязательный шаг вынесите в «include», опциональное расширение — в «extend».</li>
</ol>
<div class="vs-grid">
  <div class="vs-card"><span class="vs-tag">«include»</span><h5>Обязательный общий шаг</h5><p>Базовый сценарий всегда выполняет этот шаг. Стрелка идёт от базового use case к включаемому, например «Оформить обещание» → «Проверить права».</p></div>
  <div class="vs-card"><span class="vs-tag">«extend»</span><h5>Необязательное расширение</h5><p>Подключается только при условии. Стрелка идёт от расширяющего сценария к базовому, например «Отправить SMS» → «Оформить обещание».</p></div>
</div>
<div class="co example"><span class="co-icon">🏦</span><span><strong>Пример для системы взыскания.</strong> Акторы: оператор, руководитель группы, клиент через личный кабинет, система уведомлений. Цели: просмотреть дело, оформить обещание платежа, назначить задачу, выгрузить отчёт. Уже по этой диаграмме видно, что входит в проект, а что нет.</span></div>
<div class="co tip"><span class="co-icon">💡</span><span><strong>Проверка:</strong> у каждого актора есть хотя бы одна цель, а у каждого use case — инициатор и понятный результат. Если actor или use case ни с чем не связаны, возможно, вы описали лишнюю деталь.</span></div>
<div class="co warn"><span class="co-icon">⚠️</span><span>Частая ошибка — рисовать внутри use case блок-схему с if/else и порядком шагов. Для ветвлений есть Activity Diagram, для обмена сообщениями — Sequence, для текста — сценарий Use Case. Диаграмма должна оставаться картой целей и границ.</span></div>`,
    questions: [
      qa("Что показывает Use Case Diagram и чем include отличается от extend?", "Диаграмма показывает границы системы, её акторов и цели (варианты использования), которые они достигают. Она отвечает на вопросы «кто пользователь системы» и «что система должна позволять делать», но не задаёт порядок шагов и не является алгоритмом.<br><br><strong>Include</strong> — общий обязательный фрагмент, вынесенный в отдельный use case: «оформить обещание платежа» всегда включает «проверить права». Стрелка идёт от базового сценария к включаемому с подписью «include». <strong>Extend</strong> — необязательное расширение: «отправить SMS» расширяет «оформить обещание» только при определённом условии. Стрелка идёт от расширяющего сценария к базовому с подписью «extend».<br><br>Главная ошибка — рисовать внутри use case блок-схему с ветвлениями и превращать диаграмму в Activity. Если появились условия и порядок шагов, переносите их в текстовый сценарий, Activity или Sequence."),
      qa("Кто такие акторы и как правильно провести границу системы?", "Актор — это роль, которую выполняет человек или внешняя система по отношению к нашей системе. Это не должность конкретного сотрудника и не внутренний компонент. Например, «оператор», «клиент», «система уведомлений», «АБС» — акторы; «база данных» внутри системы — нет.<br><br>Граница системы — то, за что отвечает проектируемое решение. Всё снаружи (пользователи, внешние сервисы, партнёрские API) становится акторами. Если актор начинает обращаться к внутреннему компоненту напрямую, стоит пересмотреть границы или ввести шлюз.<br><br>Проверка: для каждого актора должна быть хотя бы одна цель, приносящая ценность или обслуживающая систему; для каждого use case — кто его инициирует и какой результат получает. Если актор ни с чем не связан, возможно, это лишняя деталь."),
      qa("Как правильно называть варианты использования и чего на диаграмме быть не должно?", "Название use case — это цель с точки зрения пользователя, обычно глагол плюс объект: «оформить обещание платежа», «просмотреть дело», «выгрузить отчёт». Плохие названия — «экран обещания», «кнопка сохранить», «модуль оплаты»: они описывают интерфейс или компонент, а не цель.<br><br>На диаграмме не должно быть: порядка шагов, ветвлений if/else, внутренних сервисов и баз данных в роли акторов, деталей API. Для этого есть сценарий Use Case, Activity, Sequence и C4.<br><br>Хороший признак: бизнес или продукт может посмотреть на диаграмму и сказать, какие цели поддерживаются и какие роли участвуют, не вникая в реализацию."),
      qa("Как Use Case связан с текстовым сценарием и критериями приёмки?", "Диаграмма даёт карту целей, а текстовый сценарий раскрывает каждую цель: актор, предусловие, основной поток, альтернативные и исключительные потоки, постусловие. Это помогает не потерять ошибки, отказы и проверки.<br><br>Из шагов сценария вырастают критерии приёмки: основной успешный путь, альтернативы (например, клиент передумал), ошибки (нет прав, сервис недоступен) и границы (максимальная сумма, срок). Каждый критерий лучше записать через Given / When / Then.<br><br>Связывайте use case с требованиями и тестами по ID. Тогда изменение сценария сразу показывает, какие экраны, API, права и тест-кейсы нужно пересмотреть.")
    ]
  });

  const umlSequence = get('uml-sequence', {
    title: "Sequence Diagram: кто, кому и в каком порядке шлёт сообщения",
    theory: `<p><strong>Sequence Diagram</strong> показывает, кто, кому и в каком порядке отправляет сообщения. Время идёт сверху вниз, поэтому диаграмма отвечает на вопросы «кто кого вызывает», «что происходит при ошибке» и «когда публикуется событие».</p>
<div class="dg dark">
<svg viewBox="0 0 760 254" width="100%" role="img" aria-label="Sequence Diagram создания платежа: веб-приложение, API, сервис платежей, Kafka и база данных">
  <defs>
    <marker id="docSeqArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#8b7cf6" stroke-width="2"/></marker>
    <marker id="docSeqDash" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#5eead4" stroke-width="2"/></marker>
    <marker id="docSeqEvt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#fcd34d" stroke-width="2"/></marker>
  </defs>
  <text class="n-label" x="14" y="16">СВЕРХУ ВНИЗ — ПОРЯДОК СООБЩЕНИЙ</text>
  <g>
    <rect class="n-box-amber" x="18" y="28" width="124" height="34" rx="9"/>
    <text class="n-text" x="80" y="49" text-anchor="middle" style="font-size:10px;fill:#f2f4ff">Веб-приложение</text>
    <rect class="n-box-blue" x="164" y="28" width="124" height="34" rx="9"/>
    <text class="n-text" x="226" y="49" text-anchor="middle" style="font-size:10px;fill:#f2f4ff">API</text>
    <rect class="n-box-teal" x="310" y="28" width="124" height="34" rx="9"/>
    <text class="n-text" x="372" y="49" text-anchor="middle" style="font-size:10px;fill:#f2f4ff">Платежи</text>
    <rect class="n-box-rose" x="456" y="28" width="124" height="34" rx="9"/>
    <text class="n-text" x="518" y="49" text-anchor="middle" style="font-size:10px;fill:#f2f4ff">Kafka</text>
    <rect class="n-box" x="602" y="28" width="124" height="34" rx="9"/>
    <text class="n-text" x="664" y="49" text-anchor="middle" style="font-size:10px;fill:#f2f4ff">БД</text>
  </g>
  <g stroke="rgba(167,139,250,.38)" stroke-width="1.2" stroke-dasharray="4 4">
    <line x1="80" y1="62" x2="80" y2="244"/>
    <line x1="226" y1="62" x2="226" y2="244"/>
    <line x1="372" y1="62" x2="372" y2="244"/>
    <line x1="518" y1="62" x2="518" y2="244"/>
    <line x1="664" y1="62" x2="664" y2="244"/>
  </g>
  <g>
    <line class="n-line" x1="80" y1="84" x2="224" y2="84" marker-end="url(#docSeqArr)"/>
    <text class="n-text" x="152" y="78" text-anchor="middle" style="font-size:9px">1. POST /payments (Idempotency-Key)</text>
    <line class="n-line" x1="226" y1="108" x2="370" y2="108" marker-end="url(#docSeqArr)"/>
    <text class="n-text" x="298" y="102" text-anchor="middle" style="font-size:9px">2. Создать платёж</text>
    <line class="n-line" x1="372" y1="132" x2="662" y2="132" marker-end="url(#docSeqArr)"/>
    <text class="n-text" x="518" y="126" text-anchor="middle" style="font-size:9px">3. В одной транзакции: payment + outbox</text>
    <line x1="664" y1="156" x2="374" y2="156" stroke="#5eead4" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#docSeqDash)"/>
    <text class="n-text" x="518" y="150" text-anchor="middle" style="font-size:9px;fill:#5eead4">4. COMMIT OK</text>
    <line class="flowline" x1="372" y1="180" x2="516" y2="180" stroke="#fcd34d" stroke-width="2" marker-end="url(#docSeqEvt)"/>
    <text class="n-text" x="444" y="174" text-anchor="middle" style="font-size:9px;fill:#fcd34d">5. payment.created (после commit)</text>
    <line x1="372" y1="204" x2="228" y2="204" stroke="#5eead4" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#docSeqDash)"/>
    <text class="n-text" x="300" y="198" text-anchor="middle" style="font-size:9px;fill:#5eead4">6. 201 Created</text>
    <line x1="226" y1="228" x2="82" y2="228" stroke="#5eead4" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#docSeqDash)"/>
    <text class="n-text" x="154" y="222" text-anchor="middle" style="font-size:9px;fill:#5eead4">7. Ответ 201</text>
  </g>
</svg>
<div class="dg-caption">Сплошная стрелка — синхронный вызов, пунктирная — ответ, жёлтая — асинхронное событие. Событие уходит только после успешного коммита транзакции.</div>
</div>
<table>
  <thead><tr><th style="width:175px">Элемент</th><th>Как рисуется</th><th>Что показывает</th><th>О чём не забыть</th></tr></thead>
  <tbody>
    <tr><td><strong>Участник и линия жизни</strong></td><td>Прямоугольник сверху и вертикальный пунктир</td><td>Человек, сервис, БД или внешняя система</td><td>Одна диаграмма — один сценарий</td></tr>
    <tr><td><strong>Синхронный вызов</strong></td><td>Сплошная стрелка с номером и действием</td><td>Инициатор ждёт ответа</td><td>Показывайте ответ, ошибку и таймаут, а не только успех</td></tr>
    <tr><td><strong>Ответ</strong></td><td>Пунктирная стрелка обратно</td><td>Явный результат вызова</td><td>Без ответа сценарий описан наполовину</td></tr>
    <tr><td><strong>Асинхронное событие</strong></td><td>Стрелка к брокеру или подписчику</td><td>Отправка без ожидания обработки</td><td>Публикуйте после коммита, через Outbox; потребитель идемпотентен</td></tr>
    <tr><td><strong>Рамка alt</strong></td><td>Прямоугольник с меткой alt и условиями</td><td>Альтернативные ветви по условию</td><td>Условия не пересекаются и покрывают отказ</td></tr>
    <tr><td><strong>opt, loop, par</strong></td><td>Рамки с меткой оператора</td><td>Необязательный шаг, цикл, параллельные ветви</td><td>Не дублируйте ими обычную последовательность</td></tr>
  </tbody>
</table>
<ol class="steps">
  <li><strong>Участники</strong>Выпишите людей, сервисы, хранилища и внешние системы сверху. Каждый участник — отдельная линия жизни.</li>
  <li><strong>Главный сценарий</strong>Проведите сообщения сверху вниз: действие глаголом и ответ. Не рисуйте внутренние методы каждого класса.</li>
  <li><strong>Ошибки и альтернативы</strong>Добавьте таймаут, отказ внешней системы, повтор, рамку alt или opt. Ошибка — часть контракта, а не деталь реализации.</li>
  <li><strong>Транзакция и события</strong>Покажите, где данные сохраняются и когда публикуется событие. Событие после коммита — через Outbox; потребитель должен быть идемпотентным.</li>
</ol>
<p><strong>Правила:</strong> одна диаграмма — один сценарий. Участники — люди, сервисы, БД и внешние системы. Сообщения называют действиями («создать платёж», «зарезервировать средства»), а не «вызов метода №1». Обязательно показывайте ответы, ошибки, таймауты, порядок записи в БД и публикации события.</p>
<div class="co example"><span class="co-icon">🏦</span><span><strong>Пример: создание платежа.</strong> Веб-приложение отправляет POST с ключом идемпотентности. API вызывает сервис платежей, тот в одной транзакции пишет платёж и запись в outbox. После коммита отдельный публикатор отправляет событие в Kafka, а клиент получает 201. При повторе запроса с тем же ключом возвращается тот же результат, дубль не создаётся.</span></div>
<div class="co tip"><span class="co-icon">💡</span><span>Sequence Diagram — лучший артефакт для спора о порядке операций. Если на схеме событие улетает в Kafka до коммита, коллеги сразу увидят риск фантома или потери события.</span></div>
<div class="co warn"><span class="co-icon">⚠️</span><span>Не превращайте диаграмму в список всех методов. Если она занимает три экрана и тонет в деталях, разбейте её на сценарии: «создание платежа», «отмена», «возврат», «обработка ошибки».</span></div>`,
    questions: [
      qa("Для чего используют Sequence Diagram и какие элементы на ней важны?", "Sequence Diagram показывает взаимодействие участников во времени: кто кому и в каком порядке отправляет сообщения. Она незаменима для проектирования интеграций, синхронных вызовов, асинхронных событий, таймаутов и ошибок.<br><br>Основные элементы: участники (lifeline) сверху, вертикальные линии жизни, стрелки сообщений (сплошные — синхронные вызовы, пунктирные — ответы, отдельно обозначают асинхронные события), фрагменты alt / opt / loop / par и примечания. Важно подписывать сообщения действиями и показывать не только happy path, но и альтернативы.<br><br>На интервью часто просят нарисовать Sequence для платежа или заказа: покажите клиента, API, сервис, внешнюю систему, БД и брокер, а затем отдельно отметьте, что происходит при отказе и как обеспечивается идемпотентность."),
      qa("Чем Sequence Diagram отличается от BPMN и Activity Diagram?", "Sequence Diagram отвечает на вопрос «кто с кем и в каком порядке обменивается сообщениями». Она привязана к участникам и интеграциям, поэтому идеальна для API, сервисов и внешних систем.<br><br>Activity Diagram описывает поток действий и решений внутри процесса или алгоритма: шаги, ветвления, параллельные ветви, без акцента на том, кто именно из сервисов вызывает кого. BPMN моделирует бизнес-процесс: события, задачи, шлюзы, дорожки и пулы, кто отвечает за шаг, взаимодействие с внешними участниками. BPMN ближе бизнесу и регламентам, Sequence — разработке и интеграциям.<br><br>На практике они дополняют друг друга: BPMN показывает процесс «обработка заявки» с ролями, Sequence раскрывает интеграцию «сервис заявок → скоринг → АБС», а Activity — логику расчёта или проверки."),
      qa("Как показать на Sequence Diagram ошибку, таймаут и альтернативный поток?", "Добавьте отдельные сообщения и фрагменты. Рамка alt делит диаграмму на ветви по условию: например, [успех] и [таймаут / отказ внешней системы]. В ветви ошибки покажите ответ с кодом ошибки, повторный вызов или переход в компенсирующий сценарий.<br><br>Таймаут показывает, что вызывающий не ждёт бесконечно: он получает ошибку или запускает повтор с тем же ключом идемпотентности. Если операция асинхронная, покажите, как клиент узнаёт результат — опросом, событием или уведомлением.<br><br>Полезно подписать, что видит пользователь: «показать сообщение, платёж не создан» или «статус уточняется». Это помогает тестировщику написать негативные тесты, а разработке — не забыть про зависшие запросы."),
      qa("Почему событие в Kafka важно публиковать после коммита и как это показать?", "Если отправить событие до коммита транзакции, при откате БД потребители получат событие о данных, которых нет, — фантом. Если опубликовать после коммита «в лоб», возможна обратная проблема: транзакция прошла, а публикация упала, и событие потеряно.<br><br>Надёжный приём — Outbox: в одной транзакции с изменением данных сохранить запись о будущем событии, а после коммита отдельный публикатор отправит её в Kafka и пометит отправленной. На Sequence Diagram это два шага: запись payment + outbox в транзакции, затем публикация.<br><br>Потребитель должен быть идемпотентным: доставка может повториться (at-least-once), поэтому повторное событие с тем же ID не должно создавать дубль. Явно покажите на диаграмме ключ идемпотентности или ID события.")
    ]
  });

  const umlActivity = get('uml-activity', {
    title: "Activity Diagram: шаги, условия и параллельные ветви",
    theory: `<p><strong>Activity Diagram</strong> — это блок-схема действий по правилам UML. Она показывает последовательность шагов, условия ветвления, параллельные ветви и точки слияния. Хороша для алгоритмов, расчётов и внутренней логики процесса, когда не нужно подчёркивать исполнителя каждого шага.</p>
<div class="dg dark">
<svg viewBox="0 0 760 232" width="100%" role="img" aria-label="Activity Diagram обработки заявки: проверка документов, ветвление, параллельные скоринг и антифрод, решение об одобрении">
  <defs>
    <marker id="docActArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#8b7cf6" stroke-width="2"/></marker>
  </defs>
  <text class="n-label" x="14" y="18">ПОТОК ДЕЙСТВИЙ: ОТ СТАРТА ДО РЕЗУЛЬТАТА</text>
  <circle cx="28" cy="76" r="10" fill="#5eead4"/>
  <line class="flowline" x1="38" y1="76" x2="60" y2="76" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docActArr)"/>
  <g class="kb-seq kb-d1">
    <rect class="n-box-blue" x="64" y="54" width="150" height="44" rx="12"/>
    <text class="n-text" x="139" y="80" text-anchor="middle" style="font-size:10px;fill:#f2f4ff">Проверить документы</text>
  </g>
  <line class="flowline" x1="214" y1="76" x2="238" y2="76" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docActArr)"/>
  <g class="kb-seq kb-d2">
    <polygon class="n-box-amber" points="268,46 298,76 268,106 238,76"/>
    <text class="n-text" x="268" y="73" text-anchor="middle" style="font-size:7.5px">Документы</text>
    <text class="n-text" x="268" y="83" text-anchor="middle" style="font-size:7.5px">полные?</text>
  </g>
  <g class="kb-seq kb-d3">
    <rect class="n-box-rose" x="190" y="146" width="160" height="42" rx="12"/>
    <text class="n-text" x="270" y="171" text-anchor="middle" style="font-size:10px;fill:#f2f4ff">Запросить недостающие</text>
  </g>
  <line class="flowline" x1="268" y1="106" x2="268" y2="144" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docActArr)"/>
  <text class="n-label" x="276" y="130" style="font-size:8.5px">[нет]</text>
  <path class="n-line flowline" d="M190 167 H132 V100" stroke="#8b7cf6" stroke-width="2" fill="none" marker-end="url(#docActArr)"/>
  <text class="n-label" x="140" y="134" style="font-size:8.5px">повторно</text>
  <line class="flowline" x1="298" y1="76" x2="364" y2="76" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docActArr)"/>
  <text class="n-label" x="320" y="68" style="font-size:8.5px">[да]</text>
  <rect x="368" y="34" width="7" height="112" rx="3" fill="rgba(94,234,212,.35)" stroke="#5eead4" stroke-width="1.2"/>
  <g class="kb-seq kb-d4">
    <rect class="n-box-teal" x="398" y="34" width="132" height="38" rx="11"/>
    <text class="n-text" x="464" y="57" text-anchor="middle" style="font-size:10px;fill:#f2f4ff">Скоринг</text>
  </g>
  <g class="kb-seq kb-d5">
    <rect class="n-box-teal" x="398" y="106" width="132" height="38" rx="11"/>
    <text class="n-text" x="464" y="129" text-anchor="middle" style="font-size:10px;fill:#f2f4ff">Антифрод</text>
  </g>
  <line class="flowline" x1="375" y1="53" x2="396" y2="53" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docActArr)"/>
  <line class="flowline" x1="375" y1="125" x2="396" y2="125" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docActArr)"/>
  <line class="flowline" x1="530" y1="53" x2="552" y2="53" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docActArr)"/>
  <line class="flowline" x1="530" y1="125" x2="552" y2="125" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docActArr)"/>
  <rect x="552" y="34" width="7" height="112" rx="3" fill="rgba(94,234,212,.35)" stroke="#5eead4" stroke-width="1.2"/>
  <line class="flowline" x1="559" y1="76" x2="590" y2="76" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docActArr)"/>
  <g class="kb-seq kb-d6">
    <polygon class="n-box-amber" points="620,48 648,76 620,104 592,76"/>
    <text class="n-text" x="620" y="80" text-anchor="middle" style="font-size:8px">Одобрено?</text>
  </g>
  <line class="flowline" x1="648" y1="76" x2="696" y2="76" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docActArr)"/>
  <text class="n-label" x="662" y="68" style="font-size:8.5px">[да]</text>
  <circle cx="710" cy="76" r="10" fill="none" stroke="#f2f4ff" stroke-width="2"/>
  <circle cx="710" cy="76" r="5" fill="#f2f4ff"/>
  <line class="flowline" x1="620" y1="104" x2="620" y2="170" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docActArr)"/>
  <text class="n-label" x="628" y="140" style="font-size:8.5px">[нет]</text>
  <circle cx="620" cy="184" r="10" fill="none" stroke="#f2f4ff" stroke-width="2"/>
  <circle cx="620" cy="184" r="5" fill="#f2f4ff"/>
  <text class="n-label" x="380" y="218" text-anchor="middle">FORK / JOIN — ПАРАЛЛЕЛЬНЫЕ ВЕТВИ ЖДУТ ЗАВЕРШЕНИЯ ОБЕИХ</text>
</svg>
<div class="dg-caption">Старт, действия, ромб решения с условиями в квадратных скобках, fork/join для параллельных ветвей и конечные узлы. Условия на ветвях взаимоисключающие.</div>
</div>
<table>
  <thead><tr><th style="width:165px">Элемент</th><th>Как рисуется</th><th>Правило</th></tr></thead>
  <tbody>
    <tr><td><strong>Старт и финиш</strong></td><td>Закрашенный и полый круги</td><td>Старт один; финалов может быть несколько — одобрено, отказ, ошибка</td></tr>
    <tr><td><strong>Действие</strong></td><td>Прямоугольник со скруглёнными углами</td><td>Глагол в повелительном наклонении: «проверить документы», «рассчитать скоринг»</td></tr>
    <tr><td><strong>Decision / merge</strong></td><td>Ромб с несколькими выходами или входами</td><td>На каждой ветви — условие в квадратных скобках; условия взаимоисключающие и покрывают все варианты</td></tr>
    <tr><td><strong>Fork / join</strong></td><td>Толстая линия разветвления и слияния</td><td>Fork запускает параллельные ветви, join ждёт завершения всех</td></tr>
    <tr><td><strong>Поток управления</strong></td><td>Стрелка между узлами</td><td>Один вход и один выход у действия; цикл возвращает стрелку к шагу с условием выхода</td></tr>
  </tbody>
</table>
<ol class="steps">
  <li><strong>Старт и результат</strong>Определите, с чего начинается сценарий и какие у него возможные финалы: успех, отказ, ошибка.</li>
  <li><strong>Действия</strong>Пишите действие глаголом в повелительном наклонении: «проверить документы», «рассчитать скоринг». Не смешивайте действие и вопрос.</li>
  <li><strong>Ветвления</strong>После ромба условия должны быть взаимоисключающими и покрывать все варианты. Иначе поток может «повиснуть» на неописанном случае.</li>
  <li><strong>Параллельность</strong>Показывайте параллельные ветви через fork/join, а не просто двумя стрелками рядом. Join объединяет только после завершения всех ветвей.</li>
  <li><strong>Циклы</strong>Возвращайте стрелку к нужному шагу и подписывайте условие выхода. Иначе цикл превращается в бесконечный.</li>
</ol>
<div class="vs-grid">
  <div class="vs-card"><span class="vs-tag">Activity</span><h5>Поток действий и решений</h5><p>Когда важен порядок шагов и логика: расчёт, проверка заявки, параллельные скоринг и антифрод. Исполнитель каждого шага не главное.</p></div>
  <div class="vs-card"><span class="vs-tag">BPMN</span><h5>Процесс с ролями и событиями</h5><p>Когда важно, кто отвечает за шаг, какие есть ожидания (таймер, ответ клиента) и как взаимодействуют организации.</p></div>
  <div class="vs-card"><span class="vs-tag">Sequence</span><h5>Обмен сообщениями во времени</h5><p>Когда важно, кто кому и в каком порядке шлёт вызовы: API, сервисы, БД, внешние системы.</p></div>
</div>
<div class="co example"><span class="co-icon">🏦</span><span><strong>Пример.</strong> Обработка заявки: проверка документов → если не хватает, запросить недостающие и вернуться к проверке; если всё на месте — параллельно запустить скоринг и антифрод; после завершения обеих ветвей — решение «Одобрено?»: да → выдать, нет → отказ.</span></div>
<div class="co tip"><span class="co-icon">💡</span><span>Если к каждому шагу нужно добавить исполнителя (оператор, система, БКИ) и ожидания, переходите к BPMN с дорожками и событиями. Activity оставьте для логики и алгоритмов.</span></div>
<div class="co warn"><span class="co-icon">⚠️</span><span>Не рисуйте параллельные действия просто двумя стрелками из одного блока: без fork/join непонятно, должны ли ветви завершиться обе. И не оставляйте ветку без условия — читатель не поймёт, когда она выбирается.</span></div>`,
    questions: [
      qa("Когда использовать Activity Diagram вместо BPMN?", "Activity Diagram выбирают, когда нужно описать логику или поток работ без акцента на том, кто именно выполняет каждый шаг: алгоритм расчёта, проверки условий, последовательность операций внутри процесса. Она проще BPMN и хорошо подходит для технических сценариев и внутренней логики.<br><br>BPMN нужен, когда процесс важен бизнесу и есть роли, события, ожидания, внешние участники: дорожки и пулы показывают ответственность, события — таймеры и сообщения, шлюзы — правила ветвления. BPMN — общий язык между бизнесом, аналитиком и разработкой для процессов, которые согласуются и автоматизируются.<br><br>На практике Activity часто используют как черновик или для технических деталей, а BPMN — для регламентного процесса. Главное — не смешивать нотации в одной диаграмме."),
      qa("Как на Activity Diagram показать условия и параллельные действия?", "Условия показывают ромбом решения: из него выходят несколько стрелок с условиями в квадратных скобках, например [документы полные] и [не хватает документов]. Условия должны быть взаимоисключающими и покрывать все варианты. Для слияния потоков без ожидания используют второй ромб (merge).<br><br>Параллельные действия показывают через fork/join: толстая линия разветвляет поток на две и более ветви (скоринг и антифрод), затем толстая линия join объединяет их после завершения всех ветвей. Важно, чтобы join ждал все ветви, иначе логика будет неправильной.<br><br>Добавляют старт (закрашенный круг) и завершение (круг с обводкой или мишень). Если сценариев завершения несколько, можно поставить несколько конечных узлов и подписать, что означает каждый."),
      qa("Как оформить цикл и несколько завершений на Activity Diagram?", "Цикл рисуют стрелкой, которая возвращает поток к более раннему шагу. На ней подписывают условие повторения или выхода, а из шага с проверкой оставляют ветвь завершения. Например: «запросить документы» → вернуться к «проверить документы»; если документы не пришли за 3 дня — ветвь «отказ».<br><br>Несколько завершений — нормально, если у сценария разные исходы: одобрено, отказ, техническая ошибка. Каждый конечный узел должен быть достижим, а из каждого шага — существовать путь к какому-либо финалу.<br><br>Проверка: пройдите по диаграмме для каждого возможного ответа. Если на каком-то условии поток упирается в тупик или может крутиться вечно, диаграмма неполная."),
      qa("Какие ошибки чаще всего допускают в Activity Diagram?", "Первая — рисуют действия существительными («проверка документов») вместо глаголов («проверить документы»). Вторая — неполные условия: ветви не покрывают все случаи или пересекаются, и непонятно, какой путь выбрать.<br><br>Третья — путают параллельность с выбором: две стрелки из одного действия без fork/join выглядят как параллельные ветви, но формально это не описано. Четвёртая — забывают join или делают его необязательным, хотя следующий шаг требует результатов обеих ветвей.<br><br>Ещё ошибки: смешивать Activity с Sequence (рисовать сообщения сервисам) и перегружать схему техническими деталями. Activity должна читаться как логика: шаг → условие → результат.")
    ]
  });

  const umlState = get('uml-state', {
    title: "Диаграмма состояний: жизненный цикл объекта и переходы",
    theory: `<p><strong>Диаграмма состояний</strong> (State Machine) показывает жизненный цикл одного объекта: какие у него бывают состояния, какие события переводят его из одного состояния в другое и какие действия при этом выполняются. Она отвечает на вопрос «что может происходить с объектом и в каком порядке».</p>
<div class="dg dark">
<svg viewBox="0 0 760 240" width="100%" role="img" aria-label="Диаграмма состояний заявки: Новая, На проверке, На доработке, Одобрена, Отклонена и переходы между ними">
  <defs>
    <marker id="docStateArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#8b7cf6" stroke-width="2"/></marker>
  </defs>
  <text class="n-label" x="14" y="18">ЖИЗНЕННЫЙ ЦИКЛ ЗАЯВКИ: СОСТОЯНИЯ И ПЕРЕХОДЫ</text>
  <circle cx="28" cy="76" r="9" fill="#5eead4"/>
  <line class="flowline" x1="37" y1="76" x2="58" y2="76" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docStateArr)"/>
  <g class="kb-seq kb-d1">
    <rect class="n-box-blue" x="60" y="52" width="120" height="48" rx="22"/>
    <text class="n-title" x="120" y="81" text-anchor="middle" style="font-size:11px">Новая</text>
  </g>
  <line class="flowline" x1="180" y1="76" x2="233" y2="76" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docStateArr)"/>
  <text class="n-label" x="206" y="68" text-anchor="middle" style="font-size:8.5px">отправить</text>
  <g class="kb-seq kb-d2">
    <rect class="n-box-amber" x="236" y="52" width="150" height="48" rx="22"/>
    <text class="n-title" x="311" y="81" text-anchor="middle" style="font-size:11px">На проверке</text>
  </g>
  <line class="flowline" x1="386" y1="76" x2="457" y2="76" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docStateArr)"/>
  <text class="n-label" x="422" y="68" text-anchor="middle" style="font-size:8.5px">одобрено</text>
  <g class="kb-seq kb-d3">
    <rect class="n-box-teal" x="460" y="52" width="140" height="48" rx="22"/>
    <text class="n-title" x="530" y="81" text-anchor="middle" style="font-size:11px">Одобрена</text>
  </g>
  <line class="flowline" x1="600" y1="76" x2="629" y2="76" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docStateArr)"/>
  <circle cx="642" cy="76" r="11" fill="none" stroke="#f2f4ff" stroke-width="2"/>
  <circle cx="642" cy="76" r="5" fill="#f2f4ff"/>
  <g class="kb-seq kb-d4">
    <rect class="n-box-rose" x="236" y="150" width="150" height="44" rx="20"/>
    <text class="n-title" x="311" y="177" text-anchor="middle" style="font-size:11px">На доработке</text>
  </g>
  <line class="flowline" x1="290" y1="100" x2="290" y2="148" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docStateArr)"/>
  <text class="n-label" x="284" y="128" text-anchor="end" style="font-size:8.5px">нужны документы</text>
  <line class="flowline" x1="338" y1="150" x2="338" y2="102" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docStateArr)"/>
  <text class="n-label" x="344" y="132" style="font-size:8.5px">догрузить</text>
  <g class="kb-seq kb-d5">
    <rect class="n-box-rose" x="460" y="150" width="140" height="44" rx="20"/>
    <text class="n-title" x="530" y="177" text-anchor="middle" style="font-size:11px">Отклонена</text>
  </g>
  <line class="flowline" x1="386" y1="90" x2="459" y2="164" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docStateArr)"/>
  <text class="n-label" x="436" y="124" style="font-size:8.5px">отказ</text>
  <line class="flowline" x1="530" y1="194" x2="530" y2="213" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docStateArr)"/>
  <circle cx="530" cy="224" r="10" fill="none" stroke="#f2f4ff" stroke-width="2"/>
  <circle cx="530" cy="224" r="4.5" fill="#f2f4ff"/>
</svg>
<div class="dg-caption">Состояния — это статусы объекта, переходы — события с условиями. Один объект — одна диаграмма; из каждого состояния, кроме конечного, должен быть выход.</div>
</div>
<div class="insight-grid">
  <div class="insight"><b><span class="i-mark">🔵</span>Состояние</b>Статус объекта: «Новая», «На проверке», «Одобрена». Существительное или прилагательное, а не действие.</div>
  <div class="insight"><b><span class="i-mark">➡️</span>Переход</b>Событие, которое переводит объект в новое состояние: «отправить», «догрузить», «отказать».</div>
  <div class="insight"><b><span class="i-mark">📝</span>Подпись перехода</b>Формат: <strong>событие [условие] / действие</strong>. Например, «проверить [документы полные] / рассчитать скоринг».</div>
</div>
<ol class="steps">
  <li><strong>Выберите один объект</strong>Заявка, платёж, заказ, договор или дело. Не смешивайте жизненные циклы разных сущностей на одной диаграмме.</li>
  <li><strong>Перечислите состояния</strong>Это статусы, в которых объект находится заметное время: «Новая», «На проверке», «Одобрена», «Отклонена».</li>
  <li><strong>Опишите события</strong>Что переводит объект из состояния в состояние: «отправить», «догрузить», «одобрить», «отказать».</li>
  <li><strong>Добавьте условия и действия</strong>Условие в квадратных скобках показывает, когда переход разрешён; действие после «/» — что нужно сделать.</li>
  <li><strong>Проверьте полноту</strong>Из каждого состояния есть выход, конечные состояния достижимы, а запрещённые переходы явно описаны в таблице.</li>
</ol>
<table>
  <thead><tr><th>Текущее состояние</th><th>Событие</th><th>Условие</th><th>Действие</th><th>Новое состояние</th></tr></thead>
  <tbody>
    <tr><td>Новая</td><td>отправить</td><td>документы приложены</td><td>создать проверку</td><td>На проверке</td></tr>
    <tr><td>На проверке</td><td>проверить</td><td>документы полные</td><td>рассчитать скоринг</td><td>Одобрена</td></tr>
    <tr><td>На проверке</td><td>проверить</td><td>не хватает документов</td><td>запросить документы</td><td>На доработке</td></tr>
    <tr><td>На доработке</td><td>догрузить</td><td>документы получены</td><td>вернуть на проверку</td><td>На проверке</td></tr>
    <tr><td>На проверке</td><td>оценить</td><td>отказ</td><td>зафиксировать причину</td><td>Отклонена</td></tr>
  </tbody>
</table>
<div class="vs-grid">
  <div class="vs-card"><span class="vs-tag">Состояние</span><h5>Где объект находится</h5><p>«На проверке», «Оплачен», «В доставке». Отвечает на вопрос «что сейчас с объектом?».</p></div>
  <div class="vs-card"><span class="vs-tag">Действие</span><h5>Что мы делаем</h5><p>«Проверить документы», «Списать деньги», «Отправить SMS». Отвечает на вопрос «что выполняется?».</p></div>
  <div class="vs-card"><span class="vs-tag">Событие</span><h5>Что запускает переход</h5><p>«Пришёл ответ скоринга», «Клиент нажал отправить». Отвечает на вопрос «почему состояние изменилось?».</p></div>
</div>
<div class="co example"><span class="co-icon">🏦</span><span><strong>Пример: платёж.</strong> Создан → В обработке → Проведён или Отклонён. Из «Проведён» возможен «Возврат», а из «Отклонён» в «Проведён» перейти нельзя — только создать новый платёж. Повторное событие «Проведён» с тем же ID платежа не меняет состояние второй раз, чтобы не было дубля.</span></div>
<div class="co tip"><span class="co-icon">💡</span><span><strong>Таблица переходов — готовый набор тестов:</strong> каждая строка — минимум один позитивный тест, каждый запрещённый переход — негативный. Разработка и тестирование понимают статусы одинаково, если список состояний один для БД, API, интерфейса и документации.</span></div>
<div class="co warn"><span class="co-icon">⚠️</span><span>Не превращайте диаграмму состояний в блок-схему шагов и не заводите разные названия одного статуса в разных сервисах. Если статус «Обработка» в API, «В работе» в интерфейсе и «PENDING» в БД не связаны, неизбежны баги и спорные отчёты.</span></div>`,
    questions: [
      qa("Что показывает диаграмма состояний и когда она нужна?", "Диаграмма состояний показывает жизненный цикл одного объекта: его состояния, события, которые переводят объект из одного состояния в другое, условия и действия при переходе.<br><br>Она особенно полезна, когда у объекта есть статусы и правила переходов: заявка на кредит, платёж, заказ, договор, обращение в поддержку. На диаграмме сразу видно, какие переходы разрешены, что происходит при отказе и какие состояния являются конечными.<br><br>В отличие от блок-схемы, диаграмма состояний не описывает порядок шагов как таковой. Она отвечает на вопрос «в каком состоянии объект может находиться и какое событие меняет это состояние». Поэтому она хорошо стыкуется с таблицей переходов и статусами в БД."),
      qa("Чем состояние отличается от действия и как подписывать переходы?", "Состояние — это статус объекта, в котором он находится какое-то время: «Новая», «На проверке», «Одобрена», «Оплачен». Действие — то, что выполняется: «проверить документы», «рассчитать скоринг», «отправить уведомление». Нельзя ставить действие вместо состояния, иначе диаграмма превращается в блок-схему.<br><br>Переход подписывают по формату: событие [условие] / действие. Событие — что произошло («проверить», «догрузить», «отказать»). Условие в квадратных скобках — когда переход разрешён. Действие после «/» — что нужно сделать при переходе.<br><br>Если у перехода нет условия, он срабатывает по событию. Если условие есть, оно должно быть проверяемым: «документы полные», «сумма больше лимита», а не «всё нормально»."),
      qa("Как описать запрещённые переходы и ошибки в состояниях?", "Сначала перечислите разрешённые переходы, а затем явно зафиксируйте, что происходит при недопустимом событии. Например, платёж в состоянии «Проведён» нельзя снова провести: повтор с тем же ID возвращает текущий результат без изменений, а событие с другим ID отклоняется с понятной ошибкой.<br><br>Полезно описать поведение при гонке: два события приходят одновременно. Решение — оптимистическая блокировка по версии записи или атомарный переход в БД с условием на текущий статус. Тогда только один переход выполнится, а второй получит конфликт.<br><br>Для каждого запрещённого перехода стоит задать: что видит пользователь, что пишется в лог и нужно ли уведомление. Это делает систему предсказуемой и даёт тестировщику готовые негативные кейсы."),
      qa("Чем диаграмма состояний отличается от Activity и BPMN?", "Диаграмма состояний описывает один объект и его статусы: событие меняет состояние объекта, и он может вернуться в прежнее состояние или уйти в конечное. Activity Diagram описывает поток действий и решений: шаги выполняются один за другим, с ветвлениями и параллельными ветвями.<br><br>BPMN моделирует бизнес-процесс целиком: роли и пулы, задачи, события-ожидания, шлюзы и взаимодействие организаций. Там объект может быть лишь одним из участников процесса.<br><br>На практике они дополняют друг друга: BPMN показывает процесс «обработка заявки» с ответственными, Activity раскрывает логику скоринга, а диаграмма состояний фиксирует статусы заявки и правила переходов между ними. Не смешивайте эти нотации в одной диаграмме.")
    ]
  });

  const erd = get('erd', {
    title: "ERD: сущности, ключи, связи и кардинальность",
    theory: `<p><strong>ERD</strong> (Entity-Relationship Diagram, «сущность — связь») — карта данных предметной области. Она показывает, какие объекты есть, какие у них атрибуты и ключи и как сущности связаны между собой. ERD — мост между требованиями и схемой базы данных.</p>
<div class="dg dark">
<svg viewBox="0 0 760 254" width="100%" role="img" aria-label="ERD системы взыскания: CLIENT, LOAN, PAYMENT, COLLECTOR и таблица связи ASSIGNMENT">
  <text class="n-label" x="14" y="18">СУЩНОСТИ, КЛЮЧИ И КАРДИНАЛЬНОСТЬ СВЯЗЕЙ</text>
  <g class="kb-seq kb-d1">
    <rect class="n-box-blue" x="14" y="44" width="160" height="76" rx="12"/>
    <text class="n-title" x="28" y="64" style="font-size:11px">CLIENT</text>
    <text class="n-text" x="28" y="82" style="font-size:9px">id (PK)</text>
    <text class="n-text" x="28" y="98" style="font-size:9px">ФИО</text>
  </g>
  <g class="kb-seq kb-d2">
    <rect class="n-box-teal" x="214" y="44" width="170" height="90" rx="12"/>
    <text class="n-title" x="228" y="64" style="font-size:11px">LOAN</text>
    <text class="n-text" x="228" y="82" style="font-size:9px">id (PK)</text>
    <text class="n-text" x="228" y="98" style="font-size:9px">client_id (FK)</text>
    <text class="n-text" x="228" y="114" style="font-size:9px">сумма</text>
  </g>
  <g class="kb-seq kb-d3">
    <rect class="n-box-amber" x="424" y="44" width="150" height="76" rx="12"/>
    <text class="n-title" x="438" y="64" style="font-size:11px">PAYMENT</text>
    <text class="n-text" x="438" y="82" style="font-size:9px">id (PK)</text>
    <text class="n-text" x="438" y="98" style="font-size:9px">loan_id (FK)</text>
  </g>
  <g class="kb-seq kb-d4">
    <rect class="n-box-rose" x="214" y="158" width="170" height="76" rx="12"/>
    <text class="n-title" x="228" y="178" style="font-size:11px">ASSIGNMENT</text>
    <text class="n-text" x="228" y="196" style="font-size:9px">loan_id (FK)</text>
    <text class="n-text" x="228" y="212" style="font-size:9px">collector_id (FK)</text>
  </g>
  <g class="kb-seq kb-d5">
    <rect class="n-box" x="424" y="158" width="150" height="76" rx="12"/>
    <text class="n-title" x="438" y="178" style="font-size:11px">COLLECTOR</text>
    <text class="n-text" x="438" y="196" style="font-size:9px">id (PK)</text>
    <text class="n-text" x="438" y="212" style="font-size:9px">имя</text>
  </g>
  <line class="n-line" x1="174" y1="82" x2="214" y2="82"/>
  <text class="n-label" x="194" y="74" text-anchor="middle" style="font-size:8.5px">1 : N</text>
  <line class="n-line" x1="384" y1="82" x2="424" y2="82"/>
  <text class="n-label" x="404" y="74" text-anchor="middle" style="font-size:8.5px">1 : N</text>
  <line class="n-line" x1="299" y1="134" x2="299" y2="158"/>
  <text class="n-label" x="306" y="151" style="font-size:8.5px">1 : N</text>
  <line class="n-line" x1="384" y1="196" x2="424" y2="196"/>
  <text class="n-label" x="404" y="188" text-anchor="middle" style="font-size:8.5px">N : 1</text>
  <text class="n-label" x="14" y="248" style="font-size:8.5px">PK — ПЕРВИЧНЫЙ КЛЮЧ · FK — ВНЕШНИЙ КЛЮЧ · M : N РЕАЛИЗУЕТСЯ ТАБЛИЦЕЙ СВЯЗИ</text>
</svg>
<div class="dg-caption">PK — первичный ключ, FK — внешний ключ. Связь 1:N читается как «один клиент — много займов», а M:N (заём и коллектор) реализуется таблицей связи.</div>
</div>
<ol class="steps">
  <li><strong>Найдите сущности</strong>Это существительные предметной области: клиент, заём, платёж, коллектор. Названия — в единственном числе.</li>
  <li><strong>Добавьте атрибуты и ключи</strong>Поля атомарные. У каждой сущности есть PK; связь с другой сущностью задаётся внешним ключом FK.</li>
  <li><strong>Проговорите связи словами</strong>Для каждой линии ответьте с обеих сторон: «один клиент — много займов», «каждый заём принадлежит одному клиенту». Так проверяется кардинальность.</li>
  <li><strong>Разрешите M:N</strong>Многие ко многим превращаются в промежуточную таблицу с двумя FK и, при необходимости, атрибутами связи (роль, дата назначения).</li>
  <li><strong>Проверьте вопросами</strong>Может ли у клиента не быть займов? Обязателен ли платёж? Может ли коллектор вести несколько займов? Ответы должны читаться со схемы.</li>
</ol>
<table>
  <thead><tr><th>Обозначение</th><th>Смысл</th><th>Пример</th></tr></thead>
  <tbody>
    <tr><td style="white-space:nowrap"><strong>PK</strong></td><td>Первичный ключ: уникально идентифицирует строку, не бывает NULL</td><td>CLIENT.id, PAYMENT.id</td></tr>
    <tr><td style="white-space:nowrap"><strong>FK</strong></td><td>Внешний ключ: ссылка на PK другой таблицы</td><td>PAYMENT.loan_id → LOAN.id</td></tr>
    <tr><td style="white-space:nowrap"><strong>1 : N</strong></td><td>Один объект связан со многими, каждый «много» — с одним</td><td>Клиент 1:N Займы; Заём 1:N Платежи</td></tr>
    <tr><td style="white-space:nowrap"><strong>M : N</strong></td><td>Многие ко многим; реализуется промежуточной таблицей</td><td>Заём M:N Коллекторы через ASSIGNMENT</td></tr>
    <tr><td style="white-space:nowrap"><strong>0..1 / 1..N</strong></td><td>Модальность: связь необязательна или обязательна</td><td>У займа может не быть платежей (0..N)</td></tr>
  </tbody>
</table>
<p><strong>Три уровня модели.</strong> Концептуальная — сущности и связи без технических деталей, для разговора с бизнесом. Логическая — атрибуты, ключи, кардинальность и нормализация, рабочий уровень аналитика. Физическая — типы данных, индексы, партиционирование под конкретную СУБД; её обычно согласуют с архитектором или DBA.</p>
<div class="co example"><span class="co-icon">🏦</span><span><strong>Читаем схему словами.</strong> Один клиент может иметь много займов, каждый заём принадлежит ровно одному клиенту. У займа может не быть платежей (0..N), каждый платёж относится к одному займу. Заём и коллектор связаны многие ко многим через ASSIGNMENT: один заём могут вести несколько коллекторов, один коллектор — несколько займов.</span></div>
<div class="co tip"><span class="co-icon">💡</span><span><strong>Проверка ERD:</strong> попросите коллегу прочитать каждую связь вслух и ответить, что будет при удалении родителя. Если ответы расходятся, добавьте модальность и правило удаления (запретить, каскад, обнулить ссылку).</span></div>
<div class="co warn"><span class="co-icon">⚠️</span><span>Не оставляйте M:N «висеть» без таблицы связи и не дублируйте одни и те же данные в разных сущностях без причины. Дублирование — будущий рассинхрон: ФИО клиента в трёх таблицах рано или поздно разойдётся.</span></div>`,
    questions: [
      qa("Что такое ERD и какие элементы на ней обязательны?", "ERD — диаграмма сущностей и связей. Она фиксирует, какие объекты есть в предметной области, какие у них атрибуты, ключи и как они связаны. Минимальный набор: сущности, атрибуты, первичные и внешние ключи, связи с кардинальностью и желательно модальностью (обязательна связь или нет).<br><br>Удобно различать уровни: концептуальный (только сущности и связи), логический (атрибуты, ключи, нормализация) и физический (типы данных, индексы под конкретную БД). Аналитика обычно интересует логический уровень, физический — совместно с архитектором или DBA.<br><br>ERD полезна не только для документации: по ней проверяют полноту требований к данным, проектируют API и отчёты, а также видят, где появятся таблицы связи и ограничения целостности."),
      qa("Как на ERD показать связь многие-ко-многим и кардинальность?", "Связь M:N не реализуют напрямую: её разбивают на две связи 1:N через промежуточную (ассоциативную) таблицу. В примере заём может вести несколько коллекторов, а коллектор — несколько займов; поэтому появляется ASSIGNMENT с внешними ключами loan_id и collector_id, которые вместе образуют составной первичный ключ, плюс атрибуты связи (роль, дата назначения).<br><br>Кардинальность подписывают с обеих сторон: 1 и N, или конкретнее 0..1, 1..N. Модальность важна: «у займа может не быть платежей» — это 0..N, а «у платежа обязательно есть заём» — 1. Это влияет на NULL/NOT NULL и внешние ключи.<br><br>На интервью попросят прочитать связь словами: «Один клиент может иметь много займов, каждый заём принадлежит ровно одному клиенту». Если не можете прочитать — диаграмма неполная."),
      qa("Чем концептуальная, логическая и физическая модели отличаются и что достаточно аналитику?", "Концептуальная модель — верхний уровень: сущности и связи без атрибутов и технических деталей. Она помогает согласовать с бизнесом, какие объекты вообще есть и как они связаны. Логическая модель добавляет атрибуты, ключи, кардинальность, модальность и нормализацию — это рабочий уровень системного аналитика.<br><br>Физическая модель привязана к конкретной СУБД: типы данных, индексы, ограничения, партиционирование, схемы таблиц. Её обычно проектируют вместе с архитектором или DBA, но аналитик должен понимать последствия: например, где понадобится индекс или почему поле стало обязательным.<br><br>На практике достаточно уверенно владеть логической ERD и уметь объяснить, как она переходит в физическую схему. Не нужно рисовать индексы на концептуальной диаграмме для бизнеса."),
      qa("Как проверить ERD на полноту и типичные ошибки?", "Проверяйте вопросами по каждой связи: может ли быть ноль связанных объектов, может ли быть много, что происходит при удалении родителя, есть ли обязательные поля. Ответы должны быть видны через кардинальность и модальность, а правила удаления — зафиксированы явно.<br><br>Типичные ошибки: связь M:N без таблицы связи; сущность названа глаголом или во множественном числе; нет первичного ключа; дублируются одни и те же данные в разных таблицах; связь нарисована, но не подписана с обеих сторон; атрибуты не атомарны (например, «адрес» одним полем, хотя нужны город, улица, дом).<br><br>Ещё одна проверка — пройти по основным сценариям и отчётам: можно ли по этой схеме ответить на вопросы пользователей? Если для отчёта не хватает данных или приходится склеивать строки, модель стоит доработать до физического проектирования.")
    ]
  });

  const bpmn = get('bpmn', {
    title: "BPMN: как описать бизнес-процесс понятно бизнесу и разработке",
    theory: `<p><strong>BPMN</strong> (Business Process Model and Notation) — стандарт для описания бизнес-процессов, который понимают и бизнес, и аналитики, и разработчики. Схема отвечает на вопросы: какие шаги в процессе, кто их выполняет, что происходит при разных условиях и каких событий мы ждём.</p>
<div class="dg dark">
<svg viewBox="0 0 760 266" width="100%" role="img" aria-label="BPMN-процесс обработки заявки: пул клиента, пул банка, проверка документов, шлюз Одобрено и две ветви">
  <defs>
    <marker id="docBpmnArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#8b7cf6" stroke-width="2"/></marker>
    <marker id="docBpmnMsg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#fcd34d" stroke-width="2"/></marker>
  </defs>
  <text class="n-label" x="14" y="18">ПРОЦЕСС, ОТВЕТСТВЕННОСТЬ И СОБЫТИЯ</text>
  <g class="kb-seq kb-d1">
    <rect class="n-box-blue" x="12" y="30" width="736" height="62" rx="12"/>
    <text class="n-num" x="24" y="48" style="font-size:8.5px">ПУЛ «КЛИЕНТ»</text>
  </g>
  <circle cx="48" cy="62" r="9" fill="#5eead4"/>
  <line class="flowline" x1="57" y1="62" x2="82" y2="62" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docBpmnArr)"/>
  <g class="kb-seq kb-d2">
    <rect class="n-box-teal" x="86" y="40" width="156" height="44" rx="12"/>
    <text class="n-text" x="164" y="66" text-anchor="middle" style="font-size:10px;fill:#f2f4ff">Отправить заявку</text>
  </g>
  <line class="flowline" x1="242" y1="62" x2="270" y2="62" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docBpmnArr)"/>
  <circle cx="284" cy="62" r="11" fill="none" stroke="#f2f4ff" stroke-width="3"/>
  <g class="kb-seq kb-d3">
    <rect class="n-box" x="12" y="110" width="736" height="144" rx="12"/>
    <text class="n-num" x="24" y="130" style="font-size:8.5px">ПУЛ «БАНК»</text>
  </g>
  <line x1="164" y1="84" x2="164" y2="168" stroke="#fcd34d" stroke-width="2" stroke-dasharray="5 4" marker-end="url(#docBpmnMsg)"/>
  <text class="n-text" x="173" y="112" style="font-size:8.5px;fill:#fcd34d">сообщение «заявка»</text>
  <g class="kb-seq kb-d4">
    <circle cx="164" cy="184" r="14" fill="none" stroke="#5eead4" stroke-width="1.6"/>
    <circle cx="164" cy="184" r="10" fill="rgba(94,234,212,.16)" stroke="#5eead4" stroke-width="1.4"/>
    <rect x="157" y="179" width="14" height="10" rx="1" fill="none" stroke="#5eead4" stroke-width="1.2"/>
    <path d="M157 179 L164 185 L171 179" fill="none" stroke="#5eead4" stroke-width="1.2"/>
  </g>
  <line class="flowline" x1="178" y1="184" x2="208" y2="184" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docBpmnArr)"/>
  <g class="kb-seq kb-d5">
    <rect class="n-box-teal" x="210" y="160" width="160" height="48" rx="12"/>
    <text class="n-text" x="290" y="189" text-anchor="middle" style="font-size:10px;fill:#f2f4ff">Проверить документы</text>
  </g>
  <line class="flowline" x1="370" y1="184" x2="390" y2="184" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docBpmnArr)"/>
  <g class="kb-seq kb-d6">
    <polygon class="n-box-amber" points="420,156 448,184 420,212 392,184"/>
    <text class="n-text" x="420" y="187" text-anchor="middle" style="font-size:8px">Одобрено?</text>
  </g>
  <path class="n-line flowline" d="M420 156 V150 H458" marker-end="url(#docBpmnArr)"/>
  <text class="n-label" x="432" y="143" style="font-size:8.5px">[да]</text>
  <g class="kb-seq kb-d1">
    <rect class="n-box-teal" x="460" y="130" width="150" height="40" rx="12"/>
    <text class="n-text" x="535" y="154" text-anchor="middle" style="font-size:10px;fill:#f2f4ff">Выдать кредит</text>
  </g>
  <line class="flowline" x1="610" y1="150" x2="646" y2="150" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docBpmnArr)"/>
  <circle cx="660" cy="150" r="12" fill="none" stroke="#f2f4ff" stroke-width="3"/>
  <path class="n-line flowline" d="M420 212 V232 H458" marker-end="url(#docBpmnArr)"/>
  <text class="n-label" x="432" y="225" style="font-size:8.5px">[нет]</text>
  <g class="kb-seq kb-d2">
    <rect class="n-box-rose" x="460" y="212" width="150" height="40" rx="12"/>
    <text class="n-text" x="535" y="236" text-anchor="middle" style="font-size:10px;fill:#f2f4ff">Отправить отказ</text>
  </g>
  <line class="flowline" x1="610" y1="232" x2="646" y2="232" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docBpmnArr)"/>
  <circle cx="660" cy="232" r="12" fill="none" stroke="#f2f4ff" stroke-width="3"/>
</svg>
<div class="dg-caption">Пулы показывают участников, дорожки внутри пула — роли. События — круги, задачи — прямоугольники, шлюзы — ромбы; между пулами идёт только message flow (пунктир).</div>
</div>
<table>
  <thead><tr><th style="width:150px">Элемент</th><th>Как выглядит</th><th>Что означает</th><th>Пример в процессе заявки</th></tr></thead>
  <tbody>
    <tr><td><strong>Событие</strong></td><td>Круг с тонкой, двойной или толстой обводкой</td><td>Старт, ожидание (таймер, сообщение, ошибка) или завершение</td><td>Получена заявка; таймер 30 с на ответ партнёра</td></tr>
    <tr><td><strong>Задача</strong></td><td>Прямоугольник со скруглёнными углами</td><td>User task — человек, service task — система, send / receive — обмен сообщениями</td><td>«Проверить документы», «Отправить отказ»</td></tr>
    <tr><td><strong>Шлюз XOR</strong></td><td>Ромб с крестом</td><td>Ровно один исходящий путь по условию</td><td>«Одобрено?»: да — выдать кредит, нет — отказ</td></tr>
    <tr><td><strong>Шлюз AND / OR</strong></td><td>Ромб с плюсом или кругом</td><td>AND — все ветви параллельно, OR — одна или несколько</td><td>Параллельная проверка скоринга и антифрода</td></tr>
    <tr><td><strong>Пул и дорожка</strong></td><td>Крупный прямоугольник и его секции</td><td>Пул — организация или процесс, дорожка — роль внутри</td><td>Пул «Клиент», пул «Банк» с дорожками оператора и системы</td></tr>
    <tr><td><strong>Sequence / message flow</strong></td><td>Сплошная стрелка внутри пула, пунктир между пулами</td><td>Порядок работ или обмен сообщениями между организациями</td><td>Клиент → банк: сообщение «заявка»</td></tr>
  </tbody>
</table>
<ol class="steps">
  <li><strong>Границы процесса</strong>Определите старт, результат и кто в процессе участвует. Если участников несколько и они из разных организаций, заводите отдельные пулы.</li>
  <li><strong>Ответственные</strong>Разложите шаги по пулам и дорожкам: кто делает шаг — клиент, оператор, система, банк-партнёр.</li>
  <li><strong>Задачи и события</strong>Задачи формулируйте как действие над объектом («проверить документы»). Событиями отмечайте ожидания и важные факты.</li>
  <li><strong>Развилки и ожидания</strong>Шлюз XOR — для альтернатив, AND — для параллельных ветвей. У ожидания ответа или таймера должен быть путь на случай, если оно не наступило.</li>
  <li><strong>Проверка полноты</strong>У каждого пути есть финал, после XOR условия покрывают все варианты, у ошибки и таймаута есть обработка.</li>
</ol>
<div class="vs-grid">
  <div class="vs-card"><span class="vs-tag">Sequence flow</span><h5>Внутри пула</h5><p>Сплошная стрелка показывает порядок задач и событий внутри одной организации или одного процесса.</p></div>
  <div class="vs-card"><span class="vs-tag">Message flow</span><h5>Между пулами</h5><p>Пунктирная стрелка показывает обмен сообщениями между организациями. Она не задаёт порядок выполнения и может быть асинхронной.</p></div>
  <div class="vs-card"><span class="vs-tag">Пул / дорожка</span><h5>Организация и роль</h5><p>Пул — отдельный участник процесса. Дорожка — роль внутри пула: оператор, система, руководитель.</p></div>
</div>
<div class="co example"><span class="co-icon">🏦</span><span><strong>Пример «Обработка заявки».</strong> Клиент в своём пуле отправляет заявку. Банк получает сообщение, проверяет документы и проходит шлюз XOR «Одобрено?»: да — выдать кредит, нет — отправить отказ. Если ответа от внешней системы нет за 30 секунд, срабатывает таймер и задача уходит на ручную проверку.</span></div>
<div class="co tip"><span class="co-icon">💡</span><span>BPMN — лучший артефакт для согласования с бизнесом. На схеме сразу видно, где заканчивается ответственность оператора, где процесс ждёт клиента и где включается система. Ошибки вроде «нет пути при отказе» или «ожидание без таймера» заметны без чтения текста.</span></div>
<div class="co warn"><span class="co-icon">⚠️</span><span>Не превращайте BPMN в API-спецификацию: технические детали вызовов лучше вынести в Sequence Diagram. И не рисуйте поток управления между пулами — между организациями только message flow. Если внутри одного пула две организации, разделите их на два пула.</span></div>`,
    questions: [
      qa("Что такое BPMN и из каких элементов состоит процесс?", "BPMN — стандарт моделирования бизнес-процессов. Основные элементы: события (круги: старт, конец, промежуточные — таймер, сообщение), задачи (прямоугольники: пользовательские, сервисные, ручные), шлюзы (ромбы: XOR — один путь по условию, AND — параллельно все, OR — один или несколько), потоки управления (стрелки), дорожки (роли внутри пула) и пулы (участники или организации).<br><br>BPMN отвечает на вопросы «кто делает», «что происходит при разных условиях», «каких событий ждём». Это язык для согласования процесса с бизнесом: видно ответственность, точки ожидания и ветвления. Для интеграций детали вызываемых API лучше выносить в Sequence Diagram, а не перегружать BPMN.<br><br>На интервью полезно назвать, чем отличаются шлюзы XOR / AND / OR и чем message flow между пулами отличается от sequence flow внутри пула."),
      qa("Чем BPMN отличается от UML Activity Diagram и Sequence Diagram?", "Activity Diagram — часть UML, описывает поток действий и решений внутри алгоритма или процесса. Она проще, не требует дорожек и событий и хорошо подходит для технических сценариев и внутренней логики. BPMN — стандарт именно для бизнес-процессов: есть пулы и дорожки ответственности, события (таймеры, сообщения), шлюзы и взаимодействие с внешними участниками.<br><br>Выбор: если нужно согласовать с бизнесом, кто отвечает за шаги, какие бывают ожидания и взаимодействие с другими организациями — BPMN. Если это алгоритм проверки, расчёта или внутренний поток работ — достаточно Activity. Sequence Diagram дополнительно показывает обмен сообщениями между сервисами и во времени.<br><br>На практике BPMN часто становится верхним уровнем описания процесса, а Activity и Sequence — детализацией отдельных шагов. Главное — не смешивать нотации в одной диаграмме и сохранять читаемость."),
      qa("Чем отличаются шлюзы XOR, AND и OR?", "XOR (исключающее ИЛИ) выбирает ровно один исходящий путь по условию. Условия на ветвях должны быть взаимоисключающими и покрывать все варианты, иначе процесс может застрять. Пример: «Одобрено?» — да или нет.<br><br>AND (параллельный шлюз) запускает все ветви одновременно и ждёт завершения всех перед следующим шагом. Пример: после получения заявки параллельно запросить скоринг и проверить документы.<br><br>OR (включающее ИЛИ) запускает одну или несколько ветвей по условиям, а затем сходится. Его используют, когда варианты не исключают друг друга, но он сложнее для чтения и тестирования. На практике стараются обходиться XOR и AND, а OR применять осознанно."),
      qa("Чем пул отличается от дорожки и как показать обмен между организациями?", "Пул — это отдельный участник процесса или организация: клиент, банк, внешний сервис. Дорожка (lane) — роль внутри одного пула: оператор, система, руководитель. Если в одном пуле оказались две организации или два независимых процесса, схема становится неоднозначной — разделите их на два пула.<br><br>Внутри пула поток управления рисуют сплошными стрелками sequence flow. Между пулами используют только message flow — пунктирные стрелки, которые показывают обмен сообщениями, но не порядок выполнения. Например, Client отправляет сообщение «заявка» в пул Bank, а банк отвечает сообщением «решение».<br><br>Удобно подписывать сообщения и показывать ожидание: receive task или промежуточное событие-сообщение. Тогда видно, где процесс ждёт внешний ответ и что произойдёт по таймауту.")
    ]
  });

  const c4 = fresh(
    'c4',
    "C4: архитектура на четырёх уровнях детализации",
    `<p><strong>C4 model</strong> — способ визуализировать архитектуру на разных уровнях детализации. Идея Саймона Брауна проста: показывать каждому зрителю только тот уровень, который ему нужен, и не сваливать классы, базы данных, серверы и бизнес-процессы в одну «суперсхему».</p>
<div class="dg dark">
<svg viewBox="0 0 760 238" width="100%" role="img" aria-label="C4 Container-диаграмма: оператор, веб-приложение, API-сервис, база данных, Kafka и внешняя АБС">
  <defs>
    <marker id="docC4Arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#8b7cf6" stroke-width="2"/></marker>
  </defs>
  <text class="n-label" x="14" y="18">C4 CONTAINER (C2): КОНТЕЙНЕРЫ, ЛЮДИ И ВНЕШНИЕ СИСТЕМЫ</text>
  <g class="kb-seq kb-d1">
    <rect class="n-box-amber" x="14" y="74" width="118" height="60" rx="12"/>
    <text class="n-title" x="73" y="100" text-anchor="middle" style="font-size:11px">Оператор</text>
    <text class="n-text" x="73" y="117" text-anchor="middle" style="font-size:9px">человек</text>
  </g>
  <line class="flowline" x1="132" y1="102" x2="166" y2="98" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docC4Arr)"/>
  <text class="n-label" x="150" y="88" text-anchor="middle" style="font-size:8px">HTTPS</text>
  <g class="kb-seq kb-d2">
    <rect class="n-box-blue" x="168" y="58" width="150" height="68" rx="12"/>
    <text class="n-title" x="243" y="87" text-anchor="middle" style="font-size:11px">Веб-приложение</text>
    <text class="n-text" x="243" y="104" text-anchor="middle" style="font-size:9px">React / браузер</text>
  </g>
  <line class="flowline" x1="318" y1="92" x2="354" y2="92" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docC4Arr)"/>
  <text class="n-label" x="336" y="84" text-anchor="middle" style="font-size:8px">REST / JSON</text>
  <g class="kb-seq kb-d3">
    <rect class="n-box-teal" x="356" y="58" width="160" height="68" rx="12"/>
    <text class="n-title" x="436" y="87" text-anchor="middle" style="font-size:11px">API-сервис</text>
    <text class="n-text" x="436" y="104" text-anchor="middle" style="font-size:9px">Java / Spring</text>
  </g>
  <line class="flowline" x1="436" y1="126" x2="436" y2="160" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docC4Arr)"/>
  <text class="n-label" x="444" y="148" style="font-size:8px">SQL</text>
  <g class="kb-seq kb-d4">
    <rect class="n-box" x="356" y="162" width="160" height="62" rx="12"/>
    <text class="n-title" x="436" y="189" text-anchor="middle" style="font-size:11px">PostgreSQL</text>
    <text class="n-text" x="436" y="205" text-anchor="middle" style="font-size:9px">данные и аудит</text>
  </g>
  <line class="flowline" x1="516" y1="84" x2="554" y2="84" stroke="#8b7cf6" stroke-width="2" marker-end="url(#docC4Arr)"/>
  <text class="n-label" x="535" y="76" text-anchor="middle" style="font-size:8px">events</text>
  <g class="kb-seq kb-d5">
    <rect class="n-box-rose" x="556" y="58" width="188" height="62" rx="12"/>
    <text class="n-title" x="650" y="84" text-anchor="middle" style="font-size:11px">Kafka</text>
    <text class="n-text" x="650" y="100" text-anchor="middle" style="font-size:9px">асинхронные события</text>
  </g>
  <path class="n-line flowline" d="M516 112 H528 V192 H554" marker-end="url(#docC4Arr)"/>
  <text class="n-label" x="533" y="156" style="font-size:7.5px">SOAP</text>
  <g class="kb-seq kb-d6">
    <rect class="n-box-rose" x="556" y="162" width="188" height="62" rx="12" stroke-dasharray="5 4"/>
    <text class="n-title" x="650" y="189" text-anchor="middle" style="font-size:11px">АБС</text>
    <text class="n-text" x="650" y="205" text-anchor="middle" style="font-size:9px">внешняя система</text>
  </g>
</svg>
<div class="dg-caption">C4 Container (уровень 2): отдельно запускаемые приложения, сервисы и хранилища. Каждая стрелка подписана: что делается и по какому протоколу.</div>
</div>
<table>
  <thead><tr><th>Уровень</th><th>Что показывает</th><th>Кому полезен</th></tr></thead>
  <tbody>
    <tr><td style="white-space:nowrap"><strong>C1 Context</strong></td><td>Система как чёрный ящик: пользователи и внешние системы</td><td>Бизнесу, продукту, новым участникам команды</td></tr>
    <tr><td style="white-space:nowrap"><strong>C2 Containers</strong></td><td>Приложения, сервисы, БД, брокеры, клиенты и связи между ними</td><td>Архитекторам, разработке, DevOps</td></tr>
    <tr><td style="white-space:nowrap"><strong>C3 Components</strong></td><td>Компоненты внутри контейнера и их взаимодействие</td><td>Разработчикам и архитекторам</td></tr>
    <tr><td style="white-space:nowrap"><strong>C4 Code</strong></td><td>Классы, интерфейсы, схемы БД; часто генерируется из кода</td><td>Разработчикам; редко поддерживается вручную</td></tr>
  </tbody>
</table>
<ol class="steps">
  <li><strong>Начните с C1</strong>Опишите систему как чёрный ящик: кто её использует и с какими внешними системами она обменивается данными.</li>
  <li><strong>Спуститесь на C2</strong>Покажите контейнеры: веб-приложение, API-сервис, базу данных, брокер сообщений. Контейнер — отдельно запускаемая или развёртываемая единица.</li>
  <li><strong>Добавляйте C3 по необходимости</strong>Компоненты внутри контейнера нужны, когда контейнер сложный и команде важно видеть его внутреннее устройство.</li>
  <li><strong>Подпишите стрелки</strong>У каждой связи — действие и протокол: «читать документы по SQL», «публиковать события через Kafka», «отправить заявку в АБС по SOAP».</li>
  <li><strong>Один уровень — одна диаграмма</strong>Не смешивайте контекст, контейнеры, классы и инфраструктуру в одной картинке.</li>
</ol>
<div class="vs-grid">
  <div class="vs-card"><span class="vs-tag">C4 vs UML</span><h5>Нужный уровень вместо «всего сразу»</h5><p>C4 фокусируется на нескольких простых уровнях и аудитории. UML-диаграммы формальнее и детальнее; Sequence и ERD по-прежнему полезны для сценариев и данных.</p></div>
  <div class="vs-card"><span class="vs-tag">Dynamic</span><h5>Сценарий во времени</h5><p>Показывает, как контейнеры и компоненты взаимодействуют в конкретном сценарии: например, оформление платежа за несколько шагов.</p></div>
  <div class="vs-card"><span class="vs-tag">Deployment</span><h5>Где всё развёрнуто</h5><p>Показывает инфраструктуру: узлы, кластеры, окружения, регионы и размещение контейнеров. Полезно DevOps и эксплуатации.</p></div>
</div>
<div class="co example"><span class="co-icon">🏦</span><span><strong>Пример C2 для системы взыскания.</strong> Оператор работает с веб-приложением по HTTPS. Оно вызывает API-сервис по REST/JSON. API читает и пишет в PostgreSQL, публикует события в Kafka и обращается в АБС по SOAP. Сервис уведомлений читает события из Kafka и отправляет SMS. На схеме видно, какие системы свои, какие внешние и где проходят границы.</span></div>
<div class="co tip"><span class="co-icon">💡</span><span>C4 удобно хранить как код (Structurizr, PlantUML, Mermaid): схема версионируется рядом с проектом и не превращается в устаревшую картинку в презентации. Для интервью достаточно уверенно нарисовать C1 и C2 и объяснить, что попадёт на C3.</span></div>
<div class="co warn"><span class="co-icon">⚠️</span><span>Главная ошибка — «суперсхема», где сразу браузер, классы, серверы и бизнес-процесс. Разделяйте уровни и аудиторию: бизнесу — C1, разработке — C2 и C3, инфраструктуре — Deployment. И подписывайте стрелки: без подписи «чем и зачем» линия превращается в шум.</span></div>`,
    [
      qa("Что такое C4 и какие уровни включает?", "C4 — модель визуализации архитектуры на четырёх уровнях: Context (система как чёрный ящик, пользователи и внешние системы), Containers (отдельно запускаемые приложения, сервисы, БД, брокеры), Components (модули внутри контейнера) и Code (классы и интерфейсы). C1 и C2 — самые востребованные на практике.<br><br>Идея в том, чтобы не смешивать уровни: бизнесу показывают контекст, разработчикам — контейнеры и компоненты. Каждый элемент подписывается, что это (человек, система, контейнер, компонент) и технология; стрелки — что делается и по какому протоколу.<br><br>Дополнительно существуют Dynamic (сценарии во времени) и Deployment (инфраструктура) диаграммы. C4 не требует специальной нотации: это набор правил и соглашений, который можно рисовать в любом инструменте или как код."),
      qa("Чем C4 Container отличается от UML-диаграммы и зачем нужен отдельный C4?", "C4 Container показывает архитектуру на уровне отдельно запускаемых единиц и их взаимодействий, с акцентом на понятность и нужный уровень детализации для конкретной аудитории. UML-диаграммы — формальный язык с множеством нотаций; C4 фокусируется на нескольких простых уровнях и не смешивает классы с сервисами и инфраструктурой.<br><br>Если нарисовать всё в одной UML-схеме, получится «тарелка спагетти», в которой бизнес не разберётся, а разработчик не найдёт деталей. C4 позволяет открыть C1 для обсуждения границ, C2 для выбора сервисов и хранилищ, C3 для проектирования модулей. C4 не отменяет UML: Sequence для сценариев обмена и ERD для данных по-прежнему полезны.<br><br>На практике связка такая: BPMN или Use Case — что делает система для пользователя, C4 — из каких контейнеров и компонентов она состоит, Sequence — как контейнеры общаются в сценарии, ERD — какие данные хранятся."),
      qa("Как подписывать элементы и стрелки на C4, чтобы схема была полезной?", "У каждого элемента указывайте тип, название и технологию: «API-сервис (Java / Spring)», «PostgreSQL», «Kafka», «Оператор — человек». Тип отделяет своего участника от внешней системы и хранилища. Технология помогает разработке понять, о чём речь, без догадок.<br><br>Стрелка отвечает на вопрос «что происходит и как»: «POST /payments по HTTPS / JSON», «читать и писать по SQL», «публиковать события в Kafka», «отправить заявку в АБС по SOAP». Стрелка без подписи или с подписью «данные» почти бесполезна.<br><br>Ещё проверяйте направление: кто инициирует взаимодействие. Если две системы вызывают друг друга, лучше показать два действия или указать асинхронный обмен. На C2 стрелки должны быть на уровне контейнеров, а не внутренних методов."),
      qa("Когда нужны Dynamic и Deployment диаграммы в C4?", "Dynamic-диаграмма показывает конкретный сценарий во времени: например, «оформление платежа» проходит через веб-приложение, API, базу и Kafka. Она похожа на Sequence Diagram, но использует элементы и границы C4 и помогает объяснить, зачем нужны контейнеры и связи.<br><br>Deployment-диаграмма показывает, где контейнеры развёрнуты: окружения (dev / stage / prod), узлы, кластеры, регионы, балансировщики, хранилища. Она нужна DevOps, эксплуатации и при обсуждении отказоустойчивости, резервного копирования и размещения данных.<br><br>Не рисуйте эти диаграммы для каждого проекта «по регламенту». Dynamic полезна для сложных сценариев и объяснения архитектуры новичкам, Deployment — когда важны инфраструктура, безопасность и восстановление после сбоев.")
    ]
  );

  window.SYSTEM_LAB_KB_PARTS.docs = {
    id: 'doc',
    icon: '🗂️',
    title: 'Документация и нотации',
    tag: 'инструменты',
    color: 'amber',
    desc: 'Где и как хранить требования, какие артефакты нужны команде, и рабочие нотации для визуализации: UML (Use Case, Sequence, Activity, State), ERD, BPMN и C4 — с простыми объяснениями и схемами.',
    groups: [
      {
        id: 'doc-artifacts',
        title: 'Документирование требований',
        desc: 'Где, как и в каком формате фиксируются требования; какие артефакты нужны и как поддерживать единый источник правды.',
        topics: [
          docArtifacts
        ]
      },
      {
        id: 'uml',
        title: 'UML',
        desc: 'Четыре рабочие диаграммы: Use Case (границы и цели), Sequence (порядок сообщений), Activity (поток работ и решений) и State (жизненный цикл объекта).',
        topics: [
          umlUsecase,
          umlSequence,
          umlActivity,
          umlState
        ]
      },
      {
        id: 'erd',
        title: 'ERD',
        desc: 'Модель данных: сущности, атрибуты, ключи, связи и кардинальность — мост от требований к схеме базы данных.',
        topics: [
          erd
        ]
      },
      {
        id: 'bpmn',
        title: 'BPMN',
        desc: 'Как описать бизнес-процесс понятно бизнесу и разработке: события, задачи, шлюзы, пулы, дорожки и сообщения.',
        topics: [
          bpmn
        ]
      },
      {
        id: 'c4',
        title: 'C4',
        desc: 'Архитектура на четырёх уровнях: контекст, контейнеры, компоненты и код; плюс Dynamic и Deployment-диаграммы.',
        topics: [
          c4
        ]
      }
    ]
  };
})();
