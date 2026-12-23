(() => {
  "use strict";

  const ACT_TABS = {
    1: [
      "p116_q1_1",
      "p116_q1_2",
      "p117_q3",
      "p117_q4",
      "p117_q2",
      "p118_sort",
      "p118_try",
      "quiz",
    ],
    2: [
      "p119_q1_1",
      "p119_q1_2",
      "p119_q2",
      "p120_q3",
      "p121_q4",
      "p121_q5",
      "a2_quiz",
    ],
    3: [
      "p122_add",
      "p123_q3",
      "p123_q4",
      "p124_q5",
      "p124_q6",
      "p125_q7",
      "p125_brain",
      "a3_quiz",
    ],
    4: [
      "p126_q1_1",
      "p126_q1_2",
      "p127_q2",
      "p128_q3",
      "p128_q4",
      "p128_lit",
      "a4_quiz",
    ],
  };

  const TAB_ACTIVITY = {};
  Object.entries(ACT_TABS).forEach(([act, tabs]) => {
    tabs.forEach((tabId) => {
      TAB_ACTIVITY[tabId] = Number(act);
    });
  });

  const TAB_ORDER = [...ACT_TABS[1], ...ACT_TABS[2], ...ACT_TABS[3], ...ACT_TABS[4]];

  const state = {
    initialized: false,
    sfxOn: true,
    cheatOpen: false,
    activity: 1,
    activeTab: "p116_q1_1",
    lastTabByAct: {
      1: "p116_q1_1",
      2: "p119_q1_1",
      3: "p122_add",
      4: "p126_q1_1",
    },
  };

  const panels = new Map();
  const renderedPanels = new Set();

  function escapeAttr(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\r?\n/g, " ");
  }

  function fracHTML(num, den, extraClass = "") {
    const extra = String(extraClass || "").trim();
    const cls = extra ? `frac ${extra}` : "frac";
    return `<span class="${cls}"><span class="f-num">${num ?? ""}</span><span class="f-bar"></span><span class="f-den">${den ?? ""}</span></span>`;
  }

  function mixedHTML(whole, num, den, extraClass = "") {
    const extra = String(extraClass || "").trim();
    const cls = extra ? `mixed ${extra}` : "mixed";
    return `<span class="${cls}"><span class="m-whole">${whole ?? ""}</span>${fracHTML(num, den)}</span>`;
  }

  function audioBtnHTML(audioId, fallbackText, label = "🔊 聽題目") {
    return `<button type="button" class="audio-btn" data-audio-id="${escapeAttr(audioId)}" data-fallback-text="${escapeAttr(fallbackText)}" aria-pressed="false">${label}</button>`;
  }

  /* =========================================================
   * Web Audio API 清脆回饋音效
   * ======================================================= */
  let audioCtx = null;

  function ensureAudioCtx() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(ctx, startOffset, freq, duration, type = "sine", peakGain = 0.06, endFreq = null) {
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq && endFreq > 0) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.015);
  }

  function playSfx(type = "tap") {
    if (!state.sfxOn) return;
    try {
      const ctx = ensureAudioCtx();
      if (!ctx) return;
      const kind = String(type || "tap");
      if (kind === "tap" || kind === "click") {
        playTone(ctx, 0, 560, 0.075, "sine", 0.055, 720);
      } else if (kind === "ok") {
        playTone(ctx, 0, 523.25, 0.12, "triangle", 0.075);
        playTone(ctx, 0.08, 659.25, 0.14, "triangle", 0.08);
        playTone(ctx, 0.16, 783.99, 0.22, "triangle", 0.085);
      } else if (kind === "wrong" || kind === "bad") {
        playTone(ctx, 0, 310, 0.12, "sine", 0.065, 270);
        playTone(ctx, 0.11, 240, 0.16, "sine", 0.06, 210);
      } else if (kind === "combine") {
        playTone(ctx, 0, 392.0, 0.11, "triangle", 0.07, 440.0);
        playTone(ctx, 0.07, 523.25, 0.12, "triangle", 0.075);
        playTone(ctx, 0.14, 659.25, 0.14, "triangle", 0.08);
        playTone(ctx, 0.21, 783.99, 0.24, "sine", 0.085);
      } else if (kind === "fanfare") {
        playTone(ctx, 0, 523.25, 0.13, "triangle", 0.08);
        playTone(ctx, 0.09, 659.25, 0.13, "triangle", 0.08);
        playTone(ctx, 0.18, 783.99, 0.15, "triangle", 0.085);
        playTone(ctx, 0.27, 1046.5, 0.34, "triangle", 0.095);
      } else {
        playTone(ctx, 0, 560, 0.075, "sine", 0.055);
      }
    } catch (_) {}
  }

  /* =========================================================
   * 點擊報讀播放器（靜態 MP3 優先，點擊才播，嚴禁自動播放）
   * ======================================================= */
  const audioPlayer = (() => {
    const synth = typeof window !== "undefined" && "speechSynthesis" in window ? window.speechSynthesis : null;
    let currentAudio = null;
    let currentBtn = null;
    let currentKey = "";

    function clearBtnState() {
      if (currentBtn) {
        currentBtn.classList.remove("is-playing");
        currentBtn.setAttribute("aria-pressed", "false");
        currentBtn = null;
      }
      currentKey = "";
    }

    function stop() {
      if (currentAudio) {
        currentAudio.onended = null;
        currentAudio.onerror = null;
        try {
          currentAudio.pause();
          currentAudio.currentTime = 0;
        } catch (_) {}
        currentAudio = null;
      }
      if (synth) {
        try {
          synth.cancel();
        } catch (_) {}
      }
      clearBtnState();
    }

    function pickZhTwVoice() {
      if (!synth || typeof synth.getVoices !== "function") return null;
      const voices = synth.getVoices() || [];
      return (
        voices.find((v) => /zh[-_]?tw/i.test(v.lang)) ||
        voices.find((v) => /zh/i.test(v.lang)) ||
        null
      );
    }

    function fallbackSpeak(text, expectedKey) {
      if (!synth || !text || typeof SpeechSynthesisUtterance === "undefined") {
        if (currentKey === expectedKey) clearBtnState();
        return;
      }
      try {
        synth.cancel();
        const cleaned = String(text).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
        if (!cleaned) {
          if (currentKey === expectedKey) clearBtnState();
          return;
        }
        const utter = new SpeechSynthesisUtterance(cleaned);
        utter.lang = "zh-TW";
        utter.rate = 0.88;
        const voice = pickZhTwVoice();
        if (voice) utter.voice = voice;
        utter.onend = () => {
          if (currentKey === expectedKey) clearBtnState();
        };
        utter.onerror = () => {
          if (currentKey === expectedKey) clearBtnState();
        };
        synth.speak(utter);
      } catch (_) {
        if (currentKey === expectedKey) clearBtnState();
      }
    }

    function play(audioId, fallbackText = "", btnEl = null) {
      const id = String(audioId || "").trim();
      const fb = String(fallbackText || "").trim();
      const key = id || fb;
      if (!key) return;

      const isSameBtn = btnEl ? currentBtn === btnEl && currentKey === key : currentKey === key;
      if (isSameBtn) {
        stop();
        return;
      }

      stop();
      currentKey = key;
      currentBtn = btnEl || null;
      if (currentBtn) {
        currentBtn.classList.add("is-playing");
        currentBtn.setAttribute("aria-pressed", "true");
      }

      if (!id) {
        fallbackSpeak(fb, key);
        return;
      }

      const audio = new Audio(`assets/audio/${encodeURIComponent(id)}.mp3`);
      currentAudio = audio;
      audio.onended = () => {
        if (currentAudio === audio) stop();
      };
      audio.onerror = () => {
        if (currentAudio !== audio) return;
        currentAudio = null;
        fallbackSpeak(fb, key);
      };
      try {
        const playPromise = audio.play();
        if (playPromise && typeof playPromise.catch === "function") {
          playPromise.catch(() => {
            if (currentAudio !== audio) return;
            currentAudio = null;
            fallbackSpeak(fb, key);
          });
        }
      } catch (_) {
        if (currentAudio === audio) {
          currentAudio = null;
          fallbackSpeak(fb, key);
        }
      }
    }

    return { play, stop };
  })();

  function playAudio(audioId, fallbackText, btnEl) {
    audioPlayer.play(audioId, fallbackText, btnEl);
  }

  /* =========================================================
   * 非阻塞浮動提示
   * ======================================================= */
  let activeToastTimer = null;

  function showToast(msg, tone = "info") {
    const host = document.getElementById("toastHost");
    if (!host) return;
    if (activeToastTimer) {
      clearTimeout(activeToastTimer);
      activeToastTimer = null;
    }
    host.innerHTML = "";
    const toast = document.createElement("div");
    const safeTone = tone === "ok" || tone === "warn" ? tone : "info";
    toast.className = `toast ${safeTone}`;
    toast.textContent = String(msg ?? "");
    host.appendChild(toast);

    activeToastTimer = setTimeout(() => {
      toast.classList.add("hide");
      setTimeout(() => {
        if (toast.parentNode === host) toast.remove();
      }, 220);
    }, 2600);
  }

  /* =========================================================
   * 📋 小抄彈窗內容建構與開關
   * ======================================================= */
  function renderCheatSheet() {
    const body = document.getElementById("cheatModalBody");
    if (!body) return;
    body.innerHTML = `
      <div class="cheat-section-title">📘 活動 1｜認識真分數、假分數和帶分數（P.116–118）</div>
      <div class="cheat-hero-grid">
        <div class="cheat-concept-card">
          <span class="cheat-label">1. 核心概念</span>
          <div class="cheat-big-line">「分數是單位分數累加的結果」</div>
          <div class="cheat-example-row">
            <span>例：5 個</span>
            ${fracHTML(1, 4)}
            <span>＝</span>
            ${fracHTML(5, 4)}
            <span>＝</span>
            ${mixedHTML(1, 1, 4)}
            <span>（讀作「一又四分之一」）</span>
          </div>
          <div class="cheat-bar-strip" aria-hidden="true">
            <div class="cheat-whole-bar">
              <span class="cheat-cell"></span>
              <span class="cheat-cell"></span>
              <span class="cheat-cell"></span>
              <span class="cheat-cell"></span>
            </div>
            <span>＋</span>
            <div class="cheat-whole-bar">
              <span class="cheat-cell extra"></span>
              <span class="cheat-cell empty"></span>
              <span class="cheat-cell empty"></span>
              <span class="cheat-cell empty"></span>
            </div>
          </div>
          <p class="cheat-subnote">每 4 個 ${fracHTML(1, 4)} 就湊滿 1 個完整的「1」，多出 1 個就是 ${mixedHTML(1, 1, 4)}。</p>
        </div>

        <div class="cheat-mantra-card">
          <span class="cheat-label">2. 解題口訣</span>
          <div class="cheat-big-line">「先找整體 1 是多少，平分成幾份就是分母！」</div>
          <p class="cheat-subnote">
            • <strong>1 盒雞蛋有 10 個</strong> → 整體 1 是 10 個，分母就是 <strong>10</strong>（不能把兩盒合起來數成 20）。<br />
            • <strong>1 個蛋糕切 8 塊</strong> → 整體 1 是 8 塊，分母就是 <strong>8</strong>。<br />
            • <strong>分子</strong>表示一共拿了幾份，<strong>分母</strong>表示 1 個整體平分成幾份。
          </p>
        </div>
      </div>

      <div class="cheat-types-grid">
        <article class="cheat-type-card proper">
          <div class="cheat-type-head">
            <h3 class="cheat-type-name">真分數</h3>
            <span class="cheat-rule-tag">一定比 1 小</span>
          </div>
          <p class="cheat-type-desc">分子比分母小，還沒湊滿 1 個整體，所以一定比 1 小。</p>
          <div class="cheat-type-ex">
            <span>例：</span>
            ${fracHTML(3, 4, "frac-lg")}
            <span>、</span>
            ${fracHTML(7, 8, "frac-lg")}
          </div>
        </article>

        <article class="cheat-type-card improper">
          <div class="cheat-type-head">
            <h3 class="cheat-type-name">假分數</h3>
            <span class="cheat-rule-tag">大於或等於 1</span>
          </div>
          <p class="cheat-type-desc">分子比分母大，<strong>或分子和分母一樣大</strong>，一定大於或等於 1。</p>
          <div class="cheat-type-ex">
            <span>例：</span>
            ${fracHTML(4, 4, "frac-lg")}
            <span>、</span>
            ${fracHTML(5, 4, "frac-lg")}
            <span>、</span>
            ${fracHTML(6, 6, "frac-lg")}
          </div>
        </article>

        <article class="cheat-type-card mixed-type">
          <div class="cheat-type-head">
            <h3 class="cheat-type-name">帶分數</h3>
            <span class="cheat-rule-tag">一定比 1 大</span>
          </div>
          <p class="cheat-type-desc">整數和真分數合在一起，已經超過 1 個整體，所以一定比 1 大。</p>
          <div class="cheat-type-ex">
            <span>例：</span>
            ${mixedHTML(1, 1, 4, "frac-lg")}
            <span>、</span>
            ${mixedHTML(2, 5, 10, "frac-lg")}
          </div>
        </article>
      </div>

      <div class="cheat-section-title">📗 活動 2｜假分數、帶分數換算與比大小（P.119–121）</div>
      <div class="cheat-a2-grid">
        <article class="cheat-a2-card">
          <h3>① 整數／帶分數換假分數</h3>
          <p class="cheat-a2-rule">
            <span class="c-den">藍色分母</span>（1 張平分成幾份）×
            <span class="c-whole">橘色整數</span>（有幾張完整的）＋
            <span class="c-rem">綠色分子</span>（旁邊多幾份），放分子，分母不變。
          </p>
          <div class="cheat-a2-ex">
            <span class="eq-line">
              ${mixedHTML('<span class="c-whole">2</span>', '<span class="c-rem">3</span>', '<span class="c-den">4</span>')}
              <span class="eq-op">＝</span>
              ${fracHTML('<span class="c-den">4</span> × <span class="c-whole">2</span> ＋ <span class="c-rem">3</span>', '<span class="c-den">4</span>')}
              <span class="eq-op">＝</span>
              ${fracHTML(11, 4)}
            </span>
          </div>
        </article>

        <article class="cheat-a2-card">
          <h3>② 假分數換整數或帶分數</h3>
          <p class="cheat-a2-rule"><span class="kw">分子 ÷ 分母 ＝ 商 … 餘數</span>（商是整數，餘數是新分子，分母不變）。</p>
          <div class="cheat-a2-ex">
            <span class="eq-line">
              ${fracHTML(11, 4)}
              <span>（11 ÷ 4 ＝ 2 … 3）</span>
              <span class="eq-op">＝</span>
              ${mixedHTML(2, 3, 4)}
            </span>
          </div>
        </article>

        <article class="cheat-a2-card">
          <h3>③ 同分母比大小</h3>
          <p class="cheat-a2-rule"><strong>帶對帶</strong>先比整數；<strong>帶對假</strong>先換成同一種再比。</p>
          <div class="cheat-a2-ex">
            <span class="eq-line">
              ${mixedHTML(2, 5, 8)}
              <span class="eq-op">＝</span>
              ${fracHTML(21, 8)}
              <span class="eq-op">＞</span>
              ${fracHTML(19, 8)}
            </span>
          </div>
        </article>
      </div>

      <div class="cheat-section-title">📙 活動 3｜分數的加減與退位（P.122–125）</div>
      <div class="cheat-a2-grid">
        <article class="cheat-a2-card">
          <h3>① 同分母分數加減</h3>
          <p class="cheat-a2-rule"><span class="c-den">分母</span>不變，只把<span class="c-rem">分子</span>相加減（假分數答案記得換成帶分數或整數）。</p>
          <div class="cheat-a2-ex">
            <span class="eq-line">
              ${fracHTML(5, '<span class="c-den">8</span>')}
              <span class="eq-op">＋</span>
              ${fracHTML(6, '<span class="c-den">8</span>')}
              <span class="eq-op">＝</span>
              ${fracHTML(11, '<span class="c-den">8</span>')}
              <span class="eq-op">＝</span>
              ${mixedHTML(1, 3, '<span class="c-den">8</span>')}
            </span>
          </div>
        </article>

        <article class="cheat-a2-card">
          <h3>② 帶分數加法進位</h3>
          <p class="cheat-a2-rule">
            <span class="c-whole">整數</span>加整數、分數加分數；過渡記法如 ${mixedHTML(3, 7, 5)} 要把
            <span class="eq-line">${fracHTML(7, 5)} <span class="eq-op">＝</span> ${mixedHTML(1, 2, 5)}</span>
            進位寫成 ${mixedHTML(4, 2, 5)}。
          </p>
          <div class="cheat-a2-ex">
            <span class="eq-line">
              ${mixedHTML('<span class="c-whole">3</span>', '<span class="c-rem">7</span>', '<span class="c-den">5</span>')}
              <span class="eq-op">＝</span>
              ${mixedHTML('<span class="c-whole">4</span>', '<span class="c-rem">2</span>', '<span class="c-den">5</span>')}
            </span>
          </div>
        </article>

        <article class="cheat-a2-card">
          <h3>③ 看分母借 1 不是借 10</h3>
          <p class="cheat-a2-rule">
            <span class="c-whole">整數減 1</span> → 借來的 1 換成 ${fracHTML("分母", "分母")} → 加上<span class="c-rem">原分子</span>再減。
          </p>
          <div class="cheat-a2-ex">
            <span class="eq-line">
              ${mixedHTML('<span class="c-whole">5</span>', '<span class="c-rem">3</span>', '<span class="c-den">16</span>')}
              <span class="eq-op">＝</span>
              ${mixedHTML('<span class="c-whole">4</span>', '<span class="c-rem">19</span>', '<span class="c-den">16</span>')}
            </span>
          </div>
        </article>
      </div>

      <div class="cheat-section-title">📕 活動 4｜分數的整數倍（P.126–128）</div>
      <div class="cheat-a2-grid">
        <article class="cheat-a2-card">
          <h3>① 分數 × 整數</h3>
          <p class="cheat-a2-rule">
            <span class="c-rem">分子</span> × <span class="c-whole">整數</span> 放分子，<span class="c-den">分母</span>不變，不是把分母也乘起來。
          </p>
          <div class="cheat-a2-ex">
            <div class="eq-steps">
              <span></span>
              <span class="eq-r eq-line">${fracHTML('<span class="c-rem">7</span>', '<span class="c-den">5</span>')} <span class="eq-op">×</span> <span class="c-whole">6</span></span>
              <span class="eq-m eq-op">＝</span>
              <span class="eq-r eq-line">${fracHTML('<span class="c-rem">7</span> × <span class="c-whole">6</span>', '<span class="c-den">5</span>')}</span>
              <span class="eq-m eq-op">＝</span>
              <span class="eq-r eq-line">${fracHTML(42, '<span class="c-den">5</span>')}</span>
              <span class="eq-m eq-op">＝</span>
              <span class="eq-r eq-line">${mixedHTML(8, 2, '<span class="c-den">5</span>')}</span>
            </div>
          </div>
        </article>

        <article class="cheat-a2-card">
          <h3>② 帶分數 × 整數（先換假分數）</h3>
          <p class="cheat-a2-rule">先換成假分數，再將<span class="c-rem">分子</span> × <span class="c-whole">整數</span>，<span class="c-den">分母</span>不變。</p>
          <div class="cheat-a2-ex">
            <div class="eq-steps">
              <span></span>
              <span class="eq-r eq-line">${mixedHTML('<span class="c-whole">1</span>', '<span class="c-rem">1</span>', '<span class="c-den">5</span>')} <span class="eq-op">×</span> <span class="c-whole">3</span></span>
              <span class="eq-m eq-op">＝</span>
              <span class="eq-r eq-line">${fracHTML(6, '<span class="c-den">5</span>')} <span class="eq-op">×</span> <span class="c-whole">3</span></span>
              <span class="eq-m eq-op">＝</span>
              <span class="eq-r eq-line">${fracHTML(18, '<span class="c-den">5</span>')}</span>
              <span class="eq-m eq-op">＝</span>
              <span class="eq-r eq-line">${mixedHTML(3, 3, '<span class="c-den">5</span>')}</span>
            </div>
          </div>
        </article>

        <article class="cheat-a2-card">
          <h3>③ 帶分數 × 整數（分開乘防漏乘）</h3>
          <p class="cheat-a2-rule">
            <span class="c-whole">整數</span>和<span class="c-rem">真分數</span>兩部分都要乘，才不會漏掉其中一邊。
          </p>
          <div class="cheat-a2-ex">
            <div class="eq-steps">
              <span></span>
              <span class="eq-r eq-line">${mixedHTML('<span class="c-whole">1</span>', '<span class="c-rem">1</span>', '<span class="c-den">5</span>')} <span class="eq-op">×</span> <span class="c-whole">3</span></span>
              <span class="eq-m eq-op">＝</span>
              <span class="eq-r eq-line"><span class="c-whole">1</span> <span class="eq-op">×</span> 3 <span class="eq-op">＋</span> ${fracHTML('<span class="c-rem">1</span>', '<span class="c-den">5</span>')} <span class="eq-op">×</span> 3</span>
              <span class="eq-m eq-op">＝</span>
              <span class="eq-r eq-line">3 <span class="eq-op">＋</span> ${fracHTML(3, '<span class="c-den">5</span>')}</span>
              <span class="eq-m eq-op">＝</span>
              <span class="eq-r eq-line">${mixedHTML(3, 3, '<span class="c-den">5</span>')}</span>
            </div>
          </div>
        </article>
      </div>
    `;
  }

  function setCheatOpen(open) {
    state.cheatOpen = Boolean(open);
    const modal = document.getElementById("cheatModal");
    const btnCheat = document.getElementById("btnCheat");
    if (modal) {
      modal.classList.toggle("open", state.cheatOpen);
      modal.setAttribute("aria-hidden", state.cheatOpen ? "false" : "true");
    }
    if (btnCheat) {
      btnCheat.classList.toggle("on", state.cheatOpen);
      btnCheat.setAttribute("aria-expanded", state.cheatOpen ? "true" : "false");
    }
  }

  /* =========================================================
   * 分頁切換與模組註冊
   * ======================================================= */
  function switchTab(tabId) {
    const targetPanel = document.getElementById(`panel-${tabId}`);
    if (!targetPanel) return;

    const act = TAB_ACTIVITY[tabId] || 1;
    audioPlayer.stop();
    if (state.cheatOpen) setCheatOpen(false);
    state.activity = act;
    state.lastTabByAct[act] = tabId;
    state.activeTab = tabId;

    document.querySelectorAll("[data-act-btn]").forEach((btn) => {
      const isAct = Number(btn.getAttribute("data-act-btn")) === act;
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", isAct ? "true" : "false");
    });

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const bAct = Number(btn.getAttribute("data-act") || 1);
      const isTarget = btn.getAttribute("data-tab") === tabId;
      btn.classList.toggle("hidden-act", bAct !== act);
      btn.classList.toggle("active", isTarget);
      btn.setAttribute("aria-selected", isTarget ? "true" : "false");
    });

    document.querySelectorAll(".panel").forEach((panel) => {
      panel.classList.toggle("active", panel.id === `panel-${tabId}`);
    });

    if (window.scrollY > 90) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function switchActivity(act) {
    const actNum = ACT_TABS[Number(act)] ? Number(act) : 1;
    const targetTab =
      state.lastTabByAct[actNum] ||
      (ACT_TABS[actNum] && ACT_TABS[actNum][0]) ||
      "p116_q1_1";
    switchTab(targetTab);
  }

  function renderPanelById(id) {
    if (renderedPanels.has(id)) return;
    const renderFn = panels.get(id);
    const sectionEl = document.getElementById(`panel-${id}`);
    if (typeof renderFn === "function" && sectionEl) {
      renderedPanels.add(id);
      renderFn(sectionEl);
    }
  }

  function registerPanel(id, renderFn) {
    if (!id || typeof renderFn !== "function") return;
    panels.set(id, renderFn);
    if (state.initialized) {
      renderPanelById(id);
    }
  }

  function syncFullscreenBtn() {
    const btnFs = document.getElementById("btnFs");
    if (!btnFs) return;
    const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    btnFs.classList.toggle("on", isFs);
    btnFs.setAttribute("aria-pressed", isFs ? "true" : "false");
    btnFs.textContent = isFs ? "⛶ 退出全螢幕" : "⛶ 全螢幕";
  }

  function toggleFullscreen() {
    try {
      const docEl = document.documentElement;
      const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
      if (!isFs) {
        if (docEl.requestFullscreen) {
          const res = docEl.requestFullscreen();
          if (res && typeof res.catch === "function") {
            res.catch(() => showToast("目前瀏覽器無法進入全螢幕", "info"));
          }
        } else if (docEl.webkitRequestFullscreen) {
          docEl.webkitRequestFullscreen();
        } else {
          showToast("此裝置可使用瀏覽器選單加入主畫面全螢幕", "info");
        }
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen().catch(() => {});
        } else if (document.webkitExitFullscreen) {
          document.webkitExitFullscreen();
        }
      }
    } catch (_) {
      showToast("目前裝置無法切換全螢幕", "info");
    }
  }

  function init() {
    if (state.initialized) return;
    state.initialized = true;

    renderCheatSheet();

    // 活動切換按鈕
    document.querySelectorAll("[data-act-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = Number(btn.getAttribute("data-act-btn"));
        if (!ACT_TABS[act]) return;
        playSfx("tap");
        if (state.activity !== act) {
          switchActivity(act);
        }
      });
    });

    // 分頁按鈕切換
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tabId = btn.getAttribute("data-tab");
        if (!tabId) return;
        playSfx("tap");
        switchTab(tabId);
      });
    });

    // 音效開關
    const btnSfx = document.getElementById("btnSfx");
    if (btnSfx) {
      btnSfx.addEventListener("click", () => {
        state.sfxOn = !state.sfxOn;
        btnSfx.classList.toggle("on", state.sfxOn);
        btnSfx.setAttribute("aria-pressed", state.sfxOn ? "true" : "false");
        btnSfx.textContent = state.sfxOn ? "🔊 音效" : "🔇 靜音";
        if (state.sfxOn) playSfx("tap");
      });
    }

    // 📋 小抄彈窗
    const btnCheat = document.getElementById("btnCheat");
    const btnCloseCheat = document.getElementById("btnCloseCheat");
    const cheatModal = document.getElementById("cheatModal");

    if (btnCheat) {
      btnCheat.addEventListener("click", () => {
        playSfx("tap");
        setCheatOpen(!state.cheatOpen);
      });
    }
    if (btnCloseCheat) {
      btnCloseCheat.addEventListener("click", () => {
        playSfx("tap");
        setCheatOpen(false);
      });
    }
    if (cheatModal) {
      cheatModal.addEventListener("click", (e) => {
        if (e.target === cheatModal) {
          playSfx("tap");
          setCheatOpen(false);
        }
      });
    }

    // 全螢幕切換
    const btnFs = document.getElementById("btnFs");
    if (btnFs) {
      btnFs.addEventListener("click", () => {
        playSfx("tap");
        toggleFullscreen();
      });
    }
    document.addEventListener("fullscreenchange", syncFullscreenBtn);
    document.addEventListener("webkitfullscreenchange", syncFullscreenBtn);

    // 語音按鈕事件委派（點擊才播放，阻止事件冒泡）
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-audio-id], [data-fallback-text], [data-fallback]");
      if (!btn) return;
      const audioId = btn.getAttribute("data-audio-id") || "";
      const fallbackText =
        btn.getAttribute("data-fallback-text") || btn.getAttribute("data-fallback") || "";
      if (!audioId && !fallbackText) return;
      e.stopPropagation();
      playAudio(audioId, fallbackText, btn);
    });

    // 鍵盤左右方向鍵切分頁（支援簡報筆）＋ Esc 關小抄
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.cheatOpen) {
        setCheatOpen(false);
        return;
      }
      if (state.cheatOpen) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      const target = e.target;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;

      const actTabs = ACT_TABS[state.activity] || ACT_TABS[1];
      const idx = actTabs.indexOf(state.activeTab);
      if (idx === -1) return;
      const nextIdx = e.key === "ArrowRight" ? idx + 1 : idx - 1;
      if (nextIdx < 0 || nextIdx >= actTabs.length) return;

      e.preventDefault();
      playSfx("tap");
      switchTab(actTabs[nextIdx]);
    });

    // 支援 URL ?act=2 或 ?tab=... 跳轉
    try {
      const params = new URLSearchParams(window.location.search || "");
      const qTab = params.get("tab");
      const qAct = Number(params.get("act"));
      if (qTab && TAB_ACTIVITY[qTab]) {
        switchTab(qTab);
      } else if (qAct && ACT_TABS[qAct]) {
        switchActivity(qAct);
      } else {
        switchTab(state.activeTab);
      }
    } catch (_) {
      switchTab(state.activeTab);
    }

    // 渲染所有已註冊的分頁模組
    TAB_ORDER.forEach((id) => renderPanelById(id));
    panels.forEach((_, id) => renderPanelById(id));
  }

  window.FractionApp = {
    registerPanel,
    init,
    fracHTML,
    mixedHTML,
    audioBtnHTML,
    playAudio,
    playSfx,
    showToast,
    switchTab,
    switchActivity,
  };
})();
