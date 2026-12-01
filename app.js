(function () {
  const EXAM = window.MI_EXAM_GUIDE;
  const RULES = window.MI_RULES_DATA;
  const QUIZ = window.MI_QUIZ_DATA;
  const GAMES = window.MI_GAMES_DATA;

  const DONE_KEY = "mi_driver_done_v2";
  const CHECKS_KEY = "mi_driver_checks_v1";
  const WRONG_KEY = "mi_driver_wrong_v1";
  const BEST_KEY = "mi_driver_best_exam_v1";
  const RATE_KEY = "mi_driver_speech_rate_v1";
  const CARD_MASTERED_KEY = "mi_driver_card_mastered_v1";
  const CARD_RETRY_KEY = "mi_driver_card_retry_v1";
  const TF_BEST_KEY = "mi_driver_tf_best_v1";

  const savedRate = parseFloat(localStorage.getItem(RATE_KEY) || "0.92");

  const state = {
    tab: "exam",
    examSub: "all",
    activeModuleId: RULES.modules[0].id,
    moduleFilter: "all",
    doneIds: new Set(JSON.parse(localStorage.getItem(DONE_KEY) || "[]")),
    checkedIds: new Set(JSON.parse(localStorage.getItem(CHECKS_KEY) || "[]")),
    wrongIds: new Set(JSON.parse(localStorage.getItem(WRONG_KEY) || "[]")),
    bestExam: JSON.parse(localStorage.getItem(BEST_KEY) || "null"),
    speechRate: isNaN(savedRate) ? 0.92 : savedRate,

    signFilter: "all",
    flippedSigns: new Set(),
    showShapesGuide: false,
    showSignSheet: false,
    show54Answers: false,

    glossaryMode: "vocab",
    vocabQuery: "",

    quizMode: null,
    quizDeferred: false,
    quizQuestions: [],
    quizIdx: 0,
    quizAnswers: {},
    quizShowTr: false,
    quizShowAllTrOptions: true,
    quizFinished: false,
    quizReviewFilter: "all",
    lightbox: null,
    cardsFullscreen: false,
    drawerOpen: false,

    gameSub: "swipe",
    cardMasteredIds: new Set(JSON.parse(localStorage.getItem(CARD_MASTERED_KEY) || "[]")),
    cardRetryIds: new Set(JSON.parse(localStorage.getItem(CARD_RETRY_KEY) || "[]")),
    swipeDeckId: "signs",
    swipeQueue: [],
    swipeIdx: 0,
    swipeFlipped: false,
    swipeStreak: 0,
    swipeHistory: [],
    swipeAnimating: false,

    tfQueue: [],
    tfIdx: 0,
    tfScore: 0,
    tfStreak: 0,
    tfBest: Number(localStorage.getItem(TF_BEST_KEY) || "0") || 0,
    tfLastResult: null,
    tfFinished: false,

    matchType: "signs",
    matchTiles: [],
    matchSelected: null,
    matchMatchedIds: new Set(),
    matchWrongPair: [],
    matchMoves: 0,
    matchSound: true
  };

  function saveSet(key, set) {
    localStorage.setItem(key, JSON.stringify([...set]));
  }

  function totalRuleCount() {
    return RULES.modules.reduce((acc, m) => acc + m.items.length, 0);
  }

  const TAB_TITLES = {
    exam: "📋 Sınav & Süreç",
    modules: "📚 Konular",
    signs: "🛑 Trafik İşaretleri",
    glossary: "📖 Sözlük & Panel",
    cards: "🃏 Kart Oyunu",
    quiz: "📝 Deneme Sınavı"
  };

  function setDrawerOpen(open) {
    state.drawerOpen = !!open;
    const drawer = document.getElementById("sideDrawer");
    const backdrop = document.getElementById("drawerBackdrop");
    if (drawer && drawer.classList && typeof drawer.classList.toggle === "function") {
      drawer.classList.toggle("open", state.drawerOpen);
    }
    if (drawer && typeof drawer.setAttribute === "function") {
      drawer.setAttribute("aria-hidden", state.drawerOpen ? "false" : "true");
    }
    if (backdrop && backdrop.classList && typeof backdrop.classList.toggle === "function") {
      backdrop.classList.toggle("open", state.drawerOpen);
    }
  }

  function updateHeaderUI() {
    const total = totalRuleCount();
    const done = state.doneIds.size;
    const pct = total ? Math.round((done / total) * 100) : 0;
    const bestTxt = state.bestExam ? ` | En İyi Sınav: %${state.bestExam.pct}` : "";

    const titleEl = document.getElementById("headerTitle");
    if (titleEl) titleEl.textContent = TAB_TITLES[state.tab] || "🚗 Michigan Ehliyet";

    const pill = document.getElementById("progressPill");
    if (pill) pill.textContent = `%${pct}`;

    const dProg = document.getElementById("drawerProgress");
    if (dProg) dProg.textContent = `İlerleme: ${done}/${total} (%${pct})${bestTxt}`;

    const speedBtn = document.getElementById("speechSpeedBtn");
    if (speedBtn) speedBtn.textContent = state.speechRate < 0.8 ? "🐢" : "🔊";

    const dSpeedBtn = document.getElementById("drawerSpeedBtn");
    if (dSpeedBtn) {
      dSpeedBtn.textContent = state.speechRate < 0.8 ? "🐢 Ses Hızı: Yavaş" : "🔊 Ses Hızı: Normal";
    }

    document.querySelectorAll(".drawer-item[data-tab]").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tab === state.tab);
    });
  }

  function speakEn(text) {
    if (!("speechSynthesis" in window)) {
      alert("Tarayıcınız sesli okuma (Speech Synthesis) özelliğini desteklemiyor.");
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = state.speechRate;
    window.speechSynthesis.speak(u);
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function wrapSvgLines(text, maxCharsPerLine) {
    const words = String(text).split(/\s+/).filter(Boolean);
    const lines = [];
    let curr = "";
    words.forEach(w => {
      if (!curr) curr = w;
      else if ((curr + " " + w).length <= maxCharsPerLine) curr += " " + w;
      else {
        lines.push(curr);
        curr = w;
      }
    });
    if (curr) lines.push(curr);
    return lines.slice(0, 3);
  }

  function renderSvgTextLines(lines, x, centerY, lineHeight, fill, fontSize) {
    const startY = centerY - ((lines.length - 1) * lineHeight) / 2;
    return lines.map((ln, idx) =>
      `<tspan x="${x}" y="${(startY + idx * lineHeight).toFixed(1)}">${escapeHtml(ln)}</tspan>`
    ).join("");
  }

  function renderSignSvg(sign) {
    const label = String(sign.label || "");
    switch (sign.shape) {
      case "octagon":
        return `<svg viewBox="0 0 100 100" width="96" height="96">
          <polygon points="30,6 70,6 94,30 94,70 70,94 30,94 6,70 6,30" fill="#dc2626" stroke="#ffffff" stroke-width="3"/>
          <text x="50" y="57" text-anchor="middle" fill="#ffffff" font-weight="800" font-size="22" font-family="sans-serif">STOP</text>
        </svg>`;
      case "triangle":
        return `<svg viewBox="0 0 100 100" width="96" height="96">
          <polygon points="8,14 92,14 50,88" fill="#ffffff" stroke="#dc2626" stroke-width="9" stroke-linejoin="round"/>
          <text x="50" y="39" text-anchor="middle" fill="#dc2626" font-weight="800" font-size="14" font-family="sans-serif">YIELD</text>
        </svg>`;
      case "circle-red":
        return `<svg viewBox="0 0 100 100" width="96" height="96">
          <circle cx="50" cy="50" r="44" fill="#dc2626" stroke="#ffffff" stroke-width="3"/>
          <rect x="16" y="42" width="68" height="16" rx="2" fill="#ffffff"/>
          <text x="50" y="29" text-anchor="middle" fill="#ffffff" font-weight="800" font-size="11" font-family="sans-serif">DO NOT</text>
          <text x="50" y="76" text-anchor="middle" fill="#ffffff" font-weight="800" font-size="11" font-family="sans-serif">ENTER</text>
        </svg>`;
      case "rect-red":
        return `<svg viewBox="0 0 110 80" width="104" height="76">
          <rect x="4" y="8" width="102" height="64" rx="6" fill="#dc2626" stroke="#ffffff" stroke-width="3"/>
          <text x="55" y="36" text-anchor="middle" fill="#ffffff" font-weight="800" font-size="16" font-family="sans-serif">WRONG</text>
          <text x="55" y="58" text-anchor="middle" fill="#ffffff" font-weight="800" font-size="16" font-family="sans-serif">WAY</text>
        </svg>`;
      case "rect-black":
        return `<svg viewBox="0 0 110 80" width="104" height="76">
          <rect x="4" y="12" width="102" height="56" rx="4" fill="#111827"/>
          <text x="55" y="38" text-anchor="middle" fill="#ffffff" font-weight="800" font-size="15" font-family="sans-serif">ONE WAY</text>
          <text x="55" y="59" text-anchor="middle" fill="#ffffff" font-weight="800" font-size="18" font-family="sans-serif">→</text>
        </svg>`;
      case "rect-white": {
        const lines = wrapSvgLines(label, 9);
        const tspans = renderSvgTextLines(lines, 50, 56, 20, "#111827", 14);
        return `<svg viewBox="0 0 100 112" width="88" height="98">
          <rect x="10" y="6" width="80" height="100" rx="6" fill="#ffffff" stroke="#111827" stroke-width="4"/>
          <text text-anchor="middle" fill="#111827" font-weight="800" font-size="14" font-family="sans-serif">${tspans}</text>
        </svg>`;
      }
      case "rect-prohibit":
        return `<svg viewBox="0 0 100 100" width="92" height="92">
          <rect x="8" y="8" width="84" height="84" rx="6" fill="#ffffff" stroke="#111827" stroke-width="4"/>
          <path d="M36 66 V42 A14 14 0 0 1 64 42 V64" fill="none" stroke="#111827" stroke-width="5" stroke-linecap="round"/>
          <polygon points="64,70 57,59 71,59" fill="#111827"/>
          <circle cx="50" cy="50" r="31" fill="none" stroke="#dc2626" stroke-width="7"/>
          <line x1="28" y1="28" x2="72" y2="72" stroke="#dc2626" stroke-width="7"/>
        </svg>`;
      case "pentagon":
        return `<svg viewBox="0 0 100 100" width="94" height="94">
          <polygon points="50,6 92,38 78,92 22,92 8,38" fill="#d9f99d" stroke="#111827" stroke-width="3.5"/>
          <text x="50" y="57" text-anchor="middle" fill="#111827" font-weight="800" font-size="14" font-family="sans-serif">SCHOOL</text>
        </svg>`;
      case "circle-yellow":
        return `<svg viewBox="0 0 100 100" width="94" height="94">
          <circle cx="50" cy="50" r="44" fill="#facc15" stroke="#111827" stroke-width="3.5"/>
          <line x1="19" y1="19" x2="81" y2="81" stroke="#111827" stroke-width="5"/>
          <line x1="81" y1="19" x2="19" y2="81" stroke="#111827" stroke-width="5"/>
          <text x="23" y="56" text-anchor="middle" fill="#111827" font-weight="800" font-size="17" font-family="sans-serif">R</text>
          <text x="77" y="56" text-anchor="middle" fill="#111827" font-weight="800" font-size="17" font-family="sans-serif">R</text>
        </svg>`;
      case "crossbuck":
        return `<svg viewBox="0 0 100 100" width="94" height="94">
          <line x1="14" y1="22" x2="86" y2="78" stroke="#111827" stroke-width="18" stroke-linecap="square"/>
          <line x1="86" y1="22" x2="14" y2="78" stroke="#111827" stroke-width="18" stroke-linecap="square"/>
          <line x1="14" y1="22" x2="86" y2="78" stroke="#ffffff" stroke-width="14" stroke-linecap="square"/>
          <line x1="86" y1="22" x2="14" y2="78" stroke="#ffffff" stroke-width="14" stroke-linecap="square"/>
          <text x="50" y="42" text-anchor="middle" fill="#111827" font-weight="800" font-size="8.5" font-family="sans-serif">RAILROAD</text>
          <text x="50" y="64" text-anchor="middle" fill="#111827" font-weight="800" font-size="8.5" font-family="sans-serif">CROSSING</text>
        </svg>`;
      case "pennant":
        return `<svg viewBox="0 0 112 80" width="106" height="76">
          <polygon points="8,8 104,40 8,72" fill="#facc15" stroke="#111827" stroke-width="3" stroke-linejoin="round"/>
          <text x="41" y="37" text-anchor="middle" fill="#111827" font-weight="800" font-size="9.5" font-family="sans-serif">NO PASSING</text>
          <text x="41" y="50" text-anchor="middle" fill="#111827" font-weight="800" font-size="9.5" font-family="sans-serif">ZONE</text>
        </svg>`;
      case "smv":
        return `<svg viewBox="0 0 100 100" width="92" height="92">
          <polygon points="50,12 90,84 10,84" fill="#f97316" stroke="#dc2626" stroke-width="9" stroke-linejoin="round"/>
          <text x="50" y="69" text-anchor="middle" fill="#111827" font-weight="800" font-size="12" font-family="sans-serif">SMV</text>
        </svg>`;
      case "shield":
        return `<svg viewBox="0 0 100 100" width="92" height="92">
          <path d="M12,18 Q50,8 88,18 L86,52 Q84,82 50,92 Q16,82 14,52 Z" fill="#1d4ed8" stroke="#ffffff" stroke-width="3"/>
          <path d="M13,18 Q50,9 87,18 L87,32 L13,32 Z" fill="#dc2626"/>
          <text x="50" y="27" text-anchor="middle" fill="#ffffff" font-weight="800" font-size="8" font-family="sans-serif">INTERSTATE</text>
          <text x="50" y="66" text-anchor="middle" fill="#ffffff" font-weight="800" font-size="24" font-family="sans-serif">75</text>
        </svg>`;
      case "badge":
        return `<svg viewBox="0 0 100 100" width="92" height="92">
          <path d="M22,12 L50,20 L78,12 L88,28 L82,78 Q50,92 18,78 L12,28 Z" fill="#ffffff" stroke="#111827" stroke-width="4"/>
          <text x="50" y="38" text-anchor="middle" fill="#111827" font-weight="800" font-size="11" font-family="sans-serif">US</text>
          <text x="50" y="67" text-anchor="middle" fill="#111827" font-weight="800" font-size="24" font-family="sans-serif">23</text>
        </svg>`;
      case "state-diamond":
        return `<svg viewBox="0 0 100 100" width="92" height="92">
          <polygon points="50,6 94,50 50,94 6,50" fill="#ffffff" stroke="#111827" stroke-width="4"/>
          <text x="50" y="42" text-anchor="middle" fill="#111827" font-weight="800" font-size="11" font-family="sans-serif">M</text>
          <text x="50" y="66" text-anchor="middle" fill="#111827" font-weight="800" font-size="22" font-family="sans-serif">14</text>
        </svg>`;
      case "county-pentagon":
        return `<svg viewBox="0 0 100 100" width="92" height="92">
          <polygon points="16,12 84,12 88,68 50,90 12,68" fill="#1d4ed8" stroke="#facc15" stroke-width="3.5"/>
          <text x="50" y="34" text-anchor="middle" fill="#facc15" font-weight="800" font-size="10" font-family="sans-serif">COUNTY</text>
          <text x="50" y="65" text-anchor="middle" fill="#facc15" font-weight="800" font-size="22" font-family="sans-serif">42</text>
        </svg>`;
      case "diamond-fluo":
      case "diamond-orange":
      case "diamond-pink":
      case "diamond":
      default: {
        let bg = "#facc15";
        if (sign.shape === "diamond-orange") bg = "#f97316";
        else if (sign.shape === "diamond-pink") bg = "#f472b6";
        else if (sign.shape === "diamond-fluo") bg = "#d9f99d";
        const lines = wrapSvgLines(label, 9);
        const tspans = renderSvgTextLines(lines, 50, 52, 13, "#111827", 9.5);
        return `<svg viewBox="0 0 100 100" width="94" height="94">
          <polygon points="50,5 95,50 50,95 5,50" fill="${bg}" stroke="#111827" stroke-width="3" stroke-linejoin="round"/>
          <text text-anchor="middle" fill="#111827" font-weight="800" font-size="9.5" font-family="sans-serif">${tspans}</text>
        </svg>`;
      }
    }
  }

  window.renderSignSvg = renderSignSvg;

  function renderDiagramCard(img) {
    return `
      <div class="diagram-card">
        <img class="zoomable-img" src="${escapeHtml(img.src)}" alt="${escapeHtml(img.captionTr)}" data-zoom-src="${escapeHtml(img.src)}" data-zoom-cap="${escapeHtml(img.captionTr)}" loading="lazy" />
        <div class="diagram-cap">${escapeHtml(img.captionTr)}</div>
        <span class="zoom-hint">🔍 Büyütmek için dokunun</span>
      </div>`;
  }

  function renderHillParkingSvg() {
    return `
      <div class="hill-svg-box">
        <svg viewBox="0 0 660 190" width="100%" style="max-width:640px;height:auto">
          <rect x="0" y="0" width="660" height="190" rx="10" fill="#f8fafc"/>
          <!-- Panel 1: Downhill with curb -->
          <rect x="10" y="10" width="206" height="170" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
          <text x="113" y="30" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a" font-family="sans-serif">Yokuş Aşağı (Kaldırımlı)</text>
          <rect x="148" y="45" width="16" height="105" fill="#94a3b8"/>
          <text x="174" y="100" font-size="9.5" fill="#475569" font-family="sans-serif">Kaldırım</text>
          <rect x="92" y="62" width="44" height="74" rx="8" fill="#facc15" stroke="#111827" stroke-width="2"/>
          <rect x="86" y="108" width="8" height="18" rx="2" fill="#111827" transform="rotate(-28 90 117)"/>
          <rect x="134" y="108" width="8" height="18" rx="2" fill="#111827" transform="rotate(-28 138 117)"/>
          <line x1="114" y1="68" x2="114" y2="128" stroke="#111827" stroke-width="1.5" stroke-dasharray="3,2"/>
          <path d="M126 138 L142 152" stroke="#dc2626" stroke-width="2.5" marker-end="none"/>
          <text x="113" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d" font-family="sans-serif">Tekerlekler KALDIRIMA DOĞRU →</text>

          <!-- Panel 2: Uphill with curb -->
          <rect x="227" y="10" width="206" height="170" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
          <text x="330" y="30" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a" font-family="sans-serif">Yokuş Yukarı (Kaldırımlı)</text>
          <rect x="365" y="45" width="16" height="105" fill="#94a3b8"/>
          <text x="391" y="100" font-size="9.5" fill="#475569" font-family="sans-serif">Kaldırım</text>
          <rect x="309" y="62" width="44" height="74" rx="8" fill="#facc15" stroke="#111827" stroke-width="2"/>
          <rect x="303" y="70" width="8" height="18" rx="2" fill="#111827" transform="rotate(-30 307 79)"/>
          <rect x="351" y="70" width="8" height="18" rx="2" fill="#111827" transform="rotate(-30 355 79)"/>
          <text x="330" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="#1d4ed8" font-family="sans-serif">← Tekerlekler KALDIRIMDAN DIŞARI</text>

          <!-- Panel 3: No curb -->
          <rect x="444" y="10" width="206" height="170" rx="8" fill="#ffffff" stroke="#e2e8f0"/>
          <text x="547" y="30" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a" font-family="sans-serif">Kaldırım Taşı YOKSA</text>
          <line x1="585" y1="45" x2="585" y2="150" stroke="#64748b" stroke-width="2" stroke-dasharray="5,4"/>
          <text x="592" y="100" font-size="9.5" fill="#475569" font-family="sans-serif">Yol Dışı</text>
          <rect x="526" y="62" width="44" height="74" rx="8" fill="#facc15" stroke="#111827" stroke-width="2"/>
          <rect x="520" y="70" width="8" height="18" rx="2" fill="#111827" transform="rotate(30 524 79)"/>
          <rect x="568" y="70" width="8" height="18" rx="2" fill="#111827" transform="rotate(30 572 79)"/>
          <text x="547" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="#15803d" font-family="sans-serif">Tekerlekler SAĞA (Yol Dışına) →</text>
        </svg>
        <div class="diagram-cap">Yokuşta Park Kuralı (Sayfa 69): Araç kayarsa trafiğe değil kenara doğru dayanmalıdır — daima el frenini çekin!</div>
      </div>`;
  }

  function renderExamTab() {
    const subs = [
      { id: "all", label: "Tümü" },
      { id: "written", label: "Yazılı Sınav Kuralları" },
      { id: "process", label: "Adım Adım Süreç (Path 2/3)" },
      { id: "docs", label: "SOS Belge Listesi" },
      { id: "road", label: "Direksiyon Sınavı" },
      { id: "links", label: "Resmi Linkler" }
    ];
    const show = s => state.examSub === "all" || state.examSub === s;

    let html = `
      <div class="subnav">
        ${subs.map(s => `<button class="chip ${state.examSub === s.id ? "active" : ""}" data-exam-sub="${s.id}">${s.label}</button>`).join("")}
      </div>`;

    if (show("written")) {
      const wt = EXAM.writtenTest;
      html += `
        <div class="card">
          <h2>📋 ${escapeHtml(wt.titleTr)}</h2>
          <p class="muted">${escapeHtml(wt.titleEn)}</p>
          <div class="stat-grid">
            ${wt.summaryCards.map(c => `
              <div class="stat-card">
                <div class="stat-label">${escapeHtml(c.label)}</div>
                <div class="stat-val">${escapeHtml(c.value)}</div>
                <div class="stat-sub">${escapeHtml(c.sub)}</div>
              </div>`).join("")}
          </div>
          ${wt.details.map(d => `
            <div class="callout ${d.id === "wt-turkish" ? "callout-warn" : "callout-info"}">
              <div style="font-weight:700;margin-bottom:4px">${escapeHtml(d.titleTr)}</div>
              <div>${escapeHtml(d.trBody)}</div>
              <div style="margin-top:8px;font-size:0.84rem;opacity:0.88;display:flex;justify-content:space-between;gap:8px;align-items:center;flex-wrap:wrap">
                <span><strong>EN:</strong> ${escapeHtml(d.enText)}</span>
                <button class="btn btn-speak" data-speak="${escapeHtml(d.enText)}">🔊 Dinle</button>
              </div>
            </div>`).join("")}
        </div>`;
    }

    if (show("process")) {
      const ps = EXAM.processSteps;
      html += `
        <div class="card">
          <h2>🧭 ${escapeHtml(ps.titleTr)}</h2>
          <p class="muted">${escapeHtml(ps.titleEn)}</p>
          ${ps.paths.map(p => `
            <div style="margin-top:16px">
              <div class="callout ${p.highlight ? "callout-ok" : "callout-info"}" style="font-weight:700">${escapeHtml(p.badge)}</div>
              <div class="step-list">
                ${p.steps.map(st => `
                  <div class="step-row">
                    <div class="step-num">${st.step}</div>
                    <div>
                      <div class="step-title">${escapeHtml(st.title)}</div>
                      <div class="step-desc">${escapeHtml(st.desc)}</div>
                    </div>
                  </div>`).join("")}
              </div>
            </div>`).join("")}
        </div>`;
    }

    if (show("docs")) {
      const sd = EXAM.sosDocuments;
      html += `
        <div class="card">
          <h2>📄 ${escapeHtml(sd.titleTr)}</h2>
          <div class="callout callout-danger">${escapeHtml(sd.noteTr)}</div>
          ${sd.groups.map(g => `
            <h3>${escapeHtml(g.title)}</h3>
            <div class="check-list">
              ${g.items.map(it => {
                const checked = state.checkedIds.has(it.id);
                return `
                  <label class="check-item ${checked ? "checked" : ""}">
                    <input type="checkbox" data-check-id="${it.id}" ${checked ? "checked" : ""} />
                    <span><strong>${escapeHtml(it.label)}</strong> <span class="muted">(${escapeHtml(it.en)})</span></span>
                  </label>`;
              }).join("")}
            </div>`).join("")}
        </div>`;
    }

    if (show("road")) {
      const rt = EXAM.roadTest;
      html += `
        <div class="card">
          <h2>🚘 ${escapeHtml(rt.titleTr)}</h2>
          <p class="muted">${escapeHtml(rt.titleEn)}</p>
          <div class="stat-grid">
            ${rt.overviewCards.map(c => `
              <div class="stat-card">
                <div class="stat-label">${escapeHtml(c.label)}</div>
                <div class="stat-val">${escapeHtml(c.value)}</div>
                <div class="stat-sub">${escapeHtml(c.sub)}</div>
              </div>`).join("")}
          </div>
          <div class="callout callout-ok">${escapeHtml(rt.interpreterRuleTr)}</div>

          <h3>Sınava Götürülecekler</h3>
          <ul style="margin:6px 0 12px;padding-left:20px">
            ${rt.bringList.map(x => `<li>${escapeHtml(x)}</li>`).join("")}
          </ul>

          <div class="two-col">
            <div class="callout callout-ok" style="margin:0">
              <strong>✅ İzinli Araç Özellikleri</strong>
              <ul style="margin:6px 0 0;padding-left:18px">
                ${rt.techRules.allowed.map(x => `<li>${escapeHtml(x)}</li>`).join("")}
              </ul>
            </div>
            <div class="callout callout-danger" style="margin:0">
              <strong>⛔ Yasak Araç Özellikleri</strong>
              <ul style="margin:6px 0 0;padding-left:18px">
                ${rt.techRules.notAllowed.map(x => `<li>${escapeHtml(x)}</li>`).join("")}
              </ul>
            </div>
          </div>

          <h3>${escapeHtml(rt.sectionA.title)}</h3>
          <p class="muted">${escapeHtml(rt.sectionA.desc)}</p>
          <div class="check-list">
            ${rt.sectionA.checklist.map(it => {
              const checked = state.checkedIds.has(it.id);
              return `
                <label class="check-item ${checked ? "checked" : ""}">
                  <input type="checkbox" data-check-id="${it.id}" ${checked ? "checked" : ""} />
                  <span>${escapeHtml(it.label)} <span class="muted">(${escapeHtml(it.en)})</span></span>
                </label>`;
            }).join("")}
          </div>

          <h3>${escapeHtml(rt.sectionB.title)}</h3>
          <div class="callout callout-warn">${escapeHtml(rt.sectionB.passingRule)}</div>
          ${rt.sectionB.image ? `<div class="rule-diagrams" style="margin-bottom:12px">${renderDiagramCard(rt.sectionB.image)}</div>` : ""}
          <div class="step-list">
            ${rt.sectionB.exercises.map(ex => `
              <div class="step-row">
                <div class="step-num">${ex.num}</div>
                <div>
                  <div class="step-title">${escapeHtml(ex.title)}</div>
                  <div class="step-desc">${escapeHtml(ex.desc)}</div>
                </div>
              </div>`).join("")}
          </div>

          <h3>${escapeHtml(rt.sectionC.title)}</h3>
          <p class="muted">${escapeHtml(rt.sectionC.desc)}</p>
          <div class="callout callout-info">
            <strong>💡 Sınav Görevlisinin Özellikle Baktığı Noktalar ("On the road test"):</strong>
            <ul style="margin:6px 0 0;padding-left:18px">
              ${rt.sectionC.examinerTips.map(t => `<li>${escapeHtml(t)}</li>`).join("")}
            </ul>
          </div>
          <div class="callout callout-danger">
            <strong>⛔ Doğrudan Kalma (Sınav Durdurma) Sebepleri:</strong>
            <ul style="margin:6px 0 0;padding-left:18px">
              ${rt.sectionC.autoFailTriggers.map(t => `<li>${escapeHtml(t)}</li>`).join("")}
            </ul>
          </div>
        </div>`;
    }

    if (show("links")) {
      html += `
        <div class="card">
          <h2>🔗 Resmi Michigan SOS Bağlantıları (Rehber Sayfa 86)</h2>
          <p class="muted" style="margin-bottom:12px">Resmi kaynaklara ve randevu sayfalarına doğrudan erişim:</p>
          ${EXAM.resources.map(r => `
            <a class="res-link" href="${escapeHtml(r.url)}" target="_blank" rel="noopener noreferrer">
              <div style="font-weight:700;color:var(--primary)">${escapeHtml(r.name)} ↗</div>
              <div class="muted">${escapeHtml(r.url)} — ${escapeHtml(r.desc)}</div>
            </a>`).join("")}
        </div>`;
    }

    return html;
  }

  function renderModulesTab() {
    const activeMod = RULES.modules.find(m => m.id === state.activeModuleId) || RULES.modules[0];
    const modCards = RULES.modules.map(m => {
      const doneInMod = m.items.filter(i => state.doneIds.has(i.id)).length;
      return `
        <button class="module-btn ${m.id === activeMod.id ? "active" : ""}" data-mod="${m.id}">
          <div class="m-icon">${m.icon}</div>
          <div class="m-title">${escapeHtml(m.titleTr)}</div>
          <div class="m-sub">${escapeHtml(m.titleEn)}</div>
          <span class="m-count">${doneInMod} / ${m.items.length} tamamlandı</span>
        </button>`;
    }).join("");

    const visibleItems = state.moduleFilter === "todo"
      ? activeMod.items.filter(i => !state.doneIds.has(i.id))
      : activeMod.items;

    const rulesHtml = visibleItems.length
      ? visibleItems.map(item => {
          const isDone = state.doneIds.has(item.id);
          return `
            <div class="rule-card ${isDone ? "done" : ""}">
              <div class="rule-header">
                <span class="rule-tag">${escapeHtml(item.tag)}</span>
                <button class="btn ${isDone ? "btn-success" : ""}" data-toggle-done="${item.id}">
                  ${isDone ? "✅ Tamamlandı" : "⬜ Anladım olarak işaretle"}
                </button>
              </div>
              <h3 class="rule-title">${escapeHtml(item.trTitle)}</h3>
              <p class="rule-tr">${escapeHtml(item.trBody)}</p>
              <div class="rule-en-box">
                <div><strong>🇬🇧 İngilizce Sınav Metni:</strong> ${escapeHtml(item.enText)}</div>
                <button class="btn btn-speak" data-speak="${escapeHtml(item.enText)}">🔊 Dinle</button>
              </div>
              ${item.images && item.images.length ? `<div class="rule-diagrams">${item.images.map(renderDiagramCard).join("")}</div>` : ""}
              ${item.svgDiagram === "hill-parking" ? renderHillParkingSvg() : ""}
            </div>`;
        }).join("")
      : `<div class="callout callout-ok">🎉 Bu bölümdeki tüm kuralları tamamladınız!</div>`;

    return `
      <div class="module-grid">${modCards}</div>
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
          <div>
            <h2>${activeMod.icon} ${escapeHtml(activeMod.titleTr)}</h2>
            <p class="muted">${escapeHtml(activeMod.descTr)}</p>
          </div>
          <div style="display:flex;gap:8px">
            <button class="chip ${state.moduleFilter === "all" ? "active" : ""}" data-mod-filter="all">Tümü</button>
            <button class="chip ${state.moduleFilter === "todo" ? "active" : ""}" data-mod-filter="todo">Tamamlanmayanlar</button>
          </div>
        </div>
      </div>
      ${rulesHtml}`;
  }

  function renderSignsTab() {
    const filters = [
      { id: "all", label: "Tümü (24)" },
      { id: "regulatory", label: "Kural / Yasak" },
      { id: "warning", label: "Uyarı (Sarı)" },
      { id: "construction", label: "İnşaat / Acil Olay" },
      { id: "school", label: "Okul / Yaya" },
      { id: "railroad", label: "Demiryolu" },
      { id: "routes", label: "Yol Numaraları" }
    ];
    const filtered = state.signFilter === "all"
      ? RULES.signs
      : RULES.signs.filter(s => s.category === state.signFilter);

    const allFlipped = filtered.length > 0 && filtered.every(s => state.flippedSigns.has(s.id));

    const cards = filtered.map(s => {
      const flipped = state.flippedSigns.has(s.id);
      return `
        <div class="sign-card" data-flip-sign="${s.id}">
          <div class="sign-svg-wrap">${renderSignSvg(s)}</div>
          <div class="sign-en">${escapeHtml(s.en)}</div>
          ${flipped ? `
            <div class="sign-tr">${escapeHtml(s.tr)}</div>
            <div class="sign-tip">💡 ${escapeHtml(s.tip)}</div>
          ` : `
            <div class="flip-hint">Türkçe anlamını görmek için karta dokunun</div>
          `}
          <button class="btn btn-speak" style="margin-top:10px" data-speak="${escapeHtml(s.en)}">🔊 Dinle</button>
        </div>`;
    }).join("");

    return `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
          <div>
            <h2>🛑 Trafik İşaretleri Kartları</h2>
            <p class="muted">Yazılı sınavın yaklaşık yarısı (%50) trafik işaretlerinden gelir. Karta tıklayarak anlamını açın.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn" id="toggleAllSignsBtn">${allFlipped ? "🙈 Hepsini Kapat" : "👁️ Hepsini Aç"}</button>
            <button class="btn" id="toggleShapesGuideBtn">${state.showShapesGuide ? "Şekil/Renk Özetini Gizle" : "🎨 9 Şekil & 9 Renk Özeti"}</button>
            <button class="btn btn-primary" id="toggleSheetBtn">${state.showSignSheet ? "54 İşaret Sayfasını Gizle" : "📄 Resmi 54 İşaret Testi"}</button>
          </div>
        </div>
        ${state.showShapesGuide ? `
          <div class="two-col" style="margin-top:14px">
            <div class="callout callout-info" style="margin:0">
              <strong>9 Şekil:</strong><br/>
              • Sekizgen = STOP<br/>
              • Ters Üçgen = YIELD<br/>
              • Eşkenar Dörtgen = Uyarı<br/>
              • Beşgen = Okul Bölgesi<br/>
              • Flama (sol üçgen) = Sollama Yasak<br/>
              • Dikey Dikdörtgen = Kural/Yasa<br/>
              • Yatay Dikdörtgen = Yön/Mesafe<br/>
              • Yuvarlak = İleride Demiryolu<br/>
              • X (Crossbuck) = Demiryolu Geçidi
            </div>
            <div class="callout callout-warn" style="margin:0">
              <strong>9 Renk:</strong><br/>
              • Kırmızı = Dur / Yasak<br/>
              • Sarı = Genel Uyarı<br/>
              • Turuncu = Yol Çalışması / Bakım<br/>
              • Yeşil = Yön &amp; Çıkış<br/>
              • Mavi = Hizmetler (Benzin/Hastane)<br/>
              • Kahverengi = Park &amp; Kültür<br/>
              • Siyah/Beyaz = Yasal Kural<br/>
              • Fosforlu Sarı-Yeşil = Okul/Yaya/Bisiklet<br/>
              • Fosforlu Pembe = Acil / Plansız Olay
            </div>
          </div>` : ""}
        ${state.showSignSheet ? `
          <img class="sheet-img zoomable-img" src="assets/signs-14.png" alt="Michigan Traffic Sign Challenge (54 Signs)" data-zoom-src="assets/signs-14.png" data-zoom-cap="Resmi 54 İşaret Testi (Sayfa 28 & 73)" />
          <div style="margin-top:12px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px">
            <strong>54 İşaretlik Resmi Cevap Anahtarı (Sayfa 73):</strong>
            <button class="btn" id="toggle54AnswersBtn">${state.show54Answers ? "Cevapları Gizle" : "🇹🇷 1–54 Cevapları Göster"}</button>
          </div>
          ${state.show54Answers ? `
            <div class="grid-54">
              ${RULES.signChallenge54.map(it => `
                <div class="item-54">
                  <strong>${it.num}. ${escapeHtml(it.en)}</strong><br/>
                  <span class="muted">${escapeHtml(it.tr)}</span>
                </div>`).join("")}
            </div>` : ""}` : ""}
      </div>
      <div class="filter-bar">
        ${filters.map(f => `<button class="chip ${state.signFilter === f.id ? "active" : ""}" data-sign-filter="${f.id}">${f.label}</button>`).join("")}
      </div>
      <div class="signs-grid">${cards}</div>`;
  }

  function renderVocabItemsHtml() {
    const q = state.vocabQuery.trim().toLowerCase();
    const list = RULES.glossary.filter(v =>
      !q || v.en.toLowerCase().includes(q) || v.tr.toLowerCase().includes(q)
    );
    if (!list.length) {
      return `<div class="card">Aramanızla eşleşen terim bulunamadı.</div>`;
    }
    return `
      <div class="vocab-list">
        ${list.map(v => `
          <div class="vocab-item">
            <div class="vocab-top">
              <span class="vocab-en">${escapeHtml(v.en)}</span>
              <button class="btn btn-speak" data-speak="${escapeHtml(v.en + ". " + v.exEn)}">🔊 Dinle</button>
            </div>
            <div class="vocab-tr">${escapeHtml(v.tr)}</div>
            <div class="vocab-ex">
              <div><strong>EN:</strong> ${escapeHtml(v.exEn)}</div>
              <div><strong>TR:</strong> ${escapeHtml(v.exTr)}</div>
            </div>
          </div>`).join("")}
      </div>`;
  }

  function renderGlossaryTab() {
    return `
      <div class="subnav">
        <button class="chip ${state.glossaryMode === "vocab" ? "active" : ""}" data-glossary-mode="vocab">📖 Sınav Sözlüğü (${RULES.glossary.length} Terim)</button>
        <button class="chip ${state.glossaryMode === "dash" ? "active" : ""}" data-glossary-mode="dash">🚘 Gösterge Paneli Işıkları (10 Sembol)</button>
      </div>
      ${state.glossaryMode === "vocab" ? `
        <div class="card">
          <h2>📖 Sınavda En Çok Çıkan İngilizce Terimler</h2>
          <p class="muted" style="margin-bottom:12px">Kelimeyi veya örnek sınav cümlesini sesli dinleyerek İngilizce sorulara alışın.</p>
          <input class="search-input" id="vocabSearch" type="text" placeholder="Türkçe veya İngilizce kelime ara (örn. yield, yaya, hydrant, neutral)..." value="${escapeHtml(state.vocabQuery)}" />
        </div>
        <div id="vocabResults">${renderVocabItemsHtml()}</div>
      ` : `
        <div class="card">
          <h2>🚘 Gösterge Paneli Uyarı Işıkları (Rehber Sayfa 18)</h2>
          <p class="muted" style="margin-bottom:12px">Sürüş öncesi ve yol testinde aracınızın gösterge işaretlerini bilmeniz gerekir.</p>
          ${RULES.dashboardImage ? `<div class="rule-diagrams" style="margin-bottom:14px">${renderDiagramCard({ src: RULES.dashboardImage, captionTr: "Resmi Rehber (Sayfa 18): Hız göstergesi ve 10 gösterge paneli ışığı" })}</div>` : ""}
          <div class="vocab-list">
            ${RULES.dashboardLights.map(d => `
              <div class="vocab-item">
                <div class="vocab-top">
                  <span class="vocab-en">${d.icon} ${escapeHtml(d.en)}</span>
                  <button class="btn btn-speak" data-speak="${escapeHtml(d.en)}">🔊 Dinle</button>
                </div>
                <div class="vocab-tr" style="margin-top:6px;font-weight:500">${escapeHtml(d.tr)}</div>
              </div>`).join("")}
          </div>
        </div>`}`;
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function startQuiz(mode, deferred) {
    const all = QUIZ.questions;
    let selected = [];
    if (mode === "exam50") {
      const rules = shuffle(all.filter(q => q.section === "rules")).slice(0, 25);
      const signs = shuffle(all.filter(q => q.section === "signs")).slice(0, 25);
      selected = shuffle([...rules, ...signs]);
    } else if (mode === "official18") {
      selected = all.filter(q => q.official);
    } else if (mode === "quick15") {
      selected = shuffle(all).slice(0, 15);
    } else if (mode === "wrong") {
      selected = all.filter(q => state.wrongIds.has(q.id));
    }
    if (!selected.length) { state.quizMode = null; return; }
    state.quizMode = mode;
    state.quizDeferred = !!deferred;
    state.quizQuestions = selected;
    state.quizIdx = 0;
    state.quizAnswers = {};
    state.quizShowTr = false;
    state.quizFinished = false;
    state.quizReviewFilter = "all";
  }

  function renderQuizLauncher() {
    const wrongCount = state.wrongIds.size;
    const totalPool = QUIZ.questions.length;
    const rulesAll = QUIZ.questions.filter(q => q.section === "rules").length;
    const signsAll = QUIZ.questions.filter(q => q.section === "signs").length;
    return `
      <div class="card">
        <h2>📝 Deneme Sınavı ve Pratik Modları</h2>
        <p class="muted">Michigan SOS yazılı sınavı <strong>50 sorudan</strong> oluşur ve geçmek için her bölümden en az <strong>20/25 (%80)</strong> gerekir. <strong>Toplam Havuz: ${totalPool} Soru — ${rulesAll} Kural + ${signsAll} İşaret.</strong> Aşağıdan çalışma modunuzu seçin:</p>
        <div class="mode-grid">
          <div class="mode-card featured">
            <div>
              <div style="font-size:1.4rem">🎯</div>
              <h3 style="margin:6px 0">Gerçek Sınav Simülasyonu (50 Soru)</h3>
              <p class="muted">25 Trafik Kuralı + 25 Trafik İşareti sorusu. %80 (40/50) geçme barajı ile iki bölümü de ayrı ayrı ölçer.</p>
            </div>
            <div style="display:flex;flex-direction:column;gap:8px">
              <button class="btn btn-primary" data-start-quiz="exam50" data-deferred="1">Gerçek Sınav (Sonuçlar Sonda)</button>
              <button class="btn" data-start-quiz="exam50" data-deferred="0">Anında Açıklamalı 50 Soru</button>
            </div>
          </div>

          <div class="mode-card">
            <div>
              <div style="font-size:1.4rem">📘</div>
              <h3 style="margin:6px 0">Resmi Kitapçık Soruları (18 Soru)</h3>
              <p class="muted">2026 Michigan el kitabındaki tüm resmi "Check Your Knowledge" soruları (Sayfa 72 cevap anahtarıyla).</p>
            </div>
            <button class="btn btn-primary" data-start-quiz="official18" data-deferred="0">18 Resmi Soruyu Çöz</button>
          </div>

          <div class="mode-card">
            <div>
              <div style="font-size:1.4rem">⚡</div>
              <h3 style="margin:6px 0">Hızlı Karışık Test (15 Soru)</h3>
              <p class="muted">${totalPool} soruluk havuzdan rastgele seçilen 15 soru ile kısa günlük tekrar.</p>
            </div>
            <button class="btn btn-primary" data-start-quiz="quick15" data-deferred="0">15 Soruluk Teste Başla</button>
          </div>

          <div class="mode-card">
            <div>
              <div style="font-size:1.4rem">🔁</div>
              <h3 style="margin:6px 0">Yanlış Yaptıklarım (${wrongCount} Soru)</h3>
              <p class="muted">Önceki testlerde yanlış yaptığınız sorular burada birikir. Doğru çözdüğünüzde listeden düşer.</p>
            </div>
            <button class="btn ${wrongCount ? "btn-primary" : ""}" data-start-quiz="wrong" data-deferred="0" ${wrongCount ? "" : "disabled"}>
              ${wrongCount ? `Yanlışlarımı Tekrar Çöz (${wrongCount})` : "Harika! Yanlış Sorunuz Yok"}
            </button>
          </div>
        </div>
      </div>`;
  }

  function renderQuizResults() {
    const qs = state.quizQuestions;
    const total = qs.length;
    let score = 0;
    let rulesTotal = 0, rulesOk = 0, signsTotal = 0, signsOk = 0;

    qs.forEach(q => {
      const ok = state.quizAnswers[q.id] === q.correct;
      if (ok) score++;
      if (q.section === "rules") { rulesTotal++; if (ok) rulesOk++; }
      else { signsTotal++; if (ok) signsOk++; }
    });

    const pct = Math.round((score / total) * 100);
    const passed = pct >= 80 && (state.quizMode !== "exam50" || (rulesOk >= 20 && signsOk >= 20));
    const filteredReview = state.quizReviewFilter === "wrong"
      ? qs.filter(q => state.quizAnswers[q.id] !== q.correct)
      : qs;

    return `
      <div class="card quiz-box" style="text-align:center">
        <h2>${passed ? "🎉 Tebrikler, Geçtiniz!" : "📚 Biraz Daha Tekrar Gerekli"}</h2>
        <div class="stat-grid">
          <div class="stat-card">
            <div class="stat-label">Toplam Skor</div>
            <div class="stat-val" style="color:${passed ? "var(--success)" : "var(--danger)"}">${score} / ${total} (%${pct})</div>
            <div class="stat-sub">Geçme Barajı: %80</div>
          </div>
          ${rulesTotal ? `
            <div class="stat-card">
              <div class="stat-label">Trafik Kuralları</div>
              <div class="stat-val" style="color:${state.quizMode === "exam50" ? (rulesOk >= 20 ? "var(--success)" : "var(--danger)") : "var(--primary-dark)"}">${rulesOk} / ${rulesTotal}</div>
              <div class="stat-sub">%${Math.round((rulesOk / rulesTotal) * 100)}${state.quizMode === "exam50" ? (rulesOk >= 20 ? " — ✅ Geçti (≥20/25)" : " — ❌ Kaldı (<20/25)") : ""}</div>
            </div>` : ""}
          ${signsTotal ? `
            <div class="stat-card">
              <div class="stat-label">Trafik İşaretleri</div>
              <div class="stat-val" style="color:${state.quizMode === "exam50" ? (signsOk >= 20 ? "var(--success)" : "var(--danger)") : "var(--primary-dark)"}">${signsOk} / ${signsTotal}</div>
              <div class="stat-sub">%${Math.round((signsOk / signsTotal) * 100)}${state.quizMode === "exam50" ? (signsOk >= 20 ? " — ✅ Geçti (≥20/25)" : " — ❌ Kaldı (<20/25)") : ""}</div>
            </div>` : ""}
        </div>
        <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;margin-top:10px">
          <button class="btn btn-primary" id="exitQuizBtn">← Mod Seçimine Dön</button>
          <button class="btn" id="restartSameQuizBtn">🔄 Aynı Modu Yeniden Başlat</button>
        </div>
      </div>

      <div class="quiz-box" style="margin-top:16px">
        <div class="filter-bar">
          <button class="chip ${state.quizReviewFilter === "all" ? "active" : ""}" data-rev-filter="all">Tüm Sorular (${total})</button>
          <button class="chip ${state.quizReviewFilter === "wrong" ? "active" : ""}" data-rev-filter="wrong">Yanlış / Boş (${total - score})</button>
        </div>
        ${filteredReview.map(q => { const qNum = qs.indexOf(q) + 1;
          const ans = state.quizAnswers[q.id];
          const ok = ans === q.correct;
          const correctOpt = q.options[q.correct];
          return `
            <div class="card">
              <div style="font-weight:700">${qNum}. ${escapeHtml(q.qEn)}</div>
              <div class="muted" style="margin:4px 0">${escapeHtml(q.qTr)}</div>
              <div class="exp-box ${ok ? "ok" : "bad"}">
                <strong>${ok ? "✅ Doğru" : "❌ Yanlış"}</strong> — Doğru Şık: <strong>${String.fromCharCode(65 + q.correct)}) ${escapeHtml(correctOpt.en)}</strong><br/>
                ${escapeHtml(q.expTr)}
              </div>
            </div>`;
        }).join("")}
      </div>`;
  }

  function renderQuizTab() {
    if (!state.quizMode) return renderQuizLauncher();
    if (state.quizFinished) return renderQuizResults();

    const qs = state.quizQuestions;
    const total = qs.length;
    const q = qs[state.quizIdx];
    const selected = state.quizAnswers[q.id];
    const answered = selected !== undefined;
    const showFeedback = answered && !state.quizDeferred;
    const signObj = q.signId ? RULES.signs.find(s => s.id === q.signId) : null;
    const answeredCount = Object.keys(state.quizAnswers).length;

    return `
      <div class="card quiz-box">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px">
          <button class="btn" id="exitQuizBtn">← Mod Seçimi</button>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap">
            ${q.official ? `<span class="rule-tag">📘 Resmi Kitapçık</span>` : ""}
            <span class="rule-tag">${q.section === "signs" ? "🛑 Trafik İşareti" : "📋 Trafik Kuralı"}</span>
            <strong>Soru ${state.quizIdx + 1} / ${total}</strong>
          </div>
        </div>

        <div class="quiz-nav-pills">
          ${qs.map((item, i) => {
            const a = state.quizAnswers[item.id];
            let cls = "q-pill";
            if (i === state.quizIdx) cls += " current";
            else if (a !== undefined) {
              if (state.quizDeferred) cls += " answered-deferred";
              else cls += (a === item.correct ? " answered-ok" : " answered-bad");
            }
            return `<button class="${cls}" data-jump-q="${i}">${i + 1}</button>`;
          }).join("")}
        </div>

        <div class="quiz-meta">
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-speak" data-speak="${escapeHtml(q.qEn)}">🔊 Soruyu Dinle</button>
            <button class="btn" id="toggleQuizTrBtn">${state.quizShowTr ? "🙈 Türkçesini Gizle" : "🇹🇷 Soruyu Çevir"}</button>
            <button class="btn" id="toggleQuizOptTrBtn">${state.quizShowAllTrOptions ? "Şık Çevirisi: Açık" : "Şık Çevirisi: Kapalı"}</button>
          </div>
          <span class="muted">Cevaplanan: ${answeredCount}/${total}</span>
        </div>

        ${signObj ? `<div class="quiz-sign-box">${renderSignSvg(signObj)}</div>` : ""}

        <div class="quiz-question">${escapeHtml(q.qEn)}</div>
        ${state.quizShowTr ? `<div class="quiz-tr-box">🇹🇷 ${escapeHtml(q.qTr)}</div>` : ""}

        <div class="options-list">
          ${q.options.map((opt, idx) => {
            let cls = "option-btn";
            if (showFeedback) {
              if (idx === q.correct) cls += " correct";
              else if (idx === selected) cls += " wrong";
            } else if (answered && idx === selected) {
              cls += " selected";
            }
            return `
              <button class="${cls}" data-quiz-opt="${idx}" ${showFeedback ? "disabled" : ""}>
                <div><strong>${String.fromCharCode(65 + idx)})</strong> ${escapeHtml(opt.en)}</div>
                ${state.quizShowAllTrOptions ? `<span class="option-tr">${escapeHtml(opt.tr)}</span>` : ""}
              </button>`;
          }).join("")}
        </div>

        ${showFeedback ? `
          <div class="exp-box ${selected === q.correct ? "ok" : "bad"}">
            <strong>${selected === q.correct ? "✅ Doğru Cevap!" : "❌ Yanlış Cevap"}</strong><br/>
            ${escapeHtml(q.expTr)}
          </div>` : ""}

        <div style="display:flex;justify-content:space-between;margin-top:16px;gap:10px">
          <button class="btn" id="prevQuizBtn" ${state.quizIdx === 0 ? "disabled" : ""}>← Önceki</button>
          <div style="display:flex;gap:8px">
            ${state.quizIdx < total - 1
              ? `<button class="btn btn-primary" id="nextQuizBtn">Sonraki →</button>`
              : ""}
            <button class="btn ${state.quizIdx === total - 1 ? "btn-primary" : ""}" id="finishQuizBtn">🏁 Sınavı Bitir</button>
          </div>
        </div>
      </div>`;
  }

  function finishCurrentQuiz() {
    let score = 0;
    state.quizQuestions.forEach(q => {
      const ans = state.quizAnswers[q.id];
      if (ans === q.correct) {
        score++;
        state.wrongIds.delete(q.id);
      } else if (ans !== undefined) {
        state.wrongIds.add(q.id);
      }
    });
    saveSet(WRONG_KEY, state.wrongIds);

    if (state.quizMode === "exam50") {
      const pct = Math.round((score / state.quizQuestions.length) * 100);
      if (!state.bestExam || pct > state.bestExam.pct) {
        state.bestExam = { score, total: state.quizQuestions.length, pct };
        localStorage.setItem(BEST_KEY, JSON.stringify(state.bestExam));
      }
    }
    state.quizFinished = true;
    updateHeaderUI();
  }

  function getAllSwipeCards() {
    const signCards = RULES.signs.map(s => ({
      id: "sign-" + s.id,
      signId: s.id,
      tag: "Trafik İşareti",
      frontEn: s.en,
      frontTr: "",
      backMain: s.tr,
      backDetail: s.tip,
      speakText: s.en
    }));
    const vocabCards = RULES.glossary.map((g, i) => ({
      id: "voc-" + i,
      tag: "Sınav Sözlüğü",
      frontEn: g.en,
      frontTr: "",
      backMain: g.tr,
      backDetail: "EN: " + g.exEn + " — TR: " + g.exTr,
      speakText: g.en + ". " + g.exEn
    }));
    const numberCards = GAMES.numberCards.map(n => ({ ...n }));
    return { signCards, vocabCards, numberCards };
  }

  function buildSwipeDeck(deckId) {
    const { signCards, vocabCards, numberCards } = getAllSwipeCards();
    if (deckId === "signs") return shuffle(signCards);
    if (deckId === "vocab") return shuffle(vocabCards);
    if (deckId === "numbers") return shuffle(numberCards);
    if (deckId === "retry") {
      const all = [...signCards, ...vocabCards, ...numberCards];
      return shuffle(all.filter(c => state.cardRetryIds.has(c.id)));
    }
    return shuffle(signCards);
  }

  function initSwipeDeck(deckId) {
    state.swipeDeckId = deckId;
    state.swipeQueue = buildSwipeDeck(deckId);
    state.swipeIdx = 0;
    state.swipeFlipped = false;
    state.swipeStreak = 0;
    state.swipeHistory = [];
    state.swipeAnimating = false;
  }

  function initTrueFalseGame() {
    state.tfQueue = shuffle(GAMES.trueFalseCards);
    state.tfIdx = 0;
    state.tfScore = 0;
    state.tfStreak = 0;
    state.tfLastResult = null;
    state.tfFinished = false;
    state.swipeAnimating = false;
  }

  function initMatchGame(type) {
    state.matchType = type;
    state.matchSelected = null;
    state.matchMatchedIds = new Set();
    state.matchWrongPair = [];
    state.matchMoves = 0;
    const tiles = [];
    if (type === "signs") {
      const picked = shuffle(RULES.signs).slice(0, 6);
      picked.forEach(s => {
        const shortTr = s.tr.split("!")[0] + "!";
        tiles.push({
          key: s.id + "-a",
          pairId: s.id,
          side: "en",
          signObj: s,
          label: s.en,
          speakText: s.en
        });
        tiles.push({
          key: s.id + "-b",
          pairId: s.id,
          side: "tr",
          label: shortTr,
          speakText: s.en
        });
      });
    } else {
      const picked = shuffle(RULES.glossary).slice(0, 6);
      picked.forEach((g, idx) => {
        const pid = "g-" + idx;
        tiles.push({
          key: pid + "-a",
          pairId: pid,
          side: "en",
          label: g.en,
          speakText: g.en
        });
        tiles.push({
          key: pid + "-b",
          pairId: pid,
          side: "tr",
          label: g.tr,
          speakText: g.en
        });
      });
    }
    state.matchTiles = shuffle(tiles);
  }

  function ensureGameInitialized() {
    if (state.gameSub === "swipe" && !state.swipeQueue.length && state.swipeDeckId !== "retry") {
      initSwipeDeck(state.swipeDeckId);
    } else if (state.gameSub === "tf" && !state.tfQueue.length && !state.tfFinished) {
      initTrueFalseGame();
    } else if (state.gameSub === "match" && !state.matchTiles.length) {
      initMatchGame(state.matchType);
    }
  }

  function handleSwipeDecision(dir) {
    if (state.gameSub === "swipe") {
      if (state.swipeIdx >= state.swipeQueue.length) return;
      const card = state.swipeQueue[state.swipeIdx];
      state.swipeHistory.push({
        idx: state.swipeIdx,
        queueSnapshot: state.swipeQueue.slice(),
        wasMastered: state.cardMasteredIds.has(card.id),
        wasRetry: state.cardRetryIds.has(card.id),
        prevStreak: state.swipeStreak
      });
      if (dir === "right") {
        state.cardMasteredIds.add(card.id);
        state.cardRetryIds.delete(card.id);
        state.swipeStreak++;
      } else {
        state.cardRetryIds.add(card.id);
        state.cardMasteredIds.delete(card.id);
        state.swipeStreak = 0;
        const insertAt = Math.min(state.swipeIdx + 5, state.swipeQueue.length);
        state.swipeQueue.splice(insertAt, 0, card);
      }
      saveSet(CARD_MASTERED_KEY, state.cardMasteredIds);
      saveSet(CARD_RETRY_KEY, state.cardRetryIds);
      state.swipeIdx++;
      state.swipeFlipped = false;
    } else if (state.gameSub === "tf") {
      if (state.tfFinished || state.tfIdx >= state.tfQueue.length) return;
      const card = state.tfQueue[state.tfIdx];
      const guessedTrue = dir === "right";
      const ok = guessedTrue === card.isTrue;
      if (ok) {
        state.tfScore++;
        state.tfStreak++;
        if (state.tfScore > state.tfBest) {
          state.tfBest = state.tfScore;
          localStorage.setItem(TF_BEST_KEY, String(state.tfBest));
        }
      } else {
        state.tfStreak = 0;
      }
      state.tfLastResult = {
        ok,
        expTr: card.expTr,
        tr: card.tr,
        isTrue: card.isTrue
      };
      state.tfIdx++;
      if (state.tfIdx >= state.tfQueue.length) {
        state.tfFinished = true;
      }
    }
  }

  function undoLastSwipe() {
    if (!state.swipeHistory.length) return;
    const prev = state.swipeHistory.pop();
    const card = prev.queueSnapshot[prev.idx];
    state.swipeQueue = prev.queueSnapshot;
    state.swipeIdx = prev.idx;
    state.swipeStreak = prev.prevStreak;
    state.swipeFlipped = false;
    if (prev.wasMastered) state.cardMasteredIds.add(card.id);
    else state.cardMasteredIds.delete(card.id);
    if (prev.wasRetry) state.cardRetryIds.add(card.id);
    else state.cardRetryIds.delete(card.id);
    saveSet(CARD_MASTERED_KEY, state.cardMasteredIds);
    saveSet(CARD_RETRY_KEY, state.cardRetryIds);
  }

  function triggerAnimatedSwipe(dir) {
    if (state.swipeAnimating) return;
    const card = document.getElementById("activeSwipeCard");
    if (card && card.classList && typeof card.classList.add === "function") {
      state.swipeAnimating = true;
      card.classList.remove("dragging");
      card.classList.add(dir === "right" ? "fly-right" : "fly-left");
      const stamp = typeof card.querySelector === "function" ? card.querySelector(dir === "right" ? ".swipe-stamp-right" : ".swipe-stamp-left") : null;
      if (stamp) stamp.style.opacity = "1";
      setTimeout(() => {
        state.swipeAnimating = false;
        handleSwipeDecision(dir);
        if (state.tab === "cards") render();
      }, 220);
    } else {
      handleSwipeDecision(dir);
      render();
    }
  }

  function renderSwipeMode() {
    const decks = [
      { id: "signs", label: `🛑 İşaretler (${RULES.signs.length})` },
      { id: "vocab", label: `📖 Terimler (${RULES.glossary.length})` },
      { id: "numbers", label: `🔢 Kritik Sayılar (${GAMES.numberCards.length})` },
      { id: "retry", label: `🔁 Tekrar Listem (${state.cardRetryIds.size})` }
    ];
    const total = state.swipeQueue.length;
    const done = state.swipeIdx >= total;
    const card = !done ? state.swipeQueue[state.swipeIdx] : null;
    const signObj = card && card.signId ? RULES.signs.find(s => s.id === card.signId) : null;

    let stageHtml = "";
    if (!total) {
      stageHtml = `
        <div class="card" style="text-align:center;max-width:480px;margin:16px auto">
          <h3>${state.swipeDeckId === "retry" ? "🎉 Tekrar listeniz boş!" : "Kart bulunamadı"}</h3>
          <p class="muted" style="margin-bottom:14px">${state.swipeDeckId === "retry" ? "Sola kaydırdığınız kartlar burada toplanır. Diğer destelerden çalışmaya başlayabilirsiniz." : ""}</p>
          <button class="btn btn-primary" data-swipe-deck="signs">🛑 İşaretler Destesini Aç</button>
        </div>`;
    } else if (done) {
      stageHtml = `
        <div class="card" style="text-align:center;max-width:480px;margin:16px auto">
          <h2>🎉 Deste Tamamlandı!</h2>
          <p class="muted" style="margin-bottom:14px">Öğrenilen toplam kart: <strong>${state.cardMasteredIds.size}</strong> | Tekrar listesi: <strong>${state.cardRetryIds.size}</strong></p>
          <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
            <button class="btn btn-primary" data-swipe-act="restart">🔄 Desteyi Karıştır &amp; Tekrar Başlat</button>
            ${state.cardRetryIds.size ? `<button class="btn" data-swipe-deck="retry">🔁 Sadece Tekrar Listemi Çalış (${state.cardRetryIds.size})</button>` : ""}
          </div>
        </div>`;
    } else {
      stageHtml = `
        <div class="game-stage">
          ${total - state.swipeIdx > 2 ? `<div class="deck-ghost-2"></div>` : ""}
          ${total - state.swipeIdx > 1 ? `<div class="deck-ghost-1"></div>` : ""}
          <div class="swipe-card" id="activeSwipeCard">
            <div class="swipe-stamp swipe-stamp-right">✅ BİLİYORUM</div>
            <div class="swipe-stamp swipe-stamp-left">🔁 TEKRAR</div>
            <div class="swipe-card-inner ${state.swipeFlipped ? "flipped" : ""}" id="activeSwipeInner">
              <div class="swipe-face swipe-front">
                <div style="width:100%;display:flex;justify-content:space-between;align-items:center">
                  <span class="rule-tag">${escapeHtml(card.tag)}</span>
                  <button class="btn btn-speak" data-speak="${escapeHtml(card.speakText)}">🔊 Dinle</button>
                </div>
                <div style="margin:auto 0;padding:8px 4px">
                  ${signObj ? `<div style="margin-bottom:10px">${renderSignSvg(signObj)}</div>` : ""}
                  <div style="font-size:1.2rem;font-weight:800;color:var(--text)">${escapeHtml(card.frontEn)}</div>
                  ${card.frontTr ? `<div class="muted" style="margin-top:8px">${escapeHtml(card.frontTr)}</div>` : ""}
                </div>
                <div class="muted" style="font-size:0.8rem">👆 Çevirmek için dokun • ← Tekrar | Biliyorum →</div>
              </div>
              <div class="swipe-face swipe-back">
                <div style="width:100%;display:flex;justify-content:space-between;align-items:center">
                  <span class="rule-tag">🇹🇷 Türkçe Cevap</span>
                  <button class="btn btn-speak" data-speak="${escapeHtml(card.speakText)}">🔊 Dinle</button>
                </div>
                <div style="margin:auto 0;padding:8px 4px">
                  <div style="font-size:1.15rem;font-weight:800;color:var(--primary-dark)">${escapeHtml(card.backMain)}</div>
                  ${card.backDetail ? `<div style="margin-top:10px;font-size:0.9rem;color:var(--text-muted)">${escapeHtml(card.backDetail)}</div>` : ""}
                </div>
                <div class="muted" style="font-size:0.8rem">← Tekrar Sor | Sağa Kaydır: Biliyorum →</div>
              </div>
            </div>
          </div>
        </div>
        <div class="swipe-actions">
          <button class="swipe-btn left" data-swipe-act="left">← 🔁 Tekrar Sor</button>
          <button class="swipe-btn flip" data-swipe-act="flip">🔄 Kartı Çevir</button>
          <button class="swipe-btn right" data-swipe-act="right">✅ Biliyorum →</button>
        </div>
        <div style="text-align:center">
          <button class="btn" data-swipe-act="undo" ${state.swipeHistory.length ? "" : "disabled"}>↩️ Son Hamleyi Geri Al</button>
        </div>`;
    }

    return `
      <div class="card">
        <div class="game-hud">
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <span class="hud-pill">Kart: ${Math.min(state.swipeIdx + 1, total)} / ${total}</span>
            <span class="hud-pill ok">Öğrenilen: ${state.cardMasteredIds.size}</span>
            <span class="hud-pill hot">🔥 Seri: ${state.swipeStreak}</span>
          </div>
          <button class="btn" data-swipe-act="restart">🔀 Karıştır</button>
        </div>
        <div class="filter-bar" style="margin-bottom:0">
          ${decks.map(d => `<button class="chip ${state.swipeDeckId === d.id ? "active" : ""}" data-swipe-deck="${d.id}">${d.label}</button>`).join("")}
        </div>
      </div>
      ${stageHtml}`;
  }

  function renderTrueFalseMode() {
    const total = state.tfQueue.length;
    if (state.tfFinished) {
      const pct = total ? Math.round((state.tfScore / total) * 100) : 0;
      return `
        <div class="card" style="max-width:520px;margin:0 auto;text-align:center">
          <h2>⚡ Doğru / Yanlış Turu Bitti!</h2>
          <div class="stat-grid">
            <div class="stat-card">
              <div class="stat-label">Skorunuz</div>
              <div class="stat-val" style="color:${pct >= 80 ? "var(--success)" : "var(--primary-dark)"}">${state.tfScore} / ${total} (%${pct})</div>
            </div>
            <div class="stat-card">
              <div class="stat-label">En Yüksek Rekor</div>
              <div class="stat-val">${state.tfBest} / ${total}</div>
            </div>
          </div>
          <button class="btn btn-primary" data-tf-act="restart">🔄 Yeni Tur Başlat</button>
        </div>`;
    }

    const card = state.tfQueue[state.tfIdx];
    return `
      <div class="card">
        <div class="game-hud">
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <span class="hud-pill">Soru: ${state.tfIdx + 1} / ${total}</span>
            <span class="hud-pill ok">Skor: ${state.tfScore}</span>
            <span class="hud-pill hot">🔥 Seri: ${state.tfStreak}</span>
          </div>
          <span class="hud-pill">🏆 Rekor: ${state.tfBest}</span>
        </div>
        <p class="muted">İfadeyi okuyun: <strong>DOĞRU ise Sağa (→)</strong>, <strong>YANLIŞ ise Sola (←)</strong> kaydırın!</p>
      </div>
      ${state.tfLastResult ? `
        <div class="callout ${state.tfLastResult.ok ? "callout-ok" : "callout-danger"}" style="max-width:460px;margin:0 auto 12px">
          <strong>${state.tfLastResult.ok ? "✅ Önceki Kart Doğru!" : "❌ Önceki Kart Yanlış!"}</strong><br/>
          ${escapeHtml(state.tfLastResult.expTr)}
        </div>` : ""}
      <div class="game-stage">
        ${total - state.tfIdx > 1 ? `<div class="deck-ghost-1"></div>` : ""}
        <div class="swipe-card" id="activeSwipeCard">
          <div class="swipe-stamp swipe-stamp-right">✅ DOĞRU</div>
          <div class="swipe-stamp swipe-stamp-left">❌ YANLIŞ</div>
          <div class="swipe-card-inner">
            <div class="swipe-face swipe-front">
              <div style="width:100%;display:flex;justify-content:space-between;align-items:center">
                <span class="rule-tag">Doğru mu Yanlış mı?</span>
                <button class="btn btn-speak" data-speak="${escapeHtml(card.en)}">🔊 Dinle</button>
              </div>
              <div style="margin:auto 0;padding:8px 4px">
                <div style="font-size:1.06rem;font-weight:700;color:var(--text)">${escapeHtml(card.en)}</div>
                <div style="margin-top:12px;padding-top:10px;border-top:1px solid var(--border);font-size:0.95rem;color:var(--primary-dark);font-weight:600">🇹🇷 ${escapeHtml(card.tr)}</div>
              </div>
              <div class="muted" style="font-size:0.8rem">← Sola: YANLIŞ | Sağa: DOĞRU →</div>
            </div>
          </div>
        </div>
      </div>
      <div class="swipe-actions" style="grid-template-columns:1fr 1fr">
        <button class="swipe-btn left" data-swipe-act="left">← ❌ YANLIŞ</button>
        <button class="swipe-btn right" data-swipe-act="right">✅ DOĞRU →</button>
      </div>`;
  }

  function renderMatchMode() {
    const allMatched = state.matchMatchedIds.size === 6;
    return `
      <div class="card">
        <div class="game-hud">
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <span class="hud-pill ok">Eşleşen: ${state.matchMatchedIds.size} / 6</span>
            <span class="hud-pill">Hamle: ${state.matchMoves}</span>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn" id="toggleMatchSoundBtn">${state.matchSound ? "🔊 Eşleşince Oku: Açık" : "🔇 Eşleşince Oku: Kapalı"}</button>
            <button class="btn btn-primary" data-match-act="new">🔄 Yeni Tahta</button>
          </div>
        </div>
        <div class="filter-bar" style="margin-bottom:0">
          <button class="chip ${state.matchType === "signs" ? "active" : ""}" data-match-type="signs">🛑 İşaret ↔ Anlam Eşleştirme</button>
          <button class="chip ${state.matchType === "vocab" ? "active" : ""}" data-match-type="vocab">📖 Terim ↔ Türkçe Eşleştirme</button>
        </div>
      </div>
      ${allMatched ? `
        <div class="callout callout-ok" style="text-align:center">
          <strong>🎉 Tebrikler! 6 çifti ${state.matchMoves} hamlede eşleştirdiniz!</strong><br/>
          <button class="btn btn-primary" style="margin-top:10px" data-match-act="new">🎲 Yeni 6 Çift Getir</button>
        </div>` : ""}
      <div class="match-grid">
        ${state.matchTiles.map((t, idx) => {
          const isMatched = state.matchMatchedIds.has(t.pairId);
          const isSel = state.matchSelected === idx;
          const isWrong = state.matchWrongPair.includes(idx);
          let cls = "match-tile";
          if (isMatched) cls += " matched";
          else if (isWrong) cls += " wrong-shake";
          else if (isSel) cls += " selected";
          return `
            <button class="${cls}" data-match-idx="${idx}" ${isMatched ? "disabled" : ""}>
              ${t.signObj ? `<div style="transform:scale(0.66);margin:-14px 0">${renderSignSvg(t.signObj)}</div>` : ""}
              <span>${escapeHtml(t.label)}</span>
            </button>`;
        }).join("")}
      </div>`;
  }

  function requestNativeFullscreen() {
    try {
      const el = document.documentElement;
      if (!el) return;
      const fn = el.requestFullscreen || el.webkitRequestFullscreen;
      if (typeof fn === "function") {
        const res = fn.call(el);
        if (res && typeof res.catch === "function") res.catch(() => {});
      }
    } catch (_) {}
  }

  function exitNativeFullscreen() {
    try {
      const active = document.fullscreenElement || document.webkitFullscreenElement;
      if (!active) return;
      const fn = document.exitFullscreen || document.webkitExitFullscreen;
      if (typeof fn === "function") {
        const res = fn.call(document);
        if (res && typeof res.catch === "function") res.catch(() => {});
      }
    } catch (_) {}
  }

  function enterCardsFullscreen(tryNative) {
    state.cardsFullscreen = true;
    if (document.body && document.body.classList && typeof document.body.classList.add === "function") {
      document.body.classList.add("cards-fullscreen");
    }
    if (tryNative) requestNativeFullscreen();
  }

  function exitCardsFullscreen() {
    state.cardsFullscreen = false;
    if (document.body && document.body.classList && typeof document.body.classList.remove === "function") {
      document.body.classList.remove("cards-fullscreen");
    }
    exitNativeFullscreen();
  }

  function renderCardsTab() {
    ensureGameInitialized();
    const subs = [
      { id: "swipe", label: "👆 Kaydırmalı Kartlar", shortLabel: "👆 Kart" },
      { id: "tf", label: "⚡ Doğru / Yanlış Kaydır", shortLabel: "⚡ D/Y" },
      { id: "match", label: "🧩 Eşleştirme Oyunu", shortLabel: "🧩 Eşleştir" }
    ];
    let body = "";
    if (state.gameSub === "swipe") body = renderSwipeMode();
    else if (state.gameSub === "tf") body = renderTrueFalseMode();
    else body = renderMatchMode();

    if (state.cardsFullscreen) {
      return `
        <div class="fs-topbar">
          <button class="btn" id="openDrawerFromFsBtn" aria-label="Menüyü Aç">☰</button>
          <div class="fs-mode-pills">
            ${subs.map(s => `<button class="fs-chip ${state.gameSub === s.id ? "active" : ""}" data-game-sub="${s.id}">${s.shortLabel}</button>`).join("")}
          </div>
          <div style="display:flex;gap:6px;flex-shrink:0">
            <button class="btn" id="toggleCardsFsBtn" title="Tam ekran modunu değiştir">⛶</button>
            <button class="btn" id="exitCardsFsBtn" title="Tam ekrandan çık">✕</button>
          </div>
        </div>
        ${body}`;
    }

    return `
      <div class="subnav" style="justify-content:space-between;align-items:center">
        <div style="display:flex;flex-wrap:wrap;gap:8px">
          ${subs.map(s => `<button class="chip ${state.gameSub === s.id ? "active" : ""}" data-game-sub="${s.id}">${s.label}</button>`).join("")}
        </div>
        <button class="btn btn-primary" id="toggleCardsFsBtn">⛶ Tam Ekran Oyna</button>
      </div>
      ${body}`;
  }

  function attachSwipeListeners() {
    if (state.tab !== "cards" || (state.gameSub !== "swipe" && state.gameSub !== "tf")) return;
    const card = document.getElementById("activeSwipeCard");
    if (!card || typeof card.addEventListener !== "function") return;

    let dragging = false;
    let startX = 0;
    let startY = 0;
    let currX = 0;
    let currY = 0;
    const stampR = typeof card.querySelector === "function" ? card.querySelector(".swipe-stamp-right") : null;
    const stampL = typeof card.querySelector === "function" ? card.querySelector(".swipe-stamp-left") : null;

    card.addEventListener("pointerdown", e => {
      if (state.swipeAnimating) return;
      if (e.target && e.target.closest && e.target.closest("button, a")) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      currX = 0;
      currY = 0;
      card.classList.add("dragging");
      if (typeof card.setPointerCapture === "function") {
        try { card.setPointerCapture(e.pointerId); } catch (_) {}
      }
    });

    card.addEventListener("pointermove", e => {
      if (!dragging) return;
      currX = e.clientX - startX;
      currY = e.clientY - startY;
      if (Math.abs(currX) < 5 && Math.abs(currY) < 5) return;
      card.style.transform = `translate(${currX}px, ${currY * 0.14}px) rotate(${currX * 0.045}deg)`;
      if (stampR) stampR.style.opacity = String(Math.min(1, Math.max(0, currX / 85)));
      if (stampL) stampL.style.opacity = String(Math.min(1, Math.max(0, -currX / 85)));
    });

    function onEnd() {
      if (!dragging) return;
      dragging = false;
      card.classList.remove("dragging");
      if (Math.abs(currX) < 12 && Math.abs(currY) < 12) {
        card.style.transform = "";
        if (stampR) stampR.style.opacity = "0";
        if (stampL) stampL.style.opacity = "0";
        if (state.gameSub === "swipe") {
          state.swipeFlipped = !state.swipeFlipped;
          const inner = document.getElementById("activeSwipeInner");
          if (inner && inner.classList) inner.classList.toggle("flipped", state.swipeFlipped);
        }
      } else if (currX >= 85) {
        triggerAnimatedSwipe("right");
      } else if (currX <= -85) {
        triggerAnimatedSwipe("left");
      } else {
        card.style.transform = "";
        if (stampR) stampR.style.opacity = "0";
        if (stampL) stampL.style.opacity = "0";
      }
    }

    card.addEventListener("pointerup", onEnd);
    card.addEventListener("pointercancel", onEnd);
  }

  function render() {
    updateHeaderUI();
    const root = document.getElementById("appRoot");
    if (!root) return;
    if (state.tab === "exam") root.innerHTML = renderExamTab();
    else if (state.tab === "modules") root.innerHTML = renderModulesTab();
    else if (state.tab === "signs") root.innerHTML = renderSignsTab();
    else if (state.tab === "glossary") root.innerHTML = renderGlossaryTab();
    else if (state.tab === "cards") root.innerHTML = renderCardsTab();
    else if (state.tab === "quiz") root.innerHTML = renderQuizTab();

    if (state.lightbox) {
      root.innerHTML += `
        <div class="lightbox-overlay" id="lightboxOverlay">
          <div class="lightbox-card">
            <div class="lightbox-top">
              <div class="lightbox-cap">${escapeHtml(state.lightbox.caption || "")}</div>
              <button class="btn btn-primary" id="closeLightboxBtn">✕ Kapat</button>
            </div>
            <img class="lightbox-img" src="${escapeHtml(state.lightbox.src)}" alt="${escapeHtml(state.lightbox.caption || "")}" />
          </div>
        </div>`;
    }
    attachSwipeListeners();
  }

  function toggleSpeechRate() {
    state.speechRate = state.speechRate < 0.8 ? 0.92 : 0.72;
    localStorage.setItem(RATE_KEY, String(state.speechRate));
    updateHeaderUI();
  }

  const speedBtn = document.getElementById("speechSpeedBtn");
  if (speedBtn) speedBtn.addEventListener("click", toggleSpeechRate);

  const dSpeedBtn = document.getElementById("drawerSpeedBtn");
  if (dSpeedBtn) dSpeedBtn.addEventListener("click", toggleSpeechRate);

  const menuToggleBtn = document.getElementById("menuToggleBtn");
  if (menuToggleBtn) menuToggleBtn.addEventListener("click", () => setDrawerOpen(true));

  const closeDrawerBtn = document.getElementById("closeDrawerBtn");
  if (closeDrawerBtn) closeDrawerBtn.addEventListener("click", () => setDrawerOpen(false));

  const drawerBackdrop = document.getElementById("drawerBackdrop");
  if (drawerBackdrop) drawerBackdrop.addEventListener("click", () => setDrawerOpen(false));

  const drawerFsBtn = document.getElementById("drawerFsBtn");
  if (drawerFsBtn) {
    drawerFsBtn.addEventListener("click", () => {
      const nativeActive = document.fullscreenElement || document.webkitFullscreenElement;
      if (nativeActive) exitNativeFullscreen();
      else requestNativeFullscreen();
      setDrawerOpen(false);
    });
  }

  const navTabs = document.getElementById("navTabs");
  if (navTabs) {
    navTabs.addEventListener("click", e => {
      const tabBtn = e.target.closest("[data-tab]");
      if (tabBtn) {
        const nextTab = tabBtn.dataset.tab;
        state.tab = nextTab;
        setDrawerOpen(false);
        if (nextTab === "cards") {
          if (typeof window.innerWidth === "number" && window.innerWidth <= 820) {
            enterCardsFullscreen(true);
          }
        } else if (state.cardsFullscreen) {
          exitCardsFullscreen();
        }
        if (typeof window.scrollTo === "function") window.scrollTo(0, 0);
        render();
      }
    });
  }

  const appRoot = document.getElementById("appRoot");
  if (appRoot) {
    appRoot.addEventListener("change", e => {
      const cid = e.target.dataset && e.target.dataset.checkId;
      if (cid) {
        if (e.target.checked) state.checkedIds.add(cid);
        else state.checkedIds.delete(cid);
        saveSet(CHECKS_KEY, state.checkedIds);
        const lbl = e.target.closest(".check-item");
        if (lbl) lbl.classList.toggle("checked", e.target.checked);
      }
    });

    appRoot.addEventListener("click", e => {
      if (e.target.id === "closeLightboxBtn" || e.target.id === "lightboxOverlay") {
        state.lightbox = null;
        render();
        return;
      }

      const zoomEl = e.target.closest("[data-zoom-src]");
      if (zoomEl) {
        state.lightbox = {
          src: zoomEl.dataset.zoomSrc,
          caption: zoomEl.dataset.zoomCap || ""
        };
        render();
        return;
      }

      const speakBtn = e.target.closest("[data-speak]");
      if (speakBtn) {
        e.stopPropagation();
        speakEn(speakBtn.dataset.speak);
        return;
      }

      const examSub = e.target.closest("[data-exam-sub]");
      if (examSub) {
        state.examSub = examSub.dataset.examSub;
        render();
        return;
      }

      const modBtn = e.target.closest("[data-mod]");
      if (modBtn) {
        state.activeModuleId = modBtn.dataset.mod;
        render();
        return;
      }

      const modFilter = e.target.closest("[data-mod-filter]");
      if (modFilter) {
        state.moduleFilter = modFilter.dataset.modFilter;
        render();
        return;
      }

      const doneBtn = e.target.closest("[data-toggle-done]");
      if (doneBtn) {
        const id = doneBtn.dataset.toggleDone;
        if (state.doneIds.has(id)) state.doneIds.delete(id);
        else state.doneIds.add(id);
        saveSet(DONE_KEY, state.doneIds);
        render();
        return;
      }

      const signFilter = e.target.closest("[data-sign-filter]");
      if (signFilter) {
        state.signFilter = signFilter.dataset.signFilter;
        render();
        return;
      }

      if (e.target.id === "toggleAllSignsBtn") {
        const filtered = state.signFilter === "all"
          ? RULES.signs
          : RULES.signs.filter(s => s.category === state.signFilter);
        const allOpen = filtered.every(s => state.flippedSigns.has(s.id));
        filtered.forEach(s => {
          if (allOpen) state.flippedSigns.delete(s.id);
          else state.flippedSigns.add(s.id);
        });
        render();
        return;
      }

      if (e.target.id === "toggleShapesGuideBtn") {
        state.showShapesGuide = !state.showShapesGuide;
        render();
        return;
      }

      if (e.target.id === "toggleSheetBtn") {
        state.showSignSheet = !state.showSignSheet;
        render();
        return;
      }

      if (e.target.id === "toggle54AnswersBtn") {
        state.show54Answers = !state.show54Answers;
        render();
        return;
      }

      const signCard = e.target.closest("[data-flip-sign]");
      if (signCard) {
        const id = signCard.dataset.flipSign;
        if (state.flippedSigns.has(id)) state.flippedSigns.delete(id);
        else state.flippedSigns.add(id);
        render();
        return;
      }

      const gMode = e.target.closest("[data-glossary-mode]");
      if (gMode) {
        state.glossaryMode = gMode.dataset.glossaryMode;
        render();
        return;
      }

      const startBtn = e.target.closest("[data-start-quiz]");
      if (startBtn) {
        startQuiz(startBtn.dataset.startQuiz, startBtn.dataset.deferred === "1");
        render();
        return;
      }

      const jumpBtn = e.target.closest("[data-jump-q]");
      if (jumpBtn) {
        state.quizIdx = Number(jumpBtn.dataset.jumpQ);
        state.quizShowTr = false;
        render();
        return;
      }

      const optBtn = e.target.closest("[data-quiz-opt]");
      if (optBtn) {
        const q = state.quizQuestions[state.quizIdx];
        const chosen = Number(optBtn.dataset.quizOpt);
        state.quizAnswers[q.id] = chosen;
        if (!state.quizDeferred) {
          if (chosen === q.correct) state.wrongIds.delete(q.id);
          else state.wrongIds.add(q.id);
          saveSet(WRONG_KEY, state.wrongIds);
        }
        render();
        return;
      }

      const revFilter = e.target.closest("[data-rev-filter]");
      if (revFilter) {
        state.quizReviewFilter = revFilter.dataset.revFilter;
        render();
        return;
      }

      if (e.target.id === "toggleQuizTrBtn") {
        state.quizShowTr = !state.quizShowTr;
        render();
      } else if (e.target.id === "toggleQuizOptTrBtn") {
        state.quizShowAllTrOptions = !state.quizShowAllTrOptions;
        render();
      } else if (e.target.id === "prevQuizBtn" && state.quizIdx > 0) {
        state.quizIdx--;
        state.quizShowTr = false;
        render();
      } else if (e.target.id === "nextQuizBtn" && state.quizIdx < state.quizQuestions.length - 1) {
        state.quizIdx++;
        state.quizShowTr = false;
        render();
      } else if (e.target.id === "finishQuizBtn") {
        finishCurrentQuiz();
        render();
      } else if (e.target.id === "exitQuizBtn") {
        state.quizMode = null;
        render();
      } else if (e.target.id === "restartSameQuizBtn") {
        startQuiz(state.quizMode, state.quizDeferred);
        render();
      } else if (e.target.id === "toggleMatchSoundBtn") {
        state.matchSound = !state.matchSound;
        render();
      } else if (e.target.id === "openDrawerFromFsBtn") {
        setDrawerOpen(true);
        return;
      } else if (e.target.id === "exitCardsFsBtn") {
        exitCardsFullscreen();
        render();
        return;
      } else if (e.target.id === "toggleCardsFsBtn") {
        if (!state.cardsFullscreen) {
          enterCardsFullscreen(true);
        } else {
          const nativeActive = document.fullscreenElement || document.webkitFullscreenElement;
          if (nativeActive) exitNativeFullscreen();
          else requestNativeFullscreen();
        }
        render();
        return;
      }

      const gameSubBtn = e.target.closest("[data-game-sub]");
      if (gameSubBtn) {
        state.gameSub = gameSubBtn.dataset.gameSub;
        render();
        return;
      }

      const deckBtn = e.target.closest("[data-swipe-deck]");
      if (deckBtn) {
        initSwipeDeck(deckBtn.dataset.swipeDeck);
        render();
        return;
      }

      const swipeActBtn = e.target.closest("[data-swipe-act]");
      if (swipeActBtn) {
        const act = swipeActBtn.dataset.swipeAct;
        if (act === "left" || act === "right") {
          triggerAnimatedSwipe(act);
        } else if (act === "flip") {
          state.swipeFlipped = !state.swipeFlipped;
          const inner = document.getElementById("activeSwipeInner");
          if (inner && inner.classList && typeof inner.classList.toggle === "function") {
            inner.classList.toggle("flipped", state.swipeFlipped);
          } else {
            render();
          }
        } else if (act === "undo") {
          undoLastSwipe();
          render();
        } else if (act === "restart") {
          initSwipeDeck(state.swipeDeckId);
          render();
        }
        return;
      }

      const tfActBtn = e.target.closest("[data-tf-act]");
      if (tfActBtn) {
        initTrueFalseGame();
        render();
        return;
      }

      const matchTypeBtn = e.target.closest("[data-match-type]");
      if (matchTypeBtn) {
        initMatchGame(matchTypeBtn.dataset.matchType);
        render();
        return;
      }

      const matchActBtn = e.target.closest("[data-match-act]");
      if (matchActBtn) {
        initMatchGame(state.matchType);
        render();
        return;
      }

      const matchTileBtn = e.target.closest("[data-match-idx]");
      if (matchTileBtn) {
        const idx = Number(matchTileBtn.dataset.matchIdx);
        const tile = state.matchTiles[idx];
        if (!tile || state.matchMatchedIds.has(tile.pairId)) return;
        state.matchWrongPair = [];
        if (state.matchSelected === null) {
          state.matchSelected = idx;
          render();
          return;
        }
        if (state.matchSelected === idx) {
          state.matchSelected = null;
          render();
          return;
        }
        const first = state.matchTiles[state.matchSelected];
        state.matchMoves++;
        if (first && first.pairId === tile.pairId && first.side !== tile.side) {
          state.matchMatchedIds.add(tile.pairId);
          state.matchSelected = null;
          if (state.matchSound && typeof window.speechSynthesis !== "undefined") {
            speakEn(tile.speakText);
          }
          render();
        } else {
          state.matchWrongPair = [state.matchSelected, idx];
          state.matchSelected = null;
          render();
          setTimeout(() => {
            if (state.matchWrongPair.length) {
              state.matchWrongPair = [];
              if (state.tab === "cards" && state.gameSub === "match") render();
            }
          }, 600);
        }
        return;
      }
    });

    appRoot.addEventListener("input", e => {
      if (e.target.id === "vocabSearch") {
        state.vocabQuery = e.target.value;
        const container = document.getElementById("vocabResults");
        if (container) container.innerHTML = renderVocabItemsHtml();
      }
    });

    if (typeof document.addEventListener === "function") {
      document.addEventListener("keydown", e => {
        if (e.key === "Escape") {
          if (state.lightbox) {
            state.lightbox = null;
            render();
            return;
          }
          if (state.drawerOpen) {
            setDrawerOpen(false);
            return;
          }
          if (state.cardsFullscreen) {
            exitCardsFullscreen();
            render();
            return;
          }
        }
        const tag = e.target && e.target.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        if (state.tab === "cards" && !state.lightbox && (state.gameSub === "swipe" || state.gameSub === "tf")) {
          if (e.key === "ArrowRight") {
            triggerAnimatedSwipe("right");
          } else if (e.key === "ArrowLeft") {
            triggerAnimatedSwipe("left");
          } else if (e.key === " " && state.gameSub === "swipe") {
            if (typeof e.preventDefault === "function") e.preventDefault();
            state.swipeFlipped = !state.swipeFlipped;
            const inner = document.getElementById("activeSwipeInner");
            if (inner && inner.classList && typeof inner.classList.toggle === "function") {
              inner.classList.toggle("flipped", state.swipeFlipped);
            } else {
              render();
            }
          }
        }
      });
    }

    render();
  }
})();
