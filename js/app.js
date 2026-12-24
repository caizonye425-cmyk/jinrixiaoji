/**
 * 今日小记 · 核心应用引擎（9大模块 + 口令门禁 + 双重隐私锁 + 手账画布 + 本地离线持久化）
 */
(function () {
  "use strict";

  const CFG = window.APP_CONFIG;

  const ICONS = {
    today: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="16" rx="3.5"/><path d="M8 2.8v3.2M16 2.8v3.2M3.5 9.5h17"/><path d="M8.5 14.5l2.3 2.3 4.7-4.8"/></svg>`,
    ledger: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5v9M14.8 9.8c0-1.1-1.2-1.8-2.8-1.8s-2.8.7-2.8 1.8c0 1.2 1.1 1.6 2.8 2s2.8.8 2.8 2c0 1.1-1.2 1.9-2.8 1.9s-2.8-.8-2.8-1.9"/></svg>`,
    notes: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4.5h11a2.5 2.5 0 0 1 2.5 2.5v12.5l-3.5-2.2-3.5 2.2-3.5-2.2-3.5 2.2V7A2.5 2.5 0 0 1 7 4.5z"/><path d="M8.5 9.5h6.5M8.5 13h4.5"/></svg>`,
    canvas: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3.5" width="17" height="17" rx="3.5"/><circle cx="9" cy="9" r="1.5"/><path d="M20.5 15.2l-4.6-4.5-6.9 6.8"/><path d="M13 17.5l-3.2-3.1-4.8 4.6"/></svg>`,
    archive: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7.5h16M5.5 7.5v11A2 2 0 0 0 7.5 20.5h9a2 2 0 0 0 2-2v-11"/><path d="M3.5 5a1.5 1.5 0 0 1 1.5-1.5h14A1.5 1.5 0 0 1 20.5 5v2.5h-17V5z"/><path d="M10 12.5h4"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9.5 7V4.5h5V7M7 7l.8 12.5a1.5 1.5 0 0 0 1.5 1.4h5.4a1.5 1.5 0 0 0 1.5-1.4L17 7"/></svg>`,
    edit: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16.5 4.5l3 3L8 19H5v-3L16.5 4.5z"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M8 3v3.5M16 3v3.5M3.5 9.8h17M12 13.5v4M10 15.5h4"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11m0 0l-4-4m4 4l4-4M4.5 19h15"/></svg>`,
    upload: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4m0 0l-4 4m4-4l4 4M4.5 19h15"/></svg>`,
    undo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 8.5H15a4.5 4.5 0 1 1 0 9H9"/><path d="M10.5 5.5l-3 3 3 3"/></svg>`
  };

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[c]));
  }

  function uid(prefix = "id") {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
  }

  function todayStr() {
    return window.DemoData.dateStr(0);
  }

  function formatCNDate(dateStr) {
    const [y, m, d] = dateStr.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    const days = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"];
    return `${m}月${d}日 ${days[dt.getDay()]}`;
  }

  function diffDaysFromToday(dateStr) {
    const [ty, tm, td] = todayStr().split("-").map(Number);
    const [y, m, d] = dateStr.split("-").map(Number);
    const t0 = new Date(ty, tm - 1, td).getTime();
    const t1 = new Date(y, m - 1, d).getTime();
    return Math.round((t1 - t0) / 86400000);
  }

  function compressImageFile(file, maxEdge = 720, quality = 0.78) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          let w = img.width;
          let h = img.height;
          if (w > maxEdge || h > maxEdge) {
            if (w >= h) {
              h = Math.round((h * maxEdge) / w);
              w = maxEdge;
            } else {
              w = Math.round((w * maxEdge) / h);
              h = maxEdge;
            }
          }
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  class DailyApp {
    constructor(opts = {}) {
      this.skinId = opts.skinId || document.documentElement.dataset.skin || CFG.defaultSkin;
      this.requirePasscode = opts.requirePasscode !== undefined ? opts.requirePasscode : Boolean(CFG.skins[this.skinId]?.passcode);
      this.state = null;

      // UI state
      this.tab = "today";          // today | ledger | notes | canvas | archive
      this.todaySub = "habits";    // habits | focus | plans | countdown
      this.notesSub = "food";      // food | diary
      this.ledgerChartMode = "category"; // category | nature
      this.countdownFilter = "全部";
      this.diarySearch = "";
      this.diaryUnlockedSession = false;
      this.appUnlockedSession = false;
      this.archiveMonth = todayStr().slice(0, 7);
      this.archiveType = "all";
      this.archiveSearch = "";
      this.guidePlatform = "ios";
      this.showHeatmap = false;

      // Pomodoro runtime
      this.pomo = {
        phase: "focus", // focus | break
        running: false,
        secondsLeft: 25 * 60,
        totalSeconds: 25 * 60,
        label: "深度专注任务",
        timerId: null
      };

      // Journal canvas runtime
      this.activePageId = null;
      this.selectedElId = null;
      this.canvasUndoStack = [];
      this.dragState = null;

      // Modal
      this.modalHtml = null;
    }

    get skin() {
      return CFG.skins[this.skinId] || CFG.skins.apple;
    }

    async init() {
      document.title = `${CFG.name} · ${this.skin.label}`;
      document.documentElement.dataset.skin = this.skinId;
      this.root = document.getElementById("app-root");
      this.state = await window.LocalStore.loadState(this.skinId);

      // Sync pomodoro defaults
      this.pomo.secondsLeft = (this.state.pomodoro.focusMin || 25) * 60;
      this.pomo.totalSeconds = this.pomo.secondsLeft;
      this.activePageId = this.state.journalPages[0]?.id || null;

      // Register SW when over HTTP/HTTPS
      if ("serviceWorker" in navigator && (location.protocol === "http:" || location.protocol === "https:")) {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      }

      // Check passcode gate
      const params = new URLSearchParams(location.search);
      const previewBypass = params.get("preview") === "1";
      this.skinUnlocked = !this.requirePasscode || previewBypass || (await window.LocalStore.checkSkinUnlocked(this.skinId));

      // Check initial URL deep link (for QA or direct tab opening)
      const initTab = params.get("tab");
      const initSub = params.get("sub");
      if (initTab && ["today", "ledger", "notes", "canvas", "archive"].includes(initTab)) {
        this.tab = initTab;
      }
      if (initSub) {
        if (this.tab === "today" && ["habits", "focus", "plans", "countdown"].includes(initSub)) {
          this.todaySub = initSub;
        } else if (this.tab === "notes" && ["food", "diary"].includes(initSub)) {
          this.notesSub = initSub;
        }
      }

      // Check app lock
      this.appUnlockedSession = !this.state.security?.appPin;
      this.diaryUnlockedSession = !this.state.security?.diaryPin;

      this.bindGlobalEvents();
      this.render();
    }

    async persist() {
      await window.LocalStore.saveState(this.state, this.skinId);
    }

    toast(msg) {
      let el = document.getElementById("app-toast");
      if (!el) {
        el = document.createElement("div");
        el.id = "app-toast";
        el.className = "app-toast";
        document.body.appendChild(el);
      }
      el.textContent = msg;
      el.classList.add("is-show");
      clearTimeout(this._toastTimer);
      this._toastTimer = setTimeout(() => el.classList.remove("is-show"), 2400);
    }

    // ==================== RENDER ROOT ====================
    render() {
      if (!this.skinUnlocked) {
        this.root.innerHTML = this.renderPasscodeGate();
        return;
      }
      if (!this.appUnlockedSession && this.state.security?.appPin) {
        this.root.innerHTML = this.renderAppPinGate();
        return;
      }

      let mainHtml = "";
      if (this.tab === "today") mainHtml = this.renderTodayTab();
      else if (this.tab === "ledger") mainHtml = this.renderLedgerTab();
      else if (this.tab === "notes") mainHtml = this.renderNotesTab();
      else if (this.tab === "canvas") mainHtml = this.renderCanvasTab();
      else if (this.tab === "archive") mainHtml = this.renderArchiveTab();

      this.root.innerHTML = `
        <div class="app-shell">
          <main class="app-main" id="app-main">${this.skinId === "retro" ? `<div class="folio" aria-hidden="true"><i>Sweet Journal</i><b></b>NO. 0${["today","ledger","notes","canvas","archive"].indexOf(this.tab)+1}</div>` : ""}${mainHtml}</main>
          ${this.renderBottomNav()}
          ${this.modalHtml ? `<div class="modal-backdrop" data-action="close-modal-backdrop"><div class="modal-sheet" role="dialog" aria-modal="true"><button type="button" class="modal-close-btn" data-action="close-modal" aria-label="关闭弹窗">&times;</button>${this.modalHtml}</div></div>` : ""}
        </div>
      `;
    }

    renderPasscodeGate() {
      const gateArtHtml = this.skinId === "retro"
        ? `<div class="seal-band"><img class="gate-art" src="assets/stickers/retro-ribbon.png" alt="" /></div>`
        : `<img class="gate-art" src="${this.skin.gateImg || this.skin.heroImg}" alt="${esc(this.skin.gateAlt || this.skin.heroAlt)}" />`;
      const gateEyebrow = this.skinId === "bear"
        ? "Rilakkuma · 轻松熊"
        : this.skinId === "crayon"
          ? "Crayon Shin-chan · 蜡笔小新"
          : `${esc(CFG.name)} · ${esc(this.skin.label)}版`;
      const gateTitle = this.skinId === "retro"
        ? "开启我的甜美手账"
        : this.skinId === "bear"
          ? "慢悠悠，记一笔"
          : this.skinId === "crayon"
            ? "春日部，开工啦！"
            : "输入专属口令解锁";
      const gateDesc = this.skinId === "retro"
        ? "首次打开需要口令。打卡和手账保存在这台设备上，换机前请先备份。"
        : (this.skinId === "bear" || this.skinId === "crayon")
          ? "首次打开请输入口令。记录保存在本机，换设备前记得导出备份。"
          : "一次验证后本机永久免输，所有打卡与手账数据均离线保存在你的设备本地。";
      const gatePlaceholder = (this.skinId === "bear" || this.skinId === "crayon")
        ? "请输入专属皮肤口令"
        : "请输入 6 位皮肤口令";
      const gateHint = this.skinId === "retro"
        ? "口令随购买提供，字母不分大小写"
        : (this.skinId === "bear" || this.skinId === "crayon")
          ? "口令随购买提供，字母不分大小写"
          : "提示：输入购买后获取的 6 位口令（不区分大小写）";
      return `
        <div class="gate-screen">
          <div class="gate-card">
            ${gateArtHtml}
            <div class="gate-eyebrow">${gateEyebrow}</div>
            <h1 class="gate-title">${gateTitle}</h1>
            <p class="gate-desc">${gateDesc}</p>
            <form class="gate-form" data-form="unlock-skin">
              <input
                type="text"
                name="code"
                maxlength="12"
                autocomplete="off"
                placeholder="${gatePlaceholder}"
                class="gate-input"
                aria-label="皮肤解锁口令"
                required
              />
              <button type="submit" class="btn-primary btn-block">立即解锁进入</button>
            </form>
            <p class="gate-error" id="gate-error" role="alert"></p>
            <div class="gate-hint">${gateHint}</div>
          </div>
        </div>
      `;
    }

    renderAppPinGate() {
      return `
        <div class="gate-screen">
          <div class="gate-card">
            <div class="gate-lock-icon">${ICONS.lock}</div>
            <div class="gate-eyebrow">${esc(CFG.name)} · 隐私保护</div>
            <h1 class="gate-title">请输入 4 位应用密码</h1>
            <p class="gate-desc">已开启本地总密码锁，验证后查看你的全部记录。</p>
            <form class="gate-form" data-form="unlock-app-pin">
              <input
                type="password"
                inputmode="numeric"
                pattern="[0-9]{4}"
                maxlength="4"
                name="pin"
                placeholder="4 位数字密码"
                class="gate-input"
                required
              />
              <button type="submit" class="btn-primary btn-block">解锁应用</button>
            </form>
            <p class="gate-error" id="pin-error" role="alert"></p>
          </div>
        </div>
      `;
    }

    renderBottomNav() {
      const tabs = [
        { id: "today", label: "今日", icon: ICONS.today },
        { id: "ledger", label: "记账", icon: ICONS.ledger },
        { id: "notes", label: "记录", icon: ICONS.notes },
        { id: "canvas", label: "手账", icon: ICONS.canvas },
        { id: "archive", label: "档案", icon: ICONS.archive }
      ];
      return `
        <nav class="bottom-nav" aria-label="主导航">
          <div class="bottom-nav-inner">
            ${tabs.map((t) => `
              <button
                type="button"
                class="nav-item ${this.tab === t.id ? "is-active" : ""}"
                data-action="switch-tab"
                data-tab="${t.id}"
                aria-current="${this.tab === t.id ? "page" : "false"}"
              >
                <span class="nav-icon">${t.icon}</span>
                <span class="nav-label">${t.label}</span>
              </button>
            `).join("")}
          </div>
        </nav>
      `;
    }

    // ==================== TAB 1: 今日 (打卡 + 番茄钟 + 计划 + 倒数日) ====================
    renderTodayTab() {
      const today = todayStr();
      const doneIds = this.state.habitLogs[today] || [];
      const totalHabits = this.state.habits.length;
      const doneCount = this.state.habits.filter((h) => doneIds.includes(h.id)).length;
      const pct = totalHabits ? Math.round((doneCount / totalHabits) * 100) : 0;
      const focusGoalPct = Math.min(100, Math.round(((this.state.pomodoro.todayMinutes || 0) / 60) * 100));

      // 本月累计打卡天数
      const curMonth = today.slice(0, 7);
      const monthDays = Object.entries(this.state.habitLogs).filter(
        ([d, arr]) => d.startsWith(curMonth) && Array.isArray(arr) && arr.length > 0
      ).length;

      let subContent = "";
      if (this.todaySub === "habits") subContent = this.renderHabitsSection(doneIds, monthDays);
      else if (this.todaySub === "focus") subContent = this.renderPomodoroSection();
      else if (this.todaySub === "plans") subContent = this.renderPlansSection();
      else if (this.todaySub === "countdown") subContent = this.renderCountdownSection();

      const subTabsHtml = `
        <div class="sub-tabs" role="tablist" aria-label="今日工具切换">
          ${[
            { id: "habits", label: "今日打卡" },
            { id: "focus", label: "番茄专注" },
            { id: "plans", label: "计划拆解" },
            { id: "countdown", label: "倒数日" }
          ].map((s) => `
            <button
              type="button"
              role="tab"
              aria-selected="${this.todaySub === s.id}"
              class="sub-tab-btn ${this.todaySub === s.id ? "is-active" : ""}"
              data-action="switch-today-sub"
              data-sub="${s.id}"
            >${s.label}</button>
          `).join("")}
        </div>
      `;

      // 喜茶风 DAYBOOK / 01 轻盈无框棉纸刊头与线性进度条
      if (this.skinId === "heytea") {
        const [y, m, d] = today.split("-").map(Number);
        const wd = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][new Date(y, m - 1, d).getDay()];
        return `
          <header class="heytea-masthead">
            <div class="daybook-brand">
              <span class="daybook-mark" aria-hidden="true">${ICONS.check}</span>
              <span class="daybook-code">DAYBOOK <span class="daybook-slash">/</span> 01</span>
            </div>
            <div class="header-actions">
              <button type="button" class="btn-chip heytea-chip" data-action="open-add-expense">+ 记一笔</button>
              <button type="button" class="btn-icon-solid heytea-plus" data-action="open-add-habit" aria-label="添加新习惯" title="添加习惯">${ICONS.plus}</button>
            </div>
          </header>

          <section class="heytea-hero-stage">
            <div class="heytea-hero-copy">
              <div class="heytea-eyebrow">一件一件来</div>
              <h1 class="heytea-display-title">每日打卡</h1>
            </div>
            <div class="heytea-hero-art">
              <img class="heytea-pencil-img" src="${this.skin.heroImg}" alt="${esc(this.skin.heroAlt)}" />
            </div>
          </section>

          <div class="heytea-dashed-rule"></div>

          <section class="heytea-progress-strip">
            <div class="heytea-date-line">
              <span class="heytea-today-tag">今天</span>
              <span class="heytea-date-main">${m}月${d}日</span>
              <span class="heytea-date-sub">${y} 年 · ${wd}</span>
            </div>
            <div class="heytea-bar-row">
              <span class="heytea-bar-count">${doneCount} / ${totalHabits} 已完成</span>
              <div class="heytea-bar-track">
                <div class="heytea-bar-fill" style="width:${pct}%"></div>
              </div>
              <span class="heytea-bar-meta">专注 ${this.state.pomodoro.todayMinutes}分</span>
            </div>
          </section>

          ${subTabsHtml}
          ${subContent}
        `;
      }

      // 轻松熊 · Rilakkuma 专属暖奶油手账页眉与松饼野餐主卡
      if (this.skinId === "bear") {
        return `
          <header class="compact-header bear-header">
            <div class="bear-brand-wrap">
              <div class="bear-brand-row">
                <h1 class="brand-title">${esc(CFG.name)}</h1>
                <span class="bear-en-tag">轻松熊</span>
              </div>
              <span class="bear-date-sub">${esc(formatCNDate(today))} · 蜂蜜松饼日记</span>
            </div>
            <div class="header-actions">
              <button type="button" class="btn-chip" data-action="open-add-expense">+ 记一笔</button>
              <button type="button" class="btn-icon-solid" data-action="open-add-habit" aria-label="添加新习惯" title="添加习惯">${ICONS.plus}</button>
            </div>
          </header>

          <section class="hero-card bear-hero-card">
            <div class="bear-hero-left">
              <div class="bear-hero-kicker"><span class="bear-hero-dot"></span>慢悠悠打卡</div>
              <div class="bear-hero-metrics">
                <span class="bear-hero-num">${doneCount}</span>
                <span class="bear-hero-slash">/ ${totalHabits} 项 · ${pct}%</span>
              </div>
              <div class="bear-bar-track"><div class="bear-bar-fill" style="width:${pct}%"></div></div>
              <div class="bear-hero-pills">
                <span class="bear-hero-pill">本月 ${monthDays} 天</span>
                <span class="bear-hero-pill">专注 ${this.state.pomodoro.todayMinutes} 分</span>
              </div>
            </div>
            <div class="bear-hero-art">
              <img class="bear-hero-img" src="${this.skin.heroImg}" alt="${esc(this.skin.heroAlt)}" />
            </div>
          </section>

          ${subTabsHtml}
          ${subContent}
        `;
      }

      // 蜡笔小新 · Crayon Shin-chan 专属绘本涂鸦页眉与小新和小白主卡
      if (this.skinId === "crayon") {
        return `
          <header class="compact-header crayon-header">
            <div class="crayon-brand-wrap">
              <div class="crayon-brand-row">
                <h1 class="brand-title">${esc(CFG.name)}</h1>
                <span class="crayon-badge">蜡笔小新</span>
              </div>
              <span class="crayon-date-sub">${esc(formatCNDate(today))} · 春日部手账</span>
            </div>
            <div class="header-actions">
              <button type="button" class="btn-chip" data-action="open-add-expense">+ 记一笔</button>
              <button type="button" class="btn-icon-solid" data-action="open-add-habit" aria-label="添加新习惯" title="添加习惯">${ICONS.plus}</button>
            </div>
          </header>

          <section class="hero-card crayon-hero-card">
            <div class="crayon-hero-left">
              <div class="crayon-hero-kicker">★ 春日部日常</div>
              <div class="crayon-hero-metrics">
                <span class="crayon-hero-num">${doneCount}</span>
                <span class="crayon-hero-slash">/ ${totalHabits} 项 · ${pct}%</span>
              </div>
              <div class="crayon-bar-track"><div class="crayon-bar-fill" style="width:${pct}%"></div></div>
              <div class="crayon-hero-pills">
                <span class="crayon-hero-pill is-blue">本月 ${monthDays} 天</span>
                <span class="crayon-hero-pill is-yellow">专注 ${this.state.pomodoro.todayMinutes} 分</span>
              </div>
            </div>
            <div class="crayon-hero-art">
              <img class="crayon-hero-img" src="${this.skin.heroImg}" alt="${esc(this.skin.heroAlt)}" />
            </div>
          </section>

          ${subTabsHtml}
          ${subContent}
        `;
      }

      // 苹果极简（Apple Watch 式精密双环，无动物吉祥物）& 复古甜美（焦糖布丁实图）
      let heroVisualHtml = "";
      if (this.skinId === "apple") {
        const rOuter = 42;
        const cOuter = 2 * Math.PI * rOuter;
        const oOuter = cOuter * (1 - pct / 100);
        const rInner = 30;
        const cInner = 2 * Math.PI * rInner;
        const oInner = cInner * (1 - focusGoalPct / 100);
        heroVisualHtml = `
          <div class="apple-rings-box" title="打卡 ${pct}% · 专注目标 ${focusGoalPct}%">
            <svg viewBox="0 0 104 104" width="102" height="102" aria-label="今日完成与专注双环">
              <circle cx="52" cy="52" r="${rOuter}" fill="none" stroke="rgba(255,255,255,0.13)" stroke-width="7.5"/>
              <circle cx="52" cy="52" r="${rOuter}" fill="none" stroke="#F5F6F8" stroke-width="7.5" stroke-linecap="round" stroke-dasharray="${cOuter.toFixed(1)}" stroke-dashoffset="${oOuter.toFixed(1)}" transform="rotate(-90 52 52)"/>
              <circle cx="52" cy="52" r="${rInner}" fill="none" stroke="rgba(255,255,255,0.10)" stroke-width="6.5"/>
              <circle cx="52" cy="52" r="${rInner}" fill="none" stroke="#9EA7B8" stroke-width="6.5" stroke-linecap="round" stroke-dasharray="${cInner.toFixed(1)}" stroke-dashoffset="${oInner.toFixed(1)}" transform="rotate(-90 52 52)"/>
            </svg>
            <div class="apple-rings-center">
              <span class="apple-rings-pct">${pct}%</span>
              <span class="apple-rings-lbl">今日</span>
            </div>
          </div>
        `;
      } else if (this.skinId === "retro") {
        heroVisualHtml = `
          <section class="hero-card sweet-progress">
            <div class="sweet-stats">
              <div class="sweet-kicker">今日打卡 <span>${doneCount} / ${totalHabits} 项</span></div>
              <div class="sweet-rate">${pct}<small>%</small></div>
              <div class="hero-progress-track"><div class="hero-progress-fill" style="width:${pct}%"></div></div>
              <div class="sweet-meta"><span>本月 ${monthDays} 天</span><span>专注 ${this.state.pomodoro.todayMinutes} 分</span></div>
            </div>
            <img class="dessert" src="${this.skin.heroImg}" alt="${esc(this.skin.heroAlt)}" />
          </section>`;
      } else {
        const r = 22;
        const circ = 2 * Math.PI * r;
        const offset = circ * (1 - pct / 100);
        heroVisualHtml = `
          <div class="hero-visual">
            <div class="hero-ring-wrap" title="完成率 ${pct}%">
              <svg viewBox="0 0 56 56" width="52" height="52">
                <circle class="ring-bg" cx="28" cy="28" r="${r}" fill="none" stroke-width="5"/>
                <circle class="ring-fg" cx="28" cy="28" r="${r}" fill="none" stroke-width="5" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}" stroke-linecap="round" transform="rotate(-90 28 28)"/>
              </svg>
              <span class="hero-ring-text">${pct}%</span>
            </div>
            <img class="hero-sticker" src="${this.skin.heroImg}" alt="${esc(this.skin.heroAlt)}" />
          </div>
        `;
      }

      return `
        <header class="compact-header">
          <div class="header-left">
            <h1 class="brand-title">${esc(CFG.name)}</h1>
            <span class="date-pill">${esc(formatCNDate(today))}</span>
          </div>
          <div class="header-actions">
            <button type="button" class="btn-chip" data-action="open-add-expense">+ 记一笔</button>
            <button type="button" class="btn-icon-solid" data-action="open-add-habit" aria-label="添加新习惯" title="添加习惯">${ICONS.plus}</button>
          </div>
        </header>

        ${this.skinId === "retro" ? heroVisualHtml : `<section class="hero-card ${this.skinId === "apple" ? "apple-hero-card" : ""}">
          <div class="hero-info">
            <div class="hero-kicker">${this.skinId === "apple" ? "TODAY · 今日完成" : "今日打卡进度"}</div>
            <div class="hero-metrics">
              <span class="hero-big-num">${doneCount}</span>
              <span class="hero-slash">/ ${totalHabits} 项</span>
            </div>
            <div class="hero-subrow">
              <span class="hero-stat-pill">本月已打卡 ${monthDays} 天</span>
              <span class="hero-stat-pill">专注 ${this.state.pomodoro.todayMinutes} 分</span>
            </div>
          </div>
          ${heroVisualHtml}
        </section>`}

        ${subTabsHtml}
        ${subContent}
      `;
    }

    renderHabitsSection(doneIds, monthDays) {
      const emptyHtml = this.state.habits.length === 0 ? `
        <div class="card empty-card">
          <p class="empty-text">还没有习惯条目，点下方按钮添加你的第一条日常打卡吧。</p>
          <button type="button" class="btn-primary" data-action="open-add-habit">+ 添加习惯</button>
        </div>
      ` : "";

      // 喜茶风 DAYBOOK 统一洁净圆角白卡 + 方框勾选 + 右侧轻灰时间
      if (this.skinId === "heytea" && this.state.habits.length > 0) {
        return `
          <div class="section-block">
            <div class="section-head">
              <div class="daybook-sec-head">
                <h2 class="section-title">当天要做</h2>
                <span class="daybook-sec-en">CHECKLIST</span>
              </div>
              <span class="section-meta">本月 ${monthDays} 天</span>
            </div>
            <div class="card list-card daybook-checklist">
              ${this.state.habits.map((h) => {
                const checked = doneIds.includes(h.id);
                return `
                  <div class="habit-row daybook-row ${checked ? "is-done" : ""}">
                    <button
                      type="button"
                      class="habit-check-btn"
                      data-action="toggle-habit"
                      data-id="${esc(h.id)}"
                      aria-label="${checked ? "取消勾选" : "勾选"} ${esc(h.title)}"
                    >
                      <span class="check-circle is-square">${checked ? ICONS.check : ""}</span>
                      <span class="habit-body">
                        <span class="habit-title">${esc(h.title)}</span>
                        ${h.note ? `<span class="habit-note">${esc(h.note)}</span>` : ""}
                      </span>
                    </button>
                    <button type="button" class="habit-time-edit" data-action="open-edit-habit" data-id="${esc(h.id)}" aria-label="编辑 ${esc(h.title)}">
                      <span>${esc(h.time || h.period)}</span>
                    </button>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
          <div class="section-block">
            <div class="section-head">
              <h2 class="section-title">本月打卡热力</h2>
              <button type="button" class="text-link-btn" data-action="toggle-heatmap">${this.showHeatmap ? "收起格子" : `累计 ${monthDays} 天 · 展开`}</button>
            </div>
            ${this.renderMonthlyHeatmap()}
          </div>
        `;
      }

      const periods = ["上午", "下午", "晚上"];
      const groupsHtml = periods.map((period) => {
        const list = this.state.habits.filter((h) => h.period === period);
        if (!list.length) return "";
        const doneInGroup = list.filter((h) => doneIds.includes(h.id)).length;
        return `
          <div class="section-block">
            <div class="section-head">
              <h2 class="section-title">${period}</h2>
              <span class="section-meta">${doneInGroup} / ${list.length}</span>
            </div>
            <div class="card list-card">
              ${list.map((h) => {
                const checked = doneIds.includes(h.id);
                return `
                  <div class="habit-row ${checked ? "is-done" : ""}">
                    <button
                      type="button"
                      class="habit-check-btn"
                      data-action="toggle-habit"
                      data-id="${esc(h.id)}"
                      aria-label="${checked ? "取消勾选" : "勾选"} ${esc(h.title)}"
                    >
                      <span class="check-circle">${checked ? ICONS.check : ""}</span>
                      <span class="habit-body">
                        <span class="habit-title">${esc(h.title)}</span>
                        ${h.note ? `<span class="habit-note">${esc(h.note)}</span>` : ""}
                      </span>
                    </button>
                    <div class="habit-ops">
                      ${h.time ? `<span class="habit-time-muted">${esc(h.time)}</span>` : ""}
                      <button type="button" class="icon-btn-sm" data-action="open-edit-habit" data-id="${esc(h.id)}" aria-label="编辑">${ICONS.edit}</button>
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>
        `;
      }).join("");

      return `
        ${emptyHtml}
        ${groupsHtml}
        <div class="section-block">
          <div class="section-head">
            <h2 class="section-title">本月打卡热力</h2>
            <button type="button" class="text-link-btn" data-action="toggle-heatmap">${this.showHeatmap ? "收起格子" : `累计 ${monthDays} 天 · 展开`}</button>
          </div>
          ${this.renderMonthlyHeatmap()}
        </div>
      `;
    }

    renderMonthlyHeatmap() {
      const today = todayStr();
      const [y, m] = today.split("-").map(Number);
      const daysInMonth = new Date(y, m, 0).getDate();
      const totalHabits = Math.max(1, this.state.habits.length);
      const cells = [];
      for (let d = 1; d <= daysInMonth; d++) {
        const ds = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
        const count = (this.state.habitLogs[ds] || []).length;
        const ratio = count / totalHabits;
        let lvl = 0;
        if (count > 0) lvl = ratio >= 0.85 ? 3 : ratio >= 0.45 ? 2 : 1;
        cells.push(`<div class="heat-cell lvl-${lvl} ${ds === today ? "is-today" : ""}" title="${ds} 完成 ${count} 项">${d}</div>`);
      }
      return `
        <div class="card heatmap-card ${this.showHeatmap ? "is-open" : ""}">
          <div class="heatmap-grid">${cells.join("")}</div>
          <div class="heatmap-legend">
            <span>少</span>
            <span class="heat-dot lvl-0"></span>
            <span class="heat-dot lvl-1"></span>
            <span class="heat-dot lvl-2"></span>
            <span class="heat-dot lvl-3"></span>
            <span>满卡</span>
          </div>
        </div>
      `;
    }

    // ---- 模块 2：专注番茄钟 ----
    renderPomodoroSection() {
      const mm = String(Math.floor(this.pomo.secondsLeft / 60)).padStart(2, "0");
      const ss = String(this.pomo.secondsLeft % 60).padStart(2, "0");
      const progress = this.pomo.totalSeconds > 0 ? 1 - this.pomo.secondsLeft / this.pomo.totalSeconds : 0;
      const r = 82;
      const circ = 2 * Math.PI * r;
      const dashOffset = circ * (1 - progress);
      const p = this.state.pomodoro;

      return `
        <div class="card pomo-card">
          <div class="pomo-phase-row">
            <span class="pill-tag">${this.pomo.phase === "focus" ? "深度专注" : "休息放松"}</span>
            <span class="muted-text">今日 ${p.todayCount} 番茄 · ${p.todayMinutes} 分钟</span>
          </div>

          <div class="pomo-dial">
            <svg viewBox="0 0 200 200" width="196" height="196">
              <circle class="pomo-track" cx="100" cy="100" r="${r}" fill="none" stroke-width="10"/>
              <circle class="pomo-arc" cx="100" cy="100" r="${r}" fill="none" stroke-width="10" stroke-linecap="round" stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${dashOffset.toFixed(1)}" transform="rotate(-90 100 100)"/>
            </svg>
            <div class="pomo-time-box">
              <div class="pomo-time" id="pomo-clock">${mm}:${ss}</div>
              <input type="text" class="pomo-label-input" value="${esc(this.pomo.label)}" data-input="pomo-label" aria-label="本次专注事项" placeholder="写下正在专注的事" />
            </div>
          </div>

          <div class="pomo-controls">
            <button type="button" class="btn-primary pomo-main-btn" data-action="pomo-toggle">
              ${this.pomo.running ? "暂停计时" : "开始专注"}
            </button>
            <button type="button" class="btn-secondary" data-action="pomo-reset">重置</button>
            <button type="button" class="btn-ghost" data-action="pomo-complete-now">提前记完成</button>
          </div>

          <div class="pomo-presets-group">
            <div class="preset-label">专注时长（分钟）</div>
            <div class="chip-row">
              ${[25, 45, 60].map((m) => `
                <button type="button" class="chip-btn ${p.focusMin === m ? "is-active" : ""}" data-action="pomo-set-focus" data-min="${m}">${m} 分</button>
              `).join("")}
              <button type="button" class="chip-btn ${![25, 45, 60].includes(p.focusMin) ? "is-active" : ""}" data-action="pomo-custom-focus">自定义(${p.focusMin}分)</button>
            </div>
          </div>

          <div class="pomo-presets-group">
            <div class="preset-label">休息间隔</div>
            <div class="chip-row">
              ${[0, 5, 10, 15].map((m) => `
                <button type="button" class="chip-btn ${p.breakMin === m ? "is-active" : ""}" data-action="pomo-set-break" data-min="${m}">${m === 0 ? "关闭" : `${m} 分`}</button>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="section-block">
          <div class="section-head">
            <h2 class="section-title">最近专注记录</h2>
            <span class="section-meta">累计 ${p.totalCount} 次 · ${p.totalMinutes} 分</span>
          </div>
          <div class="card list-card">
            ${p.history.length ? p.history.slice(0, 6).map((item) => `
              <div class="simple-row">
                <div>
                  <div class="row-title">${esc(item.label || "专注计时")}</div>
                  <div class="row-sub">${esc(item.date)} ${esc(item.time || "")}</div>
                </div>
                <span class="amount-tag">+${item.minutes} 分</span>
              </div>
            `).join("") : `<div class="empty-inline">完成一次番茄钟后自动记入这里</div>`}
          </div>
        </div>
      `;
    }

    // ---- 模块 7：计划拆解 ----
    renderPlansSection() {
      return `
        <div class="section-head" style="margin-top:4px;">
          <h2 class="section-title">目标拆解进度</h2>
          <button type="button" class="btn-chip" data-action="open-add-plan">+ 新建计划</button>
        </div>

        ${this.state.plans.length === 0 ? `
          <div class="card empty-card">
            <p class="empty-text">把大目标拆成 3–5 个可执行小步骤，每勾选一步自动推进进度。</p>
            <button type="button" class="btn-primary" data-action="open-add-plan">+ 新建第一个计划</button>
          </div>
        ` : this.state.plans.map((pl) => {
          const total = pl.steps.length;
          const done = pl.steps.filter((s) => s.done).length;
          const pct = total ? Math.round((done / total) * 100) : 0;
          const leftDays = pl.deadline ? diffDaysFromToday(pl.deadline) : null;
          const dlText = leftDays === null ? "" : (leftDays >= 0 ? `距截止还有 ${leftDays} 天` : `已超过截止 ${Math.abs(leftDays)} 天`);
          return `
            <div class="card plan-card">
              <div class="plan-top">
                <div>
                  <h3 class="plan-title">${esc(pl.title)}</h3>
                  <div class="row-sub">${pl.deadline ? `${esc(pl.deadline)} · ${dlText}` : "未设截止日"}</div>
                </div>
                <button type="button" class="icon-btn-sm" data-action="delete-plan" data-id="${esc(pl.id)}" aria-label="删除计划">${ICONS.trash}</button>
              </div>
              <div class="progress-bar-wrap">
                <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                <span class="progress-pct">${done}/${total} (${pct}%)</span>
              </div>
              <div class="plan-steps">
                ${pl.steps.map((st, idx) => `
                  <div class="plan-step-row ${st.done ? "is-done" : ""}">
                    <button type="button" class="step-toggle-btn" data-action="toggle-step" data-plan="${esc(pl.id)}" data-step="${esc(st.id)}">
                      <span class="check-circle sm">${st.done ? ICONS.check : ""}</span>
                      <span class="step-text">${esc(st.text)}</span>
                    </button>
                    <div class="step-ops">
                      <button type="button" class="mini-op-btn" data-action="move-step" data-plan="${esc(pl.id)}" data-step="${esc(st.id)}" data-dir="-1" ${idx === 0 ? "disabled" : ""} aria-label="上移">↑</button>
                      <button type="button" class="mini-op-btn" data-action="move-step" data-plan="${esc(pl.id)}" data-step="${esc(st.id)}" data-dir="1" ${idx === total - 1 ? "disabled" : ""} aria-label="下移">↓</button>
                      <button type="button" class="mini-op-btn" data-action="delete-step" data-plan="${esc(pl.id)}" data-step="${esc(st.id)}" aria-label="删除步骤">×</button>
                    </div>
                  </div>
                `).join("")}
              </div>
              <form class="inline-add-form" data-form="add-step" data-plan="${esc(pl.id)}">
                <input type="text" name="text" placeholder="新增一个子步骤..." required />
                <button type="submit" class="btn-secondary sm">添加</button>
              </form>
            </div>
          `;
        }).join("")}
      `;
    }

    // ---- 模块 8：倒数日 + 系统日历 .ics 导出 ----
    renderCountdownSection() {
      const types = ["全部", ...CFG.countdownTypes];
      const filtered = this.state.countdowns.filter((c) => this.countdownFilter === "全部" || c.type === this.countdownFilter);

      const groups = {
        week: { title: "本周即将到来", items: [] },
        month: { title: "本月日程", items: [] },
        far: { title: "更远期待", items: [] },
        past: { title: "已过日期 · 正数纪念日", items: [] }
      };

      filtered.forEach((c) => {
        const diff = diffDaysFromToday(c.date);
        const entry = { ...c, diff };
        if (diff < 0) groups.past.items.push(entry);
        else if (diff <= 7) groups.week.items.push(entry);
        else if (diff <= 30) groups.month.items.push(entry);
        else groups.far.items.push(entry);
      });

      Object.values(groups).forEach((g) => g.items.sort((a, b) => Math.abs(a.diff) - Math.abs(b.diff)));

      return `
        <div class="section-head" style="margin-top:4px;">
          <h2 class="section-title">倒数日与日历提醒</h2>
          <button type="button" class="btn-chip" data-action="open-add-countdown">+ 新增倒数日</button>
        </div>

        <div class="chip-row scroll-x" style="margin-bottom:12px;">
          ${types.map((t) => `
            <button type="button" class="chip-btn ${this.countdownFilter === t ? "is-active" : ""}" data-action="filter-countdown" data-type="${t}">${t}</button>
          `).join("")}
        </div>

        ${Object.values(groups).map((g) => {
          if (!g.items.length) return "";
          return `
            <div class="section-block">
              <div class="section-head">
                <h3 class="section-title sm">${g.title}</h3>
                <span class="section-meta">${g.items.length} 项</span>
              </div>
              <div class="countdown-list">
                ${g.items.map((item) => {
                  const isPast = item.diff < 0;
                  const isToday = item.diff === 0;
                  const badgeText = isToday ? "就是今天" : (isPast ? `已过去 ${Math.abs(item.diff)} 天` : `还有 ${item.diff} 天`);
                  return `
                    <div class="card countdown-card ${isPast ? "is-past" : ""}">
                      <div class="cd-main">
                        <div class="cd-info">
                          <div class="cd-top-tags">
                            <span class="pill-tag sm">${esc(item.type)}</span>
                            <span class="row-sub">${esc(item.date)}</span>
                          </div>
                          <div class="cd-title">${esc(item.title)}</div>
                          ${item.note ? `<div class="row-sub">${esc(item.note)}</div>` : ""}
                        </div>
                        <div class="cd-days-box">
                          <div class="cd-days-num">${isToday ? "0" : Math.abs(item.diff)}</div>
                          <div class="cd-days-label">${isToday ? "今天" : (isPast ? "天前" : "天后")}</div>
                        </div>
                      </div>
                      <div class="cd-actions">
                        <button type="button" class="btn-ics" data-action="export-ics" data-id="${esc(item.id)}">
                          ${ICONS.calendar}
                          <span>导出日历提醒（.ics）</span>
                        </button>
                        <button type="button" class="icon-btn-sm" data-action="delete-countdown" data-id="${esc(item.id)}" aria-label="删除倒数日">${ICONS.trash}</button>
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>
            </div>
          `;
        }).join("")}

        ${filtered.length === 0 ? `<div class="card empty-card"><p class="empty-text">该分类下暂无倒数日。</p></div>` : ""}
      `;
    }

    // ==================== TAB 2: 记账与统计 ====================
    renderLedgerTab() {
      const curMonth = todayStr().slice(0, 7);
      const monthExps = this.state.expenses.filter((e) => e.date.startsWith(curMonth));
      const monthTotal = monthExps.reduce((s, e) => s + Number(e.amount || 0), 0);
      const budget = Number(this.state.expenseBudget || 3000);
      const remain = budget - monthTotal;
      const pct = Math.min(100, Math.round((monthTotal / Math.max(1, budget)) * 100));

      // Donut aggregation
      const map = new Map();
      monthExps.forEach((e) => {
        const key = this.ledgerChartMode === "category" ? (e.category || "其他") : (e.nature || "必需");
        map.set(key, (map.get(key) || 0) + Number(e.amount || 0));
      });
      const donutItems = Array.from(map.entries())
        .map(([label, value]) => ({ label, value }))
        .sort((a, b) => b.value - a.value);

      // 12 months bar chart
      const bars = [];
      for (let i = 11; i >= 0; i--) {
        const ym = window.DemoData.monthStr(-i);
        const total = this.state.expenses
          .filter((e) => e.date.startsWith(ym))
          .reduce((s, e) => s + Number(e.amount || 0), 0);
        bars.push({
          label: `${Number(ym.slice(5))}月`,
          value: total,
          active: ym === curMonth
        });
      }

      return `
        <header class="compact-header">
          <div class="header-left">
            <h1 class="brand-title">记账本</h1>
            <span class="date-pill">${curMonth.replace("-", "年")}月</span>
          </div>
          <div class="header-actions">
            <button type="button" class="btn-chip" data-action="export-csv">导出 CSV</button>
            <button type="button" class="btn-primary sm" data-action="open-add-expense">+ 记一笔</button>
          </div>
        </header>

        <section class="hero-card ledger-hero">
          <div class="ledger-hero-top">
            <div>
              <div class="hero-kicker">本月累计支出</div>
              <div class="hero-big-num">¥${monthTotal.toFixed(2)}</div>
            </div>
            <button type="button" class="hero-action-btn" data-action="open-budget-modal">设预算</button>
          </div>
          <div class="budget-bar-wrap">
            <div class="budget-meta">
              <span>月预算 ¥${budget.toFixed(0)}</span>
              <span>${remain >= 0 ? `剩余 ¥${remain.toFixed(0)}` : `超支 ¥${Math.abs(remain).toFixed(0)}`}</span>
            </div>
            <div class="hero-progress-track">
              <div class="hero-progress-fill ${remain < 0 ? "is-over" : ""}" style="width:${pct}%"></div>
            </div>
          </div>
        </section>

        <div class="card chart-card">
          <div class="card-head-row">
            <h2 class="section-title sm">本月支出结构</h2>
            <div class="seg-mini">
              <button type="button" class="seg-mini-btn ${this.ledgerChartMode === "category" ? "is-active" : ""}" data-action="set-ledger-mode" data-mode="category">按分类</button>
              <button type="button" class="seg-mini-btn ${this.ledgerChartMode === "nature" ? "is-active" : ""}" data-action="set-ledger-mode" data-mode="nature">按性质</button>
            </div>
          </div>
          ${window.ChartKit.renderDonut(donutItems, monthTotal, this.skinId)}
        </div>

        <div class="card chart-card">
          <div class="card-head-row">
            <h2 class="section-title sm">近 12 个月年度趋势</h2>
            <button type="button" class="text-link-btn" data-action="open-categories-modal">管理 12 分类</button>
          </div>
          ${window.ChartKit.renderBarChart(bars, "¥", this.skinId)}
        </div>

        <div class="section-block">
          <div class="section-head">
            <h2 class="section-title">本月明细</h2>
            <span class="section-meta">${monthExps.length} 笔</span>
          </div>
          <div class="card list-card">
            ${monthExps.length ? monthExps.slice().sort((a, b) => b.date.localeCompare(a.date)).map((e) => `
              <div class="expense-row">
                <div class="expense-info">
                  <div class="expense-top">
                    <span class="row-title">${esc(e.category)}</span>
                    <span class="pill-tag sm ${e.nature === "冲动消费" ? "is-warn" : ""}">${esc(e.nature || "必需")}</span>
                  </div>
                  <div class="row-sub">${esc(e.date)}${e.note ? ` · ${esc(e.note)}` : ""}</div>
                </div>
                <div class="expense-right">
                  <span class="expense-amt">-¥${Number(e.amount).toFixed(2)}</span>
                  <button type="button" class="icon-btn-sm" data-action="delete-expense" data-id="${esc(e.id)}" aria-label="删除明细">${ICONS.trash}</button>
                </div>
              </div>
            `).join("") : `<div class="empty-inline">本月还没有记账，点右上角「+ 记一笔」开始记录</div>`}
          </div>
        </div>
      `;
    }

    // ==================== TAB 3: 记录 (美食日记 + 日记) ====================
    renderNotesTab() {
      return `
        <header class="compact-header">
          <div class="header-left">
            <h1 class="brand-title">${this.notesSub === "food" ? "美食日记" : "每日日记"}</h1>
          </div>
          <div class="header-actions">
            ${this.notesSub === "food"
              ? `<button type="button" class="btn-primary sm" data-action="open-add-food">+ 记一餐</button>`
              : `<button type="button" class="btn-chip" data-action="open-diary-lock-modal">${ICONS.lock} 隐私锁</button>
                 <button type="button" class="btn-primary sm" data-action="open-add-diary">+ 写日记</button>`
            }
          </div>
        </header>

        <div class="sub-tabs two-col">
          <button type="button" class="sub-tab-btn ${this.notesSub === "food" ? "is-active" : ""}" data-action="switch-notes-sub" data-sub="food">美食日记</button>
          <button type="button" class="sub-tab-btn ${this.notesSub === "diary" ? "is-active" : ""}" data-action="switch-notes-sub" data-sub="diary">私密日记</button>
        </div>

        ${this.notesSub === "food" ? this.renderFoodSection() : this.renderDiarySection()}
      `;
    }

    renderFoodSection() {
      const today = todayStr();
      const bars = [];
      let total7 = 0;
      let activeDays = 0;
      for (let i = 6; i >= 0; i--) {
        const ds = window.DemoData.dateStr(-i);
        const dayCal = this.state.foods
          .filter((f) => f.date === ds)
          .reduce((s, f) => s + Number(f.calories || 0), 0);
        if (dayCal > 0) {
          total7 += dayCal;
          activeDays++;
        }
        bars.push({
          label: i === 0 ? "今天" : `${Number(ds.slice(8))}日`,
          value: dayCal,
          active: i === 0
        });
      }
      const avgCal = activeDays ? Math.round(total7 / activeDays) : 0;
      const todayCal = this.state.foods.filter((f) => f.date === today).reduce((s, f) => s + Number(f.calories || 0), 0);

      return `
        <div class="card chart-card">
          <div class="card-head-row">
            <div>
              <h2 class="section-title sm">近 7 天热量记录</h2>
              <div class="row-sub">今日 ${todayCal} kcal · 日均 ${avgCal} kcal</div>
            </div>
            <span class="pill-tag">共 ${this.state.foods.length} 餐</span>
          </div>
          ${window.ChartKit.renderBarChart(bars, "kcal", this.skinId)}
        </div>

        <div class="food-feed">
          ${this.state.foods.length ? this.state.foods.slice().sort((a, b) => b.date.localeCompare(a.date)).map((f) => `
            <article class="card food-card">
              ${f.photo ? `<img class="food-photo" src="${f.photo}" alt="${esc(f.name)}" loading="lazy" />` : ""}
              <div class="food-body">
                <div class="food-meta-row">
                  <span class="pill-tag sm">${esc(f.meal)}</span>
                  <span class="row-sub">${esc(f.date)}</span>
                  ${f.calories ? `<span class="cal-badge">${f.calories} kcal</span>` : ""}
                  <button type="button" class="icon-btn-sm ml-auto" data-action="delete-food" data-id="${esc(f.id)}" aria-label="删除美食记录">${ICONS.trash}</button>
                </div>
                <h3 class="food-title">${esc(f.name)}</h3>
                ${f.note ? `<p class="food-note">${esc(f.note)}</p>` : ""}
              </div>
            </article>
          `).join("") : `<div class="card empty-card"><p class="empty-text">拍下今天吃得开心的一餐吧。</p></div>`}
        </div>
      `;
    }

    renderDiarySection() {
      if (this.state.security?.diaryPin && !this.diaryUnlockedSession) {
        return `
          <div class="card lock-inline-card">
            <div class="gate-lock-icon">${ICONS.lock}</div>
            <h2 class="section-title">日记隐私锁已开启</h2>
            <p class="row-sub" style="margin:6px 0 14px;">请输入 4 位独立日记密码解锁阅读与撰写</p>
            <form class="gate-form" data-form="unlock-diary-pin">
              <input type="password" inputmode="numeric" maxlength="4" name="pin" class="gate-input" placeholder="输入 4 位数字密码" required />
              <button type="submit" class="btn-primary btn-block">解锁日记</button>
            </form>
            <p class="gate-error" id="diary-pin-error"></p>
          </div>
        `;
      }

      const q = this.diarySearch.trim().toLowerCase();
      const list = this.state.diaries.filter((d) => {
        if (!q) return true;
        return (
          (d.title || "").toLowerCase().includes(q) ||
          (d.content || "").toLowerCase().includes(q) ||
          (d.mood || "").toLowerCase().includes(q) ||
          (d.date || "").includes(q)
        );
      }).sort((a, b) => b.date.localeCompare(a.date));

      return `
        <div class="search-bar-row">
          <input
            type="search"
            class="search-input"
            placeholder="搜索标题、正文或心情..."
            value="${esc(this.diarySearch)}"
            data-input="diary-search"
            aria-label="搜索日记"
          />
          ${this.state.security?.diaryPin ? `<button type="button" class="btn-secondary sm" data-action="lock-diary-now">立即上锁</button>` : ""}
        </div>

        <div class="diary-feed">
          ${list.length ? list.map((d) => `
            <article class="card diary-card">
              <div class="diary-head">
                <div>
                  <div class="row-sub">${esc(d.date)} · <span class="mood-inline">${esc(d.mood || "平静")}</span></div>
                  <h3 class="diary-title">${esc(d.title)}</h3>
                </div>
                <button type="button" class="icon-btn-sm" data-action="delete-diary" data-id="${esc(d.id)}" aria-label="删除日记">${ICONS.trash}</button>
              </div>
              <p class="diary-content">${esc(d.content)}</p>
              ${d.photo ? `<img class="diary-photo" src="${d.photo}" alt="日记配图" loading="lazy" />` : ""}
            </article>
          `).join("") : `<div class="card empty-card"><p class="empty-text">${q ? "没有找到匹配的日记。" : "写下今天的心情与小事吧。"}</p></div>`}
        </div>
      `;
    }

    // ==================== TAB 4: 自由手账画布 ====================
    getActivePage() {
      let p = this.state.journalPages.find((pg) => pg.id === this.activePageId);
      if (!p) {
        p = this.state.journalPages[0];
        this.activePageId = p?.id || null;
      }
      return p;
    }

    pushCanvasUndo() {
      const page = this.getActivePage();
      if (!page) return;
      this.canvasUndoStack.push(JSON.stringify(page.elements));
      if (this.canvasUndoStack.length > 20) this.canvasUndoStack.shift();
    }

    renderCanvasTab() {
      const page = this.getActivePage();
      const paperDef = this.skin.papers.find((pp) => pp.id === page.paper) || this.skin.papers[0];
      const selectedEl = page.elements.find((e) => e.id === this.selectedElId);

      return `
        <header class="compact-header">
          <div class="header-left">
            <h1 class="brand-title">自由手账</h1>
          </div>
          <div class="header-actions">
            <button type="button" class="btn-chip" data-action="canvas-undo" ${this.canvasUndoStack.length === 0 ? "disabled" : ""}>${ICONS.undo} 撤销</button>
            <button type="button" class="btn-primary sm" data-action="canvas-new-page">+ 新页</button>
          </div>
        </header>

        <div class="page-tabs-row scroll-x">
          ${this.state.journalPages.map((pg) => `
            <button type="button" class="chip-btn ${pg.id === page.id ? "is-active" : ""}" data-action="canvas-select-page" data-id="${esc(pg.id)}">${esc(pg.title)}</button>
          `).join("")}
        </div>

        <div class="canvas-stage-wrap">
          <div
            class="journal-canvas pattern-${paperDef.pattern}"
            id="journal-canvas"
            style="background-color:${paperDef.bg};"
            data-action="canvas-deselect"
          >
            <div class="canvas-date-stamp">${esc(page.date)} · ${esc(page.title)}</div>
            ${page.elements.map((el) => this.renderCanvasElement(el, el.id === this.selectedElId)).join("")}
          </div>
        </div>

        ${selectedEl ? `
          <div class="card transform-bar">
            <div class="transform-row">
              <label class="slider-item">
                <span>缩放</span>
                <input type="range" min="0.55" max="1.65" step="0.05" value="${selectedEl.scale || 1}" data-range="el-scale" />
              </label>
              <label class="slider-item">
                <span>旋转</span>
                <input type="range" min="-45" max="45" step="1" value="${selectedEl.rotate || 0}" data-range="el-rotate" />
              </label>
            </div>
            <div class="transform-actions">
              <button type="button" class="btn-secondary sm" data-action="canvas-bring-front">置顶图层</button>
              <button type="button" class="btn-danger sm" data-action="canvas-delete-el">删除选中</button>
            </div>
          </div>
        ` : `<div class="canvas-tip">点击画布上任意贴纸、文字或小票可拖动、缩放与旋转</div>`}

        <div class="canvas-toolbar">
          <button type="button" class="tool-pill" data-action="open-sticker-drawer">插画贴纸</button>
          <button type="button" class="tool-pill" data-action="open-canvas-text">写一句话</button>
          <button type="button" class="tool-pill" data-action="open-canvas-receipt">生成小票</button>
          <label class="tool-pill photo-pick-label">
            贴照片
            <input type="file" accept="image/*" data-file="canvas-photo" hidden />
          </label>
          <button type="button" class="tool-pill" data-action="open-paper-drawer">换纸底</button>
        </div>
      `;
    }

    renderCanvasElement(el, isSelected) {
      const style = `left:${el.x}px;top:${el.y}px;width:${el.w || 130}px;transform:rotate(${el.rotate || 0}deg) scale(${el.scale || 1});`;
      let inner = "";
      if (el.type === "sticker") {
        inner = `<img src="${el.src}" alt="${esc(el.label || "贴纸")}" draggable="false" class="canvas-sticker-img" />`;
      } else if (el.type === "photo") {
        inner = `
          <div class="canvas-polaroid">
            <img src="${el.src}" alt="手账照片" draggable="false" />
            <div class="polaroid-cap">${esc(el.caption || todayStr())}</div>
          </div>
        `;
      } else if (el.type === "text") {
        inner = `<div class="canvas-note-card">${esc(el.text)}</div>`;
      } else if (el.type === "receipt") {
        inner = `
          <div class="canvas-receipt">
            <div class="rcp-head">${esc(el.shop)}</div>
            <div class="rcp-date">${esc(el.date)}</div>
            <div class="rcp-dash"></div>
            ${(el.items || []).map((it) => `
              <div class="rcp-row"><span>${esc(it.name)}</span><span>¥${esc(it.price)}</span></div>
            `).join("")}
            <div class="rcp-dash"></div>
            <div class="rcp-row rcp-total"><span>TOTAL</span><span>¥${esc(el.total)}</span></div>
            <div class="rcp-foot">${esc(el.note || "HAVE A NICE DAY")}</div>
          </div>
        `;
      }
      return `
        <div
          class="canvas-el ${isSelected ? "is-selected" : ""}"
          data-el-id="${esc(el.id)}"
          style="${style}"
        >${inner}</div>
      `;
    }

    // ==================== TAB 5: 档案与安全中心 ====================
    renderArchiveTab() {
      const monthsSet = new Set([todayStr().slice(0, 7)]);
      this.state.diaries.forEach((d) => d.date && monthsSet.add(d.date.slice(0, 7)));
      this.state.foods.forEach((f) => f.date && monthsSet.add(f.date.slice(0, 7)));
      this.state.plans.forEach((p) => p.deadline && monthsSet.add(p.deadline.slice(0, 7)));
      const months = Array.from(monthsSet).sort((a, b) => b.localeCompare(a));

      // Combine archive items
      const q = this.archiveSearch.trim().toLowerCase();
      const items = [];
      if (this.archiveType === "all" || this.archiveType === "diary") {
        this.state.diaries.forEach((d) => {
          if (d.date.startsWith(this.archiveMonth)) {
            items.push({ kind: "日记", date: d.date, title: d.title, desc: d.content, tag: d.mood });
          }
        });
      }
      if (this.archiveType === "all" || this.archiveType === "food") {
        this.state.foods.forEach((f) => {
          if (f.date.startsWith(this.archiveMonth)) {
            items.push({ kind: "美食", date: f.date, title: f.name, desc: f.note || "", tag: f.calories ? `${f.calories} kcal` : f.meal });
          }
        });
      }
      if (this.archiveType === "all" || this.archiveType === "plan") {
        this.state.plans.forEach((p) => {
          const refDate = p.deadline || todayStr();
          if (refDate.startsWith(this.archiveMonth)) {
            const done = p.steps.filter((s) => s.done).length;
            items.push({ kind: "计划", date: refDate, title: p.title, desc: `已完成 ${done}/${p.steps.length} 步`, tag: `${p.steps.length ? Math.round((done / p.steps.length) * 100) : 0}%` });
          }
        });
      }
      const filtered = items
        .filter((it) => !q || `${it.title} ${it.desc} ${it.kind} ${it.tag}`.toLowerCase().includes(q))
        .sort((a, b) => b.date.localeCompare(a.date));

      return `
        <header class="compact-header">
          <div class="header-left">
            <h1 class="brand-title">档案与安全</h1>
          </div>
          <div class="header-actions">
            <span class="date-pill">${esc(this.skin.label)}</span>
          </div>
        </header>

        <section class="card backup-hero-card">
          <div class="backup-head">
            <div>
              <div class="backup-badge">数据 100% 离线存本机</div>
              <h2 class="backup-title">全量数据备份与恢复</h2>
              <p class="row-sub">清理浏览器缓存或换手机前，点一下导出 JSON 备份文件，随时一键无损恢复。</p>
            </div>
          </div>
          <div class="backup-btn-row">
            <button type="button" class="btn-primary flex-1" data-action="export-json">
              ${ICONS.download} <span>${["bear","crayon"].includes(this.skinId) ? "导出备份 (JSON)" : "一键导出备份 (JSON)"}</span>
            </button>
            <label class="btn-secondary flex-1 file-btn-label">
              ${ICONS.upload} <span>一键导入恢复</span>
              <input type="file" accept=".json,application/json" data-file="import-json" hidden />
            </label>
          </div>
        </section>

        ${this.renderSkinSwitcherCard()}

        <section class="card security-card">
          <div class="card-head-row">
            <h2 class="section-title sm">安全与数据管理</h2>
          </div>
          <div class="setting-row">
            <div>
              <div class="row-title">应用总密码锁</div>
              <div class="row-sub">${this.state.security?.appPin ? "已开启 4 位数字密码保护" : "未开启 · 可选设 4 位启动锁"}</div>
            </div>
            <button type="button" class="btn-secondary sm" data-action="open-app-lock-modal">${this.state.security?.appPin ? "修改 / 关闭" : "开启"}</button>
          </div>
          <div class="setting-row">
            <div>
              <div class="row-title">示例数据管理</div>
              <div class="row-sub">${this.state.isDemoSeeded ? "当前包含演示示例数据，可随时一键清空" : "已为纯净空白记录，可按需载入参考示例"}</div>
            </div>
            <button type="button" class="btn-ghost sm" data-action="clear-demo-data">${this.state.isDemoSeeded ? "一键清空示例" : "载入参考示例"}</button>
          </div>
        </section>

        <section class="card guide-card">
          <div class="card-head-row">
            <h2 class="section-title sm">3 步添加到手机桌面（像原生 App 一样用）</h2>
          </div>
          <div class="seg-mini full-w" style="margin:8px 0 12px;">
            <button type="button" class="seg-mini-btn ${this.guidePlatform === "ios" ? "is-active" : ""}" data-action="set-guide-platform" data-platform="ios">苹果 Safari</button>
            <button type="button" class="seg-mini-btn ${this.guidePlatform === "android" ? "is-active" : ""}" data-action="set-guide-platform" data-platform="android">安卓 / 鸿蒙浏览器</button>
          </div>
          ${this.guidePlatform === "ios" ? `
            <ol class="guide-steps">
              <li><span class="step-num">1</span><div><strong>用系统自带 Safari 浏览器打开</strong>本页（微信内请先点右上角「在浏览器中打开」）。</div></li>
              <li><span class="step-num">2</span><div>点击底部工具栏正中间的<strong>「分享」按钮（方框带向上箭头）</strong>。</div></li>
              <li><span class="step-num">3</span><div>向下滑动选择<strong>「添加到主屏幕」</strong>并点右上角「添加」，桌面即生成专属全屏图标，断网也能正常打卡。</div></li>
            </ol>
          ` : `
            <ol class="guide-steps">
              <li><span class="step-num">1</span><div>用<strong>系统浏览器 / Chrome / Edge</strong> 打开本页（微信内请先选择浏览器打开）。</div></li>
              <li><span class="step-num">2</span><div>点击右上角或底部菜单按钮<strong>「⋮ / ≡」</strong>，找到<strong>「添加到主屏幕」</strong>或<strong>「安装应用」</strong>。</div></li>
              <li><span class="step-num">3</span><div>确认后图标自动出现在手机桌面，全屏无地址栏、离线秒开不费流量。</div></li>
            </ol>
          `}
        </section>

        <section class="section-block">
          <div class="section-head">
            <h2 class="section-title">月度总档案</h2>
            <select class="month-select" data-change="archive-month" aria-label="选择归档月份">
              ${months.map((m) => `<option value="${m}" ${m === this.archiveMonth ? "selected" : ""}>${m.replace("-", "年")}月</option>`).join("")}
            </select>
          </div>
          <div class="chip-row" style="margin-bottom:10px;">
            ${[
              { id: "all", label: "全部" },
              { id: "diary", label: "日记" },
              { id: "food", label: "美食" },
              { id: "plan", label: "计划" }
            ].map((t) => `
              <button type="button" class="chip-btn ${this.archiveType === t.id ? "is-active" : ""}" data-action="set-archive-type" data-type="${t.id}">${t.label}</button>
            `).join("")}
          </div>
          <input type="search" class="search-input" style="margin-bottom:10px;" placeholder="在当月档案中检索关键词..." value="${esc(this.archiveSearch)}" data-input="archive-search" />
          <div class="card list-card">
            ${filtered.length ? filtered.map((it) => `
              <div class="simple-row">
                <div>
                  <div class="expense-top">
                    <span class="pill-tag sm">${esc(it.kind)}</span>
                    <span class="row-title">${esc(it.title)}</span>
                  </div>
                  <div class="row-sub">${esc(it.date)}${it.desc ? ` · ${esc(it.desc.slice(0, 38))}` : ""}</div>
                </div>
                ${it.tag ? `<span class="amount-tag">${esc(it.tag)}</span>` : ""}
              </div>
            `).join("") : `<div class="empty-inline">该月份暂无匹配档案记录</div>`}
          </div>
        </section>
      `;
    }

    renderSkinSwitcherCard() {
      const skinEntries = [
        {
          id: "apple",
          name: "苹果极简石墨灰",
          desc: "基础免费款 · 精密双环仪表",
          href: "./apple.html",
          icon: "./assets/icons/icon-apple-192.png",
          swatch: "#2C3038",
          free: true
        },
        {
          id: "heytea",
          name: "喜茶风手绘 DAYBOOK",
          desc: "暖白棉纸 · 铅笔推勾手绘",
          href: "./heytea.html",
          icon: "./assets/icons/icon-heytea-192.png",
          swatch: "#FAF6EE",
          free: false
        },
        {
          id: "retro",
          name: "复古甜美 Sweet Journal",
          desc: "奶油梅红 · 焦糖布丁手账",
          href: "./retro.html",
          icon: "./assets/icons/icon-retro-192.png",
          swatch: "#8B2D42",
          free: false
        },
        {
          id: "bear",
          name: "轻松熊 Rilakkuma",
          desc: "蜂蜜格纸 · 慢悠悠打卡",
          href: "./bear.html",
          icon: "./assets/icons/icon-bear-192.png",
          swatch: "#FCF6EC",
          free: false
        },
        {
          id: "crayon",
          name: "蜡笔小新",
          desc: "春日部日常 · 小新和小白",
          href: "./crayon.html",
          icon: "./assets/icons/icon-crayon-192.png",
          swatch: "#FFFDF3",
          free: false
        }
      ];

      return `
        <section class="card skin-gallery-card" aria-label="外观皮肤切换">
          <div class="card-head-row">
            <div>
              <h2 class="section-title sm">外观皮肤</h2>
              <div class="row-sub">5 套独立视觉，数据可随时用 JSON 互导</div>
            </div>
            <span class="pill-tag sm">5 套可选</span>
          </div>
          <div class="skin-gallery-list">
            ${skinEntries.map((sk) => {
              const isCurrent = this.skinId === sk.id;
              const isUnlocked = sk.free || window.LocalStore.isSkinUnlocked(sk.id);
              let actionHtml = "";
              if (isCurrent) {
                actionHtml = `<span class="skin-status-pill is-current">使用中</span>`;
              } else if (isUnlocked) {
                actionHtml = `<a class="skin-switch-link is-unlocked" href="${sk.href}">${sk.free ? "切换使用" : "已解锁·直达"}</a>`;
              } else {
                actionHtml = `<a class="skin-switch-link" href="${sk.href}">口令解锁</a>`;
              }
              return `
                <div class="skin-option-row ${isCurrent ? "is-current" : ""}">
                  <div class="skin-thumb-wrap" style="background:${sk.swatch}">
                    <img src="${sk.icon}" alt="${esc(sk.name)}" loading="lazy" />
                  </div>
                  <div class="skin-option-info">
                    <div class="row-title">${esc(sk.name)}</div>
                    <div class="row-sub">${esc(sk.desc)}</div>
                  </div>
                  ${actionHtml}
                </div>
              `;
            }).join("")}
          </div>
        </section>
      `;
    }

    // ==================== MODALS ====================
    openModal(html) {
      this.modalHtml = html;
      this.render();
    }

    closeModal() {
      if (document.activeElement && typeof document.activeElement.blur === "function") {
        document.activeElement.blur();
      }
      this.modalHtml = null;
      this.render();
    }

    openHabitModal(habit = null) {
      this.openModal(`
        <h3 class="modal-title">${habit ? "编辑习惯" : "添加新习惯"}</h3>
        <form class="modal-form" data-form="save-habit" data-id="${habit ? esc(habit.id) : ""}">
          <label class="field-label">习惯名称
            <input type="text" name="title" value="${habit ? esc(habit.title) : ""}" placeholder="例如：睡前阅读 20 分钟" required />
          </label>
          <div class="field-grid-2">
            <label class="field-label">所属时段
              <select name="period">
                ${["上午", "下午", "晚上"].map((p) => `<option value="${p}" ${habit && habit.period === p ? "selected" : ""}>${p}</option>`).join("")}
              </select>
            </label>
            <label class="field-label">提示时间（选填）
              <input type="time" name="time" value="${habit ? esc(habit.time || "") : ""}" />
            </label>
          </div>
          <label class="field-label">备注（选填）
            <input type="text" name="note" value="${habit ? esc(habit.note || "") : ""}" placeholder="例如：手机调成静音" />
          </label>
          <div class="modal-actions">
            ${habit ? `<button type="button" class="btn-danger" data-action="delete-habit" data-id="${esc(habit.id)}">删除</button>` : ""}
            <button type="button" class="btn-secondary" data-action="close-modal">取消</button>
            <button type="submit" class="btn-primary flex-1">保存习惯</button>
          </div>
        </form>
      `);
    }

    openExpenseModal() {
      this.openModal(`
        <h3 class="modal-title">记一笔支出</h3>
        <form class="modal-form" data-form="save-expense">
          <label class="field-label">金额（元）
            <input type="number" name="amount" step="0.01" min="0.01" placeholder="例如：28.5" required />
          </label>
          <div class="field-grid-2">
            <label class="field-label">支出分类
              <select name="category">
                ${this.state.expenseCategories.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("")}
              </select>
            </label>
            <label class="field-label">消费性质
              <select name="nature">
                ${CFG.expenseNatures.map((n) => `<option value="${esc(n.id)}">${esc(n.label)}</option>`).join("")}
              </select>
            </label>
          </div>
          <label class="field-label">日期
            <input type="date" name="date" value="${todayStr()}" required />
          </label>
          <label class="field-label">备注（选填）
            <input type="text" name="note" placeholder="例如：冰燕麦拿铁" />
          </label>
          <div class="modal-actions">
            <button type="button" class="btn-secondary" data-action="close-modal">取消</button>
            <button type="submit" class="btn-primary flex-1">保存记账</button>
          </div>
        </form>
      `);
    }

    openCategoriesModal() {
      this.openModal(`
        <h3 class="modal-title">自定义 12 个支出分类</h3>
        <form class="modal-form" data-form="save-categories">
          <div class="cat-edit-grid">
            ${this.state.expenseCategories.map((c, idx) => `
              <input type="text" name="cat_${idx}" value="${esc(c)}" maxlength="10" required />
            `).join("")}
          </div>
          <div class="modal-actions">
            <button type="button" class="btn-secondary" data-action="close-modal">取消</button>
            <button type="submit" class="btn-primary flex-1">保存分类名</button>
          </div>
        </form>
      `);
    }

    openFoodModal() {
      this.openModal(`
        <h3 class="modal-title">记录一餐美食</h3>
        <form class="modal-form" data-form="save-food">
          <div class="field-grid-2">
            <label class="field-label">餐次
              <select name="meal">
                ${["早餐", "午餐", "晚餐", "加餐"].map((m) => `<option value="${m}">${m}</option>`).join("")}
              </select>
            </label>
            <label class="field-label">热量 kcal（选填）
              <input type="number" name="calories" min="0" placeholder="例如：480" />
            </label>
          </div>
          <label class="field-label">吃了什么
            <input type="text" name="name" placeholder="例如：三文鱼牛油果波奇碗" required />
          </label>
          <label class="field-label">日期
            <input type="date" name="date" value="${todayStr()}" required />
          </label>
          <label class="field-label">美食照片（选填，自动压缩存本地）
            <input type="file" name="photo" accept="image/*" />
          </label>
          <label class="field-label">味觉小记（选填）
            <input type="text" name="note" placeholder="味道、店铺或感受" />
          </label>
          <div class="modal-actions">
            <button type="button" class="btn-secondary" data-action="close-modal">取消</button>
            <button type="submit" class="btn-primary flex-1">保存美食日记</button>
          </div>
        </form>
      `);
    }

    openDiaryModal() {
      this.openModal(`
        <h3 class="modal-title">写一篇日记</h3>
        <form class="modal-form" data-form="save-diary">
          <label class="field-label">标题
            <input type="text" name="title" placeholder="给今天起个小标题" required />
          </label>
          <div class="field-grid-2">
            <label class="field-label">日期
              <input type="date" name="date" value="${todayStr()}" required />
            </label>
            <label class="field-label">心情标签
              <select name="mood">
                ${CFG.diaryMoods.map((m) => `<option value="${m}">${m}</option>`).join("")}
              </select>
            </label>
          </div>
          <label class="field-label">正文
            <textarea name="content" rows="4" placeholder="记下今天值得留住的片段..." required></textarea>
          </label>
          <label class="field-label">配图（选填）
            <input type="file" name="photo" accept="image/*" />
          </label>
          <div class="modal-actions">
            <button type="button" class="btn-secondary" data-action="close-modal">取消</button>
            <button type="submit" class="btn-primary flex-1">保存日记</button>
          </div>
        </form>
      `);
    }

    openPlanModal() {
      this.openModal(`
        <h3 class="modal-title">新建拆解计划</h3>
        <form class="modal-form" data-form="save-plan">
          <label class="field-label">大目标名称
            <input type="text" name="title" placeholder="例如：完成英语口语 21 天打卡" required />
          </label>
          <label class="field-label">目标截止日
            <input type="date" name="deadline" value="${window.DemoData.dateStr(14)}" required />
          </label>
          <label class="field-label">初始子步骤（每行一条）
            <textarea name="steps" rows="4" placeholder="选定教材与播客&#10;每天跟读 15 分钟&#10;周末录音复盘" required></textarea>
          </label>
          <div class="modal-actions">
            <button type="button" class="btn-secondary" data-action="close-modal">取消</button>
            <button type="submit" class="btn-primary flex-1">创建计划</button>
          </div>
        </form>
      `);
    }

    openCountdownModal() {
      this.openModal(`
        <h3 class="modal-title">新增倒数日 / 纪念日</h3>
        <form class="modal-form" data-form="save-countdown">
          <label class="field-label">事件名称
            <input type="text" name="title" placeholder="例如：妈妈生日 / 考试日" required />
          </label>
          <div class="field-grid-2">
            <label class="field-label">目标日期
              <input type="date" name="date" value="${window.DemoData.dateStr(7)}" required />
            </label>
            <label class="field-label">分类
              <select name="type">
                ${CFG.countdownTypes.map((t) => `<option value="${t}">${t}</option>`).join("")}
              </select>
            </label>
          </div>
          <label class="field-label">提醒备注（选填）
            <input type="text" name="note" placeholder="会一起写入系统日历提醒中" />
          </label>
          <div class="modal-actions">
            <button type="button" class="btn-secondary" data-action="close-modal">取消</button>
            <button type="submit" class="btn-primary flex-1">保存倒数日</button>
          </div>
        </form>
      `);
    }

    openPinModal(target) {
      const isApp = target === "app";
      const hasPin = isApp ? Boolean(this.state.security.appPin) : Boolean(this.state.security.diaryPin);
      this.openModal(`
        <h3 class="modal-title">${isApp ? "应用总密码锁" : "日记独立隐私锁"}</h3>
        <p class="row-sub" style="margin-bottom:12px;">设置 4 位数字密码。纯本地校验，请牢记密码。</p>
        <form class="modal-form" data-form="save-pin" data-target="${target}">
          <label class="field-label">新 4 位数字密码
            <input type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" name="pin" placeholder="例如：1234" required />
          </label>
          <div class="modal-actions">
            ${hasPin ? `<button type="button" class="btn-danger" data-action="clear-pin" data-target="${target}">关闭密码锁</button>` : ""}
            <button type="button" class="btn-secondary" data-action="close-modal">取消</button>
            <button type="submit" class="btn-primary flex-1">保存密码</button>
          </div>
        </form>
      `);
    }

    openStickerDrawer() {
      this.openModal(`
        <h3 class="modal-title">选择本皮肤专属贴纸</h3>
        <div class="sticker-grid">
          ${this.skin.stickers.map((s) => `
            <button type="button" class="sticker-pick-card" data-action="canvas-add-sticker" data-src="${esc(s.src)}" data-label="${esc(s.label)}">
              <img src="${s.src}" alt="${esc(s.label)}" />
              <span>${esc(s.label)}</span>
            </button>
          `).join("")}
        </div>
        <div class="modal-actions">
          <button type="button" class="btn-secondary btn-block" data-action="close-modal">关闭</button>
        </div>
      `);
    }

    openPaperDrawer() {
      const page = this.getActivePage();
      this.openModal(`
        <h3 class="modal-title">更换手账纸底</h3>
        <div class="paper-grid">
          ${this.skin.papers.map((pp) => `
            <button type="button" class="paper-pick-btn ${page.paper === pp.id ? "is-active" : ""}" data-action="canvas-set-paper" data-paper="${esc(pp.id)}">
              <span class="paper-swatch pattern-${pp.pattern}" style="background-color:${pp.bg}"></span>
              <span>${esc(pp.name)}</span>
            </button>
          `).join("")}
        </div>
        <div class="modal-actions">
          <button type="button" class="btn-secondary btn-block" data-action="close-modal">关闭</button>
        </div>
      `);
    }

    openReceiptModal() {
      this.openModal(`
        <h3 class="modal-title">一键生成咖啡 / 购物小票</h3>
        <form class="modal-form" data-form="canvas-add-receipt">
          <label class="field-label">小票店名
            <input type="text" name="shop" value="${esc(CFG.name)} · 街角咖啡" required />
          </label>
          <label class="field-label">消费条目（每行 格式：名称 金额）
            <textarea name="items" rows="3" required>Dirty 冰拿铁 28.00
海盐奶油卷 16.00
今日份好心情 0.00</textarea>
          </label>
          <label class="field-label">底部寄语
            <input type="text" name="note" value="THANK YOU · 慢品日常" />
          </label>
          <div class="modal-actions">
            <button type="button" class="btn-secondary" data-action="close-modal">取消</button>
            <button type="submit" class="btn-primary flex-1">贴到画布上</button>
          </div>
        </form>
      `);
    }

    // ==================== POMODORO ENGINE ====================
    startPomo() {
      if (this.pomo.running) return;
      this.pomo.running = true;
      this.pomo.timerId = setInterval(() => {
        this.pomo.secondsLeft -= 1;
        if (this.pomo.secondsLeft <= 0) {
          this.finishPomoPhase();
        } else {
          const clock = document.getElementById("pomo-clock");
          if (clock) {
            const mm = String(Math.floor(this.pomo.secondsLeft / 60)).padStart(2, "0");
            const ss = String(this.pomo.secondsLeft % 60).padStart(2, "0");
            clock.textContent = `${mm}:${ss}`;
            const arc = document.querySelector(".pomo-arc");
            if (arc) {
              const r = 82;
              const circ = 2 * Math.PI * r;
              const prog = 1 - this.pomo.secondsLeft / Math.max(1, this.pomo.totalSeconds);
              arc.setAttribute("stroke-dashoffset", (circ * (1 - prog)).toFixed(1));
            }
          }
        }
      }, 1000);
      this.render();
    }

    pausePomo() {
      this.pomo.running = false;
      clearInterval(this.pomo.timerId);
      this.pomo.timerId = null;
      this.render();
    }

    async finishPomoPhase() {
      this.pausePomo();
      window.SoundFX.playChime();
      const p = this.state.pomodoro;
      if (this.pomo.phase === "focus") {
        const mins = p.focusMin || 25;
        p.todayDate = todayStr();
        p.todayCount += 1;
        p.todayMinutes += mins;
        p.totalCount += 1;
        p.totalMinutes += mins;
        const now = new Date();
        const tStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
        p.history.unshift({ id: uid("p"), date: todayStr(), label: this.pomo.label || "专注计时", minutes: mins, time: tStr });
        await this.persist();
        if (p.breakMin > 0) {
          this.pomo.phase = "break";
          this.pomo.secondsLeft = p.breakMin * 60;
          this.pomo.totalSeconds = this.pomo.secondsLeft;
          this.toast(`专注完成 +${mins} 分钟，进入 ${p.breakMin} 分钟休息`);
        } else {
          this.pomo.secondsLeft = mins * 60;
          this.pomo.totalSeconds = this.pomo.secondsLeft;
          this.toast(`太棒了！完成一次 ${mins} 分钟专注`);
        }
      } else {
        this.pomo.phase = "focus";
        this.pomo.secondsLeft = (p.focusMin || 25) * 60;
        this.pomo.totalSeconds = this.pomo.secondsLeft;
        this.toast("休息结束，准备下一轮专注");
      }
      this.render();
    }

    // ==================== CSV EXPORT ====================
    exportExpensesCSV() {
      const header = ["日期", "分类", "消费性质", "金额(元)", "备注"];
      const rows = this.state.expenses.slice().sort((a, b) => b.date.localeCompare(a.date)).map((e) => [
        e.date,
        e.category,
        e.nature || "",
        Number(e.amount).toFixed(2),
        `"${String(e.note || "").replace(/"/g, '""')}"`
      ]);
      const csv = "\uFEFF" + [header.join(","), ...rows.map((r) => r.join(","))].join("\r\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${CFG.name}-账单明细-${todayStr()}.csv`;
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }, 200);
      this.toast(`已导出 ${rows.length} 条账单 CSV`);
    }

    // ==================== EVENTS ====================
    bindGlobalEvents() {
      // Click actions
      this.root.addEventListener("click", async (e) => {
        const target = e.target.closest("[data-action]");
        if (!target) return;
        const action = target.dataset.action;

        if (action === "switch-tab") {
          this.tab = target.dataset.tab;
          const toastEl = document.getElementById("app-toast");
          if (toastEl) toastEl.classList.remove("is-show");
          this.render();
          window.scrollTo({ top: 0, behavior: "instant" });
          return;
        }
        if (action === "switch-today-sub") {
          this.todaySub = target.dataset.sub;
          this.render();
          return;
        }
        if (action === "switch-notes-sub") {
          this.notesSub = target.dataset.sub;
          this.render();
          return;
        }
        if (action === "close-modal") {
          this.closeModal();
          return;
        }
        if (action === "close-modal-backdrop") {
          if (e.target === target) this.closeModal();
          return;
        }

        // Habits
        if (action === "toggle-habit") {
          const id = target.dataset.id;
          const today = todayStr();
          if (!Array.isArray(this.state.habitLogs[today])) this.state.habitLogs[today] = [];
          const arr = this.state.habitLogs[today];
          const idx = arr.indexOf(id);
          if (idx >= 0) {
            arr.splice(idx, 1);
          } else {
            arr.push(id);
            window.SoundFX.playPop();
          }
          await this.persist();
          this.render();
          return;
        }
        if (action === "open-add-habit") {
          this.openHabitModal(null);
          return;
        }
        if (action === "open-edit-habit") {
          const h = this.state.habits.find((x) => x.id === target.dataset.id);
          if (h) this.openHabitModal(h);
          return;
        }
        if (action === "delete-habit") {
          const id = target.dataset.id;
          this.state.habits = this.state.habits.filter((h) => h.id !== id);
          Object.keys(this.state.habitLogs).forEach((d) => {
            this.state.habitLogs[d] = (this.state.habitLogs[d] || []).filter((x) => x !== id);
          });
          await this.persist();
          this.closeModal();
          this.toast("已删除习惯");
          return;
        }
        if (action === "toggle-heatmap") {
          this.showHeatmap = !this.showHeatmap;
          this.render();
          return;
        }

        // Pomodoro
        if (action === "pomo-toggle") {
          if (this.pomo.running) this.pausePomo();
          else this.startPomo();
          return;
        }
        if (action === "pomo-reset") {
          this.pausePomo();
          this.pomo.phase = "focus";
          this.pomo.secondsLeft = (this.state.pomodoro.focusMin || 25) * 60;
          this.pomo.totalSeconds = this.pomo.secondsLeft;
          this.render();
          return;
        }
        if (action === "pomo-complete-now") {
          await this.finishPomoPhase();
          return;
        }
        if (action === "pomo-set-focus") {
          this.pausePomo();
          const min = Number(target.dataset.min);
          this.state.pomodoro.focusMin = min;
          this.pomo.phase = "focus";
          this.pomo.secondsLeft = min * 60;
          this.pomo.totalSeconds = min * 60;
          await this.persist();
          this.render();
          return;
        }
        if (action === "pomo-custom-focus") {
          this.openModal(`
            <h3 class="modal-title">自定义专注时长</h3>
            <form class="modal-form" data-form="save-custom-focus">
              <label class="field-label">分钟数（5 - 180）
                <input type="number" name="minutes" min="5" max="180" value="${this.state.pomodoro.focusMin || 30}" required />
              </label>
              <div class="modal-actions">
                <button type="button" class="btn-secondary" data-action="close-modal">取消</button>
                <button type="submit" class="btn-primary flex-1">应用时长</button>
              </div>
            </form>
          `);
          return;
        }
        if (action === "pomo-set-break") {
          this.state.pomodoro.breakMin = Number(target.dataset.min);
          await this.persist();
          this.render();
          return;
        }

        // Plans
        if (action === "open-add-plan") {
          this.openPlanModal();
          return;
        }
        if (action === "delete-plan") {
          this.state.plans = this.state.plans.filter((p) => p.id !== target.dataset.id);
          await this.persist();
          this.render();
          this.toast("已删除计划");
          return;
        }
        if (action === "toggle-step") {
          const pl = this.state.plans.find((p) => p.id === target.dataset.plan);
          const st = pl?.steps.find((s) => s.id === target.dataset.step);
          if (st) {
            st.done = !st.done;
            if (st.done) window.SoundFX.playPop();
            await this.persist();
            this.render();
          }
          return;
        }
        if (action === "move-step") {
          const pl = this.state.plans.find((p) => p.id === target.dataset.plan);
          const dir = Number(target.dataset.dir);
          if (pl) {
            const idx = pl.steps.findIndex((s) => s.id === target.dataset.step);
            const ni = idx + dir;
            if (idx >= 0 && ni >= 0 && ni < pl.steps.length) {
              const [moved] = pl.steps.splice(idx, 1);
              pl.steps.splice(ni, 0, moved);
              await this.persist();
              this.render();
            }
          }
          return;
        }
        if (action === "delete-step") {
          const pl = this.state.plans.find((p) => p.id === target.dataset.plan);
          if (pl) {
            pl.steps = pl.steps.filter((s) => s.id !== target.dataset.step);
            await this.persist();
            this.render();
          }
          return;
        }

        // Countdown
        if (action === "open-add-countdown") {
          this.openCountdownModal();
          return;
        }
        if (action === "filter-countdown") {
          this.countdownFilter = target.dataset.type;
          this.render();
          return;
        }
        if (action === "export-ics") {
          const item = this.state.countdowns.find((c) => c.id === target.dataset.id);
          if (item) {
            const res = window.ICSExporter.download(item);
            this.toast(`已导出日历提醒：${res.filename}`);
          }
          return;
        }
        if (action === "delete-countdown") {
          this.state.countdowns = this.state.countdowns.filter((c) => c.id !== target.dataset.id);
          await this.persist();
          this.render();
          this.toast("已删除倒数日");
          return;
        }

        // Ledger
        if (action === "open-add-expense") {
          this.openExpenseModal();
          return;
        }
        if (action === "delete-expense") {
          this.state.expenses = this.state.expenses.filter((x) => x.id !== target.dataset.id);
          await this.persist();
          this.render();
          this.toast("已删除该笔记录");
          return;
        }
        if (action === "set-ledger-mode") {
          this.ledgerChartMode = target.dataset.mode;
          this.render();
          return;
        }
        if (action === "open-budget-modal") {
          this.openModal(`
            <h3 class="modal-title">设置本月预算</h3>
            <form class="modal-form" data-form="save-budget">
              <label class="field-label">月预算金额（元）
                <input type="number" name="budget" min="100" step="50" value="${this.state.expenseBudget || 3000}" required />
              </label>
              <div class="modal-actions">
                <button type="button" class="btn-secondary" data-action="close-modal">取消</button>
                <button type="submit" class="btn-primary flex-1">保存预算</button>
              </div>
            </form>
          `);
          return;
        }
        if (action === "open-categories-modal") {
          this.openCategoriesModal();
          return;
        }
        if (action === "export-csv") {
          this.exportExpensesCSV();
          return;
        }

        // Food & Diary
        if (action === "open-add-food") {
          this.openFoodModal();
          return;
        }
        if (action === "delete-food") {
          this.state.foods = this.state.foods.filter((x) => x.id !== target.dataset.id);
          await this.persist();
          this.render();
          this.toast("已删除美食记录");
          return;
        }
        if (action === "open-add-diary") {
          this.openDiaryModal();
          return;
        }
        if (action === "delete-diary") {
          this.state.diaries = this.state.diaries.filter((x) => x.id !== target.dataset.id);
          await this.persist();
          this.render();
          this.toast("已删除日记");
          return;
        }
        if (action === "open-diary-lock-modal") {
          this.openPinModal("diary");
          return;
        }
        if (action === "lock-diary-now") {
          this.diaryUnlockedSession = false;
          this.render();
          this.toast("日记已上锁");
          return;
        }

        // Canvas
        if (action === "canvas-deselect") {
          if (e.target.id === "journal-canvas") {
            this.selectedElId = null;
            this.render();
          }
          return;
        }
        if (action === "canvas-new-page") {
          const n = this.state.journalPages.length + 1;
          const pg = {
            id: uid("jp"),
            title: `手账第 ${n} 页`,
            date: todayStr(),
            paper: this.skin.papers[0].id,
            elements: []
          };
          this.state.journalPages.push(pg);
          this.activePageId = pg.id;
          this.selectedElId = null;
          this.canvasUndoStack = [];
          await this.persist();
          this.render();
          this.toast(`已新建「${pg.title}」`);
          return;
        }
        if (action === "canvas-select-page") {
          this.activePageId = target.dataset.id;
          this.selectedElId = null;
          this.canvasUndoStack = [];
          this.render();
          return;
        }
        if (action === "open-sticker-drawer") {
          this.openStickerDrawer();
          return;
        }
        if (action === "open-paper-drawer") {
          this.openPaperDrawer();
          return;
        }
        if (action === "open-canvas-text") {
          this.openModal(`
            <h3 class="modal-title">写一句手账便签</h3>
            <form class="modal-form" data-form="canvas-add-text">
              <label class="field-label">便签文字
                <textarea name="text" rows="3" placeholder="例如：今日微风很好，咖啡也不苦。" required></textarea>
              </label>
              <div class="modal-actions">
                <button type="button" class="btn-secondary" data-action="close-modal">取消</button>
                <button type="submit" class="btn-primary flex-1">贴到画布</button>
              </div>
            </form>
          `);
          return;
        }
        if (action === "open-canvas-receipt") {
          this.openReceiptModal();
          return;
        }
        if (action === "canvas-add-sticker") {
          const page = this.getActivePage();
          this.pushCanvasUndo();
          const el = {
            id: uid("el"),
            type: "sticker",
            src: target.dataset.src,
            label: target.dataset.label,
            x: 80 + Math.round(Math.random() * 60),
            y: 70 + Math.round(Math.random() * 80),
            scale: 1,
            rotate: Math.round(Math.random() * 12 - 6),
            w: 126
          };
          page.elements.push(el);
          this.selectedElId = el.id;
          await this.persist();
          this.closeModal();
          this.toast(`已贴入「${el.label}」`);
          return;
        }
        if (action === "canvas-set-paper") {
          const page = this.getActivePage();
          page.paper = target.dataset.paper;
          await this.persist();
          this.closeModal();
          return;
        }
        if (action === "canvas-bring-front") {
          const page = this.getActivePage();
          const idx = page.elements.findIndex((x) => x.id === this.selectedElId);
          if (idx >= 0) {
            this.pushCanvasUndo();
            const [item] = page.elements.splice(idx, 1);
            page.elements.push(item);
            await this.persist();
            this.render();
          }
          return;
        }
        if (action === "canvas-delete-el") {
          const page = this.getActivePage();
          this.pushCanvasUndo();
          page.elements = page.elements.filter((x) => x.id !== this.selectedElId);
          this.selectedElId = null;
          await this.persist();
          this.render();
          return;
        }
        if (action === "canvas-undo") {
          if (!this.canvasUndoStack.length) return;
          const page = this.getActivePage();
          page.elements = JSON.parse(this.canvasUndoStack.pop());
          this.selectedElId = null;
          await this.persist();
          this.render();
          this.toast("已撤销上一步");
          return;
        }

        // Archive & Security
        if (action === "export-json") {
          const res = window.LocalStore.exportJSON(this.state);
          this.toast(`已导出全量备份：${res.filename}`);
          return;
        }
        if (action === "open-app-lock-modal") {
          this.openPinModal("app");
          return;
        }
        if (action === "clear-pin") {
          if (target.dataset.target === "app") {
            this.state.security.appPin = "";
            this.appUnlockedSession = true;
          } else {
            this.state.security.diaryPin = "";
            this.diaryUnlockedSession = true;
          }
          await this.persist();
          this.closeModal();
          this.toast("已关闭密码锁");
          return;
        }
        if (action === "clear-demo-data") {
          if (this.state.isDemoSeeded) {
            this.state = window.DemoData.createEmpty(this.skinId);
            this.activePageId = this.state.journalPages[0].id;
            await this.persist();
            this.render();
            this.toast("已清空示例数据，可以开始自己的记录了");
          } else {
            this.state = window.DemoData.create(this.skinId);
            this.activePageId = this.state.journalPages[0].id;
            await this.persist();
            this.render();
            this.toast("已载入参考示例数据");
          }
          return;
        }
        if (action === "set-guide-platform") {
          this.guidePlatform = target.dataset.platform;
          this.render();
          return;
        }
        if (action === "set-archive-type") {
          this.archiveType = target.dataset.type;
          this.render();
          return;
        }
      });

      window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && this.modalHtml) {
          this.closeModal();
        }
      });

      // Forms submit
      this.root.addEventListener("submit", async (e) => {
        const form = e.target.closest("[data-form]");
        if (!form) return;
        e.preventDefault();
        const type = form.dataset.form;
        const fd = new FormData(form);

        if (type === "unlock-skin") {
          const code = String(fd.get("code") || "").trim().toUpperCase();
          const expected = String(this.skin.passcode || "").toUpperCase();
          if (code === expected) {
            await window.LocalStore.markSkinUnlocked(this.skinId);
            this.skinUnlocked = true;
            this.render();
            this.toast(["bear", "crayon"].includes(this.skinId)
              ? `${this.skin.label}已解锁`
              : `解锁成功 · 欢迎使用${this.skin.label}版`);
          } else {
            const err = document.getElementById("gate-error");
            if (err) err.textContent = `口令不正确，请核对 ${this.skin.passcode.length} 位口令后重试`;
          }
          return;
        }

        if (type === "unlock-app-pin") {
          const pin = String(fd.get("pin") || "").trim();
          if (pin === this.state.security.appPin) {
            this.appUnlockedSession = true;
            this.render();
          } else {
            const err = document.getElementById("pin-error");
            if (err) err.textContent = "密码不正确，请重新输入";
          }
          return;
        }

        if (type === "unlock-diary-pin") {
          const pin = String(fd.get("pin") || "").trim();
          if (pin === this.state.security.diaryPin) {
            this.diaryUnlockedSession = true;
            this.render();
          } else {
            const err = document.getElementById("diary-pin-error");
            if (err) err.textContent = "日记密码不正确";
          }
          return;
        }

        if (type === "save-habit") {
          const id = form.dataset.id;
          const title = String(fd.get("title") || "").trim();
          const period = String(fd.get("period") || "上午");
          const time = String(fd.get("time") || "").trim();
          const note = String(fd.get("note") || "").trim();
          if (!title) return;
          if (id) {
            const h = this.state.habits.find((x) => x.id === id);
            if (h) { h.title = title; h.period = period; h.time = time; h.note = note; }
          } else {
            this.state.habits.push({ id: uid("h"), title, period, time, note });
          }
          await this.persist();
          this.closeModal();
          this.toast(id ? "习惯已更新" : "已添加新习惯");
          return;
        }

        if (type === "save-custom-focus") {
          const min = Math.max(5, Math.min(180, Number(fd.get("minutes") || 25)));
          this.pausePomo();
          this.state.pomodoro.focusMin = min;
          this.pomo.phase = "focus";
          this.pomo.secondsLeft = min * 60;
          this.pomo.totalSeconds = min * 60;
          await this.persist();
          this.closeModal();
          return;
        }

        if (type === "save-expense") {
          const amount = Number(fd.get("amount"));
          if (!amount || amount <= 0) return;
          this.state.expenses.unshift({
            id: uid("e"),
            amount,
            category: String(fd.get("category")),
            nature: String(fd.get("nature")),
            date: String(fd.get("date") || todayStr()),
            note: String(fd.get("note") || "").trim()
          });
          await this.persist();
          this.closeModal();
          this.toast(`已记一笔 ¥${amount.toFixed(2)}`);
          return;
        }

        if (type === "save-budget") {
          this.state.expenseBudget = Math.max(100, Number(fd.get("budget") || 3000));
          await this.persist();
          this.closeModal();
          this.toast("月预算已更新");
          return;
        }

        if (type === "save-categories") {
          const oldCats = this.state.expenseCategories.slice();
          const newCats = oldCats.map((oldName, idx) => String(fd.get(`cat_${idx}`) || oldName).trim() || oldName);
          this.state.expenses.forEach((ex) => {
            const oi = oldCats.indexOf(ex.category);
            if (oi >= 0) ex.category = newCats[oi];
          });
          this.state.expenseCategories = newCats;
          await this.persist();
          this.closeModal();
          this.toast("12 个支出分类已保存");
          return;
        }

        if (type === "save-food") {
          let photo = "";
          const file = fd.get("photo");
          if (file && file.size > 0) {
            try { photo = await compressImageFile(file); } catch (err) {}
          }
          this.state.foods.unshift({
            id: uid("f"),
            meal: String(fd.get("meal") || "午餐"),
            calories: Number(fd.get("calories") || 0),
            name: String(fd.get("name") || "").trim(),
            date: String(fd.get("date") || todayStr()),
            note: String(fd.get("note") || "").trim(),
            photo
          });
          await this.persist();
          this.closeModal();
          this.toast("美食日记已保存");
          return;
        }

        if (type === "save-diary") {
          let photo = "";
          const file = fd.get("photo");
          if (file && file.size > 0) {
            try { photo = await compressImageFile(file); } catch (err) {}
          }
          this.state.diaries.unshift({
            id: uid("d"),
            title: String(fd.get("title") || "").trim(),
            date: String(fd.get("date") || todayStr()),
            mood: String(fd.get("mood") || "平静"),
            content: String(fd.get("content") || "").trim(),
            photo
          });
          await this.persist();
          this.closeModal();
          this.toast("日记已保存");
          return;
        }

        if (type === "save-plan") {
          const lines = String(fd.get("steps") || "")
            .split(/\r?\n/)
            .map((s) => s.trim())
            .filter(Boolean);
          this.state.plans.unshift({
            id: uid("pl"),
            title: String(fd.get("title") || "").trim(),
            deadline: String(fd.get("deadline") || ""),
            steps: lines.map((text) => ({ id: uid("st"), text, done: false }))
          });
          await this.persist();
          this.closeModal();
          this.toast("计划已创建");
          return;
        }

        if (type === "add-step") {
          const pl = this.state.plans.find((p) => p.id === form.dataset.plan);
          const text = String(fd.get("text") || "").trim();
          if (pl && text) {
            pl.steps.push({ id: uid("st"), text, done: false });
            await this.persist();
            this.render();
          }
          return;
        }

        if (type === "save-countdown") {
          this.state.countdowns.unshift({
            id: uid("cd"),
            title: String(fd.get("title") || "").trim(),
            date: String(fd.get("date") || todayStr()),
            type: String(fd.get("type") || "其他"),
            note: String(fd.get("note") || "").trim()
          });
          await this.persist();
          this.closeModal();
          this.toast("倒数日已添加");
          return;
        }

        if (type === "save-pin") {
          const pin = String(fd.get("pin") || "").trim();
          if (!/^\d{4}$/.test(pin)) {
            this.toast("请输入 4 位纯数字密码");
            return;
          }
          if (form.dataset.target === "app") {
            this.state.security.appPin = pin;
            this.appUnlockedSession = true;
          } else {
            this.state.security.diaryPin = pin;
            this.diaryUnlockedSession = true;
          }
          await this.persist();
          this.closeModal();
          this.toast("4 位隐私密码已设置");
          return;
        }

        if (type === "canvas-add-text") {
          const page = this.getActivePage();
          this.pushCanvasUndo();
          const el = {
            id: uid("el"),
            type: "text",
            text: String(fd.get("text") || "").trim(),
            x: 64,
            y: 120,
            scale: 1,
            rotate: -1,
            w: 190
          };
          page.elements.push(el);
          this.selectedElId = el.id;
          await this.persist();
          this.closeModal();
          return;
        }

        if (type === "canvas-add-receipt") {
          const page = this.getActivePage();
          this.pushCanvasUndo();
          const rawLines = String(fd.get("items") || "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
          const items = rawLines.map((line) => {
            const parts = line.split(/\s+/);
            const maybeNum = parts.length > 1 ? parseFloat(parts[parts.length - 1]) : NaN;
            if (!isNaN(maybeNum)) {
              return { name: parts.slice(0, -1).join(" "), price: maybeNum.toFixed(2) };
            }
            return { name: line, price: "0.00" };
          });
          const total = items.reduce((s, it) => s + parseFloat(it.price || "0"), 0).toFixed(2);
          const el = {
            id: uid("el"),
            type: "receipt",
            shop: String(fd.get("shop") || CFG.name).trim(),
            date: todayStr(),
            items,
            total,
            note: String(fd.get("note") || "").trim(),
            x: 72,
            y: 96,
            scale: 0.96,
            rotate: -2,
            w: 184
          };
          page.elements.push(el);
          this.selectedElId = el.id;
          await this.persist();
          this.closeModal();
          this.toast("模拟小票已贴到画布");
          return;
        }
      });

      // Live text inputs & sliders
      this.root.addEventListener("input", (e) => {
        const el = e.target;
        if (el.dataset.input === "pomo-label") {
          this.pomo.label = el.value;
          return;
        }
        if (el.dataset.input === "diary-search") {
          this.diarySearch = el.value;
          const pos = el.selectionStart;
          this.render();
          const next = this.root.querySelector('[data-input="diary-search"]');
          if (next) { next.focus(); next.setSelectionRange(pos, pos); }
          return;
        }
        if (el.dataset.input === "archive-search") {
          this.archiveSearch = el.value;
          const pos = el.selectionStart;
          this.render();
          const next = this.root.querySelector('[data-input="archive-search"]');
          if (next) { next.focus(); next.setSelectionRange(pos, pos); }
          return;
        }
        if (el.dataset.range === "el-scale" || el.dataset.range === "el-rotate") {
          const page = this.getActivePage();
          const item = page?.elements.find((x) => x.id === this.selectedElId);
          if (!item) return;
          if (el.dataset.range === "el-scale") item.scale = Number(el.value);
          else item.rotate = Number(el.value);
          const dom = this.root.querySelector(`.canvas-el[data-el-id="${item.id}"]`);
          if (dom) {
            dom.style.transform = `rotate(${item.rotate || 0}deg) scale(${item.scale || 1})`;
          }
          clearTimeout(this._saveSliderT);
          this._saveSliderT = setTimeout(() => this.persist(), 180);
        }
      });

      // Change events (select + file inputs)
      this.root.addEventListener("change", async (e) => {
        const el = e.target;
        if (el.dataset.change === "archive-month") {
          this.archiveMonth = el.value;
          this.render();
          return;
        }
        if (el.dataset.file === "canvas-photo") {
          const file = el.files?.[0];
          if (!file) return;
          try {
            const dataUrl = await compressImageFile(file, 640, 0.8);
            const page = this.getActivePage();
            this.pushCanvasUndo();
            const item = {
              id: uid("el"),
              type: "photo",
              src: dataUrl,
              caption: todayStr(),
              x: 78,
              y: 88,
              scale: 1,
              rotate: 3,
              w: 150
            };
            page.elements.push(item);
            this.selectedElId = item.id;
            await this.persist();
            this.render();
            this.toast("照片已贴入手账画布");
          } catch (err) {
            this.toast("照片读取失败，请重试");
          }
          return;
        }
        if (el.dataset.file === "import-json") {
          const file = el.files?.[0];
          if (!file) return;
          try {
            const text = await file.text();
            const imported = window.LocalStore.validateImport(text);
            this.state = window.LocalStore.normalizeAndRollover(imported, this.skinId);
            this.activePageId = this.state.journalPages[0]?.id || null;
            await this.persist();
            this.render();
            this.toast("全量备份已无损恢复！");
          } catch (err) {
            this.toast(err.message || "导入失败，请确认是有效的备份文件");
          }
          el.value = "";
        }
      });

      // Canvas pointer drag
      this.root.addEventListener("pointerdown", (e) => {
        const elDom = e.target.closest(".canvas-el");
        if (!elDom) return;
        const canvas = document.getElementById("journal-canvas");
        if (!canvas) return;
        e.preventDefault();
        const id = elDom.dataset.elId;
        const page = this.getActivePage();
        const item = page?.elements.find((x) => x.id === id);
        if (!item) return;

        const wasSelected = this.selectedElId === id;
        this.selectedElId = id;
        if (!wasSelected) {
          this.render();
        }
        const liveDom = this.root.querySelector(`.canvas-el[data-el-id="${id}"]`);
        if (!liveDom) return;

        this.pushCanvasUndo();
        this.dragState = {
          id,
          item,
          dom: liveDom,
          startX: e.clientX,
          startY: e.clientY,
          origX: item.x,
          origY: item.y,
          maxW: canvas.clientWidth - 40,
          maxH: canvas.clientHeight - 40,
          moved: false
        };
      });

      window.addEventListener("pointermove", (e) => {
        if (!this.dragState) return;
        const dx = e.clientX - this.dragState.startX;
        const dy = e.clientY - this.dragState.startY;
        if (Math.abs(dx) > 2 || Math.abs(dy) > 2) this.dragState.moved = true;
        const nx = Math.max(-20, Math.min(this.dragState.maxW, Math.round(this.dragState.origX + dx)));
        const ny = Math.max(10, Math.min(this.dragState.maxH, Math.round(this.dragState.origY + dy)));
        this.dragState.item.x = nx;
        this.dragState.item.y = ny;
        this.dragState.dom.style.left = `${nx}px`;
        this.dragState.dom.style.top = `${ny}px`;
      });

      window.addEventListener("pointerup", async () => {
        if (!this.dragState) return;
        const moved = this.dragState.moved;
        this.dragState = null;
        if (moved) {
          await this.persist();
        } else {
          this.canvasUndoStack.pop();
        }
      });
    }
  }

  window.DailyApp = DailyApp;
  window.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("app-root")) {
      const skin = document.documentElement.dataset.skin || CFG.defaultSkin;
      const requirePass = document.documentElement.dataset.passcode === "1";
      window.__APP__ = new DailyApp({ skinId: skin, requirePasscode: requirePass });
      window.__APP__.init();
    }
  });
})();
