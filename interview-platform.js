(() => {
  'use strict';
  const views = [
    { id: 'questions', label: 'Вопросы и ответы' },
    { id: 'knowledge', label: 'База знаний' },
    { id: 'practice', label: 'Тренировка' }
  ];
  const readView = () => {
    const requested = new URLSearchParams(location.search).get('view');
    return views.some(view => view.id === requested) ? requested : 'questions';
  };
  window.SystemLabInterviewPlatform = ({ layout, modules, lessons, escape, url }) => {
    const core = window.SystemLabInterviewCore || [];
    const viewHref = id => id === 'questions' ? 'index.html' : 'index.html?view=' + id;
    layout('<div class="interview-platform"><nav class="platform-nav" aria-label="Подготовка к собеседованию">'
      + views.map(view => '<a href="' + viewHref(view.id) + '" data-platform-view="' + view.id + '">' + view.label + '</a>').join('')
      + '<a class="platform-progress" href="index.html?view=progress">Мой прогресс</a></nav>'
      + views.map(view => '<div id="platform-' + view.id + '" class="platform-panel" hidden></div>').join('')
      + '</div>');
    const shell = document.querySelector('.interview-platform');
    const initialized = new Set();
    function show(id, focus = false) {
      const current = views.find(view => view.id === id);
      if (!current) return;
      const mount = shell.querySelector('#platform-' + id);
      for (const panel of shell.querySelectorAll('.platform-panel')) panel.hidden = panel !== mount;
      for (const link of shell.querySelectorAll('[data-platform-view]')) {
        if (link.dataset.platformView === id) link.setAttribute('aria-current', 'page');
        else link.removeAttribute('aria-current');
      }
      document.title = (id === 'questions' ? 'Собеседование системного аналитика' : current.label) + ' · System Lab';
      if (!initialized.has(id)) {
        if (id === 'questions') {
          window.SystemLabInterviewGuide({layout: html => { mount.innerHTML = html; }, modules, lessons, escape, url});
        } else if (id === 'knowledge' && window.SystemLabKnowledge) {
          window.SystemLabKnowledge({mount, modules, lessons, escape, url});
        } else if (id === 'practice' && window.SystemLabPractice) {
          window.SystemLabPractice({mount, core, modules, escape});
        } else {
          mount.textContent = 'Раздел не загрузился. Обнови страницу или вернись к вопросам.';
        }
        initialized.add(id);
      }
      if (focus) {
        const heading = mount.querySelector('h1,h2');
        if (heading) {
          heading.tabIndex = -1;
          heading.focus({preventScroll: true});
        }
        window.scrollTo({top: 0, behavior: 'instant'});
      }
    }
    shell.addEventListener('click', event => {
      const link = event.target.closest('[data-platform-view]');
      if (!link || !shell.contains(link) || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const id = link.dataset.platformView;
      if (id === readView() && !location.hash) return;
      const target = new URL(location.href);
      target.search = id === 'questions' ? '' : '?view=' + id;
      target.hash = '';
      if (target.href !== location.href) {
        try {
          history.pushState(null, '', target);
        } catch {
          location.href = viewHref(id);
          return;
        }
      }
      selected = id;
      show(id, true);
    });
    let selected = readView();
    window.addEventListener('popstate', () => {
      const next = readView();
      if (next !== selected) show(next);
      selected = next;
    });
    show(selected);
  };
})();
