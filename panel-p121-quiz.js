(() => {
  "use strict";

  const STYLE_ID = "p121-styles";

  function getApp() {
    return window.FractionApp || {};
  }

  function fracHTML(num, den, extraClass = "") {
    const app = getApp();
    if (typeof app.fracHTML === "function") {
      return app.fracHTML(num, den, extraClass);
    }
    return `<span class="frac ${extraClass}"><span class="f-num">${num}</span><span class="f-bar"></span><span class="f-den">${den}</span></span>`;
  }

  function mixedHTML(whole, num, den, extraClass = "") {
    const app = getApp();
    if (typeof app.mixedHTML === "function") {
      return app.mixedHTML(whole, num, den, extraClass);
    }
    return `<span class="mixed ${extraClass}"><span class="m-whole">${whole}</span>${fracHTML(num, den)}</span>`;
  }

  function audioBtnHTML(audioId, fallbackText, label = "🔊 聽題目") {
    const app = getApp();
    if (typeof app.audioBtnHTML === "function") {
      return app.audioBtnHTML(audioId, fallbackText, label);
    }
    return `<button type="button" class="audio-btn" data-audio-id="${audioId}" data-fallback-text="${fallbackText}" aria-pressed="false">${label}</button>`;
  }

  function playSfx(type) {
    const app = getApp();
    if (typeof app.playSfx === "function") {
      app.playSfx(type);
    }
  }

  function injectStyles() {
    if (typeof document === "undefined" || !document.head) return;
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      /* =========================================================
       * P.121 ④ 粉蠟筆、⑤ 繩子與做做看、活動 2 挑戰 局部樣式
       * ======================================================= */
      .p121-head-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 10px;
      }

      .p121-head-left {
        flex: 1 1 280px;
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        font-size: clamp(18.5px, 1.95vw, 23px);
        font-weight: 900;
        line-height: 1.65;
        color: var(--text);
      }

      .p121-num-circle {
        width: 34px;
        height: 34px;
        border-radius: 50%;
        background: #5c9e31;
        color: #ffffff;
        font-size: 20px;
        font-weight: 900;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .p121-subtabs {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
      }

      /* ④ 粉蠟筆：上下並列（圖形在上 → 分數對照在下） */
      .p121-crayon-stage {
        background: var(--surface);
        border: 2px solid var(--border);
        border-radius: 18px;
        padding: 12px 16px;
        box-shadow: var(--shadow);
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .p121-person-card {
        background: #fffdf9;
        border: 2px solid #e2e8f0;
        border-radius: 14px;
        padding: 10px 14px;
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .p121-person-top {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 12px;
      }

      .p121-person-pill {
        min-width: 68px;
        padding: 6px 14px;
        border-radius: 999px;
        background: #fef3c7;
        border: 2px solid #f59e0b;
        color: #92400e;
        font-size: 18px;
        font-weight: 900;
        text-align: center;
        flex-shrink: 0;
      }

      .p121-person-pill.sis {
        background: #fce7f3;
        border-color: #f472b6;
        color: #9d174d;
      }

      .p121-crayon-svg {
        flex: 1 1 320px;
        min-width: 0;
      }

      .p121-crayon-svg svg {
        width: 100%;
        max-width: 560px;
        height: auto;
        display: block;
      }

      .p121-person-eq {
        display: flex;
        align-items: center;
        justify-content: flex-start;
        flex-wrap: wrap;
        gap: 8px;
        padding: 6px 12px;
        border-radius: 12px;
        background: #eef8e6;
        border: 1.5px solid #c5e1a5;
        font-size: clamp(19px, 1.9vw, 22px);
        font-weight: 900;
        color: #0f172a;
      }

      .p121-dotted-sep {
        border: none;
        border-top: 2.5px dotted #f59e0b;
        margin: 0;
      }

      .p121-ans-strip {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 12px;
        padding: 10px 16px;
        border-radius: 14px;
        background: #fff1f2;
        border: 2px solid #fda4af;
        color: #9f1239;
        font-size: clamp(19px, 1.9vw, 23px);
        font-weight: 900;
      }

      /* ⑤ 紅繩與藍繩 */
      .p121-rope-svg-box {
        background: #fffdf9;
        border: 2px solid #e2e8f0;
        border-radius: 14px;
        padding: 8px 12px;
        display: flex;
        justify-content: center;
      }

      .p121-rope-svg-box svg {
        width: 100%;
        max-width: 780px;
        height: auto;
        display: block;
      }

      .p121-strat-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px;
      }

      .p121-strat-bubble {
        flex: 1 1 200px;
        background: #ffffff;
        border: 2px solid #a7d188;
        border-radius: 14px;
        padding: 8px 12px;
        font-size: 16.5px;
        font-weight: 900;
        color: #14532d;
        line-height: 1.45;
      }

      .p121-steps-box {
        background: #ffffff;
        border: 1.5px solid #d1e7bd;
        border-radius: 12px;
        padding: 10px 14px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 144px;
      }

      .p121-eq-stack {
        font-size: clamp(19px, 1.85vw, 22px);
        font-weight: 900;
        color: #1e293b;
        justify-content: center;
      }

      .p121-final-txt {
        color: #dc2626;
      }

      .p121-whole-num {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
        font-weight: 900;
      }

      .p121-mul-note {
        font-size: 13px;
        font-weight: 900;
        color: #c2410c;
        background: #fff7ed;
        border: 1.5px solid #fdba74;
        border-radius: 8px;
        padding: 2px 8px;
        white-space: nowrap;
        line-height: 1.35;
      }

      .p121-step-placeholder {
        font-size: 15.5px;
        font-weight: 800;
        color: #64748b;
        text-align: center;
      }

      /* P.121 做做看 4 題 */
      .p121-try-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
      }

      .p121-cmp-card {
        background: var(--surface);
        border: 2px solid var(--border);
        border-radius: 16px;
        padding: 12px 14px;
        box-shadow: var(--shadow-sm);
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
      }

      .p121-cmp-card.ok {
        border-color: #22c55e;
        background: #f0fdf4;
      }

      .p121-cmp-card.bad {
        border-color: #f87171;
        background: #fff1f2;
      }

      .p121-cmp-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 10px;
      }

      .p121-cmp-expr {
        font-size: clamp(20px, 2.1vw, 25px);
        font-weight: 900;
        color: #0f172a;
        justify-content: flex-start;
      }

      .p121-subnum {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: #fef3c7;
        border: 2px solid #f59e0b;
        color: #92400e;
        font-size: 15px;
        font-weight: 900;
        flex-shrink: 0;
      }

      .p121-sym-box {
        min-width: 50px;
        height: 48px;
        padding: 4px 10px;
        border-radius: 12px;
        border: 2.5px solid #2563eb;
        background: #ffffff;
        color: #dc2626;
        font-size: 24px;
        font-weight: 900;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
      }

      .p121-sym-box.empty {
        border-style: dashed;
        border-color: #94a3b8;
        color: #64748b;
        font-size: 18px;
      }

      .p121-sym-picks {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }

      .p121-sym-btn {
        min-width: 48px;
        min-height: 48px;
        padding: 4px 10px;
        border-radius: 12px;
        border: 2px solid var(--border);
        background: var(--surface-soft);
        color: #1e293b;
        font-size: 20px;
        font-weight: 900;
        cursor: pointer;
      }

      .p121-sym-btn.active {
        background: var(--primary);
        border-color: var(--primary-dark);
        color: #ffffff;
      }

      .p121-cmp-hint {
        font-size: 15.5px;
        font-weight: 800;
        line-height: 1.65;
        color: #334155;
        padding: 6px 10px;
        border-radius: 10px;
        background: rgba(255, 255, 255, 0.85);
        border: 1.5px solid #cbd5e1;
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 4px;
      }

      .p121-try-badge {
        display: inline-flex;
        align-items: center;
        padding: 4px 14px;
        border-radius: 999px;
        background: #65a30d;
        color: #ffffff;
        font-size: 16.5px;
        font-weight: 900;
      }

      /* 挑戰 6 題 */
      .p121-opt-letter {
        width: 34px;
        height: 34px;
        border-radius: 10px;
        background: #e2e8f0;
        color: #334155;
        font-size: 16px;
        font-weight: 900;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }

      .opt-btn.correct .p121-opt-letter {
        background: var(--ok);
        color: #ffffff;
      }

      .opt-btn.wrong .p121-opt-letter {
        background: var(--red);
        color: #ffffff;
      }

      .p121-quiz-footer {
        margin-top: 8px;
        padding-top: 10px;
        border-top: 2px solid #e2e8f0;
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px;
      }

      .p121-summary-card {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 14px;
        padding: 18px 14px;
      }

      .p121-summary-badge {
        padding: 10px 22px;
        border-radius: 999px;
        background: #fef3c7;
        border: 3px solid #f59e0b;
        color: #92400e;
        font-size: 24px;
        font-weight: 900;
      }

      .p121-summary-msg {
        font-size: 19.5px;
        font-weight: 900;
        line-height: 1.6;
        color: #1e3a8a;
        max-width: 660px;
      }

      .p121-summary-list {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 8px;
      }

      @media (max-width: 860px) {
        .p121-strat-grid {
          grid-template-columns: minmax(0, 1fr);
        }
      }

      @media (max-width: 780px) {
        .p121-try-grid {
          grid-template-columns: minmax(0, 1fr);
        }
      }
    `;
    document.head.appendChild(style);
  }

  /* =========================================================
   * 1. 分頁 p121_q4：課本 P.121 ④ 粉蠟筆比大小
   * ======================================================= */
  const CRAYON_COLORS = [
    "#ef4444",
    "#f97316",
    "#facc15",
    "#84cc16",
    "#22c55e",
    "#14b8a6",
    "#06b6d4",
    "#3b82f6",
    "#6366f1",
    "#a855f7",
    "#ec4899",
    "#78350f",
  ];

  function drawCrayonStick(x, y, color) {
    return `
      <g>
        <rect x="${x}" y="${y}" width="8.5" height="38" rx="2.5" fill="${color}" stroke="#334155" stroke-width="0.9"/>
        <rect x="${x + 1}" y="${y + 7}" width="6.5" height="22" fill="rgba(255,255,255,0.22)"/>
        <polygon points="${x + 1.5},${y} ${x + 4.25},${y - 5} ${x + 7},${y}" fill="${color}" stroke="#334155" stroke-width="0.8"/>
      </g>
    `;
  }

  function drawCrayonBox(x, y) {
    let sticks = "";
    for (let i = 0; i < 12; i++) {
      sticks += drawCrayonStick(x + 9 + i * 11, y + 12, CRAYON_COLORS[i]);
    }
    return `
      <g>
        <rect x="${x}" y="${y}" width="148" height="58" rx="9" fill="#ccfbf1" stroke="#0d9488" stroke-width="2.2"/>
        <rect x="${x + 4}" y="${y + 4}" width="140" height="50" rx="6" fill="#ffffff" stroke="#99f6e4" stroke-width="1.4"/>
        ${sticks}
      </g>
    `;
  }

  function buildCrayonRowSVG(fullBoxes, looseCount, highlightWhole, ariaLabel) {
    let items = "";
    for (let b = 0; b < fullBoxes; b++) {
      items += drawCrayonBox(12 + b * 160, 26);
    }

    const looseStartX = 18 + fullBoxes * 160;
    for (let k = 0; k < looseCount; k++) {
      items += drawCrayonStick(looseStartX + k * 14, 38, CRAYON_COLORS[k]);
    }

    let highlight = "";
    if (highlightWhole) {
      const w = fullBoxes * 160 - 4;
      highlight = `
        <rect x="6" y="20" width="${w}" height="70" rx="12" fill="none" stroke="#dc2626" stroke-width="3" stroke-dasharray="7 5"/>
        <rect x="${6 + w / 2 - 44}" y="2" width="88" height="22" rx="11" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
        <text x="${6 + w / 2}" y="17.5" text-anchor="middle" font-size="13.5" font-weight="900" fill="#991b1b">${fullBoxes} 整盒</text>
      `;
    }

    return `
      <svg viewBox="0 0 364 96" role="img" aria-label="${ariaLabel}">
        ${items}
        ${highlight}
      </svg>
    `;
  }

  function renderP121Q4(sectionEl) {
    const state = {
      compareWhole: false,
      showAns: false,
    };

    function render() {
      sectionEl.innerHTML = `
        <section class="q-box">
          <div class="p121-head-row">
            <div class="p121-head-left">
              <span class="page-tag">P.121</span>
              <span class="p121-num-circle">4</span>
              <span>
                一盒粉蠟筆有 <span class="kw">12 枝</span>。哥哥有 ${mixedHTML(1, 11, 12)} 盒粉蠟筆，妹妹有 ${mixedHTML(2, 1, 12)} 盒粉蠟筆，誰的粉蠟筆比較多？
              </span>
            </div>
            ${audioBtnHTML(
              "p121_q4",
              "第四題。一盒粉蠟筆有十二枝。哥哥有一又十二分之十一盒粉蠟筆，妹妹有二又十二分之一盒粉蠟筆，誰的粉蠟筆比較多？",
              "🔊 聽題目"
            )}
          </div>
        </section>

        <section class="p121-crayon-stage">
          <div class="p121-person-card">
            <div class="p121-person-top">
              <span class="p121-person-pill">哥哥</span>
              <div class="p121-crayon-svg">
                ${buildCrayonRowSVG(1, 11, state.compareWhole, "哥哥有 1 整盒又 11 枝粉蠟筆")}
              </div>
            </div>
            <div class="p121-person-eq">
              <span class="eq-line">
                <span class="c-whole">1 整盒</span>
                <span class="eq-op">＋</span>
                <span class="c-rem">11 枝</span>
                <span class="eq-op">＝</span>
                ${mixedHTML(1, 11, 12)}
                <span>盒</span>
              </span>
            </div>
          </div>

          <hr class="p121-dotted-sep" />

          <div class="p121-person-card">
            <div class="p121-person-top">
              <span class="p121-person-pill sis">妹妹</span>
              <div class="p121-crayon-svg">
                ${buildCrayonRowSVG(2, 1, state.compareWhole, "妹妹有 2 整盒又 1 枝粉蠟筆")}
              </div>
            </div>
            <div class="p121-person-eq">
              <span class="eq-line">
                <span class="c-whole">2 整盒</span>
                <span class="eq-op">＋</span>
                <span class="c-rem">1 枝</span>
                <span class="eq-op">＝</span>
                ${mixedHTML(2, 1, 12)}
                <span>盒</span>
              </span>
            </div>
          </div>

          ${
            state.compareWhole
              ? `
                <div class="feedback-box info">
                  💡 先比較整盒的粉蠟筆：妹妹有 <span class="c-whole">2 整盒</span>，哥哥只有 <span class="c-whole">1 整盒</span>，2 盒比 1 盒多，所以不用再看散裝就知道誰比較多！
                </div>
              `
              : ""
          }

          ${
            state.showAns
              ? `
                <div class="p121-ans-strip">
                  <span class="eq-line">
                    ${mixedHTML(2, 1, 12, "frac-lg")}
                    <span class="eq-op">＞</span>
                    ${mixedHTML(1, 11, 12, "frac-lg")}
                  </span>
                  <span>答：妹妹的粉蠟筆比較多</span>
                </div>
              `
              : ""
          }
        </section>

        <div class="ctrl-bar">
          <span style="font-size:16px;font-weight:800;color:#475569;">
            同分母帶分數比大小：先比較整數部分，再比分數部分。
          </span>
          <div class="btn-group">
            <button type="button" class="btn btn-warn ${state.compareWhole ? "active" : ""}" data-q4-act="whole">
              👀 先比較整盒
            </button>
            <button type="button" class="btn btn-ok ${state.showAns ? "active" : ""}" data-q4-act="ans">
              ✅ 看解答
            </button>
            <button type="button" class="btn btn-outline" data-q4-act="reset">🔄 重置</button>
          </div>
        </div>
      `;
    }

    sectionEl.addEventListener("click", (e) => {
      const actBtn = e.target.closest("[data-q4-act]");
      if (!actBtn) return;
      const act = actBtn.getAttribute("data-q4-act");
      if (act === "whole") {
        state.compareWhole = !state.compareWhole;
        playSfx("tap");
        render();
      } else if (act === "ans") {
        state.showAns = true;
        state.compareWhole = true;
        playSfx("ok");
        render();
      } else if (act === "reset") {
        state.compareWhole = false;
        state.showAns = false;
        playSfx("tap");
        render();
      }
    });

    render();
  }

  /* =========================================================
   * 2. 分頁 p121_q5：課本 P.121 ⑤ 繩子比大小 ＋ 做做看 4 題
   * ======================================================= */
  function buildRopesSVG() {
    const ox = 86;
    const unitW = 200;
    const stepW = unitW / 8;

    let ticks = "";
    for (let i = 0; i <= 24; i++) {
      const x = ox + i * stepW;
      const isWhole = i % 8 === 0;
      const yTop = isWhole ? 20 : 30;
      const yBot = 110;
      ticks += `<line x1="${x}" y1="${yTop}" x2="${x}" y2="${yBot}" stroke="${isWhole ? "#334155" : "#cbd5e1"}" stroke-width="${isWhole ? 2.2 : 1.2}" stroke-dasharray="${isWhole ? "4 3" : "none"}"/>`;
      if (isWhole) {
        const m = i / 8;
        ticks += `<text x="${x}" y="16" text-anchor="middle" font-size="13" font-weight="900" fill="#334155">${m} 公尺</text>`;
      }
    }

    const redSegs = Array.from({ length: 21 }, (_, i) => {
      const x = ox + i * stepW;
      return `<rect x="${x}" y="36" width="${stepW}" height="24" fill="#fca5a5" stroke="#dc2626" stroke-width="1.4"/>`;
    }).join("");

    const blueSegs = Array.from({ length: 19 }, (_, i) => {
      const x = ox + i * stepW;
      return `<rect x="${x}" y="76" width="${stepW}" height="24" fill="#93c5fd" stroke="#2563eb" stroke-width="1.4"/>`;
    }).join("");

    return `
      <svg viewBox="0 0 720 122" role="img" aria-label="紅繩長 2 又 8 分之 5 公尺，藍繩長 8 分之 19 公尺">
        ${ticks}
        <text x="12" y="54" font-size="16" font-weight="900" fill="#b91c1c">紅繩</text>
        ${redSegs}
        <text x="${ox + 21 * stepW + 10}" y="54" font-size="15.5" font-weight="900" fill="#b91c1c">21 格</text>
        <text x="12" y="94" font-size="16" font-weight="900" fill="#1d4ed8">藍繩</text>
        ${blueSegs}
        <text x="${ox + 19 * stepW + 10}" y="94" font-size="15.5" font-weight="900" fill="#1d4ed8">19 格</text>
      </svg>
    `;
  }

  function renderP121Q5(sectionEl) {
    const TRY_ITEMS = [
      {
        id: "t1",
        num: "1",
        leftHTML: fracHTML(21, 11),
        rightHTML: fracHTML(15, 11),
        ans: "＞",
        hintHTML: `分母都是 11，直接比分子：21 ＞ 15，所以 <span class="eq-line">${fracHTML(21, 11)} <span class="eq-op">＞</span> ${fracHTML(15, 11)}</span>。`,
      },
      {
        id: "t2",
        num: "2",
        leftHTML: mixedHTML(3, 2, 5),
        rightHTML: mixedHTML(4, 1, 5),
        ans: "＜",
        hintHTML: `兩個都是帶分數，先比整數：3 ＜ 4，所以 <span class="eq-line">${mixedHTML(3, 2, 5)} <span class="eq-op">＜</span> ${mixedHTML(4, 1, 5)}</span>。`,
      },
      {
        id: "t3",
        num: "3",
        leftHTML: fracHTML(15, 3),
        rightHTML: `<span class="p121-whole-num">3</span>`,
        ans: "＞",
        hintHTML: `換成整數：<span class="eq-line">${fracHTML(15, 3)} <span class="eq-op">＝</span> <span class="p121-whole-num">5</span></span>，5 ＞ 3，所以 <span class="eq-line">${fracHTML(15, 3)} <span class="eq-op">＞</span> <span class="p121-whole-num">3</span></span>。`,
      },
      {
        id: "t4",
        num: "4",
        leftHTML: mixedHTML(5, 2, 3),
        rightHTML: fracHTML(17, 3),
        ans: "＝",
        hintHTML: `換成同一種：<span class="eq-line">${mixedHTML(5, 2, 3)} <span class="eq-op">＝</span> ${fracHTML(17, 3)}</span>（3×5＋2＝17），兩邊一樣大！`,
      },
    ];

    const SYMBOLS = ["＞", "＜", "＝"];

    const state = {
      subTab: "q5", // 'q5' | 'try'
      leftStep: 0, // 0..3
      rightStep: 0, // 0..3
      showAns: false,
      tryVals: { t1: "", t2: "", t3: "", t4: "" },
      tryStatus: {}, // id -> 'ok' | 'bad'
      tryShowHints: false,
    };

    function renderQ5Sub() {
      const leftRows = [
        `
          <span class="eq-l">${mixedHTML(2, 5, 8)}</span>
          <span class="eq-m eq-op">＝</span>
          <span class="eq-r">${fracHTML(21, 8)} <span class="p121-mul-note">1 公尺 8 份 × 2 ＋ 5 ＝ 21 份</span></span>
        `,
        `
          <span class="eq-l">${fracHTML(19, 8)}</span>
          <span class="eq-m eq-op">＜</span>
          <span class="eq-r">${fracHTML(21, 8)}</span>
        `,
        `
          <span class="eq-l p121-final-txt"><span>所以</span> ${fracHTML(19, 8)}</span>
          <span class="eq-m eq-op p121-final-txt">＜</span>
          <span class="eq-r p121-final-txt">${mixedHTML(2, 5, 8)}</span>
        `,
      ];

      const rightRows = [
        `
          <span class="eq-l">${fracHTML(19, 8)}</span>
          <span class="eq-m eq-op">＝</span>
          <span class="eq-r">${mixedHTML(2, 3, 8)}</span>
        `,
        `
          <span class="eq-l">${mixedHTML(2, 3, 8)}</span>
          <span class="eq-m eq-op">＜</span>
          <span class="eq-r">${mixedHTML(2, 5, 8)}</span>
        `,
        `
          <span class="eq-l p121-final-txt"><span>所以</span> ${fracHTML(19, 8)}</span>
          <span class="eq-m eq-op p121-final-txt">＜</span>
          <span class="eq-r p121-final-txt">${mixedHTML(2, 5, 8)}</span>
        `,
      ];

      const renderStack = (rows, count) => {
        if (count === 0) {
          return `<div class="p121-step-placeholder">點擊「👉 下一步」或此框逐步展開推導</div>`;
        }
        return `<div class="eq-stack p121-eq-stack">${rows.slice(0, count).join("")}</div>`;
      };

      return `
        <section class="q-box">
          <div class="p121-head-row">
            <div class="p121-head-left">
              <span class="page-tag">P.121</span>
              <span class="p121-num-circle">5</span>
              <span>
                紅繩長 ${mixedHTML(2, 5, 8)} 公尺，藍繩長 ${fracHTML(19, 8)} 公尺，哪一條比較短？
              </span>
            </div>
            ${audioBtnHTML(
              "p121_q5",
              "第五題。紅繩長二又八分之五公尺，藍繩長八分之十九公尺，哪一條比較短？",
              "🔊 聽題目"
            )}
          </div>

          <div class="p121-rope-svg-box">${buildRopesSVG()}</div>
        </section>

        <div class="tb-grid-2 p121-strat-grid">
          <div class="tb-box">
            <div class="p121-strat-head">
              <div class="p121-strat-bubble">👦 我把帶分數換成假分數，再比較。</div>
              <button type="button" class="btn btn-outline" data-q5-act="step-left">
                👉 下一步 (${state.leftStep}/3)
              </button>
            </div>
            <div class="p121-steps-box" data-q5-act="step-left" style="cursor:pointer;">
              ${renderStack(leftRows, state.leftStep)}
            </div>
          </div>

          <div class="tb-box">
            <div class="p121-strat-head">
              <div class="p121-strat-bubble">👧 我把假分數換成帶分數，再比較。</div>
              <button type="button" class="btn btn-outline" data-q5-act="step-right">
                👉 下一步 (${state.rightStep}/3)
              </button>
            </div>
            <div class="p121-steps-box" data-q5-act="step-right" style="cursor:pointer;">
              ${renderStack(rightRows, state.rightStep)}
            </div>
          </div>
        </div>

        <div class="ctrl-bar">
          <div>
            ${
              state.showAns
                ? `<span class="hl-pink" style="font-size:20px;display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;">答：藍繩比較短（<span class="eq-line">${fracHTML(19, 8)} <span class="eq-op">＜</span> ${mixedHTML(2, 5, 8)}</span>）</span>`
                : `<span style="font-size:16px;font-weight:800;color:#475569;">帶分數和假分數比大小：換成同一種分數再比較！</span>`
            }
          </div>
          <div class="btn-group">
            <button type="button" class="btn btn-ok" data-q5-act="ans">✅ 揭示答案</button>
            <button type="button" class="btn btn-warn" data-q5-act="expand-all">✨ 全部展開</button>
            <button type="button" class="btn btn-outline" data-q5-act="reset">🔄 重置</button>
          </div>
        </div>
      `;
    }

    function renderTrySub() {
      const cardsHTML = TRY_ITEMS.map((item) => {
        const val = state.tryVals[item.id] || "";
        const st = state.tryStatus[item.id] || "";
        const showHint = state.tryShowHints || st !== "";

        return `
          <article class="p121-cmp-card ${st}">
            <div class="p121-cmp-row">
              <div class="p121-cmp-expr eq-line">
                <span class="p121-subnum">${item.num}</span>
                ${item.leftHTML}
                <button
                  type="button"
                  class="p121-sym-box eq-op ${val ? "" : "empty"}"
                  data-cmp-cycle="${item.id}"
                  aria-label="第 ${item.num} 題比較符號，目前 ${val || "空白"}"
                >
                  ${val || "□"}
                </button>
                ${item.rightHTML}
              </div>

              <div class="p121-sym-picks">
                ${SYMBOLS.map(
                  (sym) => `
                    <button
                      type="button"
                      class="p121-sym-btn ${val === sym ? "active" : ""}"
                      data-cmp-id="${item.id}"
                      data-cmp-val="${sym}"
                    >
                      ${sym}
                    </button>
                  `
                ).join("")}
              </div>
            </div>

            ${
              showHint
                ? `<div class="p121-cmp-hint"><span>${st === "ok" ? "✅ 答對了！" : st === "bad" ? "❌ 再想想：" : "💡"}</span> ${item.hintHTML}</div>`
                : ""
            }
          </article>
        `;
      }).join("");

      return `
        <section class="q-box">
          <div class="p121-head-row">
            <div class="p121-head-left">
              <span class="page-tag">P.121</span>
              <span class="p121-try-badge">做做看</span>
              <span>在 □ 裡填入 ＞、＜ 或 ＝。</span>
            </div>
          </div>
        </section>

        <div class="p121-try-grid">${cardsHTML}</div>

        <div class="ctrl-bar">
          <span style="font-size:15.5px;font-weight:800;color:#475569;">
            點選方框或右側「＞」「＜」「＝」符號按鈕填入，再按檢查！
          </span>
          <div class="btn-group">
            <button type="button" class="btn btn-ok" data-try-act="check">✅ 檢查</button>
            <button type="button" class="btn btn-warn" data-try-act="reveal">👀 看解答</button>
            <button type="button" class="btn btn-outline" data-try-act="reset">🔄 重置</button>
          </div>
        </div>
      `;
    }

    function render() {
      sectionEl.innerHTML = `
        <div class="p121-subtabs">
          <button type="button" class="pill ${state.subTab === "q5" ? "active" : ""}" data-q5-tab="q5">
            ⑤ 紅繩與藍繩
          </button>
          <button type="button" class="pill ${state.subTab === "try" ? "active" : ""}" data-q5-tab="try">
            P.121 做做看 4 題
          </button>
        </div>

        ${state.subTab === "q5" ? renderQ5Sub() : renderTrySub()}
      `;
    }

    sectionEl.addEventListener("click", (e) => {
      const tabBtn = e.target.closest("[data-q5-tab]");
      if (tabBtn) {
        const next = tabBtn.getAttribute("data-q5-tab");
        if (next && next !== state.subTab) {
          state.subTab = next;
          playSfx("tap");
          render();
        }
        return;
      }

      const q5Btn = e.target.closest("[data-q5-act]");
      if (q5Btn) {
        const act = q5Btn.getAttribute("data-q5-act");
        if (act === "step-left") {
          state.leftStep = state.leftStep >= 3 ? 0 : state.leftStep + 1;
          playSfx(state.leftStep === 3 ? "ok" : "tap");
          render();
        } else if (act === "step-right") {
          state.rightStep = state.rightStep >= 3 ? 0 : state.rightStep + 1;
          playSfx(state.rightStep === 3 ? "ok" : "tap");
          render();
        } else if (act === "expand-all") {
          state.leftStep = 3;
          state.rightStep = 3;
          state.showAns = true;
          playSfx("combine");
          render();
        } else if (act === "ans") {
          state.showAns = true;
          if (state.leftStep === 0 && state.rightStep === 0) {
            state.leftStep = 3;
            state.rightStep = 3;
          }
          playSfx("ok");
          render();
        } else if (act === "reset") {
          state.leftStep = 0;
          state.rightStep = 0;
          state.showAns = false;
          playSfx("tap");
          render();
        }
        return;
      }

      const cycleBtn = e.target.closest("[data-cmp-cycle]");
      if (cycleBtn) {
        const id = cycleBtn.getAttribute("data-cmp-cycle");
        const cur = state.tryVals[id] || "";
        const idx = SYMBOLS.indexOf(cur);
        state.tryVals[id] = SYMBOLS[(idx + 1) % SYMBOLS.length];
        delete state.tryStatus[id];
        playSfx("tap");
        render();
        return;
      }

      const symBtn = e.target.closest("[data-cmp-id][data-cmp-val]");
      if (symBtn) {
        const id = symBtn.getAttribute("data-cmp-id");
        const val = symBtn.getAttribute("data-cmp-val");
        state.tryVals[id] = val;
        delete state.tryStatus[id];
        playSfx("tap");
        render();
        return;
      }

      const tryBtn = e.target.closest("[data-try-act]");
      if (!tryBtn) return;
      const act = tryBtn.getAttribute("data-try-act");
      if (act === "check") {
        let allFilled = true;
        let allCorrect = true;
        const nextStatus = {};
        TRY_ITEMS.forEach((item) => {
          const val = state.tryVals[item.id] || "";
          if (!val) {
            allFilled = false;
            allCorrect = false;
            nextStatus[item.id] = "bad";
          } else if (val === item.ans) {
            nextStatus[item.id] = "ok";
          } else {
            allCorrect = false;
            nextStatus[item.id] = "bad";
          }
        });
        state.tryStatus = nextStatus;
        state.tryShowHints = true;
        playSfx(allFilled && allCorrect ? "fanfare" : "wrong");
        render();
      } else if (act === "reveal") {
        TRY_ITEMS.forEach((item) => {
          state.tryVals[item.id] = item.ans;
          state.tryStatus[item.id] = "ok";
        });
        state.tryShowHints = true;
        playSfx("combine");
        render();
      } else if (act === "reset") {
        state.tryVals = { t1: "", t2: "", t3: "", t4: "" };
        state.tryStatus = {};
        state.tryShowHints = false;
        playSfx("tap");
        render();
      }
    });

    render();
  }

  /* =========================================================
   * 3. 分頁 a2_quiz：🏆 活動 2 挑戰 6 題
   * ======================================================= */
  function renderA2Quiz(sectionEl) {
    const LETTERS = ["A", "B", "C", "D"];
    const QUESTIONS = [
      {
        audioId: "a2_quiz_1",
        fallbackText: "活動二挑戰第一題。把整數五換成分母是六的假分數，分子應該是多少？",
        titleHTML: "把整數 <span class='kw'>5</span> 換成分母是 <span class='hl-blue'>6</span> 的假分數，分子應該是多少？",
        options: [
          { html: "11", correct: false },
          { html: "30", correct: true },
          { html: "6", correct: false },
          { html: "5", correct: false },
        ],
        explainHTML: `<span class="eq-line"><span>1</span> <span class="eq-op">＝</span> ${fracHTML(6, 6)}</span>，5 是 5 個 ${fracHTML(6, 6)}，6 × 5 ＝ 30，所以 <span class="eq-line"><span>5</span> <span class="eq-op">＝</span> ${fracHTML(30, 6)}</span>，分子應該是 30！`,
      },
      {
        audioId: "a2_quiz_2",
        fallbackText: "活動二挑戰第二題。把帶分數三又五分之二換成假分數，結果是多少？",
        titleHTML: `把帶分數 ${mixedHTML(3, 2, 5)} 換成假分數，結果是多少？`,
        options: [
          { html: fracHTML(11, 5), correct: false },
          { html: fracHTML(17, 5), correct: true },
          { html: fracHTML(32, 5), correct: false },
          { html: fracHTML(10, 5), correct: false },
        ],
        explainHTML: `<span class="eq-line"><span>3</span> <span class="eq-op">＝</span> ${fracHTML(15, 5)}</span>（5 × 3 ＝ 15 個 ${fracHTML(1, 5)}），加上 ${fracHTML(2, 5)} 一共是 17 個 ${fracHTML(1, 5)}，所以是 ${fracHTML(17, 5)}！`,
      },
      {
        audioId: "a2_quiz_3",
        fallbackText: "活動二挑戰第三題。把假分數七分之二十三換成帶分數，哪一個答案是正確的？",
        titleHTML: `把假分數 ${fracHTML(23, 7)} 換成帶分數，哪一個答案是正確的？`,
        options: [
          { html: mixedHTML(2, 3, 7), correct: false },
          { html: mixedHTML(3, 7, 2), correct: false },
          { html: mixedHTML(3, 2, 7), correct: true },
          { html: mixedHTML(4, 1, 7), correct: false },
        ],
        explainHTML: `用分子除以分母：23 ÷ 7 ＝ 3 … 2。商 <strong>3</strong> 是整數，餘數 <strong>2</strong> 是分子，分母 7 不變，所以是 ${mixedHTML(3, 2, 7)}！`,
      },
      {
        audioId: "a2_quiz_4",
        fallbackText: "活動二挑戰第四題。一盒粉蠟筆有十二枝，小美有三又十二分之一盒，小強有二又十二分之十一盒，誰的粉蠟筆比較多？",
        titleHTML: `一盒粉蠟筆有 <span class='kw'>12 枝</span>，小美有 ${mixedHTML(3, 1, 12)} 盒，小強有 ${mixedHTML(2, 11, 12)} 盒，誰的粉蠟筆比較多？`,
        options: [
          { html: "小美", correct: true },
          { html: "小強", correct: false },
          { html: "一樣多", correct: false },
        ],
        explainHTML: `都是同分母帶分數時，先比較整數部分：小美有 3 盒，小強有 2 盒，3 盒比 2 盒多，所以小美比較多！`,
      },
      {
        audioId: "a2_quiz_5",
        fallbackText: "活動二挑戰第五題。比較三又三分之一和三分之十的大小，哪一個關係是正確的？",
        titleHTML: `比較 ${mixedHTML(3, 1, 3)} 和 ${fracHTML(10, 3)} 的大小，哪一個關係是正確的？`,
        options: [
          { html: `<span class="eq-line">${mixedHTML(3, 1, 3)} <span class="eq-op">＞</span> ${fracHTML(10, 3)}</span>`, correct: false },
          { html: `<span class="eq-line">${mixedHTML(3, 1, 3)} <span class="eq-op">＝</span> ${fracHTML(10, 3)}</span>`, correct: true },
          { html: `<span class="eq-line">${mixedHTML(3, 1, 3)} <span class="eq-op">＜</span> ${fracHTML(10, 3)}</span>`, correct: false },
        ],
        explainHTML: `換成同一種分數再比較：<span class="eq-line">${mixedHTML(3, 1, 3)} <span class="eq-op">＝</span> ${fracHTML(10, 3)}</span>（3×3＋1＝10），所以兩邊一樣大！`,
      },
      {
        audioId: "a2_quiz_6",
        fallbackText: "活動二挑戰第六題。正方形花圃周長是八又六分之四公尺，家裡有一條六分之四十公尺的鐵線，這條鐵線夠不夠圍出花圃？",
        titleHTML: `正方形花圃周長是 ${mixedHTML(8, 4, 6)} 公尺，家裡有一條 ${fracHTML(40, 6)} 公尺的鐵線，這條鐵線夠不夠圍出花圃？`,
        options: [
          { html: "夠，因為 8＋4＝12 且 40＞12", correct: false },
          { html: "一樣長，因為分子都有 4", correct: false },
          { html: `不夠，因為 <span class="eq-line">${fracHTML(40, 6)} <span class="eq-op">＝</span> ${mixedHTML(6, 4, 6)} <span class="eq-op">＜</span> ${mixedHTML(8, 4, 6)}</span>`, correct: true },
          { html: "不夠，因為 40＜48", correct: false },
        ],
        explainHTML: `帶分數和假分數要換成同一種再比較，不可以把整數和分子直接相加！40 ÷ 6 ＝ 6 … 4，所以 <span class="eq-line">${fracHTML(40, 6)} <span class="eq-op">＝</span> ${mixedHTML(6, 4, 6)} <span class="eq-op">＜</span> ${mixedHTML(8, 4, 6)}</span>，鐵線不夠長！`,
      },
    ];

    const state = {
      cur: 0,
      answers: Array(QUESTIONS.length).fill(null),
      showSummary: false,
    };

    function getScore() {
      return state.answers.reduce((sum, ans, idx) => {
        if (ans === null) return sum;
        return sum + (QUESTIONS[idx].options[ans]?.correct ? 1 : 0);
      }, 0);
    }

    function getAnsweredCount() {
      return state.answers.filter((a) => a !== null).length;
    }

    function renderTopBar() {
      const score = getScore();
      const dotsHTML = QUESTIONS.map((q, idx) => {
        const ans = state.answers[idx];
        let cls = "";
        if (!state.showSummary && state.cur === idx) cls = "cur";
        else if (ans !== null) cls = q.options[ans]?.correct ? "right" : "wrong";
        return `<button type="button" class="q-dot ${cls}" data-a2q-jump="${idx}" aria-label="第 ${idx + 1} 題">${idx + 1}</button>`;
      }).join("");

      return `
        <div class="quiz-top">
          <div class="q-dots">${dotsHTML}</div>
          <div class="score-pill">已答對 ${score} / ${QUESTIONS.length} 題</div>
        </div>
      `;
    }

    function renderSummaryBody() {
      const score = getScore();
      let msg = "💪 加油！點上方題號再看看每題詳解，假分數與帶分數互換一定會越來越熟練！";
      if (score === QUESTIONS.length) {
        msg = "🌟 太強了！活動 2 挑戰 6 題全對，分數互換和比大小都難不倒你！";
      } else if (score >= 4) {
        msg = "👏 表現很棒！點上方題號可以回顧解析，再挑戰一次衝滿分吧！";
      }

      const pills = QUESTIONS.map((q, idx) => {
        const isOk = state.answers[idx] !== null && q.options[state.answers[idx]]?.correct;
        return `<button type="button" class="pill ${isOk ? "ok" : "warn"}" data-a2q-jump="${idx}">第 ${idx + 1} 題 ${isOk ? "⭕" : "🔎 看解析"}</button>`;
      }).join("");

      return `
        <div class="p121-summary-card">
          <div class="p121-summary-badge">🏆 活動 2 挑戰完成！得分：${score} / ${QUESTIONS.length} 題</div>
          <p class="p121-summary-msg">${msg}</p>
          <div class="p121-summary-list">${pills}</div>
          <button type="button" class="btn btn-primary" data-a2q-act="restart">🔄 再挑戰一次</button>
        </div>
      `;
    }

    function renderQuestionBody() {
      const q = QUESTIONS[state.cur];
      const chosen = state.answers[state.cur];
      const locked = chosen !== null;
      const isRight = locked && Boolean(q.options[chosen]?.correct);
      const gridCls = q.options.length === 3 || state.cur === 5 ? "opt-grid one-col" : "opt-grid";

      const optsHTML = q.options
        .map((opt, idx) => {
          let cls = "";
          if (locked) {
            if (opt.correct) cls = "correct";
            else if (chosen === idx) cls = "wrong";
          }
          return `
            <button type="button" class="opt-btn ${cls}" data-a2q-opt="${idx}" ${locked ? "disabled" : ""}>
              <span class="p121-opt-letter">${LETTERS[idx]}</span>
              <span>${opt.html}</span>
            </button>
          `;
        })
        .join("");

      const allDone = getAnsweredCount() === QUESTIONS.length;
      const nextBtnHTML = locked
        ? state.cur < QUESTIONS.length - 1
          ? `<button type="button" class="btn btn-primary" data-a2q-act="next">下一題 →</button>`
          : `<button type="button" class="btn btn-ok" data-a2q-act="summary">🏆 看挑戰總結</button>`
        : "";

      return `
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div class="q-head">
            <div class="q-title">
              <span class="pill" style="margin-right:8px;">第 ${state.cur + 1} / ${QUESTIONS.length} 題</span>
              ${q.titleHTML}
            </div>
            ${audioBtnHTML(q.audioId, q.fallbackText, "🔊 聽題目")}
          </div>

          <div class="${gridCls}">${optsHTML}</div>

          ${
            locked
              ? `<div class="feedback-box ${isRight ? "ok" : "bad"}">
                  ${isRight ? "✅ 答對了！" : "❌ 再看看解析："} ${q.explainHTML}
                </div>`
              : ""
          }

          <div class="p121-quiz-footer">
            <div class="btn-group">
              <button type="button" class="btn btn-outline" data-a2q-act="prev" ${state.cur === 0 ? "disabled" : ""}>← 上一題</button>
              ${allDone ? `<button type="button" class="btn btn-warn" data-a2q-act="summary">🏆 查看總結</button>` : ""}
            </div>
            <div class="btn-group">${nextBtnHTML}</div>
          </div>
        </div>
      `;
    }

    function render() {
      sectionEl.innerHTML = `
        ${renderTopBar()}
        <div class="card">
          ${state.showSummary ? renderSummaryBody() : renderQuestionBody()}
        </div>
      `;
    }

    sectionEl.addEventListener("click", (e) => {
      const jumpBtn = e.target.closest("[data-a2q-jump]");
      if (jumpBtn) {
        const idx = Number(jumpBtn.getAttribute("data-a2q-jump"));
        if (!Number.isNaN(idx) && idx >= 0 && idx < QUESTIONS.length) {
          state.cur = idx;
          state.showSummary = false;
          playSfx("tap");
          render();
        }
        return;
      }

      const optBtn = e.target.closest("[data-a2q-opt]");
      if (optBtn) {
        if (state.answers[state.cur] !== null) return;
        const optIdx = Number(optBtn.getAttribute("data-a2q-opt"));
        const q = QUESTIONS[state.cur];
        if (Number.isNaN(optIdx) || !q.options[optIdx]) return;
        state.answers[state.cur] = optIdx;
        const isCorrect = Boolean(q.options[optIdx].correct);
        playSfx(isCorrect ? "ok" : "wrong");
        render();
        return;
      }

      const actBtn = e.target.closest("[data-a2q-act]");
      if (!actBtn) return;
      const act = actBtn.getAttribute("data-a2q-act");
      if (act === "prev" && state.cur > 0) {
        state.cur--;
        state.showSummary = false;
        playSfx("tap");
        render();
      } else if (act === "next" && state.cur < QUESTIONS.length - 1) {
        state.cur++;
        state.showSummary = false;
        playSfx("tap");
        render();
      } else if (act === "summary") {
        state.showSummary = true;
        playSfx("fanfare");
        render();
      } else if (act === "restart") {
        state.cur = 0;
        state.answers = Array(QUESTIONS.length).fill(null);
        state.showSummary = false;
        playSfx("tap");
        render();
      }
    });

    render();
  }

  injectStyles();

  const app = window.FractionApp;
  if (app && typeof app.registerPanel === "function") {
    app.registerPanel("p121_q4", renderP121Q4);
    app.registerPanel("p121_q5", renderP121Q5);
    app.registerPanel("a2_quiz", renderA2Quiz);
  }
})();
