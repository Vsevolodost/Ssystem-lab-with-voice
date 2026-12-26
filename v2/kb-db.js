/* Раздел «Базы данных»: реляционные БД и SQL, ACID, запросы, JOIN, окна и индексы; SQL vs NoSQL */
window.SYSTEM_LAB_KB_PARTS = window.SYSTEM_LAB_KB_PARTS || {};
(() => {
  'use strict';
  const { get, fresh, qa } = window.SYSTEM_LAB_KB_SOURCE;

  const relOverview = fresh(
    'db-rel-overview',
    "Реляционная модель и SQL: таблицы, ключи, запросы и представления",
    `<p><strong>Реляционная база данных</strong> хранит данные в таблицах: столбцы задают свойства и типы, строки — конкретные записи. Связи задаются ключами, а ограничения не дают записать мусор. SQL — язык, на котором мы описываем, <em>что</em> хотим получить или изменить, а СУБД сама решает, как это сделать.</p>
<div class="dg dark">
<svg viewBox="0 0 760 212" width="100%" role="img" aria-label="Таблица loans со столбцами и строками, группы SQL-команд и логический порядок выполнения SELECT">
  <defs>
    <marker id="dbRelArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#60a5fa" stroke-width="2"/></marker>
  </defs>
  <text class="n-label" x="14" y="18">ТАБЛИЦА — ЭТО СТРОКИ, СТОЛБЦЫ И ОГРАНИЧЕНИЯ</text>
  <g class="kb-seq kb-d1">
    <rect class="n-box-blue" x="14" y="32" width="316" height="26" rx="8"/>
    <text class="n-text" x="26" y="49" style="font-size:9px;fill:#f2f4ff">id · PK</text>
    <text class="n-text" x="92" y="49" style="font-size:9px;fill:#f2f4ff">client_id · FK</text>
    <text class="n-text" x="180" y="49" style="font-size:9px;fill:#f2f4ff">amount · CHECK</text>
    <text class="n-text" x="272" y="49" style="font-size:9px;fill:#f2f4ff">status</text>
  </g>
  <g class="kb-seq kb-d2">
    <rect x="14" y="62" width="316" height="30" rx="6" fill="rgba(96,165,250,.08)" stroke="rgba(147,197,253,.28)" stroke-width="1"/>
    <text class="n-text" x="26" y="81" style="font-size:9.5px;fill:#cbd5e1">101</text>
    <text class="n-text" x="92" y="81" style="font-size:9.5px;fill:#cbd5e1">5501</text>
    <text class="n-text" x="180" y="81" style="font-size:9.5px;fill:#cbd5e1">120000</text>
    <text class="n-text" x="272" y="81" style="font-size:9.5px;fill:#cbd5e1">OPEN</text>
  </g>
  <g class="kb-seq kb-d3">
    <rect x="14" y="96" width="316" height="30" rx="6" fill="rgba(96,165,250,.08)" stroke="rgba(147,197,253,.28)" stroke-width="1"/>
    <text class="n-text" x="26" y="115" style="font-size:9.5px;fill:#cbd5e1">102</text>
    <text class="n-text" x="92" y="115" style="font-size:9.5px;fill:#cbd5e1">5501</text>
    <text class="n-text" x="180" y="115" style="font-size:9.5px;fill:#cbd5e1">80000</text>
    <text class="n-text" x="272" y="115" style="font-size:9.5px;fill:#cbd5e1">CLOSED</text>
  </g>
  <text class="n-label" x="14" y="148" style="font-size:8.5px">СТРОКА — ЗАПИСЬ · СТОЛБЕЦ — СВОЙСТВО С ТИПОМ</text>
  <g class="kb-seq kb-d4">
    <rect class="n-box-amber" x="352" y="32" width="58" height="40" rx="9"/>
    <text class="n-title" x="381" y="50" text-anchor="middle" style="font-size:10px">DDL</text>
    <text class="n-text" x="381" y="63" text-anchor="middle" style="font-size:7.5px">схема</text>
  </g>
  <g class="kb-seq kb-d5">
    <rect class="n-box-teal" x="418" y="32" width="58" height="40" rx="9"/>
    <text class="n-title" x="447" y="50" text-anchor="middle" style="font-size:10px">DML</text>
    <text class="n-text" x="447" y="63" text-anchor="middle" style="font-size:7.5px">данные</text>
  </g>
  <g class="kb-seq kb-d6">
    <rect class="n-box" x="484" y="32" width="58" height="40" rx="9"/>
    <text class="n-title" x="513" y="50" text-anchor="middle" style="font-size:10px">DQL</text>
    <text class="n-text" x="513" y="63" text-anchor="middle" style="font-size:7.5px">SELECT</text>
  </g>
  <g class="kb-seq kb-d1">
    <rect class="n-box-rose" x="550" y="32" width="58" height="40" rx="9"/>
    <text class="n-title" x="579" y="50" text-anchor="middle" style="font-size:10px">TCL</text>
    <text class="n-text" x="579" y="63" text-anchor="middle" style="font-size:7.5px">транзакции</text>
  </g>
  <g class="kb-seq kb-d2">
    <rect class="n-box-blue" x="616" y="32" width="130" height="40" rx="9"/>
    <text class="n-title" x="681" y="50" text-anchor="middle" style="font-size:10px">VIEW</text>
    <text class="n-text" x="681" y="63" text-anchor="middle" style="font-size:7.5px">сохранённый SELECT</text>
  </g>
  <line class="n-line" x1="330" y1="82" x2="350" y2="82" marker-end="url(#dbRelArr)"/>
  <text class="n-label" x="14" y="176">ЛОГИЧЕСКИЙ ПОРЯДОК SELECT</text>
  <g class="kb-seq kb-d3">
    <text class="n-text" x="14" y="194" style="font-size:9.5px;fill:#93c5fd">FROM / JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT</text>
  </g>
</svg>
<div class="dg-caption">Строка описывает один факт, столбец — его свойство. SQL-команды делятся на группы, а SELECT выполняется не в том порядке, в каком пишется.</div>
</div>
<div class="insight-grid">
  <div class="insight"><b><span class="i-mark">🧱</span>Таблица = сущность</b>Одна таблица обычно описывает одну сущность: клиентов, займы, платежи. Связь «многие ко многим» выносится в отдельную таблицу связи.</div>
  <div class="insight"><b><span class="i-mark">🔑</span>Ключи и ограничения</b><strong>PK</strong> уникально отличает строку, <strong>FK</strong> ссылается на строку другой таблицы. <strong>NOT NULL, UNIQUE, CHECK</strong> и правила удаления защищают данные.</div>
  <div class="insight"><b><span class="i-mark">🗣️</span>SQL декларативный</b>Мы говорим, какой результат нужен, а СУБД строит план: индекс, последовательное чтение или соединение хешем.</div>
</div>
<ol class="steps">
  <li><strong>Определите сущность</strong>Что описывает одна строка таблицы? Для займов это один заём, для платежей — один платёж.</li>
  <li><strong>Задайте столбцы и типы</strong>У каждого свойства свой тип и правило допустимости: сумма положительная, статус из списка.</li>
  <li><strong>Свяжите ключами</strong>Первичный ключ (PK) отличает строку, внешний ключ (FK) ссылается на родительскую таблицу.</li>
  <li><strong>Пишите запросы по порядку выполнения</strong>Сначала <code>FROM / JOIN</code>, потом фильтр <code>WHERE</code>, группировка, проекция и сортировка.</li>
</ol>
<table>
  <thead><tr><th>Группа</th><th>Команды</th><th>Что делает</th></tr></thead>
  <tbody>
    <tr><td><strong>DDL</strong></td><td><code>CREATE</code>, <code>ALTER</code>, <code>DROP</code></td><td>Меняет схему: таблицы, индексы, представления, ограничения</td></tr>
    <tr><td><strong>DML</strong></td><td><code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code></td><td>Добавляет и меняет данные в транзакции</td></tr>
    <tr><td><strong>DQL</strong></td><td><code>SELECT</code></td><td>Читает данные: соединения, агрегаты, оконные функции</td></tr>
    <tr><td><strong>TCL</strong></td><td><code>COMMIT</code>, <code>ROLLBACK</code>, <code>SAVEPOINT</code></td><td>Управляет границами транзакции</td></tr>
  </tbody>
</table>
<p><strong>VIEW и триггер.</strong> Представление (VIEW) — сохранённый запрос под именем: он прячет сложные соединения, ограничивает набор столбцов и служит точкой совместимости при миграции. Обычное VIEW не хранит данные и вычисляется при каждом обращении; материализованное хранит результат и требует обновления. Триггер — код, который СУБД запускает на вставку, изменение или удаление: полезен для аудита, но злоупотреблять им не стоит, иначе логика прячется от приложения.</p>
<div class="co example"><span class="co-icon">🏦</span><span><strong>Пример.</strong> Таблица <code>loans(id, client_id, amount, status, issued_at)</code>: PK — <code>id</code>, FK — <code>client_id</code> на таблицу клиентов, <code>CHECK</code> требует <code>amount &gt; 0</code>. Представление <code>v_open_loans</code> отдаёт только открытые займы, а отчёт читает его вместо сложного соединения.</span></div>
<div class="co tip"><span class="co-icon">💡</span><span><strong>Почему псевдоним из SELECT не работает в WHERE?</strong> Потому что <code>WHERE</code> выполняется раньше, чем <code>SELECT</code> вычисляет столбцы и алиасы. А вот в <code>ORDER BY</code> псевдоним уже доступен.</span></div>
<div class="co warn"><span class="co-icon">⚠️</span><span>Без <code>ORDER BY</code> порядок строк не гарантирован. Если приложение рассчитывает на «естественный» порядок, после перестроения таблицы или смены плана строки внезапно поедут — всегда сортируйте явно.</span></div>`,
    [
      qa("Что такое реляционная модель и из чего состоит таблица?", "Реляционная модель хранит данные в таблицах (отношениях): столбцы задают атрибуты и типы, строки — конкретные записи. Схема и ограничения (PK, FK, NOT NULL, UNIQUE, CHECK) поддерживают целостность, поэтому база сама отклонит некорректные данные.<br><br>Обычно одна таблица описывает одну сущность: клиентов, займы, платежи. Связь многие-ко-многим реализуется отдельной таблицей связи с двумя внешними ключами. SQL — декларативный язык: запрос описывает нужный результат, а СУБД выбирает план выполнения.<br><br>Логический порядок SELECT важно помнить: FROM / JOIN → WHERE → GROUP BY → HAVING → SELECT → ORDER BY → LIMIT. Поэтому псевдоним из SELECT нельзя использовать в WHERE — он вычисляется позже."),
      qa("Зачем нужны VIEW и триггеры и какие с ними риски?", "VIEW — именованный сохранённый запрос. Он прячет сложность соединений, ограничивает набор доступных столбцов и даёт слой совместимости: приложение обращается к стабильному имени, даже если таблицы внутри изменились. Обычное VIEW не хранит данные и вычисляется при каждом обращении; материализованное VIEW хранит результат, поэтому читается быстрее, но требует обновления и может отставать.<br><br>Триггер — процедура, которую СУБД запускает на INSERT, UPDATE или DELETE. Он полезен для аудита, заполнения служебных полей и инвариантов, которые не выразить ограничением. Риск — скрытая логика: разработчик меняет запись и не знает, что сработал триггер; массовые операции могут неожиданно замедляться.<br><br>Поэтому триггеры оставляют для инфраструктурных и аудиторских задач, а бизнес-логику держат в явном коде приложения или сервиса."),
      qa("Какие группы команд есть в SQL?", "DDL (Data Definition Language) — работа со схемой: CREATE, ALTER, DROP для таблиц, индексов, представлений и ограничений. DML (Data Manipulation Language) — изменение данных: INSERT, UPDATE, DELETE. DQL (Data Query Language) — чтение: SELECT с соединениями, агрегатами и оконными функциями. TCL (Transaction Control Language) — границы транзакций: COMMIT, ROLLBACK, SAVEPOINT.<br><br>Отдельно выделяют DCL — управление правами доступа (GRANT, REVOKE). На практике аналитику чаще всего нужны DQL для чтения, DML для правки данных и понимание DDL, чтобы читать структуру таблиц.<br><br>Полезно разделять три уровня: логическая модель (сущности и связи), физическая схема (типы, индексы, партиционирование) и сам запрос. Ошибка в логической модели исправляется дороже всего."),
      qa("Почему порядок выполнения SELECT отличается от порядка написания?", "Запрос пишется в порядке FROM → SELECT → WHERE → GROUP BY → HAVING → ORDER BY → LIMIT, но СУБД выполняет его логически иначе: сначала FROM / JOIN собирает строки, затем WHERE их фильтрует, GROUP BY собирает группы, HAVING фильтрует группы, SELECT вычисляет столбцы и оконные функции, ORDER BY сортирует результат и только потом LIMIT обрезает выдачу.<br><br>Из этого следуют практические правила: в WHERE нельзя ссылаться на псевдоним из SELECT и на агрегаты — для них есть HAVING; оконная функция вычисляется после WHERE и GROUP BY, поэтому фильтровать по её результату можно только во внешнем запросе; ORDER BY применяется уже к почти готовому результату.<br><br>Понимание этого порядка помогает не гадать, почему запрос «не видит» алиас или почему фильтр по агрегату нужно писать в HAVING.")
    ]
  );

  const keysConstraints = get('db-2', {
    title: "Ключи, ограничения и нормализация",
    theory: `<p><strong>Ключи и ограничения</strong> — это правила, записанные прямо в базе. Первичный ключ отличает одну строку от другой, внешний ключ связывает таблицы, а ограничения запрещают мусор: пустые обязательные поля, дубли, отрицательные суммы. <strong>Нормализация</strong> помогает разложить данные по таблицам так, чтобы один факт хранился в одном месте.</p>
<div class="dg dark">
<svg viewBox="0 0 760 236" width="100%" role="img" aria-label="Связь двух таблиц clients и applications по внешнему ключу, ограничения UNIQUE и CHECK и идея нормализации">
  <defs>
    <marker id="dbKeysArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#60a5fa" stroke-width="2"/></marker>
  </defs>
  <text class="n-label" x="14" y="18">КЛЮЧИ, ОГРАНИЧЕНИЯ И СВЯЗИ МЕЖДУ ТАБЛИЦАМИ</text>
  <g class="kb-seq kb-d1">
    <rect class="n-box-blue" x="18" y="36" width="220" height="92" rx="12"/>
    <text class="n-title" x="32" y="58" style="font-size:11px">clients</text>
    <text class="n-text" x="32" y="78" style="font-size:9.5px;fill:#f2f4ff">id · PK</text>
    <text class="n-text" x="32" y="96" style="font-size:9.5px;fill:#f2f4ff">email · UNIQUE</text>
    <text class="n-text" x="32" y="114" style="font-size:9.5px;fill:#f2f4ff">address</text>
  </g>
  <line class="n-line" x1="238" y1="92" x2="306" y2="92" marker-end="url(#dbKeysArr)"/>
  <text class="n-label" x="272" y="82" text-anchor="middle" style="font-size:8.5px">1 : N</text>
  <text class="n-label" x="272" y="108" text-anchor="middle" style="font-size:8px">FK → PK</text>
  <g class="kb-seq kb-d2">
    <rect class="n-box-teal" x="310" y="20" width="262" height="124" rx="12"/>
    <text class="n-title" x="324" y="42" style="font-size:11px">applications</text>
    <text class="n-text" x="324" y="62" style="font-size:9.5px;fill:#f2f4ff">id · PK</text>
    <text class="n-text" x="324" y="80" style="font-size:9.5px;fill:#f2f4ff">client_id · FK, NOT NULL</text>
    <text class="n-text" x="324" y="98" style="font-size:9.5px;fill:#f2f4ff">amount · CHECK (amount &gt; 0)</text>
    <text class="n-text" x="324" y="116" style="font-size:9.5px;fill:#f2f4ff">status · NOT NULL</text>
    <text class="n-text" x="324" y="134" style="font-size:9.5px;fill:#f2f4ff">delivery_address · снимок</text>
  </g>
  <g class="kb-seq kb-d3">
    <rect class="n-box-amber" x="600" y="36" width="144" height="48" rx="10"/>
    <text class="n-title" x="672" y="56" text-anchor="middle" style="font-size:10px">PK + FK</text>
    <text class="n-text" x="672" y="71" text-anchor="middle" style="font-size:8px">идентичность и связь</text>
  </g>
  <g class="kb-seq kb-d4">
    <rect class="n-box-rose" x="600" y="96" width="144" height="48" rx="10"/>
    <text class="n-title" x="672" y="116" text-anchor="middle" style="font-size:10px">UNIQUE · CHECK</text>
    <text class="n-text" x="672" y="131" text-anchor="middle" style="font-size:8px">данные без дублей и минуса</text>
  </g>
  <g class="kb-seq kb-d5">
    <rect x="14" y="168" width="732" height="54" rx="12" fill="rgba(139,92,246,.09)" stroke="rgba(167,139,250,.35)" stroke-width="1"/>
    <text class="n-label" x="28" y="190" style="font-size:8.5px">НОРМАЛИЗАЦИЯ</text>
    <text class="n-text" x="28" y="210" style="font-size:9.5px;fill:#e2e8f0">адрес клиента — у клиента · адрес доставки на момент заказа — отдельный снимок в заказе</text>
  </g>
</svg>
<div class="dg-caption">PK отличает строку, FK связывает с родителем. UNIQUE и CHECK сразу отсекают дубли и недопустимые значения. Исторический снимок в заказе — не дублирование, а отдельный факт.</div>
</div>
<div class="insight-grid">
  <div class="insight"><b><span class="i-mark">🔑</span>Первичный ключ (PK)</b>Уникально идентифицирует строку и не бывает пустым. Может быть одним полем или составным.</div>
  <div class="insight"><b><span class="i-mark">🔗</span>Внешний ключ (FK)</b>Ссылается на PK другой таблицы. Без <code>NOT NULL</code> связь необязательна, с ним — обязательна.</div>
  <div class="insight"><b><span class="i-mark">🚧</span>CHECK и UNIQUE</b><code>CHECK</code> проверяет правило строки (сумма больше нуля), <code>UNIQUE</code> запрещает дубли, например два клиента с одним email.</div>
</div>
<ol class="steps">
  <li><strong>Выберите PK</strong>Стабильный идентификатор, который не меняется: <code>id</code> или бизнес-номер с <code>UNIQUE</code>.</li>
  <li><strong>Добавьте FK</strong>Связь хранится в дочерней таблице: <code>applications.client_id → clients.id</code>.</li>
  <li><strong>Опишите обязательность</strong>Нужно ли поле всегда? Добавьте <code>NOT NULL</code>. Должно ли быть уникальным? <code>UNIQUE</code>. Какие значения допустимы? <code>CHECK</code>.</li>
  <li><strong>Выберите правило удаления</strong>При удалении родителя: запретить (<code>RESTRICT</code>), удалить связанных (<code>CASCADE</code>) или обнулить ссылку (<code>SET NULL</code>).</li>
  <li><strong>Разделите независимые факты</strong>Если атрибуты меняются отдельно друг от друга, вынесите их в отдельную таблицу — это и есть нормализация.</li>
</ol>
<table>
  <thead><tr><th>Ограничение</th><th>Что запрещает</th><th>Пример</th></tr></thead>
  <tbody>
    <tr><td><code>NOT NULL</code></td><td>Пустое обязательное значение</td><td><code>applications.status NOT NULL</code></td></tr>
    <tr><td><code>UNIQUE</code></td><td>Дубли значений</td><td>Email клиента, номер договора</td></tr>
    <tr><td><code>CHECK</code></td><td>Недопустимое значение строки</td><td><code>amount &gt; 0</code>, допустимые статусы</td></tr>
    <tr><td><code>FOREIGN KEY</code></td><td>Ссылку на несуществующую строку</td><td>Заявка без клиента</td></tr>
  </tbody>
</table>
<p><strong>Нормализация в двух словах.</strong> Один факт — в одном месте. Это убирает аномалии: когда при смене адреса клиента приходится править сто строк, а при удалении последней заявки случайно исчезает клиент. <strong>Денормализация</strong> — осознанное дублирование ради скорости (например, готовый счётчик в карточке); её выбирают, когда выигрыш измерим, и тогда определяют, как синхронизировать копии.</p>
<div class="co example"><span class="co-icon">🏦</span><span><strong>Пример.</strong> У заявки есть <code>id</code> и <code>client_id</code>. Внешний ключ не даст сослаться на несуществующего клиента, а <code>NOT NULL</code> на <code>client_id</code> сделает связь обязательной. Адрес клиента хранится у клиента, а адрес доставки на момент заказа — отдельный снимок в заказе: он мог измениться, и старый факт нам ещё нужен.</span></div>
<div class="co tip"><span class="co-icon">💡</span><span><strong>Проверка:</strong> попросите разработчика вставить заведомо плохие данные — отрицательную сумму, заявку без клиента, дубль email. Если все три попытки отбила сама база, ограничения описаны не только на словах.</span></div>
<div class="co warn"><span class="co-icon">⚠️</span><span>Исторический факт — не всегда дублирование. Статус заказа на момент доставки или адрес в чеке — это снимок, он не должен «подтягиваться» из текущих данных. И наоборот, копировать ФИО клиента в пять таблиц без причины — путь к рассинхрону.</span></div>`,
    questions: [
      qa("Чем первичный ключ отличается от внешнего?", "Первичный ключ (PK) уникально идентифицирует строку внутри своей таблицы и не допускает NULL. Он может быть одним столбцом (id) или составным, как в таблице связи (loan_id, collector_id).<br><br>Внешний ключ (FK) — столбец дочерней таблицы, который ссылается на PK или уникальный ключ родительской таблицы и обеспечивает ссылочную целостность: нельзя сослаться на несуществующего клиента. Внешний ключ может быть обязательным (NOT NULL) или необязательным (NULL), а также может быть частью составного PK.<br><br>При удалении или изменении родительской строки политика выбирается явно: RESTRICT (запретить), CASCADE (удалить/обновить связанные), SET NULL (обнулить ссылку) или SET DEFAULT."),
      qa("Что защищает CHECK и когда его недостаточно?", "CHECK проверяет условие на значения строки, например сумму больше нуля или допустимый статус из списка. Если условие ложное, база отклонит вставку или обновление. Это дешёвая и надёжная защита от мусора на уровне данных.<br><br>Ограничение NOT NULL нужно отдельно: CHECK пропускает NULL, если условие не запрещает его явно. UNIQUE запрещает дубли значений, а комбинация NOT NULL и UNIQUE делает поле обязательным и уникальным.<br><br>CHECK не подходит для проверок, которые зависят от других таблиц или времени: например, «у клиента не больше трёх открытых заявок». Такие инварианты проверяют в транзакции приложения или триггером, а на уровне БД добавляют ограничения, которые реально выразить в строке."),
      qa("Зачем нужна нормализация и что такое денормализация?", "Нормализация уменьшает аномалии вставки, изменения и удаления: каждый факт хранится в одном месте, поэтому не бывает ситуации, когда адрес клиента поменяли в одной строке из ста. Заодно база компактнее и проще для связей через внешние ключи.<br><br>Денормализация — осознанное дублирование ради измеримой выгоды: сохранённый счётчик, копия статуса для быстрого отчёта, материализованное представление. Её выбирают, когда выигрыш по производительности или простоте чтения очевиден, и тогда обязательно определяют, как копии синхронизируются.<br><br>Важно не путать денормализацию с историческим фактом: адрес доставки на момент заказа или цена на момент покупки — самостоятельные данные, и их сохранение не ошибка."),
      qa("Как выбрать правило удаления для внешнего ключа?", "Это зависит от смысла связи. Если дочерние записи — самостоятельные документы (платежи, заявки), удаление клиента обычно запрещают (RESTRICT) или удаляют клиента мягко, через флаг архивности. Каскадное удаление (CASCADE) подходит для зависимых данных, которые без родителя не имеют смысла: строки заказа без самого заказа.<br><br>SET NULL применяют, когда связь необязательна и после удаления родителя запись остаётся полезной, например заявка без назначенного менеджера. SET DEFAULT используют редко — только если есть осмысленный родитель по умолчанию.<br><br>Главное — не оставлять политику по умолчанию неосознанной: «посмотрим, что получится» почти всегда заканчивается либо ошибками удаления, либо случайно удалёнными связанными данными.")
    ]
  });

  const acid = get('db-1', {
    title: "ACID, изоляция и конкурентные изменения",
    theory: `<p><strong>Транзакция</strong> — это несколько изменений, которые база применяет как одно целое: либо все, либо ни одного. Без транзакций перевод денег мог бы списать сумму с одного счёта и не зачислить на другой. <strong>ACID</strong> описывает четыре гарантии транзакции, а <strong>уровни изоляции</strong> — то, как параллельные транзакции видят изменения друг друга.</p>
<div class="dg dark">
<svg viewBox="0 0 760 230" width="100%" role="img" aria-label="Гарантии ACID и пример потерянного обновления при параллельной работе двух операторов">
  <defs>
    <marker id="dbAcidArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#60a5fa" stroke-width="2"/></marker>
  </defs>
  <text class="n-label" x="14" y="18">ACID: ЧЕТЫРЕ ГАРАНТИИ ТРАНЗАКЦИИ</text>
  <g class="kb-seq kb-d1">
    <rect class="n-box-blue" x="14" y="30" width="172" height="52" rx="10"/>
    <text class="n-title" x="100" y="50" text-anchor="middle" style="font-size:10.5px">A · Атомарность</text>
    <text class="n-text" x="100" y="66" text-anchor="middle" style="font-size:8px">всё или ничего</text>
  </g>
  <g class="kb-seq kb-d2">
    <rect class="n-box-teal" x="198" y="30" width="172" height="52" rx="10"/>
    <text class="n-title" x="284" y="50" text-anchor="middle" style="font-size:10.5px">C · Согласованность</text>
    <text class="n-text" x="284" y="66" text-anchor="middle" style="font-size:8px">инварианты сохранены</text>
  </g>
  <g class="kb-seq kb-d3">
    <rect class="n-box-amber" x="382" y="30" width="172" height="52" rx="10"/>
    <text class="n-title" x="468" y="50" text-anchor="middle" style="font-size:10.5px">I · Изоляция</text>
    <text class="n-text" x="468" y="66" text-anchor="middle" style="font-size:8px">параллель не мешает</text>
  </g>
  <g class="kb-seq kb-d4">
    <rect class="n-box-rose" x="566" y="30" width="178" height="52" rx="10"/>
    <text class="n-title" x="655" y="50" text-anchor="middle" style="font-size:10.5px">D · Долговечность</text>
    <text class="n-text" x="655" y="66" text-anchor="middle" style="font-size:8px">commit переживёт сбой</text>
  </g>
  <text class="n-label" x="14" y="112">ПОТЕРЯННОЕ ОБНОВЛЕНИЕ: ДВА ОПЕРАТОРА ЧИТАЮТ ОДНУ ВЕРСИЮ</text>
  <g class="kb-seq kb-d2">
    <text class="n-text" x="14" y="140" style="font-size:9.5px;fill:#93c5fd">Оператор А</text>
    <rect x="92" y="124" width="150" height="26" rx="8" fill="rgba(96,165,250,.14)" stroke="rgba(147,197,253,.4)" stroke-width="1"/>
    <text class="n-text" x="167" y="141" text-anchor="middle" style="font-size:9px;fill:#f2f4ff">прочитал версию 5</text>
    <line class="n-line" x1="242" y1="137" x2="310" y2="137" marker-end="url(#dbAcidArr)"/>
    <rect x="314" y="124" width="170" height="26" rx="8" fill="rgba(94,234,212,.14)" stroke="rgba(94,234,212,.45)" stroke-width="1"/>
    <text class="n-text" x="399" y="141" text-anchor="middle" style="font-size:9px;fill:#5eead4">сохранил версию 6 ✓</text>
  </g>
  <g class="kb-seq kb-d4">
    <text class="n-text" x="14" y="182" style="font-size:9.5px;fill:#fda4af">Оператор Б</text>
    <rect x="92" y="166" width="150" height="26" rx="8" fill="rgba(253,164,175,.12)" stroke="rgba(253,164,175,.4)" stroke-width="1"/>
    <text class="n-text" x="167" y="183" text-anchor="middle" style="font-size:9px;fill:#f2f4ff">прочитал версию 5</text>
    <line class="n-line" x1="242" y1="179" x2="310" y2="179" marker-end="url(#dbAcidArr)"/>
    <rect x="314" y="166" width="170" height="26" rx="8" fill="rgba(253,164,175,.12)" stroke="rgba(253,164,175,.45)" stroke-width="1"/>
    <text class="n-text" x="399" y="183" text-anchor="middle" style="font-size:9px;fill:#fda4af">конфликт версий ✗</text>
  </g>
  <text class="n-label" x="506" y="146" style="font-size:8.5px">ЗАЩИТА: ВЕРСИЯ ИЛИ БЛОКИРОВКА</text>
  <text class="n-label" x="506" y="162" style="font-size:8.5px">ВТОРОЙ ПОЛУЧАЕТ ОШИБКУ, А НЕ</text>
  <text class="n-label" x="506" y="178" style="font-size:8.5px">ТИХУЮ ПЕРЕЗАПИСЬ ЧУЖИХ ДАННЫХ</text>
</svg>
<div class="dg-caption">Транзакция применяет изменения целиком. При параллельной работе два оператора могут прочитать одну версию — защита должна не дать второму молча перезаписать первого.</div>
</div>
<div class="insight-grid">
  <div class="insight"><b><span class="i-mark">🧩</span>Атомарность</b>Изменения применяются вместе: ошибка в середине — и всё откатывается через <code>ROLLBACK</code>.</div>
  <div class="insight"><b><span class="i-mark">⚖️</span>Согласованность</b>После коммита выполняются заданные ограничения и инварианты: сумма на счетах, статусы, ссылки.</div>
  <div class="insight"><b><span class="i-mark">👥</span>Изоляция</b>Параллельные транзакции не должны видеть промежуточные данные друг друга и мешать друг другу.</div>
  <div class="insight"><b><span class="i-mark">💾</span>Долговечность</b>После подтверждённого <code>COMMIT</code> данные сохранятся даже при сбое в рамках заявленных гарантий СУБД.</div>
</div>
<ol class="steps">
  <li><strong>Очертите границу транзакции</strong>Что должно измениться вместе? Списание и зачисление — да; отправка SMS — нет, её лучше вынести после коммита.</li>
  <li><strong>Короткая транзакция</strong>Не держите транзакцию открытой, пока ждёте ответ пользователя или внешнего сервиса: это блокирует ресурсы и провоцирует конфликты.</li>
  <li><strong>Выберите защиту от конфликтов</strong>Под операцию подходит своя стратегия: оптимистическая блокировка по версии, пессимистическая блокировка строки или атомарное обновление.</li>
  <li><strong>Обработайте конфликт</strong>Ошибку сериализации или конфликт версий нужно поймать и либо повторить транзакцию целиком, либо показать пользователю понятное сообщение.</li>
</ol>
<table>
  <thead><tr><th>Аномалия</th><th>Что происходит</th><th>Пример</th></tr></thead>
  <tbody>
    <tr><td style="white-space:nowrap"><strong>Грязное чтение</strong></td><td>Читаем данные незавершённой транзакции, которая потом откатилась</td><td>Видим «чужой» платёж, которого в итоге не было</td></tr>
    <tr><td style="white-space:nowrap"><strong>Неповторяемое чтение</strong></td><td>Два чтения одной строки в транзакции дают разные значения</td><td>Первый запрос вернул сумму 1000, второй — 800</td></tr>
    <tr><td style="white-space:nowrap"><strong>Фантом</strong></td><td>Повторный запрос возвращает новые строки, которых не было</td><td>Список заявок вырос между двумя чтениями</td></tr>
    <tr><td style="white-space:nowrap"><strong>Потерянное обновление</strong></td><td>Две транзакции читают одно значение и перезаписывают изменения друг друга</td><td>Два оператора меняют статус одной заявки</td></tr>
  </tbody>
</table>
<p><strong>Уровни изоляции.</strong> Чем строже уровень, тем больше аномалий блокируется, но тем выше риск взаимных блокировок и ошибок сериализации. Конкретные уровни и их поведение зависят от СУБД: <code>READ COMMITTED</code>, <code>REPEATABLE READ</code>, <code>SERIALIZABLE</code> в PostgreSQL и MySQL работают по-разному. Поэтому настройку проверяют для конкретной базы, а не берут «по учебнику».</p>
<div class="co example"><span class="co-icon">🏦</span><span><strong>Пример: перевод денег.</strong> В одной транзакции списываем сумму с одного счёта и зачисляем на другой. Если на втором шаге ошибка — <code>ROLLBACK</code> отменяет списание. Если два процесса одновременно меняют статус заявки, второй получает конфликт по версии и повторяет операцию уже с новыми данными.</span></div>
<div class="co tip"><span class="co-icon">💡</span><span><strong>Оптимистическая vs пессимистическая блокировка.</strong> Оптимистическая: читаем запись с версией, при сохранении проверяем <code>WHERE id = ? AND version = ?</code> — подходит, когда конфликты редки. Пессимистическая: <code>SELECT ... FOR UPDATE</code> сразу блокирует строку — подходит, когда конфликты частые и повторять дорого.</span></div>
<div class="co warn"><span class="co-icon">⚠️</span><span>Не путайте «ACID в целом» с гарантиями конкретного продукта. У распределённых и NoSQL-хранилищ гарантии зависят от продукта, операции и уровня согласованности. Для денег проверяйте, что именно и на каком уровне изоляции делает ваша СУБД.</span></div>`,
    questions: [
      qa("Что означает ACID?", "Атомарность (Atomicity) — изменения транзакции применяются вместе: либо все, либо ни одного, при ошибке срабатывает откат. Согласованность (Consistency) — после коммита сохраняются заданные инварианты и ограничения. Изоляция (Isolation) — параллельные транзакции не видят промежуточные данные друг друга и не ломают работу соседей. Долговечность (Durability) — подтверждённые данные сохраняются при предусмотренных сбоях.<br><br>Это свойства транзакции в целом, а не бесплатная гарантия любого продукта: конкретная реализация зависит от СУБД, настроек, уровня изоляции и режима репликации. Поэтому для финансовых операций важно проверять, что именно гарантирует ваша база."),
      qa("Что такое неповторяемое чтение и фантомы?", "Неповторяемое чтение — ситуация, когда два чтения одной и той же строки в одной транзакции видят разные подтверждённые значения, потому что между чтениями другая транзакция изменила строку. Фантом — когда повторный запрос с тем же условием возвращает новые строки, появившиеся между чтениями (или исчезнувшие).<br><br>Ещё есть грязное чтение — когда транзакция видит данные другой транзакции, которая ещё не завершилась и может откатиться. Уровни изоляции как раз определяют, какие из этих аномалий допускаются: READ COMMITTED, REPEATABLE READ, SERIALIZABLE и другие варианты в конкретных СУБД.<br><br>На практике важно не заучивать таблицу соответствия, а понимать: чем строже уровень, тем меньше аномалий, но больше блокировок и ошибок сериализации, которые нужно уметь обрабатывать."),
      qa("Как избежать потерянного обновления?", "Потерянное обновление — когда два процесса читают одно значение и оба пытаются его перезаписать, и изменение одного пропадает. Способы защиты: оптимистическая блокировка по версии (при сохранении проверяем, что версия не изменилась, иначе — конфликт), пессимистическая блокировка строки (SELECT ... FOR UPDATE), атомарное обновление на стороне БД (например, UPDATE ... SET count = count + 1 WHERE ...) или подходящий уровень изоляции с обработкой ошибок сериализации.<br><br>Выбор зависит от операции: при редких конфликтах удобнее версия, при частых — блокировка. Важно не забыть обработать конфликт: повторить транзакцию целиком или показать пользователю понятное сообщение о том, что данные изменились.<br><br>Проверка: два оператора открывают одну карточку, оба сохраняют. Второй не должен молча затереть изменения первого."),
      qa("Почему транзакцию лучше делать короткой и не ждать в ней ответа внешней системы?", "Пока транзакция открыта, база держит блокировки и ресурсы соединения. Если внутри ждать ответа пользователя или медленного внешнего сервиса, другие операции встают в очередь, растёт время отклика и риск взаимных блокировок. Поэтому ожидание выносят за пределы транзакции.<br><br>Правильная схема: начать транзакцию, быстро изменить данные, закоммитить, а затем выполнить необязательные шаги — отправить уведомление, опубликовать событие, вызвать внешний API. Для надёжной публикации событий используют таблицу исходящих сообщений (Outbox): запись о событии сохраняется в той же транзакции, что и данные, а отправка идёт после коммита.<br><br>Ещё одна причина: ошибка сериализации требует повторить транзакцию целиком, и чем короче была транзакция, тем дешевле повтор.")
    ]
  });

  const sqlBasics = get('sql-basics', {
    title: "SELECT, WHERE, GROUP BY и HAVING",
    theory: `<p><strong>SELECT</strong> читает данные из таблицы. <strong>WHERE</strong> оставляет нужные строки, <strong>GROUP BY</strong> собирает их в группы, а <strong>HAVING</strong> фильтрует уже готовые группы. Новый <code>SELECT</code> всегда начинается с вопроса «какие строки мне нужны?» — а не с «какие столбцы вывести».</p>
<div class="dg dark">
<svg viewBox="0 0 760 216" width="100%" role="img" aria-label="Логический порядок выполнения SELECT: FROM, WHERE, GROUP BY и HAVING, SELECT, ORDER BY">
  <defs>
    <marker id="dbSqlArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#60a5fa" stroke-width="2"/></marker>
  </defs>
  <text class="n-label" x="14" y="18">ЛОГИЧЕСКИЙ ПОРЯДОК ВЫПОЛНЕНИЯ SELECT</text>
  <g class="kb-seq kb-d1">
    <rect class="n-box-blue" x="12" y="38" width="130" height="58" rx="11"/>
    <text class="n-title" x="77" y="60" text-anchor="middle" style="font-size:10.5px">FROM</text>
    <text class="n-text" x="77" y="76" text-anchor="middle" style="font-size:8.5px">берём таблицу</text>
    <text class="n-text" x="77" y="88" text-anchor="middle" style="font-size:8.5px">(и JOIN)</text>
  </g>
  <line class="n-line" x1="142" y1="67" x2="158" y2="67" marker-end="url(#dbSqlArr)"/>
  <g class="kb-seq kb-d2">
    <rect class="n-box-teal" x="162" y="38" width="130" height="58" rx="11"/>
    <text class="n-title" x="227" y="60" text-anchor="middle" style="font-size:10.5px">WHERE</text>
    <text class="n-text" x="227" y="76" text-anchor="middle" style="font-size:8.5px">фильтр строк</text>
    <text class="n-text" x="227" y="88" text-anchor="middle" style="font-size:8.5px">status = 'OPEN'</text>
  </g>
  <line class="n-line" x1="292" y1="67" x2="308" y2="67" marker-end="url(#dbSqlArr)"/>
  <g class="kb-seq kb-d3">
    <rect class="n-box-amber" x="312" y="38" width="176" height="58" rx="11"/>
    <text class="n-title" x="400" y="60" text-anchor="middle" style="font-size:10.5px">GROUP BY + HAVING</text>
    <text class="n-text" x="400" y="76" text-anchor="middle" style="font-size:8.5px">группы по client_id</text>
    <text class="n-text" x="400" y="88" text-anchor="middle" style="font-size:8.5px">и фильтр групп COUNT(*) &gt; 1</text>
  </g>
  <line class="n-line" x1="488" y1="67" x2="504" y2="67" marker-end="url(#dbSqlArr)"/>
  <g class="kb-seq kb-d4">
    <rect class="n-box" x="508" y="38" width="122" height="58" rx="11"/>
    <text class="n-title" x="569" y="60" text-anchor="middle" style="font-size:10.5px">SELECT</text>
    <text class="n-text" x="569" y="76" text-anchor="middle" style="font-size:8.5px">столбцы и</text>
    <text class="n-text" x="569" y="88" text-anchor="middle" style="font-size:8.5px">агрегаты</text>
  </g>
  <line class="n-line" x1="630" y1="67" x2="646" y2="67" marker-end="url(#dbSqlArr)"/>
  <g class="kb-seq kb-d5">
    <rect class="n-box-rose" x="650" y="38" width="98" height="58" rx="11"/>
    <text class="n-title" x="699" y="60" text-anchor="middle" style="font-size:10.5px">ORDER BY</text>
    <text class="n-text" x="699" y="76" text-anchor="middle" style="font-size:8.5px">сортировка</text>
    <text class="n-text" x="699" y="88" text-anchor="middle" style="font-size:8.5px">и LIMIT</text>
  </g>
  <text class="n-label" x="14" y="128">ПРИМЕР: СКОЛЬКО ОТКРЫТЫХ ЗАЯВОК У КАЖДОГО КЛИЕНТА</text>
  <g class="kb-seq kb-d1">
    <rect class="n-box-blue" x="14" y="142" width="222" height="38" rx="10"/>
    <text class="n-text" x="125" y="165" text-anchor="middle" style="font-size:9.5px;fill:#f2f4ff">5 строк · status = OPEN</text>
  </g>
  <line class="n-line" x1="236" y1="161" x2="266" y2="161" marker-end="url(#dbSqlArr)"/>
  <g class="kb-seq kb-d2">
    <rect class="n-box-teal" x="270" y="142" width="212" height="38" rx="10"/>
    <text class="n-text" x="376" y="165" text-anchor="middle" style="font-size:9.5px;fill:#f2f4ff">группы по client_id</text>
  </g>
  <line class="n-line" x1="482" y1="161" x2="512" y2="161" marker-end="url(#dbSqlArr)"/>
  <g class="kb-seq kb-d3">
    <rect class="n-box-amber" x="516" y="142" width="230" height="38" rx="10"/>
    <text class="n-text" x="631" y="165" text-anchor="middle" style="font-size:9.5px;fill:#f2f4ff">HAVING &gt; 1 → один клиент, total = 2</text>
  </g>
  <text class="n-label" x="14" y="205" style="font-size:8.5px">WHERE — ДО ГРУППИРОВКИ · HAVING — ПОСЛЕ ГРУППИРОВКИ · БЕЗ ORDER BY ПОРЯДОК НЕ ГАРАНТИРОВАН</text>
</svg>
<div class="dg-caption">Запрос пишется начиная с SELECT, но выполняется по шагам: сначала строки, потом фильтр, потом группы и их фильтр, и только затем вывод и сортировка.</div>
</div>
<ol class="steps">
  <li><strong>Опишите, какие строки нужны</strong><code>FROM applications WHERE status = 'OPEN'</code> — сначала отбираем строки до всякой группировки.</li>
  <li><strong>Решите, нужна ли группировка</strong>Если вопрос звучит как «сколько на клиента», «средняя сумма по месяцу» — нужен <code>GROUP BY</code> и агрегат.</li>
  <li><strong>Отфильтруйте группы через HAVING</strong>Условие на агрегат (<code>COUNT(*) &gt; 1</code>, <code>SUM(amount) &gt; 100000</code>) ставится в <code>HAVING</code>, а не в <code>WHERE</code>.</li>
  <li><strong>Выведите столбцы и отсортируйте</strong>В <code>SELECT</code> перечислите нужные поля и дайте им понятные имена через <code>AS</code>. В <code>ORDER BY</code> задайте порядок и добавьте уникальный столбец для стабильности.</li>
</ol>
<div class="co example"><span class="co-icon">🏦</span><span><strong>Пример.</strong> У клиента три заявки, из них две открыты. Запрос <code>SELECT client_id, COUNT(*) AS total FROM applications WHERE status = 'OPEN' GROUP BY client_id HAVING COUNT(*) &gt; 1 ORDER BY total DESC, client_id</code> вернёт одну строку с <code>total = 2</code>. Клиент с одной открытой заявкой будет отсеян по <code>HAVING</code>.</span></div>
<table>
  <thead><tr><th>Выражение</th><th>Что делает</th><th>Особенность</th></tr></thead>
  <tbody>
    <tr><td><code>WHERE</code></td><td>Оставляет строки до группировки</td><td>Нельзя использовать агрегаты и псевдонимы из SELECT</td></tr>
    <tr><td><code>GROUP BY</code></td><td>Собирает строки в группы</td><td>В <code>SELECT</code> — только столбцы группировки и агрегаты</td></tr>
    <tr><td><code>HAVING</code></td><td>Фильтрует группы после агрегации</td><td>Здесь можно <code>COUNT</code>, <code>SUM</code>, <code>AVG</code></td></tr>
    <tr><td><code>COUNT(*)</code> vs <code>COUNT(col)</code></td><td>Считает строки или непустые значения</td><td><code>COUNT(col)</code> пропускает <code>NULL</code></td></tr>
  </tbody>
</table>
<div class="co tip"><span class="co-icon">💡</span><span><strong>Проверка агрегата.</strong> Возьмите маленький набор с известным ответом: клиент A — две открытые заявки, клиент B — одна, клиент C — только закрытые. Запрос должен вернуть ровно строку A. Если результат другой — ищите ошибку в фильтре или соединении.</span></div>
<div class="co warn"><span class="co-icon">⚠️</span><span>Без <code>ORDER BY</code> порядок строк не гарантирован. А если сортировать только по <code>total DESC</code>, при одинаковых значениях строки могут «прыгать» между запусками — добавляйте второй ключ сортировки, например <code>client_id</code>.</span></div>`,
    questions: [
      qa("В чём разница WHERE и HAVING?", "WHERE отбирает строки до группировки: например, оставить только заявки со статусом OPEN. HAVING отбирает группы после GROUP BY и агрегатов: например, оставить только клиентов, у которых больше одной открытой заявки.<br><br>Поэтому условие на обычный столбец лучше писать в WHERE — это раньше уменьшает объём данных. Условие на агрегат (COUNT, SUM, AVG) идёт в HAVING, потому что до группировки агрегата ещё нет. В WHERE нельзя ссылаться и на псевдоним из SELECT — его значение тоже вычисляется позже.<br><br>В некоторых СУБД условие на столбец группировки можно написать и в HAVING, но это менее эффективно и хуже читается. Правило простое: строки фильтрует WHERE, группы — HAVING."),
      qa("Почему COUNT(*) и COUNT(column) могут отличаться?", "COUNT(*) считает строки целиком, а COUNT(column) считает только строки, где в указанном столбце есть непустое значение: NULL пропускается. Поэтому если в 10 строках у трёх столбец пуст, COUNT(*) вернёт 10, а COUNT(column) — 7.<br><br>То же относится к COUNT(DISTINCT column): он считает уникальные непустые значения. Эти различия часто ловят ошибки в отчётах: «сколько действий» и «сколько действий с указанным менеджером» — разные вопросы.<br><br>Проверяйте: что именно должно считаться — факт наличия строки или наличие заполненного значения. И не забывайте, что COUNT(*) по соединению с «многими» может посчитать дубли."),
      qa("Как проверить агрегирующий запрос на правильность?", "Возьмите маленький тестовый набор с заранее известным ответом: клиент с двумя открытыми заявками, клиент с одной, клиент только с закрытыми, клиент с пустыми значениями в поле, которое считаете. Прогоните запрос и сверьте результат вручную.<br><br>Отдельно проверьте: нет ли размножения строк из-за JOIN (соединение с таблицей, где на одну строку приходится несколько), правильно ли работает NULL в фильтрах и агрегатах, покрывает ли HAVING нужные группы, добавлена ли стабильная сортировка.<br><br>Полезно сравнить результат с простым запросом без группировки или посчитать контрольные суммы. Если цифры расходятся — сначала проверяйте соединения и фильтры, а не агрегаты."),
      qa("Что такое NULL в SQL и какие с ним ловушки?", "NULL — это отсутствие значения, а не ноль и не пустая строка. Любое сравнение с NULL даёт NULL (неопределённость), а не TRUE или FALSE, поэтому условие WHERE column = NULL не сработает — нужно IS NULL или IS NOT NULL.<br><br>Ловушки: NOT IN со списком, содержащим NULL, может вернуть пустой результат; агрегаты вроде COUNT(column), SUM, AVG пропускают NULL; при соединении строки без пары в LEFT JOIN получают NULL в правых столбцах. Поэтому при проверке «нет пары» смотрят на IS NULL у ключа правой таблицы.<br><br>На уровне схемы решайте, где NULL допустим: если поле обязательное по смыслу, ставьте NOT NULL и значение по умолчанию, чтобы не разгребать неопределённость в отчётах.")
    ]
  });

  const sqlJoins = get('sql-joins', {
    title: "INNER JOIN, LEFT JOIN и проверка отсутствия связей",
    theory: `<p><strong>JOIN</strong> соединяет строки двух таблиц по условию, например «заявка принадлежит этому клиенту». <strong>INNER JOIN</strong> оставляет только совпавшие пары, <strong>LEFT JOIN</strong> сохраняет все строки левой таблицы, даже если пары не нашлось. Отсутствие связи ищут через <code>LEFT JOIN ... WHERE ... IS NULL</code> или <code>NOT EXISTS</code>.</p>
<div class="dg dark">
<svg viewBox="0 0 760 216" width="100%" role="img" aria-label="Соединение таблиц clients и applications: INNER JOIN оставляет совпавшие пары, LEFT JOIN сохраняет всех клиентов">
  <defs>
    <marker id="dbJoinArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#60a5fa" stroke-width="2"/></marker>
  </defs>
  <text class="n-label" x="14" y="18">СОЕДИНЕНИЕ СТРОК ПО УСЛОВИЮ ON</text>
  <g class="kb-seq kb-d1">
    <rect class="n-box-blue" x="14" y="34" width="190" height="108" rx="12"/>
    <text class="n-title" x="28" y="54" style="font-size:10.5px">clients</text>
    <text class="n-text" x="28" y="74" style="font-size:9.5px;fill:#f2f4ff">1 · Анна</text>
    <text class="n-text" x="28" y="92" style="font-size:9.5px;fill:#f2f4ff">2 · Борис</text>
    <text class="n-text" x="28" y="110" style="font-size:9.5px;fill:#fcd34d">3 · Вера</text>
    <text class="n-text" x="28" y="130" style="font-size:8px;fill:#b8c2e0">левая таблица</text>
  </g>
  <line class="n-line" x1="204" y1="88" x2="254" y2="88" marker-end="url(#dbJoinArr)"/>
  <text class="n-label" x="229" y="78" text-anchor="middle" style="font-size:7.5px">ON</text>
  <text class="n-label" x="229" y="104" text-anchor="middle" style="font-size:7px">a.client_id</text>
  <text class="n-label" x="229" y="115" text-anchor="middle" style="font-size:7px">= c.id</text>
  <g class="kb-seq kb-d2">
    <rect class="n-box-teal" x="258" y="34" width="216" height="108" rx="12"/>
    <text class="n-title" x="272" y="54" style="font-size:10.5px">applications</text>
    <text class="n-text" x="272" y="74" style="font-size:9.5px;fill:#f2f4ff">10 · client_id = 1</text>
    <text class="n-text" x="272" y="92" style="font-size:9.5px;fill:#f2f4ff">11 · client_id = 1</text>
    <text class="n-text" x="272" y="110" style="font-size:9.5px;fill:#f2f4ff">12 · client_id = 2</text>
    <text class="n-text" x="272" y="130" style="font-size:8px;fill:#b8c2e0">правая таблица</text>
  </g>
  <line class="n-line" x1="474" y1="66" x2="510" y2="60" marker-end="url(#dbJoinArr)"/>
  <line class="n-line" x1="474" y1="110" x2="510" y2="118" marker-end="url(#dbJoinArr)"/>
  <g class="kb-seq kb-d3">
    <rect class="n-box-amber" x="514" y="32" width="232" height="52" rx="11"/>
    <text class="n-title" x="528" y="49" style="font-size:10px">INNER JOIN</text>
    <text class="n-text" x="528" y="63" style="font-size:8.5px">только совпавшие пары:</text>
    <text class="n-text" x="528" y="76" style="font-size:8.5px">Анна ×2, Борис ×1; Вера отсеяна</text>
  </g>
  <g class="kb-seq kb-d4">
    <rect class="n-box-teal" x="514" y="94" width="232" height="52" rx="11"/>
    <text class="n-title" x="528" y="111" style="font-size:10px">LEFT JOIN</text>
    <text class="n-text" x="528" y="125" style="font-size:8.5px">все клиенты: Вера остаётся,</text>
    <text class="n-text" x="528" y="138" style="font-size:8.5px">справа во всех полях NULL</text>
  </g>
  <g class="kb-seq kb-d5">
    <rect x="14" y="158" width="732" height="44" rx="10" fill="rgba(139,92,246,.09)" stroke="rgba(167,139,250,.35)" stroke-width="1"/>
    <text class="n-label" x="28" y="177" style="font-size:8.5px">КЛИЕНТЫ БЕЗ ЗАЯВОК</text>
    <text class="n-text" x="28" y="194" style="font-size:9.5px;fill:#e2e8f0">LEFT JOIN ... WHERE a.id IS NULL   ≡   NOT EXISTS (SELECT 1 FROM applications a WHERE a.client_id = c.id)</text>
  </g>
</svg>
<div class="dg-caption">Соединение строит пары строк по условию ON. INNER — только совпадения, LEFT — все строки слева плюс пары, у которых совпадения нет, справа будет NULL.</div>
</div>
<ol class="steps">
  <li><strong>Определите, что должно попасть в результат</strong>Только совпавшие записи — <code>INNER JOIN</code>. Все записи слева, даже без пары, — <code>LEFT JOIN</code>.</li>
  <li><strong>Напишите условие ON</strong>Обычно это связь по ключу: <code>ON a.client_id = c.id</code>. Условие связи живёт в <code>ON</code>, а не в <code>WHERE</code>.</li>
  <li><strong>Фильтруйте внимательно</strong>Для <code>LEFT JOIN</code> условие на правую таблицу (<code>a.status = 'OPEN'</code>) ставьте в <code>ON</code>, иначе строки без пары отсеются и <code>LEFT JOIN</code> станет похож на <code>INNER</code>.</li>
  <li><strong>Проверьте размножение строк</strong>Если одной строке слева соответствует несколько справа, строк станет больше. Перед <code>SUM</code> и <code>COUNT</code> убедитесь, что это ожидаемо.</li>
  <li><strong>Ищите отсутствие связи явно</strong>Клиенты без заявок — <code>LEFT JOIN ... WHERE a.id IS NULL</code> или <code>NOT EXISTS</code>.</li>
</ol>
<table>
  <thead><tr><th>Запрос</th><th>Что вернёт</th><th>Когда использовать</th></tr></thead>
  <tbody>
    <tr><td><code>INNER JOIN</code></td><td>Только пары, где условие ON истинно</td><td>Заявки вместе с данными их клиента</td></tr>
    <tr><td><code>LEFT JOIN</code></td><td>Все строки левой таблицы; без пары справа — NULL</td><td>Все клиенты и число их заявок, включая нули</td></tr>
    <tr><td><code>LEFT JOIN ... WHERE a.id IS NULL</code></td><td>Левые строки без пары</td><td>Клиенты, у которых нет заявок</td></tr>
    <tr><td><code>NOT EXISTS</code></td><td>То же, что анти-join, но читается как условие</td><td>Проверка отсутствия связи в подзапросе</td></tr>
  </tbody>
</table>
<div class="co example"><span class="co-icon">🏦</span><span><strong>Пример.</strong> Клиентов без заявок находим так: <code>SELECT c.id FROM clients c LEFT JOIN applications a ON a.client_id = c.id WHERE a.id IS NULL</code>. Здесь важно, что <code>a.id</code> не допускает NULL — иначе нельзя отличить отсутствие пары от строки с пустым ключом.</span></div>
<div class="co tip"><span class="co-icon">💡</span><span><strong>Клиенты без открытых заявок</strong> — это другая задача: условие <code>a.status = 'OPEN'</code> ставьте в <code>ON</code>, а не в <code>WHERE</code>. Тогда клиент с закрытой заявкой тоже попадёт в «без открытых».</span></div>
<div class="co warn"><span class="co-icon">⚠️</span><span>Условие равенства на правую таблицу в <code>WHERE</code> превращает <code>LEFT JOIN</code> в <code>INNER</code>: у строк без пары там NULL, и сравнение <code>a.status = 'OPEN'</code> не проходит. Проверяйте, куда именно попал фильтр.</span></div>`,
    questions: [
      qa("Почему JOIN может увеличить число строк и чем это опасно?", "Если одной строке левой таблицы соответствует несколько строк правой (например, у клиента три заявки), соединение строит три пары — и одна строка превращается в три. Это нормально для выборки деталей, но опасно для агрегатов: SUM по такой выборке посчитает суммы несколько раз.<br><br>Чтобы не ошибиться, перед агрегацией проверяйте кардинальность связи: «один ко многим» или «многие ко многим». Если нужно посчитать заявки на клиента, либо соединяйте с заранее сгруппированной подтаблицей, либо считайте DISTINCT, либо используйте отдельный подзапрос.<br><br>Практическая проверка: посчитайте строки до и после JOIN и сравните сумму по одному полю до и после. Расхождение сигналит о размножении строк."),
      qa("Почему фильтр по правой таблице в WHERE меняет результат LEFT JOIN?", "В LEFT JOIN у строк левой таблицы без пары все столбцы правой таблицы равны NULL. Если в WHERE написать условие на правую таблицу, например a.status = 'OPEN', то для таких строк оно даст NULL (не истину), и они будут отброшены. В результате останутся только совпавшие пары — то же, что дал бы INNER JOIN.<br><br>Чтобы сохранить всех левых и при этом отфильтровать правых, условие нужно перенести в ON: тогда сначала отбираются подходящие правые строки, а левые без пары всё равно остаются с NULL справа. Это классическая ошибка в запросах «все клиенты и их открытые заявки».<br><br>Проверка простая: посмотрите, есть ли в результате строки с NULL в правой таблице. Если нет — скорее всего, условие попало не туда."),
      qa("Как найти строки без связанных записей?", "Два равнозначных способа. Первый — анти-join: LEFT JOIN правой таблицы с условием ON по ключу и фильтр WHERE правый ключ IS NULL. Важно, чтобы столбец, по которому проверяете NULL, был первичным ключом правой таблицы или NOT NULL: тогда NULL однозначно означает отсутствие пары.<br><br>Второй — NOT EXISTS с коррелированным подзапросом: он читается как условие «не существует заявки с таким client_id» и обычно даёт хороший план. NOT IN тоже иногда работает, но опасен, если в списке есть NULL: он может вернуть пустой результат.<br><br>Выбор часто зависит от читаемости и плана запроса; на небольших данных разницы нет, а на больших стоит сравнить EXPLAIN."),
      qa("Чем JOIN отличается от подзапроса и когда что выбрать?", "JOIN соединяет таблицы по условию и возвращает столбцы обеих — удобно, когда нужны данные из нескольких таблиц сразу и агрегаты. Подзапрос в SELECT, WHERE или FROM решает локальную задачу: проверить существование (EXISTS), получить одно значение (скалярный подзапрос) или подготовить сгруппированную таблицу для соединения.<br><br>Для проверки «есть ли связанные записи» EXISTS или NOT EXISTS часто читается понятнее, чем JOIN с DISTINCT. Для получения деталей и сумм по связям естественнее JOIN. Лучший выбор определяют читаемость и план выполнения: современные оптимизаторы часто переписывают одно в другое.<br><br>Не стоит бояться JOIN, но стоит следить за кардинальностью и не соединять больше таблиц, чем нужно для ответа на вопрос.")
    ]
  });

  const sqlAdvanced = get('4-2', {
    title: "SQL — оконные функции, индексы и план запроса",
    theory: `<p><strong>Оконные функции</strong> добавляют расчёт рядом с каждой строкой, не склеивая строки в одну. Это отличает их от <code>GROUP BY</code>: группа сворачивает строки в одну, а окно оставляет их все и дописывает столбец — номер, накопительную сумму, предыдущее значение. <strong>Индекс</strong> ускоряет поиск, а <strong>план запроса</strong> показывает, что СУБД реально делает.</p>
<div class="dg dark">
<svg viewBox="0 0 760 224" width="100%" role="img" aria-label="Оконная функция: строки платежей сохраняются, накопительная сумма добавляется рядом; подсказка про устройство окна и индекс">
  <text class="n-label" x="14" y="18">ОКНО: СТРОКИ ОСТАЮТСЯ, РАСЧЁТ ДОБАВЛЯЕТСЯ РЯДОМ</text>
  <g class="kb-seq kb-d1">
    <rect class="n-box-blue" x="14" y="32" width="424" height="28" rx="8"/>
    <text class="n-text" x="30" y="50" style="font-size:9px;fill:#f2f4ff">платёж</text>
    <text class="n-text" x="124" y="50" style="font-size:9px;fill:#f2f4ff">сумма</text>
    <text class="n-text" x="218" y="50" style="font-size:9px;fill:#f2f4ff">SUM(amount) OVER — накопительно</text>
  </g>
  <g class="kb-seq kb-d2">
    <rect x="14" y="64" width="424" height="28" rx="6" fill="rgba(96,165,250,.08)" stroke="rgba(147,197,253,.28)" stroke-width="1"/>
    <text class="n-text" x="30" y="82" style="font-size:9.5px;fill:#cbd5e1">01.03</text>
    <text class="n-text" x="124" y="82" style="font-size:9.5px;fill:#cbd5e1">100</text>
    <text class="n-text" x="218" y="82" style="font-size:9.5px;fill:#5eead4">100</text>
  </g>
  <g class="kb-seq kb-d3">
    <rect x="14" y="96" width="424" height="28" rx="6" fill="rgba(96,165,250,.08)" stroke="rgba(147,197,253,.28)" stroke-width="1"/>
    <text class="n-text" x="30" y="114" style="font-size:9.5px;fill:#cbd5e1">05.03</text>
    <text class="n-text" x="124" y="114" style="font-size:9.5px;fill:#cbd5e1">150</text>
    <text class="n-text" x="218" y="114" style="font-size:9.5px;fill:#5eead4">250</text>
  </g>
  <g class="kb-seq kb-d4">
    <rect x="14" y="128" width="424" height="28" rx="6" fill="rgba(96,165,250,.08)" stroke="rgba(147,197,253,.28)" stroke-width="1"/>
    <text class="n-text" x="30" y="146" style="font-size:9.5px;fill:#cbd5e1">09.03</text>
    <text class="n-text" x="124" y="146" style="font-size:9.5px;fill:#cbd5e1">50</text>
    <text class="n-text" x="218" y="146" style="font-size:9.5px;fill:#5eead4">300</text>
  </g>
  <g class="kb-seq kb-d5">
    <rect class="n-box-teal" x="456" y="32" width="290" height="124" rx="12"/>
    <text class="n-title" x="472" y="52" style="font-size:10.5px">Из чего состоит окно</text>
    <text class="n-text" x="472" y="72" style="font-size:9px;fill:#f2f4ff">PARTITION BY client_id — своя группа</text>
    <text class="n-text" x="472" y="90" style="font-size:9px;fill:#f2f4ff">ORDER BY paid_at — порядок строк</text>
    <text class="n-text" x="472" y="108" style="font-size:9px;fill:#f2f4ff">рамка — какие строки участвуют</text>
    <text class="n-num" x="472" y="132" style="font-size:8px">GROUP BY СХЛОПЫВАЕТ СТРОКИ В ОДНУ</text>
    <text class="n-num" x="472" y="146" style="font-size:8px">ОКНО ОСТАВЛЯЕТ ВСЕ СТРОКИ</text>
  </g>
  <g class="kb-seq kb-d3">
    <rect x="14" y="170" width="732" height="42" rx="10" fill="rgba(252,211,77,.09)" stroke="rgba(252,211,77,.35)" stroke-width="1"/>
    <text class="n-label" x="28" y="188" style="font-size:8.5px">ИНДЕКС (a, b, c) — ПРАВИЛО ЛЕВОГО ПРЕФИКСА</text>
    <text class="n-text" x="28" y="204" style="font-size:9px;fill:#e2e8f0">ускоряет поиск и сортировку, но занимает место и замедляет запись · сначала EXPLAIN ANALYZE, потом индекс</text>
  </g>
</svg>
<div class="dg-caption">Оконная функция вычисляет значение по группе строк, но не сворачивает таблицу. Индекс ускоряет доступ по левому префиксу столбцов — его добавляют после чтения плана, а не наугад.</div>
</div>
<table>
  <thead><tr><th style="width:185px">Инструмент</th><th>Что делает</th><th>Когда выбирать</th></tr></thead>
  <tbody>
    <tr><td><strong>GROUP BY</strong></td><td>Сворачивает строки группы в одну итоговую строку</td><td>Нужен агрегат по группе, детали строк не важны</td></tr>
    <tr><td><strong>Оконная функция</strong></td><td>Добавляет расчёт рядом с каждой строкой</td><td>Нужны и детали, и агрегат или сравнение с соседями</td></tr>
    <tr><td><strong>ROW_NUMBER / RANK</strong></td><td>Номер строки; RANK пропускает места после равных, DENSE_RANK — нет</td><td>Топ-N, нумерация, выборка по приоритету</td></tr>
    <tr><td><strong>LAG / LEAD</strong></td><td>Предыдущее или следующее значение в окне</td><td>Сравнить соседние платежи, статусы или периоды</td></tr>
    <tr><td><strong>SUM() OVER</strong></td><td>Накопительная сумма по окну</td><td>Баланс или итог нарастающим итогом</td></tr>
    <tr><td><strong>EXPLAIN ANALYZE</strong></td><td>Показывает фактический план и время шагов</td><td>Перед добавлением индекса или переписыванием запроса</td></tr>
  </tbody>
</table>
<ol class="steps">
  <li><strong>Опишите результат словами</strong>«Для каждого платежа — накопленная сумма по клиенту». Если строк должно остаться столько же — это окно, а не <code>GROUP BY</code>.</li>
  <li><strong>Задайте окно</strong><code>PARTITION BY</code> — группа, <code>ORDER BY</code> — порядок, при необходимости рамку <code>ROWS BETWEEN ...</code>.</li>
  <li><strong>Проверьте равные значения</strong>При одинаковой дате порядок не определён — добавьте уникальный столбец, иначе результат не воспроизводим.</li>
  <li><strong>Читайте план</strong><code>EXPLAIN ANALYZE</code> показывает фактические строки и время каждого шага. Сравнивайте оценки с фактом и ищите тяжёлые сканирования и соединения.</li>
  <li><strong>Добавляйте индекс под запрос</strong>Смотрите на столбцы в <code>WHERE</code>, <code>JOIN</code> и <code>ORDER BY</code>. Не создавайте индексы «на все поля» — каждый замедляет запись.</li>
</ol>
<div class="co example"><span class="co-icon">🏦</span><span><strong>Пример: накопленная сумма платежей.</strong> <code>SUM(amount) OVER (PARTITION BY client_id ORDER BY paid_at, id) AS paid_to_date</code> показывает каждый платёж и сколько клиент выплатил к этому моменту. Второй столбец с <code>id</code> нужен, чтобы при равных датах порядок был предсказуемым.</span></div>
<div class="co tip"><span class="co-icon">💡</span><span><strong>Индекс по правилу левого префикса.</strong> Составной индекс <code>(client_id, status, created_at)</code> обслуживает условия по <code>client_id</code> и по <code>client_id + status</code>, а также сортировку по <code>created_at</code> внутри них. Запрос только по <code>status</code> выиграет не всегда — зависит от СУБД и распределения значений.</span></div>
<div class="co warn"><span class="co-icon">⚠️</span><span>Индекс не всегда полезен: если запрос читает большую часть таблицы, полное сканирование дешевле. Сначала посмотрите план и реальные строки, а уже потом меняйте индексы или переписывайте запрос.</span></div>`,
    questions: [
      qa("Что такое оконные функции и чем окно отличается от GROUP BY?", "Оконная функция вычисляет значение для каждой строки в контексте «окна» соседних строк и не сворачивает таблицу. GROUP BY, наоборот, собирает строки в группы и возвращает по одной строке на группу. Поэтому окно используют, когда нужно сохранить детализацию и добавить расчёт: накопительную сумму, номер строки, предыдущее значение.<br><br>Окно описывают тремя частями: PARTITION BY задаёт группу (например, client_id), ORDER BY — порядок внутри группы (даты платежей), рамка определяет, какие строки участвуют в расчёте. У ROW_NUMBER, RANK и DENSE_RANK рамка не нужна, а у SUM и AVG она влияет на результат.<br><br>Нюанс с рамкой: в PostgreSQL при ORDER BY рамка по умолчанию включает все строки с равными значениями сортировки — если равные даты должны обрабатываться построчно, добавьте уникальный ключ в ORDER BY или задайте ROWS BETWEEN."),
      qa("Чем отличаются ROW_NUMBER, RANK и DENSE_RANK?", "Все три нумеруют строки внутри окна, но по-разному обрабатывают одинаковые значения. ROW_NUMBER присваивает каждой строке уникальный последовательный номер, даже если значения равны. RANK при равных значениях даёт одинаковый номер и пропускает следующие: 1, 2, 2, 4. DENSE_RANK тоже даёт одинаковый номер при равных, но не пропускает: 1, 2, 2, 3.<br><br>Для выбора одной записи «последняя попытка» обычно берут ROW_NUMBER с устойчивым порядком: например, ORDER BY created_at DESC, id DESC. Без второго ключа при одинаковом времени результат не воспроизводим.<br><br>LAG и LEAD — родственные оконные функции: они возвращают значение предыдущей или следующей строки и удобны для сравнения соседних событий."),
      qa("Как работают индексы и что такое правило левого префикса?", "Индекс — отдельная структура, которая ускоряет поиск строк по значению столбцов без полного сканирования таблицы. Плата за это — место на диске и замедление вставки, обновления и удаления. Составной индекс по нескольким столбцам работает как упорядоченный список: сначала по первому столбцу, внутри — по второму и так далее.<br><br>Отсюда правило левого префикса: индекс (a, b, c) эффективно обслуживает условия по a, по a+b, по a+b+c. Запрос только по b или только по c обычно не использует его как основной путь доступа: зависит от СУБД, плана и распределения значений. Порядок столбцов в индексе поэтому выбирают под конкретные запросы.<br><br>Индекс полезен при высокой селективности и для сортировки. Если запрос читает большую часть таблицы, полное сканирование может быть дешевле — размер таблицы и реальные данные решают."),
      qa("С чего начать оптимизацию медленного запроса?", "С плана и измерений. Запустите EXPLAIN ANALYZE, посмотрите фактические строки, время каждого узла, типы сканирования и соединений. Сравните оценку количества строк с фактом: сильное расхождение часто указывает на устаревшую статистику или неудачный план. Для изменяющих операций используйте безопасный стенд.<br><br>Дальше по шагам: проверьте, есть ли подходящие индексы на столбцы WHERE, JOIN и ORDER BY; нет ли N+1 запроса со стороны приложения; не соединяется ли больше таблиц, чем нужно; не мешают ли функции и неявные преобразования типов использовать индекс. Если запрос аналитический и выполняется часто — рассмотрите материализованное представление или отдельное хранилище.<br><br>После каждого изменения снова смотрите план и время на реальных данных. Оптимизация наугад без измерений обычно не даёт устойчивого выигрыша.")
    ]
  });

  const sqlVsNosql = get('4-1', {
    title: "Когда SQL, а когда NoSQL — карта выбора",
    theory: `<p><strong>SQL и NoSQL — не «старое и новое», а разные инструменты под разные задачи.</strong> SQL (реляционные базы) силён там, где важны связи, строгие правила и транзакции. NoSQL-хранилища решают конкретные задачи: быстрый кэш, гибкие документы, огромные потоки событий, обход связей, поиск. Выбор начинается с вопроса «как мы будем читать и писать данные», а не с названия технологии.</p>
<div class="dg dark">
<svg viewBox="0 0 760 210" width="100%" role="img" aria-label="Карта выбора хранилища: OLTP, OLAP и специальные задачи с примерами баз данных">
  <defs>
    <marker id="dbSqlNoArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1 L8,5 L1,9" fill="none" stroke="#60a5fa" stroke-width="2"/></marker>
  </defs>
  <text class="n-label" x="14" y="18">ВЫБОР ХРАНИЛИЩА НАЧИНАЕТСЯ С ЗАПРОСОВ, А НЕ С МОДЫ</text>
  <g class="kb-seq kb-d1">
    <rect class="n-box-blue" x="14" y="34" width="236" height="102" rx="12"/>
    <text class="n-title" x="30" y="55" style="font-size:11px">OLTP · текущие операции</text>
    <text class="n-text" x="30" y="74" style="font-size:9px;fill:#f2f4ff">много коротких транзакций</text>
    <text class="n-text" x="30" y="90" style="font-size:9px;fill:#f2f4ff">высокая конкурентность, ACID</text>
    <text class="n-num" x="30" y="116" style="font-size:8.5px">PostgreSQL · MySQL · Oracle</text>
  </g>
  <line class="n-line" x1="250" y1="85" x2="264" y2="85" marker-end="url(#dbSqlNoArr)"/>
  <g class="kb-seq kb-d2">
    <rect class="n-box-teal" x="268" y="34" width="236" height="102" rx="12"/>
    <text class="n-title" x="284" y="55" style="font-size:11px">OLAP · аналитика</text>
    <text class="n-text" x="284" y="74" style="font-size:9px;fill:#f2f4ff">агрегаты по большим объёмам</text>
    <text class="n-text" x="284" y="90" style="font-size:9px;fill:#f2f4ff">GROUP BY, сложные JOIN</text>
    <text class="n-num" x="284" y="116" style="font-size:8.5px">ClickHouse · Redshift · BigQuery</text>
  </g>
  <line class="n-line" x1="504" y1="85" x2="518" y2="85" marker-end="url(#dbSqlNoArr)"/>
  <g class="kb-seq kb-d3">
    <rect class="n-box-amber" x="522" y="34" width="224" height="102" rx="12"/>
    <text class="n-title" x="538" y="55" style="font-size:11px">Специальные задачи</text>
    <text class="n-text" x="538" y="74" style="font-size:9px;fill:#f2f4ff">кэш, документы, события,</text>
    <text class="n-text" x="538" y="90" style="font-size:9px;fill:#f2f4ff">графы, поиск, телеметрия</text>
    <text class="n-num" x="538" y="116" style="font-size:8.5px">Redis · MongoDB · Elasticsearch</text>
  </g>
  <g class="kb-seq kb-d4">
    <rect x="14" y="150" width="732" height="48" rx="11" fill="rgba(139,92,246,.09)" stroke="rgba(167,139,250,.35)" stroke-width="1"/>
    <text class="n-label" x="28" y="169" style="font-size:8.5px">В ОДНОМ ПРОДУКТЕ</text>
    <text class="n-text" x="28" y="187" style="font-size:9.5px;fill:#e2e8f0">PostgreSQL — клиенты, договоры, платежи · Redis — кэш и счётчики · ClickHouse — отчётность и витрины</text>
  </g>
</svg>
<div class="dg-caption">OLTP и OLAP — это профиль нагрузки, а не названия конкретных баз. Под каждый профиль подбирают хранилище, а гарантии транзакций и согласованности проверяют у конкретного продукта.</div>
</div>
<div class="insight-grid">
  <div class="insight"><b><span class="i-mark">⚡</span>OLTP</b>Текущие операции в реальном времени: вставки, обновления и чтения по одной записи. Нужны транзакции и высокая конкурентность — типичны PostgreSQL, MySQL, Oracle.</div>
  <div class="insight"><b><span class="i-mark">📈</span>OLAP</b>Аналитика на больших объёмах: агрегаты, группировки, соединения исторических данных. Типичны ClickHouse, Redshift, BigQuery.</div>
  <div class="insight"><b><span class="i-mark">🧰</span>Не только базы</b>Data Warehouse — хранилище истории для аналитики с чёткой схемой; Data Lake — сырые данные разного формата; Data Mart — витрина под конкретный отдел.</div>
</div>
<ol class="steps">
  <li><strong>Опишите операции</strong>Что и как часто читаем и пишем: одну запись по ключу, список, агрегат по миллионам строк, полнотекстовый поиск?</li>
  <li><strong>Определите требования к целостности</strong>Деньги, балансы и статусы требуют транзакций и строгих правил. Лайки и логи допускают eventual consistency.</li>
  <li><strong>Оцените нагрузку и рост</strong>Сколько записей сейчас и через год, какая доля записей и чтений, есть ли пики и «горячие» ключи.</li>
  <li><strong>Проверьте гарантии продукта</strong>У NoSQL тоже бывают транзакции — но зависят от СУБД, операции и настроек. Смотрите документацию, а не общие ярлыки.</li>
  <li><strong>Посчитайте стоимость владения</strong>Хранение, резервные копии, мониторинг, опыт команды. Лишняя база в стеке — это отдельная эксплуатация.</li>
</ol>
<table>
  <thead><tr><th>Хранилище</th><th>Что хранит</th><th>Зачем в финтехе</th></tr></thead>
  <tbody>
    <tr><td style="white-space:nowrap"><strong>PostgreSQL</strong></td><td>Клиенты, дела, платежи, статусы</td><td>Основные данные с транзакциями и связями</td></tr>
    <tr><td style="white-space:nowrap"><strong>Redis</strong></td><td>Кэш, сессии, счётчики</td><td>Быстрый доступ и TTL, счётчики контактов по закону</td></tr>
    <tr><td style="white-space:nowrap"><strong>MongoDB / документная</strong></td><td>Логи событий, карточки</td><td>Гибкая структура и чтение объекта целиком</td></tr>
    <tr><td style="white-space:nowrap"><strong>ClickHouse + Airflow</strong></td><td>История, агрегаты, витрины</td><td>Аналитика и отчётность по большим объёмам</td></tr>
  </tbody>
</table>
<div class="co example"><span class="co-icon">🏦</span><span><strong>Пример в системе взыскания.</strong> Клиенты, договоры и дела — PostgreSQL (ACID). Горячие счётчики и кэш — Redis. Логи событий — документное хранилище. История звонков и платежей для отчётов — аналитическое хранилище (ClickHouse), а витрина «должники с просрочкой больше 30 дней» — Data Mart для команды взыскания.</span></div>
<div class="co tip"><span class="co-icon">💡</span><span><strong>Один вопрос для выбора:</strong> «Если данные на секунду разойдутся между двумя системами, что случится?» Для баланса счёта — недопустимо, значит нужна строгая транзакция. Для счётчика просмотров или ленты событий — переживём.</span></div>
<div class="co warn"><span class="co-icon">⚠️</span><span>Не тащите в продукт пять баз «на всякий случай». Каждое хранилище добавляют под конкретный запрос и готовы платить за него эксплуатацией. И помните: NoSQL не отменяет контракт данных и продумывание схемы.</span></div>`,
    questions: [
      qa("Почему для финансовых операций почти всегда выбирают SQL?", "Деньгам нужны транзакции и строгие гарантии. Атомарность: нельзя списать с одного счёта и не зачислить на другой — если второй шаг упал, откатывается всё. Согласованность: ограничения и корректная логика транзакции сохраняют инварианты. Изоляция: параллельные операции не ломают баланс и статусы. Долговечность: после commit данные переживают сбой в рамках гарантий СУБД.<br><br>Реляционные базы с ACID и внешними ключами дают это «из коробки», поэтому клиенты, договоры, платежи и статусы обычно живут в PostgreSQL, MySQL или Oracle. У распределённых и NoSQL-хранилищ гарантии зависят от продукта, операции и уровня согласованности: для лайков это нормально, для баланса счёта — нет.<br><br>NoSQL не запрещён в финтехе — его добавляют рядом под конкретную задачу: кэш, логи, счётчики, поиск, аналитику."),
      qa("Что такое OLTP и OLAP и чем они отличаются?", "OLTP (Online Transaction Processing) — обработка текущих операций в реальном времени: много коротких транзакций, чтение и запись небольших записей, высокая конкурентность, важна целостность. Типичные системы — PostgreSQL, MySQL, Oracle.<br><br>OLAP (Online Analytical Processing) — аналитические запросы на больших объёмах истории: агрегаты, группировки, сложные соединения, сканирование миллионов строк. Типичные системы — ClickHouse, Redshift, BigQuery. Здесь важнее скорость чтения и сжатие, чем быстрота точечных обновлений.<br><br>Это профили нагрузки, а не названия продуктов: одна и та же СУБД может использоваться для обоих, но на масштабе аналитику обычно выносят в отдельное хранилище, чтобы отчёты не тормозили основные операции."),
      qa("Что такое Data Warehouse, Data Lake и Data Mart?", "Data Warehouse (хранилище данных) — централизованное хранилище исторических данных для аналитики, обычно со схемой (звезда, снежинка) и загрузкой из разных систем. В банке это может быть история транзакций за несколько лет.<br><br>Data Lake — «озеро данных»: сырые данные в любом формате (JSON, CSV, Parquet, логи) без жёсткой схемы при записи. Дёшево хранить большие объёмы, но обработка и порядок в данных — отдельная работа. Data Mart — витрина данных под конкретный отдел или задачу: агрегированные данные для маркетинга, взыскания или отчётности. Витрина может быть частью DWH или строиться отдельно.<br><br>Выбор зависит от зрелости команды и задач: маленькой команде чаще достаточно витрины или аналитической базы, а не полного озера."),
      qa("Как выбрать базу данных для нового проекта?", "Начните с модели и операций: какие сущности есть, как мы будем их читать и менять, какие связи и правила важны. Затем оцените нагрузку и рост: количество записей, долю чтений и записей, пики, горячие ключи. Дальше — требования к согласованности и транзакциям: где ошибка стоит дорого, а где допустима задержка.<br><br>Проверьте конкретный продукт, а не ярлык SQL/NoSQL: какие гарантии он даёт, как масштабируется, как делает резервные копии, насколько команда с ним знакома. Посчитайте стоимость владения: хранение, мониторинг, эксплуатация и миграции.<br><br>Практичный путь — основное хранилище с ACID для ключевых данных и специализированные базы рядом под конкретные запросы. Избегайте «зоопарка технологий»: каждую новую базу должно оправдывать измеримое требование.")
    ]
  });

  const nosqlTypes = fresh(
    'db-nosql-types',
    "Типы NoSQL-хранилищ: key-value, document, wide-column, graph, time-series, vector и search",
    `<p><strong>NoSQL — это не одна база, а несколько семейств моделей хранения.</strong> Каждая модель оптимизирована под свой тип доступа к данным: быстрый кэш по ключу, чтение документа целиком, массовую запись событий, обход связей, измерения во времени, поиск по смыслу или по словам. Выбор начинается с вопроса «как мы будем читать и писать данные».</p>
<div class="dg dark">
<svg viewBox="0 0 760 236" width="100%" role="img" aria-label="Семь типов NoSQL-хранилищ: key-value, document, wide-column, graph, time-series, vector и search">
  <text class="n-label" x="14" y="18">СЕМЬ МОДЕЛЕЙ ХРАНЕНИЯ — ПОД РАЗНЫЙ ТИП ЗАПРОСОВ</text>
  <g class="kb-seq kb-d1">
    <rect class="n-box-blue" x="14" y="32" width="174" height="62" rx="11"/>
    <text class="n-title" x="28" y="51" style="font-size:10px">Key-value</text>
    <text class="n-text" x="28" y="68" style="font-size:8.5px;fill:#f2f4ff">кэш, сессии, счётчики</text>
    <text class="n-num" x="28" y="84" style="font-size:7.5px">Redis · Memcached · DynamoDB</text>
  </g>
  <g class="kb-seq kb-d2">
    <rect class="n-box-teal" x="196" y="32" width="174" height="62" rx="11"/>
    <text class="n-title" x="210" y="51" style="font-size:10px">Document</text>
    <text class="n-text" x="210" y="68" style="font-size:8.5px;fill:#f2f4ff">карточка заявки, профиль</text>
    <text class="n-num" x="210" y="84" style="font-size:7.5px">MongoDB · Couchbase</text>
  </g>
  <g class="kb-seq kb-d3">
    <rect class="n-box-amber" x="378" y="32" width="174" height="62" rx="11"/>
    <text class="n-title" x="392" y="51" style="font-size:10px">Wide-column</text>
    <text class="n-text" x="392" y="68" style="font-size:8.5px;fill:#f2f4ff">события, телеметрия</text>
    <text class="n-num" x="392" y="84" style="font-size:7.5px">Cassandra · ScyllaDB · HBase</text>
  </g>
  <g class="kb-seq kb-d4">
    <rect class="n-box-rose" x="560" y="32" width="186" height="62" rx="11"/>
    <text class="n-title" x="574" y="51" style="font-size:10px">Graph</text>
    <text class="n-text" x="574" y="68" style="font-size:8.5px;fill:#f2f4ff">связи клиентов, антифрод</text>
    <text class="n-num" x="574" y="84" style="font-size:7.5px">Neo4j · Neptune</text>
  </g>
  <g class="kb-seq kb-d5">
    <rect class="n-box" x="14" y="106" width="236" height="64" rx="11"/>
    <text class="n-title" x="28" y="126" style="font-size:10px">Time-series</text>
    <text class="n-text" x="28" y="143" style="font-size:8.5px;fill:#f2f4ff">мониторинг, котировки, датчики</text>
    <text class="n-num" x="28" y="159" style="font-size:7.5px">InfluxDB · TimescaleDB · Prometheus</text>
  </g>
  <g class="kb-seq kb-d6">
    <rect class="n-box-teal" x="262" y="106" width="236" height="64" rx="11"/>
    <text class="n-title" x="276" y="126" style="font-size:10px">Vector</text>
    <text class="n-text" x="276" y="143" style="font-size:8.5px;fill:#f2f4ff">RAG, рекомендации, дедупликация</text>
    <text class="n-num" x="276" y="159" style="font-size:7.5px">pgvector · Qdrant · Milvus · Pinecone</text>
  </g>
  <g class="kb-seq kb-d1">
    <rect class="n-box-blue" x="510" y="106" width="236" height="64" rx="11"/>
    <text class="n-title" x="524" y="126" style="font-size:10px">Search</text>
    <text class="n-text" x="524" y="143" style="font-size:8.5px;fill:#f2f4ff">полнотекстовый и нечёткий поиск</text>
    <text class="n-num" x="524" y="159" style="font-size:7.5px">Elasticsearch · OpenSearch · Meilisearch</text>
  </g>
  <g class="kb-seq kb-d3">
    <rect x="14" y="182" width="732" height="42" rx="10" fill="rgba(139,92,246,.09)" stroke="rgba(167,139,250,.35)" stroke-width="1"/>
    <text class="n-text" x="28" y="208" style="font-size:9.5px;fill:#e2e8f0">SQL остаётся основой для денег и связей · NoSQL добавляют точечно под конкретный запрос</text>
  </g>
</svg>
<div class="dg-caption">Сначала вопрос «как читаем и пишем?», потом модель хранения. Часто правильный ответ — не замена SQL, а одно специализированное хранилище рядом с основной базой.</div>
</div>
<ol class="steps">
  <li><strong>Key-value</strong>Значение по ключу: сессии, кэш, настройки, счётчики. Быстро и просто, но искать по значению или связям почти невозможно. Примеры: Redis, Memcached, DynamoDB.</li>
  <li><strong>Document</strong>Документы JSON/BSON с вложенной структурой: карточка заявки, профиль клиента, лог события. Гибкая схема и чтение объекта целиком; версиями и индексами нужно управлять осознанно. Примеры: MongoDB, Couchbase.</li>
  <li><strong>Wide-column</strong>Разреженные таблицы вокруг ключа раздела и кластеризующих столбцов: события, телеметрия, write-heavy нагрузка. Масштабируется записью, но запросы проектируют заранее под ключ. Примеры: Cassandra, ScyllaDB, HBase.</li>
  <li><strong>Graph</strong>Узлы и рёбра с быстрым обходом связей переменной глубины: цепочки клиентов, антифрод, рекомендации. Примеры: Neo4j, JanusGraph, Neptune.</li>
  <li><strong>Time-series</strong>Поток измерений с меткой времени: мониторинг, датчики, котировки. Сжатие, TTL, агрегаты по временным окнам. Примеры: InfluxDB, TimescaleDB, Prometheus.</li>
  <li><strong>Vector</strong>Хранит эмбеддинги и ищет ближайшие векторы: RAG, рекомендации, дедупликация. Дополняется метаданными и фильтрами прав. Примеры: pgvector, Qdrant, Milvus, Pinecone.</li>
  <li><strong>Search</strong>Инвертированный индекс для полнотекстового и нечёткого поиска: логи, документы, каталоги. Токенизация, морфология, фасеты, ранжирование. Примеры: Elasticsearch, OpenSearch, Meilisearch.</li>
</ol>
<table>
  <thead><tr><th>Модель</th><th>Сильная сторона</th><th>Где ломается</th><th>Пример</th></tr></thead>
  <tbody>
    <tr><td>Document</td><td>Гибкая схема и чтение связанного объекта</td><td>Межобъектные транзакции и дублирование вложенных данных</td><td>Карточка заявки, профиль клиента</td></tr>
    <tr><td>Wide-column</td><td>Массовая запись и масштаб по разделам</td><td>Запросы не по ключу раздела, горячий раздел</td><td>История событий и телеметрия</td></tr>
    <tr><td>Graph</td><td>Обход связей и поиск путей</td><td>Массовые агрегаты по всей базе</td><td>Цепочки связанных лиц и счетов</td></tr>
    <tr><td>Vector / Search</td><td>Семантический или полнотекстовый поиск</td><td>Транзакционная целостность, роль основного хранилища</td><td>RAG по регламентам, поиск по логам</td></tr>
  </tbody>
</table>
<div class="co example"><span class="co-icon">🏦</span><span><strong>Пример в одном продукте.</strong> Договоры и платежи — PostgreSQL. Сессии и счётчики — Redis. Логи событий — документное или колоночное хранилище. История звонков — time-series или партиционированная таблица. Поиск по регламентам — search или pgvector. Не нужно семь баз: каждую модель добавляют под конкретный запрос и цену эксплуатации.</span></div>
<div class="co tip"><span class="co-icon">💡</span><span><strong>Гибридный поиск.</strong> Векторная база находит по смыслу, поисковая — по точным словам. В RAG их часто комбинируют: полнотекст + вектор, затем переранжирование. А обычный PostgreSQL с pgvector нередко закрывает векторный поиск без отдельной базы.</span></div>
<div class="co warn"><span class="co-icon">⚠️</span><span>«Гибкая схема» не отменяет контракт данных. Если приложение пишет документы без версии и валидации, через несколько релизов никто не знает, какие поля обязательны. Правила валидации и миграции всё равно нужны — просто они переезжают из DDL в код и договорённости.</span></div>`,
    [
      qa("Какие бывают типы NoSQL-хранилищ и как выбрать подходящий?", "Начинайте с доступа к данным. Нужно читать объект целиком по идентификатору — документная база. Нужен быстрый доступ по ключу и TTL — key-value. Нужна массовая запись по разделам и большие объёмы — wide-column. Нужно обходить связи переменной глубины — графовая. Нужны измерения во времени с агрегатами — time-series. Нужен семантический поиск по эмбеддингам — векторная. Нужен полнотекстовый поиск с ранжированием — поисковый движок.<br><br>Выбор проверяют по ключевым запросам, размеру объекта, горячим ключам, требованиям к согласованности и транзакциям, стоимости хранения и эксплуатации. Часто правильный ответ — не замена SQL, а специализированное хранилище рядом с ним: PostgreSQL для денег, Redis для кэша, search или vector для поиска.<br><br>Не добавляйте базу, пока не сформулирован конкретный запрос или требование, которое текущее хранилище не закрывает."),
      qa("Чем векторная база отличается от поисковой и когда нужна time-series?", "Поисковая база (Elasticsearch) использует инвертированный индекс слов и ранжирует документы по релевантности запроса, поддерживает морфологию, фасеты и нечёткий поиск. Векторная база хранит числовые эмбеддинги и ищет ближайшие векторы по метрике близости, поэтому находит смысл даже без совпадения слов. В RAG их часто комбинируют: гибридный поиск = полнотекст + вектор, затем переранжирование, и всё это фильтруют по правам доступа.<br><br>Time-series база оптимизирована под поток измерений: хранит метку времени, серию и значение, хорошо сжимает однотипные данные, умеет TTL, непрерывные агрегаты и запросы по временным окнам. Она нужна для мониторинга, датчиков, котировок и других событий, где важен тренд во времени, а не произвольные связи между объектами.<br><br>Часто time-series можно закрыть партиционированной таблицей в PostgreSQL или расширением TimescaleDB — отдельная база оправдана объёмом и нагрузкой."),
      qa("Чем key-value, document и wide-column отличаются друг от друга?", "Key-value хранит просто пару «ключ — значение»: максимально быстро и просто, но значение обычно читается и пишется целиком, а поиск по содержимому и связям не предусмотрен. Подходит для кэша, сессий, счётчиков и настроек.<br><br>Document хранит структурированный объект (JSON/BSON) с вложенными полями и умеет индексировать их и делать запросы по содержимому. Это выбор для карточек, профилей и логов, когда объект удобно читать целиком. Плата — дублирование вложенных данных и аккуратность с версиями и миграциями.<br><br>Wide-column организует данные в разреженные таблицы вокруг ключа раздела и кластеризующих столбцов: хорошо пишет огромные объёмы и масштабируется по разделам, но запросы проектируются заранее под ключ. Неудачный ключ раздела создаёт «горячий» раздел и перегружает один узел.<br><br>Общее правило: key-value — «достать по ключу», document — «достать объект», wide-column — «писать много и читать по разделу»."),
      qa("Поддерживает ли NoSQL транзакции и что важно проверить при выборе?", "Зависит от конкретной СУБД и границ операции. Многие документные и распределённые базы поддерживают транзакции в пределах одного документа или раздела, а некоторые — много-документные с ограничениями. Гарантии зависят от уровня согласованности и режима репликации, который вы настроили для чтения и записи.<br><br>Перед выбором проверьте: какие гарантии нужны бизнесу, поддерживает ли продукт нужные операции и транзакции, как ведёт себя при сбоях и репликации, как делает резервные копии и восстановление, какие ограничения на размер объекта и индексы. Отдельно уточните стоимость эксплуатации и опыт команды.<br><br>Не принимайте решение по ярлыку «NoSQL = без транзакций» или «SQL = медленно». Смотрите на конкретные требования и проверяйте их на стенде, а не только по маркетинговым обещаниям.")
    ]
  );

  const nosqlModels = get('db-nosql', {
    title: "Документные, ключ-значение, графовые и wide-column БД",
    theory: `<p>За каждой NoSQL-моделью стоит свой способ думать о данных. <strong>Документная</strong> база хранит объект целиком и хорошо подходит, когда данные читают вместе. <strong>Key-value</strong> отвечает по ключу за доли миллисекунды. <strong>Wide-column</strong> раскладывает данные по разделам и держит массовую запись. <strong>Графовая</strong> — когда главное не строки, а связи между ними.</p>
<div class="dg dark">
<svg viewBox="0 0 760 232" width="100%" role="img" aria-label="Четыре NoSQL-модели: документная, key-value, wide-column и графовая — что у каждой в центре">
  <text class="n-label" x="14" y="18">ЧЕТЫРЕ МОДЕЛИ: ЧТО У КАЖДОЙ В ЦЕНТРЕ</text>
  <g class="kb-seq kb-d1">
    <rect class="n-box-blue" x="14" y="32" width="174" height="134" rx="12"/>
    <text class="n-title" x="28" y="52" style="font-size:10.5px">Document</text>
    <text class="n-text" x="28" y="67" style="font-size:8px;fill:#f2f4ff">объект читается целиком</text>
    <rect x="26" y="78" width="150" height="46" rx="7" fill="rgba(15,23,42,.5)" stroke="rgba(147,197,253,.4)" stroke-width="1"/>
    <text class="n-text" x="36" y="96" style="font-size:8px;fill:#f2f4ff">заявка: {</text>
    <text class="n-text" x="36" y="110" style="font-size:8px;fill:#f2f4ff">  поля + вложенности }</text>
    <text class="n-num" x="28" y="148" style="font-size:7.5px">ВСТРАИВАТЬ, ЕСЛИ ЧИТАЮТ ВМЕСТЕ</text>
  </g>
  <g class="kb-seq kb-d2">
    <rect class="n-box-teal" x="196" y="32" width="174" height="134" rx="12"/>
    <text class="n-title" x="210" y="52" style="font-size:10.5px">Key-value</text>
    <text class="n-text" x="210" y="67" style="font-size:8px;fill:#f2f4ff">значение по ключу</text>
    <rect x="208" y="82" width="58" height="28" rx="6" fill="rgba(15,23,42,.5)" stroke="rgba(94,234,212,.45)" stroke-width="1"/>
    <text class="n-text" x="237" y="100" text-anchor="middle" style="font-size:8px;fill:#f2f4ff">key</text>
    <text class="n-text" x="271" y="100" style="font-size:9px;fill:#5eead4">→</text>
    <rect x="288" y="78" width="70" height="36" rx="6" fill="rgba(15,23,42,.5)" stroke="rgba(94,234,212,.45)" stroke-width="1"/>
    <text class="n-text" x="323" y="93" text-anchor="middle" style="font-size:7.5px;fill:#f2f4ff">value</text>
    <text class="n-num" x="323" y="106" text-anchor="middle" style="font-size:7px">TTL</text>
    <text class="n-num" x="210" y="148" style="font-size:7.5px">КЭШ, СЕССИИ, СЧЁТЧИКИ</text>
  </g>
  <g class="kb-seq kb-d3">
    <rect class="n-box-amber" x="378" y="32" width="174" height="134" rx="12"/>
    <text class="n-title" x="392" y="52" style="font-size:10.5px">Wide-column</text>
    <text class="n-text" x="392" y="67" style="font-size:8px;fill:#f2f4ff">ключ раздела задаёт узел</text>
    <rect x="390" y="78" width="150" height="16" rx="5" fill="rgba(15,23,42,.5)" stroke="rgba(252,211,77,.4)" stroke-width="1"/>
    <text class="n-text" x="400" y="90" style="font-size:7.5px;fill:#f2f4ff">partition key · clustering</text>
    <rect x="390" y="98" width="150" height="12" rx="4" fill="rgba(252,211,77,.12)" stroke="rgba(252,211,77,.25)" stroke-width="1"/>
    <rect x="390" y="113" width="150" height="12" rx="4" fill="rgba(252,211,77,.12)" stroke="rgba(252,211,77,.25)" stroke-width="1"/>
    <text class="n-num" x="392" y="148" style="font-size:7.5px">ГОРЯЧИЙ РАЗДЕЛ — ГЛАВНЫЙ РИСК</text>
  </g>
  <g class="kb-seq kb-d4">
    <rect class="n-box-rose" x="560" y="32" width="186" height="134" rx="12"/>
    <text class="n-title" x="574" y="52" style="font-size:10.5px">Graph</text>
    <text class="n-text" x="574" y="67" style="font-size:8px;fill:#f2f4ff">узлы и рёбра</text>
    <circle cx="606" cy="102" r="13" fill="rgba(253,164,175,.16)" stroke="#fda4af" stroke-width="1.2"/>
    <text class="n-text" x="606" y="105" text-anchor="middle" style="font-size:6.5px;fill:#f2f4ff">лицо</text>
    <line x1="619" y1="102" x2="662" y2="90" stroke="#fda4af" stroke-width="1.4"/>
    <circle cx="676" cy="88" r="13" fill="rgba(253,164,175,.16)" stroke="#fda4af" stroke-width="1.2"/>
    <text class="n-text" x="676" y="91" text-anchor="middle" style="font-size:6.5px;fill:#f2f4ff">счёт</text>
    <line x1="662" y1="100" x2="640" y2="130" stroke="#fda4af" stroke-width="1.4"/>
    <circle cx="632" cy="136" r="13" fill="rgba(253,164,175,.16)" stroke="#fda4af" stroke-width="1.2"/>
    <text class="n-text" x="632" y="139" text-anchor="middle" style="font-size:6px;fill:#f2f4ff">тел.</text>
    <text class="n-num" x="574" y="161" style="font-size:7.5px">СВЯЗИ ПЕРЕМЕННОЙ ГЛУБИНЫ</text>
  </g>
  <g class="kb-seq kb-d5">
    <rect x="14" y="178" width="732" height="44" rx="10" fill="rgba(139,92,246,.09)" stroke="rgba(167,139,250,.35)" stroke-width="1"/>
    <text class="n-text" x="28" y="204" style="font-size:9.5px;fill:#e2e8f0">ПРОВЕРЬТЕ: размер объекта · горячие ключи · индексы · согласованность копий · резервные копии</text>
  </g>
</svg>
<div class="dg-caption">У каждой модели свой центр: документ, ключ, раздел или связи. Гибкая схема не отменяет правил валидации, версий и миграций.</div>
</div>
<table>
  <thead><tr><th style="width:130px">Модель</th><th>Главный запрос</th><th>Где сильна</th><th>О чём помнить</th></tr></thead>
  <tbody>
    <tr><td><strong>Document</strong></td><td>Прочитать или изменить объект целиком</td><td>Профиль клиента, карточка заявки, вложенные настройки</td><td>Вложенные данные, которые читают отдельно, выносите в коллекцию</td></tr>
    <tr><td><strong>Key-value</strong></td><td>Получить значение по известному ключу</td><td>Сессии, кэш, счётчики, настройки с TTL</td><td>Не ищет по значению и связям; ключ должен быть распределён</td></tr>
    <tr><td><strong>Wide-column</strong></td><td>Массовая запись и чтение истории по разделу</td><td>Поток событий, измерения, большие объёмы</td><td>Ключ раздела задаёт узел; горячий раздел перегружает один сервер</td></tr>
    <tr><td><strong>Graph</strong></td><td>Обход связей переменной глубины</td><td>Цепочки связанных лиц, антифрод, рекомендации</td><td>Массовые агрегаты по всей базе — не сильная сторона</td></tr>
  </tbody>
</table>
<ol class="steps">
  <li><strong>Назовите главный запрос</strong>«Найти по ключу», «показать карточку целиком», «записать поток событий», «найти цепочку связей» — ответ сразу сужает модель.</li>
  <li><strong>Оцените объект и горячие ключи</strong>Максимальный размер документа, распределение запросов по ключам, сезонные пики. Один перегруженный ключ ломает масштабирование.</li>
  <li><strong>Продумайте обновления и копии</strong>Если данные вложены или продублированы, распишите, как их менять согласованно и кто отвечает за версии.</li>
  <li><strong>Проверьте индексы, транзакции и бэкапы</strong>По каким полям искать, какие операции должны быть атомарными, как восстанавливаться после сбоя и сколько это стоит.</li>
</ol>
<div class="co example"><span class="co-icon">🏦</span><span><strong>Пример.</strong> Профиль клиента с настройками удобно хранить документом и читать целиком. Временную сессию — по ключу с TTL. Историю измерений — по устройству и периоду. Для поиска цепочек связанных организаций и общих счетов присмотритесь к графовой модели. А договоры и платежи остаются в PostgreSQL.</span></div>
<div class="co tip"><span class="co-icon">💡</span><span><strong>Встраивать или ссылаться?</strong> Встраивайте, когда данные читают и меняют вместе, размер ограничен, а копии можно обновить согласованно. Ссылайтесь, когда вложенный объект большой, меняется сам по себе или нужен в других документах.</span></div>
<div class="co warn"><span class="co-icon">⚠️</span><span>Плохой ключ раздела опасен: неравномерное распределение запросов перегружает один узел, даже если остальные простаивают. А «гибкая схема» без версии и валидации через пару релизов превращает документы в свалку неизвестных полей.</span></div>`,
    questions: [
      qa("Когда данные встраивать в документ, а когда ссылаться на другой документ?", "Встраивайте, когда вложенные данные обычно читают и меняют вместе с родителем, их размер ограничен, а копии можно обновлять согласованно. Например, адрес доставки внутри заказа или состав позиции заказа — их всегда показывают вместе с заказом.<br><br>Ссылайтесь, когда вложенный объект большой, часто меняется сам по себе или используется во многих документах: клиент с сотнями заказов, справочник товаров, сотрудники. Иначе документ растёт, его копии расходятся, а обновление превращается в массовую операцию.<br><br>Компромисс — частичное встраивание: хранить в заказе снимок нужных полей на момент покупки (имя, цена) и ссылку на актуальный объект. Так чтение остаётся быстрым, а история — корректной."),
      qa("Почему плохой ключ раздела опасен в wide-column и key-value?", "В wide-column данные распределяются по узлам согласно ключу раздела, а в key-value и распределённых хранилищах ключ определяет, на каком узле лежит значение. Если один ключ получает большую долю запросов, этот узел перегружается, хотя у остальных есть свободные ресурсы — возникает «горячий» раздел или горячий ключ.<br><br>Частые причины: выбор низкоселективного ключа (например, статус или дата), монотонно растущий ключ (счётчик, текущая дата) или популярный объект, который читают все. Лечение — составной ключ с высокой селективностью, хеширование, суффикс-«соль» для горячих ключей или пересмотр модели запросов.<br><br>Проверяйте распределение на реальной нагрузке и помните: ключ раздела выбирают под то, как вы читаете данные, а не только под уникальность."),
      qa("Как менять вложенные данные в документе и не получить рассинхрон копий?", "Сначала определите, какие данные являются источником правды, а какие — копией. Если вложенные данные дублируются в нескольких документах, нужно правило обновления: либо источник живёт в одном месте, а остальные ссылаются на него, либо обновление идёт через событие или фоновую задачу с идемпотентностью.<br><br>Внутри документа помогают версия документа (поле version) и оптимистическая блокировка: обновление срабатывает, только если версия не изменилась, иначе запрос возвращает конфликт. Для миграций схемы храните версию формата и умеете читать старые документы.<br><br>Не забывайте про валидацию на входе: «гибкая схема» означает, что правила проверки задаются приложением или JSON Schema, а не DDL базы. Без них через несколько релизов никто не знает, какие поля обязательны."),
      qa("Как выбрать между документной, key-value, wide-column и графовой моделью для конкретной задачи?", "Начните с главного запроса. Нужно быстро получить значение по известному ключу, кэш или сессию с TTL — key-value. Нужно читать и хранить объект целиком с вложенной структурой — документная база. Нужна массовая запись больших потоков событий и чтение по разделу и времени — wide-column. Нужно находить пути и обходить связи переменной глубины — графовая.<br><br>Затем проверьте ограничения: размер объекта, распределение ключей и горячие разделы, нужные индексы, требования к транзакциям и согласованности, резервное копирование и стоимость эксплуатации. Сделайте маленький прототип на реальных запросах, прежде чем менять архитектуру.<br><br>Часто ответ — не выбирать одну модель для всего, а оставить PostgreSQL для основных данных и добавить одно специализированное хранилище под конкретную задачу.")
    ]
  });

  window.SYSTEM_LAB_KB_PARTS.databases = {
    id: 'db',
    icon: '🗄️',
    title: 'Базы данных',
    tag: 'SQL и NoSQL',
    color: 'blue',
    desc: 'Реляционная модель, ключи и нормализация; ACID и конкурентные изменения; SELECT, JOIN, GROUP BY и HAVING; оконные функции, индексы и план запроса; когда SQL, а когда NoSQL, и типы нереляционных хранилищ.',
    groups: [
      {
        id: 'db-rel',
        title: 'Реляционные БД и SQL',
        desc: 'Таблица, ключи и нормализация; транзакции и изоляция; выборка, фильтры, группировки и соединения; оконные функции, индексы и чтение плана запроса.',
        topics: [
          relOverview,
          keysConstraints,
          acid,
          sqlBasics,
          sqlJoins,
          sqlAdvanced
        ]
      },
      {
        id: 'db-nosql',
        title: 'Нереляционные БД и NoSQL',
        desc: 'Карта выбора между SQL и NoSQL, OLTP и OLAP, аналитические контуры; семь типов NoSQL-хранилищ и четыре основные модели.',
        topics: [
          sqlVsNosql,
          nosqlTypes,
          nosqlModels
        ]
      }
    ]
  };
})();
