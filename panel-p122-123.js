(() => {
  'use strict';

  const App = window.FractionApp;
  if (!App) {
    console.error('[panel-p122-123] window.FractionApp 尚未載入');
    return;
  }

  /* ── 注入本模組精簡局部樣式（僅一次） ── */
  function ensureStyles() {
    if (document.getElementById('p122-styles')) return;
    const style = document.createElement('style');
    style.id = 'p122-styles';
    style.textContent = `
      .p122-wrap {
        display: flex;
        flex-direction: column;
        gap: 10px;
        width: 100%;
        max-width: 100%;
      }

      .p122-wrap * {
        box-sizing: border-box;
      }

      .p122-subtabs {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
      }

      .p122-v-visual {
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

      .p122-v-formula {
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

      .p122-pizza-row {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 16px;
      }

      .p122-plate-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        padding: 8px 14px;
        border-radius: 18px;
        border: 2.5px dashed transparent;
        transition: border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
      }

      .p122-plate-wrap.hover-drop {
        border-color: #1d4ed8;
        background: #eff6ff;
        box-shadow: 0 0 0 4px rgba(29, 78, 216, 0.16);
      }

      .p122-plate-wrap.plate-full {
        border-style: solid;
        border-color: #eab308;
        background: linear-gradient(135deg, #fefce8 0%, #fff7ed 100%);
        box-shadow: 0 0 0 4px rgba(234, 179, 8, 0.24);
      }

      .p122-drag-item {
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
        cursor: grab;
      }

      .p122-drag-item:active {
        cursor: grabbing;
      }

      .p122-drag-ghost {
        position: fixed;
        z-index: 9999;
        pointer-events: none;
        transform: translate(-50%, -50%) scale(1.16);
        filter: drop-shadow(0 8px 16px rgba(15, 23, 42, 0.26));
      }

      .p122-eq-area {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 16px;
        font-size: clamp(20px, 2.1vw, 24px);
        font-weight: 900;
        color: #0f172a;
      }

      .p122-eq-r-nowrap {
        flex-wrap: nowrap !important;
      }

      .p122-tb-note {
        font-size: clamp(16.5px, 1.75vw, 19px);
        font-weight: 800;
        line-height: 1.7;
        color: #1e293b;
        text-align: center;
      }

      .p122-ans-pill {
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
        animation: p122Pop 0.2s ease;
      }

      .p122-trans-pill {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        color: #9f1239;
        background: #fff1f2;
        border: 2px dashed #fb7185;
        border-radius: 10px;
        padding: 3px 10px;
        font-size: 14.5px;
        font-weight: 900;
        white-space: nowrap;
        animation: p122Pop 0.2s ease;
      }

      @keyframes p122Pop {
        from { opacity: 0; transform: scale(0.95); }
        to { opacity: 1; transform: scale(1); }
      }

      /* 鮮奶茶刻度杯群組 */
      .p122-cups-stage {
        display: flex;
        align-items: flex-end;
        justify-content: center;
        flex-wrap: wrap;
        gap: 12px;
        width: 100%;
      }

      .p122-cup-box {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 6px;
        padding: 8px 12px;
        border-radius: 14px;
        border: 2.5px dashed #cbd5e1;
        background: #f8fafc;
        transition: border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
      }

      .p122-cup-box.milk {
        border-color: #93c5fd;
        background: #f0f9ff;
      }

      .p122-cup-box.tea {
        border-color: #fdba74;
        background: #fff7ed;
      }

      .p122-cup-box.mix,
      .p122-cup-box.carried {
        border-style: solid;
        border-color: #22c55e;
        background: #f0fdf4;
        box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.2);
      }

      .p122-cup-box.hover-drop {
        border-color: #1d4ed8;
        background: #dbeafe;
        box-shadow: 0 0 0 4px rgba(29, 78, 216, 0.2);
      }

      .p122-cups-inner {
        display: flex;
        align-items: flex-end;
        gap: 6px;
      }

      /* 做做看 3 題卡片與等高填格 */
      .p122-try-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
      }

      .p122-try-card {
        background: #ffffff;
        border: 2px solid var(--border, #c5d7ea);
        border-radius: 14px;
        padding: 10px 12px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
      }

      .p122-try-card.ok {
        border-color: #22c55e;
        background: #f0fdf4;
      }

      .p122-try-card.bad {
        border-color: #ef4444;
        background: #fef2f2;
      }

      .p122-try-eq {
        font-size: 20px;
        font-weight: 900;
      }

      .p122-num-slot {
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

      .p122-num-slot.focused {
        border-color: #1d4ed8;
        background: #dbeafe;
        box-shadow: 0 0 0 3px rgba(29, 78, 216, 0.2);
      }

      .p122-slot-frac {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        vertical-align: middle;
      }

      .p122-slot-bar {
        display: block;
        width: 100%;
        min-width: 48px;
        height: 3px;
        background: #0f172a;
        border-radius: 2px;
        margin: 3px 0;
      }

      /* 觸控數字鍵盤 */
      .p122-keypad {
        background: #f1f5f9;
        border: 2px solid #93c5fd;
        border-radius: 14px;
        padding: 8px 10px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        animation: p122Pop 0.16s ease;
      }

      .p122-keypad-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 14.5px;
        font-weight: 800;
        color: #334155;
      }

      .p122-keypad-grid {
        display: grid;
        grid-template-columns: repeat(6, minmax(0, 1fr));
        gap: 6px;
      }

      .p122-key-btn {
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

      .p122-key-btn:active {
        transform: scale(0.95);
      }

      .p122-key-btn.fn {
        background: #fff1f2;
        border-color: #fda4af;
        color: #9f1239;
        font-size: 15px;
      }

      .p122-key-btn.ok-kp {
        background: #eff6ff;
        border-color: #93c5fd;
        color: #1e40af;
        font-size: 15px;
      }

      .p122-strat-head {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 16.5px;
        font-weight: 900;
        color: #166534;
        padding-bottom: 6px;
        border-bottom: 1.5px solid #c5e1a5;
      }

      @media (max-width: 820px) {
        .p122-try-grid {
          grid-template-columns: minmax(0, 1fr);
        }
      }

      @media (max-width: 600px) {
        .p122-keypad-grid {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }
      }
    `;
    document.head.appendChild(style);
  }

  /* ── SVG 直式分數與帶分數（避免斜線） ── */
  function svgFrac(x, y, num, den, fill = '#0f172a', fontSize = 13) {
    const barW = Math.max(16, Math.max(String(num).length, String(den).length) * 9 + 6);
    return `
      <g transform="translate(${x}, ${y})" text-anchor="middle" font-family="system-ui, -apple-system, sans-serif" font-weight="900" fill="${fill}">
        <text x="0" y="-4" font-size="${fontSize}">${num}</text>
        <line x1="${-barW / 2}" y1="0" x2="${barW / 2}" y2="0" stroke="${fill}" stroke-width="2" stroke-linecap="round"/>
        <text x="0" y="${fontSize + 1}" font-size="${fontSize}">${den}</text>
      </g>
    `;
  }

  function svgMixed(x, y, whole, num, den, fill = '#0f172a', fontSize = 13) {
    return `
      <g transform="translate(${x}, ${y})" font-family="system-ui, -apple-system, sans-serif" font-weight="900" fill="${fill}">
        <text x="-12" y="5" text-anchor="middle" font-size="${fontSize + 4}">${whole}</text>
        ${svgFrac(8, 0, num, den, fill, fontSize)}
      </g>
    `;
  }

  /* ── 單片披薩浮層 SVG（拖曳跟手用） ── */
  function pizzaGhostHTML(isReturn = false) {
    const fill = isReturn ? '#fde047' : '#fdba74';
    const rim = isReturn ? '#d97706' : '#ea580c';
    return `
      <svg viewBox="0 0 70 70" width="66" height="66" aria-hidden="true">
        <path d="M12 58 L35 8 A52 52 0 0 1 62 32 Z" fill="${fill}" stroke="#b45309" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M35 8 A52 52 0 0 1 62 32" fill="none" stroke="${rim}" stroke-width="5.5" stroke-linecap="round"/>
        <circle cx="38" cy="32" r="5" fill="#dc2626"/>
        <circle cx="48" cy="24" r="3" fill="#16a34a"/>
      </svg>
    `;
  }

  /* ── 1/5 液體方塊浮層 SVG（拖曳跟手用） ── */
  function cupBlockGhostHTML() {
    return `
      <svg viewBox="0 0 72 34" width="68" height="32" aria-hidden="true">
        <rect x="2" y="2" width="68" height="30" rx="6" fill="#fb923c" stroke="#c2410c" stroke-width="2.5"/>
        <line x1="8" y1="8" x2="64" y2="8" stroke="#fed7aa" stroke-width="2.5" stroke-linecap="round"/>
      </svg>
    `;
  }

  /* ── 判斷座標是否落入元素邊界（帶 16px 緩衝） ── */
  function isOverElement(el, clientX, clientY, pad = 16) {
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return clientX >= r.left - pad && clientX <= r.right + pad && clientY >= r.top - pad && clientY <= r.bottom + pad;
  }

  /* ── 8 等分可互動披薩 SVG ── */
  function interactivePizzaSVG(side, sliceCount, opts = {}) {
    const count = Math.max(0, Math.min(8, sliceCount));
    const baseCount = opts.baseCount !== undefined ? opts.baseCount : 5;
    const size = opts.size || 144;
    const cx = 80;
    const cy = 80;
    const r = 64;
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
      const isAddedOnLeft = side === 'left' && isLit && i >= baseCount;
      const isDraggable = (side === 'right' && isLit) || isAddedOnLeft;
      const isEmptySlotOnLeft = side === 'left' && !isLit;

      const px = (cx + r * 0.56 * Math.cos(mid)).toFixed(1);
      const py = (cy + r * 0.56 * Math.sin(mid)).toFixed(1);
      const gx = (cx + r * 0.72 * Math.cos(mid + 0.16)).toFixed(1);
      const gy = (cy + r * 0.72 * Math.sin(mid + 0.16)).toFixed(1);

      const sliceFill = !isLit ? '#f8fafc' : (isAddedOnLeft ? '#fdba74' : '#fde047');
      const rimStroke = isAddedOnLeft ? '#ea580c' : '#d97706';

      let attrs = '';
      if (isDraggable) {
        attrs = `class="p122-drag-item" data-pizza-drag="${side}" data-slice-idx="${i}"`;
      } else if (isEmptySlotOnLeft) {
        attrs = `data-pizza-slot="left" style="cursor:pointer;"`;
      }

      paths += `
        <g ${attrs}>
          <path d="M${cx} ${cy} L${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1} Z"
            fill="${sliceFill}"
            stroke="${isLit ? '#b45309' : '#cbd5e1'}"
            stroke-width="${isLit ? '2.2' : '1.6'}"
            stroke-dasharray="${isLit ? 'none' : '4 3'}"
          />
          ${isLit ? `
            <path d="M${x0} ${y0} A${r} ${r} 0 0 1 ${x1} ${y1}" fill="none" stroke="${rimStroke}" stroke-width="5" stroke-linecap="round"/>
            <circle cx="${px}" cy="${py}" r="4.5" fill="#dc2626"/>
            <circle cx="${gx}" cy="${gy}" r="2.6" fill="#16a34a"/>
          ` : ''}
        </g>
      `;
    }

    return `
      <svg viewBox="0 0 160 160" width="${size}" height="${size}" aria-hidden="true">
        <circle cx="${cx}" cy="${cy}" r="${r + 8}" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2"/>
        ${paths}
      </svg>
    `;
  }

  /* ── 5 等分刻度杯 SVG（支援鮮奶空白格目標與紅茶可拖曳格） ── */
  let cupUid = 0;
  function fifthCupSVG(fifths, theme = 'milk', opts = {}) {
    const q = Math.max(0, Math.min(5, fifths));
    const sizeW = opts.w || 74;
    const sizeH = opts.h || 104;
    const uid = `fcup-${++cupUid}`;
    const cupX = 24;
    const cupW = 44;
    const cupY = 10;
    const cupH = 95;
    const segH = cupH / 5;

    const colors = {
      milk: { fill: '#7dd3fc', top: '#e0f2fe', stroke: '#0284c7' },
      tea: { fill: '#fb923c', top: '#fed7aa', stroke: '#c2410c' },
      carried: { fill: '#f59e0b', top: '#fde68a', stroke: '#b45309' },
      mix: { fill: '#f59e0b', top: '#fde68a', stroke: '#b45309' }
    };
    const pal = colors[theme] || colors.milk;

    let cells = '';
    for (let level = 0; level < 5; level++) {
      // level 0 = 最底格，level 4 = 最頂格
      const cy = cupY + cupH - (level + 1) * segH;
      const isFilled = level < q;
      const isTopAddedMilk = opts.interactiveMilk && opts.poured > 0 && level === 4;
      const isMilkEmptyTarget = opts.interactiveMilk && opts.poured === 0 && level === 4;
      const isDraggableTeaCell = opts.interactiveTea && isFilled;

      let attrs = '';
      if (isDraggableTeaCell) {
        attrs = `class="p122-drag-item" data-tea-cell="${level}"`;
      } else if (isTopAddedMilk) {
        attrs = `class="p122-drag-item" data-milk-return="1"`;
      } else if (isMilkEmptyTarget) {
        attrs = `data-milk-target="1" style="cursor:pointer;"`;
      }

      const cellFill = isFilled
        ? (isTopAddedMilk ? '#fb923c' : pal.fill)
        : (isMilkEmptyTarget ? '#eff6ff' : 'transparent');

      cells += `
        <g ${attrs}>
          <rect x="${cupX + 1}" y="${cy + 0.5}" width="${cupW - 2}" height="${segH - 1}"
            fill="${cellFill}"
            stroke="${isMilkEmptyTarget ? '#2563eb' : 'none'}"
            stroke-width="${isMilkEmptyTarget ? '2' : '0'}"
            stroke-dasharray="${isMilkEmptyTarget ? '4 2' : 'none'}"
          />
          ${isFilled && level === q - 1 ? `<line x1="${cupX + 3}" y1="${cy + 2.5}" x2="${cupX + cupW - 3}" y2="${cy + 2.5}" stroke="${isTopAddedMilk ? '#fed7aa' : pal.top}" stroke-width="2.5" stroke-linecap="round"/>` : ''}
        </g>
      `;
    }

    let ticks = '';
    for (let i = 1; i <= 4; i++) {
      const ly = cupY + segH * i;
      ticks += `<line x1="${cupX + 2}" y1="${ly}" x2="${cupX + cupW - 2}" y2="${ly}" stroke="#475569" stroke-width="1.4" stroke-dasharray="3 2" style="pointer-events:none;"/>`;
    }

    return `
      <svg viewBox="0 0 78 116" width="${sizeW}" height="${sizeH}" aria-hidden="true">
        <defs>
          <clipPath id="${uid}">
            <rect x="${cupX}" y="${cupY}" width="${cupW}" height="${cupH}" rx="7"/>
          </clipPath>
        </defs>
        <text x="11" y="${cupY + 6}" text-anchor="middle" font-size="12" font-weight="900" fill="#15803d">1</text>
        ${svgFrac(11, cupY + segH * 4, 1, 5, '#475569', 9.5)}
        <rect x="${cupX}" y="${cupY}" width="${cupW}" height="${cupH}" rx="7" fill="#ffffff" stroke="#475569" stroke-width="2.2"/>
        <g clip-path="url(#${uid})">
          ${cells}
        </g>
        ${ticks}
        <rect x="${cupX}" y="${cupY}" width="${cupW}" height="${cupH}" rx="7" fill="none" stroke="#334155" stroke-width="2.2" style="pointer-events:none;"/>
      </svg>
    `;
  }

  /* ── P.122 ② 雞塊比較線段圖 SVG ── */
  function nuggetsSegmentSVG(showAns) {
    return `
      <svg viewBox="0 0 580 124" width="580" height="124" style="max-width:100%;height:auto;" aria-label="妹妹與爸爸吃雞塊線段圖">
        <text x="18" y="34" font-size="16" font-weight="900" fill="#9a3412">妹妹</text>
        <rect x="74" y="14" width="160" height="30" rx="8" fill="#fed7aa" stroke="#ea580c" stroke-width="2.2"/>
        ${svgFrac(154, 29, 7, 6, '#7c2d12', 12)}
        <text x="176" y="34" font-size="14" font-weight="900" fill="#7c2d12">盒</text>

        <text x="18" y="80" font-size="16" font-weight="900" fill="#1e40af">爸爸</text>
        <rect x="74" y="60" width="160" height="30" rx="8" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>
        ${svgFrac(154, 75, 7, 6, '#1e3a8a', 12)}
        <text x="176" y="80" font-size="14" font-weight="900" fill="#1e3a8a">盒</text>

        <rect x="234" y="60" width="250" height="30" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="5 3"/>
        <text x="328" y="80" font-size="14" font-weight="900" fill="#166534">多</text>
        ${svgFrac(362, 75, 11, 6, '#166534', 12)}
        <text x="386" y="80" font-size="14" font-weight="900" fill="#166534">盒</text>

        <line x1="234" y1="44" x2="234" y2="60" stroke="#94a3b8" stroke-width="2" stroke-dasharray="3 3"/>

        <path d="M74 96 L74 103 L484 103 L484 96" fill="none" stroke="#be123c" stroke-width="2.2"/>
        <rect x="236" y="95" width="86" height="24" rx="8" fill="#ffe4e6" stroke="#fb7185" stroke-width="1.8"/>
        <text x="279" y="112" text-anchor="middle" font-size="15" font-weight="900" fill="#be123c">${showAns ? '3 盒' : '？盒'}</text>
      </svg>
    `;
  }

  /* ── P.123 ④ 優酪乳線段圖 SVG ── */
  function yogurtSegmentSVG(showAns) {
    return `
      <svg viewBox="0 0 580 118" width="580" height="118" style="max-width:100%;height:auto;" aria-label="優酪乳線段圖">
        <path d="M40 36 L40 28 L540 28 L540 36" fill="none" stroke="#be123c" stroke-width="2.2"/>
        <rect x="210" y="6" width="160" height="30" rx="10" fill="#ffe4e6" stroke="#fb7185" stroke-width="2"/>
        ${showAns
          ? `<text x="242" y="26" font-size="14" font-weight="900" fill="#be123c">原來</text>${svgMixed(294, 21, 3, 7, 10, '#be123c', 11.5)}<text x="328" y="26" font-size="14" font-weight="900" fill="#be123c">公升</text>`
          : `<text x="290" y="26" text-anchor="middle" font-size="15" font-weight="900" fill="#be123c">原來有 ？ 公升</text>`}

        <rect x="40" y="50" width="310" height="44" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>
        <text x="128" y="77" font-size="15" font-weight="900" fill="#1e3a8a">喝掉</text>
        ${svgMixed(198, 72, 2, 3, 10, '#1e3a8a', 12)}
        <text x="234" y="77" font-size="15" font-weight="900" fill="#1e3a8a">公升</text>

        <rect x="350" y="50" width="190" height="44" rx="10" fill="#dcfce7" stroke="#16a34a" stroke-width="2.2"/>
        <text x="402" y="77" font-size="15" font-weight="900" fill="#166534">剩下</text>
        ${svgFrac(456, 72, 14, 10, '#166534', 12)}
        <text x="484" y="77" font-size="15" font-weight="900" fill="#166534">公升</text>
      </svg>
    `;
  }

  /* ── 共用觸控數字鍵盤產生器（無被動操作說明文字） ── */
  function renderKeypadHTML(label, targetKey) {
    const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];
    return `
      <div class="p122-keypad">
        <div class="p122-keypad-head">
          <span>填入：<strong>${label}</strong></span>
        </div>
        <div class="p122-keypad-grid">
          ${digits.map((d) => `<button type="button" class="p122-key-btn" data-kp-target="${targetKey}" data-kp-val="${d}">${d}</button>`).join('')}
          <button type="button" class="p122-key-btn fn" data-kp-target="${targetKey}" data-kp-val="back">⌫ 退格</button>
          <button type="button" class="p122-key-btn ok-kp" data-kp-target="${targetKey}" data-kp-val="close">✓ 收起</button>
        </div>
      </div>
    `;
  }

  /* ==========================================================================
   * 分頁 1：p122_add（P.122 ① 逐塊補滿披薩 ｜ ② 雞塊 ｜ 做做看 3 題）
   * ========================================================================== */
  function renderP122Add(sectionEl) {
    ensureStyles();

    const P122_TRY = [
      { id: 'a1', label: '①', n1: 7, d1: 13, n2: 11, d2: 13, isWhole: false, ans: { w: '1', n: '5', d: '13' }, hint: `＝ ${App.fracHTML(18, 13)} ＝ ${App.mixedHTML(1, 5, 13)}` },
      { id: 'a2', label: '②', n1: 13, d1: 14, n2: 15, d2: 14, isWhole: true, ans: { w: '2', n: '', d: '' }, hint: `＝ ${App.fracHTML(28, 14)} ＝ 2` },
      { id: 'a3', label: '③', n1: 16, d1: 9, n2: 10, d2: 9, isWhole: false, ans: { w: '2', n: '8', d: '9' }, hint: `＝ ${App.fracHTML(26, 9)} ＝ ${App.mixedHTML(2, 8, 9)}` }
    ];

    const state = {
      sub: 'q1',
      moved: 0, // 0..3 塊從右盤移補到左盤
      ans2: false,
      tryInputs: {
        a1: { w: '', n: '', d: '' },
        a2: { w: '', n: '', d: '' },
        a3: { w: '', n: '', d: '' }
      },
      tryChecked: { a1: null, a2: null, a3: null },
      activeField: null
    };

    const audioQ1 = App.audioBtnHTML(
      'p122_q1',
      '第一題。八分之五個披薩和八分之六個披薩合起來是幾個披薩？用帶分數表示。',
      '🔊 聽題目'
    );
    const audioQ2 = App.audioBtnHTML(
      'p122_q2',
      '第二題。每盒雞塊有六個，妹妹吃了六分之七盒，爸爸吃的雞塊比妹妹多六分之十一盒，爸爸吃了幾盒雞塊？',
      '🔊 聽題目'
    );

    sectionEl.innerHTML = `
      <div class="p122-wrap">
        <div class="p122-subtabs">
          <button type="button" class="pill active" data-p122-sub="q1">① 披薩</button>
          <button type="button" class="pill" data-p122-sub="q2">② 雞塊</button>
          <button type="button" class="pill" data-p122-sub="try">P.122 做做看 3 題</button>
        </div>
        <div id="p122-add-body" class="p122-wrap"></div>
      </div>
    `;

    const bodyEl = sectionEl.querySelector('#p122-add-body');
    const subBtns = sectionEl.querySelectorAll('[data-p122-sub]');

    subBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        App.playSfx('tap');
        state.sub = btn.dataset.p122Sub;
        state.activeField = null;
        subBtns.forEach((b) => b.classList.toggle('active', b === btn));
        update();
      });
    });

    function movePizza(delta) {
      const next = Math.max(0, Math.min(3, state.moved + delta));
      if (next === state.moved) return;
      state.moved = next;
      App.playSfx(next === 3 ? 'combine' : 'tap');
      if (next === 3) {
        App.showToast('左盤滿 8 塊，合成 1 個完整披薩！', 'ok');
      }
      update();
    }

    function update() {
      if (state.sub === 'q1') {
        const leftSlices = 5 + state.moved;
        const rightSlices = 6 - state.moved;
        const isFull = state.moved === 3;

        let stepFormulaHTML = '';
        if (state.moved === 0) {
          stepFormulaHTML = `
            <span class="eq-l eq-line">${App.fracHTML(5, 8, 'frac-lg')} <span class="eq-op">＋</span> ${App.fracHTML(6, 8, 'frac-lg')}</span>
            <span class="eq-m eq-op">＝</span>
            <span class="eq-r eq-line">${App.fracHTML('？', 8, 'frac-lg')}</span>
          `;
        } else if (!isFull) {
          stepFormulaHTML = `
            <span class="eq-l eq-line">${App.fracHTML(5, 8, 'frac-lg')} <span class="eq-op">＋</span> ${App.fracHTML(6, 8, 'frac-lg')}</span>
            <span class="eq-m eq-op">＝</span>
            <span class="eq-r eq-line">${App.fracHTML(leftSlices, 8, 'frac-lg')} <span class="eq-op">＋</span> ${App.fracHTML(rightSlices, 8, 'frac-lg')}</span>
          `;
        } else {
          stepFormulaHTML = `
            <span class="eq-l eq-line">${App.fracHTML(5, 8, 'frac-lg')} <span class="eq-op">＋</span> ${App.fracHTML(6, 8, 'frac-lg')}</span>
            <span class="eq-m eq-op">＝</span>
            <span class="eq-r eq-line">${App.fracHTML(8, 8, 'frac-lg')} <span class="eq-op">＋</span> ${App.fracHTML(3, 8, 'frac-lg')}</span>

            <span></span>
            <span class="eq-m eq-op">＝</span>
            <span class="eq-r eq-line">${App.fracHTML(11, 8, 'frac-lg')}</span>

            <span></span>
            <span class="eq-m eq-op">＝</span>
            <span class="eq-r eq-line">${App.mixedHTML(1, 3, 8, 'frac-lg')}</span>
          `;
        }

        bodyEl.innerHTML = `
          <div class="q-box">
            <div class="q-head">
              <div class="q-title">
                <span class="page-tag">P.122</span>
                <strong>1</strong> ${App.fracHTML(5, 8)} 個披薩和 ${App.fracHTML(6, 8)} 個披薩合起來是幾個披薩？用帶分數表示。
              </div>
              ${audioQ1}
            </div>
          </div>

          <div class="tb-box">
            <!-- 上方逐塊移動披薩圖形 -->
            <div class="p122-v-visual">
              <div class="p122-pizza-row">
                <div class="p122-plate-wrap ${isFull ? 'plate-full' : ''}" id="p122-pizza-left">
                  ${interactivePizzaSVG('left', leftSlices, { baseCount: 5, size: 138 })}
                  <span class="${isFull ? 'c-whole' : 'c-den'} eq-line" style="font-size:15px;">
                    ${isFull
                      ? `${App.fracHTML(8, 8)} <span class="eq-op">＝</span> 1 個完整披薩`
                      : `${App.fracHTML(leftSlices, 8)} 個`}
                  </span>
                </div>

                <span style="font-size:26px;font-weight:900;color:#475569;">＋</span>

                <div class="p122-plate-wrap" id="p122-pizza-right">
                  ${interactivePizzaSVG('right', rightSlices, { size: 138 })}
                  <span class="c-rem" style="font-size:15px;">
                    ${App.fracHTML(rightSlices, 8)} 個
                  </span>
                </div>
              </div>
              <div class="p122-tb-note">
                ${App.fracHTML(5, 8)} 是 5 個 ${App.fracHTML(1, 8)}，${App.fracHTML(6, 8)} 是 6 個 ${App.fracHTML(1, 8)}，合起來是 11 個 ${App.fracHTML(1, 8)}，是 ${App.fracHTML(11, 8)}。
              </div>
            </div>

            <!-- 正下方算式（.eq-stack 垂直對齊） -->
            <div class="p122-v-formula">
              <div class="p122-eq-area">
                <div class="eq-stack">
                  ${stepFormulaHTML}
                </div>
                ${isFull ? `<span class="p122-ans-pill">答：${App.mixedHTML(1, 3, 8)} 個</span>` : ''}
              </div>
            </div>
          </div>

          <div class="ctrl-bar">
            <div style="font-size:16.5px;font-weight:800;color:#475569;">
              分母都是 8，左盤還差 ${3 - state.moved} 塊滿 1 整個
            </div>
            <div class="btn-group">
              <button type="button" class="btn btn-outline" id="p122-q1-move1" ${isFull ? 'disabled' : ''}>👉 移 1 塊</button>
              <button type="button" class="btn ${isFull ? 'btn-ok' : 'btn-primary'}" id="p122-q1-merge">
                ${isFull ? '✅ 已全部補滿' : '🍕 全部補滿'}
              </button>
              <button type="button" class="btn btn-outline" id="p122-q1-reset">🔄 重置</button>
            </div>
          </div>
        `;

        const leftPlate = bodyEl.querySelector('#p122-pizza-left');
        const rightPlate = bodyEl.querySelector('#p122-pizza-right');

        // 支援 Pointer Events 拖曳與輕觸移動（含無 setPointerCapture 環境降級）
        bodyEl.querySelectorAll('[data-pizza-drag]').forEach((el) => {
          const srcSide = el.dataset.pizzaDrag;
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
                ghost.className = 'p122-drag-ghost';
                ghost.innerHTML = pizzaGhostHTML(srcSide === 'left');
                document.body.appendChild(ghost);
              }
              if (dragging && ghost) {
                ghost.style.left = `${ev.clientX}px`;
                ghost.style.top = `${ev.clientY}px`;
                leftPlate.classList.toggle('hover-drop', srcSide === 'right' && isOverElement(leftPlate, ev.clientX, ev.clientY));
                rightPlate.classList.toggle('hover-drop', srcSide === 'left' && isOverElement(rightPlate, ev.clientX, ev.clientY));
              }
            };

            const cleanup = () => {
              window.removeEventListener('pointermove', onMove);
              window.removeEventListener('pointerup', onUp);
              window.removeEventListener('pointercancel', onCancel);
              leftPlate.classList.remove('hover-drop');
              rightPlate.classList.remove('hover-drop');
              if (ghost) {
                ghost.remove();
                ghost = null;
              }
            };

            const onUp = (ev) => {
              cleanup();
              if (dragging) {
                if (srcSide === 'right' && isOverElement(leftPlate, ev.clientX, ev.clientY)) {
                  movePizza(1);
                } else if (srcSide === 'left' && isOverElement(rightPlate, ev.clientX, ev.clientY)) {
                  movePizza(-1);
                }
              } else {
                handledTap = true;
                setTimeout(() => { handledTap = false; }, 60);
                movePizza(srcSide === 'right' ? 1 : -1);
              }
            };

            const onCancel = () => cleanup();

            window.addEventListener('pointermove', onMove);
            window.addEventListener('pointerup', onUp);
            window.addEventListener('pointercancel', onCancel);
          });

          el.addEventListener('click', () => {
            if (handledTap) return;
            movePizza(srcSide === 'right' ? 1 : -1);
          });
        });

        // 左盤空位輕觸也可補入 1 塊
        bodyEl.querySelectorAll('[data-pizza-slot="left"]').forEach((slot) => {
          slot.addEventListener('click', () => movePizza(1));
        });

        bodyEl.querySelector('#p122-q1-move1').addEventListener('click', () => movePizza(1));
        bodyEl.querySelector('#p122-q1-merge').addEventListener('click', () => {
          if (state.moved === 3) return;
          state.moved = 3;
          App.playSfx('combine');
          App.showToast('左盤滿 8 塊，合成 1 個完整披薩！', 'ok');
          update();
        });
        bodyEl.querySelector('#p122-q1-reset').addEventListener('click', () => {
          state.moved = 0;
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
                <span class="page-tag">P.122</span>
                <strong>2</strong> 每盒雞塊有 6 個，妹妹吃了 ${App.fracHTML(7, 6)} 盒，爸爸吃的雞塊比妹妹多 ${App.fracHTML(11, 6)} 盒，爸爸吃了幾盒雞塊？
              </div>
              ${audioQ2}
            </div>
          </div>

          <div class="tb-box">
            <div class="p122-v-visual">
              ${nuggetsSegmentSVG(state.ans2)}
            </div>

            <div class="p122-v-formula">
              <div class="p122-eq-area">
                <div class="eq-stack">
                  <span class="eq-l eq-line">${App.fracHTML(7, 6, 'frac-lg')} <span class="eq-op">＋</span> ${App.fracHTML(11, 6, 'frac-lg')}</span>
                  <span class="eq-m eq-op">＝</span>
                  <span class="eq-r eq-line">${App.fracHTML(state.ans2 ? 18 : '？', 6, 'frac-lg')}</span>
                  ${state.ans2 ? `
                    <span></span>
                    <span class="eq-m eq-op">＝</span>
                    <span class="eq-r eq-line"><span class="c-whole">3</span></span>
                  ` : ''}
                </div>
                ${state.ans2 ? '<span class="p122-ans-pill">答：3 盒</span>' : ''}
              </div>
            </div>
          </div>

          <div class="ctrl-bar">
            <div style="font-size:16.5px;font-weight:800;color:#475569;">
              爸爸吃的比妹妹多 ${App.fracHTML(11, 6)} 盒 → 用<strong>加法</strong>計算
            </div>
            <div class="btn-group">
              <button type="button" class="btn ${state.ans2 ? 'btn-ok' : 'btn-warn'}" id="p122-q2-ans">
                ${state.ans2 ? '✅ 已顯示解答' : '👀 看解答'}
              </button>
              <button type="button" class="btn btn-outline" id="p122-q2-reset">🔄 重置</button>
            </div>
          </div>
        `;

        bodyEl.querySelector('#p122-q2-ans').addEventListener('click', () => {
          state.ans2 = !state.ans2;
          App.playSfx(state.ans2 ? 'ok' : 'tap');
          update();
        });
        bodyEl.querySelector('#p122-q2-reset').addEventListener('click', () => {
          state.ans2 = false;
          App.playSfx('tap');
          update();
        });
        return;
      }

      // P.122 做做看 3 題
      const fieldNames = { w: '整數', n: '分子', d: '分母' };
      const activeMeta = state.activeField ? state.activeField.split(':') : null;
      const activeLabel = activeMeta
        ? `${P122_TRY.find((x) => x.id === activeMeta[0]).label} 的${fieldNames[activeMeta[1]]}`
        : '';

      bodyEl.innerHTML = `
        <div class="q-box">
          <div class="q-head">
            <div class="q-title">
              <span class="page-tag">P.122</span>
              <span class="page-tag" style="background:#dcfce7;border-color:#86efac;color:#166534;">做做看</span>
              算算看，答案是假分數時換成帶分數或整數。
            </div>
            <div class="btn-group">
              <button type="button" class="btn btn-primary" id="p122-try-check">✅ 檢查</button>
              <button type="button" class="btn btn-warn" id="p122-try-ans">👀 看解答</button>
              <button type="button" class="btn btn-outline" id="p122-try-clear">🔄 清除</button>
            </div>
          </div>
        </div>

        <div class="p122-try-grid">
          ${P122_TRY.map((item) => {
            const inp = state.tryInputs[item.id];
            const st = state.tryChecked[item.id];
            const cardCls = st === true ? 'ok' : (st === false ? 'bad' : '');
            const slotHTML = (fKey, placeholder) => {
              const key = `${item.id}:${fKey}`;
              const foc = state.activeField === key ? 'focused' : '';
              return `<button type="button" class="p122-num-slot ${foc}" data-p122-field="${key}">${inp[fKey] || placeholder}</button>`;
            };

            return `
              <div class="p122-try-card ${cardCls}">
                <div class="p122-try-eq eq-line">
                  <span class="page-tag">${item.label}</span>
                  ${App.fracHTML(item.n1, item.d1)}
                  <span class="eq-op">＋</span>
                  ${App.fracHTML(item.n2, item.d2)}
                  <span class="eq-op">＝</span>
                  ${item.isWhole ? slotHTML('w', '整數') : `
                    <span class="mixed" style="gap:4px;">
                      ${slotHTML('w', '整')}
                      <span class="p122-slot-frac">
                        ${slotHTML('n', '子')}
                        <span class="p122-slot-bar"></span>
                        ${slotHTML('d', '母')}
                      </span>
                    </span>
                  `}
                </div>
                ${st !== null ? `
                  <div class="eq-line" style="font-size:15.5px;font-weight:900;color:${st ? '#15803d' : '#be123c'};">
                    <span>${st ? '✅ 正確' : '❌ 再試試'}</span>
                    <span>（${item.hint}）</span>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        ${state.activeField ? renderKeypadHTML(activeLabel, state.activeField) : ''}
      `;

      bodyEl.querySelectorAll('[data-p122-field]').forEach((btn) => {
        btn.addEventListener('click', () => {
          App.playSfx('tap');
          state.activeField = btn.dataset.p122Field;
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

      bodyEl.querySelector('#p122-try-check').addEventListener('click', () => {
        let allOk = true;
        P122_TRY.forEach((item) => {
          const inp = state.tryInputs[item.id];
          const ok = item.isWhole
            ? inp.w.trim() === item.ans.w
            : (inp.w.trim() === item.ans.w && inp.n.trim() === item.ans.n && inp.d.trim() === item.ans.d);
          state.tryChecked[item.id] = ok;
          if (!ok) allOk = false;
        });
        state.activeField = null;
        App.playSfx(allOk ? 'fanfare' : 'wrong');
        App.showToast(allOk ? 'P.122 做做看 3 題全部答對！' : '部分題目再檢查一下喔！', allOk ? 'ok' : 'warn');
        update();
      });

      bodyEl.querySelector('#p122-try-ans').addEventListener('click', () => {
        P122_TRY.forEach((item) => {
          state.tryInputs[item.id] = { ...item.ans };
          state.tryChecked[item.id] = true;
        });
        state.activeField = null;
        App.playSfx('ok');
        update();
      });

      bodyEl.querySelector('#p122-try-clear').addEventListener('click', () => {
        P122_TRY.forEach((item) => {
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
   * 分頁 2：p123_q3（P.123 ③ 鮮奶茶：逐格倒進 1/5 補滿進位）
   * ========================================================================== */
  function renderP123Q3(sectionEl) {
    ensureStyles();

    const state = {
      poured: 0, // 0=未倒進（4/5 ＋ 3/5）, 1=倒進 1 格（5/5＝第4整杯 ＋ 2/5）
      allMerged: false,
      step: 0 // 0=拆開, 1=3+7/5, 2=3 7/5(過渡記法), 3=4 2/5
    };

    const qAudio = App.audioBtnHTML(
      'p123_q3',
      '第三題。把一又五分之四杯的鮮奶和二又五分之三杯的紅茶混合成鮮奶茶，鮮奶茶有幾杯？',
      '🔊 聽題目'
    );

    sectionEl.innerHTML = `
      <div class="p122-wrap">
        <div class="q-box">
          <div class="q-head">
            <div class="q-title">
              <span class="page-tag">P.123</span>
              <strong>3</strong> 把 ${App.mixedHTML(1, 4, 5)} 杯的鮮奶和 ${App.mixedHTML(2, 3, 5)} 杯的紅茶混合成鮮奶茶，鮮奶茶有幾杯？
            </div>
            ${qAudio}
          </div>
        </div>
        <div id="p123-q3-body" class="p122-wrap"></div>
      </div>
    `;

    const bodyEl = sectionEl.querySelector('#p123-q3-body');

    function pourOneCell(targetVal) {
      const next = targetVal !== undefined ? targetVal : (state.poured === 0 ? 1 : 0);
      if (next === state.poured) return;
      state.poured = next;
      if (next === 1) {
        state.step = 3;
        App.playSfx('combine');
        App.showToast('鮮奶散杯補滿成第 4 整杯！', 'ok');
      } else {
        state.allMerged = false;
        state.step = 0;
        App.playSfx('tap');
      }
      update();
    }

    function update() {
      const s = state.step;
      const milkLoose = 4 + state.poured; // 4 或 5
      const teaLoose = 3 - state.poured;  // 3 或 2
      const wholeCount = 3 + state.poured; // 3 → 4

      let visualHTML = '';
      if (!state.allMerged) {
        visualHTML = `
          <div class="p122-cups-stage">
            <div class="p122-cup-box ${state.poured === 1 ? 'carried' : 'milk'}" id="p123-milk-box">
              <div class="p122-cups-inner">
                ${fifthCupSVG(5, 'milk', { w: 66, h: 96 })}
                ${fifthCupSVG(milkLoose, state.poured === 1 ? 'carried' : 'milk', { w: 66, h: 96, interactiveMilk: true, poured: state.poured })}
              </div>
              <span class="${state.poured === 1 ? 'c-whole' : 'c-den'} eq-line" style="font-size:15px;">
                ${state.poured === 1
                  ? `補滿變第 4 整杯（${App.fracHTML(5, 5)} <span class="eq-op">＝</span> 1）`
                  : `鮮奶 ${App.mixedHTML(1, 4, 5)} 杯`}
              </span>
            </div>

            <span style="font-size:26px;font-weight:900;color:#475569;">＋</span>

            <div class="p122-cup-box tea" id="p123-tea-box">
              <div class="p122-cups-inner">
                ${fifthCupSVG(5, 'tea', { w: 66, h: 96 })}
                ${fifthCupSVG(5, 'tea', { w: 66, h: 96 })}
                ${fifthCupSVG(teaLoose, 'tea', { w: 66, h: 96, interactiveTea: true, poured: state.poured })}
              </div>
              <span class="c-whole" style="font-size:15px;">
                ${state.poured === 1
                  ? `紅茶剩 2 整杯又 ${App.fracHTML(2, 5)} 杯`
                  : `紅茶 ${App.mixedHTML(2, 3, 5)} 杯`}
              </span>
            </div>

            ${state.poured === 1 ? `
              <span style="font-size:24px;font-weight:900;color:#475569;">＝</span>
              <span class="p122-ans-pill" style="font-size:19px;">
                整數 3 → ${wholeCount} 杯，合起來 ${App.mixedHTML(4, 2, 5)} 杯
              </span>
            ` : ''}
          </div>
        `;
      } else {
        visualHTML = `
          <div class="p122-cups-stage">
            <div class="p122-cup-box mix">
              <div class="p122-cups-inner">
                ${fifthCupSVG(5, 'milk', { w: 56, h: 82 })}
                ${fifthCupSVG(5, 'tea', { w: 56, h: 82 })}
                ${fifthCupSVG(5, 'tea', { w: 56, h: 82 })}
                ${fifthCupSVG(5, 'carried', { w: 56, h: 82 })}
              </div>
              <span class="c-whole" style="font-size:14.5px;">1 杯 ＋ 2 杯 ＋ 新滿 1 杯 ＝ 4 整杯</span>
            </div>
            <span style="font-size:24px;font-weight:900;">＋</span>
            <div class="p122-cup-box mix">
              <div class="p122-cups-inner">
                ${fifthCupSVG(2, 'tea', { w: 56, h: 82 })}
              </div>
              <span class="c-rem" style="font-size:14.5px;">
                剩下 ${App.fracHTML(2, 5)} 杯
              </span>
            </div>
            <span style="font-size:24px;font-weight:900;">＝</span>
            <span class="p122-ans-pill" style="font-size:20px;">合體 ${App.mixedHTML(4, 2, 5)} 杯</span>
          </div>
        `;
      }

      bodyEl.innerHTML = `
        <div class="tb-box">
          <!-- 上方 5 等分刻度杯（支援逐格倒進 1/5） -->
          <div class="p122-v-visual">
            ${visualHTML}
          </div>

          <!-- 正下方漸進垂直對齊算式（.eq-stack） -->
          <div class="p122-v-formula">
            <div class="p122-eq-area">
              <div class="eq-stack">
                <span class="eq-l eq-line">${App.mixedHTML(1, 4, 5)} <span class="eq-op">＋</span> ${App.mixedHTML(2, 3, 5)}</span>
                <span class="eq-m eq-op">＝</span>
                <span class="eq-r eq-line p122-eq-r-nowrap">(1 <span class="eq-op">＋</span> 2) <span class="eq-op">＋</span> (${App.fracHTML(4, 5)} <span class="eq-op">＋</span> ${App.fracHTML(3, 5)})</span>

                ${s >= 1 ? `
                  <span></span>
                  <span class="eq-m eq-op">＝</span>
                  <span class="eq-r eq-line p122-eq-r-nowrap">3 <span class="eq-op">＋</span> ${App.fracHTML(7, 5)}</span>
                ` : ''}

                ${s >= 2 ? `
                  <span></span>
                  <span class="eq-m eq-op">＝</span>
                  <span class="eq-r eq-line p122-eq-r-nowrap">
                    ${App.mixedHTML(3, 7, 5)}
                    <span class="p122-trans-pill">過渡記法！最後答案不能寫成 ${App.mixedHTML(3, 7, 5)}</span>
                  </span>
                ` : ''}

                ${s >= 3 ? `
                  <span></span>
                  <span class="eq-m eq-op">＝</span>
                  <span class="eq-r eq-line p122-eq-r-nowrap">
                    ${App.mixedHTML(4, 2, 5)}
                    <span class="p122-ans-pill">答：${App.mixedHTML(4, 2, 5)} 杯</span>
                  </span>
                ` : ''}
              </div>
            </div>
          </div>
        </div>

        <div class="ctrl-bar">
          <div style="font-size:16px;font-weight:800;color:#475569;">
            整數加整數、分數加分數，補滿 ${App.fracHTML(5, 5)} 再進位
          </div>
          <div class="btn-group">
            <button type="button" class="btn btn-outline" id="p123-q3-pour1" ${state.poured === 1 ? 'disabled' : ''}>🫗 倒 1 格</button>
            <button type="button" class="btn ${state.allMerged ? 'btn-ok' : 'btn-primary'}" id="p123-q3-merge">
              ${state.allMerged ? '✅ 已全部合併' : '🧋 全部合併'}
            </button>
            <button type="button" class="btn btn-outline" id="p123-q3-next" ${s >= 3 ? 'disabled' : ''}>👉 下一步</button>
            <button type="button" class="btn btn-outline" id="p123-q3-reset">🔄 重置</button>
          </div>
        </div>
      `;

      const milkBox = bodyEl.querySelector('#p123-milk-box');
      const teaBox = bodyEl.querySelector('#p123-tea-box');

      // 紅茶散杯 1/5 格：拖曳到鮮奶散杯 或 輕觸倒 1 格
      bodyEl.querySelectorAll('[data-tea-cell]').forEach((cell) => {
        let handledTap = false;
        cell.addEventListener('pointerdown', (e) => {
          if (e.button && e.button !== 0) return;
          e.preventDefault();
          try { cell.setPointerCapture(e.pointerId); } catch (_) {}
          const startX = e.clientX;
          const startY = e.clientY;
          let dragging = false;
          let ghost = null;

          const onMove = (ev) => {
            const dist = Math.hypot(ev.clientX - startX, ev.clientY - startY);
            if (!dragging && dist > 5) {
              dragging = true;
              ghost = document.createElement('div');
              ghost.className = 'p122-drag-ghost';
              ghost.innerHTML = cupBlockGhostHTML();
              document.body.appendChild(ghost);
            }
            if (dragging && ghost) {
              ghost.style.left = `${ev.clientX}px`;
              ghost.style.top = `${ev.clientY}px`;
              if (milkBox) milkBox.classList.toggle('hover-drop', isOverElement(milkBox, ev.clientX, ev.clientY));
            }
          };

          const cleanup = () => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            window.removeEventListener('pointercancel', onCancel);
            if (milkBox) milkBox.classList.remove('hover-drop');
            if (ghost) {
              ghost.remove();
              ghost = null;
            }
          };

          const onUp = (ev) => {
            cleanup();
            if (dragging) {
              if (milkBox && isOverElement(milkBox, ev.clientX, ev.clientY)) {
                pourOneCell(1);
              }
            } else {
              handledTap = true;
              setTimeout(() => { handledTap = false; }, 60);
              pourOneCell(1);
            }
          };

          const onCancel = () => cleanup();

          window.addEventListener('pointermove', onMove);
          window.addEventListener('pointerup', onUp);
          window.addEventListener('pointercancel', onCancel);
        });

        cell.addEventListener('click', () => {
          if (handledTap) return;
          pourOneCell(1);
        });
      });

      // 鮮奶空位或新補滿格輕觸／拖回
      bodyEl.querySelectorAll('[data-milk-target]').forEach((t) => {
        t.addEventListener('click', () => pourOneCell(1));
      });
      bodyEl.querySelectorAll('[data-milk-return]').forEach((ret) => {
        let handledTap = false;
        ret.addEventListener('pointerdown', (e) => {
          if (e.button && e.button !== 0) return;
          e.preventDefault();
          try { ret.setPointerCapture(e.pointerId); } catch (_) {}
          const startX = e.clientX;
          const startY = e.clientY;
          let dragging = false;
          let ghost = null;

          const onMove = (ev) => {
            const dist = Math.hypot(ev.clientX - startX, ev.clientY - startY);
            if (!dragging && dist > 5) {
              dragging = true;
              ghost = document.createElement('div');
              ghost.className = 'p122-drag-ghost';
              ghost.innerHTML = cupBlockGhostHTML();
              document.body.appendChild(ghost);
            }
            if (dragging && ghost) {
              ghost.style.left = `${ev.clientX}px`;
              ghost.style.top = `${ev.clientY}px`;
              if (teaBox) teaBox.classList.toggle('hover-drop', isOverElement(teaBox, ev.clientX, ev.clientY));
            }
          };

          const cleanup = () => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            window.removeEventListener('pointercancel', onCancel);
            if (teaBox) teaBox.classList.remove('hover-drop');
            if (ghost) {
              ghost.remove();
              ghost = null;
            }
          };

          const onUp = (ev) => {
            cleanup();
            if (dragging) {
              if (teaBox && isOverElement(teaBox, ev.clientX, ev.clientY)) {
                pourOneCell(0);
              }
            } else {
              handledTap = true;
              setTimeout(() => { handledTap = false; }, 60);
              pourOneCell(0);
            }
          };

          const onCancel = () => cleanup();

          window.addEventListener('pointermove', onMove);
          window.addEventListener('pointerup', onUp);
          window.addEventListener('pointercancel', onCancel);
        });
        ret.addEventListener('click', () => {
          if (handledTap) return;
          pourOneCell(0);
        });
      });

      bodyEl.querySelector('#p123-q3-pour1').addEventListener('click', () => pourOneCell(1));

      bodyEl.querySelector('#p123-q3-merge').addEventListener('click', () => {
        state.poured = 1;
        state.allMerged = true;
        state.step = 3;
        App.playSfx('combine');
        update();
      });

      bodyEl.querySelector('#p123-q3-next').addEventListener('click', () => {
        if (state.step >= 3) return;
        state.step += 1;
        if (state.step === 3) {
          state.poured = 1;
          App.playSfx('ok');
        } else {
          App.playSfx('tap');
        }
        update();
      });

      bodyEl.querySelector('#p123-q3-reset').addEventListener('click', () => {
        state.poured = 0;
        state.allMerged = false;
        state.step = 0;
        App.playSfx('tap');
        update();
      });
    }

    update();
  }

  /* ==========================================================================
   * 分頁 3：p123_q4（P.123 ④ 優酪乳雙策略 ｜ P.123 做做看 3 題）
   * ========================================================================== */
  function renderP123Q4(sectionEl) {
    ensureStyles();

    const P123_TRY = [
      { id: 'b1', label: '①', leftHTML: `${App.mixedHTML(1, 5, 6)} <span class="eq-op">＋</span> ${App.mixedHTML(1, 1, 6)}`, isWhole: true, ans: { w: '3', n: '', d: '' }, hint: `＝ ${App.mixedHTML(2, 6, 6)} ＝ 3` },
      { id: 'b2', label: '②', leftHTML: `${App.fracHTML(24, 7)} <span class="eq-op">＋</span> ${App.mixedHTML(2, 3, 7)}`, isWhole: false, ans: { w: '5', n: '6', d: '7' }, hint: `＝ ${App.mixedHTML(3, 3, 7)} ＋ ${App.mixedHTML(2, 3, 7)} ＝ ${App.mixedHTML(5, 6, 7)}` },
      { id: 'b3', label: '③', leftHTML: `${App.mixedHTML(3, 9, 11)} <span class="eq-op">＋</span> 8`, isWhole: false, ans: { w: '11', n: '9', d: '11' }, hint: `＝ ${App.mixedHTML(11, 9, 11)}` }
    ];

    const state = {
      sub: 'q4',
      expanded: false,
      tryInputs: {
        b1: { w: '', n: '', d: '' },
        b2: { w: '', n: '', d: '' },
        b3: { w: '', n: '', d: '' }
      },
      tryChecked: { b1: null, b2: null, b3: null },
      activeField: null
    };

    const qAudio = App.audioBtnHTML(
      'p123_q4',
      '第四題。爸爸買了一些優酪乳，全家總共喝掉二又十分之三公升的優酪乳後，還剩下十分之十四公升，爸爸買了幾公升的優酪乳？',
      '🔊 聽題目'
    );

    sectionEl.innerHTML = `
      <div class="p122-wrap">
        <div class="p122-subtabs">
          <button type="button" class="pill active" data-p123-sub="q4">④ 優酪乳</button>
          <button type="button" class="pill" data-p123-sub="try">P.123 做做看 3 題</button>
        </div>
        <div id="p123-q4-body" class="p122-wrap"></div>
      </div>
    `;

    const bodyEl = sectionEl.querySelector('#p123-q4-body');
    const subBtns = sectionEl.querySelectorAll('[data-p123-sub]');

    subBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        App.playSfx('tap');
        state.sub = btn.dataset.p123Sub;
        state.activeField = null;
        subBtns.forEach((b) => b.classList.toggle('active', b === btn));
        update();
      });
    });

    function update() {
      if (state.sub === 'q4') {
        bodyEl.innerHTML = `
          <div class="q-box">
            <div class="q-head">
              <div class="q-title">
                <span class="page-tag">P.123</span>
                <strong>4</strong> 爸爸買了一些優酪乳，全家總共喝掉 ${App.mixedHTML(2, 3, 10)} 公升的優酪乳後，還剩下 ${App.fracHTML(14, 10)} 公升，爸爸買了幾公升的優酪乳？
              </div>
              ${qAudio}
            </div>
          </div>

          <div class="p122-v-visual">
            ${yogurtSegmentSVG(state.expanded)}
          </div>

          <div class="tb-grid-2">
            <div class="tb-box">
              <div class="p122-strat-head">👦 我先換成假分數，再計算。</div>
              <div class="p122-v-formula" style="border-color:#c5e1a5;">
                <div class="eq-stack" style="font-size:19px;font-weight:900;">
                  <span class="eq-l eq-line">${App.mixedHTML(2, 3, 10)} <span class="eq-op">＋</span> ${App.fracHTML(14, 10)}</span>
                  <span class="eq-m eq-op">＝</span>
                  <span class="eq-r eq-line">${App.fracHTML(23, 10)} <span class="eq-op">＋</span> ${App.fracHTML(14, 10)}</span>

                  ${state.expanded ? `
                    <span></span>
                    <span class="eq-m eq-op">＝</span>
                    <span class="eq-r eq-line">${App.fracHTML(37, 10)}</span>

                    <span></span>
                    <span class="eq-m eq-op">＝</span>
                    <span class="eq-r eq-line">${App.mixedHTML(3, 7, 10)}</span>
                  ` : ''}
                </div>
              </div>
            </div>

            <div class="tb-box">
              <div class="p122-strat-head">👧 我先換成帶分數，再計算。</div>
              <div class="p122-v-formula" style="border-color:#c5e1a5;">
                <div class="eq-stack" style="font-size:19px;font-weight:900;">
                  <span class="eq-l eq-line">${App.mixedHTML(2, 3, 10)} <span class="eq-op">＋</span> ${App.fracHTML(14, 10)}</span>
                  <span class="eq-m eq-op">＝</span>
                  <span class="eq-r eq-line">${App.mixedHTML(2, 3, 10)} <span class="eq-op">＋</span> ${App.mixedHTML(1, 4, 10)}</span>

                  ${state.expanded ? `
                    <span></span>
                    <span class="eq-m eq-op">＝</span>
                    <span class="eq-r eq-line">${App.mixedHTML(3, 7, 10)}</span>
                  ` : ''}
                </div>
              </div>
            </div>
          </div>

          <div class="ctrl-bar">
            <div style="display:flex;align-items:center;flex-wrap:wrap;gap:10px;font-size:17px;font-weight:800;color:#475569;">
              <span>兩種換法算出來的結果都一樣！</span>
              ${state.expanded ? `<span class="p122-ans-pill">答：${App.mixedHTML(3, 7, 10)} 公升</span>` : ''}
            </div>
            <div class="btn-group">
              <button type="button" class="btn ${state.expanded ? 'btn-ok' : 'btn-primary'}" id="p123-q4-expand">
                ${state.expanded ? '✅ 已展開雙策略' : '✨ 全部展開'}
              </button>
              <button type="button" class="btn btn-outline" id="p123-q4-reset">🔄 重置</button>
            </div>
          </div>
        `;

        bodyEl.querySelector('#p123-q4-expand').addEventListener('click', () => {
          state.expanded = true;
          App.playSfx('ok');
          update();
        });
        bodyEl.querySelector('#p123-q4-reset').addEventListener('click', () => {
          state.expanded = false;
          App.playSfx('tap');
          update();
        });
        return;
      }

      const fieldNames = { w: '整數', n: '分子', d: '分母' };
      const activeMeta = state.activeField ? state.activeField.split(':') : null;
      const activeLabel = activeMeta
        ? `${P123_TRY.find((x) => x.id === activeMeta[0]).label} 的${fieldNames[activeMeta[1]]}`
        : '';

      bodyEl.innerHTML = `
        <div class="q-box">
          <div class="q-head">
            <div class="q-title">
              <span class="page-tag">P.123</span>
              <span class="page-tag" style="background:#dcfce7;border-color:#86efac;color:#166534;">做做看</span>
              算算看，把答案記成最簡整數或帶分數。
            </div>
            <div class="btn-group">
              <button type="button" class="btn btn-primary" id="p123-try-check">✅ 檢查</button>
              <button type="button" class="btn btn-warn" id="p123-try-ans">👀 看解答</button>
              <button type="button" class="btn btn-outline" id="p123-try-clear">🔄 清除</button>
            </div>
          </div>
        </div>

        <div class="p122-try-grid">
          ${P123_TRY.map((item) => {
            const inp = state.tryInputs[item.id];
            const st = state.tryChecked[item.id];
            const cardCls = st === true ? 'ok' : (st === false ? 'bad' : '');
            const slotHTML = (fKey, placeholder) => {
              const key = `${item.id}:${fKey}`;
              const foc = state.activeField === key ? 'focused' : '';
              return `<button type="button" class="p122-num-slot ${foc}" data-p123-field="${key}">${inp[fKey] || placeholder}</button>`;
            };

            return `
              <div class="p122-try-card ${cardCls}">
                <div class="p122-try-eq eq-line">
                  <span class="page-tag">${item.label}</span>
                  ${item.leftHTML}
                  <span class="eq-op">＝</span>
                  ${item.isWhole ? slotHTML('w', '整數') : `
                    <span class="mixed" style="gap:4px;">
                      ${slotHTML('w', '整')}
                      <span class="p122-slot-frac">
                        ${slotHTML('n', '子')}
                        <span class="p122-slot-bar"></span>
                        ${slotHTML('d', '母')}
                      </span>
                    </span>
                  `}
                </div>
                ${st !== null ? `
                  <div class="eq-line" style="font-size:15.5px;font-weight:900;color:${st ? '#15803d' : '#be123c'};">
                    <span>${st ? '✅ 正確' : '❌ 再試試'}</span>
                    <span>（${item.hint}）</span>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        ${state.activeField ? renderKeypadHTML(activeLabel, state.activeField) : ''}
      `;

      bodyEl.querySelectorAll('[data-p123-field]').forEach((btn) => {
        btn.addEventListener('click', () => {
          App.playSfx('tap');
          state.activeField = btn.dataset.p123Field;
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

      bodyEl.querySelector('#p123-try-check').addEventListener('click', () => {
        let allOk = true;
        P123_TRY.forEach((item) => {
          const inp = state.tryInputs[item.id];
          const ok = item.isWhole
            ? inp.w.trim() === item.ans.w
            : (inp.w.trim() === item.ans.w && inp.n.trim() === item.ans.n && inp.d.trim() === item.ans.d);
          state.tryChecked[item.id] = ok;
          if (!ok) allOk = false;
        });
        state.activeField = null;
        App.playSfx(allOk ? 'fanfare' : 'wrong');
        App.showToast(allOk ? 'P.123 做做看 3 題全部答對！' : '部分題目再檢查一下喔！', allOk ? 'ok' : 'warn');
        update();
      });

      bodyEl.querySelector('#p123-try-ans').addEventListener('click', () => {
        P123_TRY.forEach((item) => {
          state.tryInputs[item.id] = { ...item.ans };
          state.tryChecked[item.id] = true;
        });
        state.activeField = null;
        App.playSfx('ok');
        update();
      });

      bodyEl.querySelector('#p123-try-clear').addEventListener('click', () => {
        P123_TRY.forEach((item) => {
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

  /* ── 註冊 P.122–123 共 3 個分頁模組 ── */
  App.registerPanel('p122_add', renderP122Add);
  App.registerPanel('p123_q3', renderP123Q3);
  App.registerPanel('p123_q4', renderP123Q4);
})();
