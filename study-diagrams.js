window.SystemLabDiagrams=(()=>{
 const svg=(name,height,body)=>`<div class="diagram-scroll" role="region" aria-label="${name}, схема с горизонтальной прокруткой" tabindex="0"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 760 ${height}" width="760" height="${height}" role="img" aria-label="${name}"><defs><marker id="${name.replace(/\W/g,'')}-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs><g class="diagram-ink" font-family="system-ui,sans-serif" font-size="14">${body}</g></svg></div>`;
 const box=(x,y,w,h,label)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" class="diagram-node"/><text x="${x+w/2}" y="${y+h/2+5}" text-anchor="middle">${label}</text>`;
 const path=(name,d,dashed=false)=>`<path d="${d}" fill="none" stroke="currentColor" stroke-width="1.5" ${dashed?'stroke-dasharray="6 5"':''} ${name==='BPMN'&&dashed?'marker-start="url(#bpmn-origin)"':''} marker-end="url(#${name==='BPMN'&&dashed?'bpmn-message':name.replace(/\W/g,'')+'-arrow'})"/>`;
 const bpmn=svg('BPMN',350,`
 <defs><marker id="bpmn-origin" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6"><circle cx="5" cy="5" r="3.5" fill="var(--surface,#fff)" stroke="currentColor"/></marker><marker id="bpmn-message" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto"><path d="M1 1L9 5L1 9Z" fill="var(--surface,#fff)" stroke="currentColor"/></marker></defs>
 <rect x="12" y="12" width="736" height="110" class="diagram-boundary"/><text x="28" y="38">Клиент</text>
 ${box(165,53,180,46,'Отправить заявку')}${box(490,53,190,46,'Получить номер')}${path('BPMN','M345 76H490')}
 <rect x="12" y="180" width="736" height="126" class="diagram-boundary"/><text x="28" y="204">Сервис заявок</text>
 <circle cx="105" cy="250" r="18" class="diagram-node"/><path d="M95 244H115V256H95z M95 244L105 251L115 244" fill="none" stroke="currentColor"/>
 ${box(185,226,180,48,'Сохранить заявку')}${box(445,226,185,48,'Отправить номер')}
 <circle cx="700" cy="250" r="18" class="diagram-node" stroke-width="3"/>
 ${path('BPMN','M123 250H185')}${path('BPMN','M365 250H445')}${path('BPMN','M630 250H682')}
 ${path('BPMN','M255 99V145H158V216H105V230',true)}<text x="270" y="148">заявка</text>
 ${path('BPMN','M538 226V165H585V101',true)}<text x="595" y="164">номер заявки</text>
 <text x="25" y="337" class="diagram-muted">Сплошная линия — ход своего процесса; пунктир — сообщение между пулами.</text>`);
 const actor=(x,y,label)=>`<circle cx="${x}" cy="${y}" r="11" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M${x} ${y+11}v28m-18-19h36m-18 19-16 21m16-21 16 21" fill="none" stroke="currentColor" stroke-width="1.6"/><text x="${x}" y="${y+83}" text-anchor="middle">${label}</text>`;
 const usecase=svg('UseCase',380,`
 <rect x="180" y="20" width="400" height="335" class="diagram-boundary"/><text x="380" y="48" text-anchor="middle">Система заявок</text>
 ${actor(75,140,'Клиент')}${actor(680,140,'Оператор')}
 <ellipse cx="380" cy="100" rx="155" ry="34" class="diagram-node"/><text x="380" y="105" text-anchor="middle">Подать заявку</text>
 <ellipse cx="380" cy="190" rx="155" ry="34" class="diagram-node"/><text x="380" y="195" text-anchor="middle">Посмотреть свою заявку</text>
 <ellipse cx="380" cy="280" rx="155" ry="34" class="diagram-node"/><text x="380" y="285" text-anchor="middle">Принять заявку в работу</text>
 <path d="M95 150L225 100M95 160L225 190M660 158L535 280" stroke="currentColor" fill="none" stroke-width="1.5"/>`);
 const sequence=svg('Sequence',650,`
 ${box(20,14,150,42,'Клиент')}${box(298,14,155,42,'API заявок')}${box(580,14,155,42,'БД')}
 <path d="M95 56V620M375 56V620M657 56V620" stroke="currentColor" stroke-dasharray="5 5" opacity=".5"/>
 ${path('Sequence','M95 100H375')}<text x="230" y="88" text-anchor="middle">POST, key=k1</text>
 ${path('Sequence','M375 155H657')}<text x="515" y="143" text-anchor="middle">Создать заявку + ключ атомарно</text>
 ${path('Sequence','M657 205H375',true)}<text x="515" y="193" text-anchor="middle">COMMIT, id=42</text>
 <rect x="30" y="235" width="695" height="360" class="diagram-boundary"/><text x="44" y="255">alt [ответ доставлен]</text>
 ${path('Sequence','M375 290H95',true)}<text x="230" y="278" text-anchor="middle">201, id=42</text>
 <path d="M30 325H725" stroke="currentColor" stroke-dasharray="5 5"/><text x="44" y="348">[ответ потерян в сети]</text>
 ${path('Sequence','M375 375H155',true)}<path d="M144 368L156 381M156 368L144 381" stroke="currentColor" stroke-width="2"/><text x="240" y="367" text-anchor="middle">201, id=42</text>
 ${path('Sequence','M95 425H375')}<text x="230" y="413" text-anchor="middle">Повтор POST, тот же k1</text>
 ${path('Sequence','M375 468H657')}<text x="515" y="456" text-anchor="middle">Найти результат по k1</text>
 ${path('Sequence','M657 510H375',true)}<text x="515" y="498" text-anchor="middle">Сохранённый id=42</text>
 ${path('Sequence','M375 560H95',true)}<text x="230" y="548" text-anchor="middle">Прежний результат, id=42</text>`);
 const source={
 bpmn:`Процесс описывает только успешный путь. Клиент и сервис — отдельные пулы: между ними сообщения, внутри — sequence flow. В рабочей модели отдельно добавляют ошибки валидации и тайм-аут ожидания номера.`,
 usecase:`Use Case Diagram показывает, кто пользуется системой и какие цели доступны. Линии — связи участника с возможностью, а не порядок действий. «Посмотреть свою заявку» проверяет право владельца; подробный сценарий и ошибки описываются отдельно.`,
 sequence:`Сервис сохраняет заявку и ключ операции до ответа. Если ответ потерян, клиент повторяет то же намерение с тем же ключом и получает прежний результат. Условие: резервирование ключа и создание защищены от гонки; срок хранения ключа согласован.`
 };
 function render(){return `<section class="diagram-examples"><h2>Три диаграммы одного проекта</h2><p>Сервис приёма заявок: процесс, участники и обмен сообщениями.</p>${[['bpmn','BPMN · приём заявки',bpmn],['usecase','Use Case Diagram · возможности системы',usecase],['sequence','Sequence Diagram · ответ потерян',sequence]].map(([id,title,diagram])=>`<details class="diagram-example"><summary>${title}</summary>${diagram}<p>${source[id]}</p></details>`).join('')}</section>`;}
 return {render};
})();
