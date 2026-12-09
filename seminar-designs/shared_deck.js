/* Shared Interactive Seminar Showcase Engine (10 Bespoke Designs) */
(function () {
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rich = t => esc(t)
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/`(.*?)`/g, '<code class="sd-code">$1</code>');
  const safeUrl = u => {
    try {
      const p = new URL(String(u || '').trim());
      return (p.protocol === 'https:' || p.protocol === 'http:') ? p.href : '';
    } catch { return ''; }
  };

  function buildHistorySvg(eras, activeIdx) {
    const stepX = 166, startX = 24;
    const nodes = (eras || []).map((e, i) => {
      const x = startX + i * stepX;
      const on = i === activeIdx;
      const col = e.color || '#007aff';
      const arrow = i < eras.length - 1
        ? `<path d="M${x + 148} 102 L${x + 164} 102" stroke="${on ? col : 'currentColor'}" stroke-opacity="${on ? 1 : 0.35}" stroke-width="2.2"/>`
        : '';
      return `
        <g data-sd-act="hist" data-i="${i}" style="cursor:pointer;">
          <rect x="${x}" y="44" width="146" height="118" rx="12" fill="${col}" fill-opacity="${on ? 0.24 : 0.08}" stroke="${col}" stroke-width="${on ? 2.6 : 1.1}"/>
          <rect x="${x + 12}" y="56" width="84" height="20" rx="10" fill="${col}" fill-opacity="${on ? 0.95 : 0.22}"/>
          <text x="${x + 54}" y="70" text-anchor="middle" font-size="9.5" font-weight="800" fill="${on ? '#fff' : col}">${esc(e.period)}</text>
          <text x="${x + 14}" y="100" font-size="12" font-weight="800" fill="currentColor">${esc(e.short)}</text>
          <text x="${x + 14}" y="119" font-size="10" fill="currentColor" opacity="0.72">${esc(e.en)}</text>
          <text x="${x + 14}" y="146" font-size="9.5" font-weight="700" fill="${col}">${on ? '● 선택됨' : '클릭해 보기 →'}</text>
        </g>${arrow}`;
    }).join('');
    return `<svg viewBox="0 0 864 188" role="img" xmlns="http://www.w3.org/2000/svg"><title>AI 70년 역사 다이어그램</title><text x="24" y="24" font-size="12" font-weight="800" fill="currentColor">AI 70년 진화 지도 (1956 → 2026)</text>${nodes}</svg>`;
  }

  function buildEvolutionSvg(stages, activeIdx) {
    const colors = ['#007aff', '#0ea5e9', '#5856d6', '#af52de', '#34c759'];
    const rings = [
      { i: 4, x: 18, y: 40, w: 332, h: 204, label: '5. Graph (멀티 에이전트 라우팅)' },
      { i: 3, x: 34, y: 72, w: 300, h: 158, label: '4. Loop (자율 실행 · 검증 반복)' },
      { i: 2, x: 50, y: 104, w: 268, h: 114, label: '3. Harness (도구 · 샌드박스 · 가드레일)' },
      { i: 1, x: 66, y: 136, w: 236, h: 70, label: '2. Context (작업 기억 · 검색 · 압축)' },
      { i: 0, x: 82, y: 166, w: 204, h: 30, label: '1. Prompt (단일 지시문)' },
    ].map(r => {
      const on = r.i === activeIdx;
      const col = (stages[r.i] && stages[r.i].color) || colors[r.i];
      return `<g data-sd-act="evo" data-i="${r.i}" style="cursor:pointer;">
        <rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" rx="12" fill="${col}" fill-opacity="${on ? 0.28 : 0.08}" stroke="${col}" stroke-width="${on ? 2.6 : 1.1}"/>
        <text x="${r.x + 12}" y="${r.y + 19}" font-size="10.6" font-weight="${on ? 800 : 700}" fill="${on ? col : 'currentColor'}">${esc(r.label)}</text>
      </g>`;
    }).join('');
    const rows = (stages || []).map((st, i) => {
      const y = 40 + i * 42;
      const on = i === activeIdx;
      const col = st.color || colors[i];
      return `<g data-sd-act="evo" data-i="${i}" style="cursor:pointer;">
        <rect x="384" y="${y}" width="462" height="34" rx="9" fill="${col}" fill-opacity="${on ? 0.24 : 0.07}" stroke="${col}" stroke-width="${on ? 2.2 : 1}"/>
        <circle cx="408" cy="${y + 17}" r="11" fill="${col}"/>
        <text x="408" y="${y + 21}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">${i + 1}</text>
        <text x="428" y="${y + 21}" font-size="11.8" font-weight="800" fill="currentColor">${esc(st.name)}</text>
        <text x="602" y="${y + 21}" font-size="10.2" fill="currentColor" opacity="0.78">${esc(st.en || '')}</text>
        <text x="836" y="${y + 21}" text-anchor="end" font-size="10.2" font-weight="800" fill="${col}">${on ? '◀ 선택됨' : '보기'}</text>
      </g>`;
    }).join('');
    return `<svg viewBox="0 0 864 256" role="img" xmlns="http://www.w3.org/2000/svg"><title>AI 엔지니어링 5단계 진화</title><text x="18" y="23" font-size="12" font-weight="800" fill="currentColor">계층 확장 (Concentric)</text><text x="384" y="23" font-size="12" font-weight="800" fill="currentColor">진화 순서 (Prompt → Context → Harness → Loop → Graph)</text>${rings}${rows}</svg>`;
  }

  function buildMshSvg(lit) {
    const h = lit === 'harness', s = lit === 'skill', m = lit === 'mcp';
    return `<svg viewBox="0 0 864 232" role="img" xmlns="http://www.w3.org/2000/svg"><title>HARNESS, SKILL, MCP 구조도</title>
      <rect x="20" y="20" width="490" height="194" rx="16" fill="#5856d6" fill-opacity="${h ? 0.28 : 0.09}" stroke="#5856d6" stroke-width="${h ? 3 : 1.6}"/>
      <text x="38" y="44" font-size="13" font-weight="800" fill="#5856d6">HARNESS (실행 런타임 · 몸체)</text>
      <text x="38" y="62" font-size="10.2" fill="currentColor" opacity="0.8">루프 · 상태 · 메모리 압축 · 권한 승인 · 샌드박스</text>
      <rect x="42" y="82" width="184" height="110" rx="12" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.3"/>
      <text x="134" y="114" text-anchor="middle" font-size="14" font-weight="800" fill="currentColor">LLM Core</text>
      <text x="134" y="136" text-anchor="middle" font-size="10.2" fill="currentColor" opacity="0.78">추론 · 계획 · 판단 엔진</text>
      <text x="134" y="168" text-anchor="middle" font-size="9.5" font-weight="700" fill="#5856d6">Agent = Model + Harness</text>
      <rect x="262" y="82" width="224" height="110" rx="12" fill="#34c759" fill-opacity="${s ? 0.28 : 0.11}" stroke="#34c759" stroke-width="${s ? 3 : 1.5}"/>
      <text x="278" y="106" font-size="12.5" font-weight="800" fill="#248a3d">SKILL (절차 · 플레이북)</text>
      <text x="278" y="128" font-size="10.2" fill="currentColor">• SKILL.md 단계별 SOP</text>
      <text x="278" y="146" font-size="10.2" fill="currentColor">• 필요 시점에만 지연 로드</text>
      <text x="278" y="176" font-size="9.5" font-weight="700" fill="#248a3d">비유: 레시피 · 업무 매뉴얼</text>
      <path d="M228 137 L258 137" stroke="#34c759" stroke-width="2.2"/>
      <path d="M512 117 L556 117" stroke="#007aff" stroke-width="2.6"/>
      <rect x="560" y="52" width="128" height="130" rx="14" fill="#007aff" fill-opacity="${m ? 0.28 : 0.12}" stroke="#007aff" stroke-width="${m ? 3 : 1.6}"/>
      <text x="624" y="84" text-anchor="middle" font-size="14" font-weight="800" fill="#007aff">MCP</text>
      <text x="624" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor">표준 연결 프로토콜</text>
      <text x="624" y="128" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.8">JSON-RPC · stdio/HTTP</text>
      <text x="624" y="164" text-anchor="middle" font-size="9.5" font-weight="700" fill="#007aff">비유: USB-C 포트</text>
      <path d="M690 117 L720 117" stroke="#007aff" stroke-width="2.4"/>
      <rect x="724" y="34" width="120" height="44" rx="10" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.25"/>
      <text x="784" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">🗄️ DB / SQL</text>
      <rect x="724" y="94" width="120" height="44" rx="10" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.25"/>
      <text x="784" y="120" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">🐙 GitHub / CI</text>
      <rect x="724" y="154" width="120" height="44" rx="10" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.25"/>
      <text x="784" y="180" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">💬 Slack / API</text>
    </svg>`;
  }

  window.initSeminarDesignDemo = function initSeminarDesignDemo(cfg) {
    const deck = window.SEMINAR_DEMO_DECK;
    const designs = window.SEMINAR_DESIGNS_META || [];
    const slides = deck.slides || [];
    const state = {
      mode: 'present', // 'present' | 'folder'
      slideIdx: 0,
      notesOpen: cfg.defaultNotesOpen || false,
      widget: {
        breakout: false,
        shockIdx: 0,
        horizonIdx: 3,
        tlIdx: 5,
        roleMode: 'lazy',
        personaIdx: 0,
        histIdx: 4,
        evoIdx: 0,
        mshTab: 'overview',
        mshStep: 0,
      },
    };

    const root = document.getElementById('design-app-root');
    if (!root) return;

    function renderWidget(s) {
      if (s.type === 'html-slide' && s.html) {
        return `<div class="sd-html-host">${s.html}</div>`;
      }
      const d = s.data || {};
      const u1 = safeUrl(s.linkUrl), u2 = safeUrl(s.secondaryLinkUrl);
      if (s.type === 'hero-link') {
        const b = state.widget.breakout;
        return `
          <div class="sd-split-2">
            <div class="sd-panel">
              <div class="sd-eyebrow-sm">OPENING LIVE LINK</div>
              <div class="sd-btn-row">
                ${u1 ? `<a class="sd-btn sd-btn-primary" href="${esc(u1)}" target="_blank" rel="noopener noreferrer">${esc(s.linkLabel || u1)} ↗</a>` : ''}
                ${u2 ? `<a class="sd-btn" href="${esc(u2)}" target="_blank" rel="noopener noreferrer">${esc(s.secondaryLinkLabel || u2)} ↗</a>` : ''}
              </div>
              <ul class="sd-list">${(s.bullets || []).map(x => `<li>${rich(x)}</li>`).join('')}</ul>
            </div>
            <div class="sd-lbs-box ${b ? 'is-breakout' : ''}">
              <div class="sd-lbs-bar">
                <span>${b ? '✨ AGENTIC UI · WebGL / Audio' : '📄 Boring_Deck_Final.pptx'}</span>
                <button type="button" class="sd-btn ${b ? '' : 'sd-btn-primary'}" data-sd-act="lbs">${b ? '↩ 지루한 PPT' : '✨ AI 모드 전환'}</button>
              </div>
              <div class="sd-lbs-body">
                ${b ? `
                  <div class="sd-mono-accent">&gt; "This slide is bad. I can fix it."</div>
                  <div class="sd-breakout-big">${esc(d.breakoutHeadline || 'INTELLIGENCE EXPLOSION')}</div>
                  <p>${esc(d.breakoutSub || '')}</p>
                ` : `
                  <div class="sd-boring-bar"></div>
                  <strong style="font-size:18px;">${esc(d.boringTitle || 'The Future of AI')}</strong>
                  <ul>${(d.boringBullets || []).map(x => `<li>${esc(x)}</li>`).join('')}</ul>
                `}
              </div>
            </div>
          </div>`;
      }
      if (s.type === 'shockwave-cards') {
        const cards = d.cards || [];
        const horizons = d.horizons || [];
        const cur = cards[state.widget.shockIdx] || cards[0];
        const hor = horizons[state.widget.horizonIdx] || horizons[horizons.length - 1];
        return `
          <div class="sd-cards-3" role="tablist">
            ${cards.map((c, i) => `
              <button type="button" role="tab" class="sd-card-tab" aria-selected="${i === state.widget.shockIdx}" data-sd-act="shock" data-i="${i}">
                <span class="sd-badge">${esc(c.badge)}</span>
                <strong>${esc(c.icon || '')} ${esc(c.title)}</strong>
                <span class="sd-stat">${esc(c.stat)}</span>
                <span class="sd-muted">${esc(c.summary)}</span>
              </button>`).join('')}
          </div>
          ${cur ? `
            <div class="sd-panel">
              <strong>${esc(cur.icon || '')} ${esc(cur.title)} — ${esc(cur.stat)}</strong>
              <ul class="sd-list">${(cur.details || []).map(x => `<li>${rich(x)}</li>`).join('')}</ul>
              <div class="sd-ba-row">
                <div class="sd-ba"><span>BEFORE</span>${esc(cur.before)}</div>
                <div class="sd-ba is-now"><span>2026 NOW</span>${esc(cur.after)}</div>
              </div>
            </div>` : ''}
          ${hor ? `
            <div class="sd-panel">
              <div class="sd-row-between">
                <strong>📈 AI 자율 수행 지평: ${esc(hor.year)}년 · ${esc(hor.label)}</strong>
                <div class="sd-btn-row">${horizons.map((h, i) => `<button type="button" class="sd-btn ${i === state.widget.horizonIdx ? 'sd-btn-primary' : ''}" data-sd-act="horizon" data-i="${i}">${esc(h.year)}</button>`).join('')}</div>
              </div>
              <div class="sd-meter"><div class="sd-meter-fill" style="width:${Number(hor.level) || 20}%"></div></div>
              <div class="sd-muted">${esc(hor.desc)}</div>
            </div>` : ''}`;
      }
      if (s.type === 'timeline') {
        const ms = d.milestones || [];
        const cur = ms[state.widget.tlIdx] || ms[0];
        return `
          <div class="sd-tl-row" role="tablist">
            ${ms.map((m, i) => `
              <button type="button" role="tab" class="sd-tl-btn" aria-selected="${i === state.widget.tlIdx}" data-sd-act="tl" data-i="${i}">
                <span class="sd-mono-accent">${esc(m.year)}</span>
                <strong>${esc(m.title)}</strong>
              </button>`).join('')}
          </div>
          ${cur ? `
            <div class="sd-panel">
              <div class="sd-row-between">
                <strong>${esc(cur.year)} · ${esc(cur.title)}</strong>
                <span class="sd-badge">${esc(cur.metric)}</span>
              </div>
              <p>${rich(cur.summary)}</p>
              <div class="sd-stat">패러다임 전환: ${esc(cur.impact)}</div>
            </div>` : ''}`;
      }
      if (s.type === 'role-shift') {
        const m = state.widget.roleMode;
        const modeObj = (d.modes || {})[m] || {};
        return `
          <div class="sd-row-between">
            <div class="sd-btn-row" role="tablist">
              <button type="button" role="tab" class="sd-btn ${m === 'traditional' ? 'sd-btn-primary' : ''}" aria-selected="${m === 'traditional'}" data-sd-act="role" data-m="traditional">👨‍💻 기존 개발자</button>
              <button type="button" role="tab" class="sd-btn ${m === 'lazy' ? 'sd-btn-primary' : ''}" aria-selected="${m === 'lazy'}" data-sd-act="role" data-m="lazy">🛋️ 로렌 탄의 게으른 개발자</button>
            </div>
            <span class="sd-badge">${esc(modeObj.throughput || '')}</span>
          </div>
          <div class="sd-grid-2">
            ${(modeObj.steps || []).map(st => `
              <div class="sd-panel">
                <div class="sd-row-between"><strong>${esc(st.phase)}</strong><span class="sd-badge">${esc(st.actor)}</span></div>
                <p class="sd-muted">${rich(st.desc)}</p>
              </div>`).join('')}
          </div>`;
      }
      if (s.type === 'perspectives') {
        const ps = d.personas || [];
        const cur = ps[state.widget.personaIdx] || ps[0];
        return `
          <div class="sd-btn-row" role="tablist">
            ${ps.map((p, i) => `<button type="button" role="tab" class="sd-btn ${i === state.widget.personaIdx ? 'sd-btn-primary' : ''}" aria-selected="${i === state.widget.personaIdx}" data-sd-act="persona" data-i="${i}">${esc(p.icon || '')} ${esc(p.role)}</button>`).join('')}
          </div>
          ${cur ? `
            <div class="sd-panel">
              <strong style="font-size:17px;">${esc(cur.icon || '')} ${esc(cur.headline)}</strong>
              <div class="sd-grid-2">
                <div class="sd-subpanel"><strong>🔄 역할 전환</strong><p>${rich(cur.shift)}</p></div>
                <div class="sd-subpanel"><strong>📉 레버리지 격차</strong><p>${rich(cur.gap)}</p></div>
              </div>
              <div class="sd-subpanel"><strong>🚀 오늘 시작할 1가지</strong><p>${rich(cur.action)}</p></div>
            </div>` : ''}`;
      }
      if (s.type === 'history-map') {
        const eras = d.eras || [];
        const cur = eras[state.widget.histIdx] || eras[0];
        return `
          <div class="sd-svg-box">${buildHistorySvg(eras, state.widget.histIdx)}</div>
          <div class="sd-btn-row">${eras.map((e, i) => `<button type="button" class="sd-btn ${i === state.widget.histIdx ? 'sd-btn-primary' : ''}" data-sd-act="hist" data-i="${i}">${esc(e.period)} · ${esc(e.short)}</button>`).join('')}</div>
          ${cur ? `<div class="sd-grid-2"><div class="sd-panel"><strong>✨ 핵심 돌파구</strong><p>${rich(cur.breakthrough)}</p></div><div class="sd-panel"><strong>🚧 다음 시대로 넘어간 병목</strong><p>${rich(cur.limit)}</p></div></div>` : ''}`;
      }
      if (s.type === 'evolution-5stage') {
        const stages = d.stages || [];
        const cur = stages[state.widget.evoIdx] || stages[0];
        return `
          <div class="sd-svg-box">${buildEvolutionSvg(stages, state.widget.evoIdx)}</div>
          <div class="sd-btn-row">${stages.map((st, i) => `<button type="button" class="sd-btn ${i === state.widget.evoIdx ? 'sd-btn-primary' : ''}" data-sd-act="evo" data-i="${i}">${st.step}. ${esc(st.name)}</button>`).join('')}</div>
          ${cur ? `
            <div class="sd-panel">
              <div class="sd-row-between"><strong>${cur.step}단계 · ${esc(cur.name)} (${esc(cur.en)})</strong><span class="sd-badge">${esc(cur.level)}</span></div>
              <div class="sd-stat">“${esc(cur.question)}”</div>
              <div class="sd-grid-2">
                <div class="sd-subpanel"><strong>🛠️ 핵심 구성</strong><p>${rich(cur.focus)}</p></div>
                <div class="sd-subpanel"><strong>✅ 실무 예시</strong><p>${rich(cur.example)}</p></div>
              </div>
            </div>` : ''}`;
      }
      if (s.type === 'mcp-skill-harness') {
        const pillars = d.pillars || [];
        const sc = d.scenario || { title: '', steps: [] };
        const tab = state.widget.mshTab;
        const step = (sc.steps || [])[state.widget.mshStep] || {};
        return `
          <div class="sd-btn-row" role="tablist">
            <button type="button" role="tab" class="sd-btn ${tab === 'overview' ? 'sd-btn-primary' : ''}" aria-selected="${tab === 'overview'}" data-sd-act="msh-tab" data-t="overview">🧩 구조도 &amp; 비유</button>
            <button type="button" role="tab" class="sd-btn ${tab === 'matrix' ? 'sd-btn-primary' : ''}" aria-selected="${tab === 'matrix'}" data-sd-act="msh-tab" data-t="matrix">📊 상세 비교표</button>
            <button type="button" role="tab" class="sd-btn ${tab === 'scenario' ? 'sd-btn-primary' : ''}" aria-selected="${tab === 'scenario'}" data-sd-act="msh-tab" data-t="scenario">⚡ 실전 시나리오</button>
          </div>
          ${tab === 'overview' ? `
            <div class="sd-svg-box">${buildMshSvg('')}</div>
            <div class="sd-cards-3">${pillars.map(p => `<div class="sd-panel"><strong>${esc(p.name)} (${esc(p.korean)})</strong><div class="sd-stat">${esc(p.role)}</div><p class="sd-muted">${rich(p.what)}</p><div>💡 ${esc(p.analogy)}</div></div>`).join('')}</div>
          ` : ''}
          ${tab === 'matrix' ? `
            <div class="sd-table-wrap"><table class="sd-table"><thead><tr><th>기준</th>${pillars.map(p => `<th>${esc(p.name)}</th>`).join('')}</tr></thead><tbody>
              <tr><th>역할</th>${pillars.map(p => `<td><strong>${esc(p.role)}</strong></td>`).join('')}</tr>
              <tr><th>비유</th>${pillars.map(p => `<td>${esc(p.analogy)}</td>`).join('')}</tr>
              <tr><th>형태</th>${pillars.map(p => `<td>${rich(p.what)}</td>`).join('')}</tr>
              <tr><th>실행 위치</th>${pillars.map(p => `<td>${rich(p.where)}</td>`).join('')}</tr>
              <tr><th>예시</th>${pillars.map(p => `<td>${rich(p.examples)}</td>`).join('')}</tr>
            </tbody></table></div>
          ` : ''}
          ${tab === 'scenario' ? `
            <div class="sd-svg-box">${buildMshSvg(step.active || '')}</div>
            <div class="sd-row-between"><strong>${esc(sc.title)}</strong><button type="button" class="sd-btn sd-btn-primary" data-sd-act="msh-step" data-i="${(state.widget.mshStep + 1) % Math.max(1, (sc.steps || []).length)}">다음 단계 ▶</button></div>
            <div class="sd-cards-4">${(sc.steps || []).map((st, i) => `<button type="button" class="sd-card-tab" aria-selected="${i === state.widget.mshStep}" data-sd-act="msh-step" data-i="${i}"><span class="sd-badge">STEP ${st.step}</span><strong>${esc(st.label)}</strong></button>`).join('')}</div>
            <div class="sd-panel"><strong>${esc(step.label || '')}</strong><p>${rich(step.desc || '')}</p></div>
          ` : ''}`;
      }
      if (s.type === 'closing-summary') {
        return `
          <div class="sd-cards-3">${(d.takeaways || []).map(t => `<div class="sd-panel"><span class="sd-badge">TAKEAWAY ${esc(t.num)}</span><strong>${esc(t.title)}</strong><p class="sd-muted">${rich(t.desc)}</p></div>`).join('')}</div>
          <div class="sd-qa-stack">${(d.discussionPrompts || []).map((q, i) => `<details class="sd-qa"><summary>Q${i + 1}. ${esc(q.q)}</summary><p>💡 ${rich(q.hint)}</p></details>`).join('')}</div>`;
      }
      return `<ul class="sd-list">${(s.bullets || []).map(x => `<li>${rich(x)}</li>`).join('')}</ul>`;
    }

    function render() {
      const s = slides[state.slideIdx] || slides[0];
      const switcher = designs.map(d => `<a class="sd-sw-pill ${d.num === cfg.num ? 'active' : ''}" href="${d.slug}.html" title="${esc(d.name)}">#${d.num}</a>`).join('');

      const folderView = `
        <section class="sd-folder-grid">
          <article class="sd-deck-card is-featured">
            <div class="sd-row-between"><span class="sd-badge">🎯 기본 세미나 · ${slides.length} Slides</span><span class="sd-mono-accent">${esc(deck.duration)}</span></div>
            <h2>${esc(deck.title)}</h2>
            <p class="sd-muted">${esc(deck.description)}</p>
            <div class="sd-btn-row">
              <button type="button" class="sd-btn sd-btn-primary" data-sd-act="mode" data-m="present">🎬 이 디자인으로 발표 보기</button>
              <a class="sd-btn" href="../#/seminars/ai-small-talk-overview/edit">✏️ 실제 편집기로 열기</a>
            </div>
          </article>
          <article class="sd-deck-card">
            <div class="sd-row-between"><span class="sd-badge">📝 커스텀 덱 예시</span><span class="sd-mono-accent">15분</span></div>
            <h2>팀 AI 에이전트 하네스 워크숍</h2>
            <p class="sd-muted">세미나 폴더에서 새 세미나를 추가했을 때 카드가 배치되는 모습의 시안입니다.</p>
            <div class="sd-btn-row"><button type="button" class="sd-btn" data-sd-act="mode" data-m="present">미리보기</button></div>
          </article>
          <article class="sd-deck-card">
            <div class="sd-row-between"><span class="sd-badge">📐 아키텍처 브리핑</span><span class="sd-mono-accent">20분</span></div>
            <h2>MCP &amp; Agent Skills 실전 도입기</h2>
            <p class="sd-muted">슬라이드 목록·태그·발표 시작 동선을 한눈에 비교할 수 있습니다.</p>
            <div class="sd-btn-row"><button type="button" class="sd-btn" data-sd-act="mode" data-m="present">미리보기</button></div>
          </article>
        </section>`;

      const slideRails = slides.map((sl, i) => `
        <button type="button" class="sd-rail-item ${i === state.slideIdx ? 'active' : ''}" data-sd-act="go" data-i="${i}">
          <span class="sd-mono-accent">${String(i + 1).padStart(2, '0')}</span>
          <span>${esc(sl.title)}</span>
        </button>`).join('');

      const isHtmlPack = s.type === 'html-slide' && Boolean(s.html);
      const presentView = `
        <div class="sd-workspace ${state.notesOpen ? 'has-notes' : ''}">
          <aside class="sd-rail" aria-label="슬라이드 목록">${slideRails}</aside>
          <main class="sd-stage">
            <div class="sd-stage-card">
              ${isHtmlPack ? `<div class="sd-widget-area">${renderWidget(s)}</div>` : `
                <div class="sd-row-between">
                  <span class="sd-eyebrow">${esc(s.eyebrow || `SLIDE ${state.slideIdx + 1}`)}</span>
                  <span class="sd-mono-accent">${String(state.slideIdx + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}</span>
                </div>
                <h1 class="sd-title">${esc(s.title)}</h1>
                ${s.subtitle ? `<p class="sd-subtitle">${rich(s.subtitle)}</p>` : ''}
                <div class="sd-widget-area">${renderWidget(s)}</div>
                ${s.callout ? `<div class="sd-callout">${rich(s.callout)}</div>` : ''}
              `}
            </div>
            <footer class="sd-hud">
              <div class="sd-btn-row">
                <button type="button" class="sd-btn" data-sd-act="go" data-i="${Math.max(0, state.slideIdx - 1)}" ${state.slideIdx <= 0 ? 'disabled' : ''}>← 이전</button>
                <span class="sd-mono-accent">${String(state.slideIdx + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}</span>
                <button type="button" class="sd-btn sd-btn-primary" data-sd-act="go" data-i="${Math.min(slides.length - 1, state.slideIdx + 1)}" ${state.slideIdx >= slides.length - 1 ? 'disabled' : ''}>다음 →</button>
              </div>
              <div class="sd-btn-row">
                <button type="button" class="sd-btn" data-sd-act="notes">${state.notesOpen ? '🗒️ 노트 닫기' : '🗒️ 발표자 노트'}</button>
              </div>
            </footer>
          </main>
          ${state.notesOpen ? `<aside class="sd-notes"><strong>🗒️ 발표자 노트</strong><p>${esc(s.speakerNotes || '')}</p></aside>` : ''}
        </div>`;

      if (typeof window.__slideCleanup === 'function') {
        try { window.__slideCleanup(); } catch {}
        window.__slideCleanup = null;
      }

      root.innerHTML = `
        <header class="sd-topbar">
          <div class="sd-brand">
            <a class="sd-back" href="index.html">← 10종 갤러리</a>
            <span class="sd-design-tag">DESIGN #${esc(cfg.num)} · ${esc(cfg.name)}</span>
          </div>
          <nav class="sd-switcher" aria-label="10종 디자인 빠른 전환">${switcher}</nav>
          <div class="sd-btn-row">
            <button type="button" class="sd-btn ${state.mode === 'folder' ? 'sd-btn-primary' : ''}" data-sd-act="mode" data-m="folder">📂 폴더 보기</button>
            <button type="button" class="sd-btn ${state.mode === 'present' ? 'sd-btn-primary' : ''}" data-sd-act="mode" data-m="present">🎬 발표 무대</button>
          </div>
        </header>
        <div class="sd-body-wrap">${state.mode === 'folder' ? folderView : presentView}</div>
      `;

      const htmlHost = root.querySelector('.sd-html-host');
      if (htmlHost) {
        [...htmlHost.querySelectorAll('script')].forEach(old => {
          try { new Function('root', old.textContent || '')(htmlHost); } catch {}
          old.remove();
        });
      }
    }

    root.addEventListener('click', e => {
      const btn = e.target.closest('[data-sd-act]');
      if (!btn) return;
      const act = btn.dataset.sdAct;
      if (act === 'mode') state.mode = btn.dataset.m;
      else if (act === 'go') state.slideIdx = Number(btn.dataset.i) || 0;
      else if (act === 'notes') state.notesOpen = !state.notesOpen;
      else if (act === 'lbs') state.widget.breakout = !state.widget.breakout;
      else if (act === 'shock') state.widget.shockIdx = Number(btn.dataset.i) || 0;
      else if (act === 'horizon') state.widget.horizonIdx = Number(btn.dataset.i) || 0;
      else if (act === 'tl') state.widget.tlIdx = Number(btn.dataset.i) || 0;
      else if (act === 'role') state.widget.roleMode = btn.dataset.m;
      else if (act === 'persona') state.widget.personaIdx = Number(btn.dataset.i) || 0;
      else if (act === 'hist') state.widget.histIdx = Number(btn.dataset.i) || 0;
      else if (act === 'evo') state.widget.evoIdx = Number(btn.dataset.i) || 0;
      else if (act === 'msh-tab') state.widget.mshTab = btn.dataset.t;
      else if (act === 'msh-step') state.widget.mshStep = Number(btn.dataset.i) || 0;
      render();
    });

    window.addEventListener('keydown', e => {
      if (e.isComposing || e.keyCode === 229) return;
      if (state.mode !== 'present') return;
      if (e.key === 'ArrowRight') { state.slideIdx = Math.min(slides.length - 1, state.slideIdx + 1); render(); }
      else if (e.key === 'ArrowLeft') { state.slideIdx = Math.max(0, state.slideIdx - 1); render(); }
    });

    render();
  };
})();
