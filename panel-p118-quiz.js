(() => {
  "use strict";

  const STYLE_ID = "p118-styles";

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
       * P.118 ③ 分數分類、做做看、活動 1 挑戰 局部樣式
       * ======================================================= */
      .p118-head-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 10px;
      }

      .p118-head-left {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        font-size: clamp(20px, 2.1vw, 25px);
        font-weight: 900;
        color: var(--text);
      }

      .p118-num-circle {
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

      .p118-def-box {
        background: #fdeef2;
        border: 2px solid #f7c5d3;
        border-radius: 16px;
        padding: 10px 16px;
        display: flex;
        flex-direction: column;
        gap: 6px;
        font-size: clamp(16.5px, 1.75vw, 19.5px);
        font-weight: 800;
        line-height: 1.75;
        color: #1e293b;
      }

      .p118-def-line {
        display: flex;
        align-items: baseline;
        flex-wrap: wrap;
        gap: 2px;
      }

      .p118-term {
        color: #d81b60;
        font-weight: 900;
        background: rgba(255, 255, 255, 0.72);
        padding: 0 6px;
        border-radius: 6px;
      }

      .p118-sort-toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px;
      }

      .p118-sort-prompt {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        font-size: clamp(17.5px, 1.8vw, 20.5px);
        font-weight: 900;
        color: #0f172a;
      }

      .p118-att-tag {
        display: inline-flex;
        align-items: center;
        padding: 3px 10px;
        border-radius: 999px;
        background: #e2e8f0;
        border: 1.5px solid #94a3b8;
        color: #334155;
        font-size: 13.5px;
        font-weight: 900;
      }

      /* 課本左卡右盤主舞台 */
      .p118-stage-split {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1.06fr);
        gap: 12px;
        align-items: stretch;
      }

      .p118-tray {
        background: #f8fafc;
        border: 2.5px solid #cbd5e1;
        border-radius: 18px;
        padding: 12px;
        display: flex;
        flex-direction: column;
        justify-content: center;
        gap: 10px;
        min-height: 190px;
        transition: border-color 0.14s ease, background 0.14s ease, box-shadow 0.14s ease;
      }

      .p118-tray.drag-over {
        border-color: var(--primary);
        background: #eff6ff;
        box-shadow: 0 0 0 3px rgba(29, 78, 216, 0.2);
      }

      .p118-tray-row {
        display: grid;
        gap: 8px;
        justify-items: center;
        align-items: center;
      }

      .p118-tray-row.r4 {
        grid-template-columns: repeat(4, minmax(0, 1fr));
      }

      .p118-tray-row.r5 {
        grid-template-columns: repeat(5, minmax(0, 1fr));
      }

      .p118-slot-empty {
        width: 100%;
        min-height: 62px;
        border-radius: 12px;
        border: 2px dashed #cbd5e1;
        background: rgba(241, 245, 249, 0.7);
        pointer-events: none;
      }

      .p118-tray-tip {
        text-align: center;
        font-size: 13.5px;
        font-weight: 800;
        color: #64748b;
      }

      /* 課本分數卡樣式 */
      .p118-fcard {
        position: relative;
        min-width: 64px;
        min-height: 62px;
        width: 100%;
        max-width: 96px;
        padding: 5px 8px;
        border-radius: 12px;
        border: 2px solid #8fa3cf;
        background: linear-gradient(180deg, #e3eaf8 0%, #d1dcf2 100%);
        color: #0f172a;
        font-size: 21px;
        font-weight: 900;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: grab;
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
        box-shadow: 0 3px 7px rgba(30, 58, 138, 0.12);
        transition: transform 0.12s ease, border-color 0.12s ease, box-shadow 0.12s ease;
      }

      .p118-fcard:hover {
        border-color: var(--primary);
        transform: translateY(-2px);
      }

      .p118-fcard.selected {
        border-color: #1d4ed8;
        background: #dbeafe;
        box-shadow: 0 0 0 4px rgba(29, 78, 216, 0.28);
        transform: scale(1.04);
      }

      .p118-fcard.dragging-src {
        opacity: 0.32;
        border-style: dashed;
      }

      .p118-fcard.in-bin {
        width: auto;
        min-width: 64px;
        min-height: 58px;
        padding: 4px 10px;
        font-size: 19.5px;
        cursor: grab;
      }

      .p118-fcard.checked-ok {
        border-color: #16a34a;
        background: #dcfce7;
        color: #14532d;
      }

      .p118-fcard.checked-bad {
        border-color: #dc2626;
        background: #fee2e2;
        color: #7f1d1d;
      }

      .p118-chk-mark {
        position: absolute;
        top: -7px;
        right: -7px;
        width: 22px;
        height: 22px;
        border-radius: 50%;
        font-size: 13px;
        font-weight: 900;
        color: #ffffff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.18);
        pointer-events: none;
      }

      .p118-chk-mark.ok { background: #16a34a; }
      .p118-chk-mark.bad { background: #dc2626; }

      .p118-drag-ghost {
        position: fixed;
        z-index: 9999;
        pointer-events: none;
        transform: translate(-50%, -50%) scale(1.08);
        box-shadow: 0 16px 32px rgba(15, 23, 42, 0.24);
        opacity: 0.96;
        margin: 0;
      }

      /* 右半邊課本「上二、下寬一」綠色分類盤 */
      .p118-platter {
        background: #e1eed3;
        border: 2.5px solid #b5d399;
        border-radius: 18px;
        padding: 10px;
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
        align-content: stretch;
      }

      .p118-bin {
        border-radius: 14px;
        border: 2.5px solid transparent;
        padding: 10px;
        min-height: 106px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        cursor: pointer;
        transition: border-color 0.14s ease, box-shadow 0.14s ease, transform 0.14s ease;
      }

      .p118-bin.proper {
        background: #dff2ef;
        border-color: #9ed4cb;
      }

      .p118-bin.improper {
        background: #d9f1e4;
        border-color: #93d0b0;
      }

      .p118-bin.mixed {
        grid-column: 1 / -1;
        background: #eef7da;
        border-color: #badc86;
        min-height: 98px;
      }

      .p118-bin.awaiting {
        box-shadow: 0 0 0 3px rgba(29, 78, 216, 0.18);
      }

      .p118-bin.drag-over {
        border-color: #1d4ed8;
        box-shadow: 0 0 0 4px rgba(29, 78, 216, 0.28);
        transform: scale(1.015);
      }

      .p118-bin-title {
        font-size: 19px;
        font-weight: 900;
        color: #1e293b;
        letter-spacing: 0.04em;
      }

      .p118-bin-cards {
        width: 100%;
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 8px;
        min-height: 58px;
      }

      .p118-bin-empty {
        font-size: 14px;
        font-weight: 800;
        color: #64748b;
        opacity: 0.85;
      }

      /* 底部課本想想看 */
      .p118-think-card {
        background: var(--surface);
        border: 2px solid var(--border);
        border-radius: 16px;
        padding: 12px 16px;
        box-shadow: var(--shadow-sm);
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .p118-think-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px;
      }

      .p118-think-pill {
        display: inline-flex;
        align-items: center;
        padding: 4px 12px;
        border-radius: 999px;
        background: #fef3c7;
        border: 2px solid #f59e0b;
        color: #92400e;
        font-size: 16px;
        font-weight: 900;
      }

      .p118-think-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .p118-think-row {
        width: 100%;
        min-height: 48px;
        padding: 8px 14px;
        border-radius: 12px;
        border: 2px solid #e2e8f0;
        background: #f8fbff;
        color: #0f172a;
        font-size: clamp(17px, 1.8vw, 20px);
        font-weight: 800;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        text-align: left;
        transition: background 0.12s ease, border-color 0.12s ease;
      }

      .p118-think-row:hover {
        border-color: var(--primary);
        background: #eff6ff;
      }

      .p118-think-ans {
        font-size: 19px;
        font-weight: 900;
        padding: 2px 12px;
        border-radius: 999px;
        white-space: nowrap;
      }

      .p118-think-ans.shown {
        color: #dc2626;
        background: #fee2e2;
        border: 1.5px solid #fca5a5;
      }

      .p118-think-ans.hidden {
        color: #64748b;
        background: #e2e8f0;
        font-size: 14.5px;
      }

      /* =========================================================
       * P.118 做做看 精簡還原課本
       * ======================================================= */
      .p118-try-banner {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 10px;
        padding: 10px 14px;
        background: var(--surface);
        border: 2px solid var(--border);
        border-radius: 16px;
        box-shadow: var(--shadow-sm);
      }

      .p118-try-badge {
        display: inline-flex;
        align-items: center;
        padding: 4px 14px;
        border-radius: 999px;
        background: #65a30d;
        color: #ffffff;
        font-size: 17px;
        font-weight: 900;
      }

      .p118-try-lead {
        font-size: 18px;
        font-weight: 900;
        color: #1e293b;
      }

      .p118-try-card {
        background: var(--surface);
        border: 2px solid var(--border);
        border-radius: 18px;
        padding: 14px 16px;
        box-shadow: var(--shadow);
        display: flex;
        flex-direction: column;
        gap: 10px;
        min-width: 0;
      }

      .p118-try-qhead {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 8px;
        flex-wrap: wrap;
      }

      .p118-try-qtitle {
        flex: 1 1 200px;
        font-size: clamp(18px, 1.85vw, 21px);
        font-weight: 900;
        line-height: 1.55;
        color: #0f172a;
      }

      .p118-subnum {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 28px;
        height: 28px;
        border-radius: 50%;
        background: #fef3c7;
        border: 2px solid #f59e0b;
        color: #92400e;
        font-size: 16px;
        font-weight: 900;
        margin-right: 4px;
        vertical-align: middle;
      }

      .p118-try-fig {
        background: #fffdf7;
        border: 2px solid #e2e8f0;
        border-radius: 14px;
        padding: 10px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
      }

      .p118-try-fig svg {
        width: 100%;
        max-width: 440px;
        height: auto;
        display: block;
      }

      .p118-paren-rows {
        display: flex;
        flex-direction: column;
        gap: 8px;
      }

      .p118-paren-line {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
        padding: 8px 12px;
        border-radius: 12px;
        background: #f8fbff;
        border: 1.5px solid #dbeafe;
        font-size: 19px;
        font-weight: 900;
        color: #0f172a;
      }

      .p118-paren-mark {
        font-size: 26px;
        font-weight: 700;
        color: #334155;
        line-height: 1;
      }

      .p118-frac-editor {
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }

      .p118-frac-stack {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
      }

      .p118-frac-bar {
        width: 58px;
        height: 3.5px;
        border-radius: 2px;
        background: #0f172a;
      }

      .p118-num-input {
        width: 52px;
        height: 48px;
        border-radius: 10px;
        border: 2px solid #94a3b8;
        background: #ffffff;
        color: #0f172a;
        font-size: 22px;
        font-weight: 900;
        text-align: center;
        font-variant-numeric: tabular-nums;
        outline: none;
        transition: border-color 0.14s ease, box-shadow 0.14s ease, background 0.14s ease;
      }

      .p118-num-input.whole {
        width: 50px;
        height: 54px;
        font-size: 25px;
      }

      .p118-num-input.focused {
        border-color: var(--primary);
        background: #eff6ff;
        box-shadow: 0 0 0 3px rgba(29, 78, 216, 0.22);
      }

      .p118-num-input.ok {
        border-color: var(--ok);
        background: #f0fdf4;
        color: #14532d;
      }

      .p118-num-input.bad {
        border-color: var(--red);
        background: #fff1f2;
        color: #881337;
      }

      .p118-keypad {
        background: #f1f5f9;
        border: 2px solid #93c5fd;
        border-radius: 14px;
        padding: 8px 10px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .p118-keypad-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 13.5px;
        font-weight: 800;
        color: #334155;
      }

      .p118-keypad-grid {
        display: grid;
        grid-template-columns: repeat(6, minmax(0, 1fr));
        gap: 6px;
      }

      .p118-key-btn {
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
      }

      .p118-key-btn:hover {
        border-color: var(--primary);
        background: #eff6ff;
      }

      .p118-key-btn.fn {
        background: #fff1f2;
        border-color: #fda4af;
        color: #9f1239;
        font-size: 15px;
      }

      .p118-key-btn.close-kp {
        background: #eff6ff;
        border-color: #93c5fd;
        color: #1e40af;
        font-size: 14.5px;
      }

      /* =========================================================
       * 挑戰 6 題緊湊調整
       * ======================================================= */
      .p118-quiz-fig {
        padding: 8px 12px;
        border-radius: 14px;
        background: #f8fbff;
        border: 2px solid #bfdbfe;
        display: flex;
        justify-content: center;
      }

      .p118-quiz-fig svg {
        max-width: 480px;
        width: 100%;
        height: auto;
      }

      .p118-opt-letter {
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

      .opt-btn.correct .p118-opt-letter {
        background: var(--ok);
        color: #ffffff;
      }

      .opt-btn.wrong .p118-opt-letter {
        background: var(--red);
        color: #ffffff;
      }

      .p118-quiz-footer {
        margin-top: 8px;
        padding-top: 10px;
        border-top: 2px solid #e2e8f0;
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px;
      }

      .p118-summary-card {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 14px;
        padding: 18px 14px;
      }

      .p118-summary-badge {
        padding: 10px 22px;
        border-radius: 999px;
        background: #fef3c7;
        border: 3px solid #f59e0b;
        color: #92400e;
        font-size: 24px;
        font-weight: 900;
      }

      .p118-summary-msg {
        font-size: 19.5px;
        font-weight: 900;
        line-height: 1.6;
        color: #1e3a8a;
        max-width: 660px;
      }

      .p118-summary-list {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 8px;
      }

      @media (max-width: 820px) {
        .p118-stage-split {
          grid-template-columns: minmax(0, 1fr);
        }
      }

      @media (max-width: 680px) {
        .p118-tray-row.r4,
        .p118-tray-row.r5 {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .p118-platter {
          grid-template-columns: minmax(0, 1fr);
        }

        .p118-keypad-grid {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }
      }
    `;
    document.head.appendChild(style);
  }

  /* =========================================================
   * 1. 分頁 p118_sort：P.118 ③ 分數要怎麼分類？（100% 課本原頁還原）
   * ======================================================= */
  // 課本附件 24 精確 9 張分數卡：上列 4 張、下列 5 張
  const SORT_CARDS = [
    { id: "c1", row: 1, kind: "mixed", whole: 2, num: 5, den: 10 },
    { id: "c2", row: 1, kind: "proper", num: 7, den: 8 },
    { id: "c3", row: 1, kind: "improper", num: 6, den: 6, isEq1: true },
    { id: "c4", row: 1, kind: "mixed", whole: 1, num: 4, den: 5 },
    { id: "c5", row: 2, kind: "proper", num: 8, den: 9 },
    { id: "c6", row: 2, kind: "improper", num: 11, den: 4 },
    { id: "c7", row: 2, kind: "mixed", whole: 3, num: 2, den: 3 },
    { id: "c8", row: 2, kind: "improper", num: 20, den: 12 },
    { id: "c9", row: 2, kind: "proper", num: 3, den: 7 },
  ];

  const CARD_BY_ID = new Map(SORT_CARDS.map((c) => [c.id, c]));

  function renderCardFracHTML(card, extraClass = "") {
    if (card.kind === "mixed") {
      return mixedHTML(card.whole, card.num, card.den, extraClass);
    }
    return fracHTML(card.num, card.den, extraClass);
  }

  function cardSpokenLabel(card) {
    if (card.kind === "mixed") {
      return `${card.whole} 又 ${card.den} 分之 ${card.num}`;
    }
    return `${card.den} 分之 ${card.num}`;
  }

  function renderP118Sort(sectionEl) {
    const state = {
      showDefs: true,
      placement: {}, // cardId -> 'proper' | 'improper' | 'mixed'
      selectedCardId: null,
      cardCheck: {}, // cardId -> 'ok' | 'bad'
      checkFeedback: null, // { tone, html }
      thinkShown: [false, false, false],
    };

    let suppressClickUntil = 0;
    let dragCtx = null;

    function clearChecks() {
      state.cardCheck = {};
      state.checkFeedback = null;
    }

    function moveCard(cardId, targetZone) {
      if (!CARD_BY_ID.has(cardId)) return;
      if (targetZone === "tray") {
        if (state.placement[cardId]) {
          delete state.placement[cardId];
          state.selectedCardId = null;
          clearChecks();
          playSfx("tap");
          render();
        }
        return;
      }

      if (targetZone === "proper" || targetZone === "improper" || targetZone === "mixed") {
        const changed = state.placement[cardId] !== targetZone;
        state.placement[cardId] = targetZone;
        state.selectedCardId = null;
        if (changed) {
          clearChecks();
          playSfx("tap");
        }
        render();
      }
    }

    function checkAnswers() {
      const placedIds = SORT_CARDS.map((c) => c.id).filter((id) => Boolean(state.placement[id]));
      if (placedIds.length === 0) {
        state.cardCheck = {};
        state.checkFeedback = {
          tone: "warn",
          html: "請先把左邊的分數卡拖進右邊三個格子裡，再按「✅ 對答案」喔！",
        };
        playSfx("tap");
        render();
        return;
      }

      const cardCheck = {};
      const wrongCards = [];
      placedIds.forEach((id) => {
        const card = CARD_BY_ID.get(id);
        const ok = state.placement[id] === card.kind;
        cardCheck[id] = ok ? "ok" : "bad";
        if (!ok) wrongCards.push(card);
      });
      state.cardCheck = cardCheck;

      if (wrongCards.length > 0) {
        const eq1Wrong = wrongCards.some((c) => c.isEq1);
        state.checkFeedback = {
          tone: "bad",
          html: eq1Wrong
            ? `⚠️ ${fracHTML(6, 6)} 分子和分母一樣大，是假分數喔！`
            : `❌ 有 ${wrongCards.length} 張卡片放錯了，把紅框 ✗ 的卡片拖到正確位置再試試看！`,
        };
        playSfx("wrong");
        render();
        return;
      }

      if (placedIds.length < SORT_CARDS.length) {
        state.checkFeedback = {
          tone: "ok",
          html: `✅ 已放入的 ${placedIds.length} 張都答對囉！左邊還有 ${SORT_CARDS.length - placedIds.length} 張可以繼續放進來。`,
        };
        playSfx("ok");
        render();
        return;
      }

      state.checkFeedback = {
        tone: "ok",
        html: `🎉 太棒了！9 張分數卡全部分類正確（${fracHTML(6, 6)} 分子＝分母，也是假分數喔）！`,
      };
      playSfx("fanfare");
      render();
    }

    function autoSortAll() {
      state.placement = {};
      state.cardCheck = {};
      SORT_CARDS.forEach((c) => {
        state.placement[c.id] = c.kind;
        state.cardCheck[c.id] = "ok";
      });
      state.selectedCardId = null;
      state.checkFeedback = {
        tone: "ok",
        html: `👀 已全部歸位！真分數（分子＜分母）3 張、假分數（含 ${fracHTML(6, 6)}）3 張、帶分數 3 張。`,
      };
      playSfx("combine");
      render();
    }

    function resetAll() {
      state.placement = {};
      state.selectedCardId = null;
      clearChecks();
      playSfx("tap");
      render();
    }

    function renderCardEl(card, inBinZone = "") {
      const selCls = state.selectedCardId === card.id ? "selected" : "";
      const binCls = inBinZone ? "in-bin" : "";
      const chk = inBinZone ? state.cardCheck[card.id] : "";
      const chkCls = chk === "ok" ? "checked-ok" : chk === "bad" ? "checked-bad" : "";
      const markHTML =
        chk === "ok"
          ? `<span class="p118-chk-mark ok">✓</span>`
          : chk === "bad"
            ? `<span class="p118-chk-mark bad">✗</span>`
            : "";

      return `
        <button
          type="button"
          class="p118-fcard ${binCls} ${selCls} ${chkCls}"
          data-card-id="${card.id}"
          data-zone="${inBinZone || "tray"}"
          aria-label="分數卡 ${cardSpokenLabel(card)}"
        >
          ${renderCardFracHTML(card)}
          ${markHTML}
        </button>
      `;
    }

    function renderTraySlot(card) {
      if (state.placement[card.id]) {
        return `<div class="p118-slot-empty" aria-hidden="true"></div>`;
      }
      return renderCardEl(card, "");
    }

    function renderBin(zoneId, title) {
      const cardsInBin = SORT_CARDS.filter((c) => state.placement[c.id] === zoneId);
      const awaitingCls = state.selectedCardId ? "awaiting" : "";
      const cardsHTML = cardsInBin.length
        ? cardsInBin.map((c) => renderCardEl(c, zoneId)).join("")
        : `<span class="p118-bin-empty">拖進來放這裡</span>`;

      return `
        <div class="p118-bin ${zoneId} ${awaitingCls}" data-drop-zone="${zoneId}" role="region" aria-label="${title} 分類盤">
          <div class="p118-bin-title">${title}</div>
          <div class="p118-bin-cards">${cardsHTML}</div>
        </div>
      `;
    }

    function render() {
      const row1Cards = SORT_CARDS.filter((c) => c.row === 1);
      const row2Cards = SORT_CARDS.filter((c) => c.row === 2);
      const allThinkShown = state.thinkShown.every(Boolean);

      const thinkQuestions = [
        "真分數一定比 1 小嗎？",
        "假分數一定比 1 大或等於 1 嗎？",
        "帶分數一定比 1 大嗎？",
      ];

      sectionEl.innerHTML = `
        <section class="q-box">
          <div class="p118-head-row">
            <div class="p118-head-left">
              <span class="page-tag">P.118</span>
              <span class="p118-num-circle">3</span>
              <span>分數要怎麼分類？</span>
            </div>
            <div class="btn-group">
              ${audioBtnHTML(
                "p118_sort",
                "第三題。分數要怎麼分類？先試著把所有分數卡分成兩堆，再把其中一堆繼續分成兩堆，認識真分數、假分數和帶分數。",
                "🔊 聽題目"
              )}
              <button type="button" class="btn btn-outline" data-sort-act="toggle-defs">
                ${state.showDefs ? "👁️ 藏起定義" : "👁️ 顯示定義"}
              </button>
            </div>
          </div>

          ${
            state.showDefs
              ? `
                <div class="p118-def-box">
                  <div class="p118-def-line">
                    • 像 ${fracHTML(1, 2)}、${fracHTML(2, 3)}、${fracHTML(5, 8)}……這樣的分數，它的分子比分母小，叫做 <span class="p118-term">真分數</span>。
                  </div>
                  <div class="p118-def-line">
                    • 像 ${fracHTML(9, 2)}、${fracHTML(14, 10)}、${fracHTML(4, 4)}……這樣的分數，它的分子比分母大，或分子和分母一樣大的分數，叫做 <span class="p118-term">假分數</span>。
                  </div>
                  <div class="p118-def-line">
                    • 像 ${mixedHTML(1, 2, 3)}、${mixedHTML(2, 4, 7)}、${mixedHTML(3, 1, 5)}……這樣用整數和真分數合在一起的分數，叫做 <span class="p118-term">帶分數</span>。
                  </div>
                </div>
              `
              : ""
          }
        </section>

        <section class="card" style="display:flex;flex-direction:column;gap:10px;">
          <div class="p118-sort-toolbar">
            <div class="p118-sort-prompt">
              <span>說說看，這些分數卡要放在哪裡？</span>
              <span class="p118-att-tag">附件 24</span>
            </div>
            <div class="btn-group">
              <button type="button" class="btn btn-ok" data-sort-act="check">✅ 對答案</button>
              <button type="button" class="btn btn-warn" data-sort-act="auto">👀 全部歸位</button>
              <button type="button" class="btn btn-outline" data-sort-act="reset">🔄 全部重來</button>
            </div>
          </div>

          <div class="p118-stage-split">
            <div class="p118-tray" data-drop-zone="tray" role="region" aria-label="附件 24 待分類分數卡區">
              <div class="p118-tray-row r4">
                ${row1Cards.map(renderTraySlot).join("")}
              </div>
              <div class="p118-tray-row r5">
                ${row2Cards.map(renderTraySlot).join("")}
              </div>
              <div class="p118-tray-tip">
                ${
                  state.selectedCardId
                    ? `已選取 ${renderCardFracHTML(CARD_BY_ID.get(state.selectedCardId))}，請點右邊格子放入（或直接按住卡片拖曳）`
                    : "按住卡片直接拖進右邊分類盤，也可點卡片再點格子"
                }
              </div>
            </div>

            <div class="p118-platter">
              ${renderBin("proper", "真分數")}
              ${renderBin("improper", "假分數")}
              ${renderBin("mixed", "帶分數")}
            </div>
          </div>

          ${state.checkFeedback ? `<div class="feedback-box ${state.checkFeedback.tone}">${state.checkFeedback.html}</div>` : ""}
        </section>

        <section class="p118-think-card">
          <div class="p118-think-head">
            <div class="btn-group">
              <span class="p118-think-pill">想想看</span>
              ${audioBtnHTML(
                "p118_think",
                "想想看。真分數一定比一小嗎？假分數一定比一大或等於一嗎？帶分數一定比一大嗎？",
                "🔊 聽想想看"
              )}
            </div>
            <button type="button" class="btn btn-outline" data-sort-act="toggle-think-all">
              ${allThinkShown ? "🙈 隱藏答案" : "👀 顯示答案"}
            </button>
          </div>

          <div class="p118-think-list">
            ${thinkQuestions
              .map((qText, idx) => {
                const shown = state.thinkShown[idx];
                return `
                  <button type="button" class="p118-think-row" data-think-idx="${idx}" aria-pressed="${shown ? "true" : "false"}">
                    <span>${qText}</span>
                    <span class="p118-think-ans ${shown ? "shown" : "hidden"}">${shown ? "是" : "點看答案"}</span>
                  </button>
                `;
              })
              .join("")}
          </div>
        </section>
      `;
    }

    function cleanupDrag() {
      if (dragCtx) {
        if (dragCtx.captured && dragCtx.srcEl) {
          try {
            dragCtx.srcEl.releasePointerCapture(dragCtx.pointerId);
          } catch (_) {}
        }
        if (dragCtx.ghost && dragCtx.ghost.parentNode) {
          dragCtx.ghost.remove();
        }
        if (dragCtx.srcEl) {
          dragCtx.srcEl.classList.remove("dragging-src");
        }
      }
      sectionEl.querySelectorAll("[data-drop-zone].drag-over").forEach((el) => {
        el.classList.remove("drag-over");
      });
      dragCtx = null;
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
    }

    function findDropZoneAt(clientX, clientY) {
      const zones = Array.from(sectionEl.querySelectorAll("[data-drop-zone]"));
      zones.sort((a, b) => {
        const za = a.getAttribute("data-drop-zone") === "tray" ? 1 : 0;
        const zb = b.getAttribute("data-drop-zone") === "tray" ? 1 : 0;
        return za - zb;
      });
      for (const z of zones) {
        const rect = z.getBoundingClientRect();
        if (clientX >= rect.left && clientX <= rect.right && clientY >= rect.top && clientY <= rect.bottom) {
          return z;
        }
      }
      return null;
    }

    function onPointerMove(e) {
      if (!dragCtx || e.pointerId !== dragCtx.pointerId) return;
      const dist = Math.hypot(e.clientX - dragCtx.startX, e.clientY - dragCtx.startY);
      if (!dragCtx.active && dist > 5) {
        dragCtx.active = true;
        try {
          dragCtx.srcEl.setPointerCapture(e.pointerId);
          dragCtx.captured = true;
        } catch (_) {}
        dragCtx.srcEl.classList.add("dragging-src");

        const ghost = dragCtx.srcEl.cloneNode(true);
        ghost.classList.remove("dragging-src", "selected", "checked-ok", "checked-bad");
        ghost.querySelectorAll(".p118-chk-mark").forEach((m) => m.remove());
        ghost.classList.add("p118-drag-ghost");
        ghost.style.width = `${dragCtx.srcEl.offsetWidth}px`;
        ghost.style.height = `${dragCtx.srcEl.offsetHeight}px`;
        document.body.appendChild(ghost);
        dragCtx.ghost = ghost;
      }

      if (dragCtx.active && dragCtx.ghost) {
        e.preventDefault();
        dragCtx.ghost.style.left = `${e.clientX}px`;
        dragCtx.ghost.style.top = `${e.clientY}px`;
        const hovered = findDropZoneAt(e.clientX, e.clientY);
        sectionEl.querySelectorAll("[data-drop-zone]").forEach((z) => {
          z.classList.toggle("drag-over", z === hovered);
        });
      }
    }

    function onPointerUp(e) {
      if (!dragCtx || e.pointerId !== dragCtx.pointerId) return;
      const wasActive = dragCtx.active;
      const cardId = dragCtx.cardId;
      const dropEl = wasActive ? findDropZoneAt(e.clientX, e.clientY) : null;
      cleanupDrag();
      if (wasActive) {
        suppressClickUntil = Date.now() + 140;
        if (dropEl) {
          const targetZone = dropEl.getAttribute("data-drop-zone");
          if (targetZone) {
            moveCard(cardId, targetZone);
          }
        }
      }
    }

    function onPointerCancel() {
      cleanupDrag();
    }

    sectionEl.addEventListener("pointerdown", (e) => {
      if (e.isPrimary === false) return;
      if (e.button && e.button !== 0) return;
      const cardEl = e.target.closest(".p118-fcard[data-card-id]");
      if (!cardEl) return;
      const cardId = cardEl.getAttribute("data-card-id");
      const sourceZone = cardEl.getAttribute("data-zone") || "tray";
      if (!cardId) return;

      cleanupDrag();
      dragCtx = {
        pointerId: e.pointerId,
        cardId,
        sourceZone,
        srcEl: cardEl,
        startX: e.clientX,
        startY: e.clientY,
        active: false,
        captured: false,
        ghost: null,
      };
      window.addEventListener("pointermove", onPointerMove, { passive: false });
      window.addEventListener("pointerup", onPointerUp);
      window.addEventListener("pointercancel", onPointerCancel);
    });

    sectionEl.addEventListener("click", (e) => {
      if (Date.now() < suppressClickUntil) return;

      const actBtn = e.target.closest("[data-sort-act]");
      if (actBtn) {
        const act = actBtn.getAttribute("data-sort-act");
        if (act === "toggle-defs") {
          state.showDefs = !state.showDefs;
          playSfx("tap");
          render();
        } else if (act === "check") {
          checkAnswers();
        } else if (act === "auto") {
          autoSortAll();
        } else if (act === "reset") {
          resetAll();
        } else if (act === "toggle-think-all") {
          const next = !state.thinkShown.every(Boolean);
          state.thinkShown = [next, next, next];
          playSfx("tap");
          render();
        }
        return;
      }

      const thinkBtn = e.target.closest("[data-think-idx]");
      if (thinkBtn) {
        const idx = Number(thinkBtn.getAttribute("data-think-idx"));
        if (!Number.isNaN(idx) && idx >= 0 && idx < 3) {
          state.thinkShown[idx] = !state.thinkShown[idx];
          playSfx("tap");
          render();
        }
        return;
      }

      const cardEl = e.target.closest(".p118-fcard[data-card-id]");
      if (cardEl) {
        const cardId = cardEl.getAttribute("data-card-id");
        const zone = cardEl.getAttribute("data-zone") || "tray";
        if (state.selectedCardId && state.selectedCardId !== cardId && zone !== "tray") {
          moveCard(state.selectedCardId, zone);
          return;
        }
        if (state.selectedCardId === cardId) {
          if (zone !== "tray") {
            moveCard(cardId, "tray");
          } else {
            state.selectedCardId = null;
            playSfx("tap");
            render();
          }
          return;
        }
        state.selectedCardId = cardId;
        playSfx("tap");
        render();
        return;
      }

      const binEl = e.target.closest("[data-drop-zone]");
      if (binEl && state.selectedCardId) {
        const targetZone = binEl.getAttribute("data-drop-zone");
        if (targetZone) {
          moveCard(state.selectedCardId, targetZone);
        }
      }
    });

    render();
  }

  /* =========================================================
   * 2. 分頁 p118_try：課本 P.118 做做看 2 題（精簡還原課本）
   * ======================================================= */
  function buildPaperSVG(showFrame) {
    // 課本淡橘黃 3 張平分 3 份長方形紙，前 2 張塗滿 + 第 3 張塗 2 份
    let sheets = "";
    for (let s = 0; s < 3; s++) {
      const sx = 16 + s * 136;
      const sy = 28;
      const sw = 114;
      const sh = 66;
      const pw = sw / 3;

      let strips = "";
      for (let p = 0; p < 3; p++) {
        const px = sx + p * pw;
        const shaded = s < 2 || p < 2;
        strips += `<rect x="${px}" y="${sy}" width="${pw}" height="${sh}" fill="${shaded ? "#fde2a7" : "#ffffff"}"/>`;
      }

      const dividers = `
        <line x1="${(sx + pw).toFixed(1)}" y1="${sy}" x2="${(sx + pw).toFixed(1)}" y2="${sy + sh}" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 3"/>
        <line x1="${(sx + pw * 2).toFixed(1)}" y1="${sy}" x2="${(sx + pw * 2).toFixed(1)}" y2="${sy + sh}" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 3"/>
      `;

      const frame = showFrame
        ? `
          <rect x="${sx - 5}" y="${sy - 5}" width="${sw + 10}" height="${sh + 10}" rx="8" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="6 4"/>
          <rect x="${sx + 16}" y="2" width="82" height="20" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
          <text x="${sx + sw / 2}" y="16" text-anchor="middle" font-size="12.5" font-weight="900" fill="#991b1b">1 張＝3 份</text>
        `
        : "";

      sheets += `
        <g>
          ${strips}
          ${dividers}
          <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" fill="none" stroke="#334155" stroke-width="2.4" rx="2"/>
          ${frame}
        </g>
      `;
    }

    return `
      <svg viewBox="0 0 418 106" role="img" aria-label="3 張長方形紙平分成 3 份，塗滿 2 張又 2 份">
        ${sheets}
      </svg>
    `;
  }

  function buildDumplingSVG(cx, cy) {
    return `
      <g>
        <ellipse cx="${cx}" cy="${cy + 2}" rx="17" ry="11.5" fill="#fde9b9" stroke="#b45309" stroke-width="1.8"/>
        <path d="M ${cx - 10} ${cy - 3} Q ${cx} ${cy - 10} ${cx + 10} ${cy - 3}" fill="none" stroke="#b45309" stroke-width="1.8" stroke-linecap="round"/>
        <path d="M ${cx - 5} ${cy - 7} L ${cx - 3} ${cy - 2} M ${cx} ${cy - 8} L ${cx} ${cy - 2} M ${cx + 5} ${cy - 7} L ${cx + 3} ${cy - 2}" stroke="#b45309" stroke-width="1.5" stroke-linecap="round"/>
      </g>
    `;
  }

  function buildSteamersSVG(showFrame) {
    const centers = [110, 294];
    const offsets = [
      [-34, -26],
      [0, -34],
      [34, -26],
      [-40, 4],
      [40, 4],
      [-30, 30],
      [0, 36],
      [30, 30],
    ];

    let html = "";
    centers.forEach((bx, idx) => {
      const by = 92;
      const count = idx === 0 ? 8 : 3;
      let inside = "";
      offsets.forEach(([ox, oy], sIdx) => {
        if (sIdx < count) {
          inside += buildDumplingSVG(bx + ox, by + oy);
        }
      });

      const frame = showFrame
        ? `
          <rect x="${bx - 74}" y="${by - 68}" width="148" height="136" rx="18" fill="none" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="6 4"/>
          <rect x="${bx - 52}" y="2" width="104" height="20" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
          <text x="${bx}" y="16" text-anchor="middle" font-size="12.5" font-weight="900" fill="#991b1b">1 籠＝8 個</text>
        `
        : "";

      html += `
        <g>
          <circle cx="${bx}" cy="${by}" r="64" fill="#d9a268" stroke="#92400e" stroke-width="2.5"/>
          <circle cx="${bx}" cy="${by}" r="56" fill="#fffaf0" stroke="#b45309" stroke-width="1.8"/>
          ${inside}
          ${frame}
        </g>
      `;
    });

    return `
      <svg viewBox="0 0 404 168" role="img" aria-label="2 籠蒸餃，左籠 8 個，右籠 3 個">
        ${html}
      </svg>
    `;
  }

  function renderP118Try(sectionEl) {
    const state = {
      q1: {
        showFrame: false,
        vals: { mWhole: "", mNum: "", mDen: "", iNum: "", iDen: "" },
        activeField: null, // 點擊括號欄位才展開精簡數字鍵盤
        status: {},
        feedback: null,
      },
      q2: {
        showFrame: false,
        vals: { mWhole: "", mNum: "", mDen: "", iNum: "", iDen: "" },
        activeField: null,
        status: {},
        feedback: null,
      },
    };

    const FIELD_ORDER = ["mWhole", "mNum", "mDen", "iNum", "iDen"];
    const FIELD_LABEL = {
      mWhole: "帶分數整數",
      mNum: "帶分數分子",
      mDen: "帶分數分母",
      iNum: "假分數分子",
      iDen: "假分數分母",
    };

    function renderInputField(qKey, fieldKey, extraCls = "") {
      const qState = state[qKey];
      const focused = qState.activeField === fieldKey ? "focused" : "";
      const stCls = qState.status[fieldKey] || "";
      const qNum = qKey === "q1" ? "第1題" : "第2題";
      return `
        <input
          type="text"
          inputmode="none"
          maxlength="2"
          class="p118-num-input ${extraCls} ${focused} ${stCls}"
          data-q="${qKey}"
          data-field="${fieldKey}"
          value="${qState.vals[fieldKey]}"
          placeholder="?"
          aria-label="${qNum}${FIELD_LABEL[fieldKey]}"
        />
      `;
    }

    function renderKeypadInner(qKey) {
      const qState = state[qKey];
      if (!qState.activeField) return "";
      const digits = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
      return `
        <div class="p118-keypad">
          <div class="p118-keypad-head">
            <span>👆 填入：<strong>${FIELD_LABEL[qState.activeField]}</strong></span>
            <span>點擊數字直接輸入</span>
          </div>
          <div class="p118-keypad-grid">
            ${digits
              .map((d) => `<button type="button" class="p118-key-btn" data-q="${qKey}" data-key="${d}">${d}</button>`)
              .join("")}
            <button type="button" class="p118-key-btn fn" data-q="${qKey}" data-key="back">⌫ 退格</button>
            <button type="button" class="p118-key-btn close-kp" data-q="${qKey}" data-key="close">✓ 收起</button>
          </div>
        </div>
      `;
    }

    function syncActiveFieldUI(qKey) {
      const qState = state[qKey];
      if (!qState) return;
      sectionEl.querySelectorAll(`.p118-num-input[data-q="${qKey}"]`).forEach((el) => {
        el.classList.toggle("focused", el.getAttribute("data-field") === qState.activeField);
      });
      const host = sectionEl.querySelector(`[data-kp-host="${qKey}"]`);
      if (host) {
        host.innerHTML = renderKeypadInner(qKey);
      }
    }

    function renderCard(qKey) {
      const isQ1 = qKey === "q1";
      const qState = state[qKey];
      const unitLabel = isQ1 ? "張" : "籠";

      return `
        <article class="p118-try-card">
          <div class="p118-try-qhead">
            <div class="p118-try-qtitle">
              <span class="p118-subnum">${isQ1 ? "1" : "2"}</span>
              ${isQ1 ? "每張紙都平分成 3 份，塗色部分是幾張紙？" : "一籠蒸餃有 8 個，下圖有幾籠？"}
            </div>
            ${audioBtnHTML(
              isQ1 ? "p118_try1" : "p118_try2",
              isQ1
                ? "做做看第一題。每張紙都平分成三份，塗色部分是幾張紙？請用帶分數和假分數表示。"
                : "做做看第二題。一籠蒸餃有八個，看圖想一想，一共有幾籠？請用帶分數和假分數表示。",
              "🔊 聽題目"
            )}
          </div>

          <div class="p118-try-fig">
            ${isQ1 ? buildPaperSVG(qState.showFrame) : buildSteamersSVG(qState.showFrame)}
            <button type="button" class="btn btn-outline" data-try-act="frame" data-q="${qKey}">
              ${isQ1 ? "🔍 框出 1 張" : "🔍 框出 1 籠"}
            </button>
          </div>

          <div class="p118-paren-rows">
            <div class="p118-paren-line">
              <span>帶分數：</span>
              <span class="p118-paren-mark">（</span>
              <div class="p118-frac-editor">
                ${renderInputField(qKey, "mWhole", "whole")}
                <div class="p118-frac-stack">
                  ${renderInputField(qKey, "mNum")}
                  <span class="p118-frac-bar"></span>
                  ${renderInputField(qKey, "mDen")}
                </div>
              </div>
              <span class="p118-paren-mark">）</span>
              <span>${unitLabel}</span>
            </div>

            <div class="p118-paren-line">
              <span>假分數：</span>
              <span class="p118-paren-mark">（</span>
              <div class="p118-frac-editor">
                <div class="p118-frac-stack">
                  ${renderInputField(qKey, "iNum")}
                  <span class="p118-frac-bar"></span>
                  ${renderInputField(qKey, "iDen")}
                </div>
              </div>
              <span class="p118-paren-mark">）</span>
              <span>${unitLabel}</span>
            </div>
          </div>

          <div data-kp-host="${qKey}">${renderKeypadInner(qKey)}</div>

          <div class="btn-group">
            <button type="button" class="btn btn-ok" data-try-act="check" data-q="${qKey}">✅ 檢查</button>
            <button type="button" class="btn btn-warn" data-try-act="reveal" data-q="${qKey}">👀 看解答</button>
            <button type="button" class="btn btn-outline" data-try-act="clear" data-q="${qKey}">🔄 清除</button>
          </div>

          ${qState.feedback ? `<div class="feedback-box ${qState.feedback.tone}">${qState.feedback.html}</div>` : ""}
        </article>
      `;
    }

    function checkQuestion(qKey) {
      const qState = state[qKey];
      const expected =
        qKey === "q1"
          ? { mWhole: 2, mNum: 2, mDen: 3, iNum: 8, iDen: 3 }
          : { mWhole: 1, mNum: 3, mDen: 8, iNum: 11, iDen: 8 };

      const missing = FIELD_ORDER.filter((f) => String(qState.vals[f] || "").trim() === "");
      if (missing.length > 0) {
        qState.activeField = missing[0];
        qState.feedback = {
          tone: "warn",
          html: `還有欄位沒填喔！請填入「${FIELD_LABEL[missing[0]]}」。`,
        };
        playSfx("wrong");
        render();
        return;
      }

      const parsed = {};
      const status = {};
      FIELD_ORDER.forEach((f) => {
        parsed[f] = Number(qState.vals[f]);
        status[f] = parsed[f] === expected[f] ? "ok" : "bad";
      });
      qState.status = status;
      qState.activeField = null;

      const mixedOk = status.mWhole === "ok" && status.mNum === "ok" && status.mDen === "ok";
      const impOk = status.iNum === "ok" && status.iDen === "ok";

      if (mixedOk && impOk) {
        qState.feedback = {
          tone: "ok",
          html:
            qKey === "q1"
              ? `🎉 答對了！帶分數是 ${mixedHTML(2, 2, 3)} 張，假分數是 ${fracHTML(8, 3)} 張。`
              : `🎉 答對了！帶分數是 ${mixedHTML(1, 3, 8)} 籠，假分數是 ${fracHTML(11, 8)} 籠。`,
        };
        const other = qKey === "q1" ? "q2" : "q1";
        playSfx(state[other].feedback?.tone === "ok" ? "fanfare" : "ok");
        render();
        return;
      }

      playSfx("wrong");
      if (qKey === "q2" && (parsed.mDen === 16 || parsed.iDen === 16 || parsed.mDen === 11 || parsed.iDen === 11)) {
        qState.feedback = {
          tone: "bad",
          html: "⚠️ 一籠有 8 個，所以分母是 <strong>8</strong>（不是兩籠合起來的 16 喔）！",
        };
      } else if (qKey === "q1" && (parsed.mDen !== 3 || parsed.iDen !== 3)) {
        qState.feedback = {
          tone: "bad",
          html: "⚠️ 每 1 張紙平分成 3 份，所以分母都是 <strong>3</strong>（不是 9 喔）！",
        };
      } else if (mixedOk && !impOk) {
        qState.feedback = {
          tone: "bad",
          html: "👍 帶分數對了！假分數請數出全部總共有幾份當分子，分母不變喔！",
        };
      } else if (!mixedOk && impOk) {
        qState.feedback = {
          tone: "bad",
          html: "👍 假分數對了！帶分數先寫滿幾張（籠）當整數，再寫多出的部分喔！",
        };
      } else {
        qState.feedback = {
          tone: "bad",
          html: "🤔 再數一次圖形看看，可以先點「🔍 框出整體」確認分母喔！",
        };
      }
      render();
    }

    function revealQuestion(qKey) {
      const qState = state[qKey];
      if (qKey === "q1") {
        qState.vals = { mWhole: "2", mNum: "2", mDen: "3", iNum: "8", iDen: "3" };
        qState.feedback = {
          tone: "ok",
          html: `👀 解答：帶分數 ${mixedHTML(2, 2, 3)} 張、假分數 ${fracHTML(8, 3)} 張（共 8 個 ${fracHTML(1, 3)} 張）。`,
        };
      } else {
        qState.vals = { mWhole: "1", mNum: "3", mDen: "8", iNum: "11", iDen: "8" };
        qState.feedback = {
          tone: "ok",
          html: `👀 解答：帶分數 ${mixedHTML(1, 3, 8)} 籠、假分數 ${fracHTML(11, 8)} 籠（共 11 個 ${fracHTML(1, 8)} 籠）。`,
        };
      }
      qState.status = { mWhole: "ok", mNum: "ok", mDen: "ok", iNum: "ok", iDen: "ok" };
      qState.activeField = null;
      playSfx("combine");
      render();
    }

    function applyKey(qKey, key) {
      const qState = state[qKey];
      const field = qState.activeField;
      if (!field) return;

      if (key === "close") {
        qState.activeField = null;
        playSfx("tap");
        render();
        return;
      }
      if (key === "back") {
        qState.vals[field] = qState.vals[field].slice(0, -1);
        delete qState.status[field];
        playSfx("tap");
        render();
        return;
      }

      const next = `${qState.vals[field]}${key}`.slice(0, 2);
      qState.vals[field] = next;
      delete qState.status[field];
      playSfx("tap");

      const curIdx = FIELD_ORDER.indexOf(field);
      const isTwoDigit = qKey === "q2" && field === "iNum";
      if (next.length >= 2 || (!isTwoDigit && next.length === 1)) {
        if (curIdx >= 0 && curIdx < FIELD_ORDER.length - 1) {
          qState.activeField = FIELD_ORDER[curIdx + 1];
        }
      }
      render();
    }

    function render() {
      sectionEl.innerHTML = `
        <div class="p118-try-banner">
          <span class="page-tag">P.118</span>
          <span class="p118-try-badge">做做看</span>
          <span class="p118-try-lead">用帶分數和假分數表示。</span>
        </div>

        <div class="tb-grid-2">
          ${renderCard("q1")}
          ${renderCard("q2")}
        </div>
      `;
    }

    sectionEl.addEventListener("focusin", (e) => {
      const inp = e.target.closest(".p118-num-input[data-q][data-field]");
      if (!inp) return;
      const qKey = inp.getAttribute("data-q");
      const field = inp.getAttribute("data-field");
      if (!state[qKey]) return;
      if (state[qKey].activeField !== field) {
        state[qKey].activeField = field;
        syncActiveFieldUI(qKey);
      }
    });

    sectionEl.addEventListener("input", (e) => {
      const inp = e.target.closest(".p118-num-input[data-q][data-field]");
      if (!inp) return;
      const qKey = inp.getAttribute("data-q");
      const field = inp.getAttribute("data-field");
      const cleaned = inp.value.replace(/[^0-9]/g, "").slice(0, 2);
      if (inp.value !== cleaned) inp.value = cleaned;
      if (state[qKey]) {
        state[qKey].vals[field] = cleaned;
        delete state[qKey].status[field];
      }
    });

    sectionEl.addEventListener("keydown", (e) => {
      if (e.key !== "Enter") return;
      const inp = e.target.closest(".p118-num-input[data-q]");
      if (!inp) return;
      e.preventDefault();
      checkQuestion(inp.getAttribute("data-q"));
    });

    sectionEl.addEventListener("click", (e) => {
      const inp = e.target.closest(".p118-num-input[data-q][data-field]");
      if (inp) {
        const qKey = inp.getAttribute("data-q");
        const field = inp.getAttribute("data-field");
        if (state[qKey] && state[qKey].activeField !== field) {
          state[qKey].activeField = field;
          playSfx("tap");
          syncActiveFieldUI(qKey);
        } else if (state[qKey] && !sectionEl.querySelector(`[data-kp-host="${qKey}"] .p118-keypad`)) {
          syncActiveFieldUI(qKey);
        }
        return;
      }

      const keyBtn = e.target.closest(".p118-key-btn[data-q][data-key]");
      if (keyBtn) {
        applyKey(keyBtn.getAttribute("data-q"), keyBtn.getAttribute("data-key"));
        return;
      }

      const actBtn = e.target.closest("[data-try-act][data-q]");
      if (!actBtn) return;
      const qKey = actBtn.getAttribute("data-q");
      const act = actBtn.getAttribute("data-try-act");
      const qState = state[qKey];
      if (!qState) return;

      if (act === "frame") {
        qState.showFrame = !qState.showFrame;
        playSfx("tap");
        render();
      } else if (act === "check") {
        checkQuestion(qKey);
      } else if (act === "reveal") {
        revealQuestion(qKey);
      } else if (act === "clear") {
        qState.vals = { mWhole: "", mNum: "", mDen: "", iNum: "", iDen: "" };
        qState.status = {};
        qState.feedback = null;
        qState.activeField = null;
        playSfx("tap");
        render();
      }
    });

    render();
  }

  /* =========================================================
   * 3. 分頁 quiz：🏆 活動 1 挑戰 6 題
   * ======================================================= */
  function buildQuizCakeSVG() {
    function drawCake(cx, cy, shadedSlices, title) {
      const r = 64;
      let slices = "";
      for (let i = 0; i < 8; i++) {
        const a1 = ((i * 45 - 90) * Math.PI) / 180;
        const a2 = (((i + 1) * 45 - 90) * Math.PI) / 180;
        const x1 = cx + r * Math.cos(a1);
        const y1 = cy + r * Math.sin(a1);
        const x2 = cx + r * Math.cos(a2);
        const y2 = cy + r * Math.sin(a2);
        const isShaded = i < shadedSlices;
        const fill = isShaded ? "#fb923c" : "#f8fafc";
        const stroke = isShaded ? "#9a3412" : "#cbd5e1";
        slices += `<path d="M ${cx} ${cy} L ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${fill}" stroke="${stroke}" stroke-width="2.2"/>`;
      }
      return `
        <g>
          ${slices}
          <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#7c2d12" stroke-width="2.8"/>
          <text x="${cx}" y="${cy + r + 24}" text-anchor="middle" font-size="14.5" font-weight="900" fill="#334155">${title}</text>
        </g>
      `;
    }

    return `
      <svg viewBox="0 0 420 206" role="img" aria-label="2 個各平分成 8 塊的蛋糕，第 1 個 8 塊全拿，第 2 個拿 3 塊">
        <rect x="112" y="4" width="196" height="24" rx="12" fill="#ffedd5" stroke="#ea580c" stroke-width="1.8"/>
        <text x="210" y="21" text-anchor="middle" font-size="14" font-weight="900" fill="#9a3412">1 個蛋糕平分成 8 塊</text>
        ${drawCake(120, 102, 8, "第 1 個（拿 8 塊）")}
        ${drawCake(300, 102, 3, "第 2 個（拿 3 塊）")}
      </svg>
    `;
  }

  function buildQuizEggsSVG() {
    function drawCarton(sx, sy, eggs, title) {
      let slots = "";
      for (let row = 0; row < 2; row++) {
        for (let col = 0; col < 5; col++) {
          const idx = row * 5 + col;
          const cx = sx + 22 + col * 34;
          const cy = sy + 24 + row * 36;
          slots += `<circle cx="${cx}" cy="${cy}" r="13" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.4"/>`;
          if (idx < eggs) {
            slots += `<ellipse cx="${cx}" cy="${cy}" rx="10.5" ry="12.5" fill="#fde68a" stroke="#b45309" stroke-width="2"/>`;
          }
        }
      }
      return `
        <g>
          <rect x="${sx - 6}" y="${sy - 6}" width="192" height="96" rx="14" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="6 4"/>
          <rect x="${sx}" y="${sy}" width="180" height="84" rx="12" fill="#f8fafc" stroke="#475569" stroke-width="2.2"/>
          ${slots}
          <text x="${sx + 90}" y="${sy + 108}" text-anchor="middle" font-size="14.5" font-weight="900" fill="#334155">${title}</text>
        </g>
      `;
    }

    return `
      <svg viewBox="0 0 460 162" role="img" aria-label="2 盒雞蛋，1 盒有 10 個，一滿盒又多出 4 個">
        <rect x="155" y="4" width="150" height="24" rx="12" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
        <text x="230" y="21" text-anchor="middle" font-size="14" font-weight="900" fill="#991b1b">1 盒＝10 個</text>
        ${drawCarton(24, 40, 10, "滿盒（10 個）")}
        ${drawCarton(256, 40, 4, "多出 4 個")}
      </svg>
    `;
  }

  function buildQuizPapers4SVG() {
    function drawSheet(sx, sy, shaded, title) {
      let strips = "";
      for (let i = 0; i < 4; i++) {
        const px = sx + i * 42;
        const fill = i < shaded ? "#38bdf8" : "#ffffff";
        strips += `<rect x="${px}" y="${sy}" width="42" height="72" fill="${fill}" stroke="#0369a1" stroke-width="2"/>`;
      }
      return `
        <g>
          <rect x="${sx + 48}" y="6" width="72" height="24" rx="12" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
          <text x="${sx + 84}" y="23" text-anchor="middle" font-size="14" font-weight="900" fill="#1e40af">1 張</text>
          ${strips}
          <rect x="${sx}" y="${sy}" width="168" height="72" fill="none" stroke="#0f172a" stroke-width="2.6" rx="4"/>
          <text x="${sx + 84}" y="${sy + 94}" text-anchor="middle" font-size="14.5" font-weight="900" fill="#334155">${title}</text>
        </g>
      `;
    }

    return `
      <svg viewBox="0 0 430 148" role="img" aria-label="2 張平分成 4 份的長方形紙，共塗 6 份">
        ${drawSheet(24, 38, 4, "第 1 張（塗 4 份）")}
        ${drawSheet(238, 38, 2, "第 2 張（塗 2 份）")}
      </svg>
    `;
  }

  function renderQuiz(sectionEl) {
    const LETTERS = ["A", "B", "C", "D"];
    const QUESTIONS = [
      {
        audioId: "quiz_1",
        fallbackText: "挑戰第一題。下列哪一個分數是真分數？",
        titleHTML: "下列哪一個分數是「<span class='hl-ok'>真分數</span>」？",
        options: [
          { html: fracHTML(9, 8), correct: false },
          { html: fracHTML(8, 9), correct: true },
          { html: fracHTML(9, 9), correct: false },
          { html: mixedHTML(1, 8, 9), correct: false },
        ],
        explainHTML: `真分數的「分子必須比分母小」！${fracHTML(8, 9)} 的分子 8 ＜ 分母 9，所以是真分數。${fracHTML(9, 8)} 和 ${fracHTML(9, 9)}（分子等於分母）都是假分數，${mixedHTML(1, 8, 9)} 是帶分數。`,
      },
      {
        audioId: "quiz_2",
        fallbackText: "挑戰第二題。分子和分母一樣大的六分之六，屬於哪一種分數？",
        titleHTML: `分子和分母一樣大的 ${fracHTML(6, 6)}，屬於哪一種分數？`,
        options: [
          { html: "真分數", correct: false },
          { html: "假分數", correct: true },
          { html: "帶分數", correct: false },
        ],
        explainHTML: `${fracHTML(6, 6)} 分子和分母一樣大，等於 1，在數學上屬於「假分數」！因為假分數包含「分子大於分母」和「分子等於分母」兩種情況。`,
      },
      {
        audioId: "quiz_3",
        fallbackText: "挑戰第三題。每個蛋糕平分成八塊，拿了十一塊，合起來是幾個蛋糕？",
        titleHTML: "每個蛋糕平分成 <span class='kw'>8 塊</span>，拿了 <span class='hl-blue'>11 塊</span>，合起來是幾個蛋糕？",
        svgHTML: buildQuizCakeSVG(),
        options: [
          { html: `${fracHTML(8, 11)} 個`, correct: false },
          { html: `${mixedHTML(1, 1, 8)} 個`, correct: false },
          { html: `${mixedHTML(1, 3, 8)} 個`, correct: true },
          { html: `${mixedHTML(3, 1, 8)} 個`, correct: false },
        ],
        explainHTML: `1 個蛋糕有 8 塊，拿了 11 塊就是 ${fracHTML(11, 8)} 個。把其中 8 塊合成 1 個完整蛋糕後，還剩下 11－8＝3 塊，也就是 ${fracHTML(3, 8)} 個，合起來是 ${mixedHTML(1, 3, 8)} 個蛋糕！`,
      },
      {
        audioId: "quiz_4",
        fallbackText: "挑戰第四題。一盒雞蛋有十個，一滿盒又多出四個雞蛋，合起來是多少盒雞蛋？",
        titleHTML: "一盒雞蛋有 <span class='kw'>10 個</span>，一滿盒又多出 <span class='hl-blue'>4 個</span>雞蛋，合起來是多少盒雞蛋？",
        svgHTML: buildQuizEggsSVG(),
        options: [
          { html: `${fracHTML(14, 20)} 盒`, correct: false },
          { html: `${mixedHTML(1, 4, 10)} 盒`, correct: true },
          { html: `${mixedHTML(4, 1, 10)} 盒`, correct: false },
          { html: `${fracHTML(4, 10)} 盒`, correct: false },
        ],
        explainHTML: `一盒是 10 個，所以分母是 <strong>10</strong>（不是兩盒合起來的 20 喔！）。一滿盒是 1 盒，多出 4 個是 ${fracHTML(4, 10)} 盒，合起來是 ${mixedHTML(1, 4, 10)} 盒。`,
      },
      {
        audioId: "quiz_5",
        fallbackText: "挑戰第五題。每張長方形紙平分成四份，圖中塗色部分一共有六份，是幾張紙？",
        titleHTML: "每張長方形紙平分成 <span class='kw'>4 份</span>，圖中塗色部分一共有 <span class='hl-blue'>6 份</span>，是幾張紙？",
        svgHTML: buildQuizPapers4SVG(),
        options: [
          { html: `${fracHTML(6, 8)} 張`, correct: false },
          { html: `${fracHTML(4, 6)} 張`, correct: false },
          { html: `${fracHTML(6, 4)} 張`, correct: true },
          { html: `${mixedHTML(2, 2, 4)} 張`, correct: false },
        ],
        explainHTML: `先找「1 張」是多少：每 1 張紙平分成 4 份，所以 1 份是 ${fracHTML(1, 4)} 張（分母是 4，不是兩張合起來的 8！）。塗色有 6 份，就是 6 個 ${fracHTML(1, 4)} 張 ＝ ${fracHTML(6, 4)} 張。`,
      },
      {
        audioId: "quiz_6",
        fallbackText: "挑戰第六題。關於分數和一的大小關係，哪一句話是正確的？",
        titleHTML: "關於分數和 <span class='kw'>1</span> 的大小關係，哪一句話是正確的？",
        options: [
          { html: "假分數一定比 1 大", correct: false },
          { html: "真分數可以等於 1", correct: false },
          { html: "假分數一定比 1 大或等於 1", correct: true },
          { html: "帶分數可能比 1 小", correct: false },
        ],
        explainHTML: `真分數一定比 1 小；帶分數一定比 1 大；假分數除了分子＞分母（大於 1），還包含分子＝分母（例如 ${fracHTML(6, 6)}＝1），所以「假分數一定比 1 大或等於 1」才對！`,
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
        return `<button type="button" class="q-dot ${cls}" data-quiz-jump="${idx}" aria-label="第 ${idx + 1} 題">${idx + 1}</button>`;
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
      let msg = "💪 加油！點擊上方題號看看圖解和說明，再挑戰一次一定會更棒！";
      if (score === QUESTIONS.length) {
        msg = "🌟 太厲害了！6 題全對滿分過關，真分數、假分數和帶分數都完全掌握囉！";
      } else if (score >= 4) {
        msg = "👏 表現很優秀！可以點上方題號回顧每一題的解說，試著衝向滿分！";
      }

      const pills = QUESTIONS.map((q, idx) => {
        const isOk = state.answers[idx] !== null && q.options[state.answers[idx]]?.correct;
        return `<button type="button" class="pill ${isOk ? "ok" : "warn"}" data-quiz-jump="${idx}">第 ${idx + 1} 題 ${isOk ? "⭕" : "🔎 看解析"}</button>`;
      }).join("");

      return `
        <div class="p118-summary-card">
          <div class="p118-summary-badge">🏆 挑戰完成！得分：${score} / ${QUESTIONS.length} 題</div>
          <p class="p118-summary-msg">${msg}</p>
          <div class="p118-summary-list">${pills}</div>
          <button type="button" class="btn btn-primary" data-quiz-act="restart">🔄 再挑戰一次</button>
        </div>
      `;
    }

    function renderQuestionBody() {
      const q = QUESTIONS[state.cur];
      const chosen = state.answers[state.cur];
      const locked = chosen !== null;
      const isRight = locked && Boolean(q.options[chosen]?.correct);
      const gridCls = q.options.length === 3 ? "opt-grid one-col" : "opt-grid";

      const optsHTML = q.options
        .map((opt, idx) => {
          let cls = "";
          if (locked) {
            if (opt.correct) cls = "correct";
            else if (chosen === idx) cls = "wrong";
          }
          return `
            <button type="button" class="opt-btn ${cls}" data-quiz-opt="${idx}" ${locked ? "disabled" : ""}>
              <span class="p118-opt-letter">${LETTERS[idx]}</span>
              <span>${opt.html}</span>
            </button>
          `;
        })
        .join("");

      const allDone = getAnsweredCount() === QUESTIONS.length;
      const nextBtnHTML = locked
        ? state.cur < QUESTIONS.length - 1
          ? `<button type="button" class="btn btn-primary" data-quiz-act="next">下一題 →</button>`
          : `<button type="button" class="btn btn-ok" data-quiz-act="summary">🏆 看挑戰總結</button>`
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

          ${q.svgHTML ? `<div class="p118-quiz-fig">${q.svgHTML}</div>` : ""}

          <div class="${gridCls}">${optsHTML}</div>

          ${
            locked
              ? `<div class="feedback-box ${isRight ? "ok" : "bad"}">
                  ${isRight ? "✅ 答對了！" : "❌ 再看看解析："} ${q.explainHTML}
                </div>`
              : ""
          }

          <div class="p118-quiz-footer">
            <div class="btn-group">
              <button type="button" class="btn btn-outline" data-quiz-act="prev" ${state.cur === 0 ? "disabled" : ""}>← 上一題</button>
              ${allDone ? `<button type="button" class="btn btn-warn" data-quiz-act="summary">🏆 查看總結</button>` : ""}
            </div>
            <div class="btn-group">
              ${nextBtnHTML}
            </div>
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
      const jumpBtn = e.target.closest("[data-quiz-jump]");
      if (jumpBtn) {
        const idx = Number(jumpBtn.getAttribute("data-quiz-jump"));
        if (!Number.isNaN(idx) && idx >= 0 && idx < QUESTIONS.length) {
          state.cur = idx;
          state.showSummary = false;
          playSfx("tap");
          render();
        }
        return;
      }

      const optBtn = e.target.closest("[data-quiz-opt]");
      if (optBtn) {
        if (state.answers[state.cur] !== null) return;
        const optIdx = Number(optBtn.getAttribute("data-quiz-opt"));
        const q = QUESTIONS[state.cur];
        if (Number.isNaN(optIdx) || !q.options[optIdx]) return;
        state.answers[state.cur] = optIdx;
        const isCorrect = Boolean(q.options[optIdx].correct);
        playSfx(isCorrect ? "ok" : "wrong");
        render();
        return;
      }

      const actBtn = e.target.closest("[data-quiz-act]");
      if (!actBtn) return;
      const act = actBtn.getAttribute("data-quiz-act");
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
    app.registerPanel("p118_sort", renderP118Sort);
    app.registerPanel("p118_try", renderP118Try);
    app.registerPanel("quiz", renderQuiz);
  }
})();
