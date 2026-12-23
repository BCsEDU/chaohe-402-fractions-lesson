(function () {
  'use strict';

  var App = window.FractionApp;
  if (!App) {
    console.error('[panel-p128-quiz] 找不到 window.FractionApp');
    return;
  }

  /* =========================================================
   * 專屬局部樣式（注入 #p128-styles）
   * ======================================================= */
  function ensureStyles() {
    if (document.getElementById('p128-styles')) return;
    var style = document.createElement('style');
    style.id = 'p128-styles';
    style.textContent = `
      /* 數字、運算符號與分數線垂直置中對齊 */
      .p128-num {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
        font-weight: 900;
      }

      .p128-inline-math {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.28em;
        line-height: 1;
      }

      .p128-eq-area {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
        width: 100%;
        padding: 4px 0;
      }

      .p128-eq-steps {
        font-size: clamp(1.04rem, 2vw, 1.24rem);
        color: var(--text);
        width: 100%;
        justify-content: center;
      }

      .p128-eq-steps .f-num,
      .p128-eq-steps .f-den {
        white-space: nowrap;
      }

      .p128-eq-nowrap {
        flex-wrap: nowrap !important;
        white-space: nowrap;
      }

      .p128-box-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
        padding-bottom: 6px;
        border-bottom: 1.5px dashed #aed581;
      }

      .p128-box-title {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 16.5px;
        font-weight: 900;
        color: #33691e;
      }

      .p128-method-tag {
        display: inline-flex;
        align-items: center;
        padding: 3px 10px;
        border-radius: 999px;
        font-size: 13px;
        font-weight: 900;
        background: #ffffff;
        border: 1.5px solid #aed581;
        color: #33691e;
      }

      .p128-box-note {
        margin-top: auto;
        padding: 8px 12px;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.85);
        border: 1.5px solid #c5e1a5;
        font-size: 15px;
        font-weight: 800;
        color: #33691e;
        line-height: 1.6;
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 4px;
      }

      .p128-hl-whole {
        display: inline-flex;
        align-items: center;
        gap: 0.25em;
        padding: 2px 8px;
        border-radius: 8px;
        background: #e0f2fe;
        border: 1.5px solid #7dd3fc;
        color: #0369a1;
      }

      .p128-hl-frac {
        display: inline-flex;
        align-items: center;
        gap: 0.25em;
        padding: 2px 8px;
        border-radius: 8px;
        background: #ffedd5;
        border: 1.5px solid #fdba74;
        color: #c2410c;
      }

      /* 答案膠囊與比較橫幅 */
      .p128-ans-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 12px;
        background: #ecfdf5;
        border: 2px solid #6ee7b7;
        border-radius: 14px;
        padding: 12px 16px;
      }

      .p128-ans-pill {
        display: inline-flex;
        align-items: center;
        gap: 8px;
        font-size: 20px;
        font-weight: 900;
        color: #065f46;
      }

      .p128-cmp-banner {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 16px;
        background: #fefce8;
        border: 2px solid #fde047;
        border-radius: 14px;
        padding: 12px 16px;
        font-size: 20px;
        font-weight: 900;
        color: #854d0e;
      }

      .p128-cmp-gt {
        color: #dc2626;
        font-size: 24px;
        padding: 0 4px;
      }

      /* 色點標籤 */
      .p128-dot {
        width: 12px;
        height: 12px;
        border-radius: 999px;
        display: inline-block;
        flex-shrink: 0;
      }

      .p128-dot-blue {
        background: #0284c7;
      }

      .p128-dot-orange {
        background: #ea580c;
      }

      /* 頂部控制群組 */
      .p128-ctrl-group {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
      }

      .p128-focus-btn {
        min-height: 48px;
        padding: 6px 12px;
      }

      /* === P.128 ③ 蔬果汁 3 列單位圖示網格 === */
      .p128-stage-card {
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .p128-q3-grid {
        display: flex;
        flex-direction: column;
        gap: 10px;
        background: #f8fafc;
        border: 2px solid #e2e8f0;
        border-radius: 14px;
        padding: 14px;
      }

      .p128-q3-row {
        display: grid;
        grid-template-columns: 92px minmax(0, 1.15fr) auto minmax(0, 1.35fr);
        align-items: center;
        gap: 10px;
        background: #ffffff;
        border: 2px solid #cbd5e1;
        border-radius: 12px;
        padding: 10px 12px;
        transition: opacity 0.2s ease, transform 0.2s ease;
      }

      .p128-q3-row.ghost {
        border-style: dashed;
        background: #f8fafc;
        opacity: 0.42;
      }

      .p128-bucket-tag {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        font-size: 15px;
        font-weight: 900;
        color: #1e293b;
        white-space: nowrap;
      }

      .p128-unit-zone {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 6px 10px;
        border-radius: 10px;
        border: 2px solid transparent;
        transition: opacity 0.2s ease, border-color 0.2s ease, background 0.2s ease;
      }

      .p128-unit-zone.dim {
        opacity: 0.28;
      }

      .p128-unit-zone.whole-zone {
        background: #f0f9ff;
        border-color: #7dd3fc;
      }

      .p128-unit-zone.whole-zone.hi {
        border-color: #0284c7;
        box-shadow: 0 0 0 3px rgba(2, 132, 199, 0.16);
      }

      .p128-unit-zone.frac-zone {
        background: #fff7ed;
        border-color: #fdba74;
      }

      .p128-unit-zone.frac-zone.hi {
        border-color: #ea580c;
        box-shadow: 0 0 0 3px rgba(234, 88, 12, 0.16);
      }

      .p128-whole-bar {
        flex: 1 1 auto;
        min-width: 72px;
        height: 36px;
        border-radius: 8px;
        background: linear-gradient(135deg, #38bdf8, #0284c7);
        border: 2px solid #0369a1;
        color: #ffffff;
        font-weight: 900;
        font-size: 15px;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: inset 0 -3px 0 rgba(0, 0, 0, 0.12);
      }

      .p128-seg-bar {
        flex: 1 1 auto;
        min-width: 110px;
        height: 36px;
        display: grid;
        border-radius: 8px;
        overflow: hidden;
        border: 2px solid #64748b;
        background: #ffffff;
      }

      .p128-seg-cell {
        border-right: 1.5px solid #94a3b8;
        height: 100%;
      }

      .p128-seg-cell:last-child {
        border-right: none;
      }

      .p128-seg-cell.fill-orange {
        background: linear-gradient(135deg, #fb923c, #ea580c);
      }

      .p128-seg-cell.fill-blue {
        background: linear-gradient(135deg, #38bdf8, #0284c7);
      }

      .p128-seg-cell.fill-teal {
        background: linear-gradient(135deg, #2dd4bf, #0d9488);
      }

      .p128-part-val {
        font-size: 16px;
        font-weight: 900;
        white-space: nowrap;
        min-width: 34px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      .p128-tally-strip {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-around;
        gap: 10px;
        background: #ffffff;
        border: 2px solid #cbd5e1;
        border-radius: 12px;
        padding: 10px 14px;
      }

      .p128-tally-chip {
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
        padding: 6px 12px;
        border-radius: 10px;
        font-size: 16px;
        font-weight: 900;
      }

      .p128-tally-chip.blue {
        background: #e0f2fe;
        border: 1.5px solid #7dd3fc;
        color: #0369a1;
      }

      .p128-tally-chip.orange {
        background: #ffedd5;
        border: 1.5px solid #fdba74;
        color: #c2410c;
      }

      .p128-tally-chip.green {
        background: #dcfce7;
        border: 1.5px solid #86efac;
        color: #166534;
      }

      .p128-combine-box {
        background: #f0fdf4;
        border: 2px solid #86efac;
        border-radius: 12px;
        padding: 10px 14px;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
        justify-content: center;
      }

      .p128-mini-cup {
        width: 46px;
        height: 30px;
        border-radius: 6px;
        background: linear-gradient(135deg, #38bdf8, #0284c7);
        border: 2px solid #0369a1;
        color: #ffffff;
        font-size: 14px;
        font-weight: 900;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      /* === P.128 ④ 綁箱子繩子 5 捆線段圖 === */
      .p128-rope-list {
        display: flex;
        flex-direction: column;
        gap: 8px;
        background: #f8fafc;
        border: 2px solid #e2e8f0;
        border-radius: 14px;
        padding: 12px;
      }

      .p128-rope-row {
        display: grid;
        grid-template-columns: 90px minmax(0, 1.55fr) auto minmax(0, 1fr);
        align-items: center;
        gap: 8px;
        background: #ffffff;
        border: 2px solid #cbd5e1;
        border-radius: 12px;
        padding: 8px 10px;
      }

      .p128-rope-row.ghost {
        border-style: dashed;
        background: #f8fafc;
        opacity: 0.4;
      }

      .p128-rope-wholes {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 4px;
        flex: 1 1 auto;
        min-width: 140px;
      }

      .p128-rope-meter {
        height: 32px;
        border-radius: 7px;
        background: linear-gradient(135deg, #60a5fa, #2563eb);
        border: 2px solid #1d4ed8;
        color: #ffffff;
        font-size: 12.5px;
        font-weight: 900;
        display: flex;
        align-items: center;
        justify-content: center;
        white-space: nowrap;
      }

      .p128-regroup-card {
        background: #fffbeb;
        border: 2px solid #fcd34d;
        border-radius: 12px;
        padding: 10px 14px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .p128-regroup-bars {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
      }

      /* === P.128 素養吧 果醬貨架 === */
      .p128-lit-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }

      .p128-shelf-card {
        background: #f8fafc;
        border: 2px solid #cbd5e1;
        border-radius: 14px;
        padding: 12px 14px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
      }

      .p128-shelf-card.small-shelf {
        background: #f0f9ff;
        border-color: #7dd3fc;
      }

      .p128-shelf-card.large-shelf {
        background: #fff7ed;
        border-color: #fdba74;
      }

      .p128-shelf-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        gap: 8px;
      }

      .p128-shelf-title {
        font-size: 17px;
        font-weight: 900;
        color: var(--text);
      }

      .p128-shelf-meta {
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
        justify-content: center;
        gap: 6px;
        font-size: 16px;
        font-weight: 800;
        color: var(--text);
      }

      .p128-ruler-box {
        background: #ffffff;
        border: 2px solid #cbd5e1;
        border-radius: 14px;
        padding: 14px;
        display: flex;
        flex-direction: column;
        gap: 12px;
      }

      .p128-ruler-row {
        display: grid;
        grid-template-columns: 120px minmax(0, 1fr);
        align-items: center;
        gap: 12px;
      }

      .p128-ruler-label {
        font-size: 15.5px;
        font-weight: 900;
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 4px;
      }

      .p128-ruler-track {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 6px;
        align-items: center;
      }

      .p128-kg-block {
        display: grid;
        grid-template-columns: repeat(12, minmax(0, 1fr));
        height: 28px;
        border: 2px solid #64748b;
        border-radius: 6px;
        overflow: hidden;
        background: #f1f5f9;
      }

      .p128-kg-cell {
        border-right: 1px solid rgba(100, 116, 139, 0.35);
        height: 100%;
      }

      .p128-kg-cell:last-child {
        border-right: none;
      }

      .p128-kg-cell.on-small {
        background: #0284c7;
      }

      .p128-kg-cell.on-large {
        background: #ea580c;
      }

      .p128-ruler-axis {
        display: grid;
        grid-template-columns: 120px minmax(0, 1fr);
        gap: 12px;
        font-size: 13px;
        font-weight: 800;
        color: #64748b;
      }

      .p128-axis-marks {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 6px;
        text-align: right;
      }

      /* 討論與思考卡片 */
      .p128-talk-panel {
        background: #f5f3ff;
        border: 2px solid #c4b5fd;
        border-radius: 14px;
        padding: 12px 16px;
        color: #4c1d95;
        font-size: 16px;
        font-weight: 700;
        line-height: 1.75;
      }

      .p128-talk-panel ul {
        margin: 6px 0 0 20px;
        padding: 0;
      }

      .p128-talk-panel li {
        margin-bottom: 4px;
      }

      /* === 活動 4 挑戰 6 題 === */
      .p128-quiz-visual {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 10px;
        background: #f8fafc;
        border: 1.5px solid #e2e8f0;
        border-radius: 12px;
        padding: 10px 14px;
      }

      .p128-opt-inner {
        display: flex;
        align-items: center;
        gap: 12px;
        width: 100%;
      }

      .p128-opt-badge {
        width: 34px;
        height: 34px;
        border-radius: 999px;
        background: #e2e8f0;
        color: #334155;
        font-size: 16px;
        font-weight: 900;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .opt-btn.correct .p128-opt-badge {
        background: #16a34a;
        color: #ffffff;
      }

      .opt-btn.wrong .p128-opt-badge {
        background: #dc2626;
        color: #ffffff;
      }

      .p128-opt-val {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        font-size: 20px;
        font-weight: 900;
      }

      .p128-quiz-footer {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 10px;
        margin-top: 10px;
        flex-wrap: wrap;
      }

      .p128-summary-card {
        text-align: center;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
        padding: 20px 16px;
      }

      .p128-summary-score {
        font-size: 32px;
        font-weight: 900;
        color: #0f766e;
      }

      .p128-review-chips {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 8px;
      }

      /* 響應式斷點（iPad 768px 與手機） */
      @media (max-width: 780px) {
        .p128-q3-row,
        .p128-rope-row {
          grid-template-columns: minmax(0, 1fr);
          gap: 6px;
        }

        .p128-lit-grid {
          grid-template-columns: minmax(0, 1fr);
        }

        .p128-ruler-row,
        .p128-ruler-axis {
          grid-template-columns: minmax(0, 1fr);
          gap: 6px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  /* =========================================================
   * 共用輔助函式
   * ======================================================= */
  function opHTML(sym) {
    return '<span class="eq-op">' + sym + '</span>';
  }

  function numHTML(val, extra) {
    return '<span class="p128-num' + (extra ? ' ' + extra : '') + '">' + val + '</span>';
  }

  /**
   * 遞等式排版：
   * rows[0] 為原式（不含 ＝），放入第二欄與下方算式切齊；
   * rows[1..n] 每列皆由 ＝ 起頭（左欄 .eq-m.eq-op ＝、右欄 .eq-r.eq-line）。
   */
  function eqStepsHTML(rows, extraClass) {
    var html = '<div class="eq-steps p128-eq-steps' + (extraClass ? ' ' + extraClass : '') + '">';
    for (var i = 0; i < rows.length; i++) {
      if (i === 0) {
        html += '<span></span>';
      } else {
        html += '<span class="eq-m eq-op">＝</span>';
      }
      html += '<span class="eq-r eq-line p128-eq-nowrap">' + rows[i] + '</span>';
    }
    html += '</div>';
    return html;
  }

  function improperToMixedHTML(num, den) {
    var whole = Math.floor(num / den);
    var rem = num % den;
    if (whole === 0) return App.fracHTML(rem, den);
    if (rem === 0) return numHTML(whole);
    return App.mixedHTML(whole, rem, den);
  }

  function segBarHTML(filledCount, totalParts, fillClass) {
    var cells = '';
    for (var i = 0; i < totalParts; i++) {
      cells += '<span class="p128-seg-cell ' + (i < filledCount ? fillClass : '') + '"></span>';
    }
    return '<div class="p128-seg-bar" style="grid-template-columns:repeat(' + totalParts + ', minmax(0, 1fr))">' + cells + '</div>';
  }

  function bucketMiniSVG() {
    return (
      '<svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true">' +
      '<path d="M6 8h16l-2 15a2 2 0 0 1-2 1.7H10a2 2 0 0 1-2-1.7L6 8z" fill="#fed7aa" stroke="#ea580c" stroke-width="2"/>' +
      '<path d="M5 8h18" stroke="#c2410c" stroke-width="2.5" stroke-linecap="round"/>' +
      '<path d="M9 12h10l-1 8H10l-1-8z" fill="#fb7185"/>' +
      '<path d="M9 7a5 5 0 0 1 10 0" fill="none" stroke="#9a3412" stroke-width="2"/>' +
      '</svg>'
    );
  }

  function spoolMiniSVG() {
    return (
      '<svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true">' +
      '<rect x="5" y="7" width="18" height="14" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
      '<line x1="9" y1="7" x2="9" y2="21" stroke="#3b82f6" stroke-width="1.8"/>' +
      '<line x1="14" y1="7" x2="14" y2="21" stroke="#3b82f6" stroke-width="1.8"/>' +
      '<line x1="19" y1="7" x2="19" y2="21" stroke="#3b82f6" stroke-width="1.8"/>' +
      '<path d="M23 14c2 0 3 2 2 5" fill="none" stroke="#1d4ed8" stroke-width="2" stroke-linecap="round"/>' +
      '</svg>'
    );
  }

  function jamJarSVG(isLarge) {
    if (isLarge) {
      return (
        '<svg width="56" height="72" viewBox="0 0 56 72" aria-hidden="true">' +
        '<rect x="13" y="5" width="30" height="10" rx="3" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>' +
        '<rect x="8" y="15" width="40" height="52" rx="10" fill="#fff7ed" stroke="#ea580c" stroke-width="2.5"/>' +
        '<rect x="11" y="26" width="34" height="38" rx="6" fill="#fb7185"/>' +
        '<rect x="15" y="34" width="26" height="20" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>' +
        '<circle cx="28" cy="44" r="5" fill="#e11d48"/>' +
        '<path d="M25 39l3-3 3 3" fill="none" stroke="#16a34a" stroke-width="2" stroke-linecap="round"/>' +
        '</svg>'
      );
    }
    return (
      '<svg width="34" height="44" viewBox="0 0 36 46" aria-hidden="true">' +
      '<rect x="9" y="3" width="18" height="7" rx="2" fill="#38bdf8" stroke="#0369a1" stroke-width="1.8"/>' +
      '<rect x="6" y="10" width="24" height="32" rx="6" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/>' +
      '<rect x="8" y="17" width="20" height="23" rx="4" fill="#fb923c"/>' +
      '<rect x="11" y="22" width="14" height="11" rx="2.5" fill="#ffffff" stroke="#0284c7" stroke-width="1.2"/>' +
      '<circle cx="18" cy="27.5" r="2.8" fill="#ea580c"/>' +
      '</svg>'
    );
  }

  /* =========================================================
   * 1. p128_q3 — P.128 ③ 蔬果汁帶分數倍（一又五分之一 × 3）
   * ======================================================= */
  function renderQ3(sectionEl) {
    ensureStyles();

    var state = {
      count: 1,
      focus: 'all', // 'all' | 'whole' | 'frac'
      showCompare: false
    };

    function draw() {
      var wholeSum = state.count;
      var fracNum = state.count;
      var wholeDim = state.focus === 'frac';
      var fracDim = state.focus === 'whole';
      var wholeHi = state.focus === 'whole';
      var fracHi = state.focus === 'frac';

      var rowsHTML = '';
      for (var b = 1; b <= 3; b++) {
        var isShown = b <= state.count;
        rowsHTML +=
          '<div class="p128-q3-row' + (isShown ? '' : ' ghost') + '">' +
            '<div class="p128-bucket-tag">' + bucketMiniSVG() + '<span>第 ' + b + ' 桶</span></div>' +
            '<div class="p128-unit-zone whole-zone' + (wholeDim ? ' dim' : '') + (wholeHi ? ' hi' : '') + '">' +
              '<div class="p128-whole-bar">1 杯</div>' +
              '<span class="p128-part-val" style="color:#0369a1">' + numHTML('1') + '</span>' +
            '</div>' +
            '<span class="eq-op" style="font-size:20px;color:#64748b">＋</span>' +
            '<div class="p128-unit-zone frac-zone' + (fracDim ? ' dim' : '') + (fracHi ? ' hi' : '') + '">' +
              segBarHTML(1, 5, 'fill-orange') +
              '<span class="p128-part-val" style="color:#c2410c">' + App.fracHTML(1, 5) + '</span>' +
            '</div>' +
          '</div>';
      }

      var combinedVisual = '';
      if (state.count === 3) {
        var cups = '';
        for (var c = 0; c < 3; c++) {
          cups += '<span class="p128-mini-cup">1 杯</span>';
        }
        combinedVisual =
          '<div class="p128-combine-box">' +
            '<span style="font-weight:900;color:#166534;font-size:16px">3 桶合起來：</span>' +
            cups +
            opHTML('＋') +
            '<div style="width:150px">' + segBarHTML(3, 5, 'fill-orange') + '</div>' +
            opHTML('＝') +
            '<span class="p128-inline-math" style="font-size:18px;font-weight:900;color:#166534">' +
              App.mixedHTML(3, 3, 5) + ' 杯' +
            '</span>' +
          '</div>';
      }

      var method1Rows = [
        App.mixedHTML(1, 1, 5) + ' ' + opHTML('×') + ' ' + numHTML(3),
        App.fracHTML(6, 5) + ' ' + opHTML('×') + ' ' + numHTML(3),
        App.fracHTML('6 × 3', 5),
        App.fracHTML(18, 5),
        App.mixedHTML(3, 3, 5)
      ];

      var method2Rows = [
        App.mixedHTML(1, 1, 5) + ' ' + opHTML('×') + ' ' + numHTML(3),
        '<span class="p128-hl-whole">' + numHTML(1) + opHTML('×') + numHTML(3) + '</span> ' + opHTML('＋') + ' <span class="p128-hl-frac">' + App.fracHTML(1, 5) + opHTML('×') + numHTML(3) + '</span>',
        '<span class="p128-hl-whole">' + numHTML(3) + '</span> ' + opHTML('＋') + ' <span class="p128-hl-frac">' + App.fracHTML(3, 5) + '</span>',
        App.mixedHTML(3, 3, 5)
      ];

      sectionEl.innerHTML =
        '<div class="q-box">' +
          '<div class="q-head">' +
            '<div class="q-title">' +
              '<span class="page-tag">課本 P.128 ③</span> ' +
              '一桶蔬果汁要用 ' + App.mixedHTML(1, 1, 5) + ' 杯番茄汁，3 桶蔬果汁要用幾杯番茄汁？' +
            '</div>' +
            App.audioBtnHTML('p128_q3') +
          '</div>' +
        '</div>' +

        '<div class="card p128-stage-card">' +
          '<div class="ctrl-bar">' +
            '<div class="p128-ctrl-group">' +
              '<span class="pill active">目前桶數：' + state.count + ' / 3 桶</span>' +
              '<button type="button" class="btn btn-primary" data-q3="add"' + (state.count >= 3 ? ' disabled' : '') + '>👉 加 1 桶</button>' +
              '<button type="button" class="btn btn-ok" data-q3="all"' + (state.count >= 3 ? ' disabled' : '') + '>✨ 全部展開</button>' +
              '<button type="button" class="btn btn-outline" data-q3="reset"' + (state.count === 1 && state.focus === 'all' ? ' disabled' : '') + '>🔄 重置</button>' +
            '</div>' +
            '<div class="p128-ctrl-group">' +
              '<button type="button" class="btn p128-focus-btn ' + (state.focus === 'all' ? 'btn-warn active' : 'btn-outline') + '" data-focus="all">全部分量</button>' +
              '<button type="button" class="btn p128-focus-btn ' + (state.focus === 'whole' ? 'btn-primary active' : 'btn-outline') + '" data-focus="whole">' +
                '<span class="p128-inline-math"><span class="p128-dot p128-dot-blue"></span>整數 1' + opHTML('×') + '3</span>' +
              '</button>' +
              '<button type="button" class="btn p128-focus-btn ' + (state.focus === 'frac' ? 'btn-warn active' : 'btn-outline') + '" data-focus="frac">' +
                '<span class="p128-inline-math"><span class="p128-dot p128-dot-orange"></span>分數 ' + App.fracHTML(1, 5) + opHTML('×') + '3</span>' +
              '</button>' +
            '</div>' +
          '</div>' +

          '<div class="p128-q3-grid">' +
            rowsHTML +
            combinedVisual +
          '</div>' +

          '<div class="p128-tally-strip">' +
            '<div class="p128-tally-chip blue">' +
              '<span>整數部分：</span>' +
              numHTML(1) + opHTML('×') + numHTML(state.count) + opHTML('＝') + numHTML(wholeSum) + '<span>杯</span>' +
            '</div>' +
            '<div class="p128-tally-chip orange">' +
              '<span>分數部分：</span>' +
              App.fracHTML(1, 5) + opHTML('×') + numHTML(state.count) + opHTML('＝') + App.fracHTML(fracNum, 5) + '<span>杯</span>' +
            '</div>' +
            '<div class="p128-tally-chip green">' +
              '<span>合計：</span>' +
              App.mixedHTML(wholeSum, fracNum, 5) + '<span>杯</span>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="tb-grid-2">' +
          '<div class="tb-box">' +
            '<div class="p128-box-head">' +
              '<span class="p128-box-title">👦 算法一：先換假分數</span>' +
              '<span class="p128-method-tag">化成假分數再乘</span>' +
            '</div>' +
            '<div class="p128-eq-area">' + eqStepsHTML(method1Rows) + '</div>' +
            '<div class="p128-box-note">' +
              '<span>先把 ' + App.mixedHTML(1, 1, 5) + ' 換成 ' + App.fracHTML(6, 5) + '，6 個 ' + App.fracHTML(1, 5) + ' 的 3 倍是 18 個 ' + App.fracHTML(1, 5) + '。</span>' +
            '</div>' +
          '</div>' +

          '<div class="tb-box">' +
            '<div class="p128-box-head">' +
              '<span class="p128-box-title">👧 算法二：整數和分數分開乘</span>' +
              '<span class="p128-method-tag">分開乘再合起來</span>' +
            '</div>' +
            '<div class="p128-eq-area">' + eqStepsHTML(method2Rows) + '</div>' +
            '<div class="p128-box-note">' +
              '<span>先算整數 ' + numHTML(1) + opHTML('×') + numHTML(3) + ' ＝ 3，再算分數 ' + App.fracHTML(1, 5) + opHTML('×') + numHTML(3) + ' ＝ ' + App.fracHTML(3, 5) + '，最後合起來。</span>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="p128-ans-row">' +
          '<div class="p128-ans-pill">' +
            '<span>答：</span>' + App.mixedHTML(3, 3, 5, 'frac-lg') + '<span>杯</span>' +
          '</div>' +
          '<button type="button" class="btn ' + (state.showCompare ? 'btn-warn active' : 'btn-outline') + '" data-q3="compare">' +
            '💬 說說看：這兩種算法有什麼不同？' +
          '</button>' +
        '</div>' +

        (state.showCompare ? (
          '<div class="p128-talk-panel">' +
            '<div><strong>兩種算法的想法比一比（答案都是 ' + App.mixedHTML(3, 3, 5) + ' 杯）：</strong></div>' +
            '<ul>' +
              '<li><strong>先換假分數：</strong>把 ' + App.mixedHTML(1, 1, 5) + ' 先變成全部都是 ' + App.fracHTML(1, 5) + '（共 ' + App.fracHTML(6, 5) + '），再一次乘以 3，最後換回帶分數。</li>' +
              '<li><strong>整數和分數分開乘：</strong>把「1」和「' + App.fracHTML(1, 5) + '」拆開，各自乘以 3 之後再加在一起，數字比較小、算起來很快！</li>' +
            '</ul>' +
          '</div>'
        ) : '');
    }

    sectionEl.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-q3]');
      if (btn) {
        var act = btn.getAttribute('data-q3');
        if (act === 'add' && state.count < 3) {
          state.count += 1;
          App.playSfx(state.count === 3 ? 'combine' : 'tap');
          draw();
        } else if (act === 'all' && state.count < 3) {
          state.count = 3;
          App.playSfx('combine');
          draw();
        } else if (act === 'reset') {
          state.count = 1;
          state.focus = 'all';
          App.playSfx('tap');
          draw();
        } else if (act === 'compare') {
          state.showCompare = !state.showCompare;
          App.playSfx('tap');
          draw();
        }
        return;
      }

      var focusBtn = e.target.closest('button[data-focus]');
      if (focusBtn) {
        state.focus = focusBtn.getAttribute('data-focus');
        App.playSfx('tap');
        draw();
      }
    });

    draw();
  }

  /* =========================================================
   * 2. p128_q4 — P.128 ④ 綁箱子繩子（四又八分之三 × 5）
   * ======================================================= */
  function renderQ4(sectionEl) {
    ensureStyles();

    var state = {
      bundles: 1,
      focus: 'all' // 'all' | 'whole' | 'frac'
    };

    function draw() {
      var wholeMeters = 4 * state.bundles;
      var fracCount = 3 * state.bundles;
      var wholeDim = state.focus === 'frac';
      var fracDim = state.focus === 'whole';
      var wholeHi = state.focus === 'whole';
      var fracHi = state.focus === 'frac';

      var rowsHTML = '';
      for (var k = 1; k <= 5; k++) {
        var isShown = k <= state.bundles;
        var meterBars = '';
        for (var m = 0; m < 4; m++) {
          meterBars += '<div class="p128-rope-meter">1 公尺</div>';
        }
        rowsHTML +=
          '<div class="p128-rope-row' + (isShown ? '' : ' ghost') + '">' +
            '<div class="p128-bucket-tag">' + spoolMiniSVG() + '<span>第 ' + k + ' 捆</span></div>' +
            '<div class="p128-unit-zone whole-zone' + (wholeDim ? ' dim' : '') + (wholeHi ? ' hi' : '') + '">' +
              '<div class="p128-rope-wholes">' + meterBars + '</div>' +
              '<span class="p128-part-val" style="color:#0369a1">' + numHTML(4) + '</span>' +
            '</div>' +
            '<span class="eq-op" style="font-size:20px;color:#64748b">＋</span>' +
            '<div class="p128-unit-zone frac-zone' + (fracDim ? ' dim' : '') + (fracHi ? ' hi' : '') + '">' +
              segBarHTML(3, 8, 'fill-orange') +
              '<span class="p128-part-val" style="color:#c2410c">' + App.fracHTML(3, 8) + '</span>' +
            '</div>' +
          '</div>';
      }

      var extraWhole = Math.floor(fracCount / 8);
      var remEighths = fracCount % 8;
      var regroupCard = '';
      if (fracCount >= 8) {
        var wholeMetersFromFrac = '';
        for (var w = 0; w < extraWhole; w++) {
          wholeMetersFromFrac +=
            '<div style="width:140px">' + segBarHTML(8, 8, 'fill-teal') + '</div>';
        }
        var remBar = remEighths > 0
          ? '<div style="width:140px">' + segBarHTML(remEighths, 8, 'fill-orange') + '</div>'
          : '';
        regroupCard =
          '<div class="p128-regroup-card">' +
            '<div class="p128-inline-math" style="justify-content:flex-start;flex-wrap:wrap;font-size:16px;font-weight:900;color:#92400e">' +
              '<span>分數段進位重組：</span>' +
              App.fracHTML(fracCount, 8) + '<span>公尺</span>' +
              opHTML('＝') +
              improperToMixedHTML(fracCount, 8) + '<span>公尺</span>' +
              '<span>（滿 8 個 ' + App.fracHTML(1, 8) + ' 就進位成 1 整公尺）</span>' +
            '</div>' +
            '<div class="p128-regroup-bars">' +
              wholeMetersFromFrac +
              (remEighths > 0 ? opHTML('＋') + remBar : '') +
              opHTML('＝') +
              '<span class="p128-inline-math" style="font-size:17px;font-weight:900;color:#065f46">' +
                '總長 ' + App.mixedHTML(wholeMeters + extraWhole, remEighths, 8) + ' 公尺' +
              '</span>' +
            '</div>' +
          '</div>';
      }

      var method1Rows = [
        App.mixedHTML(4, 3, 8) + ' ' + opHTML('×') + ' ' + numHTML(5),
        App.fracHTML(35, 8) + ' ' + opHTML('×') + ' ' + numHTML(5),
        App.fracHTML(175, 8),
        App.mixedHTML(21, 7, 8)
      ];

      var method2Rows = [
        App.mixedHTML(4, 3, 8) + ' ' + opHTML('×') + ' ' + numHTML(5),
        '<span class="p128-hl-whole">' + numHTML(4) + opHTML('×') + numHTML(5) + '</span> ' + opHTML('＋') + ' <span class="p128-hl-frac">' + App.fracHTML(3, 8) + opHTML('×') + numHTML(5) + '</span>',
        '<span class="p128-hl-whole">' + numHTML(20) + '</span> ' + opHTML('＋') + ' <span class="p128-hl-frac">' + App.fracHTML(15, 8) + '</span>',
        '<span class="p128-hl-whole">' + numHTML(20) + '</span> ' + opHTML('＋') + ' <span class="p128-hl-frac">' + App.mixedHTML(1, 7, 8) + '</span>',
        App.mixedHTML(21, 7, 8)
      ];

      sectionEl.innerHTML =
        '<div class="q-box">' +
          '<div class="q-head">' +
            '<div class="q-title">' +
              '<span class="page-tag">課本 P.128 ④</span> ' +
              '一捆繩子長 ' + App.mixedHTML(4, 3, 8) + ' 公尺，綁箱子用掉 5 捆繩子，是用掉幾公尺長的繩子？' +
            '</div>' +
            App.audioBtnHTML('p128_q4') +
          '</div>' +
        '</div>' +

        '<div class="card p128-stage-card">' +
          '<div class="ctrl-bar">' +
            '<div class="p128-ctrl-group">' +
              '<span class="pill active">已展開捆數：' + state.bundles + ' / 5 捆</span>' +
              '<button type="button" class="btn btn-primary" data-q4="add"' + (state.bundles >= 5 ? ' disabled' : '') + '>👉 加 1 捆</button>' +
              '<button type="button" class="btn btn-ok" data-q4="all"' + (state.bundles >= 5 ? ' disabled' : '') + '>✨ 全部展開</button>' +
              '<button type="button" class="btn btn-outline" data-q4="reset"' + (state.bundles === 1 && state.focus === 'all' ? ' disabled' : '') + '>🔄 重置</button>' +
            '</div>' +
            '<div class="p128-ctrl-group">' +
              '<button type="button" class="btn p128-focus-btn ' + (state.focus === 'all' ? 'btn-warn active' : 'btn-outline') + '" data-q4-focus="all">全部分段</button>' +
              '<button type="button" class="btn p128-focus-btn ' + (state.focus === 'whole' ? 'btn-primary active' : 'btn-outline') + '" data-q4-focus="whole">' +
                '<span class="p128-inline-math"><span class="p128-dot p128-dot-blue"></span>整數 4' + opHTML('×') + '5</span>' +
              '</button>' +
              '<button type="button" class="btn p128-focus-btn ' + (state.focus === 'frac' ? 'btn-warn active' : 'btn-outline') + '" data-q4-focus="frac">' +
                '<span class="p128-inline-math"><span class="p128-dot p128-dot-orange"></span>分數 ' + App.fracHTML(3, 8) + opHTML('×') + '5</span>' +
              '</button>' +
            '</div>' +
          '</div>' +

          '<div class="p128-rope-list">' +
            rowsHTML +
            regroupCard +
          '</div>' +

          '<div class="p128-tally-strip">' +
            '<div class="p128-tally-chip blue">' +
              '<span>整數段：</span>' +
              numHTML(4) + opHTML('×') + numHTML(state.bundles) + opHTML('＝') + numHTML(wholeMeters) + '<span>公尺</span>' +
            '</div>' +
            '<div class="p128-tally-chip orange">' +
              '<span>分數段：</span>' +
              App.fracHTML(3, 8) + opHTML('×') + numHTML(state.bundles) + opHTML('＝') + App.fracHTML(fracCount, 8) + '<span>公尺</span>' +
            '</div>' +
            '<div class="p128-tally-chip green">' +
              '<span>合計：</span>' +
              App.mixedHTML(wholeMeters + extraWhole, remEighths, 8) + '<span>公尺</span>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="tb-grid-2">' +
          '<div class="tb-box">' +
            '<div class="p128-box-head">' +
              '<span class="p128-box-title">算法一：先換假分數</span>' +
              '<span class="p128-method-tag">化成假分數再乘</span>' +
            '</div>' +
            '<div class="p128-eq-area">' + eqStepsHTML(method1Rows) + '</div>' +
            '<div class="p128-box-note">' +
              '<span>4 × 8 ＋ 3 ＝ 35，所以 ' + App.mixedHTML(4, 3, 8) + ' ＝ ' + App.fracHTML(35, 8) + '；175 ÷ 8 ＝ 21 餘 7。</span>' +
            '</div>' +
          '</div>' +

          '<div class="tb-box">' +
            '<div class="p128-box-head">' +
              '<span class="p128-box-title">算法二：整數和分數分開乘</span>' +
              '<span class="p128-method-tag">數字較小好計算</span>' +
            '</div>' +
            '<div class="p128-eq-area">' + eqStepsHTML(method2Rows) + '</div>' +
            '<div class="p128-box-note">' +
              '<span>先算 4 × 5 ＝ 20 和 ' + App.fracHTML(3, 8) + ' × 5 ＝ ' + App.fracHTML(15, 8) + '，再把 ' + App.fracHTML(15, 8) + ' 換成 ' + App.mixedHTML(1, 7, 8) + '。</span>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="tb-key-box">' +
          '💡 易錯提醒：整數 4 和分數 ' + App.fracHTML(3, 8) + ' 這兩部分<strong>都要乘以 5</strong>！不可以只把整數乘以 5 而忘了把 ' + App.fracHTML(3, 8) + ' 也乘以 5（不能寫成 ' + App.mixedHTML(20, 3, 8) + ' 喔）。' +
        '</div>' +

        '<div class="p128-ans-row">' +
          '<div class="p128-ans-pill">' +
            '<span>答：</span>' + App.mixedHTML(21, 7, 8, 'frac-lg') + '<span>公尺</span>' +
          '</div>' +
        '</div>';
    }

    sectionEl.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-q4]');
      if (btn) {
        var act = btn.getAttribute('data-q4');
        if (act === 'add' && state.bundles < 5) {
          state.bundles += 1;
          App.playSfx(state.bundles === 5 ? 'combine' : 'tap');
          draw();
        } else if (act === 'all' && state.bundles < 5) {
          state.bundles = 5;
          App.playSfx('combine');
          draw();
        } else if (act === 'reset') {
          state.bundles = 1;
          state.focus = 'all';
          App.playSfx('tap');
          draw();
        }
        return;
      }

      var focusBtn = e.target.closest('button[data-q4-focus]');
      if (focusBtn) {
        state.focus = focusBtn.getAttribute('data-q4-focus');
        App.playSfx('tap');
        draw();
      }
    });

    draw();
  }

  /* =========================================================
   * 3. p128_lit — P.128 素養吧 果醬
   * ======================================================= */
  function renderLit(sectionEl) {
    ensureStyles();

    var state = {
      showRuler: false,
      showThink: false
    };

    function kgTrackHTML(twelfths, fillClass) {
      var blocks = '';
      var rem = twelfths;
      for (var k = 0; k < 3; k++) {
        var cells = '';
        var fillThisBlock = Math.min(12, Math.max(0, rem));
        rem -= fillThisBlock;
        for (var c = 0; c < 12; c++) {
          cells += '<span class="p128-kg-cell ' + (c < fillThisBlock ? fillClass : '') + '"></span>';
        }
        blocks += '<div class="p128-kg-block">' + cells + '</div>';
      }
      return '<div class="p128-ruler-track">' + blocks + '</div>';
    }

    function draw() {
      var smallJars = '';
      for (var s = 0; s < 7; s++) {
        smallJars += jamJarSVG(false);
      }

      var largeJars = '';
      for (var l = 0; l < 2; l++) {
        largeJars += jamJarSVG(true);
      }

      var smallRows = [
        App.fracHTML(3, 12) + ' ' + opHTML('×') + ' ' + numHTML(7),
        App.fracHTML(21, 12),
        App.mixedHTML(1, 9, 12)
      ];

      var largeRows = [
        App.mixedHTML(1, 5, 12) + ' ' + opHTML('×') + ' ' + numHTML(2),
        '<span class="p128-hl-whole">' + numHTML(1) + opHTML('×') + numHTML(2) + '</span> ' + opHTML('＋') + ' <span class="p128-hl-frac">' + App.fracHTML(5, 12) + opHTML('×') + numHTML(2) + '</span>',
        '<span class="p128-hl-whole">' + numHTML(2) + '</span> ' + opHTML('＋') + ' <span class="p128-hl-frac">' + App.fracHTML(10, 12) + '</span>',
        App.mixedHTML(2, 10, 12)
      ];

      sectionEl.innerHTML =
        '<div class="q-box">' +
          '<div class="q-head">' +
            '<div class="q-title">' +
              '<span class="page-tag">課本 P.128 素養吧</span> ' +
              '一個小罐果醬重 ' + App.fracHTML(3, 12) + ' 公斤，一個大罐果醬重 ' + App.mixedHTML(1, 5, 12) + ' 公斤。買 7 個小罐和買 2 個大罐花的錢一樣多，花相同的錢，要買大罐還是小罐，才可以買到比較多的果醬？' +
            '</div>' +
            App.audioBtnHTML('p128_lit') +
          '</div>' +
        '</div>' +

        '<div class="card p128-stage-card">' +
          '<div class="ctrl-bar">' +
            '<span class="pill active">相同花費的兩種買法</span>' +
            '<button type="button" class="btn ' + (state.showRuler ? 'btn-warn active' : 'btn-primary') + '" data-lit="ruler">' +
              (state.showRuler ? '🔄 收合重量條比對' : '⚖️ 重量條比一比') +
            '</button>' +
          '</div>' +

          '<div class="p128-lit-grid">' +
            '<div class="p128-shelf-card small-shelf">' +
              '<div class="p128-shelf-head">' +
                '<span class="p128-shelf-title">買 7 個小罐</span>' +
                '<span class="pill">7 罐</span>' +
              '</div>' +
              '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:6px;padding:6px 0">' + smallJars + '</div>' +
              '<div class="p128-shelf-meta">' +
                '<span>每小罐裡面果醬重</span>' + App.fracHTML(3, 12) + '<span>公斤</span>' +
              '</div>' +
            '</div>' +

            '<div class="p128-shelf-card large-shelf">' +
              '<div class="p128-shelf-head">' +
                '<span class="p128-shelf-title">買 2 個大罐</span>' +
                '<span class="pill">2 罐</span>' +
              '</div>' +
              '<div style="display:flex;justify-content:center;gap:18px;padding:2px 0">' + largeJars + '</div>' +
              '<div class="p128-shelf-meta">' +
                '<span>每大罐裡面果醬重</span>' + App.mixedHTML(1, 5, 12) + '<span>公斤</span>' +
              '</div>' +
            '</div>' +
          '</div>' +

          (state.showRuler ? (
            '<div class="p128-ruler-box">' +
              '<div class="p128-ruler-row">' +
                '<div class="p128-ruler-label" style="color:#0369a1">' +
                  '<span>小罐 × 7：</span>' + App.mixedHTML(1, 9, 12) + ' 公斤' +
                '</div>' +
                kgTrackHTML(21, 'on-small') +
              '</div>' +
              '<div class="p128-ruler-row">' +
                '<div class="p128-ruler-label" style="color:#c2410c">' +
                  '<span>大罐 × 2：</span>' + App.mixedHTML(2, 10, 12) + ' 公斤' +
                '</div>' +
                kgTrackHTML(34, 'on-large') +
              '</div>' +
              '<div class="p128-ruler-axis">' +
                '<span>0 公斤起點</span>' +
                '<div class="p128-axis-marks">' +
                  '<span>1 公斤</span>' +
                  '<span>2 公斤</span>' +
                  '<span>3 公斤</span>' +
                '</div>' +
              '</div>' +
            '</div>'
          ) : '') +
        '</div>' +

        '<div class="tb-grid-2">' +
          '<div class="tb-box">' +
            '<div class="p128-box-head">' +
              '<span class="p128-box-title">小罐總重（7 個）</span>' +
              '<span class="p128-method-tag">7 × ' + App.fracHTML(3, 12) + '</span>' +
            '</div>' +
            '<div class="p128-eq-area">' + eqStepsHTML(smallRows) + '</div>' +
            '<div class="p128-box-note">' +
              '<span>7 個小罐合起來共重 ' + App.mixedHTML(1, 9, 12) + ' 公斤。</span>' +
            '</div>' +
          '</div>' +

          '<div class="tb-box">' +
            '<div class="p128-box-head">' +
              '<span class="p128-box-title">大罐總重（2 個）</span>' +
              '<span class="p128-method-tag">2 × ' + App.mixedHTML(1, 5, 12) + '</span>' +
            '</div>' +
            '<div class="p128-eq-area">' + eqStepsHTML(largeRows) + '</div>' +
            '<div class="p128-box-note">' +
              '<span>2 個大罐合起來共重 ' + App.mixedHTML(2, 10, 12) + ' 公斤。</span>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="p128-cmp-banner">' +
          '<span class="eq-line">' +
            App.mixedHTML(2, 10, 12, 'frac-lg') +
            '<span class="eq-op p128-cmp-gt">＞</span>' +
            App.mixedHTML(1, 9, 12, 'frac-lg') +
          '</span>' +
          '<span>大罐比較重（多了 ' + App.mixedHTML(1, 1, 12) + ' 公斤）</span>' +
        '</div>' +

        '<div class="p128-ans-row">' +
          '<div class="p128-ans-pill">' +
            '<span>答：買大罐</span>' +
          '</div>' +
          '<button type="button" class="btn ' + (state.showThink ? 'btn-warn active' : 'btn-outline') + '" data-lit="think">' +
            '💬 生活想想看' +
          '</button>' +
        '</div>' +

        (state.showThink ? (
          '<div class="p128-talk-panel">' +
            '<div><strong>如果是你去買果醬，你會怎麼選？為什麼？（生活中沒有唯一標準答案喔！）</strong></div>' +
            '<ul>' +
              '<li><strong>單純想買比較多果醬：</strong>花一樣的錢，買 2 個大罐有 ' + App.mixedHTML(2, 10, 12) + ' 公斤，比 7 個小罐多出 ' + App.mixedHTML(1, 1, 12) + ' 公斤，選大罐最划算。</li>' +
              '<li><strong>考慮保存期限與是否吃得完：</strong>如果家裡人數少、怕大罐開瓶後吃不完會發霉過期，選小罐可以每次開一罐，保持新鮮又不浪費。</li>' +
              '<li><strong>考慮攜帶、分享或口味：</strong>小罐比較輕巧，方便帶去露營野餐、分送給親友，或一次買不同口味換著吃！</li>' +
            '</ul>' +
          '</div>'
        ) : '');
    }

    sectionEl.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-lit]');
      if (!btn) return;
      var act = btn.getAttribute('data-lit');
      if (act === 'ruler') {
        state.showRuler = !state.showRuler;
        App.playSfx('tap');
        draw();
      } else if (act === 'think') {
        state.showThink = !state.showThink;
        App.playSfx('tap');
        draw();
      }
    });

    draw();
  }

  /* =========================================================
   * 4. a4_quiz — 🏆 活動 4 挑戰 6 題
   * ======================================================= */
  function renderQuiz(sectionEl) {
    ensureStyles();

    var LETTERS = ['A', 'B', 'C', 'D'];

    var QUESTIONS = [
      {
        audioId: 'a4_quiz_1',
        prompt: '算算看，' + App.fracHTML(2, 9) + ' ' + opHTML('×') + ' 4 ＝（　）',
        visual: '',
        options: [
          App.fracHTML(8, 36),
          App.fracHTML(8, 9),
          App.fracHTML(2, 36),
          App.fracHTML(6, 9)
        ],
        ans: 1,
        steps: [
          App.fracHTML(2, 9) + ' ' + opHTML('×') + ' ' + numHTML(4),
          App.fracHTML('2 × 4', 9),
          App.fracHTML(8, 9)
        ],
        note: '真分數乘以整數時，分母 9 不變，只要把分子 2 乘以 4 就好喔！'
      },
      {
        audioId: 'a4_quiz_2',
        prompt: '做一個千層派要用 ' + App.fracHTML(1, 8) + ' 杯鮮奶，做 5 個千層派要用多少杯？',
        visual:
          '<div class="p128-quiz-visual">' +
            '<span class="pill">1 個千層派 ＝ ' + App.fracHTML(1, 8) + ' 杯</span>' +
            opHTML('×') +
            '<span class="pill active">5 個千層派</span>' +
          '</div>',
        options: [
          App.fracHTML(5, 8) + ' 杯',
          App.fracHTML(5, 40) + ' 杯',
          App.fracHTML(1, 40) + ' 杯',
          App.fracHTML(6, 8) + ' 杯'
        ],
        ans: 0,
        steps: [
          App.fracHTML(1, 8) + ' ' + opHTML('×') + ' ' + numHTML(5),
          App.fracHTML('1 × 5', 8),
          App.fracHTML(5, 8)
        ],
        note: '5 個 ' + App.fracHTML(1, 8) + ' 杯合起來是 ' + App.fracHTML(5, 8) + ' 杯，分母 8 不會變成 40 喔！'
      },
      {
        audioId: 'a4_quiz_3',
        prompt: '每組分 ' + App.fracHTML(7, 5) + ' 包紙卡，6 組一共需要多少包？',
        visual:
          '<div class="p128-quiz-visual">' +
            '<span class="pill">每組 ' + App.fracHTML(7, 5) + ' 包</span>' +
            opHTML('×') +
            '<span class="pill active">共 6 組</span>' +
          '</div>',
        options: [
          App.fracHTML(42, 30) + ' 包',
          App.mixedHTML(7, 2, 5) + ' 包',
          App.mixedHTML(8, 2, 5) + ' 包',
          App.mixedHTML(8, 1, 5) + ' 包'
        ],
        ans: 2,
        steps: [
          App.fracHTML(7, 5) + ' ' + opHTML('×') + ' ' + numHTML(6),
          App.fracHTML('7 × 6', 5),
          App.fracHTML(42, 5),
          App.mixedHTML(8, 2, 5)
        ],
        note: '7 × 6 ＝ 42，再用 42 ÷ 5 ＝ 8 餘 2，所以 ' + App.fracHTML(42, 5) + ' ＝ ' + App.mixedHTML(8, 2, 5) + ' 包！'
      },
      {
        audioId: 'a4_quiz_4',
        prompt: '算算看，' + App.mixedHTML(2, 1, 7) + ' ' + opHTML('×') + ' 3 ＝（　）',
        visual: '',
        options: [
          App.mixedHTML(2, 3, 7),
          App.mixedHTML(6, 1, 7),
          App.fracHTML(45, 21),
          App.mixedHTML(6, 3, 7)
        ],
        ans: 3,
        steps: [
          App.mixedHTML(2, 1, 7) + ' ' + opHTML('×') + ' ' + numHTML(3),
          '<span class="p128-hl-whole">' + numHTML(2) + opHTML('×') + numHTML(3) + '</span> ' + opHTML('＋') + ' <span class="p128-hl-frac">' + App.fracHTML(1, 7) + opHTML('×') + numHTML(3) + '</span>',
          '<span class="p128-hl-whole">' + numHTML(6) + '</span> ' + opHTML('＋') + ' <span class="p128-hl-frac">' + App.fracHTML(3, 7) + '</span>',
          App.mixedHTML(6, 3, 7)
        ],
        note: '帶分數乘以整數時，整數 2 和分數 ' + App.fracHTML(1, 7) + ' 兩部分都要乘以 3！'
      },
      {
        audioId: 'a4_quiz_5',
        prompt: '一包米重 ' + App.mixedHTML(1, 2, 5) + ' 公斤，做壽司用掉 4 包，共用掉多少公斤的米？',
        visual:
          '<div class="p128-quiz-visual">' +
            '<span class="pill">1 包米 ' + App.mixedHTML(1, 2, 5) + ' 公斤</span>' +
            opHTML('×') +
            '<span class="pill active">用掉 4 包</span>' +
          '</div>',
        options: [
          App.mixedHTML(4, 8, 5) + ' 公斤',
          App.mixedHTML(5, 3, 5) + ' 公斤',
          App.mixedHTML(5, 2, 5) + ' 公斤',
          App.mixedHTML(4, 3, 5) + ' 公斤'
        ],
        ans: 1,
        steps: [
          App.mixedHTML(1, 2, 5) + ' ' + opHTML('×') + ' ' + numHTML(4),
          '<span class="p128-hl-whole">' + numHTML(1) + opHTML('×') + numHTML(4) + '</span> ' + opHTML('＋') + ' <span class="p128-hl-frac">' + App.fracHTML(2, 5) + opHTML('×') + numHTML(4) + '</span>',
          '<span class="p128-hl-whole">' + numHTML(4) + '</span> ' + opHTML('＋') + ' <span class="p128-hl-frac">' + App.fracHTML(8, 5) + '</span>',
          '<span class="p128-hl-whole">' + numHTML(4) + '</span> ' + opHTML('＋') + ' <span class="p128-hl-frac">' + App.mixedHTML(1, 3, 5) + '</span>',
          App.mixedHTML(5, 3, 5)
        ],
        note: App.fracHTML(8, 5) + ' 滿 1 公斤多 ' + App.fracHTML(3, 5) + ' 公斤，要換成 ' + App.mixedHTML(1, 3, 5) + '，不能直接寫成 ' + App.mixedHTML(4, 8, 5) + ' 喔！'
      },
      {
        audioId: 'a4_quiz_6',
        prompt: '小筑每天要喝 ' + App.fracHTML(2, 3) + ' 杯鮮奶，一星期有 7 天，共喝了多少杯鮮奶？',
        visual:
          '<div class="p128-quiz-visual">' +
            '<span class="pill">每天 ' + App.fracHTML(2, 3) + ' 杯</span>' +
            opHTML('×') +
            '<span class="pill active">一星期 7 天</span>' +
          '</div>',
        options: [
          App.fracHTML(14, 21) + ' 杯',
          App.mixedHTML(4, 1, 3) + ' 杯',
          App.mixedHTML(4, 2, 3) + ' 杯',
          App.mixedHTML(3, 2, 3) + ' 杯'
        ],
        ans: 2,
        steps: [
          App.fracHTML(2, 3) + ' ' + opHTML('×') + ' ' + numHTML(7),
          App.fracHTML('2 × 7', 3),
          App.fracHTML(14, 3),
          App.mixedHTML(4, 2, 3)
        ],
        note: '2 × 7 ＝ 14，14 ÷ 3 ＝ 4 餘 2，所以是 ' + App.mixedHTML(4, 2, 3) + ' 杯！'
      }
    ];

    var state = {
      idx: 0,
      answers: new Array(QUESTIONS.length).fill(null),
      finished: false
    };

    function countCorrect() {
      var c = 0;
      for (var i = 0; i < QUESTIONS.length; i++) {
        if (state.answers[i] === QUESTIONS[i].ans) c++;
      }
      return c;
    }

    function draw() {
      var score = countCorrect();

      var dotsHTML = '';
      for (var d = 0; d < QUESTIONS.length; d++) {
        var dotCls = 'q-dot';
        if (!state.finished && d === state.idx) dotCls += ' cur';
        if (state.answers[d] !== null) {
          dotCls += state.answers[d] === QUESTIONS[d].ans ? ' right' : ' wrong';
        }
        dotsHTML += '<button type="button" class="' + dotCls + '" data-qdot="' + d + '">' + (d + 1) + '</button>';
      }

      var topHTML =
        '<div class="quiz-top">' +
          '<div class="q-dots">' + dotsHTML + '</div>' +
          '<div class="score-pill">已答對 ' + score + ' / ' + QUESTIONS.length + ' 題</div>' +
        '</div>';

      if (state.finished) {
        var msg = score === QUESTIONS.length
          ? '太厲害了！6 題全對，真分數、假分數和帶分數的整數倍都難不倒你！'
          : (score >= 4
            ? '表現很棒！已經掌握大部分的分數整數倍計算，再看看答錯的那幾題就完美囉！'
            : '很棒的練習！每題都有詳細的算式步驟，再回頭練習一次會更熟練喔！');

        var reviewChips = '';
        for (var r = 0; r < QUESTIONS.length; r++) {
          var ok = state.answers[r] === QUESTIONS[r].ans;
          reviewChips +=
            '<button type="button" class="btn ' + (ok ? 'btn-ok' : 'btn-warn') + '" data-qdot="' + r + '">' +
              '第 ' + (r + 1) + ' 題 ' + (ok ? '✔' : '✘') +
            '</button>';
        }

        sectionEl.innerHTML =
          topHTML +
          '<div class="card p128-summary-card">' +
            '<div style="font-size:48px">🏆</div>' +
            '<div class="p128-summary-score">挑戰完成！答對 ' + score + ' / ' + QUESTIONS.length + ' 題</div>' +
            '<div style="font-size:17px;font-weight:700;color:var(--text);max-width:540px">' + msg + '</div>' +
            '<div class="p128-review-chips">' + reviewChips + '</div>' +
            '<button type="button" class="btn btn-primary" data-quiz="restart" style="margin-top:6px">🔄 再挑戰一次</button>' +
          '</div>';
        return;
      }

      var q = QUESTIONS[state.idx];
      var picked = state.answers[state.idx];
      var isLocked = picked !== null;
      var isRight = picked === q.ans;

      var optsHTML = '';
      for (var o = 0; o < q.options.length; o++) {
        var btnCls = 'opt-btn';
        if (isLocked) {
          if (o === q.ans) btnCls += ' correct';
          else if (o === picked) btnCls += ' wrong';
        }
        optsHTML +=
          '<button type="button" class="' + btnCls + '" data-opt="' + o + '"' + (isLocked ? ' disabled' : '') + '>' +
            '<span class="p128-opt-inner">' +
              '<span class="p128-opt-badge">' + LETTERS[o] + '</span>' +
              '<span class="p128-opt-val">' + q.options[o] + '</span>' +
            '</span>' +
          '</button>';
      }

      var feedbackHTML = '';
      if (isLocked) {
        feedbackHTML =
          '<div class="feedback-box ' + (isRight ? 'ok' : 'wrong') + '">' +
            '<div style="font-size:18px;font-weight:900;margin-bottom:8px">' +
              (isRight ? '🎉 答對了！算式過程：' : '💡 再看清楚喔！正確算法是：') +
            '</div>' +
            '<div class="p128-eq-area">' + eqStepsHTML(q.steps) + '</div>' +
            '<div style="margin-top:8px;font-size:16px;font-weight:800">' + q.note + '</div>' +
          '</div>' +
          '<div class="p128-quiz-footer">' +
            (state.idx < QUESTIONS.length - 1
              ? '<button type="button" class="btn btn-primary" data-quiz="next">下一題 →</button>'
              : '<button type="button" class="btn btn-ok" data-quiz="finish">🏁 查看成績總結</button>') +
          '</div>';
      }

      sectionEl.innerHTML =
        topHTML +
        '<div class="q-box">' +
          '<div class="q-head">' +
            '<div class="q-title">' +
              '<span class="page-tag">第 ' + (state.idx + 1) + ' / ' + QUESTIONS.length + ' 題</span> ' +
              q.prompt +
            '</div>' +
            App.audioBtnHTML(q.audioId) +
          '</div>' +
          q.visual +
        '</div>' +
        '<div class="card">' +
          '<div class="opt-grid">' + optsHTML + '</div>' +
          feedbackHTML +
        '</div>';
    }

    sectionEl.addEventListener('click', function (e) {
      var optBtn = e.target.closest('button[data-opt]');
      if (optBtn) {
        if (state.answers[state.idx] !== null) return;
        var chosen = parseInt(optBtn.getAttribute('data-opt'), 10);
        state.answers[state.idx] = chosen;
        var ok = chosen === QUESTIONS[state.idx].ans;
        App.playSfx(ok ? 'ok' : 'wrong');
        draw();
        return;
      }

      var dotBtn = e.target.closest('button[data-qdot]');
      if (dotBtn) {
        state.idx = parseInt(dotBtn.getAttribute('data-qdot'), 10);
        state.finished = false;
        App.playSfx('tap');
        draw();
        return;
      }

      var quizBtn = e.target.closest('button[data-quiz]');
      if (quizBtn) {
        var act = quizBtn.getAttribute('data-quiz');
        if (act === 'next' && state.idx < QUESTIONS.length - 1) {
          state.idx += 1;
          App.playSfx('tap');
          draw();
        } else if (act === 'finish') {
          state.finished = true;
          App.playSfx('fanfare');
          draw();
        } else if (act === 'restart') {
          state.idx = 0;
          state.answers = new Array(QUESTIONS.length).fill(null);
          state.finished = false;
          App.playSfx('tap');
          draw();
        }
      }
    });

    draw();
  }

  /* =========================================================
   * 註冊四個活動 4 後半分頁
   * ======================================================= */
  App.registerPanel('p128_q3', renderQ3);
  App.registerPanel('p128_q4', renderQ4);
  App.registerPanel('p128_lit', renderLit);
  App.registerPanel('a4_quiz', renderQuiz);
})();
