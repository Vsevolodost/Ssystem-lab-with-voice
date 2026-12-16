/* A short, interview-oriented knowledge reference. */
(() => {
  const reference = [
  [
    "requirements",
    "Требования",
    "Разделяй цель, потребность, поведение системы и качество работы.",
    "Зачем бизнесу|Что нужно человеку|Что делает система|Как хорошо",
    "Для отпуска: сократить ручное согласование → сотрудник подаёт заявку сам → система проверяет остаток → 95% проверок укладываются в две секунды при согласованной нагрузке.",
    "«Три напоминания» — функция, даже если в ней есть число. НФТ описывает качество или ограничение, а не наличие цифры.",
    "elicitation types requirement-quality stories"
  ],
  [
    "modeling",
    "BPMN и UML",
    "Выбирай схему под вопрос, а не под любимую нотацию.",
    "BPMN: процесс и ответственность|Sequence: кто кому и в каком порядке|State diagram: что может произойти с объектом",
    "В BPMN покажи, кто согласует отпуск. На Sequence Diagram — запрос фронта к API и работу с БД. На диаграмме состояний — можно ли отменить согласованный отпуск.",
    "Стрелка между участниками процесса и стрелка вызова API отвечают на разные вопросы. Не пытайся заменить три схемы одной.",
    "bpmn sequence states"
  ],
  [
    "api",
    "API и HTTP",
    "Хороший контракт объясняет не только успешный запрос, но и ошибки, повторы и совместимость.",
    "Операция и доступ|Запрос и результат|Ошибки и повторы|Совместимость",
    "POST /leave-requests создаёт заявку. 201 означает, что она уже создана; 202 — что запрос принят, но обработка ещё не завершена. При повторе согласованный ключ защищает от дублирования.",
    "Тайм-аут не доказывает, что операция не выполнилась. Клиент мог не получить ответ после успешной записи.",
    "integration rest contracts http"
  ],
  [
    "events",
    "Kafka и очереди",
    "В Kafka событие хранится независимо от того, прочитали его или нет. Kafka выбирают, когда нужна история и независимое чтение несколькими группами.",
    "Кластер хранит топики|Топик делится на партиции|Offset — позиция в партиции|У каждой группы свой прогресс",
    "Уведомления и аналитика читают «Заявка согласована» в разных группах. Если аналитика остановилась, уведомления продолжат работу; аналитика вернётся к своему offset, пока запись ещё хранится.",
    "Порядок записей есть внутри партиции, не по всему топику. Повторное чтение может повторить внешний эффект, если обработчик от дублей не защищён.",
    "kafka rabbit delivery outbox"
  ],
  [
    "data",
    "Базы и SQL",
    "Начни с предметных правил и способа доказать, что данные их не нарушают.",
    "Сущности и ключи|Ограничения и транзакции|Запросы и планы",
    "В заявке есть ссылка на сотрудника. Для списка всех сотрудников, в том числе без заявок, нужен LEFT JOIN. Чтобы два параллельных запроса не создали конфликтующие отпуска, одной предварительной проверки недостаточно.",
    "Индекс не всегда ускоряет запрос и создаёт лишнюю работу при записи. Проверяй его пользу по реальному плану, а не по количеству индексов.",
    "entities keys transactions isolation joins indexes"
  ],
  [
    "architecture",
    "Проектирование системы",
    "Сначала пойми, какие правила должны выполняться вместе. Потом решай, где будут границы сервисов.",
    "Процесс и инварианты|Владелец данных|Границы и контракт|Сбои и альтернативы",
    "Если подтверждение заявки и списание дней должны происходить вместе, их проще начать в одном контексте. Уведомления можно обрабатывать отдельно: временный сбой отправки не должен отменять отпуск.",
    "Один экран не равен одному микросервису. Разделение добавляет сетевые сбои, независимое хранение и новые условия согласованности.",
    "boundaries c4 resilience design-review"
  ],
  [
    "security",
    "Доступ и безопасность",
    "Проверяй на сервере и личность, и право на конкретное действие над конкретным объектом.",
    "Аутентификация: кто|Авторизация: что можно|Проверка объекта: к чему именно",
    "Сотрудник вошёл в систему. При запросе чужой заявки сервис проверит право на этот объект, а не только наличие валидной сессии.",
    "Подписанный JWT не обязательно зашифрован. Не помещай в читаемую часть токена секреты.",
    "identity jwt threats"
  ],
  [
    "rag",
    "AI и RAG",
    "RAG добавляет к запросу найденные материалы. Проверять нужно поиск и ответ, а не только текст на выходе.",
    "Вопрос|Поиск фрагментов|Ответ с опорой на фрагменты|Контроль качества",
    "Помощник по отпускам ищет правила в актуальных документах, отвечает со ссылкой на найденный пункт и сообщает, когда подтверждения нет.",
    "RAG не гарантирует правильный ответ. Если подходящий документ не попал в контекст или устарел, уверенная формулировка не исправит ошибку.",
    "rag-architecture indexing rag-lifecycle evals"
  ]
];
  window.SystemLabKnowledge = function ({mount, modules, lessons, escape, url}) {
    if (!mount) return;
    const topicMap = new Map((modules || []).map(x => [x.id, x]));
    const lessonMap = lessons instanceof Map ? lessons : new Map((Array.isArray(lessons) ? lessons : [...topicMap.values()].flatMap(x => x.lessons || [])).map(x => [x.id, x]));
    const allTopics = reference.filter(([id]) => !topicMap.size || topicMap.has(id));
    if (!allTopics.length) return;
    mount.innerHTML = '<section class="interview-knowledge" aria-labelledby="knowledge-page-title"><h1 id="knowledge-page-title">База знаний</h1><p>Короткие справки: что запомнить, как применить и где легко ошибиться.</p><div class="knowledge-topics" role="group" aria-label="Темы базы знаний"></div><article class="knowledge-reference"></article></section>';
    const controls = mount.querySelector('.knowledge-topics');
    const article = mount.querySelector('.knowledge-reference');
    controls.innerHTML = allTopics.map(([id,title]) => '<button class="knowledge-topic" type="button" data-knowledge-topic="' + escape(id) + '" aria-pressed="false">' + escape(title) + '</button>').join('');
    function show(id) {
      const row = allTopics.find(topic => topic[0] === id);
      if (!row) return;
      const [, title, lead, diagram, example, error, ids] = row;
      for (const button of controls.querySelectorAll('button')) button.setAttribute('aria-pressed', String(button.dataset.knowledgeTopic === id));
      const related = ids.split(' ').map(lesson => lessonMap.get(lesson)).filter(Boolean);
      article.innerHTML = '<h2>' + escape(title) + '</h2><p class="knowledge-lead">' + escape(lead) + '</p><ol class="knowledge-ladder">' +
        diagram.split('|').map(point => '<li>' + escape(point) + '</li>').join('') +
        '</ol><div class="knowledge-example"><h3>На примере</h3><p>' + escape(example) + '</p></div><div class="knowledge-mistake"><h3>Частая ошибка</h3><p>' + escape(error) + '</p></div>' +
        (related.length ? '<div class="knowledge-related"><h3>Уроки по теме</h3><ul>' + related.map(lesson => '<li><a href="' + escape(url(lesson.id)) + '">' + escape(lesson.title) + '</a></li>').join('') + '</ul></div>' : '');
    }
    controls.addEventListener('click', event => { const button = event.target.closest('[data-knowledge-topic]'); if (button && controls.contains(button)) show(button.dataset.knowledgeTopic); });
    show(allTopics[0][0]);
  };
})();
