/* Раздел 1. Основы профессии и процесса */
window.SYSTEM_LAB_KB_PARTS = window.SYSTEM_LAB_KB_PARTS || {};
(() => {
  'use strict';
  const { get } = window.SYSTEM_LAB_KB_SOURCE;

  window.SYSTEM_LAB_KB_PARTS.profession = {
    id: 'prof',
    icon: '🧭',
    title: 'Основы профессии и процесса',
    tag: 'старт',
    color: 'teal',
    desc: 'Кто такой системный аналитик, какие артефакты он создаёт и как встраивается в процесс разработки: Agile, Scrum, Kanban и Waterfall, приёмка, релиз и эксплуатация.',
    groups: [
      {
        id: 'prof-role',
        title: 'Роль системного аналитика и артефакты',
        desc: 'Зачем нужен аналитик, чем он отличается от бизнес-аналитика и разработчика, какие артефакты остаются после каждого этапа и почему работа не заканчивается согласованием требований.',
        topics: [
          get('1-1'),
          get('sa-lifecycle')
        ]
      },
      {
        id: 'prof-process',
        title: 'Agile, Scrum, Kanban, Waterfall и путь до эксплуатации',
        desc: 'Как организована работа команды, откуда берутся требования; приёмка и UAT, CI/CD и выпуск, наблюдаемость и работа с инцидентами.',
        topics: [
          get('1-2'),
          get('delivery-acceptance'),
          get('delivery-release'),
          get('delivery-ops')
        ]
      }
    ]
  };
})();
