/* Источник: roadmap-sistemniy-analitik_2.html — Senior SA Roadmap 2025 */
window.SYSTEM_LAB_ROADMAP=(()=>{
const D = {
kafka:`<div class="dg">
<svg viewBox="0 0 760 190" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-height:200px">
  <defs><style>.kl{font:12px sans-serif;fill:#1a2332;text-anchor:middle}.ks{font:11px sans-serif;fill:#60748a;text-anchor:middle}.kb{font:11px 'JetBrains Mono',monospace;fill:#007a6e;text-anchor:middle}</style></defs>
  <!-- Producer -->
  <rect x="4" y="60" width="90" height="70" rx="8" fill="#e0f7f5" stroke="#00b4a2" stroke-width="1.5"/>
  <text class="kl" x="49" y="90" font-weight="700" fill="#00796b">Producer</text>
  <text class="ks" x="49" y="107">публикует</text><text class="ks" x="49" y="120">события</text>
  <!-- Arrow P→T -->
  <line x1="94" y1="95" x2="138" y2="95" stroke="#00b4a2" stroke-width="1.5" marker-end="url(#ka)"/>
  <!-- Broker box -->
  <rect x="140" y="10" width="310" height="170" rx="10" fill="#f7fbff" stroke="#94a3b8" stroke-width="1"/>
  <text class="kl" x="295" y="30" font-weight="700" fill="#3b82f6" font-size="13">Kafka Broker</text>
  <!-- Topic -->
  <rect x="155" y="40" width="280" height="30" rx="5" fill="#dbeafe" stroke="#93c5fd"/>
  <text class="kb" x="295" y="60">Topic: "payment-events"</text>
  <!-- Partitions -->
  <rect x="155" y="80" width="280" height="24" rx="4" fill="#e0f7f5" stroke="#6ee7b7"/>
  <text class="ks" x="295" y="96">P0: [0]→[1]→[2]→[3]→[4] offset</text>
  <rect x="155" y="110" width="280" height="24" rx="4" fill="#e0f7f5" stroke="#6ee7b7"/>
  <text class="ks" x="295" y="126">P1: [0]→[1]→[2]→[3]→[4] offset</text>
  <rect x="155" y="140" width="280" height="24" rx="4" fill="#fef3c7" stroke="#fcd34d"/>
  <text class="ks" x="295" y="156">P2: [0]→[1]→[2]  (lag=0 ✓)</text>
  <!-- Arrow B→CG -->
  <line x1="450" y1="75" x2="494" y2="60" stroke="#00b4a2" stroke-width="1.5" marker-end="url(#ka)"/>
  <line x1="450" y1="120" x2="494" y2="135" stroke="#f59e0b" stroke-width="1.5" marker-end="url(#ko)"/>
  <!-- Consumer Group A -->
  <rect x="496" y="30" width="130" height="65" rx="8" fill="#e0f7f5" stroke="#00b4a2" stroke-width="1.5"/>
  <text class="kl" x="561" y="50" font-weight="700" fill="#00796b">Group A</text>
  <text class="ks" x="561" y="66">Consumer 1 → P0</text>
  <text class="ks" x="561" y="80">Consumer 2 → P1,P2</text>
  <!-- Consumer Group B -->
  <rect x="496" y="110" width="130" height="55" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
  <text class="kl" x="561" y="130" font-weight="700" fill="#92400e">Group B</text>
  <text class="ks" x="561" y="148">Analytics svc</text>
  <text class="ks" x="561" y="158" font-size="10">читает независимо ↗</text>
  <defs>
    <marker id="ka" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1L8,5L1,9" fill="none" stroke="#00b4a2" stroke-width="1.5"/></marker>
    <marker id="ko" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1L8,5L1,9" fill="none" stroke="#f59e0b" stroke-width="1.5"/></marker>
  </defs>
</svg>
<div class="dg-caption">Обе consumer group читают один топик независимо, каждая со своим offset. Сообщения не удаляются после чтения!</div>
</div>`,

rabbit:`<div class="dg">
<svg viewBox="0 0 760 200" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-height:210px">
  <defs><style>.rl{font:12px sans-serif;fill:#1a2332;text-anchor:middle}.rs{font:11px sans-serif;fill:#60748a;text-anchor:middle}.rm{font:10px 'JetBrains Mono',monospace;fill:#5b21b6;text-anchor:middle}</style>
    <marker id="ra" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1L8,5L1,9" fill="none" stroke="#7c3aed" stroke-width="1.5"/></marker>
    <marker id="rd" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1L8,5L1,9" fill="none" stroke="#e53e3e" stroke-width="1.5"/></marker>
  </defs>
  <!-- Producer -->
  <rect x="4" y="80" width="80" height="40" rx="7" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text class="rl" x="44" y="97" font-weight="700" fill="#5b21b6">Producer</text>
  <text class="rs" x="44" y="111">publishes</text>
  <!-- Exchange box -->
  <rect x="120" y="50" width="110" height="100" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text class="rl" x="175" y="72" font-weight="700" fill="#5b21b6">Exchange</text>
  <text class="rm" x="175" y="89">Topic type</text>
  <text class="rs" x="175" y="106">routing key:</text>
  <text class="rm" x="175" y="120">payment.#</text>
  <text class="rm" x="175" y="136">order.paid</text>
  <!-- Queues -->
  <rect x="306" y="30" width="120" height="40" rx="7" fill="#e0f7f5" stroke="#00b4a2" stroke-width="1.5"/>
  <text class="rl" x="366" y="47" font-weight="700" fill="#00796b">notify.queue</text>
  <text class="rs" x="366" y="62">✉ смс + push</text>
  <rect x="306" y="90" width="120" height="40" rx="7" fill="#e0f7f5" stroke="#00b4a2" stroke-width="1.5"/>
  <text class="rl" x="366" y="107" font-weight="700" fill="#00796b">audit.queue</text>
  <text class="rs" x="366" y="122">📝 лог событий</text>
  <rect x="306" y="150" width="120" height="40" rx="7" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
  <text class="rl" x="366" y="167" font-weight="700" fill="#92400e">DLQ</text>
  <text class="rs" x="366" y="182">❌ ошибки / retry</text>
  <!-- Consumers -->
  <rect x="500" y="37" width="80" height="26" rx="5" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text class="rs" x="540" y="54">Notification svc</text>
  <rect x="500" y="97" width="80" height="26" rx="5" fill="#ecfdf5" stroke="#6ee7b7"/>
  <text class="rs" x="540" y="114">Audit svc</text>
  <rect x="500" y="157" width="80" height="26" rx="5" fill="#fef1f3" stroke="#fca5a5"/>
  <text class="rs" x="540" y="174" fill="#9f1239">Retry worker</text>
  <!-- Arrows -->
  <line x1="84" y1="100" x2="118" y2="100" stroke="#7c3aed" stroke-width="1.5" marker-end="url(#ra)"/>
  <line x1="230" y1="80" x2="304" y2="52" stroke="#7c3aed" stroke-width="1" marker-end="url(#ra)"/>
  <line x1="230" y1="100" x2="304" y2="110" stroke="#7c3aed" stroke-width="1" marker-end="url(#ra)"/>
  <line x1="230" y1="120" x2="304" y2="168" stroke="#e53e3e" stroke-width="1" stroke-dasharray="4,2" marker-end="url(#rd)"/>
  <line x1="426" y1="50" x2="498" y2="50" stroke="#00b4a2" stroke-width="1" marker-end="url(#ra)"/>
  <line x1="426" y1="110" x2="498" y2="110" stroke="#00b4a2" stroke-width="1" marker-end="url(#ra)"/>
  <line x1="426" y1="170" x2="498" y2="170" stroke="#e53e3e" stroke-width="1" marker-end="url(#ra)"/>
  <!-- Label -->
  <text class="rs" x="266" y="190" fill="#e53e3e">при ошибке →</text>
</svg>
<div class="dg-caption">RabbitMQ: Producer → Exchange (маршрутизация по routing key) → Queues → Consumers. DLQ принимает необработанные сообщения.</div>
</div>`,

cbStates:`<div class="dg">
<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-height:150px">
  <defs>
    <marker id="ca" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1L8,5L1,9" fill="none" stroke="#475569" stroke-width="1.5"/></marker>
  </defs>
  <circle cx="90" cy="70" r="52" fill="#ecfdf5" stroke="#10b981" stroke-width="2"/>
  <text style="font:13px sans-serif;fill:#064e3b;text-anchor:middle;font-weight:700" x="90" y="63">CLOSED</text>
  <text style="font:11px sans-serif;fill:#065f52;text-anchor:middle" x="90" y="80">запросы</text>
  <text style="font:11px sans-serif;fill:#065f52;text-anchor:middle" x="90" y="93">проходят ✓</text>
  <circle cx="340" cy="70" r="52" fill="#fff1f2" stroke="#f43f5e" stroke-width="2"/>
  <text style="font:13px sans-serif;fill:#881337;text-anchor:middle;font-weight:700" x="340" y="63">OPEN</text>
  <text style="font:11px sans-serif;fill:#9f1239;text-anchor:middle" x="340" y="80">блокировка</text>
  <text style="font:11px sans-serif;fill:#9f1239;text-anchor:middle" x="340" y="93">быстрый fail ✗</text>
  <circle cx="590" cy="70" r="52" fill="#fef3c7" stroke="#f59e0b" stroke-width="2"/>
  <text style="font:13px sans-serif;fill:#78350f;text-anchor:middle;font-weight:700" x="590" y="63">HALF</text>
  <text style="font:13px sans-serif;fill:#78350f;text-anchor:middle;font-weight:700" x="590" y="76">OPEN</text>
  <text style="font:11px sans-serif;fill:#92400e;text-anchor:middle" x="590" y="93">пробный ⚡</text>
  <!-- Arrows -->
  <path d="M 142,52 Q 200,14 288,52" fill="none" stroke="#f43f5e" stroke-width="1.5" marker-end="url(#ca)"/>
  <text style="font:10px sans-serif;fill:#f43f5e;text-anchor:middle" x="215" y="14">N ошибок подряд</text>
  <path d="M 392,52 Q 450,14 538,52" fill="none" stroke="#f59e0b" stroke-width="1.5" marker-end="url(#ca)"/>
  <text style="font:10px sans-serif;fill:#d97706;text-anchor:middle" x="465" y="14">timeout истёк</text>
  <path d="M 548,90 Q 490,128 382,90" fill="none" stroke="#10b981" stroke-width="1.5" marker-end="url(#ca)"/>
  <text style="font:10px sans-serif;fill:#059669;text-anchor:middle" x="464" y="128">успех → исцелён</text>
  <path d="M 538,62 Q 455,22 395,60" fill="none" stroke="#f43f5e" stroke-width="1" stroke-dasharray="4,2" marker-end="url(#ca)"/>
  <text style="font:9px sans-serif;fill:#f43f5e;text-anchor:middle" x="467" y="38">провал → снова</text>
</svg>
<div class="dg-caption">Circuit Breaker защищает от каскадного отказа: при N ошибках блокирует запросы, даёт сервису время восстановиться, затем пробует снова</div>
</div>`,

eventSourcing:`<div class="dg">
<svg viewBox="0 0 760 160" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-height:170px">
  <defs>
    <marker id="ea" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1L8,5L1,9" fill="none" stroke="#3b82f6" stroke-width="1.5"/></marker>
  </defs>
  <!-- Timeline bar -->
  <line x1="30" y1="80" x2="720" y2="80" stroke="#94a3b8" stroke-width="2"/>
  <!-- Events -->
  <g>
    <circle cx="100" cy="80" r="16" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
    <text style="font:10px sans-serif;fill:#1e40af;text-anchor:middle;font-weight:700" x="100" y="84">E1</text>
    <text style="font:11px sans-serif;fill:#1a2332;text-anchor:middle" x="100" y="112">Создан</text>
    <text style="font:10px sans-serif;fill:#60748a;text-anchor:middle" x="100" y="125">займ #777</text>
  </g>
  <g>
    <circle cx="230" cy="80" r="16" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
    <text style="font:10px sans-serif;fill:#14532d;text-anchor:middle;font-weight:700" x="230" y="84">E2</text>
    <text style="font:11px sans-serif;fill:#1a2332;text-anchor:middle" x="230" y="112">Платёж</text>
    <text style="font:10px sans-serif;fill:#60748a;text-anchor:middle" x="230" y="125">5 000 ₽</text>
  </g>
  <g>
    <circle cx="360" cy="80" r="16" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <text style="font:10px sans-serif;fill:#78350f;text-anchor:middle;font-weight:700" x="360" y="84">E3</text>
    <text style="font:11px sans-serif;fill:#1a2332;text-anchor:middle" x="360" y="112">Просрочка</text>
    <text style="font:10px sans-serif;fill:#60748a;text-anchor:middle" x="360" y="125">30 дней</text>
  </g>
  <g>
    <circle cx="490" cy="80" r="16" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
    <text style="font:10px sans-serif;fill:#4c1d95;text-anchor:middle;font-weight:700" x="490" y="84">E4</text>
    <text style="font:11px sans-serif;fill:#1a2332;text-anchor:middle" x="490" y="112">Звонок</text>
    <text style="font:10px sans-serif;fill:#60748a;text-anchor:middle" x="490" y="125">обещание</text>
  </g>
  <g>
    <circle cx="620" cy="80" r="16" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
    <text style="font:10px sans-serif;fill:#064e3b;text-anchor:middle;font-weight:700" x="620" y="84">E5</text>
    <text style="font:11px sans-serif;fill:#1a2332;text-anchor:middle" x="620" y="112">Закрыт</text>
    <text style="font:10px sans-serif;fill:#60748a;text-anchor:middle" x="620" y="125">долг = 0</text>
  </g>
  <!-- Current state derivation -->
  <rect x="30" y="25" width="720" height="20" rx="4" fill="#eff6ff" stroke="#93c5fd"/>
  <text style="font:11px sans-serif;fill:#1e40af;text-anchor:middle" x="375" y="39">Event Log (immutable) → применяя все события получаем текущее состояние в любой момент времени</text>
</svg>
<div class="dg-caption">Event Sourcing: вместо хранения текущего состояния, храним ВСЕ события. Можно воспроизвести историю и «перемотать» к любому моменту.</div>
</div>`,

dbComparison:`<div class="dg">
<svg viewBox="0 0 760 200" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-height:210px">
  <defs><style>.dl{font:12px sans-serif;fill:#1a2332;text-anchor:middle;font-weight:700}.ds{font:10px sans-serif;fill:#60748a;text-anchor:middle}</style></defs>
  <!-- Boxes -->
  <rect x="4" y="20" width="105" height="80" rx="8" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.5"/>
  <text class="dl" x="56" y="50" fill="#1e40af">PostgreSQL</text>
  <text class="ds" x="56" y="65">ACID ✓</text>
  <text class="ds" x="56" y="78">SQL + JOIN</text>
  <text class="ds" x="56" y="91">деньги / займы</text>
  <rect x="120" y="20" width="105" height="80" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text class="dl" x="172" y="50" fill="#15803d">MongoDB</text>
  <text class="ds" x="172" y="65">гибкая схема</text>
  <text class="ds" x="172" y="78">документы JSON</text>
  <text class="ds" x="172" y="91">логи, профили</text>
  <rect x="236" y="20" width="105" height="80" rx="8" fill="#fff1f2" stroke="#f43f5e" stroke-width="1.5"/>
  <text class="dl" x="288" y="50" fill="#be123c">Redis</text>
  <text class="ds" x="288" y="65">in-memory</text>
  <text class="ds" x="288" y="78">кэш, сессии</text>
  <text class="ds" x="288" y="91">pub/sub</text>
  <rect x="352" y="20" width="105" height="80" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
  <text class="dl" x="404" y="50" fill="#92400e">Cassandra</text>
  <text class="ds" x="404" y="65">wide-column</text>
  <text class="ds" x="404" y="78">write-heavy</text>
  <text class="ds" x="404" y="91">телеметрия</text>
  <rect x="468" y="20" width="105" height="80" rx="8" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>
  <text class="dl" x="520" y="50" fill="#5b21b6">Elasticsearch</text>
  <text class="ds" x="520" y="65">inverted index</text>
  <text class="ds" x="520" y="78">full-text search</text>
  <text class="ds" x="520" y="91">логи / поиск</text>
  <rect x="584" y="20" width="105" height="80" rx="8" fill="#e0f7f5" stroke="#00b4a2" stroke-width="1.5"/>
  <text class="dl" x="636" y="50" fill="#00796b">ClickHouse</text>
  <text class="ds" x="636" y="65">columnar</text>
  <text class="ds" x="636" y="78">OLAP / аналитика</text>
  <text class="ds" x="636" y="91">миллиарды строк</text>
  <!-- Labels row -->
  <rect x="4" y="120" width="340" height="35" rx="6" fill="#eff6ff"/>
  <text style="font:11px sans-serif;fill:#1e40af;text-anchor:middle" x="174" y="136">← OLTP (транзакции, текущие данные)</text>
  <text style="font:10px sans-serif;fill:#3b82f6;text-anchor:middle" x="174" y="148">строгая консистентность, ACID</text>
  <rect x="356" y="120" width="333" height="35" rx="6" fill="#f5f3ff"/>
  <text style="font:11px sans-serif;fill:#5b21b6;text-anchor:middle" x="522" y="136">OLAP (аналитика, агрегации) →</text>
  <text style="font:10px sans-serif;fill:#7c3aed;text-anchor:middle" x="522" y="148">eventual consistency, масштабируемость</text>
  <!-- Fintech hint -->
  <rect x="4" y="168" width="685" height="26" rx="5" fill="#fff8e1"/>
  <text style="font:11px sans-serif;fill:#78350f;text-anchor:middle" x="346" y="184">🏦 Финтех: PostgreSQL — деньги. Redis — кэш горячих данных. Kafka + ClickHouse — аналитика. Elasticsearch — поиск по логам.</text>
</svg>
</div>`,

ragArch:`<div class="dg">
<svg viewBox="0 0 760 190" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-height:200px">
  <defs>
    <marker id="raa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1L8,5L1,9" fill="none" stroke="#8b5cf6" stroke-width="1.5"/></marker>
    <style>.rl2{font:12px sans-serif;fill:#1a2332;text-anchor:middle}.rs2{font:10px sans-serif;fill:#60748a;text-anchor:middle}</style>
  </defs>
  <!-- User query -->
  <rect x="4" y="75" width="90" height="40" rx="7" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>
  <text class="rl2" x="49" y="91" font-weight="700" fill="#5b21b6">Вопрос</text>
  <text class="rs2" x="49" y="107">пользователя</text>
  <!-- Embeddings -->
  <rect x="140" y="55" width="110" height="80" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text class="rl2" x="195" y="80" font-weight="700" fill="#5b21b6">Embedding</text>
  <text class="rs2" x="195" y="95">модель</text>
  <text class="rs2" x="195" y="110">вопрос →</text>
  <text class="rs2" x="195" y="122">[0.2, -0.8...]</text>
  <!-- Vector DB -->
  <rect x="306" y="40" width="120" height="110" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text class="rl2" x="366" y="65" font-weight="700" fill="#5b21b6">Vector DB</text>
  <text class="rs2" x="366" y="82">Pinecone / Chroma</text>
  <text class="rs2" x="366" y="97">semantic search</text>
  <text class="rs2" x="366" y="112">Top-K похожих</text>
  <text class="rs2" x="366" y="127">документов</text>
  <!-- LLM -->
  <rect x="490" y="40" width="120" height="110" rx="8" fill="#f0fdf4" stroke="#10b981" stroke-width="1.5"/>
  <text class="rl2" x="550" y="65" font-weight="700" fill="#059669">LLM</text>
  <text class="rs2" x="550" y="82">Claude / GPT-4</text>
  <text class="rs2" x="550" y="97">контекст =</text>
  <text class="rs2" x="550" y="112">вопрос +</text>
  <text class="rs2" x="550" y="127">документы</text>
  <!-- Answer -->
  <rect x="672" y="75" width="84" height="40" rx="7" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text class="rl2" x="714" y="91" font-weight="700" fill="#059669">Ответ</text>
  <text class="rs2" x="714" y="107">с источниками</text>
  <!-- Arrows -->
  <line x1="94" y1="95" x2="138" y2="95" stroke="#8b5cf6" stroke-width="1.5" marker-end="url(#raa)"/>
  <line x1="250" y1="95" x2="304" y2="95" stroke="#8b5cf6" stroke-width="1.5" marker-end="url(#raa)"/>
  <line x1="426" y1="95" x2="488" y2="95" stroke="#8b5cf6" stroke-width="1.5" marker-end="url(#raa)"/>
  <line x1="610" y1="95" x2="670" y2="95" stroke="#10b981" stroke-width="1.5" marker-end="url(#raa)"/>
  <!-- Docs note -->
  <rect x="306" y="162" width="120" height="20" rx="4" fill="#fef3c7"/>
  <text class="rs2" x="366" y="175" fill="#92400e">база знаний: PDF, MD, TXT</text>
</svg>
<div class="dg-caption">RAG (Retrieval Augmented Generation): LLM не «знает» ваши данные — мы ищем релевантные документы и даём их в контекст. Нет галлюцинаций на ваших данных.</div>
</div>`,

agentLoop:`<div class="dg">
<svg viewBox="0 0 760 200" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-height:210px">
  <defs>
    <marker id="ala" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1L8,5L1,9" fill="none" stroke="#6366f1" stroke-width="1.5"/></marker>
    <style>.al{font:12px sans-serif;fill:#1a2332;text-anchor:middle;font-weight:700}.as{font:10px sans-serif;fill:#60748a;text-anchor:middle}</style>
  </defs>
  <!-- Agent core center -->
  <ellipse cx="380" cy="100" rx="70" ry="50" fill="#e0e7ff" stroke="#6366f1" stroke-width="2"/>
  <text class="al" x="380" y="88" fill="#3730a3">AI Agent</text>
  <text class="as" x="380" y="103">LLM Core</text>
  <text class="as" x="380" y="116">Reasoning</text>
  <!-- Perception -->
  <rect x="10" y="75" width="100" height="50" rx="7" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>
  <text class="al" x="60" y="97" fill="#5b21b6">Восприятие</text>
  <text class="as" x="60" y="112">сенсоры, API</text>
  <!-- Memory -->
  <rect x="290" y="10" width="180" height="40" rx="7" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
  <text class="al" x="380" y="27" fill="#92400e">Память</text>
  <text class="as" x="380" y="42">кратко: контекст | долго: vector DB</text>
  <!-- Tools -->
  <rect x="600" y="30" width="155" height="140" rx="8" fill="#f0fdf4" stroke="#10b981" stroke-width="1.5"/>
  <text class="al" x="677" y="52" fill="#059669">Инструменты</text>
  <text class="as" x="677" y="68">🔍 веб-поиск</text>
  <text class="as" x="677" y="82">💾 чтение файлов</text>
  <text class="as" x="677" y="96">📡 вызов API</text>
  <text class="as" x="677" y="110">🐍 выполнение кода</text>
  <text class="as" x="677" y="124">📊 работа с БД</text>
  <text class="as" x="677" y="138">✉ отправка email</text>
  <!-- Action -->
  <rect x="10" y="135" width="100" height="40" rx="7" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5"/>
  <text class="al" x="60" y="153" fill="#059669">Действие</text>
  <text class="as" x="60" y="166">результат</text>
  <!-- Arrows -->
  <line x1="110" y1="97" x2="308" y2="98" stroke="#6366f1" stroke-width="1.5" marker-end="url(#ala)"/>
  <line x1="380" y1="50" x2="380" y2="52" stroke="#f59e0b" stroke-width="1.5" marker-end="url(#ala)"/>
  <line x1="450" y1="98" x2="598" y2="98" stroke="#10b981" stroke-width="1.5" marker-end="url(#ala)"/>
  <line x1="60" y1="125" x2="60" y2="133" stroke="#10b981" stroke-width="1.5" marker-end="url(#ala)"/>
  <!-- Feedback loop label -->
  <text class="as" x="187" y="72" fill="#6366f1">план → инструмент →</text>
  <text class="as" x="187" y="85" fill="#6366f1">результат → анализ →</text>
</svg>
<div class="dg-caption">AI Agent — не просто LLM. Это LLM + инструменты + память + петля планирование/действие/наблюдение. Агент сам решает что делать дальше.</div>
</div>`,

outbox:`<div class="dg">
<svg viewBox="0 0 760 170" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-height:180px">
  <defs>
    <marker id="oa" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1L8,5L1,9" fill="none" stroke="#00b4a2" stroke-width="1.5"/></marker>
    <style>.ol{font:11px sans-serif;fill:#1a2332;text-anchor:middle}.os{font:10px sans-serif;fill:#60748a;text-anchor:middle}</style>
  </defs>
  <!-- Transaction box -->
  <rect x="4" y="20" width="210" height="120" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5" stroke-dasharray="6,3"/>
  <text style="font:11px sans-serif;fill:#1e40af;font-weight:700" x="12" y="38">Одна транзакция</text>
  <rect x="14" y="45" width="185" height="35" rx="5" fill="#dbeafe" stroke="#93c5fd"/>
  <text class="ol" x="106" y="60">Запись в loans</text>
  <text class="os" x="106" y="73">INSERT INTO loans (...)</text>
  <rect x="14" y="88" width="185" height="35" rx="5" fill="#dbeafe" stroke="#93c5fd"/>
  <text class="ol" x="106" y="103">Запись в outbox</text>
  <text class="os" x="106" y="116">event_type: LOAN_CREATED</text>
  <!-- Outbox Poller -->
  <rect x="275" y="55" width="140" height="55" rx="8" fill="#e0f7f5" stroke="#00b4a2" stroke-width="1.5"/>
  <text class="ol" x="345" y="77" font-weight="700" fill="#00796b">Outbox Poller</text>
  <text class="os" x="345" y="92">читает outbox</text>
  <text class="os" x="345" y="104">каждые N сек</text>
  <!-- Kafka -->
  <rect x="480" y="40" width="100" height="85" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
  <text class="ol" x="530" y="62" font-weight="700" fill="#92400e">Kafka</text>
  <text class="os" x="530" y="78">publish</text>
  <text class="os" x="530" y="93">event</text>
  <text class="os" x="530" y="108">mark outbox</text>
  <text class="os" x="530" y="120">as published</text>
  <!-- Consumers -->
  <rect x="650" y="40" width="104" height="85" rx="8" fill="#f5f3ff" stroke="#8b5cf6" stroke-width="1.5"/>
  <text class="ol" x="702" y="62" font-weight="700" fill="#5b21b6">Consumers</text>
  <text class="os" x="702" y="78">notification</text>
  <text class="os" x="702" y="93">scoring</text>
  <text class="os" x="702" y="108">analytics</text>
  <!-- Arrows -->
  <line x1="214" y1="106" x2="273" y2="85" stroke="#00b4a2" stroke-width="1.5" marker-end="url(#oa)"/>
  <line x1="415" y1="82" x2="478" y2="82" stroke="#f59e0b" stroke-width="1.5" marker-end="url(#oa)"/>
  <line x1="580" y1="82" x2="648" y2="82" stroke="#8b5cf6" stroke-width="1.5" marker-end="url(#oa)"/>
  <!-- Problem label -->
  <text style="font:10px sans-serif;fill:#e53e3e;text-anchor:middle" x="106" y="155">без Outbox: записал в БД, упал → событие потеряно ❌</text>
  <text style="font:10px sans-serif;fill:#059669;text-anchor:middle" x="500" y="155">с Outbox: атомарно → poller найдёт и опубликует ✓</text>
</svg>
</div>`,

mlPipeline:`<div class="dg">
<svg viewBox="0 0 760 130" width="100%" xmlns="http://www.w3.org/2000/svg" style="max-height:140px">
  <defs>
    <marker id="ma" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M1,1L8,5L1,9" fill="none" stroke="#6366f1" stroke-width="1.5"/></marker>
    <style>.ml{font:12px sans-serif;fill:#1a2332;text-anchor:middle;font-weight:700}.ms{font:10px sans-serif;fill:#60748a;text-anchor:middle}</style>
  </defs>
  ${[
    {x:10,w:100,c:'#dbeafe',sc:'#3b82f6',tc:'#1e40af',t:'Данные',s:'сбор, ETL'},
    {x:127,w:100,c:'#fef3c7',sc:'#f59e0b',tc:'#92400e',t:'Features',s:'нормализация'},
    {x:244,w:100,c:'#f5f3ff',sc:'#8b5cf6',tc:'#4c1d95',t:'Обучение',s:'fit/train'},
    {x:361,w:100,c:'#e0f7f5',sc:'#00b4a2',tc:'#00796b',t:'Оценка',s:'accuracy, F1'},
    {x:478,w:100,c:'#fff1f2',sc:'#f43f5e',tc:'#881337',t:'Валидация',s:'A/B тест'},
    {x:595,w:105,c:'#f0fdf4',sc:'#10b981',tc:'#065f52',t:'Продакшн',s:'API / мониторинг'},
  ].map((b,i)=>`
    <rect x="${b.x}" y="30" width="${b.w}" height="55" rx="8" fill="${b.c}" stroke="${b.sc}" stroke-width="1.5"/>
    <text class="ml" x="${b.x+b.w/2}" y="56" fill="${b.tc}">${b.t}</text>
    <text class="ms" x="${b.x+b.w/2}" y="72">${b.s}</text>
    ${i<5?`<line x1="${b.x+b.w}" y1="57" x2="${b.x+b.w+12}" y2="57" stroke="#6366f1" stroke-width="1.5" marker-end="url(#ma)"/>`:''}
  `).join('')}
</svg>
<div class="dg-caption">ML Pipeline в продакшне: данные → Feature Engineering → Обучение → Оценка → A/B тест → деплой с мониторингом</div>
</div>`,
};

// ═══════════════════════════════════════════════════════
// DATA
// ═══════════════════════════════════════════════════════
const DATA = [
{id:"b1",icon:"🧭",title:"Основы профессии",tag:"старт",color:"teal",
desc:"Кто такой СА, SDLC, методологии. Если в профессии не первый день — быстро пробегись.",
topics:[
{id:"1-1",title:"Роль системного аналитика в проекте",
theory:`<p>Системный аналитик — <strong>переводчик между бизнесом и разработкой</strong>. Бизнес говорит «хочу снизить просрочку», разработчик слышит «нужен эндпоинт, статусная машина, событие в Kafka». Аналитик превращает одно в другое без потерь.</p>
<div class="co tip"><span class="co-icon">💡</span><span>Ошибка аналитика не фиксируется патчем. Она уходит в архитектуру, код и документацию — это дорого. Поэтому аналитиков на сеньора отбирают строже, чем разработчиков.</span></div>
<p><strong>Задачи СА на каждом этапе SDLC:</strong></p>
<ul>
<li><strong>Инициирование</strong> — встречи с заказчиком, бизнес-требования, первичные User Stories</li>
<li><strong>Анализ</strong> — интервью, воркшопы, BPMN/UML, SRS, глоссарий</li>
<li><strong>Проектирование</strong> — API-спецификации (OpenAPI), ER-диаграммы, прототипы</li>
<li><strong>Разработка</strong> — ответы на вопросы разработчиков, уточнение деталей</li>
<li><strong>Тестирование</strong> — матрица трассировки требований (RTM), участие в приёмке</li>
<li><strong>Сопровождение</strong> — анализ обратной связи, новые User Stories</li>
</ul>`,
questions:[
{q:"Кто такой системный аналитик и чем отличается от бизнес-аналитика?",a:`СА ближе к технике — описывает КАК система реализует требования: API, схемы БД, интеграции. БА ближе к бизнесу — анализирует ЗАЧЕМ: KPI, процессы, ROI.<br><br>На практике в банке я собираю требования у заказчика, превращаю в постановки для разработчиков и слежу, чтобы реализация совпадала с тем, что нужно бизнесу. В трайбе взыскания — описать API робота-коллектора, спроектировать статусную машину дел, договориться с командой по Kafka-интеграции.`},
{q:"Что является артефактом работы аналитика?",a:`Постановки (ЧТЗ/ФТ), User Stories + Acceptance Criteria, Use Cases, BPMN/UML диаграммы, OpenAPI-спецификации, ER-диаграммы, матрица трассировки требований (RTM).<br><br>Потребители: разработчики читают постановку и API-спек, тестировщики по Use Case пишут тест-кейсы, PM смотрит на скоуп, заказчик согласует бизнес-правила.`}
]},
{id:"1-2",title:"Методологии: Scrum, Kanban, Waterfall",
theory:`<p>Scrum — итерации по 2 недели, фиксированные роли (PO, SM, команда), ритуалы (планирование, дейли, ретро). Kanban — поток без спринтов, 3 правила: визуализировать, ограничить WIP, управлять через lead/cycle time. Waterfall — строго последовательно, хорош там где требования фиксированы контрактом.</p>
<div class="co example"><span class="co-icon">🏦</span><span>В банке часто гибрид: Scrum для фичей + Kanban для очереди обращений/багов/техдолга.</span></div>`,
questions:[
{q:"Чем Agile отличается от Scrum?",a:`Agile — философия и набор принципов (Agile Manifesto 2001): люди важнее процессов, работающий продукт важнее документации. Scrum — конкретный фреймворк внутри Agile: чёткие роли, спринты, ритуалы. Agile — ЧТО хотим, Scrum — КАК делаем.`},
{q:"Где Scrum плохо работает?",a:`Когда требования зафиксированы контрактом (госзаказ), нет выделенного PO с полномочиями принимать решения, команда из 40+ человек (тогда нужен SAFe или LeSS), или проект с критичными регуляторными требованиями где нельзя итеративно менять требования.`}
]}
]},

{id:"b2",icon:"📋",title:"Требования — от и до",tag:"база",color:"blue",
desc:"Типы требований с примерами, SMART, трассировка, приоритизация. Самый частый блок на любом собеседовании.",
topics:[
{id:"2-1",title:"Виды требований — пирамида с примерами",
theory:`<p><strong>4 уровня:</strong></p>
<ul>
<li><strong>Бизнес-требования</strong> — цели компании. «Снизить просрочку 1-30 дней с 15% до 10%» — это не про систему, это про результат.</li>
<li><strong>Пользовательские</strong> — что должен уметь пользователь. «Как оператор, я хочу видеть историю звонков клиента, чтобы не звонить дважды в день».</li>
<li><strong>Функциональные</strong> — что делает система. «При просрочке > 5 дней система создаёт задачу на звонок».</li>
<li><strong>Нефункциональные (NFR)</strong> — как делает (качество).</li>
</ul>
<div class="co example"><span class="co-icon">🔦</span><span><strong>Пример с лампой:</strong><br>
Функциональные: включается при нажатии / регулирует яркость / таймер выключения.<br>
НФТ: включается ≤ 0.1 сек / потребляет ≤ 10 Вт / срок службы ≥ 5 лет / защита от КЗ.<br><br>
❌ Плохое НФТ: «Лампа должна быть яркой» (как проверить?)<br>
✅ Хорошее НФТ: «Яркость лампы ≥ 500 люмен при максимальной мощности»</span></div>
<div class="co warn"><span class="co-icon">⚠️</span><span>Сеньор от мидла отличается вниманием к NFR. Джуны думают про функционал. Системы падают почти всегда из-за нефункционалки.</span></div>`,
questions:[
{q:"Что такое требования и какие виды бывают?",a:`Требования — условия и ожидания, которым должна соответствовать система. Я выделяю 4 уровня: бизнес (зачем вообще делаем), пользовательские (что умеет пользователь), функциональные (что делает система), нефункциональные (как она это делает).<br><br>На примере системы взыскания: бизнес — «снизить просрочку». Пользовательское — «оператор видит историю звонков». Функциональное — «система создаёт задачу при просрочке >5 дней». НФТ — «задача создаётся ≤ 15 минут после события».`},
{q:"В чём разница функциональных и нефункциональных?",a:`Функциональные отвечают на «ЧТО делает», НФТ — «КАК делает».<br><br>«Система отправляет SMS» — функциональное. «SMS уходит ≤ 500 мс, доставляемость ≥ 98%» — НФТ.<br><br>Ловушка: заказчик формулирует только функциональные. Задача аналитика — вытащить НФТ самому, потому что именно из-за них система либо работает хорошо, либо падает под нагрузкой.`}
]},
{id:"2-2",title:"SMART, качество и трассировка требований",
theory:`<p>Хорошее требование должно быть проверяемым. Если не можешь написать тест-кейс — требование плохое.</p>
<p><strong>SMART:</strong> Specific (конкретно) / Measurable (измеримо) / Achievable (достижимо) / Relevant (релевантно) / Time-bound (срок).</p>
<div class="co example"><span class="co-icon">✅</span><span>SMART-требование: «Система должна отображать статус заявки в течение 1 секунды после получения события из Kafka при нагрузке до 500 одновременных пользователей. Реализовать в релизе 3.1 (до 15.03.2025)».</span></div>
<p><strong>Трассировка требований (RTM)</strong> — связь каждого требования с бизнес-целью, задачей в Jira и тест-кейсом. При изменении требования сразу видно весь «хвост» — что пересмотреть в коде и тестах. В банках обязательна для аудита ЦБ.</p>
<p><strong>Приоритизация:</strong> MoSCoW (Must/Should/Could/Won't), матрица «ценность vs сложность», 100 долларов (распределить бюджет между фичами).</p>`,
questions:[
{q:"Как оцениваете требования по SMART?",a:`S — конкретно: нет «улучшить» или «оптимизировать», есть чёткое описание. M — можно измерить: таймаут, лимит, процент, число попыток. A — достижимо в рамках проекта. R — влияет на бизнес-цель. T — есть дата или релиз.<br><br>Пример из моей практики: «Сервис исходящих звонков должен совершать ≥ 500 попыток дозвона/час в часы пик (9-18), с задержкой между попытками к одному клиенту ≥ 2 часов. Реализовать в релизе 3.1».`},
{q:"Что такое трассировка требований?",a:`Трассировка — связь требования с источником (бизнес-цель), реализацией (задача в Jira) и проверкой (тест-кейс). Инструмент — RTM (матрица трассировки).<br><br>Зачем: при изменении требования сразу вижу, что пересматривать в коде и тестах. При приёмке — доказываю что каждое требование реализовано и протестировано. В банке — обязательно для аудита регулятора.`}
]}
]},

{id:"b3",icon:"🗂️",title:"Документация и нотации",tag:"инструменты",color:"amber",
desc:"Use Case, User Story, ТЗ, ЧТЗ, BPMN, UML Sequence. Что реально используется в работе.",
topics:[
{id:"3-1",title:"User Story vs Use Case, ТЗ vs ЧТЗ",
theory:`<p><strong>User Story</strong> — «Как [роль], я хочу [функцию], чтобы [ценность]» + критерии приёмки (Given-When-Then). Быстро, понятно заказчику, но слабо описывает сложную логику с ветвлениями.</p>
<p><strong>Use Case</strong> — формальный сценарий: актор, предусловие, основной поток, альтернативные потоки, постусловие. Для сложной бизнес-логики с ветвлениями.</p>
<p><strong>ТЗ</strong> — документ верхнего уровня на проект/модуль (цели, архитектура, ограничения). <strong>ЧТЗ</strong> — детализация под конкретную фичу/экран/API. Мой основной рабочий формат: цель, сценарии, форматы данных, диаграммы, маппинг полей.</p>
<div class="co tip"><span class="co-icon">💡</span><span>Тест хорошего ЧТЗ: дай тестировщику и попроси написать первые 2-3 тест-кейса. Если они совпадают с твоим пониманием — ЧТЗ хорошее. Если не совпадают — переписывай.</span></div>`,
questions:[
{q:"В чём разница User Story и Use Case?",a:`User Story — карточка ценности: «Как оператор, хочу видеть историю звонков, чтобы не звонить дважды». Короткая, понятна бизнесу. Use Case — детальный сценарий с основным потоком и альтернативами. Нужен там где много ветвлений.<br><br>На практике использую оба: User Story как заголовок и описание ценности, Use Case как детализацию для разработки и тестирования.`},
{q:"Что такое верификация и валидация?",a:`Верификация — «мы построили систему правильно?» — соответствует ли реализация ТЗ. Работа тестировщиков по тест-кейсам.<br><br>Валидация — «мы построили правильную систему?» — решает ли она реальную задачу пользователя. UAT (User Acceptance Testing).<br><br>Можно сделать систему идеально по ТЗ (верифицирована) но ненужную пользователям (не валидна) — это самая дорогая ошибка аналитика.`}
]},
{id:"3-2",title:"UML и BPMN — практические нотации",
theory:`<p><strong>Sequence Diagram</strong> — самая нужная для интеграций. Кто кому и в каком порядке шлёт запросы. Операторы: <code>alt</code> (ветвление), <code>opt</code> (опционально), <code>loop</code> (цикл), <code>par</code> (параллельно).</p>
<p><strong>State Machine</strong> — состояния объекта и переходы. Критична для статусных моделей: статус займа «Новый → Одобрен → Выдан → Просроченный → Закрыт».</p>
<p><strong>BPMN</strong>: события (круги) / задачи (прямоугольники) / шлюзы-ромбы (XOR: один путь, AND: все параллельно, OR: один и более) / дорожки (кто выполняет). Главное преимущество перед UML Activity — видно КТО делает каждый шаг.</p>
<div class="co fintech"><span class="co-icon">🏦</span><span>В финтехе самые частые: Sequence (описать интеграцию сервисов) и State Machine (жизненный цикл кредита/дела о взыскании).</span></div>`,
questions:[
{q:"Какие UML-диаграммы используете чаще и почему?",a:`Чаще всего — Sequence и State Machine. Sequence — описываю как системы общаются: клиент → API Gateway → сервис → Kafka → следующий сервис, с обработкой ошибок через alt блок. State Machine — жизненный цикл сущностей: статусы кредита, дела взыскания.<br><br>Use Case на старте показываю заказчику скоуп. BPMN для end-to-end процессов где несколько ролей/систем — он читаем бизнесу.`}
]}
]},

{id:"b4",icon:"🗄️",title:"Базы данных — от SQL до NoSQL",tag:"хард-скилл",color:"blue",
desc:"Реляционные vs нереляционные: когда что выбирать, SQL на уровне сеньора, OLTP vs OLAP.",
topics:[
{id:"4-1",title:"Когда SQL, а когда NoSQL — карта выбора",
theory:D.dbComparison+`
<p><strong>OLTP (Online Transaction Processing)</strong> — обработка текущих транзакций в реальном времени: INSERT/UPDATE/SELECT по одной записи, высокая конкурентность, требует ACID. PostgreSQL, MySQL, Oracle.</p>
<p><strong>OLAP (Online Analytical Processing)</strong> — аналитические запросы на больших объёмах: агрегации по миллиардам строк, GROUP BY, сложные JOIN. ClickHouse, Redshift, BigQuery.</p>
<div class="co fintech"><span class="co-icon">🏦</span><span>В банковских системах взыскания: основное хранилище — PostgreSQL (ACID для данных клиентов/дел). Redis — кэш горячих данных, счётчики контактов по 230-ФЗ. MongoDB — логи событий. ClickHouse + Airflow — аналитика и отчётность.</span></div>`,
questions:[
{q:"Почему для финансовых операций почти всегда SQL?",a:`Деньги требуют ACID. Atomicity: нельзя списать с одного счёта и не зачислить на другой — если второй шаг упал, весь откатывается. Consistency: баланс не станет отрицательным нарушив бизнес-правила. Isolation: две транзакции не мешают друг другу. Durability: после commit данные сохранены даже при падении сервера.<br><br>В NoSQL (Cassandra) — eventual consistency: данные в конечном счёте согласуются, но не мгновенно. Для лайков — нормально. Для баланса счёта — недопустимо.`},
{q:"Что такое Data Lake, Data Mart, Data Warehouse?",a:`Data Warehouse (хранилище данных) — централизованное хранилище исторических данных для аналитики, с чёткой схемой (Kimball/Inmon). DWH в банке — история транзакций за 5 лет, плюс данные из всех систем.<br><br>Data Lake — «озеро данных»: сырые данные в любом формате (JSON, CSV, Parquet, видео), схема применяется при чтении. S3 + Spark. Дёшево хранить, дорого обрабатывать.<br><br>Data Mart — витрина данных: агрегированные данные для конкретного отдела (маркетинг, взыскание). Часть DWH или независимая. Пример: витрина «должники с просрочкой >30 дней» для трайба взыскания.`}
]},
{id:"4-2",title:"SQL на уровне сеньора: JOIN, оконные функции",
theory:`<p><strong>WHERE vs HAVING</strong>: WHERE фильтрует строки до GROUP BY, HAVING — группы после.</p>
<p><strong>Оконные функции</strong> — вычисляют значение для каждой строки в «окне» без свёртки:</p>
<ul>
<li><code>ROW_NUMBER() OVER (PARTITION BY client_id ORDER BY date)</code></li>
<li><code>SUM(debt) OVER (PARTITION BY client_id ORDER BY paid_at)</code> — накопительный долг</li>
<li><code>LAG(status,1) OVER (ORDER BY event_time)</code> — предыдущее значение</li>
</ul>
<div class="co example"><span class="co-icon">📊</span><span>Задача: найти клиентов с просрочкой > 30 дней где суммарный долг > 100к:<br>
<code>SELECT client_id, SUM(amount) as overdue FROM loans WHERE due_date &lt; NOW()-30 GROUP BY client_id HAVING SUM(amount) &gt; 100000</code></span></div>
<p><strong>Оптимизация медленного запроса:</strong> 1) EXPLAIN ANALYZE 2) найти Seq Scan 3) проверить индексы на WHERE/JOIN/ORDER BY 4) поискать N+1 5) рассмотреть материализованное представление.</p>
<p><strong>Индекс</strong> — ускоряет поиск ценой места и замедления вставки. Составной индекс работает по правилу левого префикса: <code>(a,b,c)</code> ускорит поиск по <code>a</code> и <code>a,b</code>, но не по одному <code>b</code>.</p>`,
questions:[
{q:"Что такое оконные функции и когда их использовать?",a:`Оконные функции вычисляют значение для каждой строки в контексте «окна» соседних строк — без схлопывания в одну строку. Например, ROW_NUMBER() — номер строки в группе, SUM() OVER — накопительная сумма.<br><br>Кейс из финтеха: для каждого платежа клиента показать накопительную выплаченную сумму — это <code>SUM(amount) OVER (PARTITION BY client_id ORDER BY paid_at)</code>. Без оконных функций — подзапрос или self-join. Знание оконных функций — маркер уровня выше джуна.`},
{q:"Что такое триггер в SQL?",a:`Триггер — процедура, автоматически запускаемая при определённом событии в БД: INSERT, UPDATE, DELETE. Бывают BEFORE (до изменения) и AFTER (после).<br><br>Пример: триггер AFTER UPDATE на таблице loans, который при изменении статуса на «просроченный» автоматически создаёт запись в таблице collection_tasks.<br><br>Минус: скрытая бизнес-логика — разработчик обновляет запись и не знает что триггер что-то делает. Поэтому в микросервисной архитектуре триггеры стараются избегать, заменяя их явными событиями через Kafka.`},
{q:"Что такое VIEW (представление)?",a:`VIEW — виртуальная таблица, результат сохранённого SELECT запроса. Не хранит данные сама — выполняет запрос при каждом обращении.<br><br>Зачем: 1) скрыть сложность — вместо JOIN из 5 таблиц, аналитик обращается к простому view. 2) безопасность — показать пользователю только определённые колонки. 3) переиспользование часто используемых запросов.<br><br>Materialized View — кэшированная версия: данные физически хранятся, периодически обновляются. Быстро читается, но данные могут быть немного устаревшими.`}
]}
]},

{id:"b5",icon:"🔌",title:"API и интеграции",tag:"хард-скилл",color:"teal",
desc:"REST, SOAP, gRPC, WebSockets, OAuth, JWT, форматы данных. Самый частый блок в финтехе.",
topics:[
{id:"5-1",title:"REST API: методы, коды, идемпотентность",
theory:`<p><strong>HTTP-методы:</strong> GET (чтение, идемпотентный) / POST (создание, не идемпотентный) / PUT (полная замена, идемпотентный) / PATCH (частичное обновление) / DELETE (удаление, идемпотентный).</p>
<p><strong>Идемпотентность</strong> — повторный вызов = тот же результат. Критично при ретраях: сеть упала после запроса — безопасно ли повторить? POST — нет, можно создать два платежа. Решение: Idempotency-Key заголовок.</p>
<p><strong>Коды ответов:</strong> 200 OK / 201 Created (успешный POST) / 204 No Content / 400 Bad Request / 401 Unauthorized (нет токена) / 403 Forbidden (есть токен, нет прав) / 404 Not Found / 409 Conflict / 422 Unprocessable / 429 Too Many Requests / 500 Internal Server Error / 503 Service Unavailable.</p>
<div class="co warn"><span class="co-icon">❓</span><span>Спорный вопрос: пустой GET вернуть [] или 404? Ответ зависит от контекста. Список клиентов пустой — 200 []. Клиент /clients/999 которого нет — 404. «Ресурс пустой» vs «ресурс не существует».</span></div>`,
questions:[
{q:"Что такое идемпотентность и почему это важно?",a:`Идемпотентность — повторный вызов с теми же параметрами даёт тот же результат. GET, PUT, DELETE — идемпотентны. POST — нет.<br><br>Почему важно: при ретраях. Сеть упала после отправки запроса, до получения ответа. Если метод идемпотентен — безопасно повторить. POST неидемпотентен — два платежа вместо одного. Решение: клиент отправляет Idempotency-Key, сервер помнит что такой запрос уже обрабатывал и возвращает кэшированный ответ.`},
{q:"В чём разница 401 и 403?",a:`401 Unauthorized — сервер не знает кто ты: нет токена или невалидный. Нужно авторизоваться.<br>403 Forbidden — сервер знает кто ты, но у тебя нет прав. Авторизован, но доступ запрещён.<br><br>Пример: оператор открыл систему без логина → 401. Тот же оператор пытается зайти в раздел для администраторов → 403.`}
]},
{id:"5-2",title:"SOAP, gRPC, GraphQL, WebSocket, OSI",
theory:`<table>
<tr><th>Протокол</th><th>Когда</th><th>Формат</th><th>Плюс</th><th>Минус</th></tr>
<tr><td><strong>REST</strong></td><td>Публичные API, мобайл</td><td>JSON</td><td>Просто, везде поддерживается</td><td>Нет real-time</td></tr>
<tr><td><strong>SOAP</strong></td><td>Legacy банки, B2B</td><td>XML</td><td>Строгий контракт, WS-Security</td><td>Тяжёлый</td></tr>
<tr><td><strong>gRPC</strong></td><td>Между микросервисами</td><td>Protobuf binary</td><td>Быстрый, строгая типизация</td><td>Не читается человеком</td></tr>
<tr><td><strong>GraphQL</strong></td><td>Гибкий фронтенд</td><td>JSON</td><td>Клиент выбирает поля</td><td>Сложнее кэшировать</td></tr>
<tr><td><strong>WebSocket</strong></td><td>Real-time: чат, торги</td><td>Любой</td><td>Двусторонняя связь</td><td>Постоянное соединение</td></tr>
</table>
<div class="co fintech"><span class="co-icon">🏦</span><span>Правило для финтеха: внешние клиенты → REST. Между микросервисами → gRPC. С legacy-банком → SOAP. Real-time дашборд → WebSocket. Асинхронные события → Kafka.</span></div>
<p><strong>OSI модель:</strong> HTTP работает на уровне 7 (Прикладной). TLS/SSL — уровень 6/5. TCP/UDP — уровень 4. Балансировщик L7 понимает HTTP и URL/cookies, L4 — только IP/порт.</p>`,
questions:[
{q:"Что такое WebSocket и чем отличается от REST?",a:`REST — stateless: каждый запрос независим, соединение закрывается после ответа. WebSocket — stateful: одно постоянное соединение (открывается через HTTP Upgrade), обе стороны могут отправлять данные когда угодно.<br><br>Когда нужен WebSocket: live-трейдинг (цены меняются каждые 100ms), онлайн-чат, real-time статусы звонков оператора взыскания. Минус: постоянное соединение = нагрузка на сервер. При 100k пользователей нужно заранее проектировать масштабирование.`},
{q:"Что такое ESB и когда используется?",a:`ESB (Enterprise Service Bus) — централизованная шина для интеграции множества систем. Вместо N² прямых связей — N связей через шину. Шина занимается маршрутизацией, трансформацией форматов, оркестрацией.<br><br>Используется в крупных корпорациях/банках с большим количеством legacy. Минус: ESB — узкое место и точка отказа. Поэтому в новых архитектурах предпочитают Kafka или API Gateway.<br><br>На собесе если спрашивают «50+ микросервисов — что выбрать» — ответ Kafka/API Gateway, не ESB.`}
]},
{id:"5-3",title:"Безопасность: OAuth 2.0, JWT, RBAC",
theory:`<div class="co tip"><span class="co-icon">🔐</span><span>Аутентификация (AuthN) — «кто ты?» Авторизация (AuthZ) — «что тебе можно?»</span></div>
<p><strong>OAuth 2.0 Authorization Code Flow:</strong></p>
<ol style="font-size:14px;padding-left:18px">
<li>Пользователь нажимает «Войти через Сбер ID»</li>
<li>Приложение редиректит на Authorization Server</li>
<li>Пользователь логинится, соглашается дать права</li>
<li>Auth Server возвращает <strong>authorization code</strong></li>
<li>Приложение обменивает code на <strong>access_token + refresh_token</strong> (server-to-server)</li>
<li>Используем access_token для запросов к Resource Server</li>
</ol>
<p><strong>JWT</strong> — самодостаточный токен (header.payload.signature). Сервер проверяет подпись без похода в БД. Минус: нельзя мгновенно отозвать → короткий TTL (15 мин) + refresh_token.</p>
<p><strong>Виды авторизации:</strong> RBAC (по роли: «оператор», «менеджер») / ABAC (по атрибутам: отдел + время суток) / ACL (список доступа на каждый объект) / DAC (владелец сам управляет) / MAC (уровни секретности, госсистемы).</p>`,
questions:[
{q:"Как работает OAuth 2.0? Зачем нужен refresh_token?",a:`OAuth 2.0 — протокол делегированного доступа: пользователь разрешает приложению действовать от своего имени без передачи пароля.<br><br>Refresh_token нужен потому что access_token намеренно короткий (15-60 мин) — при утечке быстро протухнет. Но переавторизовываться каждые 15 мин неудобно. Refresh_token (живёт дни/недели) позволяет тихо получить новый access_token без участия пользователя.`}
]}
]},

{id:"b6",icon:"📨",title:"Kafka и RabbitMQ — глубокое погружение",tag:"must know",color:"amber",
desc:"Два главных брокера в финтехе. Как работают изнутри, когда что выбирать, паттерны работы с очередями.",
topics:[
{id:"6-1",title:"Kafka — архитектура на пальцах",
theory:D.kafka+`
<h4>Ключевые понятия</h4>
<ul>
<li><strong>Topic</strong> — именованная категория сообщений. Делится на Partitions.</li>
<li><strong>Partition</strong> — упорядоченный, неизменяемый лог. Сообщения НЕ удаляются после чтения — хранятся по retention.ms.</li>
<li><strong>Offset</strong> — позиция сообщения в партиции. Consumer сам хранит свой offset.</li>
<li><strong>Consumer Group</strong> — каждая partition у одного consumer в группе. Разные группы читают независимо.</li>
<li><strong>Lag</strong> — разница между последним сообщением и позицией consumer. Растущий lag = consumer не успевает.</li>
</ul>
<div class="co good"><span class="co-icon">🔑</span><span>Главное отличие Kafka от RabbitMQ: сообщения в Kafka НЕ удаляются после прочтения. Любая consumer group может прочитать всё с начала (replay). Это делает Kafka идеальной для event streaming и аудита.</span></div>`,
questions:[
{q:"Объясните Kafka на пальцах.",a:`Представь почтовый ящик в доме. Почтальон (Producer) кидает письма. Ящик — топик. Ящик разделён на ячейки (партиции) — несколько почтальонов работают параллельно.<br><br>Жильцы (Consumers) берут письма. Но в отличие от реального ящика — письма после прочтения остаются! Новый жилец может взять с самого начала. Семья (Consumer Group) читает совместно — каждый отвечает за свои ячейки.<br><br>Kafka помнит какое последнее письмо взял каждый жилец (offset). Ушёл в отпуск — вернулся, прочитал всё пропущенное.`},
{q:"Как гарантировать порядок обработки сообщений?",a:`Kafka гарантирует порядок ВНУТРИ одной партиции. Если нужен строгий порядок для одного клиента — все события этого клиента должны попадать в одну партицию. Делается через Partition Key: producer указывает client_id как ключ, Kafka вычисляет hash(client_id) % num_partitions → всегда одна партиция.<br><br>Минус: если один ключ «горячий» (много событий) — hot partition. Решение: более гранулярный ключ или дополнительное шардирование.`},
{q:"Что такое Lag и почему его нужно мониторить?",a:`Lag = log_end_offset - consumer_offset. Lag=0 → consumer читает в реальном времени. Lag растёт → consumer не успевает за producer.<br><br>В системе взыскания: растущий lag по топику «payment-events» означает, что уведомления о платежах задерживаются. Операторам не приходят актуальные данные. Lag — первое что смотрю при инцидентах с Kafka.<br><br>Мониторить через Grafana + Prometheus (kafka_consumer_group_lag метрика) или Kafka UI.`},
{q:"Гарантии доставки: at-most-once, at-least-once, exactly-once?",a:`At-most-once: сообщение получено максимум раз (может потеряться). At-least-once: хотя бы раз (могут быть дубли — требует идемпотентного consumer). Exactly-once: строго раз (сложно, снижает производительность, работает в рамках одного Kafka кластера).<br><br>На практике: at-least-once + идемпотентный consumer. Перед обработкой проверяем: «не обрабатывали ли мы event_id=X?» — храним в Redis. Если да — пропускаем.`},
{q:"Что такое rebalancing в Kafka и почему он опасен?",a:`Rebalancing — перераспределение партиций между consumers в группе. Триггеры: consumer упал, добавили нового, изменилось число партиций.<br><br>Почему опасен: во время ребалансировки ВСЯ группа останавливает чтение (stop-the-world). Если ребалансировки частые (consumer «моргает» из-за долгой обработки и превышения max.poll.interval.ms) — группа больше ребалансируется, чем работает. Растёт lag.<br><br>Что делать: увеличить max.poll.interval.ms, уменьшить размер батча (max.poll.records), выносить долгую обработку в отдельный поток, использовать static membership (group.instance.id) — тогда рестарт consumer не вызывает ребалансировку.`},
{q:"Что такое retention и log compaction в Kafka?",a:`Retention — сколько хранятся сообщения. Два лимита: по времени (retention.ms, например 7 дней) и по размеру (retention.bytes). Что старше/больше — удаляется сегментами.<br><br>Log compaction — альтернативная стратегия: Kafka хранит ПОСЛЕДНЕЕ значение для каждого ключа, старые версии удаляет. Топик превращается в «таблицу текущих состояний».<br><br>Пример: топик client-status с compaction — для каждого client_id хранится только последний статус. Новый сервис подписался → прочитал компактный топик → получил актуальное состояние всех клиентов без переваривания всей истории.`},
{q:"Что такое replication factor и ISR?",a:`Replication factor — сколько копий каждой партиции хранится на разных брокерах. RF=3 — стандарт для прода: одна leader-партиция + 2 реплики. Пишем и читаем через leader, реплики догоняют.<br><br>ISR (In-Sync Replicas) — реплики, которые не отстают от leader. При падении leader новый выбирается из ISR — данные не теряются.<br><br>Настройка надёжности: acks=all (producer ждёт подтверждения от всех ISR) + min.insync.replicas=2 → сообщение гарантированно записано минимум на 2 брокера. Для платёжных событий — только так. Для метрик можно acks=1 (быстрее, но при падении leader возможна потеря).`}
]},
{id:"6-2",title:"RabbitMQ — Exchange, Routing, DLQ",
theory:D.rabbit+`
<h4>Типы Exchange</h4>
<table>
<tr><th>Тип</th><th>Принцип маршрутизации</th><th>Когда использовать</th></tr>
<tr><td><strong>Direct</strong></td><td>Routing key = binding key (точное совпадение)</td><td>Конкретный получатель, task queue</td></tr>
<tr><td><strong>Topic</strong></td><td>Шаблон с * и # wildcard</td><td>«payment.#» → все платёжные события</td></tr>
<tr><td><strong>Fanout</strong></td><td>Рассылает всем очередям</td><td>Broadcast: новый клиент → уведомить все сервисы</td></tr>
<tr><td><strong>Headers</strong></td><td>По заголовкам сообщения</td><td>Сложная маршрутизация без routing key</td></tr>
</table>
<p><strong>DLQ (Dead Letter Queue)</strong> — очередь куда попадают сообщения которые не удалось обработать (3 попытки, истёк TTL, отклонены consumer). Отдельный worker читает DLQ: анализирует, исправляет, повторно публикует или алертит.</p>
<p><strong>Prefetch/QoS</strong> — ограничение числа сообщений которые брокер отправит consumer до получения ACK. <code>prefetch=1</code> → честный round-robin, consumer берёт следующее только после подтверждения первого.</p>`,
questions:[
{q:"В чём разница Kafka и RabbitMQ?",a:`RabbitMQ — классический брокер очередей (push model): сообщение доставляется одному consumer и удаляется. Хорош для задач/команд (task queue): «позвонить клиенту», «отправить SMS».<br><br>Kafka — распределённый лог событий (pull model): сообщения хранятся долго, несколько consumer group читают один топик независимо с разными offset. Хорош для событий: «клиент совершил платёж» → сервис уведомлений, аналитика, риск — все читают один топик.<br><br>В финтехе: обещание оплаты → task queue (RabbitMQ). Событие «статус дела изменился» → event streaming (Kafka).`},
{q:"Что такое DLQ и когда он используется?",a:`DLQ (Dead Letter Queue / Exchange) — специальная очередь для «мёртвых» сообщений: которые не удалось обработать за N попыток, у которых истёк TTL, или которые consumer отклонил с nack+requeue=false.<br><br>Зачем: без DLQ «плохое» сообщение будет бесконечно крутиться в очереди, блокируя обработку хороших. С DLQ — сразу изолируем проблему.<br><br>Обработка DLQ: отдельный воркер читает, логирует в alerting систему, аналитик разбирает причину, при необходимости правим данные и публикуем снова в основную очередь.`},
{q:"Что такое ack/nack и зачем ручное подтверждение?",a:`Ack (acknowledgement) — consumer подтверждает: «сообщение обработано, можно удалять». Nack/reject — «не смог обработать» (с requeue=true вернётся в очередь, с false — уйдёт в DLQ).<br><br>Auto-ack: брокер считает сообщение доставленным сразу при отправке. Быстро, но опасно: consumer упал в середине обработки — сообщение потеряно.<br><br>Manual ack: consumer подтверждает ПОСЛЕ успешной обработки. Упал до ack — брокер отдаст сообщение другому consumer. Для финтеха — только manual ack: потерять событие «поступил платёж» недопустимо.`},
{q:"Push vs Pull модель — в чём разница между RabbitMQ и Kafka?",a:`RabbitMQ — push: брокер сам «толкает» сообщения consumers. Плюс: минимальная задержка доставки. Минус: брокер может завалить медленного consumer (регулируется prefetch).<br><br>Kafka — pull: consumer сам запрашивает порцию сообщений когда готов. Плюс: consumer контролирует темп, естественный backpressure, эффективный батчинг. Минус: чуть большая задержка (long polling сглаживает).<br><br>Это классический вопрос на собесах: «pull и push модели». Ответ через сравнение этих двух брокеров — самый убедительный.`},
{q:"Как в RabbitMQ не потерять сообщения при падении брокера?",a:`Три уровня защиты, нужны ВСЕ сразу:<br><br>1) Durable queue — очередь переживает рестарт брокера (объявляем durable=true).<br>2) Persistent messages — сообщение пишется на диск (delivery_mode=2). Без этого durable-очередь выживет, а сообщения в ней — нет.<br>3) Publisher confirms — producer получает подтверждение, что брокер принял и записал сообщение. Аналог acks в Kafka.<br><br>Плюс кластеризация: quorum queues (на основе Raft) реплицируют очередь на несколько нод — падение одной ноды не теряет данные.`}
]}
]},

{id:"b7",icon:"🔀",title:"Паттерны асинхронных интеграций",tag:"архитектура",color:"purple",
desc:"Pub/Sub, Event Sourcing, Saga, Outbox, Competing Consumers. Без этого не пройти сеньорское интервью.",
topics:[
{id:"7-1",title:"Event Sourcing и Pub/Sub",
theory:D.eventSourcing+`
<h4>Pub/Sub (Publish-Subscribe)</h4>
<p>Publisher публикует события, не зная кто их получит. Subscribers подписываются на события которые их интересуют. Слабая связанность — добавление нового subscriber не требует изменений publisher.</p>
<p>Пример: событие «LOAN_CREATED» → подписчики: notification-svc (отправит SMS), scoring-svc (пересчитает риск), analytics-svc (обновит дашборд). Publisher (loan-svc) не знает об их существовании.</p>
<h4>Competing Consumers</h4>
<p>Несколько экземпляров одного сервиса читают из одной очереди — каждое сообщение обрабатывается только одним. Горизонтальное масштабирование consumer: поднимаем больше instance при росте lag.</p>
<div class="co example"><span class="co-icon">📊</span><span>В Kafka это реализуется через Consumer Group: все instance call-engine-svc входят в одну group — каждая партиция у одного consumer. Добавляем instance → Kafka перебалансирует партиции автоматически.</span></div>`,
questions:[
{q:"Что такое Event Sourcing и зачем он нужен?",a:`Event Sourcing — паттерн где вместо хранения текущего состояния хранятся все события которые к нему привели. Текущее состояние = воспроизведение всех событий с начала.<br><br>Зачем: полная история изменений (важно для аудита в банке — ЦБ может запросить), возможность «перемотать» к любому моменту, debuggability. Минус: сложнее делать запросы по текущему состоянию (нужен отдельный projection/read model → CQRS).<br><br>В финтехе: история каждого займа — идеально для Event Sourcing. Каждый платёж, статусное изменение, звонок — всё как событие.`}
]},
{id:"7-2",title:"Saga, Outbox, Correlation ID",
theory:D.outbox+`
<h4>Saga — распределённая транзакция</h4>
<p>Saga — последовательность локальных транзакций где каждый шаг публикует событие для следующего. При сбое — компенсирующие транзакции откатывают предыдущие шаги.</p>
<p>Два вида: <strong>Хореография</strong> — каждый сервис реагирует на события самостоятельно (слабая связанность, сложно отследить весь процесс). <strong>Оркестрация</strong> — есть Saga Orchestrator который явно вызывает каждый шаг (проще отладить, но оркестратор — точка отказа).</p>
<h4>Correlation ID</h4>
<p>Уникальный идентификатор прокидывается через все сервисы в цепочке вызовов (в заголовках запросов/сообщений). Позволяет найти все логи одного запроса в распределённой системе. Без Correlation ID — попробуй найти в Kibana что происходило с запросом #777 проходившим через 7 сервисов.</p>`,
questions:[
{q:"Что такое Outbox pattern и какую проблему решает?",a:`Проблема: сервис записал данные в БД, но упал до публикации события в Kafka. Остальные сервисы не узнают о событии — данные рассинхронизированы.<br><br>Решение Outbox: в ОДНОЙ транзакции пишем и в основную таблицу, и в таблицу outbox (id, event_type, payload, status). Отдельный поллер читает outbox и публикует в Kafka, после успеха помечает как published. При падении сервиса — поллер найдёт неотправленные и опубликует.<br><br>Это гарантирует at-least-once доставку. Получатель должен быть идемпотентным.`},
{q:"Хореография vs оркестрация в Saga — когда что?",a:`Хореография: каждый сервис знает что делать при событии. loan-created → payment-svc резервирует деньги → payment-reserved → notification-svc шлёт SMS. Плюс: слабая связанность. Минус: сложно понять весь процесс — нет единого места где видно флоу.<br><br>Оркестрация: есть Saga Orchestrator (отдельный сервис или state machine). Он явно вызывает: «payment-svc, зарезервируй деньги». Получает ответ. «notification-svc, отправь SMS». Плюс: флоу виден в одном месте, проще отлаживать. Минус: оркестратор — дополнительная точка отказа.<br><br>В финтехе для критичных финансовых операций (выдача займа) чаще выбирают оркестрацию — надёжнее отслеживать состояние.`}
]},
{id:"7-3",title:"Request-Reply, Claim Check, Backpressure, Idempotent Consumer",
theory:`<h4>Request-Reply поверх очередей</h4>
<p>Асинхронный «запрос-ответ»: producer отправляет запрос в очередь и указывает <code>reply_to</code> (куда прислать ответ) и <code>correlation_id</code> (чтобы сопоставить ответ с запросом). Consumer обрабатывает и публикует ответ в reply-очередь.</p>
<p>Когда нужен: сервис хочет ответ, но не хочет синхронной связанности. Пример: заявка на реструктуризацию → очередь → скоринг-сервис считает 30 секунд → ответ прилетает в reply-очередь. Инициатор не держит HTTP-соединение полминуты.</p>
<h4>Claim Check (талон в гардеробе)</h4>
<p>Проблема: нужно передать через брокер большой объект (скан паспорта 10 МБ, запись звонка). Гнать через Kafka — плохо: раздувает брокер, замедляет всех.</p>
<p>Решение: кладём файл в объектное хранилище (S3), а в сообщении передаём только ссылку (claim check). Получатель по ссылке забирает файл. Как гардероб: сдаёшь пальто — получаешь номерок.</p>
<h4>Backpressure — защита от захлёбывания</h4>
<p>Ситуация: producer пишет 10 000 событий/сек, consumer обрабатывает 2 000. Без защиты consumer захлебнётся или lag улетит в космос.</p>
<ul>
<li><strong>Kafka:</strong> pull-модель даёт естественный backpressure — consumer берёт сколько может. Плюс лимиты: max.poll.records.</li>
<li><strong>RabbitMQ:</strong> prefetch ограничивает число неподтверждённых сообщений на consumer.</li>
<li><strong>Системно:</strong> масштабируем consumers (Competing Consumers), включаем rate limiting на producer, или деградируем осознанно — часть событий в «медленную» очередь.</li>
</ul>
<h4>Idempotent Consumer — фундамент at-least-once</h4>
<p>Раз брокеры дают at-least-once, дубли неизбежны. Consumer обязан уметь распознать повтор:</p>
<ul>
<li>У каждого события уникальный <code>event_id</code> (генерирует producer)</li>
<li>Consumer перед обработкой проверяет: «event_id уже в таблице processed_events?» Если да — ack и пропуск</li>
<li>Запись в processed_events и бизнес-изменение — в одной транзакции (иначе снова окно для дублей)</li>
</ul>
<div class="co fintech"><span class="co-icon">🏦</span><span>В платёжных системах Idempotent Consumer — не опция, а требование. Дубль события «поступил платёж 5000 ₽» без идемпотентности = долг клиента уменьшен дважды. Такие баги находят аудиторы, и это очень больно.</span></div>`,
questions:[
{q:"Как передать большой файл через Kafka?",a:`Никак — и это правильный ответ. Kafka не для больших объектов: дефолтный лимит сообщения 1 МБ, и его увеличение деградирует брокер для всех.<br><br>Паттерн Claim Check: файл кладём в S3/MinIO, в событие — только метаданные и ссылку (bucket, key, checksum). Получатель забирает файл по ссылке.<br><br>Бонусы: событие лёгкое, история в Kafka не раздувается, у файла свой lifecycle (можно удалить по 152-ФЗ через N лет, не трогая лог событий).`},
{q:"Producer генерирует события быстрее, чем consumer обрабатывает. Что делать?",a:`Это вопрос про backpressure. Отвечаю по шагам:<br><br>1) Диагностика: смотрю consumer lag — растёт линейно или всплесками? Всплеск в пиковые часы можно пересидеть, линейный рост — системная нехватка мощности.<br><br>2) Масштабирование: добавить consumers в группу (до числа партиций). Если партиций мало — увеличить (но осторожно: меняется распределение ключей).<br><br>3) Оптимизация consumer: батчинг, убрать синхронные вызовы внешних API из горячего пути, распараллелить обработку внутри.<br><br>4) Если ничего не помогает — деградировать осознанно: приоритетные события в быстрый топик, остальные в медленный, или включить rate limiting на producer.`},
{q:"Что такое correlation_id и reply_to?",a:`Это механика Request-Reply поверх очередей. Producer шлёт запрос и указывает: reply_to — очередь для ответа, correlation_id — уникальный ID запроса.<br><br>Consumer обрабатывает, публикует ответ в reply_to и копирует correlation_id. Producer по correlation_id понимает, на какой из своих запросов пришёл ответ (их может быть сотни параллельно).<br><br>Отдельно: correlation_id также используется для сквозной трассировки — прокидывается через все сервисы цепочки, чтобы в Kibana найти все логи одного бизнес-запроса.`}
]}
]},

{id:"b8",icon:"🏗️",title:"Архитектура и System Design",tag:"senior",color:"rose",
desc:"Масштабирование, Circuit Breaker, CAP, шардирование. Алгоритм System Design интервью.",
topics:[
{id:"8-1",title:"Алгоритм System Design интервью",
theory:`<p>Формат почти всегда одинаковый:</p>
<ol style="font-size:14px;padding-left:18px;margin-bottom:14px">
<li><strong>Уточнить требования (5 мин)</strong> — НЕ начинать рисовать сразу. Вопросы: сколько пользователей? Какой RPS? Consistency или availability важнее? Нужна история данных?</li>
<li><strong>Оценить масштаб «на салфетке»</strong> — 10M пользователей × 5 запросов/день ÷ 86400 = ~580 RPS пиковой нагрузки</li>
<li><strong>Высокоуровневая схема (10 мин)</strong> — крупные компоненты: клиент → API Gateway → сервисы → БД/кэш/очередь</li>
<li><strong>Углубиться в 1-2 ключевых компонента</strong> — хранилище данных, горячий путь</li>
<li><strong>Отказоустойчивость (5 мин)</strong> — что упадёт первым, мониторинг, план при 10x нагрузке</li>
</ol>
<div class="co tip"><span class="co-icon">💡</span><span>Сеньора отличает умение проговаривать trade-off'ы: «выберу consistency, потому что деньги, но это снизит availability при разрыве сети — вот как я это компенсирую». Не «единственно верный ответ», а процесс мышления.</span></div>`,
questions:[
{q:"Опишите алгоритм System Design интервью.",a:`Первые 5 минут — задаю вопросы: масштаб (пользователи, RPS), устройства, что критичнее — availability или consistency, нужна ли история. Без этого рисовать бессмысленно.<br><br>Прикидываю масштаб на пальцах. Рисую верхнеуровневую схему крупными мазками, объясняю каждый компонент. Углубляюсь в 1-2 самых нагруженных места. В конце: отказоустойчивость, мониторинг, что делать при 10x нагрузке.<br><br>Всегда проговариваю trade-off: «выбираю X потому что [бизнес-причина], плачу за это Y». Это отличает сеньора.`}
]},
{id:"8-2",title:"Circuit Breaker, CAP теорема, шардирование",
theory:D.cbStates+`
<p><strong>Retry с exponential backoff</strong>: 1с → 2с → 4с → 8с + jitter. Без jitter все клиенты ретраят синхронно → шторм запросов на восстанавливающийся сервис.</p>
<p><strong>CAP теорема:</strong> при разрыве сети выбирать между Consistency (все видят одинаковые данные) или Availability (система продолжает отвечать). Для денег/платежей → C. Для ленты новостей → A.</p>
<p><strong>Шардирование</strong> — разбиение данных по ключу на несколько узлов. Плохой ключ = hot shard. Пример: шардировать по date → всегда пишем в один «сегодняшний» шард. Хороший ключ: hash(client_id) % N.</p>
<p><strong>Репликация</strong> — копирование данных на несколько узлов для availability и read scaling. Реплики могут отставать — лаг репликации.</p>`,
questions:[
{q:"Что такое Circuit Breaker?",a:`Circuit Breaker — «предохранитель» от каскадного отказа. CLOSED: запросы идут, считаем ошибки. N ошибок подряд → OPEN. OPEN: все запросы блокируем сразу (быстрый fail), не нагружаем упавший сервис. Через timeout → HALF-OPEN. HALF-OPEN: один тестовый запрос. Успех → CLOSED. Провал → снова OPEN.<br><br>Без circuit breaker при падении одного сервиса зависшие запросы накапливаются, занимают потоки — вышестоящий сервис тоже начинает тормозить. Каскадный отказ.`}
]}
]},

{id:"b9",icon:"🤖",title:"ML, LLM и AI-агенты",tag:"будущее",color:"purple",
desc:"Как работает машинное обучение, что такое LLM, RAG и AI-агенты. Как применять AI в работе СА и финтехе.",
topics:[
{id:"9-1",title:"ML — основы для аналитика",
theory:D.mlPipeline+`
<h4>Три типа ML</h4>
<ul>
<li><strong>Supervised Learning</strong> — обучение на размеченных данных. Модель учится на исторических примерах (вход → правильный ответ). Примеры: кредитный скоринг (выдавать ли займ), фрод-детекция (мошенничество или нет), рекомендации.</li>
<li><strong>Unsupervised Learning</strong> — нет разметки, модель сама находит паттерны. Кластеризация клиентов: «похожие» должники → одна стратегия взыскания.</li>
<li><strong>Reinforcement Learning</strong> — агент действует и получает награды. Торговые боты, оптимизация маршрутов звонков.</li>
</ul>
<h4>Основные метрики</h4>
<table>
<tr><th>Метрика</th><th>Что означает</th><th>Когда важна</th></tr>
<tr><td>Accuracy</td><td>% правильных ответов</td><td>Сбалансированные классы</td></tr>
<tr><td>Precision</td><td>Из предсказанных «мошенников» — сколько реальных</td><td>Когда дорого ложное срабатывание</td></tr>
<tr><td>Recall</td><td>Из реальных «мошенников» — сколько поймали</td><td>Когда дорого пропустить</td></tr>
<tr><td>F1</td><td>Баланс Precision и Recall</td><td>Несбалансированные классы</td></tr>
<tr><td>ROC-AUC</td><td>Качество модели в целом</td><td>Сравнение моделей</td></tr>
</table>
<div class="co fintech"><span class="co-icon">🏦</span><span>ML в финтехе: кредитный скоринг (давать ли займ?), фрод-детекция (не мошенник ли?), AML (не отмывание ли денег?), прогноз просрочки (кто заплатит?), рекомендация канала взыскания (звонок vs SMS vs email — что эффективнее для этого клиента?).</span></div>`,
questions:[
{q:"Что такое машинное обучение? Объясните простыми словами.",a:`ML — это когда вместо того чтобы писать правила руками, мы показываем программе много примеров и она сама находит паттерны.<br><br>Аналогия: вместо того чтобы описать «что такое кот» (4 лапы, усы, хвост...), показываем 1 миллион фотографий с подписью «кот» / «не кот». Программа сама учится их различать.<br><br>В финтехе: вместо того чтобы писать правила «если просрочка >30 дней И доход <30к → плохой клиент», показываем исторические данные тысяч клиентов с исходами (вернул / не вернул). Модель сама находит признаки.`},
{q:"Что такое feature engineering?",a:`Feature engineering — процесс создания и отбора признаков (features) из сырых данных для обучения модели.<br><br>Пример: из таблицы payments создаём признаки для модели скоринга: «количество просрочек за последние 3 месяца», «средний платёж», «максимальная просрочка в днях», «отношение долга к доходу» (DTI). Сырые транзакции напрямую в модель не подают — создаём осмысленные признаки.<br><br>Задача аналитика: работая с data scientists, объяснять какие бизнес-признаки важны, и проверять что модель использует «правильные» признаки (например, не дискриминационные по полу или возрасту).`}
]},
{id:"9-2",title:"LLM, трансформеры и RAG",
theory:D.ragArch+`
<h4>Как работает LLM (простое объяснение)</h4>
<p>LLM (Large Language Model) — нейронная сеть обученная предсказывать следующий токен. Токен ≈ слово или его часть. Модель видела триллионы слов и научилась «чувствовать» язык.</p>
<p><strong>Трансформер</strong> — архитектура сети с механизмом внимания (attention): при обработке каждого слова модель смотрит на все остальные слова и взвешивает их важность. «Банк» в предложении про деньги получает другой вес, чем «банк» в предложении про реку.</p>
<p><strong>Fine-tuning vs RAG</strong>: Fine-tuning — дообучаем модель на своих данных (дорого, требует много данных, «вшиваем» знания в веса). RAG — при каждом запросе ищем релевантные документы и кладём в контекст (дёшево, данные легко обновлять, не «галлюцинирует» на ваших данных).</p>
<h4>Как строится RAG — по шагам</h4>
<p><strong>Этап 1. Индексация (офлайн, один раз + обновления):</strong></p>
<ul>
<li><strong>Загрузка</strong> — собираем документы: регламенты, PDF, Confluence, база знаний</li>
<li><strong>Chunking</strong> — режем на куски по 300–1000 токенов. Ключевое решение: слишком мелко — теряется контекст, слишком крупно — в чанк попадает мусор. Хорошая практика — резать по смысловым границам (заголовки, абзацы) с перекрытием 10–20%</li>
<li><strong>Embeddings</strong> — каждый чанк прогоняем через embedding-модель → вектор из ~1000 чисел, кодирующий смысл</li>
<li><strong>Запись в векторную БД</strong> — вектор + сам текст + метаданные (источник, дата, раздел)</li>
</ul>
<p><strong>Этап 2. Запрос (онлайн, на каждый вопрос):</strong></p>
<ul>
<li>Вопрос пользователя → тот же embedding → вектор</li>
<li><strong>Retrieval</strong> — ищем top-K ближайших чанков (косинусная близость). Часто гибрид: векторный поиск + классический keyword-поиск (BM25)</li>
<li><strong>Re-ranking</strong> (опционально) — отдельная модель пересортировывает найденное по релевантности, отсекает шум</li>
<li><strong>Генерация</strong> — промпт = системная инструкция + найденные чанки + вопрос → LLM отвечает с опорой на документы и ссылками на источники</li>
</ul>
<div class="co warn"><span class="co-icon">⚠️</span><span>90% проблем RAG — в качестве retrieval, а не в LLM. Если модель отвечает плохо — сначала проверь, ЧТО ей попало в контекст. Типичные причины: плохой chunking (разрезали таблицу пополам), устаревшие документы в индексе, вопрос сформулирован не так, как написано в документах (лечится query rewriting — LLM переформулирует вопрос перед поиском).</span></div>
<h4>Промпт-инжиниринг — что нужно знать</h4>
<ul>
<li><strong>System prompt</strong> — инструкция модели как себя вести (роль, стиль, ограничения)</li>
<li><strong>Few-shot</strong> — примеры в промпте: «вот 3 примера правильного ответа, теперь ответь на 4-й»</li>
<li><strong>Chain-of-thought</strong> — просим модель «думать вслух»: «объясни шаг за шагом»</li>
<li><strong>Structured output</strong> — просим ответ в JSON: проще парсить программно</li>
</ul>`,
questions:[
{q:"Что такое RAG и почему важен для финтеха?",a:`RAG (Retrieval Augmented Generation) — паттерн где перед ответом LLM мы ищем в векторной базе данных наиболее релевантные документы и кладём их в контекст модели.<br><br>Зачем: LLM не знает ваши внутренние документы (регламенты, процедуры взыскания, 230-ФЗ нормы). С RAG: пользователь спрашивает «можно ли звонить клиенту в воскресенье в 21:00?» → ищем релевантные части 230-ФЗ и регламентов → кладём в контекст → LLM отвечает с опорой на конкретный документ.<br><br>В финтехе RAG используется для: чат-бот поддержки по регламентам, автоматический поиск по кредитной документации, Q&A по нормативке ЦБ.`},
{q:"Что такое векторная база данных?",a:`Векторная БД хранит данные в виде числовых векторов (embeddings) — математическое представление смысла текста/изображения. Поиск по смыслу (semantic search), а не по ключевым словам.<br><br>Пример: «кредитный договор» и «договор займа» — разные слова, но в векторном пространстве близко друг к другу. Обычный SQL поиск их не свяжет. Векторная БД найдёт оба.<br><br>Популярные: Pinecone (облако), Chroma (local), Weaviate, Milvus, pgvector (расширение PostgreSQL — удобно если уже используешь Postgres).<br><br>В контексте RAG: документы → embeddings модель → векторная БД. При запросе: запрос → embedding → поиск ближайших векторов → топ-K релевантных документов.`},
{q:"Опишите пайплайн построения RAG-системы с нуля.",a:`Два этапа. <strong>Индексация:</strong> собираем документы → режем на чанки по 300-1000 токенов с перекрытием (по смысловым границам, не посреди таблицы) → каждый чанк через embedding-модель превращаем в вектор → пишем в векторную БД с метаданными (источник, дата).<br><br><strong>Запрос:</strong> вопрос пользователя → embedding → ищем top-K ближайших чанков → (опционально re-ranking) → собираем промпт: инструкция + найденные чанки + вопрос → LLM генерирует ответ со ссылками на источники.<br><br>Как аналитик, я бы в постановке на RAG-систему обязательно описал: источники данных и частоту обновления индекса, стратегию chunking, требования к качеству (метрики: recall@K для retrieval, оценка ответов), и fallback — что отвечать, если релевантных документов не нашлось (это важнее, чем кажется — лучше «не знаю», чем галлюцинация).`},
{q:"RAG отвечает плохо — как диагностировать?",a:`Правило: 90% проблем RAG — в retrieval, не в LLM. Диагностика по шагам:<br><br>1) Смотрю ЧТО попало в контекст — логирую найденные чанки. Часто там мусор или нет нужного документа.<br>2) Если нужный документ не нашёлся: проверяю chunking (не разрезали ли ответ пополам), пробую переформулировать запрос (query rewriting), добавляю keyword-поиск (гибрид BM25 + вектора).<br>3) Если документ нашёлся, но ответ плохой: проблема в промпте или модель игнорирует контекст — усиливаю инструкцию «отвечай ТОЛЬКО на основе документов».<br>4) Проверяю актуальность индекса — не отвечает ли система по устаревшему регламенту.`}
]},
{id:"9-3",title:"AI-агенты — строение и применение",
theory:D.agentLoop+`
<h4>AI Agent vs просто LLM</h4>
<p>Простой LLM: получил вопрос → дал ответ. Один шаг.</p>
<p>AI Agent: получил задачу → <strong>планирует</strong> что делать → <strong>использует инструменты</strong> (поиск, код, API) → видит результат → анализирует → планирует следующий шаг → ... → финальный ответ. Цикл Perception-Planning-Action-Observation.</p>
<h4>Tool Calling (Function Calling)</h4>
<p>LLM может «вызвать» инструмент: когда нужны свежие данные, он возвращает structured output с названием инструмента и параметрами. Приложение выполняет инструмент, возвращает результат модели, та продолжает рассуждение.</p>
<h4>Фреймворки для AI-агентов</h4>
<ul>
<li><strong>LangChain</strong> — наиболее популярный, много готовых интеграций (tools, memory, RAG)</li>
<li><strong>AutoGen</strong> (Microsoft) — multi-agent: несколько агентов общаются и решают задачи совместно</li>
<li><strong>CrewAI</strong> — агенты с ролями (researcher, writer, coder) как команда</li>
<li><strong>LlamaIndex</strong> — фокус на RAG и работе с документами</li>
</ul>
<div class="co ai"><span class="co-icon">🤖</span><span>Применение AI-агентов в финтехе: автоматизация KYC (проверка документов), агент анализирует звонок коллектора и генерирует резюме, агент мониторит новости и сигнализирует об изменениях в регуляторике, автоматическое заполнение кредитного досье.</span></div>`,
questions:[
{q:"Чем AI-агент отличается от просто запроса к ChatGPT?",a:`Простой запрос к LLM — один шаг: вопрос → ответ из памяти модели. Агент — многошаговый цикл с доступом к инструментам и памяти.<br><br>Пример задачи: «Проверь актуальный ключ ставки ЦБ и рассчитай штраф по займу №777». Простой LLM: откажется (не знает актуальную ставку) или придумает. Агент: 1) вызовет инструмент «поиск по сайту ЦБ» → получит 16% 2) вызовет инструмент «запрос в БД по займу №777» → получит сумму 3) рассчитает штраф 4) вернёт ответ с источниками.<br><br>Агент может итерировать: если первый поиск дал плохой результат — переформулирует запрос и ищет снова.`},
{q:"Как использовать AI в работе системного аналитика прямо сейчас?",a:`Практические кейсы которые работают уже сейчас:<br><br>
<strong>Генерация постановок:</strong> описываешь задачу голосом/текстом → AI генерирует черновик ЧТЗ → ты дополняешь и уточняешь. Экономит 30-50% времени.<br><br>
<strong>Анализ требований:</strong> «найди противоречия в этом ТЗ», «какие edge cases я пропустил».<br><br>
<strong>Работа с кодом:</strong> «объясни что делает этот endpoint», «переведи SOAP WSDL в понятную таблицу».<br><br>
<strong>SQL-запросы:</strong> описываешь задачу на русском → получаешь готовый запрос → проверяешь логику.<br><br>
<strong>Встречи:</strong> AI транскрибирует и создаёт summary встречи с action items.`},
{q:"Что такое hallucination в LLM и как с этим работать?",a:`Hallucination — модель уверенно выдаёт неверную информацию. LLM не «знает» факты, она предсказывает следующий токен. Иногда «логичный» следующий токен — неверный факт.<br><br>Как бороться в продакшне: RAG (давать модели реальные документы вместо полагания на память), structured output + валидация (проверяем ответ программно), Temperature=0 (более детерминированные ответы), верификация критичных фактов через tool calling (пусть модель сама проверит через API).<br><br>В финтехе: никогда не давать LLM принимать финансовые решения без проверки. AI — помощник/черновик, финальное решение — человек или правило.`}
]},
{id:"9-4",title:"AI в финтехе — применения и риски",
theory:`<h4>Где AI реально работает в финансах</h4>
<div class="cmp-grid">
  <div class="cmp-card" style="background:#f0fdf4;border-color:#bbf7d0">
    <div class="cmp-head" style="color:#065f52">Кредитный скоринг</div>
    <div class="cmp-list" style="font-size:12px;color:#065f52">ML-модель анализирует сотни признаков: транзакционная история, поведение в приложении, социальные данные. Точнее классических скоринговых карт.</div>
  </div>
  <div class="cmp-card" style="background:#fff1f2;border-color:#fecdd3">
    <div class="cmp-head" style="color:#881337">Фрод-детекция</div>
    <div class="cmp-list" style="font-size:12px;color:#881337">Real-time классификация каждой транзакции: мошенничество или нет. Аномальный паттерн → автоматическая блокировка за миллисекунды.</div>
  </div>
  <div class="cmp-card" style="background:#eff6ff;border-color:#bfdbfe">
    <div class="cmp-head" style="color:#1e40af">AML мониторинг</div>
    <div class="cmp-list" style="font-size:12px;color:#1e40af">Граф транзакций + ML: выявление схем отмывания денег. 115-ФЗ требует AML — AI помогает снизить false positive.</div>
  </div>
  <div class="cmp-card" style="background:#fef3c7;border-color:#fde68a">
    <div class="cmp-head" style="color:#92400e">Взыскание</div>
    <div class="cmp-list" style="font-size:12px;color:#92400e">Прогноз вероятности выплаты, оптимальный канал контакта, лучшее время звонка. AI увеличивает конверсию коллекторов.</div>
  </div>
  <div class="cmp-card" style="background:#f5f3ff;border-color:#ddd6fe">
    <div class="cmp-head" style="color:#4c1d95">Чат-боты</div>
    <div class="cmp-list" style="font-size:12px;color:#4c1d95">LLM + RAG по документации: отвечает клиентам 24/7, передаёт сложные случаи живому оператору.</div>
  </div>
  <div class="cmp-card" style="background:#ecfdf5;border-color:#a7f3d0">
    <div class="cmp-head" style="color:#064e3b">NLP для договоров</div>
    <div class="cmp-list" style="font-size:12px;color:#064e3b">Автоматический анализ кредитных договоров, поиск нестандартных условий, сравнение с шаблоном.</div>
  </div>
</div>
<div class="co warn"><span class="co-icon">⚠️</span><span>Риски AI в финансах: объяснимость (регулятор требует объяснить почему отказали в кредите — «так сказала нейросеть» не подходит), дискриминация (модель не должна дискриминировать по полу/возрасту/этносу), adversarial attacks (мошенники могут «подбирать» транзакции чтобы обмануть детектор).</span></div>`,
questions:[
{q:"Что такое XAI (объяснимый AI) и зачем это нужно банку?",a:`XAI (Explainable AI) — методы которые делают решения ML-модели понятными для человека. Модель говорит не просто «отказать» но и «почему»: «основные причины отказа: высокое DTI (70%), 3 просрочки за год, низкий стаж работы».<br><br>Зачем банку: ЦБ и ЕЦБ требуют объяснимости кредитных решений (EU AI Act, 353-П). Клиент имеет право знать причину отказа. Команда может проверить что модель не использует дискриминационные признаки.<br><br>Инструменты: SHAP (SHapley Additive exPlanations) — объясняет вклад каждого признака в решение. LIME (Local Interpretable Model-agnostic Explanations). Для задачи аналитика: требовать от data scientists что модель в продакшне должна поддерживать объяснения решений.`}
]}
]},

{id:"b10",icon:"🏛️",title:"Финтех и блокчейн",tag:"специализация",color:"rose",
desc:"Специфика работы СА в банке, регулирование, блокчейн, смарт-контракты, DeFi.",
topics:[
{id:"10-1",title:"Финтех — специфика для аналитика",
theory:`<p>В финтехе (особенно в банке) у аналитика дополнительные требования которых нет в обычных IT-проектах:</p>
<ul>
<li><strong>Регуляторные требования</strong> — 115-ФЗ (ПОД/ФТ), 152-ФЗ (персданные), 230-ФЗ (коллекторы), требования ЦБ. Всё должно соответствовать регулированию.</li>
<li><strong>ACID-критичность</strong> — любые операции с деньгами требуют строгой консистентности.</li>
<li><strong>Аудит-трейл</strong> — каждое действие логируется с timestamp, user_id, данными до/после. Требование регулятора и безопасности.</li>
<li><strong>Идемпотентность платежей</strong> — платёж не должен выполниться дважды даже при сетевых проблемах.</li>
<li><strong>SLA/SLO</strong> — строгие требования к доступности. Downtime = потери денег и штрафы регулятора.</li>
</ul>
<div class="co fintech"><span class="co-icon">🏦</span><span>Специфика 230-ФЗ для робота-коллектора Сбера: время звонков ограничено (8-22 будни, 9-20 выходные), количество звонков (1 в сутки, 2 в неделю, 8 в месяц), запрет скрытых номеров. Всё это — требования к системе которые аналитик должен заложить в постановку.</span></div>`,
questions:[
{q:"Чем работа СА в банке отличается от обычной IT-компании?",a:`Три главных отличия: 1) Регуляторная нагрузка — любое решение проверяем на соответствие ЦБ и ФЗ. Аналитик должен понимать хотя бы базовые требования. 2) ACID-critical — ошибки в финансовых расчётах недопустимы, всё требует транзакционной целостности. 3) Медленнее процессы — из-за безопасности, юридической проверки, аудита. Зато стабильность и зарплата выше.<br><br>Также важна документация: в банке всё документируется для аудита. Устные договорённости не работают.`}
]},
{id:"10-2",title:"Блокчейн и крипта — для аналитика",
theory:`<p><strong>Блокчейн</strong> — распределённый реестр (ledger), записи хранятся в цепочке блоков, каждый ссылается на предыдущий через криптографический хеш. Изменить один блок = пересчитать все последующие = практически невозможно.</p>
<p><strong>Консенсус:</strong> PoW (Proof of Work) — «кто первый решит задачу» (Bitcoin, много энергии). PoS (Proof of Stake) — «кто поставил больше монет в залог» (Ethereum, экономнее).</p>
<p><strong>Смарт-контракт</strong> — программный код на блокчейне который автоматически выполняет условия без посредника. «Если эскроу-счёт получил N рублей AND прошло 30 дней → перевести продавцу». Нельзя изменить после деплоя.</p>
<p><strong>Токены:</strong> Fungible (ERC-20) — взаимозаменяемые как монеты. NFT — уникальные. DeFi — финансовые сервисы (кредитование, обмен) через смарт-контракты без банков.</p>
<div class="co example"><span class="co-icon">🔗</span><span>Где блокчейн реально полезен: международные переводы без SWIFT-посредников (быстрее, дешевле), верификация документов (диплом на блокчейне нельзя подделать), DeFi (кредит без банка под залог криптовалюты).</span></div>`,
questions:[
{q:"Объясните блокчейн простыми словами.",a:`Блокчейн — публичная книга учёта которую ведут тысячи компьютеров одновременно и никто не может подделать запись без согласия большинства.<br><br>Аналогия: Google Таблица которую видят все, и где каждая строка содержит подпись предыдущей. Изменить строку №5 = пересчитать подписи строк 6,7,8... и сделать это быстрее всей сети. Практически невозможно.<br><br>Применение в финтехе: международные переводы без SWIFT, смарт-контракты для автоматических выплат, NFT как цифровые активы, DeFi как банкинг без банка.`}
]}
]},

{id:"b11",icon:"📈",title:"Рост до Senior и архитектора",tag:"карьера",color:"green",
desc:"Паттерны GoF, DDD, trade-off мышление. Как выглядит архитектурное интервью.",
topics:[
{id:"11-1",title:"Паттерны GoF и DDD",
theory:`<p>Обязательные паттерны для сеньора:</p>
<ul>
<li><strong>Strategy</strong> — взаимозаменяемые алгоритмы за интерфейсом. Разные стратегии начисления пени → все реализуют IPenaltyStrategy.</li>
<li><strong>Observer</strong> — подписчики реагируют на события. Концептуально = хореография сервисов через Kafka.</li>
<li><strong>Factory</strong> — создание объектов без указания конкретного класса. NotificationFactory → SmsNotification или PushNotification.</li>
<li><strong>Adapter</strong> — приведение одного интерфейса к другому. SOAP-сервис банка вызываем как REST через Adapter.</li>
<li><strong>Facade</strong> — упрощённый интерфейс поверх сложной подсистемы. API Gateway по сути Facade.</li>
</ul>
<p><strong>DDD (Domain-Driven Design)</strong>: Bounded Context — граница где термины однозначны («Клиент» в взыскании ≠ «Клиент» в скоринге). Ubiquitous Language — единый язык для бизнеса и разработки. Aggregate — объекты управляемые как единое целое (Дело взыскания: задолженности + история + статусы).</p>
<div class="co tip"><span class="co-icon">💡</span><span>Практическая ценность DDD: границы контекстов почти всегда совпадают с границами микросервисов. Правильно определил контексты → правильно нарезал сервисы.</span></div>`,
questions:[
{q:"Объясните ООП принципы простыми словами.",a:`Инкапсуляция: скрываем детали реализации за интерфейсом. Вызываю calculateDebt() — не знаю как считает, знаю что получу число. API — классическая инкапсуляция.<br><br>Наследование: дочерний класс берёт свойства родителя. BaseNotification → SmsNotification, PushNotification.<br><br>Полиморфизм: один вызов, разное поведение. notify() для SMS и Push — одна точка вызова, разная логика.<br><br>Абстракция: описываем только важное для нашей задачи. Клиент в CRM взыскания — долг, контакты, история. Цвет глаз неинтересен.`}
]},
{id:"11-2",title:"Как пройти архитектурное интервью",
theory:`<p>Алгоритм: 1) Уточнить требования (5 мин, НЕ рисовать сразу). 2) Оценить масштаб. 3) Высокоуровневая схема. 4) Углубиться в 1-2 ключевых компонента. 5) Отказоустойчивость и мониторинг.</p>
<p><strong>Trade-off мышление</strong> — главный признак архитектора. Хороший ответ: «в данном контексте выбираю X, потому что [бизнес-причина], плачу за это [технический компромисс], и вот когда бы выбрал иначе». Не «единственно верный ответ».</p>
<div class="co warn"><span class="co-icon">⚠️</span><span>Частая ошибка: начать рисовать архитектуру сразу после формулировки задачи, не проговорив требования. Это сразу показывает уровень ниже сеньора.</span></div>`,
questions:[
{q:"Куда расти — в архитектуру или в продукт?",a:`Технический трек (→ Solution Architect): кайф от системного дизайна, от того что придумал интеграцию и она работает красиво. Нужно прокачивать: CAP теорема, паттерны, DDD, высоконагруженные системы.<br><br>Продуктовый трек (→ Product Owner): кайф от встречи где убедил бизнес что решаете правильную проблему. Нужно: Product management, OKR, P&L, приоритизация, переговоры.<br><br>Практический совет: попробуй оба по 2-3 месяца. Поговори с архитектором и PO о реальном дне. Смотри от чего больше энергии, а не усталости. Тело не врёт.`}
]}
]},

{id:"b12",icon:"🎯",title:"Подготовка к интервью",tag:"финал",color:"green",
desc:"STAR метод, рассказ о себе, типичные ошибки. Как вести себя на сеньорском собеседовании.",
topics:[
{id:"12-1",title:"Структура рассказа о себе",
theory:`<p>Рассказ о себе — первое впечатление. Структура для СА/финтех (2-3 минуты):</p>
<ol style="font-size:14px;padding-left:18px">
<li>Текущая роль + компания + домен + ключевая задача</li>
<li>Архитектуры: монолит, МСА, переход с монолита</li>
<li>Интеграции: REST, Kafka, SOAP, gRPC, WebSocket — что реально использовал</li>
<li>Нотации: BPMN, UML Sequence, State Machine — что рисовал</li>
<li>БД: PostgreSQL, Redis, MongoDB</li>
<li>Методология: Scrum/Kanban, Jira, Confluence</li>
</ol>
<div class="co tip"><span class="co-icon">💡</span><span>Не перечисляй ВСЁ что знаешь. Лучше 3-4 вещи в которых уверен и можешь объяснить с примером, чем 15 пунктов «знаю поверхностно».</span></div>
<p><strong>Метод STAR</strong> для поведенческих вопросов: Situation (ситуация) → Task (задача) → Action (что сделал ты) → Result (результат, желательно в цифрах).</p>`,
questions:[
{q:"Как правильно рассказать о себе?",a:`Начинаю с текущей позиции: «Работаю системным аналитиком в [компания] на проекте [название] — это система [что делает]. Основная задача — [ключевая ответственность]».<br><br>По стеку: «Используем микросервисную архитектуру. Сервисы общаются по REST и Kafka. Описываю интеграции через OpenAPI, рисую UML Sequence диаграммы. Для процессов — BPMN. БД — PostgreSQL, Redis для кэша».<br><br>Заканчиваю: «Ищу [что именно]». Всё — 2-3 минуты. Не пересказываю резюме — его уже читали.`},
{q:"Как отвечать на вопрос о котором не знаешь?",a:`Честность + ход мысли лучше притворяться знающим. Варианты:<br><br>«Не работал с этим напрямую, но по аналогии с [знакомым инструментом] предположу что...»<br><br>«Точного определения не помню, но по смыслу это работает вот так...» — и объяснить суть.<br><br>«Это вне зоны моей экспертизы, но я бы подошёл к изучению вот так...»<br><br>На сеньорском уровне важен ход мысли, а не зазубренные определения. Интервьюер часто спрашивает о чём-то специфичном именно чтобы посмотреть как ты реагируешь на незнакомое.`}
]}
]}
];
return {D,DATA};
})();
