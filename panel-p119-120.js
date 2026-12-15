(() => {
  'use strict';

  const App = window.FractionApp;
  if (!App) {
    console.error('[panel-p119-120] window.FractionApp 尚未載入');
    return;
  }

  /* ── 注入本模組精簡局部樣式（僅一次） ── */
  function ensureStyles() {
    if (document.getElementById('p119-styles')) return;
    const style = document.createElement('style');
    style.id = 'p119-styles';
    style.textContent = `
      .p119-wrap {
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: 100%;
        max-width: 100%;
      }

      .p119-wrap * {
        box-sizing: border-box;
      }

      /* 上下並列：上方圖形區 → 正下方算式區 */
      .p119-v-visual {
        background: #ffffff;
        border: 1.5px solid #dcedc8;
        border-radius: 12px;
        padding: 10px 14px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 8px;
        width: 100%;
      }

      .p119-v-formula {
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

      .p119-whole-box {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        padding: 8px 12px;
        border: 2.5px dashed #fb923c;
        border-radius: 14px;
        background: #fffaf5;
      }

      .p119-rem-box {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        padding: 8px 12px;
        border: 2.5px dashed #4ade80;
        border-radius: 14px;
        background: #f7fee7;
      }

      .p119-pancake-row {
        display: flex;
        align-items: flex-start;
        justify-content: center;
        flex-wrap: wrap;
        gap: 14px;
      }

      .p119-cake-col {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
      }

      .p119-formula-row {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 14px;
        font-size: clamp(22px, 2.3vw, 27px);
        font-weight: 900;
        color: #0f172a;
      }

      .p119-formula-row .f-num,
      .p119-formula-row .f-den {
        white-space: nowrap;
      }

      .p119-num-op {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-weight: 900;
        line-height: 1;
        padding: 0 2px;
      }

      .p119-qmark {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 7px;
        padding: 1px 7px;
        border: 1.5px dashed #94a3b8;
        background: #f8fafc;
        color: #475569;
        font-weight: 900;
        line-height: 1.1;
      }

      .p119-hl-step {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        background: #fef08a;
        outline: 2.5px solid #eab308;
        outline-offset: 1px;
        border-radius: 7px;
      }

      .p119-ans-pill {
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
        color: #be123c;
        background: #ffe4e6;
        border: 2px solid #fb7185;
        border-radius: 12px;
        padding: 4px 14px;
        font-size: 20px;
        font-weight: 900;
        line-height: 1.3;
        animation: p119Pop 0.2s ease;
      }

      .p119-step-note {
        font-size: 15.5px;
        font-weight: 800;
        color: #1e40af;
        background: #eff6ff;
        border: 1.5px solid #93c5fd;
        border-radius: 10px;
        padding: 4px 12px;
        text-align: center;
      }

      .p119-tb-text {
        font-size: clamp(16.5px, 1.7vw, 18.5px);
        font-weight: 800;
        line-height: 1.65;
        color: #1e293b;
        text-align: center;
      }

      .mul-card.hl {
        border-color: #eab308;
        background: #fefce8;
        box-shadow: 0 3px 10px rgba(234, 179, 8, 0.18);
      }

      @keyframes p119Pop {
        from { opacity: 0; transform: scale(0.95); }
        to { opacity: 1; transform: scale(1); }
      }

      /* P.119 ② 塗色與做做看 */
      .p119-try-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
      }

      .p119-try-card {
        background: #ffffff;
        border: 2px solid var(--border, #c5d7ea);
        border-radius: 14px;
        padding: 10px 12px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
      }

      .p119-try-card.ok {
        border-color: #22c55e;
        background: #f0fdf4;
      }

      .p119-try-card.bad {
        border-color: #ef4444;
        background: #fef2f2;
      }

      .p119-try-eq {
        font-size: 22px;
        font-weight: 900;
      }

      .p119-num-slot {
        min-width: 52px;
        min-height: 48px;
        height: 48px;
        padding: 0 10px;
        border-radius: 10px;
        border: 2.5px solid #93c5fd;
        background: #f8fbff;
        color: #1e3a8a;
        font-size: 21px;
        font-weight: 900;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        user-select: none;
        -webkit-user-select: none;
      }

      .p119-num-slot.focused {
        border-color: #1d4ed8;
        background: #dbeafe;
        box-shadow: 0 0 0 3px rgba(29, 78, 216, 0.2);
      }

      .p119-num-slot.small {
        min-width: 48px;
        min-height: 48px;
        height: 48px;
        font-size: 19px;
      }

      /* 做做看分母等高容器，確保分數線中心與 ＝ 完全切齊 */
      .p119-den-slot {
        min-width: 52px;
        min-height: 48px;
        height: 48px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 22px;
        font-weight: 900;
        color: #0f172a;
      }

      .p119-slot-frac {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        vertical-align: middle;
      }

      .p119-slot-bar {
        display: block;
        width: 100%;
        min-width: 54px;
        height: 3px;
        background: #0f172a;
        border-radius: 2px;
        margin: 3px 0;
      }

      /* 觸控數字鍵盤 */
      .p119-keypad {
        background: #f1f5f9;
        border: 2px solid #93c5fd;
        border-radius: 14px;
        padding: 8px 10px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        animation: p119Pop 0.16s ease;
      }

      .p119-keypad-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 14px;
        font-weight: 800;
        color: #334155;
      }

      .p119-keypad-grid {
        display: grid;
        grid-template-columns: repeat(6, minmax(0, 1fr));
        gap: 6px;
      }

      .p119-key-btn {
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

      .p119-key-btn:active {
        transform: scale(0.95);
      }

      .p119-key-btn.fn {
        background: #fff1f2;
        border-color: #fda4af;
        color: #9f1239;
        font-size: 15px;
      }

      .p119-key-btn.ok-kp {
        background: #eff6ff;
        border-color: #93c5fd;
        color: #1e40af;
        font-size: 15px;
      }

      /* P.120 ③ 切分合拼 */
      .p119-subtabs {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
      }

      .p119-merge-flex {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 14px;
        width: 100%;
      }

      .p119-wedge-groups {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 8px;
      }

      .p119-red-group {
        display: grid;
        grid-template-columns: repeat(2, auto);
        gap: 4px;
        padding: 6px;
        border: 2.5px dashed #ef4444;
        border-radius: 12px;
        background: #fef2f2;
      }

      .p119-loose-group {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 6px;
        border: 2px dashed #cbd5e1;
        border-radius: 12px;
        background: #f8fafc;
      }

      .p119-arrow-btn-col {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
      }

      .p119-box-num {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 34px;
        height: 36px;
        padding: 0 8px;
        border-radius: 8px;
        font-size: 21px;
        font-weight: 900;
        border: 2.5px solid #2563eb;
        background: #eff6ff;
        color: #1d4ed8;
      }

      .p119-box-num.red {
        border-color: #e11d48;
        background: #fff1f2;
        color: #be123c;
        min-width: 32px;
        height: 32px;
        font-size: 18px;
        padding: 0 6px;
      }

      .p119-box-den {
        min-width: 32px;
        height: 32px !important;
        min-height: 32px !important;
        padding: 0 6px !important;
        display: inline-flex !important;
        align-items: center;
        justify-content: center;
        font-size: 19px;
        font-weight: 900;
      }

      .p119-div-box {
        background: #fffbeb;
        border: 2px solid #fcd34d;
        border-radius: 14px;
        padding: 12px 16px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 18px;
        animation: p119Pop 0.2s ease;
      }

      @media (max-width: 820px) {
        .p119-try-grid {
          grid-template-columns: minmax(0, 1fr);
        }
      }

      @media (max-width: 600px) {
        .p119-keypad-grid {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }
      }
    `;
    document.head.appendChild(style);
  }

  /* ── 4 等分圓形蔥油餅 SVG（可點擊數片 1..total） ── */
  function scallionPancakeSVG(opts) {
    const startNum = opts.startNum || 1;
    const filledInCake = opts.filledInCake !== undefined ? opts.filledInCake : 4;
    const litCount = opts.litCount !== undefined ? opts.litCount : 99;
    const interactive = Boolean(opts.interactive);
    const size = opts.size || 110;

    const cx = 80;
    const cy = 80;
    const r = 64;
    let slices = '';

    for (let q = 0; q < 4; q++) {
      const globalNum = startNum + q;
      const isPresent = q < filledInCake;
      const isLit = isPresent && globalNum <= litCount;

      const a0 = ((-90 + q * 90) * Math.PI) / 180;
      const a1 = ((-90 + (q + 1) * 90) * Math.PI) / 180;
      const mid = (a0 + a1) / 2;

      const x0 = (cx + r * Math.cos(a0)).toFixed(2);
      const y0 = (cy + r * Math.sin(a0)).toFixed(2);
      const x1 = (cx + r * Math.cos(a1)).toFixed(2);
      const y1 = (cy + r * Math.sin(a1)).toFixed(2);

      const fill = !isPresent ? '#f8fafc' : (isLit ? '#fde68a' : '#fef9c3');
      const stroke = !isPresent ? '#cbd5e1' : (isLit ? '#b45309' : '#d97706');
      const opacity = !isPresent ? '1' : (isLit ? '1' : '0.45');

      const gx1 = (cx + r * 0.45 * Math.cos(mid - 0.22)).toFixed(1);
      const gy1 = (cy + r * 0.45 * Math.sin(mid - 0.22)).toFixed(1);
      const gx2 = (cx + r * 0.72 * Math.cos(mid + 0.18)).toFixed(1);
      const gy2 = (cy + r * 0.72 * Math.sin(mid + 0.18)).toFixed(1);
      const bx = (cx + r * 0.56 * Math.cos(mid)).toFixed(1);
      const by = (cy + r * 0.56 * Math.sin(mid)).toFixed(1);

      slices += `
        <g ${interactive && isPresent ? `data-slice-num="${globalNum}" style="cursor:pointer;"` : ''} opacity="${opacity}">
          <path d="M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1} Z"
            fill="${fill}" stroke="${stroke}" stroke-width="${isPresent ? '2.4' : '1.6'}"
            stroke-dasharray="${isPresent ? 'none' : '4 3'}"
          />
          ${isPresent ? `
            <path d="M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}" fill="none" stroke="#d97706" stroke-width="4.5" stroke-linecap="round"/>
            <circle cx="${gx1}" cy="${gy1}" r="3.2" fill="#16a34a"/>
            <circle cx="${gx2}" cy="${gy2}" r="2.6" fill="#15803d"/>
            ${opts.showNums && isLit ? `
              <circle cx="${bx}" cy="${by}" r="12" fill="#1d4ed8" stroke="#ffffff" stroke-width="1.8"/>
              <text x="${bx}" y="${Number(by) + 4.5}" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">${globalNum}</text>
            ` : ''}
          ` : ''}
        </g>
      `;
    }

    return `
      <svg viewBox="0 0 160 160" width="${size}" height="${size}" aria-hidden="true">
        ${slices}
      </svg>
    `;
  }

  /* ── 單塊 1/4 蔥油餅扇形 SVG（P.120 合併前） ── */
  function quarterWedgeSVG(size = 38) {
    const cx = 8;
    const cy = 48;
    const r = 38;
    const a0 = (-85 * Math.PI) / 180;
    const a1 = (-5 * Math.PI) / 180;
    const x0 = (cx + r * Math.cos(a0)).toFixed(1);
    const y0 = (cy + r * Math.sin(a0)).toFixed(1);
    const x1 = (cx + r * Math.cos(a1)).toFixed(1);
    const y1 = (cy + r * Math.sin(a1)).toFixed(1);
    return `
      <svg viewBox="0 0 56 56" width="${size}" height="${size}" aria-hidden="true">
        <path d="M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1} Z" fill="#fde68a" stroke="#b45309" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}" fill="none" stroke="#d97706" stroke-width="4.5" stroke-linecap="round"/>
        <circle cx="25" cy="24" r="2.8" fill="#16a34a"/>
        <circle cx="34" cy="34" r="2.5" fill="#15803d"/>
      </svg>
    `;
  }

  /* ── 3 等分可塗色圓形 SVG（P.119 ②） ── */
  function thirdsCircleSVG(circleIdx, paintedArr, size = 112) {
    const cx = 80;
    const cy = 80;
    const r = 64;
    let paths = '';

    for (let i = 0; i < 3; i++) {
      const globalIdx = circleIdx * 3 + i;
      const isPainted = Boolean(paintedArr[globalIdx]);
      const a0 = ((-90 + i * 120) * Math.PI) / 180;
      const a1 = ((-90 + (i + 1) * 120) * Math.PI) / 180;
      const x0 = (cx + r * Math.cos(a0)).toFixed(2);
      const y0 = (cy + r * Math.sin(a0)).toFixed(2);
      const x1 = (cx + r * Math.cos(a1)).toFixed(2);
      const y1 = (cy + r * Math.sin(a1)).toFixed(2);

      paths += `
        <path class="p119-third-sector" data-sector="${globalIdx}"
          d="M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1} Z"
          fill="${isPainted ? '#f472b6' : '#ffffff'}"
          stroke="${isPainted ? '#be185d' : '#475569'}"
          stroke-width="2.5"
          style="cursor: pointer; transition: fill 0.14s ease;"
        />
      `;
    }

    return `
      <svg viewBox="0 0 160 160" width="${size}" height="${size}" aria-label="第 ${circleIdx + 1} 個三等分圓形">
        ${paths}
      </svg>
    `;
  }

  /* ── 共用觸控數字鍵盤產生器 ── */
  function renderKeypadHTML(label, keyTarget) {
    const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
    return `
      <div class="p119-keypad">
        <div class="p119-keypad-head">
          <span>👆 輸入：<strong>${label}</strong></span>
          <span>點數字直接填入</span>
        </div>
        <div class="p119-keypad-grid">
          ${digits.map((d) => `<button type="button" class="p119-key-btn" data-kp-target="${keyTarget}" data-kp-val="${d}">${d}</button>`).join('')}
          <button type="button" class="p119-key-btn fn" data-kp-target="${keyTarget}" data-kp-val="back">⌫ 退格</button>
          <button type="button" class="p119-key-btn ok-kp" data-kp-target="${keyTarget}" data-kp-val="close">✓ 收起</button>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
   * 分頁 1：p119_q1_1（P.119 ①(1) 整數換假分數 — 上下並列＋乘法意義）
   * ========================================================================== */
  function renderP119Q1_1(sectionEl) {
    ensureStyles();

    const state = {
      litCount: 8,
      showNums: false,
      ansShown: false
    };

    const qAudio = App.audioBtnHTML(
      'p119_q1_1',
      '第一題第一小題。老闆把每張蔥油餅平分成四份。兩張蔥油餅是幾個四分之一張？也就是四分之幾張蔥油餅？',
      '🔊 聽題目'
    );

    sectionEl.innerHTML = `
      <div class="p119-wrap">
        <div class="q-box">
          <div class="q-head">
            <div class="q-title">
              <span class="page-tag">P.119</span>
              <strong>1</strong> 老闆把每張蔥油餅平分成 4 份。① <span class="kw">2 張蔥油餅</span>是幾個 ${App.fracHTML(1, 4)} 張？也就是「四分之幾」張蔥油餅？
            </div>
            ${qAudio}
          </div>
        </div>
        <div id="p119-q1-1-body" class="p119-wrap"></div>
      </div>
    `;

    const bodyEl = sectionEl.querySelector('#p119-q1-1-body');

    function update() {
      const mulNumHTML = '<span class="c-den">4</span><span class="p119-num-op">×</span><span class="c-whole">2</span>';
      const rightNumHTML = state.ansShown
        ? '<span class="c-rem">8</span>'
        : '<span class="p119-qmark">？</span>';

      bodyEl.innerHTML = `
        <div class="tb-box">
          <!-- 上方圖形區 -->
          <div class="p119-v-visual">
            <div class="p119-whole-box">
              <span class="c-whole" style="font-size:15.5px;">一共有 2 張</span>
              <div class="p119-pancake-row">
                <div class="p119-cake-col">
                  ${scallionPancakeSVG({ startNum: 1, filledInCake: 4, litCount: state.litCount, showNums: state.showNums, interactive: true, size: 108 })}
                  <span class="c-den" style="font-size:14px;">1 張平分成 4 份</span>
                </div>
                <div class="p119-cake-col">
                  ${scallionPancakeSVG({ startNum: 5, filledInCake: 4, litCount: state.litCount, showNums: state.showNums, interactive: true, size: 108 })}
                  <span class="c-den" style="font-size:14px;">1 張平分成 4 份</span>
                </div>
              </div>
            </div>
            <div class="p119-tb-text">
              1 張是 4 個 ${App.fracHTML(1, 4)} 張，2 張是 8 個 ${App.fracHTML(1, 4)} 張${state.showNums ? `（目前數到第 <strong style="color:#1d4ed8;">${state.litCount}</strong> 份）` : '（點擊扇形可逐片數 1 到 8）'}。
            </div>
          </div>

          <!-- 正下方算式與分數對照（等號與分數線嚴格切齊） -->
          <div class="p119-v-formula">
            <div class="p119-formula-row">
              <span class="eq-line">
                <span class="c-whole">2</span>
                <span class="eq-op">＝</span>
                ${App.fracHTML(mulNumHTML, '<span class="c-den">4</span>', 'frac-lg')}
                <span class="eq-op">＝</span>
                ${App.fracHTML(rightNumHTML, '<span class="c-den">4</span>', 'frac-lg')}
              </span>
              <span style="font-size:19px;">
                答：${state.ansShown ? `<span class="p119-ans-pill">8 個 ${App.fracHTML(1, 4)} 張，${App.fracHTML(8, 4)} 張</span>` : `（　）個 ${App.fracHTML(1, 4)} 張，（　）張`}
              </span>
            </div>
          </div>

          <!-- 三張乘法意義解釋卡 -->
          <div class="mul-cards">
            <div class="mul-card">
              <div><span class="c-den">4</span> 代表什麼？</div>
              <div>1 張蔥油餅平分成 <strong>4 份</strong>（1 張有 4 個 ${App.fracHTML(1, 4)} 張）</div>
            </div>
            <div class="mul-card">
              <div><span class="c-whole">2</span> 代表什麼？</div>
              <div>一共有 <strong>2 張</strong>完整的蔥油餅</div>
            </div>
            <div class="mul-card ${state.ansShown ? 'hl' : ''}">
              <div><span class="c-rem">4 × 2 ＝ 8</span> 怎麼來？</div>
              <div>每張 4 份 × 共 2 張 ＝ 一共 <strong>8 個</strong> ${App.fracHTML(1, 4)} 張，記作 ${App.fracHTML(8, 4)} 張！</div>
            </div>
          </div>
        </div>

        <div class="ctrl-bar">
          <div style="font-size:16px;font-weight:800;color:#475569;">
            點一點蔥油餅或按鈕，觀察 4 和 2 怎麼相乘！
          </div>
          <div class="btn-group">
            <button type="button" class="btn btn-outline" id="p119-q1-1-step">
              ${state.showNums && state.litCount < 8 ? `🔢 下一片（${state.litCount}）` : (state.showNums ? '✨ 全部亮起' : '🔢 逐片點數')}
            </button>
            <button type="button" class="btn ${state.ansShown ? 'btn-ok' : 'btn-warn'}" id="p119-q1-1-ans">
              ${state.ansShown ? '✅ 已顯示答案' : '👀 看答案'}
            </button>
            <button type="button" class="btn btn-outline" id="p119-q1-1-reset">🔄 重置</button>
          </div>
        </div>
      `;

      bodyEl.querySelectorAll('[data-slice-num]').forEach((el) => {
        el.addEventListener('click', () => {
          App.playSfx('tap');
          state.litCount = Number(el.dataset.sliceNum);
          state.showNums = true;
          update();
        });
      });

      bodyEl.querySelector('#p119-q1-1-step').addEventListener('click', () => {
        App.playSfx('tap');
        if (!state.showNums) {
          state.showNums = true;
          state.litCount = 1;
        } else if (state.litCount < 8) {
          state.litCount += 1;
        } else {
          state.showNums = false;
          state.litCount = 8;
        }
        update();
      });

      bodyEl.querySelector('#p119-q1-1-ans').addEventListener('click', () => {
        state.ansShown = !state.ansShown;
        App.playSfx(state.ansShown ? 'ok' : 'tap');
        update();
      });

      bodyEl.querySelector('#p119-q1-1-reset').addEventListener('click', () => {
        App.playSfx('tap');
        state.litCount = 8;
        state.showNums = false;
        state.ansShown = false;
        update();
      });
    }

    update();
  }

  /* ==========================================================================
   * 分頁 2：p119_q1_2（P.119 ①(2) 帶分數換假分數 — 上下並列＋三步高亮）
   * ========================================================================== */
  function renderP119Q1_2(sectionEl) {
    ensureStyles();

    const state = {
      litCount: 11,
      showNums: false,
      step: 0 // 0=起點, 1=4×2, 2=8+3, 3=11/4
    };

    const qAudio = App.audioBtnHTML(
      'p119_q1_2',
      '第一題第二小題。二又四分之三張蔥油餅是四分之幾張蔥油餅？',
      '🔊 聽題目'
    );

    sectionEl.innerHTML = `
      <div class="p119-wrap">
        <div class="q-box">
          <div class="q-head">
            <div class="q-title">
              <span class="page-tag">P.119</span>
              ② <span class="kw">${App.mixedHTML(2, 3, 4)} 張</span>蔥油餅是「四分之幾」張蔥油餅？
            </div>
            ${qAudio}
          </div>
        </div>
        <div id="p119-q1-2-body" class="p119-wrap"></div>
      </div>
    `;

    const bodyEl = sectionEl.querySelector('#p119-q1-2-body');

    function update() {
      const s = state.step;
      const mixedLeft = App.mixedHTML('<span class="c-whole">2</span>', '<span class="c-rem">3</span>', '<span class="c-den">4</span>', 'frac-lg');
      const denChip = '<span class="c-den">4</span>';
      const baseMul = '<span class="c-den">4</span><span class="p119-num-op">×</span><span class="c-whole">2</span>';
      const fullMul = `${baseMul}<span class="p119-num-op">＋</span><span class="c-rem">3</span>`;

      let eqContentHTML = '';
      let stepMsg = '';

      if (s === 0) {
        eqContentHTML = `
          ${mixedLeft}
          <span class="eq-op">＝</span>
          ${App.fracHTML(fullMul, denChip, 'frac-lg')}
          <span class="eq-op">＝</span>
          ${App.fracHTML('<span class="p119-qmark">？</span>', denChip, 'frac-lg')}
        `;
        stepMsg = '按下「👉 下一步推導」，看整數 2 和分子 3 怎麼合併！';
      } else if (s === 1) {
        eqContentHTML = `
          ${mixedLeft}
          <span class="eq-op">＝</span>
          ${App.fracHTML(`<span class="p119-hl-step">${baseMul}</span><span class="p119-num-op">＋</span><span class="c-rem">3</span>`, denChip, 'frac-lg')}
        `;
        stepMsg = '步驟 1：2 整張共有 4 × 2 ＝ 8 份（8 個四分之一張）';
      } else if (s === 2) {
        eqContentHTML = `
          ${mixedLeft}
          <span class="eq-op">＝</span>
          ${App.fracHTML(`<span class="c-whole">8</span><span class="p119-num-op">＋</span><span class="p119-hl-step"><span class="c-rem">3</span></span>`, denChip, 'frac-lg')}
        `;
        stepMsg = '步驟 2：加上多出的 3 份，8 ＋ 3 ＝ 11 份';
      } else {
        eqContentHTML = `
          ${mixedLeft}
          <span class="eq-op">＝</span>
          ${App.fracHTML(fullMul, denChip, 'frac-lg')}
          <span class="eq-op">＝</span>
          ${App.fracHTML('<span class="c-rem">11</span>', denChip, 'frac-lg')}
        `;
        stepMsg = '步驟 3：一共 11 個四分之一張，記作四分之十一張！';
      }

      bodyEl.innerHTML = `
        <div class="tb-box">
          <!-- 上方圖形區：並排兩框清楚對照 -->
          <div class="p119-v-visual">
            <div class="p119-pancake-row" style="align-items:stretch;">
              <div class="p119-whole-box">
                <div class="p119-pancake-row" style="gap:8px;">
                  ${scallionPancakeSVG({ startNum: 1, filledInCake: 4, litCount: state.litCount, showNums: state.showNums, interactive: true, size: 100 })}
                  ${scallionPancakeSVG({ startNum: 5, filledInCake: 4, litCount: state.litCount, showNums: state.showNums, interactive: true, size: 100 })}
                </div>
                <span style="font-size:15px;font-weight:900;color:#9a3412;">
                  <span class="c-whole">2 整張</span>（每張 <span class="c-den">4 份</span> × <span class="c-whole">2 張</span> ＝ <strong>8 份</strong>）
                </span>
              </div>

              <div class="p119-rem-box">
                ${scallionPancakeSVG({ startNum: 9, filledInCake: 3, litCount: state.litCount, showNums: state.showNums, interactive: true, size: 100 })}
                <span style="font-size:15px;font-weight:900;color:#166534;">
                  <span class="c-rem">多出的 ${App.fracHTML(3, 4)} 張</span>（多 3 份）
                </span>
              </div>
            </div>
            <div class="p119-tb-text">
              2 張是 8 個 ${App.fracHTML(1, 4)} 張，所以 ${App.mixedHTML(2, 3, 4)} 張合起來是……${state.showNums ? `（目前數到第 <strong style="color:#1d4ed8;">${state.litCount}</strong> 份）` : ''}
            </div>
          </div>

          <!-- 正下方分數算式（等號與分數線嚴格切齊） -->
          <div class="p119-v-formula">
            <div class="p119-formula-row">
              <span class="eq-line">${eqContentHTML}</span>
              ${s >= 3 ? `<span class="p119-ans-pill">答：${App.fracHTML(11, 4)} 張</span>` : ''}
            </div>
            <div class="p119-step-note">${stepMsg}</div>
          </div>

          <!-- 三張乘法意義解釋卡（隨步驟高亮） -->
          <div class="mul-cards">
            <div class="mul-card ${s === 1 ? 'hl' : ''}">
              <div><span class="c-den">4</span>（分母）</div>
              <div>1 張蔥油餅平分成 <strong>4 份</strong></div>
            </div>
            <div class="mul-card ${s === 1 ? 'hl' : ''}">
              <div><span class="c-whole">2</span>（整數）</div>
              <div>有 <strong>2 整張</strong>，共 <span class="c-den">4</span> × <span class="c-whole">2</span> ＝ <strong>8 份</strong></div>
            </div>
            <div class="mul-card ${s >= 2 ? 'hl' : ''}">
              <div><span class="c-rem">＋ 3</span>（分子）</div>
              <div>再加上多出的 <strong>3 份</strong>，8 ＋ 3 ＝ <strong>11 份</strong>，就是 ${App.fracHTML(11, 4)} 張！</div>
            </div>
          </div>
        </div>

        <div class="ctrl-bar">
          <div style="font-size:16px;font-weight:800;color:#475569;">
            推導進度：第 ${s} 步（共 3 步）
          </div>
          <div class="btn-group">
            <button type="button" class="btn btn-primary" id="p119-q1-2-next" ${s >= 3 ? 'disabled' : ''}>👉 下一步推導</button>
            <button type="button" class="btn btn-warn" id="p119-q1-2-ans">👀 直接看答案</button>
            <button type="button" class="btn btn-outline" id="p119-q1-2-reset">🔄 重置</button>
          </div>
        </div>
      `;

      bodyEl.querySelectorAll('[data-slice-num]').forEach((el) => {
        el.addEventListener('click', () => {
          App.playSfx('tap');
          state.litCount = Number(el.dataset.sliceNum);
          state.showNums = true;
          update();
        });
      });

      bodyEl.querySelector('#p119-q1-2-next').addEventListener('click', () => {
        if (state.step >= 3) return;
        state.step += 1;
        App.playSfx(state.step === 3 ? 'ok' : 'tap');
        update();
      });

      bodyEl.querySelector('#p119-q1-2-ans').addEventListener('click', () => {
        state.step = 3;
        state.litCount = 11;
        App.playSfx('ok');
        update();
      });

      bodyEl.querySelector('#p119-q1-2-reset').addEventListener('click', () => {
        App.playSfx('tap');
        state.litCount = 11;
        state.showNums = false;
        state.step = 0;
        update();
      });
    }

    update();
  }

  /* ==========================================================================
   * 分頁 3：p119_q2（P.119 ② 上下並列塗色＋等高對齊做做看 3 題）
   * ========================================================================== */
  function renderP119Q2(sectionEl) {
    ensureStyles();

    const TRY_ITEMS = [
      { id: 't1', label: '①', leftHTML: '<span class="c-whole">6</span>', den: 4, ans: '24', hint: '1 張 4 份 × 6 張 ＝ 24 份' },
      { id: 't2', label: '②', leftHTML: App.mixedHTML(3, 4, 7), den: 7, ans: '25', hint: '1 張 7 份 × 3 張 ＋ 4 份 ＝ 25 份' },
      { id: 't3', label: '③', leftHTML: App.mixedHTML(2, 5, 13), den: 13, ans: '31', hint: '1 張 13 份 × 2 張 ＋ 5 份 ＝ 31 份' }
    ];

    const state = {
      painted: [false, false, false, false, false, false],
      paintStatus: null, // null | 'ok' | 'bad'
      inputs: { t1: '', t2: '', t3: '' },
      checked: { t1: null, t2: null, t3: null },
      activeSlot: null
    };

    const qAudio = App.audioBtnHTML(
      'p119_q2',
      '第二題。做做看，一又三分之二用假分數怎麼表示？',
      '🔊 聽題目'
    );

    sectionEl.innerHTML = `
      <div class="p119-wrap">
        <div class="q-box" style="padding:10px 14px;">
          <div class="q-head">
            <div class="q-title">
              <span class="page-tag">P.119</span>
              <strong>2</strong> 做做看，<span class="kw">${App.mixedHTML(1, 2, 3)}</span> 用假分數怎麼表示？
            </div>
            ${qAudio}
          </div>
        </div>
        <div id="p119-q2-body" class="p119-wrap"></div>
      </div>
    `;

    const bodyEl = sectionEl.querySelector('#p119-q2-body');

    function update() {
      const paintedCount = state.painted.filter(Boolean).length;
      const rightNum = state.paintStatus === 'ok'
        ? '<span class="c-rem">5</span>'
        : (paintedCount > 0 ? `<span class="c-rem">${paintedCount}</span>` : '<span class="p119-qmark">？</span>');

      let paintHint = `1 張 <span class="c-den">3 份</span> × <span class="c-whole">1 整張</span> ＋ <span class="c-rem">多 2 份</span> ＝ <strong>5 份</strong>（目前塗了 ${paintedCount} 份）`;
      if (state.paintStatus === 'ok') {
        paintHint = `✅ 答對了！1 張 3 份 × 1 整張 ＋ 多 2 份 ＝ <strong>5 份</strong>，就是 ${App.fracHTML(5, 3)}！`;
      } else if (state.paintStatus === 'bad') {
        paintHint = `❌ 目前塗了 ${paintedCount} 份，${App.mixedHTML(1, 2, 3)} 要塗滿 1 整張（3 份）又多 2 份，一共 5 份喔！`;
      }

      bodyEl.innerHTML = `
        <!-- 上段：課本 ② 上下並列 -->
        <div class="tb-box" style="padding:10px 14px;">
          <div class="p119-v-visual">
            <div class="p119-pancake-row" style="gap:20px;">
              <div class="p119-cake-col">
                ${thirdsCircleSVG(0, state.painted, 108)}
                <span class="c-den" style="font-size:14px;">第 1 張：平分 3 份</span>
              </div>
              <div class="p119-cake-col">
                ${thirdsCircleSVG(1, state.painted, 108)}
                <span class="c-rem" style="font-size:14px;">第 2 張：多 2 份</span>
              </div>
            </div>
          </div>

          <div class="p119-v-formula">
            <div class="p119-formula-row">
              <span class="eq-line">
                ${App.mixedHTML('<span class="c-whole">1</span>', '<span class="c-rem">2</span>', '<span class="c-den">3</span>', 'frac-lg')}
                <span class="eq-op">＝</span>
                ${App.fracHTML('<span class="c-den">3</span><span class="p119-num-op">×</span><span class="c-whole">1</span><span class="p119-num-op">＋</span><span class="c-rem">2</span>', '<span class="c-den">3</span>', 'frac-lg')}
                <span class="eq-op">＝</span>
                ${App.fracHTML(rightNum, '<span class="c-den">3</span>', 'frac-lg')}
              </span>
              <div class="btn-group">
                <button type="button" class="btn btn-outline" id="p119-q2-demo">👀 示範塗色</button>
                <button type="button" class="btn btn-primary" id="p119-q2-check-paint">✅ 檢查塗色</button>
                <button type="button" class="btn btn-outline" id="p119-q2-reset-paint">🔄 重置</button>
              </div>
            </div>
            <div class="p119-step-note">${paintHint}</div>
          </div>
        </div>

        <!-- 下段：P.119 做做看 3 題（等號與分數線嚴格切齊） -->
        <div class="card" style="padding:10px 14px;display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;">
            <div style="font-size:17px;font-weight:900;color:#1e293b;">
              <span class="page-tag" style="background:#dcfce7;border-color:#86efac;color:#166534;">做做看</span>
              把整數或帶分數換成假分數（點擊空格填分子）。
            </div>
            <div class="btn-group">
              <button type="button" class="btn btn-primary" id="p119-q2-try-check">✅ 檢查</button>
              <button type="button" class="btn btn-warn" id="p119-q2-try-ans">👀 看解答</button>
              <button type="button" class="btn btn-outline" id="p119-q2-try-clear">🔄 清除</button>
            </div>
          </div>

          <div class="p119-try-grid">
            ${TRY_ITEMS.map((item) => {
              const val = state.inputs[item.id];
              const st = state.checked[item.id];
              const cardCls = st === true ? 'ok' : (st === false ? 'bad' : '');
              const focusCls = state.activeSlot === item.id ? 'focused' : '';
              return `
                <div class="p119-try-card ${cardCls}">
                  <div class="p119-try-eq eq-line">
                    <span class="page-tag">${item.label}</span>
                    <span class="eq-line">${item.leftHTML}</span>
                    <span class="eq-op">＝</span>
                    <span class="p119-slot-frac">
                      <button type="button" class="p119-num-slot ${focusCls}" data-try-slot="${item.id}" aria-label="${item.label} 分子">
                        ${val || '？'}
                      </button>
                      <span class="p119-slot-bar"></span>
                      <span class="p119-den-slot">${item.den}</span>
                    </span>
                  </div>
                  ${st !== null ? `
                    <div style="font-size:14.5px;font-weight:900;color:${st ? '#15803d' : '#be123c'};text-align:center;">
                      ${st ? '✅ 正確！' : `❌ 正解：${item.ans}`}（${item.hint}）
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>

          ${state.activeSlot ? renderKeypadHTML(TRY_ITEMS.find((x) => x.id === state.activeSlot).label + ' 的分子', state.activeSlot) : ''}
        </div>
      `;

      bodyEl.querySelectorAll('.p119-third-sector').forEach((sec) => {
        sec.addEventListener('click', () => {
          const idx = Number(sec.dataset.sector);
          App.playSfx('tap');
          state.painted[idx] = !state.painted[idx];
          state.paintStatus = null;
          update();
        });
      });

      bodyEl.querySelector('#p119-q2-demo').addEventListener('click', () => {
        App.playSfx('combine');
        state.painted = [true, true, true, true, true, false];
        state.paintStatus = 'ok';
        update();
      });

      bodyEl.querySelector('#p119-q2-check-paint').addEventListener('click', () => {
        const cnt = state.painted.filter(Boolean).length;
        state.paintStatus = cnt === 5 ? 'ok' : 'bad';
        App.playSfx(cnt === 5 ? 'ok' : 'wrong');
        update();
      });

      bodyEl.querySelector('#p119-q2-reset-paint').addEventListener('click', () => {
        App.playSfx('tap');
        state.painted = [false, false, false, false, false, false];
        state.paintStatus = null;
        update();
      });

      bodyEl.querySelectorAll('[data-try-slot]').forEach((btn) => {
        btn.addEventListener('click', () => {
          App.playSfx('tap');
          state.activeSlot = btn.dataset.trySlot;
          update();
        });
      });

      bodyEl.querySelectorAll('[data-kp-target]').forEach((kbtn) => {
        kbtn.addEventListener('click', () => {
          const target = kbtn.dataset.kpTarget;
          const val = kbtn.dataset.kpVal;
          App.playSfx('tap');
          if (val === 'close') {
            state.activeSlot = null;
          } else if (val === 'back') {
            state.inputs[target] = state.inputs[target].slice(0, -1);
            state.checked[target] = null;
          } else if (state.inputs[target].length < 3) {
            state.inputs[target] = (state.inputs[target] === '0' ? '' : state.inputs[target]) + val;
            state.checked[target] = null;
          }
          update();
        });
      });

      bodyEl.querySelector('#p119-q2-try-check').addEventListener('click', () => {
        let allRight = true;
        TRY_ITEMS.forEach((item) => {
          const ok = state.inputs[item.id].trim() === item.ans;
          state.checked[item.id] = ok;
          if (!ok) allRight = false;
        });
        state.activeSlot = null;
        App.playSfx(allRight ? 'fanfare' : 'wrong');
        App.showToast(allRight ? '做做看 3 題全部答對！' : '有些題目再檢查一下分子喔！', allRight ? 'ok' : 'warn');
        update();
      });

      bodyEl.querySelector('#p119-q2-try-ans').addEventListener('click', () => {
        TRY_ITEMS.forEach((item) => {
          state.inputs[item.id] = item.ans;
          state.checked[item.id] = true;
        });
        state.activeSlot = null;
        App.playSfx('ok');
        update();
      });

      bodyEl.querySelector('#p119-q2-try-clear').addEventListener('click', () => {
        TRY_ITEMS.forEach((item) => {
          state.inputs[item.id] = '';
          state.checked[item.id] = null;
        });
        state.activeSlot = null;
        App.playSfx('tap');
        update();
      });
    }

    update();
  }

  /* ==========================================================================
   * 分頁 4：p120_q3（P.120 ③ 假分數換整數或帶分數＋做做看）
   * ========================================================================== */
  function renderP120Q3(sectionEl) {
    ensureStyles();

    const P120_TRY = [
      { id: 'm1', label: '①', num: 60, den: 12, isWhole: true, ans: { w: '5', n: '', d: '' } },
      { id: 'm2', label: '②', num: 56, den: 9, isWhole: false, ans: { w: '6', n: '2', d: '9' } },
      { id: 'm3', label: '③', num: 47, den: 8, isWhole: false, ans: { w: '5', n: '7', d: '8' } }
    ];

    const state = {
      sub: 'q1',
      merged1: false,
      merged2: false,
      divOpen: false,
      tryInputs: {
        m1: { w: '', n: '', d: '' },
        m2: { w: '', n: '', d: '' },
        m3: { w: '', n: '', d: '' }
      },
      tryChecked: { m1: null, m2: null, m3: null },
      activeField: null
    };

    const audioBtn1 = App.audioBtnHTML(
      'p120_q3_1',
      '第三題第一小題。四分之四張蔥油餅和一張蔥油餅一樣多。四分之十二張蔥油餅，也可以說是幾張蔥油餅？',
      '🔊 聽題目'
    );
    const audioBtn2 = App.audioBtnHTML(
      'p120_q3_2',
      '第三題第二小題。四分之十一張蔥油餅，用帶分數怎麼表示？',
      '🔊 聽題目'
    );

    sectionEl.innerHTML = `
      <div class="p119-wrap">
        <div class="p119-subtabs">
          <button type="button" class="pill active" data-p120-sub="q1">① ${App.fracHTML(12, 4)} 換整數</button>
          <button type="button" class="pill" data-p120-sub="q2">② ${App.fracHTML(11, 4)} 換帶分數</button>
          <button type="button" class="pill" data-p120-sub="try">P.120 做做看 3 題</button>
        </div>
        <div id="p120-q3-body" class="p119-wrap"></div>
      </div>
    `;

    const bodyEl = sectionEl.querySelector('#p120-q3-body');
    const subBtns = sectionEl.querySelectorAll('[data-p120-sub]');

    subBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        App.playSfx('tap');
        state.sub = btn.dataset.p120Sub;
        state.activeField = null;
        subBtns.forEach((b) => b.classList.toggle('active', b === btn));
        update();
      });
    });

    function buildWedgeGroups(totalWedges) {
      const fullGroups = Math.floor(totalWedges / 4);
      const rem = totalWedges % 4;
      let html = '';
      for (let g = 0; g < fullGroups; g++) {
        html += `<div class="p119-red-group">${quarterWedgeSVG(36).repeat(4)}</div>`;
      }
      if (rem > 0) {
        html += `<div class="p119-loose-group">${quarterWedgeSVG(36).repeat(rem)}</div>`;
      }
      return html;
    }

    function update() {
      if (state.sub === 'q1') {
        bodyEl.innerHTML = `
          <div class="q-box">
            <div class="q-head">
              <div class="q-title">
                <span class="page-tag">P.120</span>
                <strong>3</strong> ${App.fracHTML(4, 4)} 張蔥油餅和 1 張蔥油餅一樣多。① <span class="kw">${App.fracHTML(12, 4)} 張</span>蔥油餅，也可以說是幾張蔥油餅？
              </div>
              ${audioBtn1}
            </div>
          </div>

          <div class="tb-box">
            <div class="p119-v-visual">
              <div class="p119-merge-flex">
                <div class="p119-wedge-groups">${buildWedgeGroups(12)}</div>
                <div class="p119-arrow-btn-col">
                  <span style="font-size:24px;font-weight:900;color:#dc2626;">→</span>
                  <button type="button" class="btn ${state.merged1 ? 'btn-ok' : 'btn-primary'}" id="p120-q3-1-merge">
                    ${state.merged1 ? '✅ 已合成 3 張' : '📦 每 4 塊合成 1 張'}
                  </button>
                </div>
                <div class="p119-pancake-row" style="gap:10px;${state.merged1 ? '' : 'opacity:0.35;'}">
                  <div class="p119-cake-col">
                    ${scallionPancakeSVG({ filledInCake: state.merged1 ? 4 : 0, size: 90 })}
                    <span class="c-whole" style="font-size:14px;">1 張</span>
                  </div>
                  <div class="p119-cake-col">
                    ${scallionPancakeSVG({ filledInCake: state.merged1 ? 4 : 0, size: 90 })}
                    <span class="c-whole" style="font-size:14px;">1 張</span>
                  </div>
                  <div class="p119-cake-col">
                    ${scallionPancakeSVG({ filledInCake: state.merged1 ? 4 : 0, size: 90 })}
                    <span class="c-whole" style="font-size:14px;">1 張</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="p119-tb-text">
              ${App.fracHTML(12, 4)} 張蔥油餅是 12 個 ${App.fracHTML(1, 4)} 張，每 4 個 ${App.fracHTML(1, 4)} 張合起來是 1 張，12 個 ${App.fracHTML(1, 4)} 張一共可以合成 <strong>3 張</strong>蔥油餅。
            </div>
          </div>

          <div class="ctrl-bar">
            <div style="display:flex;align-items:center;flex-wrap:wrap;gap:14px;font-size:21px;font-weight:900;">
              <span style="color:#0369a1;">12 ÷ 4 ＝ 3</span>
              <span class="eq-line">
                ${App.fracHTML(12, 4, 'frac-lg')}
                <span class="eq-op">＝</span>
                <span class="c-whole">3</span>
              </span>
              <span class="p119-ans-pill">答：3 張</span>
            </div>
            <button type="button" class="btn btn-outline" id="p120-q3-1-reset">🔄 重置</button>
          </div>
        `;

        bodyEl.querySelector('#p120-q3-1-merge').addEventListener('click', () => {
          state.merged1 = true;
          App.playSfx('combine');
          update();
        });
        bodyEl.querySelector('#p120-q3-1-reset').addEventListener('click', () => {
          state.merged1 = false;
          App.playSfx('tap');
          update();
        });
        return;
      }

      if (state.sub === 'q2') {
        bodyEl.innerHTML = `
          <div class="q-box">
            <div class="q-head">
              <div class="q-title">
                <span class="page-tag">P.120</span>
                ② <span class="kw">${App.fracHTML(11, 4)} 張</span>蔥油餅，用帶分數怎麼表示？
              </div>
              ${audioBtn2}
            </div>
          </div>

          <div class="tb-box">
            <div class="p119-v-visual">
              <div class="p119-merge-flex">
                <div class="p119-wedge-groups">${buildWedgeGroups(11)}</div>
                <div class="p119-arrow-btn-col">
                  <span style="font-size:24px;font-weight:900;color:#dc2626;">→</span>
                  <button type="button" class="btn ${state.merged2 ? 'btn-ok' : 'btn-primary'}" id="p120-q3-2-merge">
                    ${state.merged2 ? '✅ 已合成 2 張又 3 塊' : '📦 每 4 塊合成 1 張'}
                  </button>
                </div>
                <div class="p119-pancake-row" style="gap:10px;${state.merged2 ? '' : 'opacity:0.35;'}">
                  <div class="p119-cake-col">
                    ${scallionPancakeSVG({ filledInCake: state.merged2 ? 4 : 0, size: 90 })}
                    <span class="c-whole" style="font-size:14px;">1 張</span>
                  </div>
                  <div class="p119-cake-col">
                    ${scallionPancakeSVG({ filledInCake: state.merged2 ? 4 : 0, size: 90 })}
                    <span class="c-whole" style="font-size:14px;">1 張</span>
                  </div>
                  <div class="p119-cake-col">
                    ${scallionPancakeSVG({ filledInCake: state.merged2 ? 3 : 0, size: 90 })}
                    <span class="c-rem" style="font-size:14px;">${App.fracHTML(3, 4)} 張</span>
                  </div>
                </div>
              </div>
            </div>
            <div class="p119-tb-text">
              ${App.fracHTML(11, 4)} 張蔥油餅是 11 個 ${App.fracHTML(1, 4)} 張，每 4 個 ${App.fracHTML(1, 4)} 張合起來是 1 張，11 個 ${App.fracHTML(1, 4)} 張一共可以合成……
            </div>
          </div>

          <div class="ctrl-bar">
            <div style="display:flex;align-items:center;flex-wrap:wrap;gap:12px;font-size:20px;font-weight:900;">
              <span style="color:#0369a1;">11 ÷ 4 ＝ <strong style="color:#1d4ed8;">2</strong> … <strong style="color:#be123c;">3</strong></span>
              <span class="eq-line">
                ${App.fracHTML(11, 4, 'frac-lg')}
                <span class="eq-op">＝</span>
                <span class="mixed">
                  <span class="p119-box-num">2</span>
                  <span class="frac">
                    <span class="f-num" style="padding:0;min-height:32px;"><span class="p119-box-num red">3</span></span>
                    <span class="f-bar"></span>
                    <span class="f-den p119-box-den">4</span>
                  </span>
                </span>
              </span>
              <span class="p119-ans-pill">答：${App.mixedHTML(2, 3, 4)} 張</span>
            </div>
            <div class="btn-group">
              <button type="button" class="btn ${state.divOpen ? 'active' : 'btn-outline'}" id="p120-q3-2-div">
                🔍 除法直式怎麼對？
              </button>
              <button type="button" class="btn btn-outline" id="p120-q3-2-reset">🔄 重置</button>
            </div>
          </div>

          ${state.divOpen ? `
            <div class="p119-div-box">
              <div style="display:flex;align-items:center;gap:14px;background:#fff;padding:10px 16px;border-radius:12px;border:1.5px solid #fcd34d;">
                <div style="font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:21px;font-weight:900;line-height:1.35;text-align:right;">
                  <div style="color:#1d4ed8;padding-right:4px;">2</div>
                  <div style="display:flex;align-items:center;gap:4px;">
                    <span>4</span>
                    <span style="border-top:2.5px solid #0f172a;border-left:2.5px solid #0f172a;border-top-left-radius:8px;padding:1px 6px 0 8px;">11</span>
                  </div>
                  <div style="border-bottom:2px solid #0f172a;padding:0 6px 2px 0;">8</div>
                  <div style="color:#be123c;padding-right:6px;">3</div>
                </div>
                <div style="font-size:15px;font-weight:800;line-height:1.8;">
                  <div style="color:#1d4ed8;">← 商 2：湊成 2 個「1」</div>
                  <div style="color:#475569;">← 11 個 ${App.fracHTML(1, 4)}，每 4 個湊成 1</div>
                  <div style="color:#be123c;">← 餘數 3：剩下 3 個 ${App.fracHTML(1, 4)}</div>
                </div>
              </div>
              <div style="font-size:16.5px;font-weight:800;line-height:1.7;color:#78350f;max-width:420px;">
                <div>• <strong>商 2</strong>：整數部分寫 <strong>2</strong>。</div>
                <div>• <strong>餘數 3</strong>：剩下 3 塊放分子，分母不變還是 <strong>4</strong> → ${App.mixedHTML(2, 3, 4)} 張！</div>
                <div>（同理 ${App.fracHTML(18, 4)}：18 ÷ 4 ＝ 4 … 2 → ${App.mixedHTML(4, 2, 4)}）</div>
              </div>
            </div>
          ` : ''}
        `;

        bodyEl.querySelector('#p120-q3-2-merge').addEventListener('click', () => {
          state.merged2 = true;
          App.playSfx('combine');
          update();
        });
        bodyEl.querySelector('#p120-q3-2-div').addEventListener('click', () => {
          state.divOpen = !state.divOpen;
          App.playSfx('tap');
          update();
        });
        bodyEl.querySelector('#p120-q3-2-reset').addEventListener('click', () => {
          state.merged2 = false;
          state.divOpen = false;
          App.playSfx('tap');
          update();
        });
        return;
      }

      // P.120 做做看 3 題（整數格／分子格／分母格嚴格等高並套用 .eq-line＋.eq-op）
      const fieldNames = { w: '整數', n: '分子', d: '分母' };
      const activeMeta = state.activeField ? state.activeField.split(':') : null;
      const activeLabel = activeMeta
        ? `${P120_TRY.find((x) => x.id === activeMeta[0]).label} 的${fieldNames[activeMeta[1]]}`
        : '';

      bodyEl.innerHTML = `
        <div class="q-box">
          <div class="q-head">
            <div class="q-title">
              <span class="page-tag">P.120</span>
              <span class="page-tag" style="background:#dcfce7;border-color:#86efac;color:#166534;">做做看</span>
              把假分數換成整數或帶分數（點擊空格填答）。
            </div>
            <div class="btn-group">
              <button type="button" class="btn btn-primary" id="p120-try-check">✅ 檢查</button>
              <button type="button" class="btn btn-warn" id="p120-try-ans">👀 看解答</button>
              <button type="button" class="btn btn-outline" id="p120-try-clear">🔄 清除</button>
            </div>
          </div>
        </div>

        <div class="p119-try-grid">
          ${P120_TRY.map((item) => {
            const inp = state.tryInputs[item.id];
            const st = state.tryChecked[item.id];
            const cardCls = st === true ? 'ok' : (st === false ? 'bad' : '');
            const slotHTML = (fKey, placeholder) => {
              const key = `${item.id}:${fKey}`;
              const foc = state.activeField === key ? 'focused' : '';
              return `<button type="button" class="p119-num-slot small ${foc}" data-mfield="${key}">${inp[fKey] || placeholder}</button>`;
            };

            return `
              <div class="p119-try-card ${cardCls}">
                <div class="p119-try-eq eq-line">
                  <span class="page-tag">${item.label}</span>
                  ${App.fracHTML(item.num, item.den, 'frac-lg')}
                  <span class="eq-op">＝</span>
                  ${item.isWhole ? slotHTML('w', '整數') : `
                    <span class="mixed" style="gap:6px;">
                      ${slotHTML('w', '整')}
                      <span class="p119-slot-frac">
                        ${slotHTML('n', '子')}
                        <span class="p119-slot-bar" style="min-width:48px;"></span>
                        ${slotHTML('d', '母')}
                      </span>
                    </span>
                  `}
                </div>
                ${st !== null ? `
                  <div style="font-size:15.5px;font-weight:900;color:${st ? '#15803d' : '#be123c'};">
                    ${st ? '✅ 正確！' : (item.isWhole ? `❌ 正解：${item.ans.w}` : `❌ 正解：${App.mixedHTML(item.ans.w, item.ans.n, item.ans.d)}`)}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        ${state.activeField ? renderKeypadHTML(activeLabel, state.activeField) : ''}
      `;

      bodyEl.querySelectorAll('[data-mfield]').forEach((btn) => {
        btn.addEventListener('click', () => {
          App.playSfx('tap');
          state.activeField = btn.dataset.mfield;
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

      bodyEl.querySelector('#p120-try-check').addEventListener('click', () => {
        let allOk = true;
        P120_TRY.forEach((item) => {
          const inp = state.tryInputs[item.id];
          const ok = item.isWhole
            ? inp.w.trim() === item.ans.w
            : (inp.w.trim() === item.ans.w && inp.n.trim() === item.ans.n && inp.d.trim() === item.ans.d);
          state.tryChecked[item.id] = ok;
          if (!ok) allOk = false;
        });
        state.activeField = null;
        App.playSfx(allOk ? 'fanfare' : 'wrong');
        App.showToast(allOk ? 'P.120 做做看 3 題全部答對！' : '再檢查看看商和餘數喔！', allOk ? 'ok' : 'warn');
        update();
      });

      bodyEl.querySelector('#p120-try-ans').addEventListener('click', () => {
        P120_TRY.forEach((item) => {
          state.tryInputs[item.id] = { ...item.ans };
          state.tryChecked[item.id] = true;
        });
        state.activeField = null;
        App.playSfx('ok');
        update();
      });

      bodyEl.querySelector('#p120-try-clear').addEventListener('click', () => {
        P120_TRY.forEach((item) => {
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

  /* ── 註冊 P.119–120 共 4 個分頁模組 ── */
  App.registerPanel('p119_q1_1', renderP119Q1_1);
  App.registerPanel('p119_q1_2', renderP119Q1_2);
  App.registerPanel('p119_q2', renderP119Q2);
  App.registerPanel('p120_q3', renderP120Q3);
})();
