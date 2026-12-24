/**
 * 本地持久化存储引擎：IndexedDB 为主 + localStorage 兜底
 * 支持自动跨天归零打卡、全量 JSON 导出/导入、口令持久化记忆
 */
window.LocalStore = {
  DB_NAME: "jinrixiaoji_pwa_db",
  STORE_NAME: "kv",
  DATA_KEY: "app_state_v1",
  LS_KEY: "jinrixiaoji_state_v1",
  UNLOCK_PREFIX: "jinrixiaoji_unlock_",
  dbPromise: null,

  openDB() {
    if (this.dbPromise) return this.dbPromise;
    this.dbPromise = new Promise((resolve) => {
      if (!window.indexedDB) {
        resolve(null);
        return;
      }
      try {
        const req = indexedDB.open(this.DB_NAME, 1);
        req.onupgradeneeded = (e) => {
          const db = e.target.result;
          if (!db.objectStoreNames.contains(this.STORE_NAME)) {
            db.createObjectStore(this.STORE_NAME);
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch (err) {
        resolve(null);
      }
    });
    return this.dbPromise;
  },

  async idbGet(key) {
    const db = await this.openDB();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(this.STORE_NAME, "readonly");
        const req = tx.objectStore(this.STORE_NAME).get(key);
        req.onsuccess = () => resolve(req.result ?? null);
        req.onerror = () => resolve(null);
      } catch (e) {
        resolve(null);
      }
    });
  },

  async idbSet(key, val) {
    const db = await this.openDB();
    if (!db) return false;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(this.STORE_NAME, "readwrite");
        tx.objectStore(this.STORE_NAME).put(val, key);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      } catch (e) {
        resolve(false);
      }
    });
  },

  async loadState(skinId) {
    const idbKey = `${this.DATA_KEY}_${skinId || "apple"}`;
    const lsKey = `${this.LS_KEY}_${skinId || "apple"}`;
    let data = await this.idbGet(idbKey);
    if (!data) {
      try {
        const raw = localStorage.getItem(lsKey);
        if (raw) data = JSON.parse(raw);
      } catch (e) {}
    }
    if (!data || typeof data !== "object" || !Array.isArray(data.habits)) {
      data = window.DemoData.createEmpty(skinId);
      await this.saveState(data, skinId);
    } else {
      data = this.normalizeAndRollover(data, skinId);
      await this.saveState(data, skinId);
    }
    return data;
  },

  normalizeAndRollover(data, skinId) {
    const today = window.DemoData.dateStr(0);
    if (!data.habitLogs) data.habitLogs = {};
    if (!Array.isArray(data.habitLogs[today])) {
      // 跨天自动为今日创建空勾选记录，保留全部历史记录
      data.habitLogs[today] = [];
    }
    data.lastOpenDate = today;

    if (!data.pomodoro) {
      data.pomodoro = { focusMin: 25, breakMin: 5, todayDate: today, todayCount: 0, todayMinutes: 0, totalCount: 0, totalMinutes: 0, history: [] };
    } else if (data.pomodoro.todayDate !== today) {
      data.pomodoro.todayDate = today;
      data.pomodoro.todayCount = 0;
      data.pomodoro.todayMinutes = 0;
    }

    if (!Array.isArray(data.expenseCategories) || data.expenseCategories.length === 0) {
      data.expenseCategories = window.APP_CONFIG.defaultExpenseCategories.slice();
    }
    if (!Array.isArray(data.expenses)) data.expenses = [];
    if (!Array.isArray(data.foods)) data.foods = [];
    if (!Array.isArray(data.diaries)) data.diaries = [];
    if (!Array.isArray(data.plans)) data.plans = [];
    if (!Array.isArray(data.countdowns)) data.countdowns = [];
    if (!Array.isArray(data.journalPages) || data.journalPages.length === 0) {
      const skin = window.APP_CONFIG.skins[skinId] || window.APP_CONFIG.skins.apple;
      data.journalPages = [{ id: "jp-init", title: "今日手账", date: today, paper: skin.papers[0].id, elements: [] }];
    }
    if (!data.security) data.security = { appPin: "", diaryPin: "" };
    return data;
  },

  async saveState(state, skinId) {
    const sk = skinId || document.documentElement.dataset.skin || "apple";
    const idbKey = `${this.DATA_KEY}_${sk}`;
    const lsKey = `${this.LS_KEY}_${sk}`;
    const clone = JSON.parse(JSON.stringify(state));
    await this.idbSet(idbKey, clone);
    try {
      localStorage.setItem(lsKey, JSON.stringify(clone));
    } catch (e) {
      // 当照片较多超过 localStorage 限额时，IndexedDB 仍完整保存
    }
  },

  isSkinUnlocked(skinId) {
    try {
      return localStorage.getItem(this.UNLOCK_PREFIX + skinId) === "1";
    } catch (e) {
      return false;
    }
  },

  async markSkinUnlocked(skinId) {
    try {
      localStorage.setItem(this.UNLOCK_PREFIX + skinId, "1");
    } catch (e) {}
    await this.idbSet(this.UNLOCK_PREFIX + skinId, "1");
  },

  async checkSkinUnlocked(skinId) {
    if (this.isSkinUnlocked(skinId)) return true;
    const v = await this.idbGet(this.UNLOCK_PREFIX + skinId);
    if (v === "1") {
      try { localStorage.setItem(this.UNLOCK_PREFIX + skinId, "1"); } catch (e) {}
      return true;
    }
    return false;
  },

  exportJSON(state) {
    const appName = (window.APP_CONFIG && window.APP_CONFIG.name) || "今日小记";
    const today = window.DemoData.dateStr(0);
    const payload = {
      app: appName,
      version: window.APP_CONFIG.version,
      exportedAt: new Date().toISOString(),
      data: state
    };
    const text = JSON.stringify(payload, null, 2);
    const blob = new Blob([text], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${appName}-全量备份-${today}.json`;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 200);
    return { filename: a.download, size: text.length };
  },

  validateImport(text) {
    const parsed = JSON.parse(text);
    const candidate = parsed && parsed.data && Array.isArray(parsed.data.habits) ? parsed.data : parsed;
    if (!candidate || !Array.isArray(candidate.habits)) {
      throw new Error("备份文件格式不正确，请选择本应用导出的 JSON 备份文件。");
    }
    return candidate;
  }
};
