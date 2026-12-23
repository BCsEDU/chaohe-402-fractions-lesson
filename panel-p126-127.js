(() => {
  'use strict';

  const App = window.FractionApp;
  if (!App) {
    console.error('[panel-p126-127] window.FractionApp 尚未載入');
    return;
  }

  /* ── 注入本模組精簡局部樣式（僅一次） ── */
  function ensureStyles() {
    if (document.getElementById('p126-styles')) return;
    const style = document.createElement('style');
    style.id = 'p126-styles';
    style.textContent = `
      .p126-wrap {
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: 100%;
        max-width: 100%;
      }

      .p126-wrap * {
        box-sizing: border-box;
      }

      .p126-subtabs {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
      }

      .p126-v-visual {
        background: #ffffff;
        border: 1.5px solid #dcedc8;
        border-radius: 12px;
        padding: 10px 14px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 10px;
        width: 100%;
      }

      .p126-v-formula {
        background: #ffffff;
        border: 2px solid #bfdbfe;
        border-radius: 12px;
        padding: 10px 14px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 8px;
        width: 100%;
      }

      .p126-stage-row {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 14px;
        width: 100%;
      }

      .p126-src-group {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 8px;
        padding: 8px 12px;
        border-radius: 14px;
        border: 2px dashed #cbd5e1;
        background: #f8fafc;
        transition: border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
      }

      .p126-dest-box {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        padding: 8px 14px;
        border-radius: 16px;
        border: 2.5px dashed #93c5fd;
        background: #f8fbff;
        transition: border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
      }

      .p126-dest-box.hover-drop,
      .p126-src-group.hover-drop {
        border-color: #1d4ed8;
        background: #dbeafe;
        box-shadow: 0 0 0 4px rgba(29, 78, 216, 0.18);
      }

      .p126-dest-box.full-done {
        border-style: solid;
        border-color: #22c55e;
        background: #f0fdf4;
        box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.18);
      }

      .p126-drag-item {
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
        cursor: grab;
      }

      .p126-drag-item:active {
        cursor: grabbing;
      }

      .p126-drag-ghost {
        position: fixed;
        z-index: 9999;
        pointer-events: none;
        transform: translate(-50%, -50%) scale(1.15);
        filter: drop-shadow(0 8px 16px rgba(15, 23, 42, 0.26));
      }

      .p126-eq-area {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 16px;
        font-size: clamp(20px, 2.1vw, 24px);
        font-weight: 900;
        color: #0f172a;
      }

      .p126-num-op {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-weight: 900;
        line-height: 1;
        padding: 0 2px;
      }

      .p126-ans-pill {
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
        color: #be123c;
        background: #ffe4e6;
        border: 2px solid #fb7185;
        border-radius: 12px;
        padding: 4px 14px;
        font-size: 19px;
        font-weight: 900;
        line-height: 1.3;
        animation: p126Pop 0.2s ease;
      }

      .p126-warn-pill {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        color: #9a3412;
        background: #fef3c7;
        border: 2px solid #f59e0b;
        border-radius: 12px;
        padding: 5px 14px;
        font-size: 16.5px;
        font-weight: 900;
      }

      .p126-box-head {
        font-size: 16px;
        font-weight: 900;
        color: #166534;
        padding-bottom: 4px;
        border-bottom: 1.5px solid #c5e1a5;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
      }

      /* 紙卡與緞帶群組卡 */
      .p126-bundles-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
        width: 100%;
      }

      .p126-bundles-grid.cols-4 {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }

      .p126-bundle-btn {
        min-height: 78px;
        min-width: 48px;
        padding: 8px 10px;
        border-radius: 14px;
        border: 2px dashed #cbd5e1;
        background: #f8fafc;
        opacity: 0.45;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 6px;
        cursor: pointer;
        user-select: none;
        -webkit-user-select: none;
        touch-action: manipulation;
        transition: transform 0.12s ease, opacity 0.15s ease, border-color 0.15s ease, background 0.15s ease;
      }

      .p126-bundle-btn:active {
        transform: scale(0.97);
      }

      .p126-bundle-btn.lit {
        opacity: 1;
        border-style: solid;
        border-color: #2563eb;
        background: #eff6ff;
        box-shadow: 0 3px 10px rgba(37, 99, 235, 0.14);
      }

      .p126-bundle-lbl {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        font-size: 14px;
        font-weight: 900;
        color: #1e3a8a;
      }

      .p126-strip-row {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 6px;
      }

      .p126-strip {
        display: inline-flex;
        gap: 2px;
        padding: 3px;
        border-radius: 8px;
        border: 2px solid #93c5fd;
        background: #ffffff;
      }

      .p126-cell {
        width: 15px;
        height: 16px;
        border-radius: 4px;
        background: #3b82f6;
      }

      .p126-cell.rem {
        background: #f59e0b;
      }

      .p126-cell.empty {
        background: #e2e8f0;
        border: 1px dashed #94a3b8;
      }

      /* 做做看 3 題卡片與等高填格 */
      .p126-try-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
      }

      .p126-try-card {
        background: #ffffff;
        border: 2px solid var(--border, #c5d7ea);
        border-radius: 14px;
        padding: 10px 12px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
      }

      .p126-try-card.ok {
        border-color: #22c55e;
        background: #f0fdf4;
      }

      .p126-try-card.bad {
        border-color: #ef4444;
        background: #fef2f2;
      }

      .p126-try-eq {
        font-size: 20px;
        font-weight: 900;
      }

      .p126-num-slot {
        min-width: 48px;
        min-height: 48px;
        height: 48px;
        padding: 0 8px;
        border-radius: 10px;
        border: 2.5px solid #93c5fd;
        background: #f8fbff;
        color: #1e3a8a;
        font-size: 19px;
        font-weight: 900;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        user-select: none;
        -webkit-user-select: none;
      }

      .p126-num-slot.focused {
        border-color: #1d4ed8;
        background: #dbeafe;
        box-shadow: 0 0 0 3px rgba(29, 78, 216, 0.2);
      }

      .p126-slot-frac {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        vertical-align: middle;
      }

      .p126-slot-bar {
        display: block;
        width: 100%;
        min-width: 48px;
        height: 3px;
        background: #0f172a;
        border-radius: 2px;
        margin: 3px 0;
      }

      /* 觸控數字鍵盤 */
      .p126-keypad {
        background: #f1f5f9;
        border: 2px solid #93c5fd;
        border-radius: 14px;
        padding: 8px 10px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        animation: p126Pop 0.16s ease;
      }

      .p126-keypad-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 14.5px;
        font-weight: 800;
        color: #334155;
      }

      .p126-keypad-grid {
        display: grid;
        grid-template-columns: repeat(6, minmax(0, 1fr));
        gap: 6px;
      }

      .p126-key-btn {
        min-height: 48px;
        min-width: 48px;
        border-radius: 10px;
        border: 2px solid #cbd5e1;
        background: #ffffff;
        color: #0f172a;
        font-size: 19px;
        font-weight: 900;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        user-select: none;
        -webkit-user-select: none;
      }

      .p126-key-btn:active {
        transform: scale(0.95);
      }

      .p126-key-btn.fn {
        background: #fff1f2;
        border-color: #fda4af;
        color: #9f1239;
        font-size: 15px;
      }

      .p126-key-btn.ok-kp {
        background: #eff6ff;
        border-color: #93c5fd;
        color: #1e40af;
        font-size: 15px;
      }

      @keyframes p126Pop {
        from { opacity: 0; transform: scale(0.95); }
        to { opacity: 1; transform: scale(1); }
      }

      @media (max-width: 820px) {
        .p126-try-grid,
        .p126-bundles-grid,
        .p126-bundles-grid.cols-4 {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }

      @media (max-width: 600px) {
        .p126-try-grid,
        .p126-bundles-grid,
        .p126-bundles-grid.cols-4 {
          grid-template-columns: minmax(0, 1fr);
        }
        .p126-keypad-grid {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }
      }
    `;
    document.head.appendChild(style);
  }

  /* ── 座標碰撞判定（含 16px 緩衝） ── */
  function isOverElement(el, clientX, clientY, pad = 16) {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return clientX >= r.left - pad && clientX <= r.right + pad && clientY >= r.top - pad && clientY <= r.bottom + pad;
  }

  /* ── 6 等分披薩 SVG（單盤 1/6 或目標 0..5/6） ── */
  function sixthPizzaSVG(opts) {
    const filled = Math.max(0, Math.min(6, opts.filled || 0));
    const size = opts.size || 86;
    const mode = opts.mode || 'dest'; // 'src' | 'dest'
    const cx = 60;
    const cy = 60;
    const r = 48;
    let paths = '';

    for (let i = 0; i < 6; i++) {
      const a0 = ((-90 + i * 60) * Math.PI) / 180;
      const a1 = ((-90 + (i + 1) * 60) * Math.PI) / 180;
      const mid = (a0 + a1) / 2;
      const x0 = (cx + r * Math.cos(a0)).toFixed(2);
      const y0 = (cy + r * Math.sin(a0)).toFixed(2);
      const x1 = (cx + r * Math.cos(a1)).toFixed(2);
      const y1 = (cy + r * Math.sin(a1)).toFixed(2);
      const isLit = i < filled;

      const px = (cx + r * 0.56 * Math.cos(mid)).toFixed(1);
      const py = (cy + r * 0.56 * Math.sin(mid)).toFixed(1);
      const gx = (cx + r * 0.72 * Math.cos(mid + 0.2)).toFixed(1);
      const gy = (cy + r * 0.72 * Math.sin(mid + 0.2)).toFixed(1);

      let attrs = '';
      if (mode === 'src' && isLit) {
        attrs = `class="p126-drag-item" data-p126-pizza="src" data-idx="${opts.srcIdx}"`;
      } else if (mode === 'dest' && isLit) {
        attrs = `class="p126-drag-item" data-p126-pizza="dest"`;
      } else if (mode === 'dest' && !isLit) {
        attrs = `data-p126-pizza-slot="dest" style="cursor:pointer;"`;
      }

      paths += `
        <g ${attrs}>
          <path d="M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1} Z"
            fill="${isLit ? '#fde047' : '#f8fafc'}"
            stroke="${isLit ? '#b45309' : '#cbd5e1'}"
            stroke-width="${isLit ? '2' : '1.5'}"
            stroke-dasharray="${isLit ? 'none' : '4 3'}"
          />
          ${isLit ? `
            <path d="M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}" fill="none" stroke="#d97706" stroke-width="4.5" stroke-linecap="round"/>
            <circle cx="${px}" cy="${py}" r="3.6" fill="#dc2626"/>
            <circle cx="${gx}" cy="${gy}" r="2.2" fill="#16a34a"/>
          ` : ''}
        </g>
      `;
    }

    return `
      <svg viewBox="0 0 120 120" width="${size}" height="${size}" aria-hidden="true">
        <circle cx="${cx}" cy="${cy}" r="${r + 6}" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.8"/>
        ${paths}
      </svg>
    `;
  }

  function pizzaSliceGhostHTML() {
    return `
      <svg viewBox="0 0 66 66" width="62" height="62" aria-hidden="true">
        <path d="M12 56 L33 8 A48 48 0 0 1 60 32 Z" fill="#fde047" stroke="#b45309" stroke-width="2.4" stroke-linejoin="round"/>
        <path d="M33 8 A48 48 0 0 1 60 32" fill="none" stroke="#d97706" stroke-width="5" stroke-linecap="round"/>
        <circle cx="36" cy="30" r="4.5" fill="#dc2626"/>
        <circle cx="46" cy="22" r="2.8" fill="#16a34a"/>
      </svg>
    `;
  }

  /* ── 1L（10 格）果汁量杯 SVG ── */
  let cupUid = 0;
  function tenthCupSVG(tenths, opts = {}) {
    const t = Math.max(0, Math.min(10, tenths));
    const sizeW = opts.w || 74;
    const sizeH = opts.h || 116;
    const mode = opts.mode || 'dest'; // 'src' | 'dest'
    const uid = `tcup-${++cupUid}`;
    const cupX = 24;
    const cupW = 42;
    const cupY = 12;
    const cupH = 100;
    const segH = cupH / 10;
    const fillH = t * segH;
    const fillY = cupY + cupH - fillH;

    let ticks = '';
    for (let i = 1; i <= 9; i++) {
      const ly = cupY + segH * i;
      const isMajor = i === 5;
      ticks += `<line x1="${cupX + (isMajor ? 2 : 5)}" y1="${ly}" x2="${cupX + cupW - (isMajor ? 2 : 5)}" y2="${ly}" stroke="#475569" stroke-width="${isMajor ? '1.6' : '1'}" opacity="0.7" style="pointer-events:none;"/>`;
    }

    // 合成杯內每 2/10 畫出分層線
    let layers = '';
    if (mode === 'dest' && t > 2) {
      for (let k = 2; k < t; k += 2) {
        const ly = cupY + cupH - k * segH;
        layers += `<line x1="${cupX + 2}" y1="${ly}" x2="${cupX + cupW - 2}" y2="${ly}" stroke="#ea580c" stroke-width="1.8" stroke-dasharray="3 2" style="pointer-events:none;"/>`;
      }
    }

    const dragAttrs = mode === 'src' && t > 0
      ? `class="p126-drag-item" data-p126-cup="src"`
      : (mode === 'dest' && t > 0 ? `class="p126-drag-item" data-p126-cup="dest"` : (mode === 'dest' ? `data-p126-cup-slot="dest" style="cursor:pointer;"` : ''));

    return `
      <svg viewBox="0 0 76 122" width="${sizeW}" height="${sizeH}" ${dragAttrs} aria-hidden="true">
        <defs>
          <clipPath id="${uid}">
            <rect x="${cupX}" y="${cupY}" width="${cupW}" height="${cupH}" rx="7"/>
          </clipPath>
          <linearGradient id="${uid}-j" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fed7aa"/>
            <stop offset="100%" stop-color="#f97316"/>
          </linearGradient>
        </defs>
        <text x="12" y="${cupY + 6}" text-anchor="middle" font-size="11" font-weight="900" fill="#15803d">1L</text>
        <rect x="${cupX}" y="${cupY}" width="${cupW}" height="${cupH}" rx="7" fill="#ffffff" stroke="#475569" stroke-width="2.2"/>
        <g clip-path="url(#${uid})">
          <rect x="${cupX}" y="${fillY}" width="${cupW}" height="${fillH}" fill="url(#${uid}-j)"/>
          ${t > 0 ? `<ellipse cx="${cupX + cupW / 2}" cy="${fillY}" rx="${cupW / 2 - 2}" ry="2.5" fill="#ffedd5"/>` : ''}
          ${layers}
        </g>
        ${ticks}
        <rect x="${cupX}" y="${cupY}" width="${cupW}" height="${cupH}" rx="7" fill="none" stroke="#334155" stroke-width="2.2" style="pointer-events:none;"/>
      </svg>
    `;
  }

  function juiceCupGhostHTML() {
    return `
      <svg viewBox="0 0 60 38" width="56" height="36" aria-hidden="true">
        <rect x="4" y="4" width="52" height="30" rx="6" fill="#fb923c" stroke="#c2410c" stroke-width="2.4"/>
        <line x1="10" y1="10" x2="50" y2="10" stroke="#ffedd5" stroke-width="2.5" stroke-linecap="round"/>
      </svg>
    `;
  }

  /* ── 共用觸控數字鍵盤產生器（無被動操作說明文字） ── */
  function renderKeypadHTML(label, targetKey) {
    const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
    return `
      <div class="p126-keypad">
        <div class="p126-keypad-head">
          <span>填入：<strong>${label}</strong></span>
        </div>
        <div class="p126-keypad-grid">
          ${digits.map((d) => `<button type="button" class="p126-key-btn" data-kp-target="${targetKey}" data-kp-val="${d}">${d}</button>`).join('')}
          <button type="button" class="p126-key-btn fn" data-kp-target="${targetKey}" data-kp-val="back">⌫ 退格</button>
          <button type="button" class="p126-key-btn ok-kp" data-kp-target="${targetKey}" data-kp-val="close">✓ 收起</button>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
   * 分頁 1：p126_q1_1（P.126 ①(1) 披薩整數倍）
   * ========================================================================== */
  function renderP126Q1_1(sectionEl) {
    ensureStyles();

    const state = {
      moved: 0 // 0..5 片移進右盤
    };

    const qAudio = App.audioBtnHTML(
      'p126_q1_1',
      '第一題第一小題。同樂會每人分六分之一個披薩，第一組有五人，共分到多少個披薩？',
      '🔊 聽題目'
    );

    sectionEl.innerHTML = `
      <div class="p126-wrap">
        <div class="q-box">
          <div class="q-head">
            <div class="q-title">
              <span class="page-tag">P.126</span>
              <strong>1</strong> 同樂會。① 每人分 ${App.fracHTML(1, 6)} 個披薩，第一組有 <span class="kw">5 人</span>，共分到多少個披薩？
            </div>
            ${qAudio}
          </div>
        </div>
        <div id="p126-q1-1-body" class="p126-wrap"></div>
      </div>
    `;

    const bodyEl = sectionEl.querySelector('#p126-q1-1-body');

    function moveSlice(delta) {
      const next = Math.max(0, Math.min(5, state.moved + delta));
      if (next === state.moved) return;
      state.moved = next;
      App.playSfx(next === 5 ? 'combine' : 'tap');
      if (next === 5) {
        App.showToast('5 個六分之一合起來是六分之五個披薩！', 'ok');
      }
      update();
    }

    function update() {
      const m = state.moved;
      const isDone = m === 5;
      const srcPlates = [0, 1, 2, 3, 4].map((idx) => {
        const hasSlice = idx >= m;
        return `
          <div style="display:flex;flex-direction:column;align-items:center;gap:2px;">
            ${sixthPizzaSVG({ filled: hasSlice ? 1 : 0, size: 78, mode: 'src', srcIdx: idx })}
            <span style="font-size:13px;font-weight:900;color:${hasSlice ? '#b45309' : '#94a3b8'};">
              ${hasSlice ? App.fracHTML(1, 6) : '已移出'}
            </span>
          </div>
        `;
      }).join('');

      bodyEl.innerHTML = `
        <div class="tb-box">
          <!-- 上方互動圖 -->
          <div class="p126-v-visual">
            <div class="p126-stage-row">
              <div class="p126-src-group" id="p126-pizza-src">
                ${srcPlates}
              </div>

              <span style="font-size:26px;font-weight:900;color:#1d4ed8;">→</span>

              <div class="p126-dest-box ${isDone ? 'full-done' : ''}" id="p126-pizza-dest">
                ${sixthPizzaSVG({ filled: m, size: 132, mode: 'dest' })}
                <span class="${isDone ? 'c-rem' : 'c-den'}" style="font-size:15.5px;">
                  ${App.fracHTML(m, 6)} 個
                </span>
              </div>
            </div>
          </div>

          <!-- 正下方並排：連加 .eq-steps ＋ 乘式 .eq-steps -->
          <div class="tb-grid-2">
            <div class="tb-box" style="background:#ffffff;border-color:#bfdbfe;">
              <div class="p126-box-head">連加算式</div>
              <div class="p126-eq-area">
                <div class="eq-steps">
                  <span></span>
                  <span class="eq-r eq-line">${[1, 2, 3, 4, 5].map(() => App.fracHTML(1, 6)).join('<span class="eq-op">＋</span>')}</span>
                  <span class="eq-m eq-op">＝</span>
                  <span class="eq-r eq-line">${App.fracHTML(isDone ? 5 : (m || '？'), 6)}</span>
                </div>
              </div>
            </div>

            <div class="tb-box" style="background:#ffffff;border-color:#bfdbfe;">
              <div class="p126-box-head">乘法算式</div>
              <div class="p126-eq-area">
                <div class="eq-steps">
                  <span></span>
                  <span class="eq-r eq-line">${App.fracHTML(1, 6)} <span class="eq-op">×</span> 5</span>
                  <span class="eq-m eq-op">＝</span>
                  <span class="eq-r eq-line">${App.fracHTML(isDone ? 5 : (m || '？'), 6)}</span>
                </div>
                ${isDone ? `<span class="p126-ans-pill">答：${App.fracHTML(5, 6)} 個</span>` : ''}
              </div>
            </div>
          </div>

          <!-- 三色語意卡 -->
          <div class="mul-cards">
            <div class="mul-card">
              <div><span class="c-den">1 人 ${App.fracHTML(1, 6)} 個</span></div>
              <div>每人分得 1 個 ${App.fracHTML(1, 6)} 個披薩</div>
            </div>
            <div class="mul-card">
              <div><span class="c-whole">5 人 ＝ 5 倍</span></div>
              <div>第一組一共有 5 個人</div>
            </div>
            <div class="mul-card">
              <div><span class="c-rem">共 5 個 ${App.fracHTML(1, 6)} ＝ ${App.fracHTML(5, 6)} 個</span></div>
              <div>5 人就分了 5 個 ${App.fracHTML(1, 6)} 個披薩</div>
            </div>
          </div>
        </div>

        <div class="ctrl-bar">
          <div class="eq-line" style="font-size:16.5px;font-weight:800;color:#475569;">
            <span>已移入 ${m} 塊（共 5 塊）：</span>
            <span>${App.fracHTML(m, 6)} 個</span>
          </div>
          <div class="btn-group">
            <button type="button" class="btn btn-outline" id="p126-q1-1-one" ${isDone ? 'disabled' : ''}>👉 移 1 塊</button>
            <button type="button" class="btn ${isDone ? 'btn-ok' : 'btn-primary'}" id="p126-q1-1-all">
              ${isDone ? '✅ 已全部合併' : '🍕 全部合併'}
            </button>
            <button type="button" class="btn btn-outline" id="p126-q1-1-reset">🔄 重置</button>
          </div>
        </div>
      `;

      const srcGroup = bodyEl.querySelector('#p126-pizza-src');
      const destBox = bodyEl.querySelector('#p126-pizza-dest');

      bodyEl.querySelectorAll('[data-p126-pizza]').forEach((el) => {
        const side = el.dataset.p126Pizza;
        let handledTap = false;

        el.addEventListener('pointerdown', (e) => {
          if (e.button && e.button !== 0) return;
          e.preventDefault();
          try { el.setPointerCapture(e.pointerId); } catch (_) {}
          const startX = e.clientX;
          const startY = e.clientY;
          let dragging = false;
          let ghost = null;

          const onMove = (ev) => {
            const dist = Math.hypot(ev.clientX - startX, ev.clientY - startY);
            if (!dragging && dist > 5) {
              dragging = true;
              ghost = document.createElement('div');
              ghost.className = 'p126-drag-ghost';
              ghost.innerHTML = pizzaSliceGhostHTML();
              document.body.appendChild(ghost);
            }
            if (dragging && ghost) {
              ghost.style.left = `${ev.clientX}px`;
              ghost.style.top = `${ev.clientY}px`;
              destBox.classList.toggle('hover-drop', side === 'src' && isOverElement(destBox, ev.clientX, ev.clientY));
              srcGroup.classList.toggle('hover-drop', side === 'dest' && isOverElement(srcGroup, ev.clientX, ev.clientY));
            }
          };

          const cleanup = () => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            window.removeEventListener('pointercancel', onCancel);
            destBox.classList.remove('hover-drop');
            srcGroup.classList.remove('hover-drop');
            if (ghost) {
              ghost.remove();
              ghost = null;
            }
          };

          const onUp = (ev) => {
            cleanup();
            if (dragging) {
              if (side === 'src' && isOverElement(destBox, ev.clientX, ev.clientY)) {
                moveSlice(1);
              } else if (side === 'dest' && isOverElement(srcGroup, ev.clientX, ev.clientY)) {
                moveSlice(-1);
              }
            } else {
              handledTap = true;
              setTimeout(() => { handledTap = false; }, 60);
              moveSlice(side === 'src' ? 1 : -1);
            }
          };

          const onCancel = () => cleanup();

          window.addEventListener('pointermove', onMove);
          window.addEventListener('pointerup', onUp);
          window.addEventListener('pointercancel', onCancel);
        });

        el.addEventListener('click', () => {
          if (handledTap) return;
          moveSlice(side === 'src' ? 1 : -1);
        });
      });

      bodyEl.querySelectorAll('[data-p126-pizza-slot="dest"]').forEach((slot) => {
        slot.addEventListener('click', () => moveSlice(1));
      });

      bodyEl.querySelector('#p126-q1-1-one').addEventListener('click', () => moveSlice(1));
      bodyEl.querySelector('#p126-q1-1-all').addEventListener('click', () => {
        if (state.moved === 5) return;
        state.moved = 5;
        App.playSfx('combine');
        App.showToast('5 個六分之一合起來是六分之五個披薩！', 'ok');
        update();
      });
      bodyEl.querySelector('#p126-q1-1-reset').addEventListener('click', () => {
        state.moved = 0;
        App.playSfx('tap');
        update();
      });
    }

    update();
  }

  /* ==========================================================================
   * 分頁 2：p126_q1_2（P.126 ①(2) 果汁 4 杯 ｜ P.126 做做看 3 題）
   * ========================================================================== */
  function renderP126Q1_2(sectionEl) {
    ensureStyles();

    const P126_TRY = [
      { id: 'j1', label: '①', n: 1, d: 7, mul: 4, ansN: '4', ansD: '7', hint: '1 × 4 ＝ 4，分母 7 不變' },
      { id: 'j2', label: '②', n: 5, d: 12, mul: 2, ansN: '10', ansD: '12', hint: '5 × 2 ＝ 10，分母 12 不變' },
      { id: 'j3', label: '③', n: 2, d: 15, mul: 4, ansN: '8', ansD: '15', hint: '2 × 4 ＝ 8，分母 15 不變' }
    ];

    const state = {
      sub: 'juice', // 'juice' | 'try'
      poured: 0, // 0..4 杯
      tryInputs: {
        j1: { n: '', d: '' },
        j2: { n: '', d: '' },
        j3: { n: '', d: '' }
      },
      tryChecked: { j1: null, j2: null, j3: null },
      activeField: null
    };

    const qAudio = App.audioBtnHTML(
      'p126_q1_2',
      '第一題第二小題。一杯果汁十分之二公升，每人拿一杯，第二組有四人，共分到幾公升？',
      '🔊 聽題目'
    );

    sectionEl.innerHTML = `
      <div class="p126-wrap">
        <div class="p126-subtabs">
          <button type="button" class="pill active" data-p126-sub="juice">①(2) 果汁 4 杯</button>
          <button type="button" class="pill" data-p126-sub="try">P.126 做做看 3 題</button>
        </div>
        <div id="p126-q1-2-body" class="p126-wrap"></div>
      </div>
    `;

    const bodyEl = sectionEl.querySelector('#p126-q1-2-body');
    const subBtns = sectionEl.querySelectorAll('[data-p126-sub]');

    subBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        App.playSfx('tap');
        state.sub = btn.dataset.p126Sub;
        state.activeField = null;
        subBtns.forEach((b) => b.classList.toggle('active', b === btn));
        update();
      });
    });

    function pourCup(delta) {
      const next = Math.max(0, Math.min(4, state.poured + delta));
      if (next === state.poured) return;
      state.poured = next;
      App.playSfx(next === 4 ? 'combine' : 'tap');
      if (next === 4) {
        App.showToast('4 杯十分之二公升合起來是十分之八公升！', 'ok');
      }
      update();
    }

    function update() {
      if (state.sub === 'juice') {
        const p = state.poured;
        const isDone = p === 4;
        const totalTenths = p * 2;

        const srcCups = [0, 1, 2, 3].map((idx) => {
          const hasJuice = idx >= p;
          return `
            <div style="display:flex;flex-direction:column;align-items:center;gap:2px;">
              ${tenthCupSVG(hasJuice ? 2 : 0, { w: 68, h: 108, mode: 'src' })}
              <span style="font-size:13px;font-weight:900;color:${hasJuice ? '#c2410c' : '#94a3b8'};">
                ${hasJuice ? `${App.fracHTML(2, 10)} L` : '已倒入'}
              </span>
            </div>
          `;
        }).join('');

        bodyEl.innerHTML = `
          <div class="q-box">
            <div class="q-head">
              <div class="q-title">
                <span class="page-tag">P.126</span>
                ② 一杯果汁 ${App.fracHTML(2, 10)} 公升，每人拿 1 杯，第二組有 <span class="kw">4 人</span>，共分到幾公升？
              </div>
              ${qAudio}
            </div>
          </div>

          <div class="tb-box">
            <!-- 上方刻度量杯互動圖 -->
            <div class="p126-v-visual">
              <div class="p126-stage-row">
                <div class="p126-src-group" id="p126-juice-src">
                  ${srcCups}
                </div>

                <span style="font-size:26px;font-weight:900;color:#1d4ed8;">→</span>

                <div class="p126-dest-box ${isDone ? 'full-done' : ''}" id="p126-juice-dest">
                  ${tenthCupSVG(totalTenths, { w: 86, h: 132, mode: 'dest' })}
                  <span class="${isDone ? 'c-rem' : 'c-den'}" style="font-size:15.5px;">
                    ${App.fracHTML(totalTenths, 10)} 公升
                  </span>
                </div>
              </div>
            </div>

            <!-- 正下方 .eq-steps（第 1 行無 ＝，防迷思警示並排） -->
            <div class="p126-v-formula">
              <div class="p126-eq-area">
                <div class="eq-steps">
                  <span></span>
                  <span class="eq-r eq-line">${App.fracHTML('<span class="c-rem">2</span>', '<span class="c-den">10</span>', 'frac-lg')} <span class="eq-op">×</span> <span class="c-whole">4</span></span>

                  ${p > 0 ? `
                    <span class="eq-m eq-op">＝</span>
                    <span class="eq-r eq-line">${App.fracHTML('<span class="c-rem">2</span><span class="p126-num-op">×</span><span class="c-whole">4</span>', '<span class="c-den">10</span>', 'frac-lg')}</span>
                  ` : ''}

                  ${isDone ? `
                    <span class="eq-m eq-op">＝</span>
                    <span class="eq-r eq-line">${App.fracHTML('<span class="c-rem">8</span>', '<span class="c-den">10</span>', 'frac-lg')}</span>
                  ` : ''}
                </div>

                <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
                  <div class="p126-warn-pill eq-line">⚠️ 分母不變，不是 ${App.fracHTML(8, 40)}！</div>
                  ${isDone ? `<span class="p126-ans-pill">答：${App.fracHTML(8, 10)} 公升</span>` : ''}
                </div>
              </div>
            </div>
          </div>

          <div class="ctrl-bar">
            <div class="eq-line" style="font-size:16.5px;font-weight:800;color:#475569;">
              <span>已倒入 ${p} 杯：</span>
              <span>${App.fracHTML(totalTenths, 10)} 公升</span>
            </div>
            <div class="btn-group">
              <button type="button" class="btn btn-outline" id="p126-q1-2-one" ${isDone ? 'disabled' : ''}>🫗 倒 1 杯</button>
              <button type="button" class="btn ${isDone ? 'btn-ok' : 'btn-primary'}" id="p126-q1-2-all">
                ${isDone ? '✅ 已全部倒入' : '✨ 全部倒入'}
              </button>
              <button type="button" class="btn btn-outline" id="p126-q1-2-reset">🔄 重置</button>
            </div>
          </div>
        `;

        const srcGroup = bodyEl.querySelector('#p126-juice-src');
        const destBox = bodyEl.querySelector('#p126-juice-dest');

        bodyEl.querySelectorAll('[data-p126-cup]').forEach((el) => {
          const side = el.dataset.p126Cup;
          let handledTap = false;

          el.addEventListener('pointerdown', (e) => {
            if (e.button && e.button !== 0) return;
            e.preventDefault();
            try { el.setPointerCapture(e.pointerId); } catch (_) {}
            const startX = e.clientX;
            const startY = e.clientY;
            let dragging = false;
            let ghost = null;

            const onMove = (ev) => {
              const dist = Math.hypot(ev.clientX - startX, ev.clientY - startY);
              if (!dragging && dist > 5) {
                dragging = true;
                ghost = document.createElement('div');
                ghost.className = 'p126-drag-ghost';
                ghost.innerHTML = juiceCupGhostHTML();
                document.body.appendChild(ghost);
              }
              if (dragging && ghost) {
                ghost.style.left = `${ev.clientX}px`;
                ghost.style.top = `${ev.clientY}px`;
                destBox.classList.toggle('hover-drop', side === 'src' && isOverElement(destBox, ev.clientX, ev.clientY));
                srcGroup.classList.toggle('hover-drop', side === 'dest' && isOverElement(srcGroup, ev.clientX, ev.clientY));
              }
            };

            const cleanup = () => {
              window.removeEventListener('pointermove', onMove);
              window.removeEventListener('pointerup', onUp);
              window.removeEventListener('pointercancel', onCancel);
              destBox.classList.remove('hover-drop');
              srcGroup.classList.remove('hover-drop');
              if (ghost) {
                ghost.remove();
                ghost = null;
              }
            };

            const onUp = (ev) => {
              cleanup();
              if (dragging) {
                if (side === 'src' && isOverElement(destBox, ev.clientX, ev.clientY)) {
                  pourCup(1);
                } else if (side === 'dest' && isOverElement(srcGroup, ev.clientX, ev.clientY)) {
                  pourCup(-1);
                }
              } else {
                handledTap = true;
                setTimeout(() => { handledTap = false; }, 60);
                pourCup(side === 'src' ? 1 : -1);
              }
            };

            const onCancel = () => cleanup();

            window.addEventListener('pointermove', onMove);
            window.addEventListener('pointerup', onUp);
            window.addEventListener('pointercancel', onCancel);
          });

          el.addEventListener('click', () => {
            if (handledTap) return;
            pourCup(side === 'src' ? 1 : -1);
          });
        });

        bodyEl.querySelectorAll('[data-p126-cup-slot="dest"]').forEach((slot) => {
          slot.addEventListener('click', () => pourCup(1));
        });

        bodyEl.querySelector('#p126-q1-2-one').addEventListener('click', () => pourCup(1));
        bodyEl.querySelector('#p126-q1-2-all').addEventListener('click', () => {
          if (state.poured === 4) return;
          state.poured = 4;
          App.playSfx('combine');
          App.showToast('4 杯十分之二公升合起來是十分之八公升！', 'ok');
          update();
        });
        bodyEl.querySelector('#p126-q1-2-reset').addEventListener('click', () => {
          state.poured = 0;
          App.playSfx('tap');
          update();
        });
        return;
      }

      // P.126 做做看 3 題
      const fieldNames = { n: '分子', d: '分母' };
      const activeMeta = state.activeField ? state.activeField.split(':') : null;
      const activeLabel = activeMeta
        ? `${P126_TRY.find((x) => x.id === activeMeta[0]).label} 的${fieldNames[activeMeta[1]]}`
        : '';

      bodyEl.innerHTML = `
        <div class="q-box">
          <div class="q-head">
            <div class="q-title">
              <span class="page-tag">P.126</span>
              <span class="page-tag" style="background:#dcfce7;border-color:#86efac;color:#166534;">做做看</span>
              算算看，分數乘以整數等於多少？
            </div>
            <div class="btn-group">
              <button type="button" class="btn btn-primary" id="p126-try-check">✅ 檢查</button>
              <button type="button" class="btn btn-warn" id="p126-try-ans">👀 看解答</button>
              <button type="button" class="btn btn-outline" id="p126-try-clear">🔄 清除</button>
            </div>
          </div>
        </div>

        <div class="p126-try-grid">
          ${P126_TRY.map((item) => {
            const inp = state.tryInputs[item.id];
            const st = state.tryChecked[item.id];
            const cardCls = st === true ? 'ok' : (st === false ? 'bad' : '');
            const slotHTML = (fKey, placeholder) => {
              const key = `${item.id}:${fKey}`;
              const foc = state.activeField === key ? 'focused' : '';
              return `<button type="button" class="p126-num-slot ${foc}" data-p126-field="${key}">${inp[fKey] || placeholder}</button>`;
            };

            return `
              <div class="p126-try-card ${cardCls}">
                <div class="p126-try-eq eq-line">
                  <span class="page-tag">${item.label}</span>
                  ${App.fracHTML(item.n, item.d)}
                  <span class="eq-op">×</span>
                  <span>${item.mul}</span>
                  <span class="eq-op">＝</span>
                  <span class="p126-slot-frac">
                    ${slotHTML('n', '子')}
                    <span class="p126-slot-bar"></span>
                    ${slotHTML('d', '母')}
                  </span>
                </div>
                ${st !== null ? `
                  <div style="font-size:15px;font-weight:900;color:${st ? '#15803d' : '#be123c'};text-align:center;">
                    ${st ? `✅ 正確（${item.hint}）` : `❌ 正解：${App.fracHTML(item.ansN, item.ansD)}（${item.hint}）`}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        ${state.activeField ? renderKeypadHTML(activeLabel, state.activeField) : ''}
      `;

      bodyEl.querySelectorAll('[data-p126-field]').forEach((btn) => {
        btn.addEventListener('click', () => {
          App.playSfx('tap');
          state.activeField = btn.dataset.p126Field;
          update();
        });
      });

      bodyEl.querySelectorAll('[data-kp-target]').forEach((kbtn) => {
        kbtn.addEventListener('click', () => {
          const [id, fKey] = kbtn.dataset.kpTarget.split(':');
          const val = kbtn.dataset.kpVal;
          App.playSfx('tap');
          if (val === 'close') {
            state.activeField = null;
          } else if (val === 'back') {
            state.tryInputs[id][fKey] = state.tryInputs[id][fKey].slice(0, -1);
            state.tryChecked[id] = null;
          } else if (state.tryInputs[id][fKey].length < 2) {
            state.tryInputs[id][fKey] = (state.tryInputs[id][fKey] === '0' ? '' : state.tryInputs[id][fKey]) + val;
            state.tryChecked[id] = null;
          }
          update();
        });
      });

      bodyEl.querySelector('#p126-try-check').addEventListener('click', () => {
        let allOk = true;
        P126_TRY.forEach((item) => {
          const inp = state.tryInputs[item.id];
          const ok = inp.n.trim() === item.ansN && inp.d.trim() === item.ansD;
          state.tryChecked[item.id] = ok;
          if (!ok) allOk = false;
        });
        state.activeField = null;
        App.playSfx(allOk ? 'fanfare' : 'wrong');
        App.showToast(allOk ? 'P.126 做做看 3 題全部答對！' : '檢查一下分子和分母喔！', allOk ? 'ok' : 'warn');
        update();
      });

      bodyEl.querySelector('#p126-try-ans').addEventListener('click', () => {
        P126_TRY.forEach((item) => {
          state.tryInputs[item.id] = { n: item.ansN, d: item.ansD };
          state.tryChecked[item.id] = true;
        });
        state.activeField = null;
        App.playSfx('ok');
        update();
      });

      bodyEl.querySelector('#p126-try-clear').addEventListener('click', () => {
        P126_TRY.forEach((item) => {
          state.tryInputs[item.id] = { n: '', d: '' };
          state.tryChecked[item.id] = null;
        });
        state.activeField = null;
        App.playSfx('tap');
        update();
      });
    }

    update();
  }

  /* ==========================================================================
   * 分頁 3：p127_q2（P.127 ② 假分數整數倍：紙卡 6 組 ｜ 緞帶 4 捆 ｜ 做做看 3 題）
   * ========================================================================== */
  function renderP127Q2(sectionEl) {
    ensureStyles();

    const P127_TRY = [
      { id: 'f1', label: '①', n: 9, d: 8, mul: 7, impN: '63', mixW: '7', mixN: '7', den: '8' },
      { id: 'f2', label: '②', n: 10, d: 9, mul: 8, impN: '80', mixW: '8', mixN: '8', den: '9' },
      { id: 'f3', label: '③', n: 5, d: 4, mul: 5, impN: '25', mixW: '6', mixN: '1', den: '4' }
    ];

    const state = {
      sub: 'card', // 'card' | 'ribbon' | 'try'
      groupsLit: 1, // 1..6 組紙卡
      showMixed1: false,
      bundlesLit: 1, // 1..4 捆緞帶
      tryInputs: {
        f1: { w: '', n: '', d: '' },
        f2: { w: '', n: '', d: '' },
        f3: { w: '', n: '', d: '' }
      },
      tryChecked: { f1: null, f2: null, f3: null },
      activeField: null
    };

    const audioCard = App.audioBtnHTML(
      'p127_q2_1',
      '第二題第一小題。上課時，老師分給每組五分之七包紙卡做卡片，六組一共需要多少包紙卡？',
      '🔊 聽題目'
    );
    const audioRibbon = App.audioBtnHTML(
      'p127_q2_2',
      '第二題第二小題。一捆緞帶長三分之八公尺，老師做緞帶花用掉了四捆，共用了多少公尺長的緞帶？',
      '🔊 聽題目'
    );

    sectionEl.innerHTML = `
      <div class="p126-wrap">
        <div class="p126-subtabs">
          <button type="button" class="pill active" data-p127-sub="card">① 紙卡 6 組</button>
          <button type="button" class="pill" data-p127-sub="ribbon">② 緞帶 4 捆</button>
          <button type="button" class="pill" data-p127-sub="try">P.127 做做看 3 題</button>
        </div>
        <div id="p127-q2-body" class="p126-wrap"></div>
      </div>
    `;

    const bodyEl = sectionEl.querySelector('#p127-q2-body');
    const subBtns = sectionEl.querySelectorAll('[data-p127-sub]');

    subBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        App.playSfx('tap');
        state.sub = btn.dataset.p127Sub;
        state.activeField = null;
        subBtns.forEach((b) => b.classList.toggle('active', b === btn));
        update();
      });
    });

    function buildFifthStripHTML() {
      const wholeStrip = `<span class="p126-strip">${'<span class="p126-cell"></span>'.repeat(5)}</span>`;
      const remStrip = `<span class="p126-strip">${'<span class="p126-cell rem"></span>'.repeat(2)}${'<span class="p126-cell empty"></span>'.repeat(3)}</span>`;
      return `<div class="p126-strip-row">${wholeStrip}${remStrip}</div>`;
    }

    function buildThirdBundleHTML() {
      const wholeStrip = `<span class="p126-strip">${'<span class="p126-cell"></span>'.repeat(3)}</span>`;
      const remStrip = `<span class="p126-strip">${'<span class="p126-cell rem"></span>'.repeat(2)}<span class="p126-cell empty"></span></span>`;
      return `<div class="p126-strip-row">${wholeStrip}${wholeStrip}${remStrip}</div>`;
    }

    function update() {
      if (state.sub === 'card') {
        const g = state.groupsLit;
        const isDone = g === 6;

        const cardsHTML = [1, 2, 3, 4, 5, 6].map((idx) => {
          const isLit = idx <= g;
          return `
            <button type="button" class="p126-bundle-btn ${isLit ? 'lit' : ''}" data-card-idx="${idx}">
              <span class="p126-bundle-lbl">第 ${idx} 組（${App.fracHTML(7, 5)} 包）</span>
              ${buildFifthStripHTML()}
            </button>
          `;
        }).join('');

        bodyEl.innerHTML = `
          <div class="q-box">
            <div class="q-head">
              <div class="q-title">
                <span class="page-tag">P.127</span>
                <strong>2</strong> 藝術課。① 上課時，老師分給每組 ${App.fracHTML(7, 5)} 包紙卡做卡片，<span class="kw">6 組</span>一共需要多少包紙卡？用乘式把做法記下來。
              </div>
              ${audioCard}
            </div>
          </div>

          <div class="tb-box">
            <!-- 上方 6 組紙卡互動條 -->
            <div class="p126-v-visual">
              <div class="p126-bundles-grid">${cardsHTML}</div>
              <div class="eq-line" style="font-size:17px;font-weight:900;color:#1e3a8a;">
                <span>已亮 ${g} 組：7 × ${g} ＝ <strong>${7 * g}</strong> 個 ${App.fracHTML(1, 5)} 包 ＝ ${App.fracHTML(7 * g, 5)} 包</span>
              </div>
            </div>

            <!-- 正下方 .eq-steps ＋ 粉紅重點框 -->
            <div class="p126-v-formula">
              <div class="p126-eq-area">
                <div class="eq-steps">
                  <span></span>
                  <span class="eq-r eq-line">${App.fracHTML('<span class="c-rem">7</span>', '<span class="c-den">5</span>', 'frac-lg')} <span class="eq-op">×</span> <span class="c-whole">6</span></span>

                  <span class="eq-m eq-op">＝</span>
                  <span class="eq-r eq-line">${App.fracHTML('<span class="c-rem">7</span><span class="p126-num-op">×</span><span class="c-whole">6</span>', '<span class="c-den">5</span>', 'frac-lg')}</span>

                  ${isDone ? `
                    <span class="eq-m eq-op">＝</span>
                    <span class="eq-r eq-line">${App.fracHTML('<span class="c-rem">42</span>', '<span class="c-den">5</span>', 'frac-lg')}</span>
                  ` : ''}

                  ${isDone && state.showMixed1 ? `
                    <span class="eq-m eq-op">＝</span>
                    <span class="eq-r eq-line">${App.mixedHTML(8, 2, 5, 'frac-lg')}</span>
                  ` : ''}
                </div>

                ${isDone ? `
                  <div style="display:flex;flex-direction:column;align-items:center;gap:8px;">
                    <span class="p126-ans-pill">答：${App.fracHTML(42, 5)} 包（${App.mixedHTML(8, 2, 5)} 包）</span>
                    <button type="button" class="btn ${state.showMixed1 ? 'btn-ok' : 'btn-outline'}" id="p127-q2-mixed-btn">
                      ${state.showMixed1 ? '✅ 已顯示帶分數' : '🔄 換成帶分數看看'}
                    </button>
                  </div>
                ` : ''}
              </div>
            </div>

            <div class="tb-key-box">
              在做<strong>分數 × 整數</strong>的計算時，只要將 <span class="c-rem">分子</span> × <span class="c-whole">整數</span>，<span class="c-den">分母不變</span>，就可以算出答案。
            </div>
          </div>

          <div class="ctrl-bar">
            <div style="font-size:16px;font-weight:800;color:#475569;">
              每組 ${App.fracHTML(7, 5)} 包是 7 個 ${App.fracHTML(1, 5)}，6 倍就是 7 × 6 個 ${App.fracHTML(1, 5)}
            </div>
            <div class="btn-group">
              <button type="button" class="btn btn-outline" id="p127-q2-c-add" ${isDone ? 'disabled' : ''}>👉 加 1 組</button>
              <button type="button" class="btn ${isDone ? 'btn-ok' : 'btn-primary'}" id="p127-q2-c-all">
                ${isDone ? '✅ 已全部展開' : '✨ 全部展開'}
              </button>
              <button type="button" class="btn btn-outline" id="p127-q2-c-reset">🔄 重置</button>
            </div>
          </div>
        `;

        bodyEl.querySelectorAll('[data-card-idx]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.cardIdx);
            state.groupsLit = idx;
            App.playSfx(idx === 6 ? 'combine' : 'tap');
            update();
          });
        });

        const mixBtn = bodyEl.querySelector('#p127-q2-mixed-btn');
        if (mixBtn) {
          mixBtn.addEventListener('click', () => {
            state.showMixed1 = !state.showMixed1;
            App.playSfx('tap');
            update();
          });
        }

        bodyEl.querySelector('#p127-q2-c-add').addEventListener('click', () => {
          if (state.groupsLit >= 6) return;
          state.groupsLit += 1;
          App.playSfx(state.groupsLit === 6 ? 'combine' : 'tap');
          update();
        });
        bodyEl.querySelector('#p127-q2-c-all').addEventListener('click', () => {
          state.groupsLit = 6;
          App.playSfx('combine');
          update();
        });
        bodyEl.querySelector('#p127-q2-c-reset').addEventListener('click', () => {
          state.groupsLit = 1;
          state.showMixed1 = false;
          App.playSfx('tap');
          update();
        });
        return;
      }

      if (state.sub === 'ribbon') {
        const b = state.bundlesLit;
        const isDone = b === 4;

        const bundlesHTML = [1, 2, 3, 4].map((idx) => {
          const isLit = idx <= b;
          return `
            <button type="button" class="p126-bundle-btn ${isLit ? 'lit' : ''}" data-ribbon-idx="${idx}">
              <span class="p126-bundle-lbl">第 ${idx} 捆（${App.fracHTML(8, 3)} 公尺）</span>
              ${buildThirdBundleHTML()}
            </button>
          `;
        }).join('');

        bodyEl.innerHTML = `
          <div class="q-box">
            <div class="q-head">
              <div class="q-title">
                <span class="page-tag">P.127</span>
                ② 一捆緞帶長 ${App.fracHTML(8, 3)} 公尺，老師做緞帶花用掉了 <span class="kw">4 捆</span>，共用了多少公尺長的緞帶？
              </div>
              ${audioRibbon}
            </div>
          </div>

          <div class="tb-box">
            <!-- 上方 4 捆緞帶互動條 -->
            <div class="p126-v-visual">
              <div class="p126-bundles-grid cols-4">${bundlesHTML}</div>
              <div class="eq-line" style="font-size:17px;font-weight:900;color:#1e3a8a;">
                <span>已亮 ${b} 捆：8 × ${b} ＝ <strong>${8 * b}</strong> 個 ${App.fracHTML(1, 3)} 公尺 ＝ ${App.fracHTML(8 * b, 3)} 公尺</span>
              </div>
            </div>

            <!-- 正下方 .eq-steps -->
            <div class="p126-v-formula">
              <div class="p126-eq-area">
                <div class="eq-steps">
                  <span></span>
                  <span class="eq-r eq-line">${App.fracHTML('<span class="c-rem">8</span>', '<span class="c-den">3</span>', 'frac-lg')} <span class="eq-op">×</span> <span class="c-whole">4</span></span>

                  <span class="eq-m eq-op">＝</span>
                  <span class="eq-r eq-line">${App.fracHTML('<span class="c-rem">8</span><span class="p126-num-op">×</span><span class="c-whole">4</span>', '<span class="c-den">3</span>', 'frac-lg')}</span>

                  ${isDone ? `
                    <span class="eq-m eq-op">＝</span>
                    <span class="eq-r eq-line">${App.fracHTML('<span class="c-rem">32</span>', '<span class="c-den">3</span>', 'frac-lg')}</span>

                    <span class="eq-m eq-op">＝</span>
                    <span class="eq-r eq-line">${App.mixedHTML(10, 2, 3, 'frac-lg')}</span>
                  ` : ''}
                </div>

                ${isDone ? `<span class="p126-ans-pill">答：${App.mixedHTML(10, 2, 3)} 公尺</span>` : ''}
              </div>
            </div>
          </div>

          <div class="ctrl-bar">
            <div style="font-size:16px;font-weight:800;color:#475569;">
              ${App.fracHTML(8, 3)} 是 8 個 ${App.fracHTML(1, 3)}，4 捆就是 8 × 4 ＝ 32 個 ${App.fracHTML(1, 3)}
            </div>
            <div class="btn-group">
              <button type="button" class="btn btn-outline" id="p127-q2-r-add" ${isDone ? 'disabled' : ''}>👉 加 1 捆</button>
              <button type="button" class="btn ${isDone ? 'btn-ok' : 'btn-primary'}" id="p127-q2-r-all">
                ${isDone ? '✅ 已全部展開' : '✨ 全部展開'}
              </button>
              <button type="button" class="btn btn-outline" id="p127-q2-r-reset">🔄 重置</button>
            </div>
          </div>
        `;

        bodyEl.querySelectorAll('[data-ribbon-idx]').forEach((btn) => {
          btn.addEventListener('click', () => {
            const idx = Number(btn.dataset.ribbonIdx);
            state.bundlesLit = idx;
            App.playSfx(idx === 4 ? 'combine' : 'tap');
            update();
          });
        });

        bodyEl.querySelector('#p127-q2-r-add').addEventListener('click', () => {
          if (state.bundlesLit >= 4) return;
          state.bundlesLit += 1;
          App.playSfx(state.bundlesLit === 4 ? 'combine' : 'tap');
          update();
        });
        bodyEl.querySelector('#p127-q2-r-all').addEventListener('click', () => {
          state.bundlesLit = 4;
          App.playSfx('combine');
          update();
        });
        bodyEl.querySelector('#p127-q2-r-reset').addEventListener('click', () => {
          state.bundlesLit = 1;
          App.playSfx('tap');
          update();
        });
        return;
      }

      // P.127 做做看 3 題（同時接受假分數與帶分數）
      const fieldNames = { w: '整數（寫假分數可留空）', n: '分子', d: '分母' };
      const activeMeta = state.activeField ? state.activeField.split(':') : null;
      const activeLabel = activeMeta
        ? `${P127_TRY.find((x) => x.id === activeMeta[0]).label} 的${fieldNames[activeMeta[1]]}`
        : '';

      bodyEl.innerHTML = `
        <div class="q-box">
          <div class="q-head">
            <div class="q-title">
              <span class="page-tag">P.127</span>
              <span class="page-tag" style="background:#dcfce7;border-color:#86efac;color:#166534;">做做看</span>
              算算看（假分數或帶分數皆可）。
            </div>
            <div class="btn-group">
              <button type="button" class="btn btn-primary" id="p127-try-check">✅ 檢查</button>
              <button type="button" class="btn btn-warn" id="p127-try-ans">👀 看解答</button>
              <button type="button" class="btn btn-outline" id="p127-try-clear">🔄 清除</button>
            </div>
          </div>
        </div>

        <div class="p126-try-grid">
          ${P127_TRY.map((item) => {
            const inp = state.tryInputs[item.id];
            const st = state.tryChecked[item.id];
            const cardCls = st === true ? 'ok' : (st === false ? 'bad' : '');
            const slotHTML = (fKey, placeholder) => {
              const key = `${item.id}:${fKey}`;
              const foc = state.activeField === key ? 'focused' : '';
              return `<button type="button" class="p126-num-slot ${foc}" data-p127-field="${key}">${inp[fKey] || placeholder}</button>`;
            };

            return `
              <div class="p126-try-card ${cardCls}">
                <div class="p126-try-eq eq-line">
                  <span class="page-tag">${item.label}</span>
                  ${App.fracHTML(item.n, item.d)}
                  <span class="eq-op">×</span>
                  <span>${item.mul}</span>
                  <span class="eq-op">＝</span>
                  <span class="mixed" style="gap:4px;">
                    ${slotHTML('w', '整')}
                    <span class="p126-slot-frac">
                      ${slotHTML('n', '子')}
                      <span class="p126-slot-bar"></span>
                      ${slotHTML('d', '母')}
                    </span>
                  </span>
                </div>
                ${st !== null ? `
                  <div class="eq-line" style="font-size:15px;font-weight:900;color:${st ? '#15803d' : '#be123c'};">
                    <span>${st ? '✅ 正確' : '❌ 正解'}：</span>
                    <span>${App.fracHTML(item.impN, item.den)} ＝ ${App.mixedHTML(item.mixW, item.mixN, item.den)}</span>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        ${state.activeField ? renderKeypadHTML(activeLabel, state.activeField) : ''}
      `;

      bodyEl.querySelectorAll('[data-p127-field]').forEach((btn) => {
        btn.addEventListener('click', () => {
          App.playSfx('tap');
          state.activeField = btn.dataset.p127Field;
          update();
        });
      });

      bodyEl.querySelectorAll('[data-kp-target]').forEach((kbtn) => {
        kbtn.addEventListener('click', () => {
          const [id, fKey] = kbtn.dataset.kpTarget.split(':');
          const val = kbtn.dataset.kpVal;
          App.playSfx('tap');
          if (val === 'close') {
            state.activeField = null;
          } else if (val === 'back') {
            state.tryInputs[id][fKey] = state.tryInputs[id][fKey].slice(0, -1);
            state.tryChecked[id] = null;
          } else if (state.tryInputs[id][fKey].length < 2) {
            state.tryInputs[id][fKey] = (state.tryInputs[id][fKey] === '0' ? '' : state.tryInputs[id][fKey]) + val;
            state.tryChecked[id] = null;
          }
          update();
        });
      });

      bodyEl.querySelector('#p127-try-check').addEventListener('click', () => {
        let allOk = true;
        P127_TRY.forEach((item) => {
          const inp = state.tryInputs[item.id];
          const w = inp.w.trim();
          const n = inp.n.trim();
          const d = inp.d.trim();
          const isImp = (w === '' || w === '0') && n === item.impN && d === item.den;
          const isMix = w === item.mixW && n === item.mixN && d === item.den;
          const ok = isImp || isMix;
          state.tryChecked[item.id] = ok;
          if (!ok) allOk = false;
        });
        state.activeField = null;
        App.playSfx(allOk ? 'fanfare' : 'wrong');
        App.showToast(allOk ? 'P.127 做做看 3 題全部答對！' : '有些題目再檢查看看喔！', allOk ? 'ok' : 'warn');
        update();
      });

      bodyEl.querySelector('#p127-try-ans').addEventListener('click', () => {
        P127_TRY.forEach((item) => {
          state.tryInputs[item.id] = { w: item.mixW, n: item.mixN, d: item.den };
          state.tryChecked[item.id] = true;
        });
        state.activeField = null;
        App.playSfx('ok');
        update();
      });

      bodyEl.querySelector('#p127-try-clear').addEventListener('click', () => {
        P127_TRY.forEach((item) => {
          state.tryInputs[item.id] = { w: '', n: '', d: '' };
          state.tryChecked[item.id] = null;
        });
        state.activeField = null;
        App.playSfx('tap');
        update();
      });
    }

    update();
  }

  /* ==========================================================================
   * 註冊 P.126–127 共 3 個分頁模組
   * ========================================================================== */
  App.registerPanel('p126_q1_1', renderP126Q1_1);
  App.registerPanel('p126_q1_2', renderP126Q1_2);
  App.registerPanel('p127_q2', renderP127Q2);
})();
