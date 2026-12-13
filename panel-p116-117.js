(() => {
  'use strict';

  const App = window.FractionApp;
  if (!App) {
    console.error('[panel-p116-117] window.FractionApp 尚未載入');
    return;
  }

  /* ── 注入本模組精簡局部樣式（僅一次） ── */
  function ensureStyles() {
    if (document.getElementById('p116-styles')) return;
    const style = document.createElement('style');
    style.id = 'p116-styles';
    style.textContent = `
      .p116-wrap {
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: 100%;
        max-width: 100%;
      }

      .p116-wrap * {
        box-sizing: border-box;
      }

      .p116-subq {
        display: inline;
        margin-left: 4px;
      }

      .p116-recipe-mini {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
        background: #fffbeb;
        border: 1.5px solid #fcd34d;
        border-radius: 12px;
        padding: 6px 12px;
        font-size: 15px;
        font-weight: 800;
        color: #78350f;
      }

      .p116-milk-tag {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        background: #dbeafe;
        border: 2px solid #1d4ed8;
        color: #1e3a8a;
        padding: 2px 10px;
        border-radius: 10px;
        font-size: 16px;
        font-weight: 900;
      }

      .p116-visual-stage {
        flex: 1;
        background: #ffffff;
        border: 1.5px solid #dcedc8;
        border-radius: 12px;
        padding: 12px 10px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 10px;
        min-height: 184px;
      }

      .p116-cups-row {
        display: flex;
        align-items: flex-end;
        justify-content: center;
        flex-wrap: wrap;
        gap: 8px;
        width: 100%;
      }

      .p116-cup-btn {
        min-width: 64px;
        min-height: 128px;
        padding: 6px 5px;
        border-radius: 14px;
        border: 2px dashed #cbd5e1;
        background: #f8fafc;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        cursor: pointer;
        user-select: none;
        -webkit-user-select: none;
        touch-action: manipulation;
        transition: transform 0.12s ease, border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
      }

      .p116-cup-btn:active {
        transform: scale(0.96);
      }

      .p116-cup-btn.filled {
        border-style: solid;
        border-color: #38bdf8;
        background: #f0f9ff;
      }

      .p116-cup-btn.lit {
        border-color: #1d4ed8;
        background: #dbeafe;
        box-shadow: 0 0 0 3px rgba(29, 78, 216, 0.18);
      }

      .p116-cup-btn.dimmed {
        opacity: 0.45;
        border-style: dashed;
        border-color: #cbd5e1;
        background: #f8fafc;
      }

      .p116-cup-cap {
        font-size: 13px;
        font-weight: 900;
        color: #475569;
      }

      .p116-tb-text {
        font-size: clamp(17.5px, 1.8vw, 20px);
        font-weight: 800;
        line-height: 1.75;
        color: #1e293b;
        padding: 2px 4px;
      }

      .p116-ask-text {
        font-size: clamp(18px, 1.9vw, 21px);
        font-weight: 900;
        color: #0f172a;
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
        line-height: 1.65;
      }

      .p116-red-ans {
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 4px;
        color: #be123c;
        background: #ffe4e6;
        border: 2px solid #fb7185;
        border-radius: 10px;
        padding: 4px 12px;
        font-size: 20px;
        font-weight: 900;
        line-height: 1.2;
        animation: p116Pop 0.2s ease;
      }

      .p116-pour-anim .p116-liquid-rect {
        transform-box: fill-box;
        transform-origin: bottom;
        animation: p116PourUp 0.42s cubic-bezier(0.22, 1, 0.36, 1);
      }

      @keyframes p116PourUp {
        from { transform: scaleY(0.1); opacity: 0.45; }
        to { transform: scaleY(1); opacity: 1; }
      }

      @keyframes p116Pop {
        from { opacity: 0; transform: scale(0.95); }
        to { opacity: 1; transform: scale(1); }
      }

      /* 蛋糕塊格與整圓盤 */
      .p116-slices-grid {
        display: grid;
        grid-template-columns: repeat(5, minmax(0, 1fr));
        gap: 6px;
        width: 100%;
        max-width: 390px;
      }

      .p116-slices-grid.cols-6 {
        grid-template-columns: repeat(6, minmax(0, 1fr));
        max-width: 440px;
      }

      .p116-slice-btn {
        min-height: 56px;
        min-width: 48px;
        padding: 4px 2px;
        border-radius: 12px;
        border: 2px dashed #cbd5e1;
        background: #f8fafc;
        opacity: 0.45;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 1px;
        cursor: pointer;
        user-select: none;
        -webkit-user-select: none;
        touch-action: manipulation;
        transition: transform 0.12s ease, opacity 0.14s ease, border-color 0.14s ease, background 0.14s ease;
      }

      .p116-slice-btn:active {
        transform: scale(0.95);
      }

      .p116-slice-btn.lit {
        opacity: 1;
        border-style: solid;
        border-color: #d97706;
        background: #fef3c7;
        box-shadow: 0 2px 6px rgba(217, 119, 6, 0.2);
      }

      .p116-slice-lbl {
        font-size: 12px;
        font-weight: 900;
        color: #92400e;
        line-height: 1;
      }

      .p116-cakes-row {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 14px;
      }

      /* 雞蛋盒 */
      .p116-eggs-stage {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 18px;
        padding: 10px 4px;
      }

      .p116-carton {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        padding: 10px;
        border-radius: 18px;
        border: 3px solid transparent;
        transition: border-color 0.16s ease, background 0.16s ease;
        max-width: 100%;
      }

      .p116-carton.framed {
        border: 3.5px dashed #dc2626;
        background: #fef2f2;
      }

      .p116-unit-tag {
        background: #dc2626;
        color: #ffffff;
        font-size: 15px;
        font-weight: 900;
        padding: 3px 12px;
        border-radius: 999px;
      }

      .p116-egg-ans-row {
        display: flex;
        align-items: center;
        justify-content: center;
        padding-top: 6px;
      }

      @media (max-width: 780px) {
        .p116-slices-grid,
        .p116-slices-grid.cols-6 {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }
      }
    `;
    document.head.appendChild(style);
  }

  /* ── SVG 直式分數（不使用斜線） ── */
  function svgFrac(x, y, num, den, fill = '#0369a1', fontSize = 11) {
    const barW = Math.max(13, String(den).length * 8 + 4);
    return `
      <g transform="translate(${x}, ${y})" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-weight="900" fill="${fill}">
        <text x="0" y="-3" font-size="${fontSize}">${num}</text>
        <line x1="${-barW / 2}" y1="0" x2="${barW / 2}" y2="0" stroke="${fill}" stroke-width="1.8" stroke-linecap="round"/>
        <text x="0" y="${fontSize}" font-size="${fontSize}">${den}</text>
      </g>
    `;
  }

  /* ── 4 等分牛奶量杯 SVG ── */
  let svgCounter = 0;
  function cupSVG(filledQuarters, opts = {}) {
    const q = Math.max(0, Math.min(4, filledQuarters));
    const width = opts.width || 80;
    const height = opts.height || 104;
    const showScale = opts.showScale !== false;
    const cupX = showScale ? 32 : 10;
    const cupW = 50;
    const cupY = 12;
    const cupH = 98;
    const segH = cupH / 4;
    const fillH = q * segH;
    const fillY = cupY + cupH - fillH;
    const uid = `cup-${++svgCounter}`;

    const scaleMarks = showScale ? `
      ${svgFrac(15, cupY + segH * 3, 1, 4, '#0284c7', 11)}
      ${svgFrac(15, cupY + segH * 2, 2, 4, '#0284c7', 11)}
      ${svgFrac(15, cupY + segH * 1, 3, 4, '#0284c7', 11)}
      <text x="15" y="${cupY + 5}" text-anchor="middle" font-size="13" font-weight="900" fill="#15803d">1</text>
    ` : '';

    let gridLines = '';
    for (let i = 1; i <= 3; i++) {
      const ly = cupY + segH * i;
      gridLines += `<line x1="${cupX + 2}" y1="${ly}" x2="${cupX + cupW - 2}" y2="${ly}" stroke="${i <= 4 - q ? '#94a3b8' : '#0284c7'}" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    }

    const layerDividers = [];
    for (let k = 1; k < q; k++) {
      const ly = cupY + cupH - segH * k;
      layerDividers.push(`<line x1="${cupX + 3}" y1="${ly}" x2="${cupX + cupW - 3}" y2="${ly}" stroke="#0369a1" stroke-width="1.8" opacity="0.5"/>`);
    }

    return `
      <svg viewBox="0 0 ${showScale ? 94 : 70} 120" width="${width}" height="${height}" aria-hidden="true">
        <defs>
          <clipPath id="${uid}">
            <rect x="${cupX}" y="${cupY}" width="${cupW}" height="${cupH}" rx="9"/>
          </clipPath>
          <linearGradient id="${uid}-milk" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#bae6fd"/>
            <stop offset="100%" stop-color="#38bdf8"/>
          </linearGradient>
        </defs>
        ${scaleMarks}
        <rect x="${cupX}" y="${cupY}" width="${cupW}" height="${cupH}" rx="9" fill="#ffffff" stroke="#64748b" stroke-width="2.2"/>
        <g clip-path="url(#${uid})">
          <rect class="p116-liquid-rect" x="${cupX}" y="${fillY}" width="${cupW}" height="${fillH}" fill="url(#${uid}-milk)"/>
          ${q > 0 ? `<ellipse cx="${cupX + cupW / 2}" cy="${fillY}" rx="${cupW / 2 - 2}" ry="3" fill="#e0f2fe" opacity="0.9"/>` : ''}
          ${layerDividers.join('')}
        </g>
        ${gridLines}
        <path d="M${cupX - 3} ${cupY} L${cupX} ${cupY + 5} L${cupX} ${cupY + cupH - 9} Q${cupX} ${cupY + cupH} ${cupX + 9} ${cupY + cupH} L${cupX + cupW - 9} ${cupY + cupH} Q${cupX + cupW} ${cupY + cupH} ${cupX + cupW} ${cupY + cupH - 9} L${cupX + cupW} ${cupY}" fill="none" stroke="#334155" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        ${q === 4 ? `<circle cx="${cupX + cupW - 5}" cy="${cupY + 5}" r="10" fill="#16a34a" stroke="#fff" stroke-width="2"/><text x="${cupX + cupW - 5}" y="${cupY + 9}" text-anchor="middle" font-size="11" font-weight="900" fill="#fff">1</text>` : ''}
      </svg>
    `;
  }

  /* ── 單塊 1/8 黃色蛋糕塊 SVG ── */
  function wedgeSliceSVG(lit, size = 38) {
    const cx = 10;
    const cy = 44;
    const r = 34;
    const a0 = (-68 * Math.PI) / 180;
    const a1 = (-23 * Math.PI) / 180;
    const x0 = (cx + r * Math.cos(a0)).toFixed(1);
    const y0 = (cy + r * Math.sin(a0)).toFixed(1);
    const x1 = (cx + r * Math.cos(a1)).toFixed(1);
    const y1 = (cy + r * Math.sin(a1)).toFixed(1);
    const bodyFill = lit ? '#fde047' : '#e2e8f0';
    const strokeClr = lit ? '#b45309' : '#94a3b8';
    const rimClr = lit ? '#f59e0b' : '#cbd5e1';
    return `
      <svg viewBox="0 0 54 52" width="${size}" height="${size}" aria-hidden="true">
        <path d="M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1} Z" fill="${bodyFill}" stroke="${strokeClr}" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}" fill="none" stroke="${rimClr}" stroke-width="4.5" stroke-linecap="round"/>
        ${lit ? `<circle cx="${(cx + r * 0.62 * Math.cos((a0 + a1) / 2)).toFixed(1)}" cy="${(cy + r * 0.62 * Math.sin((a0 + a1) / 2)).toFixed(1)}" r="3.2" fill="#ef4444"/>` : ''}
      </svg>
    `;
  }

  /* ── 8 等分圓形蛋糕 SVG ── */
  function cakeCircleSVG(filledSlices, size = 128) {
    const count = Math.max(0, Math.min(8, filledSlices));
    const cx = 90;
    const cy = 90;
    const r = 70;
    let paths = '';

    for (let i = 0; i < 8; i++) {
      const a0 = ((-90 + i * 45) * Math.PI) / 180;
      const a1 = ((-90 + (i + 1) * 45) * Math.PI) / 180;
      const mid = (a0 + a1) / 2;
      const x0 = (cx + r * Math.cos(a0)).toFixed(2);
      const y0 = (cy + r * Math.sin(a0)).toFixed(2);
      const x1 = (cx + r * Math.cos(a1)).toFixed(2);
      const y1 = (cy + r * Math.sin(a1)).toFixed(2);
      const isLit = i < count;
      const sx = (cx + r * 0.64 * Math.cos(mid)).toFixed(2);
      const sy = (cy + r * 0.64 * Math.sin(mid)).toFixed(2);

      paths += `
        <path d="M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1} Z"
          fill="${isLit ? '#fde047' : '#f8fafc'}"
          stroke="${isLit ? '#b45309' : '#cbd5e1'}"
          stroke-width="${isLit ? '2.2' : '1.6'}"
          stroke-dasharray="${isLit ? 'none' : '4 3'}"
        />
      `;
      if (isLit) {
        paths += `
          <path d="M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}" fill="none" stroke="#f59e0b" stroke-width="5.2" stroke-linecap="round"/>
          <circle cx="${sx}" cy="${sy}" r="4.2" fill="#ef4444" stroke="#ffffff" stroke-width="1.2"/>
        `;
      }
    }

    return `
      <svg viewBox="0 0 180 180" width="${size}" height="${size}" aria-hidden="true">
        <circle cx="${cx}" cy="${cy}" r="${r + 10}" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2.2"/>
        <circle cx="${cx}" cy="${cy}" r="${r + 3}" fill="#ffffff"/>
        ${paths}
        <circle cx="${cx}" cy="${cy}" r="5" fill="#fffbeb" stroke="#b45309" stroke-width="2"/>
      </svg>
    `;
  }

  /* ── 10 格雞蛋盒 SVG（2×5） ── */
  function eggCartonSVG(cartonIndex, totalEggs) {
    const startIdx = cartonIndex * 10;
    const uid = `egg-${cartonIndex}-${++svgCounter}`;
    let slots = '';

    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 5; col++) {
        const idx = startIdx + row * 5 + col + 1;
        const cx = 42 + col * 52;
        const cy = 40 + row * 56;
        const hasEgg = idx <= totalEggs;

        slots += `
          <g class="p116-egg-slot" data-egg-idx="${idx}" style="cursor: pointer;">
            <ellipse cx="${cx}" cy="${cy}" rx="20" ry="24"
              fill="${hasEgg ? '#e7d6be' : '#f1e7d6'}"
              stroke="#c4ab89"
              stroke-width="2"
              stroke-dasharray="${hasEgg ? 'none' : '4 3'}"
            />
            ${hasEgg ? `
              <ellipse cx="${cx}" cy="${cy - 1}" rx="16.5" ry="20.5" fill="url(#${uid}-egg)" stroke="#b45309" stroke-width="1.6"/>
              <ellipse cx="${cx - 5}" cy="${cy - 8}" rx="4" ry="6" fill="#ffffff" opacity="0.55" transform="rotate(-18 ${cx - 5} ${cy - 8})"/>
            ` : `
              <text x="${cx}" y="${cy + 4}" text-anchor="middle" font-size="12" font-weight="800" fill="#94a3b8">＋</text>
            `}
          </g>
        `;
      }
    }

    return `
      <svg viewBox="0 0 292 136" width="292" height="136" style="max-width:100%;height:auto;" aria-label="第 ${cartonIndex + 1} 盒雞蛋盒">
        <defs>
          <radialGradient id="${uid}-egg" cx="38%" cy="32%" r="65%">
            <stop offset="0%" stop-color="#fffbeb"/>
            <stop offset="60%" stop-color="#fde68a"/>
            <stop offset="100%" stop-color="#f59e0b"/>
          </radialGradient>
        </defs>
        <rect x="6" y="6" width="280" height="124" rx="18" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
        <rect x="12" y="12" width="268" height="112" rx="14" fill="#faeccf" stroke="#e5c799" stroke-width="1.5"/>
        ${slots}
      </svg>
    `;
  }

  /* ==========================================================================
   * 分頁 1：p116_q1_1（課本 P.116 ①(1) 3 個蛋糕）
   * ========================================================================== */
  function renderP116Q1_1(sectionEl) {
    ensureStyles();

    const state = {
      filled: [true, true, true],
      merged: false,
      justMerged: false,
      ansShown: false
    };

    const qAudio = App.audioBtnHTML(
      'p116_q1_1',
      '第一題第一小題。做一個海綿蛋糕要四分之一杯牛奶。如果做三個蛋糕，要準備幾杯牛奶？三個四分之一杯和四分之三杯一樣多嗎？',
      '🔊 聽題目'
    );

    sectionEl.innerHTML = `
      <div class="p116-wrap">
        <div class="q-box">
          <div class="q-head">
            <div class="q-title">
              <span class="page-tag">P.116</span>
              <strong>1</strong> 大家一起來做蛋糕。
              <span class="p116-subq">① 如果做 <span class="kw">3 個蛋糕</span>要準備幾杯牛奶？</span>
            </div>
            ${qAudio}
          </div>
          <div class="p116-recipe-mini">
            <span>🧁 海綿蛋糕材料（1 個）：低筋麵粉 37 公克、植物油 28 公克、糖 40 公克、雞蛋 3 顆、</span>
            <span class="p116-milk-tag">🥛 牛奶 ${App.fracHTML(1, 4)} 杯</span>
          </div>
        </div>
        <div id="p116-q1-1-body" class="p116-wrap"></div>
      </div>
    `;

    const bodyEl = sectionEl.querySelector('#p116-q1-1-body');

    function update() {
      const count = state.filled.filter(Boolean).length;
      const cupsHTML = state.filled.map((isFilled, i) => `
        <button type="button" class="p116-cup-btn ${isFilled ? 'filled' : ''}" data-cup="${i}" aria-pressed="${isFilled}">
          ${cupSVG(isFilled ? 1 : 0, { width: 76, height: 96, showScale: true })}
          <span class="p116-cup-cap">${isFilled ? `${App.fracHTML(1, 4)} 杯` : '點我填色'}</span>
        </button>
      `).join('');

      bodyEl.innerHTML = `
        <div class="tb-grid-2">
          <div class="tb-box">
            <div class="p116-visual-stage">
              <div class="p116-cups-row">${cupsHTML}</div>
            </div>
            <div class="p116-tb-text">
              做 1 個蛋糕要 ${App.fracHTML(1, 4)} 杯牛奶，所以做 3 個蛋糕要 3 個 ${App.fracHTML(1, 4)} 杯牛奶。
            </div>
          </div>

          <div class="tb-box">
            <div class="p116-visual-stage">
              <div class="${state.justMerged ? 'p116-pour-anim' : ''}">
                ${cupSVG(state.merged ? count : 0, { width: 102, height: 126, showScale: true })}
              </div>
              <button type="button" class="btn ${state.merged ? 'btn-ok' : 'btn-primary'}" id="p116-q1-1-merge">
                ${state.merged ? `✅ 已合起來：${App.fracHTML(count, 4)} 杯` : '🫗 合起來'}
              </button>
            </div>
            <div class="p116-tb-text">
              3 個 ${App.fracHTML(1, 4)} 杯合起來是 ${App.fracHTML(3, 4)} 杯。
            </div>
          </div>
        </div>

        <div class="ctrl-bar">
          <div class="p116-ask-text">
            <span>3 個 ${App.fracHTML(1, 4)} 杯 和 ${App.fracHTML(3, 4)} 杯 一樣多嗎？</span>
            ${state.ansShown ? '<span class="p116-red-ans">一樣多</span>' : ''}
          </div>
          <div class="btn-group">
            <button type="button" class="btn ${state.ansShown ? 'btn-ok' : 'btn-warn'}" id="p116-q1-1-same">
              ${state.ansShown ? '✅ 一樣多' : '一樣多嗎？'}
            </button>
            <button type="button" class="btn btn-outline" id="p116-q1-1-reset">🔄 重置</button>
          </div>
        </div>
      `;

      state.justMerged = false;

      bodyEl.querySelectorAll('[data-cup]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.cup);
          App.playSfx('tap');
          state.filled[idx] = !state.filled[idx];
          update();
        });
      });

      bodyEl.querySelector('#p116-q1-1-merge').addEventListener('click', () => {
        if (state.filled.filter(Boolean).length === 0) {
          state.filled = [true, true, true];
        }
        state.merged = true;
        state.justMerged = true;
        App.playSfx('combine');
        update();
      });

      bodyEl.querySelector('#p116-q1-1-same').addEventListener('click', () => {
        state.ansShown = !state.ansShown;
        App.playSfx(state.ansShown ? 'ok' : 'tap');
        update();
      });

      bodyEl.querySelector('#p116-q1-1-reset').addEventListener('click', () => {
        App.playSfx('tap');
        state.filled = [true, true, true];
        state.merged = false;
        state.justMerged = false;
        state.ansShown = false;
        update();
      });
    }

    update();
  }

  /* ==========================================================================
   * 分頁 2：p116_q1_2（課本 P.116 ①(2) 4 個蛋糕）
   * ========================================================================== */
  function renderP116Q1_2(sectionEl) {
    ensureStyles();

    const state = {
      filled: [true, true, true, true],
      merged: false,
      justMerged: false,
      ansShown: false
    };

    const qAudio = App.audioBtnHTML(
      'p116_q1_2',
      '第一題第二小題。如果想做四個蛋糕，要準備幾杯牛奶？想想看，四分之四杯和一杯一樣多嗎？',
      '🔊 聽題目'
    );

    sectionEl.innerHTML = `
      <div class="p116-wrap">
        <div class="q-box">
          <div class="q-head">
            <div class="q-title">
              <span class="page-tag">P.116</span>
              ② 如果想做 <span class="kw">4 個蛋糕</span>，要準備幾杯牛奶？
            </div>
            ${qAudio}
          </div>
        </div>
        <div id="p116-q1-2-body" class="p116-wrap"></div>
      </div>
    `;

    const bodyEl = sectionEl.querySelector('#p116-q1-2-body');

    function update() {
      const count = state.filled.filter(Boolean).length;
      const cupsHTML = state.filled.map((isFilled, i) => `
        <button type="button" class="p116-cup-btn ${isFilled ? 'filled' : ''}" data-cup="${i}" aria-pressed="${isFilled}">
          ${cupSVG(isFilled ? 1 : 0, { width: 70, height: 92, showScale: true })}
          <span class="p116-cup-cap">${isFilled ? `${App.fracHTML(1, 4)} 杯` : '點我填色'}</span>
        </button>
      `).join('');

      bodyEl.innerHTML = `
        <div class="tb-grid-2">
          <div class="tb-box">
            <div class="p116-visual-stage">
              <div class="p116-cups-row">${cupsHTML}</div>
            </div>
            <div class="p116-tb-text">
              1 個蛋糕要 ${App.fracHTML(1, 4)} 杯牛奶，4 個蛋糕要 4 個 ${App.fracHTML(1, 4)} 杯牛奶，合起來是 ${App.fracHTML(4, 4)} 杯牛奶。
            </div>
          </div>

          <div class="tb-box">
            <div class="p116-visual-stage">
              <div class="${state.justMerged ? 'p116-pour-anim' : ''}">
                ${cupSVG(state.merged ? count : 0, { width: 102, height: 126, showScale: true })}
              </div>
              <button type="button" class="btn ${state.merged ? 'btn-ok' : 'btn-primary'}" id="p116-q1-2-merge">
                ${state.merged ? (count === 4 ? '✅ 滿了！就是 1 杯' : `✅ 已合起來：${App.fracHTML(count, 4)} 杯`) : '🫗 合起來'}
              </button>
            </div>
            <div class="p116-tb-text">
              4 個 ${App.fracHTML(1, 4)} 杯合起來是 <strong>1 杯</strong>。
            </div>
          </div>
        </div>

        <div class="ctrl-bar">
          <div class="p116-ask-text">
            <span>想想看，${App.fracHTML(4, 4)} 杯 和 1 杯 一樣多嗎？</span>
            ${state.ansShown ? '<span class="p116-red-ans">一樣多</span>' : ''}
          </div>
          <div class="btn-group">
            <button type="button" class="btn ${state.ansShown ? 'btn-ok' : 'btn-warn'}" id="p116-q1-2-same">
              ${state.ansShown ? '✅ 一樣多' : '一樣多嗎？'}
            </button>
            <button type="button" class="btn btn-outline" id="p116-q1-2-reset">🔄 重置</button>
          </div>
        </div>
      `;

      state.justMerged = false;

      bodyEl.querySelectorAll('[data-cup]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.cup);
          App.playSfx('tap');
          state.filled[idx] = !state.filled[idx];
          update();
        });
      });

      bodyEl.querySelector('#p116-q1-2-merge').addEventListener('click', () => {
        if (state.filled.filter(Boolean).length === 0) {
          state.filled = [true, true, true, true];
        }
        const c = state.filled.filter(Boolean).length;
        state.merged = true;
        state.justMerged = true;
        App.playSfx(c === 4 ? 'fanfare' : 'combine');
        update();
      });

      bodyEl.querySelector('#p116-q1-2-same').addEventListener('click', () => {
        state.ansShown = !state.ansShown;
        App.playSfx(state.ansShown ? 'ok' : 'tap');
        update();
      });

      bodyEl.querySelector('#p116-q1-2-reset').addEventListener('click', () => {
        App.playSfx('tap');
        state.filled = [true, true, true, true];
        state.merged = false;
        state.justMerged = false;
        state.ansShown = false;
        update();
      });
    }

    update();
  }

  /* ==========================================================================
   * 分頁 3：p117_q3（課本 P.117 ①(3) 5 個蛋糕）
   * ========================================================================== */
  function renderP117Q3(sectionEl) {
    ensureStyles();

    const state = {
      litCount: 5,
      merged: false,
      justMerged: false,
      ansShown: false,
      keyOpen: false
    };

    const qAudio = App.audioBtnHTML(
      'p117_q3',
      '第一題第三小題。如果想做五個蛋糕，要準備幾杯牛奶？想想看，四分之五杯和一杯又四分之一杯一樣多嗎？我們把一杯又四分之一杯記作一又四分之一杯。',
      '🔊 聽題目'
    );

    sectionEl.innerHTML = `
      <div class="p116-wrap">
        <div class="q-box">
          <div class="q-head">
            <div class="q-title">
              <span class="page-tag">P.117</span>
              ③ 如果想做 <span class="kw">5 個蛋糕</span>，要準備幾杯牛奶？
            </div>
            ${qAudio}
          </div>
        </div>
        <div id="p117-q3-body" class="p116-wrap"></div>
      </div>
    `;

    const bodyEl = sectionEl.querySelector('#p117-q3-body');

    function update() {
      const cupsHTML = [1, 2, 3, 4, 5].map((num) => {
        const isLit = num <= state.litCount;
        return `
          <button type="button" class="p116-cup-btn ${isLit ? 'filled lit' : 'dimmed'}" data-q3-cup="${num}" style="min-width:58px;min-height:118px;">
            ${cupSVG(isLit ? 1 : 0, { width: 62, height: 84, showScale: true })}
            <span class="p116-cup-cap">${isLit ? `${App.fracHTML(num, 4)}` : `第 ${num} 杯`}</span>
          </button>
        `;
      }).join('');

      bodyEl.innerHTML = `
        <div class="tb-grid-2">
          <div class="tb-box">
            <div class="p116-visual-stage">
              <div class="p116-cups-row">${cupsHTML}</div>
            </div>
            <div class="p116-tb-text">
              1 個蛋糕要 ${App.fracHTML(1, 4)} 杯牛奶，5 個蛋糕要 5 個 ${App.fracHTML(1, 4)} 杯牛奶，合起來是 ${App.fracHTML(5, 4)} 杯牛奶。
            </div>
          </div>

          <div class="tb-box">
            <div class="p116-visual-stage">
              <div class="p116-cups-row ${state.justMerged ? 'p116-pour-anim' : ''}" style="gap:14px;">
                ${cupSVG(state.merged ? 4 : 0, { width: 92, height: 118, showScale: true })}
                ${cupSVG(state.merged ? 1 : 0, { width: 92, height: 118, showScale: true })}
              </div>
              <button type="button" class="btn ${state.merged ? 'btn-ok' : 'btn-primary'}" id="p117-q3-merge">
                ${state.merged ? `✅ 1 整杯 ＋ ${App.fracHTML(1, 4)} 杯` : '🫗 合併成整杯'}
              </button>
            </div>
            <div class="p116-tb-text">
              4 個蛋糕要 1 杯牛奶，5 個蛋糕要 1 杯又 ${App.fracHTML(1, 4)} 杯牛奶。
            </div>
          </div>
        </div>

        <div class="ctrl-bar">
          <div class="p116-ask-text">
            <span>想想看，${App.fracHTML(5, 4)} 杯 和 1 杯又 ${App.fracHTML(1, 4)} 杯 一樣多嗎？</span>
            ${state.ansShown ? '<span class="p116-red-ans">一樣多</span>' : ''}
          </div>
          <div class="btn-group">
            <button type="button" class="btn ${state.ansShown ? 'btn-ok' : 'btn-warn'}" id="p117-q3-same">
              ${state.ansShown ? '✅ 一樣多' : '一樣多嗎？'}
            </button>
            <button type="button" class="btn ${state.keyOpen ? 'active' : 'btn-outline'}" id="p117-q3-key">
              📌 重點記法
            </button>
            <button type="button" class="btn btn-outline" id="p117-q3-reset">🔄 重置</button>
          </div>
        </div>

        ${state.keyOpen ? `
          <div class="tb-key-box">
            ${App.fracHTML(5, 4)} 杯和 1 杯又 ${App.fracHTML(1, 4)} 杯一樣多，都是 5 個 ${App.fracHTML(1, 4)} 杯。<br />
            我們把 1 杯又 ${App.fracHTML(1, 4)} 杯記作 ${App.mixedHTML(1, 1, 4)} 杯，讀作「<strong>一又四分之一</strong>」杯。
          </div>
        ` : ''}
      `;

      state.justMerged = false;

      bodyEl.querySelectorAll('[data-q3-cup]').forEach((btn) => {
        btn.addEventListener('click', () => {
          App.playSfx('tap');
          state.litCount = Number(btn.dataset.q3Cup);
          update();
        });
      });

      bodyEl.querySelector('#p117-q3-merge').addEventListener('click', () => {
        state.merged = true;
        state.justMerged = true;
        App.playSfx('combine');
        update();
      });

      bodyEl.querySelector('#p117-q3-same').addEventListener('click', () => {
        state.ansShown = !state.ansShown;
        App.playSfx(state.ansShown ? 'ok' : 'tap');
        update();
      });

      bodyEl.querySelector('#p117-q3-key').addEventListener('click', () => {
        state.keyOpen = !state.keyOpen;
        App.playSfx('tap');
        update();
      });

      bodyEl.querySelector('#p117-q3-reset').addEventListener('click', () => {
        App.playSfx('tap');
        state.litCount = 5;
        state.merged = false;
        state.justMerged = false;
        state.ansShown = false;
        state.keyOpen = false;
        update();
      });
    }

    update();
  }

  /* ==========================================================================
   * 分頁 4：p117_q4（課本 P.117 ①(4) 分蛋糕）
   * ========================================================================== */
  function renderP117Q4(sectionEl) {
    ensureStyles();

    const state = {
      totalSlices: 10, // 10 塊（第一組）或 12 塊（追問）
      litCount: 10,
      merged: false,
      ansShown: false
    };

    const qAudio = App.audioBtnHTML(
      'p117_q4',
      '第一題第四小題。老師把做好的每一個蛋糕都平分成八塊。第一組拿了十塊，合起來是幾個蛋糕？想想看，八分之十個和一又八分之二個一樣多嗎？',
      '🔊 聽題目'
    );

    sectionEl.innerHTML = `
      <div class="p116-wrap">
        <div class="q-box">
          <div class="q-head">
            <div class="q-title" id="p117-q4-qtitle"></div>
            ${qAudio}
          </div>
        </div>
        <div id="p117-q4-body" class="p116-wrap"></div>
      </div>
    `;

    const titleEl = sectionEl.querySelector('#p117-q4-qtitle');
    const bodyEl = sectionEl.querySelector('#p117-q4-body');

    function update() {
      const k = state.totalSlices;
      const rem = k - 8;
      const groupLabel = k === 10 ? '第一組拿了 <span class="kw">10 塊</span>' : '追問：第二組拿了 <span class="kw">12 塊</span>';

      titleEl.innerHTML = `
        <span class="page-tag">P.117</span>
        ④ 老師把做好的每一個蛋糕都平分成 8 塊。${groupLabel}，合起來是幾個蛋糕？
      `;

      const sliceButtons = [];
      for (let i = 1; i <= k; i++) {
        const isLit = i <= state.litCount;
        sliceButtons.push(`
          <button type="button" class="p116-slice-btn ${isLit ? 'lit' : ''}" data-slice="${i}" aria-pressed="${isLit}">
            ${wedgeSliceSVG(isLit, 36)}
            <span class="p116-slice-lbl">${i}</span>
          </button>
        `);
      }

      bodyEl.innerHTML = `
        <div class="tb-grid-2">
          <div class="tb-box">
            <div class="p116-visual-stage">
              <div class="p116-slices-grid ${k === 12 ? 'cols-6' : ''}">
                ${sliceButtons.join('')}
              </div>
            </div>
            <div class="p116-tb-text">
              1 塊是 ${App.fracHTML(1, 8)} 個蛋糕，${k} 塊是 ${k} 個 ${App.fracHTML(1, 8)} 個蛋糕，所以是 ${App.fracHTML(k, 8)} 個蛋糕。
            </div>
          </div>

          <div class="tb-box">
            <div class="p116-visual-stage">
              <div class="p116-cakes-row">
                ${cakeCircleSVG(state.merged ? 8 : 0, 122)}
                ${cakeCircleSVG(state.merged ? rem : 0, 122)}
              </div>
              <button type="button" class="btn ${state.merged ? 'btn-ok' : 'btn-primary'}" id="p117-q4-merge">
                ${state.merged ? `✅ 1 個完整蛋糕 ＋ ${rem} 塊` : '🎂 8 塊合起來'}
              </button>
            </div>
            <div class="p116-tb-text">
              8 塊合起來是 1 個蛋糕，${k} 塊就是 ${App.mixedHTML(1, rem, 8)} 個蛋糕。
            </div>
          </div>
        </div>

        <div class="ctrl-bar">
          <div class="p116-ask-text">
            <span>想想看，${App.fracHTML(k, 8)} 個 和 ${App.mixedHTML(1, rem, 8)} 個 一樣多嗎？</span>
            ${state.ansShown ? '<span class="p116-red-ans">一樣多</span>' : ''}
          </div>
          <div class="btn-group">
            <button type="button" class="btn ${state.ansShown ? 'btn-ok' : 'btn-warn'}" id="p117-q4-same">
              ${state.ansShown ? '✅ 一樣多' : '一樣多嗎？'}
            </button>
            <button type="button" class="btn btn-outline" id="p117-q4-toggle12">
              ${k === 10 ? '🔄 換追問：12 塊' : '🔄 回到：10 塊'}
            </button>
            <button type="button" class="btn btn-outline" id="p117-q4-reset">🔄 重置</button>
          </div>
        </div>
      `;

      bodyEl.querySelectorAll('[data-slice]').forEach((btn) => {
        btn.addEventListener('click', () => {
          App.playSfx('tap');
          state.litCount = Number(btn.dataset.slice);
          update();
        });
      });

      bodyEl.querySelector('#p117-q4-merge').addEventListener('click', () => {
        state.merged = true;
        App.playSfx('combine');
        update();
      });

      bodyEl.querySelector('#p117-q4-same').addEventListener('click', () => {
        state.ansShown = !state.ansShown;
        App.playSfx(state.ansShown ? 'ok' : 'tap');
        update();
      });

      bodyEl.querySelector('#p117-q4-toggle12').addEventListener('click', () => {
        App.playSfx('tap');
        state.totalSlices = state.totalSlices === 10 ? 12 : 10;
        state.litCount = state.totalSlices;
        state.merged = false;
        state.ansShown = false;
        update();
      });

      bodyEl.querySelector('#p117-q4-reset').addEventListener('click', () => {
        App.playSfx('tap');
        state.litCount = state.totalSlices;
        state.merged = false;
        state.ansShown = false;
        update();
      });
    }

    update();
  }

  /* ==========================================================================
   * 分頁 5：p117_q2（課本 P.117 ② 雞蛋裝盒）
   * ========================================================================== */
  function renderP117Q2(sectionEl) {
    ensureStyles();

    const state = {
      eggs: 13,
      frameOn: false,
      ansOn: false
    };

    const qAudio = App.audioBtnHTML(
      'p117_q2',
      '第二題。一盒雞蛋有十個。看圖想一想，一共有多少盒雞蛋？用帶分數和假分數表示看看。',
      '🔊 聽題目'
    );

    sectionEl.innerHTML = `
      <div class="p116-wrap">
        <div class="q-box">
          <div class="q-head">
            <div class="q-title">
              <span class="page-tag">P.117</span>
              <strong>2</strong> 一盒雞蛋有 <span class="kw">10 個</span>。下圖一共有多少盒雞蛋？
            </div>
            ${qAudio}
          </div>
        </div>
        <div id="p117-q2-body" class="p116-wrap"></div>
      </div>
    `;

    const bodyEl = sectionEl.querySelector('#p117-q2-body');

    function update() {
      const eggs = state.eggs;
      const whole = Math.floor(eggs / 10);
      const rem = eggs % 10;

      let answerHTML = '';
      if (eggs < 10) {
        answerHTML = `${App.fracHTML(eggs, 10, 'frac-lg')} 盒`;
      } else if (rem === 0) {
        answerHTML = `${whole} 盒（或 ${App.fracHTML(eggs, 10, 'frac-lg')} 盒）`;
      } else {
        answerHTML = `${App.mixedHTML(whole, rem, 10, 'frac-lg')} 盒（或 ${App.fracHTML(eggs, 10, 'frac-lg')} 盒）`;
      }

      bodyEl.innerHTML = `
        <div class="card">
          <div class="p116-eggs-stage">
            <div class="p116-carton ${state.frameOn ? 'framed' : ''}">
              ${state.frameOn ? '<span class="p116-unit-tag">1 盒（10 個）</span>' : ''}
              ${eggCartonSVG(0, eggs)}
            </div>
            <div class="p116-carton ${state.frameOn ? 'framed' : ''}">
              ${state.frameOn ? '<span class="p116-unit-tag">1 盒（10 個）</span>' : ''}
              ${eggCartonSVG(1, eggs)}
            </div>
          </div>

          ${state.ansOn ? `
            <div class="p116-egg-ans-row">
              <span class="p116-red-ans" style="font-size:22px;padding:6px 18px;">
                ${answerHTML}
              </span>
            </div>
          ` : ''}
        </div>

        <div class="ctrl-bar">
          <div style="font-size:17px;font-weight:800;color:#475569;">
            目前：<strong>${eggs} 個</strong>雞蛋（點蛋槽可放或拿蛋）
          </div>
          <div class="btn-group">
            <button type="button" class="btn ${state.frameOn ? 'btn-primary' : 'btn-outline'}" id="p117-q2-frame">
              🔍 框出「1 盒」
            </button>
            <button type="button" class="btn ${state.ansOn ? 'btn-ok' : 'btn-warn'}" id="p117-q2-ans">
              👀 看解答
            </button>
            <button type="button" class="btn btn-outline" id="p117-q2-reset">🔄 重置</button>
          </div>
        </div>
      `;

      bodyEl.querySelectorAll('.p116-egg-slot').forEach((slot) => {
        slot.addEventListener('click', () => {
          const idx = Number(slot.dataset.eggIdx);
          App.playSfx('tap');
          state.eggs = idx === state.eggs && state.eggs > 1 ? idx - 1 : idx;
          update();
        });
      });

      bodyEl.querySelector('#p117-q2-frame').addEventListener('click', () => {
        state.frameOn = !state.frameOn;
        App.playSfx(state.frameOn ? 'ok' : 'tap');
        update();
      });

      bodyEl.querySelector('#p117-q2-ans').addEventListener('click', () => {
        state.ansOn = !state.ansOn;
        App.playSfx(state.ansOn ? 'ok' : 'tap');
        update();
      });

      bodyEl.querySelector('#p117-q2-reset').addEventListener('click', () => {
        App.playSfx('tap');
        state.eggs = 13;
        state.frameOn = false;
        state.ansOn = false;
        update();
      });
    }

    update();
  }

  /* ── 註冊 5 個精簡分頁模組 ── */
  App.registerPanel('p116_q1_1', renderP116Q1_1);
  App.registerPanel('p116_q1_2', renderP116Q1_2);
  App.registerPanel('p117_q3', renderP117Q3);
  App.registerPanel('p117_q4', renderP117Q4);
  App.registerPanel('p117_q2', renderP117Q2);
})();
