(() => {
  "use strict";

  const STYLE_ID = "p124-styles";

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
       * P.124–125 活動 3 減法、動動腦與挑戰 局部樣式
       * ======================================================= */
      .p124-head-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 10px;
      }

      .p124-head-left {
        flex: 1 1 280px;
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
        font-size: clamp(18.5px, 1.9vw, 22.5px);
        font-weight: 900;
        line-height: 1.65;
        color: var(--text);
      }

      .p124-num-circle {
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

      .p124-subnum {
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

      .p124-subtabs {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 8px;
      }

      .p124-v-visual {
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

      .p124-v-visual svg {
        width: 100%;
        height: auto;
        display: block;
      }

      .p124-v-formula {
        background: #ffffff;
        border: 2px solid #bfdbfe;
        border-radius: 12px;
        padding: 12px 14px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 10px;
        width: 100%;
      }

      .p124-eq-stack {
        font-size: clamp(20px, 2vw, 24px);
        font-weight: 900;
        color: #0f172a;
        justify-content: center;
      }

      .p124-final {
        color: #dc2626;
      }

      .p124-ans-pill {
        display: inline-flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 6px;
        color: #be123c;
        background: #ffe4e6;
        border: 2px solid #fb7185;
        border-radius: 12px;
        padding: 5px 14px;
        font-size: 20px;
        font-weight: 900;
        line-height: 1.4;
      }

      .p124-live-bar {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-wrap: wrap;
        gap: 8px;
        padding: 6px 14px;
        border-radius: 12px;
        background: #f0f9ff;
        border: 2px solid #7dd3fc;
        color: #0369a1;
        font-size: 17.5px;
        font-weight: 900;
      }

      .p124-strat-bubble {
        background: #ffffff;
        border: 2px solid #a7d188;
        border-radius: 12px;
        padding: 7px 12px;
        font-size: 16px;
        font-weight: 900;
        color: #14532d;
        line-height: 1.6;
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 4px;
      }

      .p124-steps-box {
        background: #ffffff;
        border: 1.5px solid #d1e7bd;
        border-radius: 12px;
        padding: 10px 14px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 120px;
      }

      /* 起司與方塊逐片／逐格互動 */
      .p124-drag-ghost {
        position: fixed;
        z-index: 9999;
        pointer-events: none;
        transform: translate(-50%, -50%) scale(1.06);
        box-shadow: 0 12px 24px rgba(15, 23, 42, 0.24);
        opacity: 0.92;
      }

      .p124-cheese-tray {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 14px;
        width: 100%;
      }

      .p124-cheese-pack {
        min-width: 180px;
        min-height: 120px;
        padding: 14px 22px;
        border-radius: 14px;
        border: 3px solid #b45309;
        background: linear-gradient(180deg, #fef08a 0%, #fde047 100%);
        color: #92400e;
        font-size: 22px;
        font-weight: 900;
        cursor: pointer;
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 4px;
        box-shadow: 0 4px 10px rgba(180, 83, 9, 0.16);
      }

      .p124-cheese-slices-grid {
        display: grid;
        grid-template-columns: repeat(6, minmax(0, 1fr));
        gap: 8px;
        width: 100%;
        max-width: 640px;
      }

      .p124-cheese-slice {
        min-width: 48px;
        min-height: 52px;
        padding: 6px 8px;
        border-radius: 10px;
        border: 2.5px solid #d97706;
        background: #fde047;
        color: #92400e;
        font-size: 16px;
        font-weight: 900;
        cursor: pointer;
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        transition: transform 0.12s ease, opacity 0.14s ease, background 0.14s ease;
      }

      .p124-cheese-slice.used {
        background: #f8fafc;
        border-style: dashed;
        border-color: #cbd5e1;
        color: #94a3b8;
        opacity: 0.52;
      }

      /* P.124 ⑥ 公斤方塊與拆格 */
      .p124-kg-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 10px;
        width: 100%;
      }

      .p124-kg-block {
        min-width: 104px;
        min-height: 68px;
        padding: 8px 12px;
        border-radius: 12px;
        border: 2.5px solid #c2410c;
        background: #fed7aa;
        color: #9a3412;
        font-size: 17.5px;
        font-weight: 900;
        cursor: pointer;
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 2px;
        transition: transform 0.12s ease, opacity 0.14s ease, background 0.14s ease;
      }

      .p124-kg-block.borrow-target {
        border-color: #2563eb;
        box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.18);
      }

      .p124-kg-block.used {
        background: #f1f5f9;
        border-style: dashed;
        border-color: #94a3b8;
        color: #64748b;
        opacity: 0.5;
      }

      .p124-split-group {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        justify-content: center;
        gap: 6px;
        padding: 8px;
        border-radius: 12px;
        border: 2.5px solid #2563eb;
        background: #eff6ff;
      }

      .p124-unit-cell {
        min-width: 48px;
        min-height: 52px;
        padding: 4px 6px;
        border-radius: 9px;
        border: 2px solid #2563eb;
        background: #bfdbfe;
        color: #1e3a8a;
        font-size: 15px;
        font-weight: 900;
        cursor: pointer;
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        transition: opacity 0.14s ease, background 0.14s ease;
      }

      .p124-unit-cell.orig {
        border-color: #16a34a;
        background: #bbf7d0;
        color: #14532d;
      }

      .p124-unit-cell.used {
        background: #f8fafc;
        border-style: dashed;
        border-color: #94a3b8;
        color: #94a3b8;
        opacity: 0.45;
      }

      /* P.125 ⑦ 拆箱視覺條 */
      .p124-crate-strip {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        width: 100%;
        padding: 8px 10px;
        border-radius: 12px;
        background: #fffdf5;
        border: 1.5px solid #fde68a;
      }

      .p124-crate-row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 8px;
      }

      .p124-crate {
        min-width: 74px;
        min-height: 52px;
        padding: 6px 10px;
        border-radius: 10px;
        border: 2.5px solid #b45309;
        background: #fde68a;
        color: #78350f;
        font-size: 15.5px;
        font-weight: 900;
        cursor: pointer;
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      .p124-crate.borrow-target {
        border-color: #2563eb;
        box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.18);
      }

      .p124-crate.used {
        background: #f1f5f9;
        border-style: dashed;
        border-color: #94a3b8;
        color: #94a3b8;
        opacity: 0.48;
      }

      .p124-cell16-grid {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 5px;
        padding: 6px;
        border-radius: 10px;
        border: 2px dashed #3b82f6;
        background: #eff6ff;
      }

      .p124-cell16 {
        min-width: 48px;
        min-height: 48px;
        padding: 2px 4px;
        border-radius: 8px;
        border: 2px solid #2563eb;
        background: #dbeafe;
        color: #1e40af;
        font-size: 14px;
        font-weight: 900;
        cursor: pointer;
        touch-action: none;
        user-select: none;
        -webkit-user-select: none;
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      .p124-cell16.orig {
        border-color: #16a34a;
        background: #dcfce7;
        color: #166534;
      }

      .p124-cell16.used {
        background: #f8fafc;
        border-style: dashed;
        border-color: #94a3b8;
        color: #94a3b8;
        opacity: 0.42;
      }

      /* 做做看 3 題等高填格 */
      .p124-try-badge {
        display: inline-flex;
        align-items: center;
        padding: 4px 14px;
        border-radius: 999px;
        background: #65a30d;
        color: #ffffff;
        font-size: 16.5px;
        font-weight: 900;
      }

      .p124-try-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 10px;
      }

      .p124-try-card {
        background: #ffffff;
        border: 2px solid var(--border);
        border-radius: 14px;
        padding: 12px;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
      }

      .p124-try-card.ok {
        border-color: #22c55e;
        background: #f0fdf4;
      }

      .p124-try-card.bad {
        border-color: #ef4444;
        background: #fef2f2;
      }

      .p124-try-eq {
        font-size: 21px;
        font-weight: 900;
        color: #0f172a;
      }

      .p124-whole-num {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
        font-weight: 900;
      }

      .p124-num-slot {
        min-width: 48px;
        min-height: 48px;
        height: 48px;
        padding: 0 8px;
        border-radius: 10px;
        border: 2.5px solid #93c5fd;
        background: #f8fbff;
        color: #1e3a8a;
        font-size: 20px;
        font-weight: 900;
        cursor: pointer;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
        user-select: none;
        -webkit-user-select: none;
      }

      .p124-num-slot.focused {
        border-color: #1d4ed8;
        background: #dbeafe;
        box-shadow: 0 0 0 3px rgba(29, 78, 216, 0.22);
      }

      .p124-num-slot.ok {
        border-color: #16a34a;
        background: #dcfce7;
        color: #14532d;
      }

      .p124-num-slot.bad {
        border-color: #dc2626;
        background: #fee2e2;
        color: #7f1d1d;
      }

      .p124-slot-frac {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        vertical-align: middle;
      }

      .p124-slot-mixed {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        vertical-align: middle;
      }

      .p124-slot-bar {
        display: block;
        width: 100%;
        min-width: 50px;
        height: 3px;
        background: #0f172a;
        border-radius: 2px;
        margin: 3px 0;
      }

      /* 觸控數字鍵盤 */
      .p124-keypad {
        background: #f1f5f9;
        border: 2px solid #93c5fd;
        border-radius: 14px;
        padding: 8px 10px;
        display: flex;
        flex-direction: column;
        gap: 6px;
      }

      .p124-keypad-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        font-size: 14px;
        font-weight: 800;
        color: #334155;
      }

      .p124-keypad-grid {
        display: grid;
        grid-template-columns: repeat(6, minmax(0, 1fr));
        gap: 6px;
      }

      .p124-key-btn {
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

      .p124-key-btn.fn {
        background: #fff1f2;
        border-color: #fda4af;
        color: #9f1239;
        font-size: 15px;
      }

      .p124-key-btn.ok-kp {
        background: #eff6ff;
        border-color: #93c5fd;
        color: #1e40af;
        font-size: 15px;
      }

      /* P.125 採草莓二維表 */
      .p124-table-wrap {
        width: 100%;
        overflow-x: auto;
      }

      .p124-table {
        width: 100%;
        max-width: 620px;
        margin: 0 auto;
        border-collapse: collapse;
        background: #ffffff;
        border-radius: 12px;
        overflow: hidden;
        font-size: clamp(16.5px, 1.7vw, 19px);
        font-weight: 900;
      }

      .p124-table th,
      .p124-table td {
        border: 2px solid #cbd5e1;
        padding: 7px 10px;
        text-align: center;
        vertical-align: middle;
      }

      .p124-table th {
        background: #f1f5f9;
        color: #334155;
      }

      .p124-table tr.hl-row td {
        background: #fffbeb;
      }

      .p124-table td.hl-cell,
      .p124-table th.hl-cell {
        background: #fef3c7;
        color: #92400e;
        border-color: #f59e0b;
      }

      .p124-conflict-pill {
        background: #fffbeb;
        border: 2px solid #fcd34d;
        border-radius: 12px;
        padding: 5px 14px;
        font-size: 16.5px;
        font-weight: 900;
        color: #92400e;
      }

      /* P.125 動動腦分數金字塔 */
      .p124-brain-badge {
        display: inline-flex;
        align-items: center;
        padding: 4px 14px;
        border-radius: 999px;
        background: #0284c7;
        color: #ffffff;
        font-size: 17px;
        font-weight: 900;
      }

      .p124-pyr-card {
        background: #ffffff;
        border: 2px solid #bfdbfe;
        border-radius: 16px;
        padding: 12px;
        box-shadow: var(--shadow-sm);
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 10px;
      }

      .p124-pyr-head {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px;
      }

      .p124-ex-pill {
        background: #f0f9ff;
        border: 1.5px solid #7dd3fc;
        border-radius: 10px;
        padding: 4px 10px;
        font-size: 16px;
        font-weight: 900;
        color: #0369a1;
      }

      .p124-pyramid {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4px;
        width: 100%;
      }

      .p124-pyr-row {
        display: flex;
        align-items: stretch;
        justify-content: center;
        gap: 4px;
        flex-wrap: nowrap;
      }

      .p124-brick {
        min-width: 78px;
        min-height: 78px;
        padding: 6px 8px;
        border: 2.5px solid #60a5fa;
        border-radius: 10px;
        background: #eff6ff;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        font-size: 21px;
        font-weight: 900;
        color: #0f172a;
      }

      .p124-brick.editable {
        background: #ffffff;
        border-color: #2563eb;
      }

      .p124-brick.ok {
        background: #f0fdf4;
        border-color: #16a34a;
      }

      .p124-brick.bad {
        background: #fff1f2;
        border-color: #dc2626;
      }

      /* 挑戰 6 題 */
      .p124-quiz-fig {
        padding: 8px 12px;
        border-radius: 14px;
        background: #f8fbff;
        border: 2px solid #bfdbfe;
        display: flex;
        justify-content: center;
      }

      .p124-quiz-fig svg {
        max-width: 480px;
        width: 100%;
        height: auto;
      }

      .p124-opt-letter {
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

      .opt-btn.correct .p124-opt-letter {
        background: var(--ok);
        color: #ffffff;
      }

      .opt-btn.wrong .p124-opt-letter {
        background: var(--red);
        color: #ffffff;
      }

      .p124-quiz-footer {
        margin-top: 8px;
        padding-top: 10px;
        border-top: 2px solid #e2e8f0;
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 8px;
      }

      .p124-summary-card {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        gap: 14px;
        padding: 18px 14px;
      }

      .p124-summary-badge {
        padding: 10px 22px;
        border-radius: 999px;
        background: #fef3c7;
        border: 3px solid #f59e0b;
        color: #92400e;
        font-size: 24px;
        font-weight: 900;
      }

      .p124-summary-msg {
        font-size: 19.5px;
        font-weight: 900;
        line-height: 1.6;
        color: #1e3a8a;
        max-width: 660px;
      }

      .p124-summary-list {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 8px;
      }

      @media (max-width: 860px) {
        .p124-try-grid,
        .p124-pyr-grid {
          grid-template-columns: minmax(0, 1fr);
        }

        .p124-cheese-slices-grid {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }
      }

      @media (max-width: 680px) {
        .p124-keypad-grid {
          grid-template-columns: repeat(4, minmax(0, 1fr));
        }

        .p124-cheese-slices-grid {
          grid-template-columns: repeat(3, minmax(0, 1fr));
        }

        .p124-brick {
          min-width: 68px;
          padding: 4px 5px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function renderKeypadHTML(label, keyTarget) {
    const digits = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
    return `
      <div class="p124-keypad">
        <div class="p124-keypad-head">
          <span>輸入：<strong>${label}</strong></span>
        </div>
        <div class="p124-keypad-grid">
          ${digits
            .map((d) => `<button type="button" class="p124-key-btn" data-kp-target="${keyTarget}" data-kp-val="${d}">${d}</button>`)
            .join("")}
          <button type="button" class="p124-key-btn fn" data-kp-target="${keyTarget}" data-kp-val="back">⌫ 退格</button>
          <button type="button" class="p124-key-btn ok-kp" data-kp-target="${keyTarget}" data-kp-val="close">✓ 收起</button>
        </div>
      </div>
    `;
  }

  /* 共用：拖出即扣除的輕量 Pointer Events 輔助器 */
  function attachDragOutDeduction(containerEl, selector, onDeductByDrag) {
    let dragCtx = null;
    let suppressUntil = 0;

    function cleanup() {
      if (dragCtx) {
        if (dragCtx.captured && dragCtx.el) {
          try {
            dragCtx.el.releasePointerCapture(dragCtx.pointerId);
          } catch (_) {}
        }
        if (dragCtx.ghost && dragCtx.ghost.parentNode) {
          dragCtx.ghost.remove();
        }
      }
      dragCtx = null;
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
    }

    function onMove(e) {
      if (!dragCtx || e.pointerId !== dragCtx.pointerId) return;
      const dist = Math.hypot(e.clientX - dragCtx.startX, e.clientY - dragCtx.startY);
      if (!dragCtx.active && dist > 6) {
        dragCtx.active = true;
        try {
          dragCtx.el.setPointerCapture(e.pointerId);
          dragCtx.captured = true;
        } catch (_) {}
        const ghost = dragCtx.el.cloneNode(true);
        ghost.classList.add("p124-drag-ghost");
        ghost.style.width = `${dragCtx.el.offsetWidth}px`;
        ghost.style.height = `${dragCtx.el.offsetHeight}px`;
        document.body.appendChild(ghost);
        dragCtx.ghost = ghost;
      }
      if (dragCtx.active && dragCtx.ghost) {
        e.preventDefault();
        dragCtx.ghost.style.left = `${e.clientX}px`;
        dragCtx.ghost.style.top = `${e.clientY}px`;
      }
    }

    function onUp(e) {
      if (!dragCtx || e.pointerId !== dragCtx.pointerId) return;
      const wasActive = dragCtx.active;
      const dist = Math.hypot(e.clientX - dragCtx.startX, e.clientY - dragCtx.startY);
      const el = dragCtx.el;
      cleanup();
      if (wasActive) {
        suppressUntil = Date.now() + 140;
        if (dist > 26) {
          onDeductByDrag(el);
        }
      }
    }

    function onCancel() {
      cleanup();
    }

    containerEl.addEventListener("pointerdown", (e) => {
      if (e.isPrimary === false) return;
      if (e.button && e.button !== 0) return;
      const target = e.target.closest(selector);
      if (!target || target.classList.contains("used")) return;
      cleanup();
      dragCtx = {
        pointerId: e.pointerId,
        el: target,
        startX: e.clientX,
        startY: e.clientY,
        active: false,
        captured: false,
        ghost: null,
      };
      window.addEventListener("pointermove", onMove, { passive: false });
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onCancel);
    });

    return () => Date.now() < suppressUntil;
  }

  /* =========================================================
   * 1. 分頁 p124_q5：課本 P.124 ⑤ 整數減真分數（逐片切開扣除）
   * ======================================================= */
  function renderP124Q5(sectionEl) {
    const state = {
      isCut: false,
      used: Array(12).fill(false),
    };

    const isSuppressed = attachDragOutDeduction(sectionEl, "[data-cheese-idx]", (el) => {
      const idx = Number(el.getAttribute("data-cheese-idx"));
      if (!Number.isNaN(idx) && state.isCut && !state.used[idx]) {
        state.used[idx] = true;
        const usedCount = state.used.filter(Boolean).length;
        playSfx(usedCount === 3 ? "ok" : "tap");
        render();
      }
    });

    function render() {
      const usedCount = state.used.filter(Boolean).length;
      const remCount = 12 - usedCount;

      const visualHTML = !state.isCut
        ? `
          <div class="p124-cheese-tray">
            <div class="p124-cheese-pack" data-q5-act="cut" role="button" tabindex="0" aria-label="1 包起司，切開成 12 片">
              <span>🧀 1 包起司</span>
              <span style="font-size:15px;">（12 片）</span>
            </div>
          </div>
        `
        : `
          <div class="p124-cheese-slices-grid">
            ${state.used
              .map((isUsed, i) => `
                <div
                  class="p124-cheese-slice ${isUsed ? "used" : ""}"
                  data-cheese-idx="${i}"
                  role="button"
                  tabindex="0"
                  aria-label="第 ${i + 1} 片起司${isUsed ? "（已拿走）" : ""}"
                >
                  <span>${isUsed ? "已拿走" : "🧀 1 片"}</span>
                  <span style="font-size:12.5px;">${fracHTML(1, 12)}</span>
                </div>
              `)
              .join("")}
          </div>
          <div class="p124-live-bar">
            <span>已拿走：${usedCount} 片（<span class="eq-line">${fracHTML(usedCount, 12)}</span> 包）</span>
            <span>｜</span>
            <span>剩下：${remCount} 片（<span class="eq-line">${fracHTML(remCount, 12)}</span> 包）</span>
          </div>
        `;

      const eqRows = !state.isCut
        ? `
          <span></span>
          <span class="eq-r eq-line"><span class="c-whole">1</span> <span class="eq-op">－</span> ${fracHTML(3, 12)}</span>
          <span class="eq-m eq-op">＝</span>
          <span class="eq-r eq-line">？</span>
        `
        : `
          <span></span>
          <span class="eq-r eq-line"><span class="c-whole">1</span> <span class="eq-op">－</span> ${fracHTML(usedCount, 12)}</span>
          <span class="eq-m eq-op">＝</span>
          <span class="eq-r eq-line">${fracHTML('<span class="c-den">12</span>', '<span class="c-den">12</span>')} <span class="eq-op">－</span> ${fracHTML(usedCount, 12)}</span>
          <span class="eq-m eq-op">＝</span>
          <span class="eq-r eq-line p124-final">${fracHTML(`<span class="c-rem">${remCount}</span>`, 12)}</span>
        `;

      sectionEl.innerHTML = `
        <section class="q-box">
          <div class="p124-head-row">
            <div class="p124-head-left">
              <span class="page-tag">P.124</span>
              <span class="p124-num-circle">5</span>
              <span>
                一包起司有 <span class="kw">12 片</span>。媽媽拿出 1 包做三明治，總共用掉 ${fracHTML(3, 12)} 包，還剩下幾包起司？
              </span>
            </div>
            ${audioBtnHTML(
              "p124_q5",
              "第五題。一包起司有十二片。媽媽拿出一包做三明治，總共用掉十二分之三包，還剩下幾包起司？",
              "🔊 聽題目"
            )}
          </div>
        </section>

        <div class="tb-box">
          <div class="p124-v-visual">
            ${visualHTML}
          </div>

          <div class="p124-v-formula">
            <div class="eq-steps p124-eq-stack">${eqRows}</div>

            ${
              state.isCut && usedCount === 3
                ? `<div class="p124-ans-pill"><span>✅ 拿走 3 片！答：</span>${fracHTML(9, 12)}<span>包</span></div>`
                : ""
            }

            <div class="mul-cards">
              <div class="mul-card">
                <div><span class="c-den">分母是 12</span></div>
                <div>1 包起司平分成 <strong>12 片</strong></div>
              </div>
              <div class="mul-card">
                <div><span class="c-whole">1</span> 換成 <span class="eq-line">${fracHTML(12, 12)}</span></div>
                <div>整包 12 片就是 <span class="eq-line"><span class="c-whole">1</span> <span class="eq-op">＝</span> ${fracHTML(12, 12)}</span></div>
              </div>
              <div class="mul-card">
                <div><span class="c-rem">減掉 ${usedCount} 片</span></div>
                <div>12 － ${usedCount} ＝ ${remCount} 片，剩下 ${fracHTML(remCount, 12)} 包</div>
              </div>
            </div>
          </div>
        </div>

        <div class="ctrl-bar">
          <span style="font-size:16px;font-weight:800;color:#475569;">
            分母是 12，先把整包的 1 換成十二分之十二，再減去用掉的片數。
          </span>
          <div class="btn-group">
            ${
              !state.isCut
                ? `<button type="button" class="btn btn-primary" data-q5-act="cut">✂️ 切開成 12 片</button>`
                : `<button type="button" class="btn btn-primary" data-q5-act="take1" ${usedCount >= 12 ? "disabled" : ""}>➖ 拿走 1 片</button>`
            }
            <button type="button" class="btn btn-ok" data-q5-act="demo3">✂️ 用掉 3 片</button>
            <button type="button" class="btn btn-outline" data-q5-act="reset">🔄 重置</button>
          </div>
        </div>
      `;
    }

    sectionEl.addEventListener("click", (e) => {
      if (isSuppressed()) return;

      const sliceEl = e.target.closest("[data-cheese-idx]");
      if (sliceEl && state.isCut) {
        const idx = Number(sliceEl.getAttribute("data-cheese-idx"));
        if (!Number.isNaN(idx)) {
          state.used[idx] = !state.used[idx];
          const cnt = state.used.filter(Boolean).length;
          playSfx(cnt === 3 ? "ok" : "tap");
          render();
        }
        return;
      }

      const btn = e.target.closest("[data-q5-act]");
      if (!btn) return;
      const act = btn.getAttribute("data-q5-act");
      if (act === "cut") {
        state.isCut = true;
        playSfx("combine");
        render();
      } else if (act === "take1") {
        state.isCut = true;
        const firstAvail = state.used.findIndex((u) => !u);
        if (firstAvail !== -1) {
          state.used[firstAvail] = true;
          const cnt = state.used.filter(Boolean).length;
          playSfx(cnt === 3 ? "ok" : "tap");
          render();
        }
      } else if (act === "demo3") {
        state.isCut = true;
        state.used = state.used.map((_, i) => i < 3);
        playSfx("ok");
        render();
      } else if (act === "reset") {
        state.isCut = false;
        state.used = Array(12).fill(false);
        playSfx("tap");
        render();
      }
    });

    render();
  }

  /* =========================================================
   * 2. 分頁 p124_q6：P.124 ⑥ 法國號（借 1 拆 6 格逐格扣除）＋ 做做看 3 題
   * ======================================================= */
  function renderP124Q6(sectionEl) {
    const TRY_ITEMS = [
      {
        id: "t1",
        label: "①",
        leftHTML: `<span class="p124-whole-num">3</span> <span class="eq-op">－</span> ${fracHTML(7, 9)}`,
        den: 9,
        ansW: 2,
        ansN: 2,
        hintHTML: `<span class="eq-line">${mixedHTML(2, 9, 9)} <span class="eq-op">－</span> ${fracHTML(7, 9)} <span class="eq-op">＝</span> ${mixedHTML(2, 2, 9)}</span>`,
      },
      {
        id: "t2",
        label: "②",
        leftHTML: `<span class="p124-whole-num">2</span> <span class="eq-op">－</span> ${fracHTML(11, 12)}`,
        den: 12,
        ansW: 1,
        ansN: 1,
        hintHTML: `<span class="eq-line">${mixedHTML(1, 12, 12)} <span class="eq-op">－</span> ${fracHTML(11, 12)} <span class="eq-op">＝</span> ${mixedHTML(1, 1, 12)}</span>`,
      },
      {
        id: "t3",
        label: "③",
        leftHTML: `<span class="p124-whole-num">5</span> <span class="eq-op">－</span> ${mixedHTML(3, 1, 6)}`,
        den: 6,
        ansW: 1,
        ansN: 5,
        hintHTML: `<span class="eq-line">${mixedHTML(4, 6, 6)} <span class="eq-op">－</span> ${mixedHTML(3, 1, 6)} <span class="eq-op">＝</span> ${mixedHTML(1, 5, 6)}</span>`,
      },
    ];

    const state = {
      subTab: "q6", // 'q6' | 'try'
      borrowed: false,
      usedWholes: [false, false, false], // 前 3 整塊
      usedParts: Array(6).fill(false), // 拆開後的 6 格 1/6
      tryVals: {
        t1: { w: "", n: "", d: "" },
        t2: { w: "", n: "", d: "" },
        t3: { w: "", n: "", d: "" },
      },
      tryChecked: {},
      activeSlot: null,
    };

    const isSuppressed = attachDragOutDeduction(sectionEl, "[data-q6-whole], [data-q6-part]", (el) => {
      if (state.subTab !== "q6") return;
      if (el.hasAttribute("data-q6-whole")) {
        const idx = Number(el.getAttribute("data-q6-whole"));
        if (!Number.isNaN(idx) && !state.usedWholes[idx]) {
          state.usedWholes[idx] = true;
          checkQ6TargetSfx();
          render();
        }
      } else if (el.hasAttribute("data-q6-part")) {
        const idx = Number(el.getAttribute("data-q6-part"));
        if (!Number.isNaN(idx) && state.borrowed && !state.usedParts[idx]) {
          state.usedParts[idx] = true;
          checkQ6TargetSfx();
          render();
        }
      }
    });

    function checkQ6TargetSfx() {
      const remW = (state.borrowed ? 3 : 4) - state.usedWholes.filter(Boolean).length;
      const remP = state.borrowed ? 6 - state.usedParts.filter(Boolean).length : 0;
      playSfx(remW === 2 && remP === 1 ? "ok" : "tap");
    }

    function getSlotList() {
      const list = [];
      TRY_ITEMS.forEach((it) => {
        list.push(`${it.id}:w`, `${it.id}:n`, `${it.id}:d`);
      });
      return list;
    }

    function slotLabel(target) {
      const [id, part] = target.split(":");
      const item = TRY_ITEMS.find((x) => x.id === id);
      const partName = part === "w" ? "整數" : part === "n" ? "分子" : "分母";
      return `${item ? item.label : ""} 帶分數${partName}`;
    }

    function formatRemainHTML(remW, remP, den) {
      if (remW === 0 && remP === 0) return `<span class="p124-whole-num">0</span>`;
      if (remP === 0) return `<span class="p124-whole-num">${remW}</span>`;
      if (remW === 0) return fracHTML(remP, den);
      return mixedHTML(remW, remP, den);
    }

    function renderQ6Sub() {
      const dedW = state.usedWholes.filter(Boolean).length;
      const dedP = state.usedParts.filter(Boolean).length;
      const remW = (state.borrowed ? 3 : 4) - dedW;
      const remP = state.borrowed ? 6 - dedP : 0;
      const isSolved = state.borrowed && dedW === 1 && dedP === 5;

      const wholeBlocksHTML = state.usedWholes
        .map((isUsed, idx) => `
          <div
            class="p124-kg-block ${isUsed ? "used" : ""}"
            data-q6-whole="${idx}"
            role="button"
            tabindex="0"
            aria-label="第 ${idx + 1} 塊 1 公斤${isUsed ? "（已扣除）" : ""}"
          >
            <span>${isUsed ? "已扣 1 公斤" : "1 公斤"}</span>
          </div>
        `)
        .join("");

      const fourthBlockHTML = !state.borrowed
        ? `
          <div
            class="p124-kg-block borrow-target"
            data-q6-act="borrow"
            role="button"
            tabindex="0"
            aria-label="第 4 塊 1 公斤，借 1 拆成 6 格"
          >
            <span>1 公斤</span>
            <span style="font-size:12.5px;color:#1d4ed8;">（借 1 拆 6 格）</span>
          </div>
        `
        : `
          <div class="p124-split-group">
            ${state.usedParts
              .map((isUsed, idx) => `
                <div
                  class="p124-unit-cell ${isUsed ? "used" : ""}"
                  data-q6-part="${idx}"
                  role="button"
                  tabindex="0"
                  aria-label="第 ${idx + 1} 格 6 分之 1 公斤${isUsed ? "（已扣除）" : ""}"
                >
                  ${isUsed ? "扣" : fracHTML(1, 6)}
                </div>
              `)
              .join("")}
          </div>
        `;

      const leftRows = !state.borrowed && dedW === 0 && dedP === 0
        ? `
          <span></span>
          <span class="eq-r eq-line"><span class="p124-whole-num">4</span> <span class="eq-op">－</span> ${mixedHTML(1, 5, 6)}</span>
          <span class="eq-m eq-op">＝</span>
          <span class="eq-r eq-line">？</span>
        `
        : `
          <span></span>
          <span class="eq-r eq-line"><span class="p124-whole-num">4</span> <span class="eq-op">－</span> ${mixedHTML(1, 5, 6)}</span>
          <span class="eq-m eq-op">＝</span>
          <span class="eq-r eq-line">${fracHTML(24, 6)} <span class="eq-op">－</span> ${fracHTML(11, 6)}</span>
          <span class="eq-m eq-op">＝</span>
          <span class="eq-r eq-line">${fracHTML(13, 6)}</span>
          <span class="eq-m eq-op">＝</span>
          <span class="eq-r eq-line p124-final">${mixedHTML(2, 1, 6)}</span>
        `;

      const rightRows = !state.borrowed
        ? `
          <span></span>
          <span class="eq-r eq-line"><span class="p124-whole-num">4</span> <span class="eq-op">－</span> ${mixedHTML(1, 5, 6)}</span>
          <span class="eq-m eq-op">＝</span>
          <span class="eq-r eq-line">？</span>
        `
        : `
          <span></span>
          <span class="eq-r eq-line"><span class="p124-whole-num">4</span> <span class="eq-op">－</span> ${mixedHTML(1, 5, 6)}</span>
          <span class="eq-m eq-op">＝</span>
          <span class="eq-r eq-line">${mixedHTML('<span class="c-whole">3</span>', '<span class="c-den">6</span>', '<span class="c-den">6</span>')} <span class="eq-op">－</span> ${mixedHTML(1, 5, 6)}</span>
          <span class="eq-m eq-op">＝</span>
          <span class="eq-r eq-line p124-final">${mixedHTML(2, 1, 6)}</span>
        `;

      return `
        <section class="q-box">
          <div class="p124-head-row">
            <div class="p124-head-left">
              <span class="page-tag">P.124</span>
              <span class="p124-num-circle">6</span>
              <span>
                有一個法國號放在盒子裡，共重 <span class="kw">4 公斤</span>，盒子重 ${mixedHTML(1, 5, 6)} 公斤，法國號重多少公斤？
              </span>
            </div>
            ${audioBtnHTML(
              "p124_q6",
              "第六題。有一個法國號放在盒子裡，共重四公斤，盒子重一又六分之五公斤，法國號重多少公斤？",
              "🔊 聽題目"
            )}
          </div>
        </section>

        <div class="p124-v-visual">
          <div class="p124-kg-row">
            ${wholeBlocksHTML}
            ${fourthBlockHTML}
          </div>

          <div class="p124-live-bar">
            <span>已扣除：${dedW} 整塊 ${dedP > 0 ? `＋ <span class="eq-line">${fracHTML(dedP, 6)}</span>` : ""}</span>
            <span>｜</span>
            <span>剩下：<span class="eq-line">${formatRemainHTML(remW, remP, 6)}</span> 公斤</span>
          </div>

          <div class="p124-conflict-pill">
            分母是 <span class="c-den">6</span> → 借 1 換成 <span class="eq-line">${fracHTML('<span class="c-den">6</span>', '<span class="c-den">6</span>')}</span>，<strong>不是 10</strong>！
          </div>
        </div>

        <div class="tb-grid-2">
          <div class="tb-box">
            <div class="p124-strat-bubble">👦 把 4 和 ${mixedHTML(1, 5, 6)} 都換成假分數再計算。</div>
            <div class="p124-steps-box">
              <div class="eq-steps p124-eq-stack">${leftRows}</div>
            </div>
          </div>

          <div class="tb-box">
            <div class="p124-strat-bubble">👧 借 1 法：4 分成 3 和 1，把 1 換成 ${fracHTML(6, 6)}（寫成 ${mixedHTML(3, 6, 6)}）再減。</div>
            <div class="p124-steps-box">
              <div class="eq-steps p124-eq-stack">${rightRows}</div>
            </div>
          </div>
        </div>

        <div class="ctrl-bar">
          <div>
            ${
              isSolved
                ? `<div class="p124-ans-pill"><span>✅ 答：</span>${mixedHTML(2, 1, 6)}<span>公斤</span></div>`
                : `<span style="font-size:16px;font-weight:800;color:#475569;">先把第 4 塊借 1 拆成 6 格，再扣掉 1 整塊與 5 格。</span>`
            }
          </div>
          <div class="btn-group">
            ${
              !state.borrowed
                ? `<button type="button" class="btn btn-primary" data-q6-act="borrow">✨ 借 1 拆成 6 格</button>`
                : ""
            }
            <button type="button" class="btn btn-outline" data-q6-act="dedW" ${dedW >= 3 ? "disabled" : ""}>➖ 扣 1 整塊</button>
            <button type="button" class="btn btn-outline" data-q6-act="dedP" ${state.borrowed && dedP >= 6 ? "disabled" : ""}>➖ 扣 1 格</button>
            <button type="button" class="btn btn-ok" data-q6-act="demo">👀 一鍵演示</button>
            <button type="button" class="btn btn-outline" data-q6-act="reset">🔄 重置</button>
          </div>
        </div>
      `;
    }

    function renderTrySub() {
      const cardsHTML = TRY_ITEMS.map((item) => {
        const vals = state.tryVals[item.id];
        const st = state.tryChecked[item.id];
        const cardCls = st === true ? "ok" : st === false ? "bad" : "";

        const mkSlot = (part, ariaText) => {
          const target = `${item.id}:${part}`;
          const focusedCls = state.activeSlot === target ? "focused" : "";
          const stCls = st === true ? "ok" : st === false ? "bad" : "";
          return `
            <button
              type="button"
              class="p124-num-slot ${focusedCls} ${stCls}"
              data-q6-slot="${target}"
              aria-label="${item.label} ${ariaText}"
            >
              ${vals[part] || "？"}
            </button>
          `;
        };

        return `
          <article class="p124-try-card ${cardCls}">
            <div class="p124-try-eq eq-line">
              <span class="p124-subnum">${item.label.replace("①", "1").replace("②", "2").replace("③", "3")}</span>
              ${item.leftHTML}
              <span class="eq-op">＝</span>
              <span class="p124-slot-mixed">
                ${mkSlot("w", "整數")}
                <span class="p124-slot-frac">
                  ${mkSlot("n", "分子")}
                  <span class="f-bar p124-slot-bar"></span>
                  ${mkSlot("d", "分母")}
                </span>
              </span>
            </div>
            ${
              st !== undefined
                ? `
                  <div style="font-size:15px;font-weight:900;color:${st ? "#15803d" : "#be123c"};text-align:center;">
                    ${st ? "✅ 答對了！" : "❌ 正解："} ${item.hintHTML}
                  </div>
                `
                : ""
            }
          </article>
        `;
      }).join("");

      return `
        <section class="q-box">
          <div class="p124-head-row">
            <div class="p124-head-left">
              <span class="page-tag">P.124</span>
              <span class="p124-try-badge">做做看</span>
              <span>算算看，用帶分數表示。</span>
            </div>
            <div class="btn-group">
              <button type="button" class="btn btn-primary" data-q6try-act="check">✅ 檢查</button>
              <button type="button" class="btn btn-warn" data-q6try-act="reveal">👀 看解答</button>
              <button type="button" class="btn btn-outline" data-q6try-act="clear">🔄 清除</button>
            </div>
          </div>
        </section>

        <div class="p124-try-grid">${cardsHTML}</div>
        ${state.activeSlot ? renderKeypadHTML(slotLabel(state.activeSlot), state.activeSlot) : ""}
      `;
    }

    function render() {
      sectionEl.innerHTML = `
        <div class="p124-subtabs">
          <button type="button" class="pill ${state.subTab === "q6" ? "active" : ""}" data-q6-tab="q6">
            ⑥ 法國號
          </button>
          <button type="button" class="pill ${state.subTab === "try" ? "active" : ""}" data-q6-tab="try">
            P.124 做做看 3 題
          </button>
        </div>

        ${state.subTab === "q6" ? renderQ6Sub() : renderTrySub()}
      `;
    }

    sectionEl.addEventListener("click", (e) => {
      if (isSuppressed()) return;

      const tabBtn = e.target.closest("[data-q6-tab]");
      if (tabBtn) {
        const next = tabBtn.getAttribute("data-q6-tab");
        if (next && next !== state.subTab) {
          state.subTab = next;
          state.activeSlot = null;
          playSfx("tap");
          render();
        }
        return;
      }

      const wholeEl = e.target.closest("[data-q6-whole]");
      if (wholeEl && state.subTab === "q6") {
        const idx = Number(wholeEl.getAttribute("data-q6-whole"));
        if (!Number.isNaN(idx)) {
          state.usedWholes[idx] = !state.usedWholes[idx];
          checkQ6TargetSfx();
          render();
        }
        return;
      }

      const partEl = e.target.closest("[data-q6-part]");
      if (partEl && state.subTab === "q6" && state.borrowed) {
        const idx = Number(partEl.getAttribute("data-q6-part"));
        if (!Number.isNaN(idx)) {
          state.usedParts[idx] = !state.usedParts[idx];
          checkQ6TargetSfx();
          render();
        }
        return;
      }

      const q6Btn = e.target.closest("[data-q6-act]");
      if (q6Btn) {
        const act = q6Btn.getAttribute("data-q6-act");
        if (act === "borrow") {
          state.borrowed = true;
          playSfx("combine");
          render();
        } else if (act === "dedW") {
          const i = state.usedWholes.findIndex((u) => !u);
          if (i !== -1) {
            state.usedWholes[i] = true;
            checkQ6TargetSfx();
            render();
          }
        } else if (act === "dedP") {
          if (!state.borrowed) state.borrowed = true;
          const i = state.usedParts.findIndex((u) => !u);
          if (i !== -1) {
            state.usedParts[i] = true;
            checkQ6TargetSfx();
            render();
          }
        } else if (act === "demo") {
          state.borrowed = true;
          state.usedWholes = [true, false, false];
          state.usedParts = [true, true, true, true, true, false];
          playSfx("ok");
          render();
        } else if (act === "reset") {
          state.borrowed = false;
          state.usedWholes = [false, false, false];
          state.usedParts = Array(6).fill(false);
          playSfx("tap");
          render();
        }
        return;
      }

      const slotBtn = e.target.closest("[data-q6-slot]");
      if (slotBtn) {
        state.activeSlot = slotBtn.getAttribute("data-q6-slot");
        playSfx("tap");
        render();
        return;
      }

      const kpBtn = e.target.closest("[data-kp-target][data-kp-val]");
      if (kpBtn) {
        const target = kpBtn.getAttribute("data-kp-target");
        const val = kpBtn.getAttribute("data-kp-val");
        if (!target) return;
        if (val === "close") {
          state.activeSlot = null;
          playSfx("tap");
          render();
          return;
        }
        const [id, part] = target.split(":");
        if (!state.tryVals[id]) return;
        delete state.tryChecked[id];
        if (val === "back") {
          state.tryVals[id][part] = state.tryVals[id][part].slice(0, -1);
          playSfx("tap");
          render();
          return;
        }
        const next = `${state.tryVals[id][part]}${val}`.slice(0, 2);
        state.tryVals[id][part] = next;
        playSfx("tap");
        const item = TRY_ITEMS.find((x) => x.id === id);
        const need2 = part === "d" && item && item.den >= 10;
        if (next.length >= 2 || (!need2 && next.length === 1)) {
          const allSlots = getSlotList();
          const curIdx = allSlots.indexOf(target);
          if (curIdx >= 0 && curIdx < allSlots.length - 1) {
            state.activeSlot = allSlots[curIdx + 1];
          }
        }
        render();
        return;
      }

      const tryBtn = e.target.closest("[data-q6try-act]");
      if (!tryBtn) return;
      const act = tryBtn.getAttribute("data-q6try-act");
      if (act === "check") {
        let allOk = true;
        TRY_ITEMS.forEach((item) => {
          const v = state.tryVals[item.id];
          const ok =
            v.w !== "" &&
            v.n !== "" &&
            v.d !== "" &&
            Number(v.w) === item.ansW &&
            Number(v.n) === item.ansN &&
            Number(v.d) === item.den;
          state.tryChecked[item.id] = ok;
          if (!ok) allOk = false;
        });
        state.activeSlot = null;
        playSfx(allOk ? "fanfare" : "wrong");
        render();
      } else if (act === "reveal") {
        TRY_ITEMS.forEach((item) => {
          state.tryVals[item.id] = { w: String(item.ansW), n: String(item.ansN), d: String(item.den) };
          state.tryChecked[item.id] = true;
        });
        state.activeSlot = null;
        playSfx("combine");
        render();
      } else if (act === "clear") {
        TRY_ITEMS.forEach((item) => {
          state.tryVals[item.id] = { w: "", n: "", d: "" };
        });
        state.tryChecked = {};
        state.activeSlot = null;
        playSfx("tap");
        render();
      }
    });

    render();
  }

  /* =========================================================
   * 3. 分頁 p125_q7：P.125 ⑦ 帶分數退位減法＋採草莓二維表＋借 1 拆箱
   * ======================================================= */
  function renderP125Q7(sectionEl) {
    const state = {
      subTab: "q1", // 'q1' | 'q2'
      borrowed: false,
      usedCrates: [false, false, false, false], // 前 4 整箱
      usedParts: Array(19).fill(false), // 前 3 格原散裝 + 借 1 拆出的 16 格
      step1: 0, // 0..2
      step2: 0, // 0..2
    };

    const isSuppressed = attachDragOutDeduction(sectionEl, "[data-q7-crate], [data-q7-part]", (el) => {
      if (state.subTab !== "q1") return;
      if (el.hasAttribute("data-q7-crate")) {
        const idx = Number(el.getAttribute("data-q7-crate"));
        if (!Number.isNaN(idx) && !state.usedCrates[idx]) {
          state.usedCrates[idx] = true;
          checkQ7TargetSfx();
          render();
        }
      } else if (el.hasAttribute("data-q7-part")) {
        const idx = Number(el.getAttribute("data-q7-part"));
        if (!Number.isNaN(idx) && !state.usedParts[idx]) {
          state.usedParts[idx] = true;
          checkQ7TargetSfx();
          render();
        }
      }
    });

    function checkQ7TargetSfx() {
      const remW = (state.borrowed ? 4 : 5) - state.usedCrates.filter(Boolean).length;
      const totalP = state.borrowed ? 19 : 3;
      const dedP = state.usedParts.slice(0, totalP).filter(Boolean).length;
      const remP = totalP - dedP;
      if (state.borrowed && remW === 2 && remP === 12) {
        state.step1 = 2;
        playSfx("ok");
      } else {
        playSfx("tap");
      }
    }

    function renderTable(subTab, revealedQ1) {
      const isQ1 = subTab === "q1";
      const girlPm = revealedQ1
        ? `<span style="color:#15803d;">${mixedHTML(2, 12, 16)} 公斤</span>`
        : `<span style="color:#dc2626;">？公斤</span>`;

      return `
        <div class="p124-table-wrap">
          <table class="p124-table" aria-label="四年甲班採草莓成果表">
            <thead>
              <tr>
                <th></th>
                <th class="${isQ1 ? "hl-cell" : ""}">上午</th>
                <th class="${isQ1 ? "hl-cell" : ""}">下午</th>
                <th class="hl-cell">總共</th>
              </tr>
            </thead>
            <tbody>
              <tr class="${isQ1 ? "hl-row" : ""}">
                <th>女生</th>
                <td class="${isQ1 ? "hl-cell" : ""}">${mixedHTML(2, 7, 16)} 公斤</td>
                <td class="${isQ1 ? "hl-cell" : ""}">${girlPm}</td>
                <td class="hl-cell">${mixedHTML(5, 3, 16)} 公斤</td>
              </tr>
              <tr class="${!isQ1 ? "hl-row" : ""}">
                <th>男生</th>
                <td>${mixedHTML(1, 9, 16)} 公斤</td>
                <td>3 公斤</td>
                <td class="${!isQ1 ? "hl-cell" : ""}">${mixedHTML(4, 9, 16)} 公斤</td>
              </tr>
            </tbody>
          </table>
        </div>
      `;
    }

    function renderQ7CrateBar() {
      const dedW = state.usedCrates.filter(Boolean).length;
      const availPartsCount = state.borrowed ? 19 : 3;
      const dedP = state.usedParts.slice(0, availPartsCount).filter(Boolean).length;
      const remW = (state.borrowed ? 4 : 5) - dedW;
      const remP = availPartsCount - dedP;

      const cratesHTML = state.usedCrates
        .map((isUsed, i) => `
          <div
            class="p124-crate ${isUsed ? "used" : ""}"
            data-q7-crate="${i}"
            role="button"
            tabindex="0"
            aria-label="第 ${i + 1} 箱 1 公斤${isUsed ? "（已扣除）" : ""}"
          >
            ${isUsed ? "已扣 1 箱" : `🍓 箱 ${i + 1}`}
          </div>
        `)
        .join("");

      const fifthCrateHTML = !state.borrowed
        ? `
          <div
            class="p124-crate borrow-target"
            data-q7-act="borrow"
            role="button"
            tabindex="0"
            aria-label="第 5 箱 1 公斤，借 1 拆成 16 格"
          >
            🍓 箱 5（借 1 拆箱）
          </div>
        `
        : "";

      const cellsHTML = Array.from({ length: availPartsCount }, (_, i) => {
        const isOrig = i < 3;
        const isUsed = state.usedParts[i];
        return `
          <div
            class="p124-cell16 ${isOrig ? "orig" : ""} ${isUsed ? "used" : ""}"
            data-q7-part="${i}"
            role="button"
            tabindex="0"
            aria-label="第 ${i + 1} 格 16 分之 1 公斤${isUsed ? "（已扣除）" : ""}"
          >
            ${isUsed ? "扣" : fracHTML(1, 16)}
          </div>
        `;
      }).join("");

      const remDisplay =
        remW > 0 && remP > 0
          ? mixedHTML(remW, remP, 16)
          : remP > 0
            ? fracHTML(remP, 16)
            : `<span class="p124-whole-num">${remW}</span>`;

      return `
        <div class="p124-crate-strip">
          <div class="p124-crate-row">
            ${cratesHTML}
            ${fifthCrateHTML}
          </div>

          <div class="p124-cell16-grid">
            ${cellsHTML}
          </div>

          <div class="p124-live-bar">
            <span>
              ${
                state.borrowed
                  ? `借 1 拆箱：<span class="eq-line">${mixedHTML('<span class="c-whole">4</span>', '<span class="c-rem">19</span>', '<span class="c-den">16</span>')}</span>（4 整箱＋19 格）`
                  : `目前有：<span class="eq-line">${mixedHTML(5, 3, 16)}</span> 公斤`
              }
            </span>
            <span>｜</span>
            <span>已扣：${dedW} 箱 ${dedP > 0 ? `＋ <span class="eq-line">${fracHTML(dedP, 16)}</span>` : ""}</span>
            <span>｜</span>
            <span>剩下：<span class="eq-line">${remDisplay}</span> 公斤</span>
          </div>
        </div>
      `;
    }

    function renderQ1Body() {
      const s = state.step1;
      const dedW = state.usedCrates.filter(Boolean).length;
      const availPartsCount = state.borrowed ? 19 : 3;
      const dedP = state.usedParts.slice(0, availPartsCount).filter(Boolean).length;
      const showFormula = s > 0 || state.borrowed || dedW > 0 || dedP > 0;
      const effStep = s === 2 || (state.borrowed && dedW === 2 && dedP === 7) ? 2 : showFormula ? 1 : 0;

      const leftRows =
        effStep === 0
          ? `
            <span></span>
            <span class="eq-r eq-line">${mixedHTML(5, 3, 16)} <span class="eq-op">－</span> ${mixedHTML(2, 7, 16)}</span>
            <span class="eq-m eq-op">＝</span>
            <span class="eq-r eq-line">？</span>
          `
          : effStep === 1
            ? `
              <span></span>
              <span class="eq-r eq-line">${mixedHTML(5, 3, 16)} <span class="eq-op">－</span> ${mixedHTML(2, 7, 16)}</span>
              <span class="eq-m eq-op">＝</span>
              <span class="eq-r eq-line">${fracHTML(83, 16)} <span class="eq-op">－</span> ${fracHTML(39, 16)}</span>
            `
            : `
              <span></span>
              <span class="eq-r eq-line">${mixedHTML(5, 3, 16)} <span class="eq-op">－</span> ${mixedHTML(2, 7, 16)}</span>
              <span class="eq-m eq-op">＝</span>
              <span class="eq-r eq-line">${fracHTML(83, 16)} <span class="eq-op">－</span> ${fracHTML(39, 16)}</span>
              <span class="eq-m eq-op">＝</span>
              <span class="eq-r eq-line">${fracHTML(44, 16)}</span>
              <span class="eq-m eq-op">＝</span>
              <span class="eq-r eq-line p124-final">${mixedHTML(2, 12, 16)}</span>
            `;

      const rightRows =
        effStep === 0
          ? `
            <span></span>
            <span class="eq-r eq-line">${mixedHTML(5, 3, 16)} <span class="eq-op">－</span> ${mixedHTML(2, 7, 16)}</span>
            <span class="eq-m eq-op">＝</span>
            <span class="eq-r eq-line">？</span>
          `
          : effStep === 1
            ? `
              <span></span>
              <span class="eq-r eq-line">${mixedHTML(5, 3, 16)} <span class="eq-op">－</span> ${mixedHTML(2, 7, 16)}</span>
              <span class="eq-m eq-op">＝</span>
              <span class="eq-r eq-line">${mixedHTML('<span class="c-whole">4</span>', '<span class="c-rem">19</span>', '<span class="c-den">16</span>')} <span class="eq-op">－</span> ${mixedHTML(2, 7, 16)}</span>
            `
            : `
              <span></span>
              <span class="eq-r eq-line">${mixedHTML(5, 3, 16)} <span class="eq-op">－</span> ${mixedHTML(2, 7, 16)}</span>
              <span class="eq-m eq-op">＝</span>
              <span class="eq-r eq-line">${mixedHTML('<span class="c-whole">4</span>', '<span class="c-rem">19</span>', '<span class="c-den">16</span>')} <span class="eq-op">－</span> ${mixedHTML(2, 7, 16)}</span>
              <span class="eq-m eq-op">＝</span>
              <span class="eq-r eq-line p124-final">${mixedHTML(2, 12, 16)}</span>
            `;

      return `
        <div class="p124-v-visual">
          ${renderTable("q1", effStep === 2)}
          <div class="p124-conflict-pill">
            <span class="eq-line">
              <span>5 － 2 ＝ 3，</span>
              ${fracHTML(3, 16)}
              <span class="eq-op">－</span>
              ${fracHTML(7, 16)}
              <span>不夠減，怎麼辦？</span>
            </span>
          </div>
          ${renderQ7CrateBar()}
        </div>

        <div class="tb-grid-2">
          <div class="tb-box">
            <div class="p124-strat-bubble">👦 把 ${mixedHTML(5, 3, 16)} 和 ${mixedHTML(2, 7, 16)} 都換成假分數來計算。</div>
            <div class="p124-steps-box">
              <div class="eq-steps p124-eq-stack">${leftRows}</div>
            </div>
          </div>

          <div class="tb-box">
            <div class="p124-strat-bubble">👧 借 1 退位：整數 5 拿 1 換成 ${fracHTML(16, 16)}，寫成 ${mixedHTML(4, 19, 16)} 來減。</div>
            <div class="p124-steps-box">
              <div class="eq-steps p124-eq-stack">${rightRows}</div>
            </div>
          </div>
        </div>

        <div class="mul-cards">
          <div class="mul-card">
            <div><span class="c-whole">① 整數借 1</span></div>
            <div>整數 <span class="c-whole">5</span> 借走 1 剩下 <span class="c-whole">4</span></div>
          </div>
          <div class="mul-card">
            <div><span class="c-den">② 看分母換分數</span></div>
            <div>分母是 <span class="c-den">16</span>，借來的 1 換成 ${fracHTML(16, 16)}</div>
          </div>
          <div class="mul-card">
            <div><span class="c-rem">③ 加上原分子</span></div>
            <div>16 ＋ 3 ＝ 19 → 變成 ${mixedHTML('<span class="c-whole">4</span>', '<span class="c-rem">19</span>', '<span class="c-den">16</span>')}</div>
          </div>
        </div>

        <div class="ctrl-bar">
          <div>
            ${
              effStep === 2
                ? `<div class="p124-ans-pill"><span>✅ 答：</span>${mixedHTML(2, 12, 16)}<span>公斤</span></div>`
                : `<span style="font-size:16px;font-weight:800;color:#475569;">先把第 5 箱借 1 拆成 16 格，再扣掉 2 箱與 7 格。</span>`
            }
          </div>
          <div class="btn-group">
            ${
              !state.borrowed
                ? `<button type="button" class="btn btn-primary" data-q7-act="borrow">✨ 借 1 拆成 16 格</button>`
                : ""
            }
            <button type="button" class="btn btn-outline" data-q7-act="dedW" ${dedW >= 4 ? "disabled" : ""}>➖ 扣 1 箱</button>
            <button type="button" class="btn btn-outline" data-q7-act="dedP" ${state.borrowed && dedP >= 19 ? "disabled" : ""}>➖ 扣 1 格</button>
            <button type="button" class="btn btn-ok" data-q7-act="all1">👀 一鍵演示</button>
            <button type="button" class="btn btn-outline" data-q7-act="reset1">🔄 重置</button>
          </div>
        </div>
      `;
    }

    function renderQ2Body() {
      const s = state.step2;
      const rows =
        s === 0
          ? `
            <span></span>
            <span class="eq-r eq-line">${mixedHTML(5, 3, 16)} <span class="eq-op">－</span> ${mixedHTML(4, 9, 16)}</span>
            <span class="eq-m eq-op">＝</span>
            <span class="eq-r eq-line">？</span>
          `
          : s === 1
            ? `
              <span></span>
              <span class="eq-r eq-line">${mixedHTML(5, 3, 16)} <span class="eq-op">－</span> ${mixedHTML(4, 9, 16)}</span>
              <span class="eq-m eq-op">＝</span>
              <span class="eq-r eq-line">${mixedHTML('<span class="c-whole">4</span>', '<span class="c-rem">19</span>', '<span class="c-den">16</span>')} <span class="eq-op">－</span> ${mixedHTML(4, 9, 16)}</span>
            `
            : `
              <span></span>
              <span class="eq-r eq-line">${mixedHTML(5, 3, 16)} <span class="eq-op">－</span> ${mixedHTML(4, 9, 16)}</span>
              <span class="eq-m eq-op">＝</span>
              <span class="eq-r eq-line">${mixedHTML('<span class="c-whole">4</span>', '<span class="c-rem">19</span>', '<span class="c-den">16</span>')} <span class="eq-op">－</span> ${mixedHTML(4, 9, 16)}</span>
              <span class="eq-m eq-op">＝</span>
              <span class="eq-r eq-line p124-final">${fracHTML(10, 16)}</span>
            `;

      return `
        <div class="p124-v-visual">
          ${renderTable("q2", true)}
          <div class="p124-conflict-pill">
            <span class="eq-line">
              <span>先比較整數：</span>
              ${mixedHTML('<span class="c-whole">5</span>', 3, 16)}
              <span class="eq-op">＞</span>
              ${mixedHTML('<span class="c-whole">4</span>', 9, 16)}
              <span>（女生採的多）</span>
            </span>
          </div>
        </div>

        <div class="tb-box">
          <div class="p124-steps-box">
            <div class="eq-steps p124-eq-stack">${rows}</div>
          </div>
        </div>

        <div class="ctrl-bar">
          <div>
            ${
              s === 2
                ? `<div class="p124-ans-pill"><span>答：女生採的多，多</span>${fracHTML(10, 16)}<span>公斤</span></div>`
                : `<span style="font-size:16px;font-weight:800;color:#475569;">先把多的女生總重減去男生總重，再看要不要借 1。</span>`
            }
          </div>
          <div class="btn-group">
            <button type="button" class="btn btn-primary" data-q7-act="next2">👉 下一步 (${s}/2)</button>
            <button type="button" class="btn btn-ok" data-q7-act="all2">👀 全部展開</button>
            <button type="button" class="btn btn-outline" data-q7-act="reset2">🔄 重置</button>
          </div>
        </div>
      `;
    }

    function render() {
      const isQ1 = state.subTab === "q1";
      sectionEl.innerHTML = `
        <div class="p124-subtabs">
          <button type="button" class="pill ${isQ1 ? "active" : ""}" data-q7-tab="q1">
            ① 女生下午採幾公斤
          </button>
          <button type="button" class="pill ${!isQ1 ? "active" : ""}" data-q7-tab="q2">
            ② 誰採的多？多幾公斤？
          </button>
        </div>

        <section class="q-box">
          <div class="p124-head-row">
            <div class="p124-head-left">
              <span class="page-tag">P.125</span>
              <span class="p124-num-circle">7</span>
              <span>
                四年甲班到觀光果園採草莓，${
                  isQ1
                    ? "① 女生下午採了幾公斤的草莓？"
                    : "② 一天下來，男生採的多還是女生採的多？多幾公斤？"
                }
              </span>
            </div>
            ${audioBtnHTML(
              isQ1 ? "p125_q7_1" : "p125_q7_2",
              isQ1
                ? "第七題第一小題。四年甲班到觀光果園採草莓，女生上午採了二又十六分之七公斤，總共採了五又十六分之三公斤，女生下午採了幾公斤的草莓？"
                : "第七題第二小題。一天下來，男生總共採了四又十六分之九公斤，女生採了五又十六分之三公斤，男生採的多還是女生採的多？多幾公斤？",
              "🔊 聽題目"
            )}
          </div>
        </section>

        ${isQ1 ? renderQ1Body() : renderQ2Body()}
      `;
    }

    sectionEl.addEventListener("click", (e) => {
      if (isSuppressed()) return;

      const tabBtn = e.target.closest("[data-q7-tab]");
      if (tabBtn) {
        const next = tabBtn.getAttribute("data-q7-tab");
        if (next && next !== state.subTab) {
          state.subTab = next;
          playSfx("tap");
          render();
        }
        return;
      }

      const crateEl = e.target.closest("[data-q7-crate]");
      if (crateEl && state.subTab === "q1") {
        const idx = Number(crateEl.getAttribute("data-q7-crate"));
        if (!Number.isNaN(idx)) {
          state.usedCrates[idx] = !state.usedCrates[idx];
          checkQ7TargetSfx();
          render();
        }
        return;
      }

      const partEl = e.target.closest("[data-q7-part]");
      if (partEl && state.subTab === "q1") {
        const idx = Number(partEl.getAttribute("data-q7-part"));
        if (!Number.isNaN(idx)) {
          state.usedParts[idx] = !state.usedParts[idx];
          checkQ7TargetSfx();
          render();
        }
        return;
      }

      const actBtn = e.target.closest("[data-q7-act]");
      if (!actBtn) return;
      const act = actBtn.getAttribute("data-q7-act");
      if (act === "borrow") {
        state.borrowed = true;
        if (state.step1 === 0) state.step1 = 1;
        playSfx("combine");
        render();
      } else if (act === "dedW") {
        const i = state.usedCrates.findIndex((u) => !u);
        if (i !== -1) {
          state.usedCrates[i] = true;
          checkQ7TargetSfx();
          render();
        }
      } else if (act === "dedP") {
        if (!state.borrowed) state.borrowed = true;
        const i = state.usedParts.findIndex((u) => !u);
        if (i !== -1) {
          state.usedParts[i] = true;
          checkQ7TargetSfx();
          render();
        }
      } else if (act === "all1") {
        state.borrowed = true;
        state.usedCrates = [true, true, false, false];
        state.usedParts = Array.from({ length: 19 }, (_, idx) => idx >= 3 && idx < 10);
        state.step1 = 2;
        playSfx("combine");
        render();
      } else if (act === "reset1") {
        state.borrowed = false;
        state.usedCrates = [false, false, false, false];
        state.usedParts = Array(19).fill(false);
        state.step1 = 0;
        playSfx("tap");
        render();
      } else if (act === "next2") {
        state.step2 = state.step2 >= 2 ? 0 : state.step2 + 1;
        playSfx(state.step2 === 2 ? "ok" : "tap");
        render();
      } else if (act === "all2") {
        state.step2 = 2;
        playSfx("combine");
        render();
      } else if (act === "reset2") {
        state.step2 = 0;
        playSfx("tap");
        render();
      }
    });

    render();
  }

  /* =========================================================
   * 4. 分頁 p125_brain：P.125 動動腦（2 座分數加減金字塔）
   * ======================================================= */
  function renderP125Brain(sectionEl) {
    const SLOTS = [
      { id: "b1", hasWhole: false, label: "左金字塔 中層左格" },
      { id: "b2", hasWhole: true, label: "左金字塔 頂層（假分數或帶分數）" },
      { id: "b3", hasWhole: true, label: "右金字塔 中層右格" },
      { id: "b4", hasWhole: false, label: "右金字塔 底層左格" },
      { id: "b5", hasWhole: false, label: "右金字塔 底層中格" },
    ];

    const state = {
      vals: {
        b1: { w: "", n: "", d: "" },
        b2: { w: "", n: "", d: "" },
        b3: { w: "", n: "", d: "" },
        b4: { w: "", n: "", d: "" },
        b5: { w: "", n: "", d: "" },
      },
      checked: {},
      activeSlot: null,
    };

    function getAllSlotTargets() {
      const list = [];
      SLOTS.forEach((s) => {
        if (s.hasWhole) list.push(`${s.id}:w`);
        list.push(`${s.id}:n`, `${s.id}:d`);
      });
      return list;
    }

    function targetLabel(target) {
      const [id, part] = target.split(":");
      const meta = SLOTS.find((x) => x.id === id);
      const pName = part === "w" ? "整數" : part === "n" ? "分子" : "分母";
      return `${meta ? meta.label : id} ${pName}`;
    }

    function mkSlotBtn(id, part, placeholderText) {
      const target = `${id}:${part}`;
      const val = state.vals[id][part];
      const st = state.checked[id];
      const focusedCls = state.activeSlot === target ? "focused" : "";
      const stCls = st === true ? "ok" : st === false ? "bad" : "";
      const meta = SLOTS.find((x) => x.id === id);
      return `
        <button
          type="button"
          class="p124-num-slot ${focusedCls} ${stCls}"
          data-brain-slot="${target}"
          aria-label="${meta ? meta.label : id} ${part === "w" ? "整數" : part === "n" ? "分子" : "分母"}"
        >
          ${val || placeholderText}
        </button>
      `;
    }

    function renderEditableBrick(id) {
      const meta = SLOTS.find((x) => x.id === id);
      const st = state.checked[id];
      const brickCls = st === true ? "ok" : st === false ? "bad" : "";

      const fracPart = `
        <span class="p124-slot-frac">
          ${mkSlotBtn(id, "n", "？")}
          <span class="f-bar p124-slot-bar"></span>
          ${mkSlotBtn(id, "d", "？")}
        </span>
      `;

      const inner = meta.hasWhole
        ? `
          <span class="p124-slot-mixed">
            ${mkSlotBtn(id, "w", "整")}
            ${fracPart}
          </span>
        `
        : fracPart;

      return `<div class="p124-brick editable ${brickCls}">${inner}</div>`;
    }

    function checkAll() {
      const res = {};
      const valNum = (v) => (v === "" ? null : Number(v));

      const v1 = state.vals.b1;
      res.b1 = valNum(v1.n) === 5 && valNum(v1.d) === 9;

      const v2 = state.vals.b2;
      const w2 = valNum(v2.w);
      const n2 = valNum(v2.n);
      const d2 = valNum(v2.d);
      res.b2 =
        d2 === 9 &&
        (((w2 === null || w2 === 0) && n2 === 12) || (w2 === 1 && n2 === 3));

      const v3 = state.vals.b3;
      const w3 = valNum(v3.w);
      const n3 = valNum(v3.n);
      const d3 = valNum(v3.d);
      res.b3 =
        d3 === 8 &&
        ((w3 === 1 && n3 === 3) || ((w3 === null || w3 === 0) && n3 === 11));

      const v5 = state.vals.b5;
      res.b5 = valNum(v5.n) === 6 && valNum(v5.d) === 8;

      const v4 = state.vals.b4;
      res.b4 = valNum(v4.n) === 7 && valNum(v4.d) === 8;

      state.checked = res;
      state.activeSlot = null;
      const allOk = Object.values(res).every(Boolean);
      playSfx(allOk ? "fanfare" : "wrong");
      render();
    }

    function revealAll() {
      state.vals = {
        b1: { w: "", n: "5", d: "9" },
        b2: { w: "1", n: "3", d: "9" },
        b3: { w: "1", n: "3", d: "8" },
        b4: { w: "", n: "7", d: "8" },
        b5: { w: "", n: "6", d: "8" },
      };
      state.checked = { b1: true, b2: true, b3: true, b4: true, b5: true };
      state.activeSlot = null;
      playSfx("combine");
      render();
    }

    function clearAll() {
      SLOTS.forEach((s) => {
        state.vals[s.id] = { w: "", n: "", d: "" };
      });
      state.checked = {};
      state.activeSlot = null;
      playSfx("tap");
      render();
    }

    function render() {
      const hasResult = Object.keys(state.checked).length > 0;
      const allOk = hasResult && Object.values(state.checked).every(Boolean);

      sectionEl.innerHTML = `
        <section class="q-box">
          <div class="p124-head-row">
            <div class="p124-head-left">
              <span class="page-tag">P.125</span>
              <span class="p124-brain-badge">動動腦</span>
              <span>填填看。</span>
            </div>
            <div class="btn-group">
              <button type="button" class="btn btn-primary" data-brain-act="check">✅ 檢查</button>
              <button type="button" class="btn btn-warn" data-brain-act="reveal">👀 看解答</button>
              <button type="button" class="btn btn-outline" data-brain-act="clear">🔄 清除</button>
            </div>
          </div>
        </section>

        <div class="tb-grid-2 p124-pyr-grid">
          <article class="p124-pyr-card">
            <div class="p124-pyr-head">
              <span class="p124-subnum">1</span>
              <span class="p124-ex-pill">
                <span class="eq-line">
                  <span>例：</span>
                  ${fracHTML(3, 9)}
                  <span class="eq-op">＋</span>
                  ${fracHTML(4, 9)}
                  <span class="eq-op">＝</span>
                  ${fracHTML(7, 9)}
                </span>
              </span>
            </div>

            <div class="p124-pyramid">
              <div class="p124-pyr-row">
                ${renderEditableBrick("b2")}
              </div>
              <div class="p124-pyr-row">
                ${renderEditableBrick("b1")}
                <div class="p124-brick">${fracHTML(7, 9)}</div>
              </div>
              <div class="p124-pyr-row">
                <div class="p124-brick">${fracHTML(2, 9)}</div>
                <div class="p124-brick">${fracHTML(3, 9)}</div>
                <div class="p124-brick">${fracHTML(4, 9)}</div>
              </div>
            </div>

            <div style="font-size:15px;font-weight:800;color:#475569;">
              頂層答案寫 <span class="eq-line">${fracHTML(12, 9)}</span> 或 <span class="eq-line">${mixedHTML(1, 3, 9)}</span> 都對（寫假分數時整數格留空）
            </div>
          </article>

          <article class="p124-pyr-card">
            <div class="p124-pyr-head">
              <span class="p124-subnum">2</span>
              <span class="p124-ex-pill">
                <span class="eq-line">
                  <span>例：</span>
                  <span class="p124-whole-num">3</span>
                  <span class="eq-op">－</span>
                  ${mixedHTML(1, 5, 8)}
                  <span class="eq-op">＝</span>
                  ${mixedHTML(1, 3, 8)}
                </span>
              </span>
            </div>

            <div class="p124-pyramid">
              <div class="p124-pyr-row">
                <div class="p124-brick"><span class="p124-whole-num">3</span></div>
              </div>
              <div class="p124-pyr-row">
                <div class="p124-brick">${mixedHTML(1, 5, 8)}</div>
                ${renderEditableBrick("b3")}
              </div>
              <div class="p124-pyr-row">
                ${renderEditableBrick("b4")}
                ${renderEditableBrick("b5")}
                <div class="p124-brick">${fracHTML(5, 8)}</div>
              </div>
            </div>

            <div style="font-size:15px;font-weight:800;color:#475569;">
              上層減去其中一格，就是相鄰的另一格！
            </div>
          </article>
        </div>

        ${state.activeSlot ? renderKeypadHTML(targetLabel(state.activeSlot), state.activeSlot) : ""}

        ${
          hasResult
            ? `
              <div class="feedback-box ${allOk ? "ok" : "bad"}">
                ${
                  allOk
                    ? `🎉 兩座分數金字塔全部完成！左塔頂層 ${fracHTML(12, 9)}（${mixedHTML(1, 3, 9)}），右塔中層 ${mixedHTML(1, 3, 8)}、底層 ${fracHTML(7, 8)} 與 ${fracHTML(6, 8)}。`
                    : "❌ 紅色方框再檢查看看：左塔往上加、右塔由上往下減。"
                }
              </div>
            `
            : ""
        }
      `;
    }

    sectionEl.addEventListener("click", (e) => {
      const slotBtn = e.target.closest("[data-brain-slot]");
      if (slotBtn) {
        state.activeSlot = slotBtn.getAttribute("data-brain-slot");
        playSfx("tap");
        render();
        return;
      }

      const kpBtn = e.target.closest("[data-kp-target][data-kp-val]");
      if (kpBtn) {
        const target = kpBtn.getAttribute("data-kp-target");
        const val = kpBtn.getAttribute("data-kp-val");
        if (!target) return;
        if (val === "close") {
          state.activeSlot = null;
          playSfx("tap");
          render();
          return;
        }
        const [id, part] = target.split(":");
        if (!state.vals[id]) return;
        delete state.checked[id];
        if (val === "back") {
          state.vals[id][part] = state.vals[id][part].slice(0, -1);
          playSfx("tap");
          render();
          return;
        }
        const next = `${state.vals[id][part]}${val}`.slice(0, 2);
        state.vals[id][part] = next;
        playSfx("tap");
        const need2 = (id === "b2" || id === "b3") && part === "n";
        if (next.length >= 2 || (!need2 && next.length === 1)) {
          const all = getAllSlotTargets();
          const curIdx = all.indexOf(target);
          if (curIdx >= 0 && curIdx < all.length - 1) {
            state.activeSlot = all[curIdx + 1];
          }
        }
        render();
        return;
      }

      const actBtn = e.target.closest("[data-brain-act]");
      if (!actBtn) return;
      const act = actBtn.getAttribute("data-brain-act");
      if (act === "check") checkAll();
      else if (act === "reveal") revealAll();
      else if (act === "clear") clearAll();
    });

    render();
  }

  /* =========================================================
   * 5. 分頁 a3_quiz：🏆 活動 3 挑戰 6 題
   * ======================================================= */
  function buildQuiz5YakultSVG() {
    return `
      <svg viewBox="0 0 460 116" role="img" aria-label="小傑有 6 分之 3 包養樂多，比小婷的多 6 分之 2 包">
        <text x="16" y="42" font-size="16" font-weight="900" fill="#1d4ed8">小傑</text>
        <rect x="74" y="24" width="240" height="26" rx="6" fill="#bfdbfe" stroke="#2563eb" stroke-width="2.2"/>
        <text x="194" y="42" text-anchor="middle" font-size="15.5" font-weight="900" fill="#1e3a8a">6 分之 3 包</text>

        <text x="16" y="88" font-size="16" font-weight="900" fill="#be185d">小婷</text>
        <rect x="74" y="70" width="80" height="26" rx="6" fill="#fbcfe8" stroke="#db2777" stroke-width="2.2"/>
        <text x="114" y="88" text-anchor="middle" font-size="15.5" font-weight="900" fill="#831843">？包</text>

        <line x1="154" y1="50" x2="154" y2="96" stroke="#64748b" stroke-width="2" stroke-dasharray="4 3"/>
        <rect x="154" y="70" width="160" height="26" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="2" stroke-dasharray="5 3"/>
        <text x="234" y="88" text-anchor="middle" font-size="14.5" font-weight="900" fill="#92400e">小傑多 6 分之 2 包</text>
      </svg>
    `;
  }

  function renderA3Quiz(sectionEl) {
    const LETTERS = ["A", "B", "C", "D"];
    const QUESTIONS = [
      {
        audioId: "a3_quiz_1",
        fallbackText: "活動三挑戰第一題。九分之七加九分之五等於多少？",
        titleHTML: `<span class="eq-line">${fracHTML(7, 9)} <span class="eq-op">＋</span> ${fracHTML(5, 9)} <span class="eq-op">＝</span></span> ？`,
        options: [
          { html: fracHTML(12, 18), correct: false },
          { html: mixedHTML(1, 3, 9), correct: true },
          { html: mixedHTML(1, 2, 9), correct: false },
          { html: fracHTML(2, 9), correct: false },
        ],
        explainHTML: `同分母加法分母不變（不是 9＋9＝18！）：<span class="eq-line">${fracHTML(7, 9)} <span class="eq-op">＋</span> ${fracHTML(5, 9)} <span class="eq-op">＝</span> ${fracHTML(12, 9)} <span class="eq-op">＝</span> ${mixedHTML(1, 3, 9)}</span>！`,
      },
      {
        audioId: "a3_quiz_2",
        fallbackText: "活動三挑戰第二題。一又五分之四加二又五分之三，用帶分數表示是多少？",
        titleHTML: `<span class="eq-line">${mixedHTML(1, 4, 5)} <span class="eq-op">＋</span> ${mixedHTML(2, 3, 5)}</span> 用帶分數表示是多少？`,
        options: [
          { html: mixedHTML(3, 7, 5), correct: false },
          { html: mixedHTML(3, 2, 5), correct: false },
          { html: mixedHTML(4, 2, 5), correct: true },
          { html: mixedHTML(4, 1, 5), correct: false },
        ],
        explainHTML: `整數 1＋2＝3，分數 ${fracHTML(4, 5)}＋${fracHTML(3, 5)}＝${fracHTML(7, 5)}。注意 ${mixedHTML(3, 7, 5)} 只是過渡記法，因為 <span class="eq-line">${fracHTML(7, 5)} <span class="eq-op">＝</span> ${mixedHTML(1, 2, 5)}</span>，再進位 1 給整數，最後答案是 ${mixedHTML(4, 2, 5)}！`,
      },
      {
        audioId: "a3_quiz_3",
        fallbackText: "活動三挑戰第三題。小勝買了兩瓶汽水，喝了一又七分之二瓶，還剩下多少瓶汽水？",
        titleHTML: `小勝買了 2 瓶汽水，喝了 ${mixedHTML(1, 2, 7)} 瓶，還剩下多少瓶汽水？`,
        options: [
          { html: `${fracHTML(5, 7)} 瓶`, correct: true },
          { html: `${fracHTML(8, 7)} 瓶`, correct: false },
          { html: `${fracHTML(2, 7)} 瓶`, correct: false },
          { html: `${fracHTML(11, 7)} 瓶`, correct: false },
        ],
        explainHTML: `分母是 7，借 1 換成 ${fracHTML(7, 7)}（不是借 10 變成 ${fracHTML(10, 7)} 喔！）：<span class="eq-line"><span class="p124-whole-num">2</span> <span class="eq-op">－</span> ${mixedHTML(1, 2, 7)} <span class="eq-op">＝</span> ${mixedHTML(1, 7, 7)} <span class="eq-op">－</span> ${mixedHTML(1, 2, 7)} <span class="eq-op">＝</span> ${fracHTML(5, 7)}</span> 瓶！`,
      },
      {
        audioId: "a3_quiz_4",
        fallbackText: "活動三挑戰第四題。計算四又九分之二減一又九分之五時，可以把四又九分之二借一改寫成哪一個數？",
        titleHTML: `計算 <span class="eq-line">${mixedHTML(4, 2, 9)} <span class="eq-op">－</span> ${mixedHTML(1, 5, 9)}</span> 時，可以把 ${mixedHTML(4, 2, 9)} 借 1 改寫成哪一個數？`,
        options: [
          { html: mixedHTML(3, 12, 9), correct: false },
          { html: mixedHTML(3, 11, 9), correct: true },
          { html: mixedHTML(4, 11, 9), correct: false },
          { html: mixedHTML(3, 9, 9), correct: false },
        ],
        explainHTML: `整數 4 借 1 剩 3；分母是 9，借來的 1 換成 ${fracHTML(9, 9)}，加上原本的 2 個 ${fracHTML(1, 9)}（9＋2＝11），所以改寫成 ${mixedHTML(3, 11, 9)}！`,
      },
      {
        audioId: "a3_quiz_5",
        fallbackText: "活動三挑戰第五題。一包養樂多有六瓶，小傑有六分之三包，小傑的養樂多比小婷的多六分之二包，小婷有幾包養樂多？",
        titleHTML: `一包養樂多有 6 瓶，小傑有 ${fracHTML(3, 6)} 包，小傑的養樂多比小婷的多 ${fracHTML(2, 6)} 包，小婷有幾包養樂多？`,
        svgHTML: buildQuiz5YakultSVG(),
        options: [
          { html: `${fracHTML(5, 6)} 包`, correct: false },
          { html: `${fracHTML(5, 12)} 包`, correct: false },
          { html: `${fracHTML(1, 6)} 包`, correct: true },
          { html: "1 包", correct: false },
        ],
        explainHTML: `「小傑比小婷多」，代表小婷比較少！求比較少的要用減法：<span class="eq-line">${fracHTML(3, 6)} <span class="eq-op">－</span> ${fracHTML(2, 6)} <span class="eq-op">＝</span> ${fracHTML(1, 6)}</span> 包！`,
      },
      {
        audioId: "a3_quiz_6",
        fallbackText: "活動三挑戰第六題。水桶裡原來有一些水，用掉二又八分之五公升後，還剩下八分之十一公升，水桶裡原來有幾公升的水？",
        titleHTML: `水桶裡原來有一些水，用掉 ${mixedHTML(2, 5, 8)} 公升後，還剩下 ${fracHTML(11, 8)} 公升，水桶裡原來有幾公升的水？`,
        options: [
          { html: `${mixedHTML(1, 2, 8)} 公升`, correct: false },
          { html: `${mixedHTML(3, 6, 8)} 公升`, correct: false },
          { html: "4 公升", correct: true },
          { html: `${mixedHTML(4, 1, 8)} 公升`, correct: false },
        ],
        explainHTML: `原來的量＝用掉的＋剩下的：<span class="eq-line">${mixedHTML(2, 5, 8)} <span class="eq-op">＋</span> ${fracHTML(11, 8)} <span class="eq-op">＝</span> ${mixedHTML(2, 5, 8)} <span class="eq-op">＋</span> ${mixedHTML(1, 3, 8)} <span class="eq-op">＝</span> ${mixedHTML(3, 8, 8)} <span class="eq-op">＝</span> <span class="p124-whole-num">4</span></span> 公升！`,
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
        return `<button type="button" class="q-dot ${cls}" data-a3q-jump="${idx}" aria-label="第 ${idx + 1} 題">${idx + 1}</button>`;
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
      let msg = "💪 加油！看看每題解析，特別注意借 1 是看分母不是借 10 喔！";
      if (score === QUESTIONS.length) {
        msg = "🌟 太棒了！活動 3 挑戰 6 題全對，同分母分數加減與借 1 退位完全精熟！";
      } else if (score >= 4) {
        msg = "👏 表現很優秀！回頭看看幾題錯題的解析，再挑戰一次衝滿分吧！";
      }

      const pills = QUESTIONS.map((q, idx) => {
        const isOk = state.answers[idx] !== null && q.options[state.answers[idx]]?.correct;
        return `<button type="button" class="pill ${isOk ? "ok" : "warn"}" data-a3q-jump="${idx}">第 ${idx + 1} 題 ${isOk ? "⭕" : "🔎 看解析"}</button>`;
      }).join("");

      return `
        <div class="p124-summary-card">
          <div class="p124-summary-badge">🏆 活動 3 挑戰完成！得分：${score} / ${QUESTIONS.length} 題</div>
          <p class="p124-summary-msg">${msg}</p>
          <div class="p124-summary-list">${pills}</div>
          <button type="button" class="btn btn-primary" data-a3q-act="restart">🔄 再挑戰一次</button>
        </div>
      `;
    }

    function renderQuestionBody() {
      const q = QUESTIONS[state.cur];
      const chosen = state.answers[state.cur];
      const locked = chosen !== null;
      const isRight = locked && Boolean(q.options[chosen]?.correct);

      const optsHTML = q.options
        .map((opt, idx) => {
          let cls = "";
          if (locked) {
            if (opt.correct) cls = "correct";
            else if (chosen === idx) cls = "wrong";
          }
          return `
            <button type="button" class="opt-btn ${cls}" data-a3q-opt="${idx}" ${locked ? "disabled" : ""}>
              <span class="p124-opt-letter">${LETTERS[idx]}</span>
              <span>${opt.html}</span>
            </button>
          `;
        })
        .join("");

      const allDone = getAnsweredCount() === QUESTIONS.length;
      const nextBtnHTML = locked
        ? state.cur < QUESTIONS.length - 1
          ? `<button type="button" class="btn btn-primary" data-a3q-act="next">下一題 →</button>`
          : `<button type="button" class="btn btn-ok" data-a3q-act="summary">🏆 看挑戰總結</button>`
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

          ${q.svgHTML ? `<div class="p124-quiz-fig">${q.svgHTML}</div>` : ""}

          <div class="opt-grid">${optsHTML}</div>

          ${
            locked
              ? `<div class="feedback-box ${isRight ? "ok" : "bad"}">
                  ${isRight ? "✅ 答對了！" : "❌ 再看看解析："} ${q.explainHTML}
                </div>`
              : ""
          }

          <div class="p124-quiz-footer">
            <div class="btn-group">
              <button type="button" class="btn btn-outline" data-a3q-act="prev" ${state.cur === 0 ? "disabled" : ""}>← 上一題</button>
              ${allDone ? `<button type="button" class="btn btn-warn" data-a3q-act="summary">🏆 查看總結</button>` : ""}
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
      const jumpBtn = e.target.closest("[data-a3q-jump]");
      if (jumpBtn) {
        const idx = Number(jumpBtn.getAttribute("data-a3q-jump"));
        if (!Number.isNaN(idx) && idx >= 0 && idx < QUESTIONS.length) {
          state.cur = idx;
          state.showSummary = false;
          playSfx("tap");
          render();
        }
        return;
      }

      const optBtn = e.target.closest("[data-a3q-opt]");
      if (optBtn) {
        if (state.answers[state.cur] !== null) return;
        const optIdx = Number(optBtn.getAttribute("data-a3q-opt"));
        const q = QUESTIONS[state.cur];
        if (Number.isNaN(optIdx) || !q.options[optIdx]) return;
        state.answers[state.cur] = optIdx;
        const isCorrect = Boolean(q.options[optIdx].correct);
        playSfx(isCorrect ? "ok" : "wrong");
        render();
        return;
      }

      const actBtn = e.target.closest("[data-a3q-act]");
      if (!actBtn) return;
      const act = actBtn.getAttribute("data-a3q-act");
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
    app.registerPanel("p124_q5", renderP124Q5);
    app.registerPanel("p124_q6", renderP124Q6);
    app.registerPanel("p125_q7", renderP125Q7);
    app.registerPanel("p125_brain", renderP125Brain);
    app.registerPanel("a3_quiz", renderA3Quiz);
  }
})();
