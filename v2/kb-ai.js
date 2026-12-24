/* Разделы 8–12: ML/LLM и агенты, AI Solution Architecture, AI Product Building, SDD и вайбкодинг, Финтех и блокчейн */
window.SYSTEM_LAB_KB_PARTS = window.SYSTEM_LAB_KB_PARTS || {};
(() => {
  'use strict';
  const { get } = window.SYSTEM_LAB_KB_SOURCE;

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

  window.SYSTEM_LAB_KB_PARTS.aiProduct = {
    id: 'aip',
    icon: '🚀',
    title: 'AI Product Building',
    tag: 'AI-продукт',
    color: 'rose',
    desc: 'Где AI действительно даёт ценность, как собрать MVP AI-продукта, спроектировать UX доверия и запустить фичу в прод с устойчивой юнит-экономикой.',
    groups: [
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
