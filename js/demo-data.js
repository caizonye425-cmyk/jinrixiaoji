/**
 * 精致自然的中文示例数据（按打开当日动态生成，支持一键清空）
 */
window.DemoData = {
  dateStr(offsetDays = 0) {
    const d = new Date();
    d.setHours(12, 0, 0, 0);
    d.setDate(d.getDate() + offsetDays);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  },
  monthStr(offsetMonths = 0) {
    const d = new Date();
    d.setDate(15);
    d.setMonth(d.getMonth() + offsetMonths);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    return `${y}-${m}`;
  },
  create(skinId = "apple") {
    const today = this.dateStr(0);
    const skin = (window.APP_CONFIG && window.APP_CONFIG.skins[skinId]) || window.APP_CONFIG.skins.apple;
    const st = skin.stickers;
    const defaultPaper = skin.papers[0].id;

    // 1. 习惯与打卡记录（含柔和提示时间）
    const habits = [
      { id: "h1", title: "早起喝一杯温水", period: "上午", time: "07:30", note: "300ml 唤醒肠胃" },
      { id: "h2", title: "英语听力精听 20 分钟", period: "上午", time: "08:30", note: "播客或真题跟读" },
      { id: "h3", title: "整理今日 3 件核心待办", period: "上午", time: "09:15", note: "先做最重要的一件" },
      { id: "h4", title: "站立拉伸与肩颈放松", period: "下午", time: "14:30", note: "午后 10 分钟缓解久坐" },
      { id: "h5", title: "专注阅读 30 页非虚构", period: "下午", time: "16:30", note: "顺手摘录一句启发" },
      { id: "h6", title: "晚间散步或核心训练", period: "晚上", time: "20:30", note: "步数满 6000 步" },
      { id: "h7", title: "23:30 前放下手机入睡", period: "晚上", time: "23:00", note: "手机放书桌充电" }
    ];

    // 生成过去 20 天热力打卡记录 + 今日已打 4 项
    const habitLogs = {};
    const patterns = [
      ["h1", "h2", "h3", "h4", "h5", "h6", "h7"],
      ["h1", "h2", "h3", "h5", "h6"],
      ["h1", "h3", "h4", "h5", "h6", "h7"],
      ["h1", "h2", "h4", "h6"],
      ["h1", "h2", "h3", "h4", "h5", "h6", "h7"],
      ["h1", "h2", "h3", "h7"]
    ];
    for (let i = 1; i <= 22; i++) {
      if (i === 5 || i === 14) continue;
      habitLogs[this.dateStr(-i)] = patterns[i % patterns.length].slice();
    }
    habitLogs[today] = ["h1", "h2", "h3", "h4"];

    // 2. 番茄钟数据
    const pomodoro = {
      focusMin: 25,
      breakMin: 5,
      todayDate: today,
      todayCount: 2,
      todayMinutes: 50,
      totalCount: 18,
      totalMinutes: 485,
      history: [
        { id: "p1", date: today, label: "深度整理方案", minutes: 25, time: "10:15" },
        { id: "p2", date: today, label: "阅读与笔记", minutes: 25, time: "14:40" },
        { id: "p3", date: this.dateStr(-1), label: "复盘本周进度", minutes: 45, time: "16:20" }
      ]
    };

    // 3. 记账数据（覆盖近 6 个月，支持环形图与 12 月柱状图）
    const categories = window.APP_CONFIG.defaultExpenseCategories.slice();
    const m0 = this.monthStr(0);
    const m1 = this.monthStr(-1);
    const m2 = this.monthStr(-2);
    const m3 = this.monthStr(-3);
    const m4 = this.monthStr(-4);
    const m5 = this.monthStr(-5);
    const expenses = [
      { id: "e1", amount: 32, category: "咖啡奶茶", nature: "改善", note: "冰燕麦拿铁 + 可颂", date: today },
      { id: "e2", amount: 46, category: "餐饮美食", nature: "必需", note: "牛油果能量碗午餐", date: today },
      { id: "e3", amount: 18, category: "交通出行", nature: "必需", note: "地铁通勤往返", date: this.dateStr(-1) },
      { id: "e4", amount: 128, category: "日用百货", nature: "必需", note: "香氛洗手液与抽纸补货", date: this.dateStr(-2) },
      { id: "e5", amount: 89, category: "学习成长", nature: "改善", note: "纸质设计书两本", date: this.dateStr(-3) },
      { id: "e6", amount: 168, category: "服饰美妆", nature: "冲动消费", note: "针织开衫限时折扣", date: this.dateStr(-4) },
      { id: "e7", amount: 156, category: "餐饮美食", nature: "社交", note: "和老友晚间小聚", date: this.dateStr(-6) },
      { id: "e8", amount: 68, category: "娱乐影音", nature: "娱乐", note: "周末独立电影票", date: this.dateStr(-8) },
      { id: "e9", amount: 420, category: "住房水电", nature: "必需", note: "本月电费与宽带", date: `${m0}-02` },
      { id: "e10", amount: 1860, category: "餐饮美食", nature: "必需", note: "上月餐饮与日常采购", date: `${m1}-18` },
      { id: "e11", amount: 540, category: "学习成长", nature: "改善", note: "专业课程与书单", date: `${m1}-09` },
      { id: "e12", amount: 2150, category: "日用百货", nature: "改善", note: "换季家居小物与日用", date: `${m2}-15` },
      { id: "e13", amount: 1690, category: "餐饮美食", nature: "必需", note: "月度餐饮汇总", date: `${m3}-12` },
      { id: "e14", amount: 2420, category: "服饰美妆", nature: "娱乐", note: "换季外套与短途出行", date: `${m4}-20` },
      { id: "e15", amount: 1580, category: "餐饮美食", nature: "必需", note: "日常伙食与通勤", date: `${m5}-14` }
    ];

    // 4. 美食日记
    const foods = [
      {
        id: "f1",
        date: today,
        meal: "早餐",
        name: "牛油果溏心蛋酸种吐司 + 冰燕麦拿铁",
        calories: 520,
        note: "清晨窗边阳光很好，咖啡油脂香浓",
        photo: "assets/stickers/demo-food-brunch.jpg"
      },
      {
        id: "f2",
        date: today,
        meal: "午餐",
        name: "照烧鸡腿杂粮饭配烤西兰花",
        calories: 640,
        note: "少酱微甜，蛋白质很足",
        photo: ""
      },
      {
        id: "f3",
        date: this.dateStr(-1),
        meal: "晚餐",
        name: "番茄菌菇肥牛暖锅",
        calories: 590,
        note: "微凉的傍晚喝热汤很舒服",
        photo: ""
      },
      {
        id: "f4",
        date: this.dateStr(-2),
        meal: "加餐",
        name: "焦糖布丁与手冲浅烘耶加",
        calories: 360,
        note: "下午三点给自己放个小假",
        photo: ""
      },
      {
        id: "f5",
        date: this.dateStr(-3),
        meal: "午餐",
        name: "烟熏三文鱼贝果三明治",
        calories: 510,
        note: "烤得外脆内韧",
        photo: ""
      }
    ];

    // 5. 日记
    const diaries = [
      {
        id: "d1",
        date: today,
        title: "把节奏调慢半拍的一天",
        mood: "充实",
        content: "上午一口气清掉了三件拖了两天的琐事，中午顺路买了杯冰燕麦拿铁。发现把目标拆小之后，推进起来几乎没有阻力，晚上准备早点泡脚看书。",
        photo: "assets/stickers/demo-food-brunch.jpg"
      },
      {
        id: "d2",
        date: this.dateStr(-2),
        title: "窗边阳光与焦糖布丁",
        mood: "开心",
        content: "午后三点去巷口小店坐了一小时，点了招牌焦糖布丁。手机开了勿扰模式，专心把下个月的计划列在纸上，心里一下子敞亮很多。",
        photo: ""
      },
      {
        id: "d3",
        date: this.dateStr(-5),
        title: "周日大扫除与断舍离",
        mood: "平静",
        content: "清理了书桌抽屉和闲置旧书，桌面只留下台灯、笔记本和水杯。空间变清爽之后，注意力也跟着稳了下来。",
        photo: ""
      }
    ];

    // 6. 自由手账画布（贴入本皮肤专属透明插画贴纸 + 模拟咖啡小票）
    const journalPages = [
      {
        id: "jp1",
        title: "今日灵感手账",
        date: today,
        paper: defaultPaper,
        elements: [
          {
            id: "el1",
            type: "sticker",
            src: st[0].src,
            label: st[0].label,
            x: 22,
            y: 28,
            scale: 1,
            rotate: -3,
            w: skinId === "heytea" ? 150 : 126
          },
          {
            id: "el2",
            type: "text",
            text: "慢慢走，把每一个今天都过得有回响。",
            x: 172,
            y: 44,
            scale: 1,
            rotate: 2,
            w: 158
          },
          {
            id: "el3",
            type: "receipt",
            shop: `${window.APP_CONFIG.name} · 午后茶室`,
            date: today,
            items: [
              { name: "冰燕麦拿铁 (少冰)", price: "26.00" },
              { name: "海盐黄油卷", price: "18.00" },
              { name: "专注好心情", price: "0.00" }
            ],
            total: "44.00",
            note: "THANK YOU · 记得喝水",
            x: 26,
            y: 176,
            scale: 0.96,
            rotate: -2,
            w: 178
          },
          {
            id: "el4",
            type: "sticker",
            src: st[1] ? st[1].src : st[0].src,
            label: st[1] ? st[1].label : st[0].label,
            x: 214,
            y: 198,
            scale: 0.96,
            rotate: 5,
            w: 124
          }
        ]
      },
      {
        id: "jp2",
        title: "周末散步收藏夹",
        date: this.dateStr(-2),
        paper: skin.papers[1] ? skin.papers[1].id : defaultPaper,
        elements: [
          {
            id: "el5",
            type: "sticker",
            src: st[1] ? st[1].src : st[0].src,
            label: st[1] ? st[1].label : st[0].label,
            x: 105,
            y: 52,
            scale: 1.05,
            rotate: -3,
            w: 148
          },
          {
            id: "el6",
            type: "text",
            text: "周末清单：逛独立书店 · 拍一张落日 · 吃一碗热汤面",
            x: 42,
            y: 230,
            scale: 1,
            rotate: 0,
            w: 250
          }
        ]
      }
    ];

    // 7. 计划拆解
    const plans = [
      {
        id: "pl1",
        title: "整理个人作品集与简历升级",
        deadline: this.dateStr(14),
        steps: [
          { id: "s1", text: "挑选 3 个代表项目并整理前后对比", done: true },
          { id: "s2", text: "撰写每页核心数据成果与复盘", done: true },
          { id: "s3", text: "统一排版间距并在手机端预览核对", done: false },
          { id: "s4", text: "导出高清 PDF 并请两位朋友提意见", done: false }
        ]
      },
      {
        id: "pl2",
        title: "30 天规律早睡与体态改善",
        deadline: this.dateStr(28),
        steps: [
          { id: "s5", text: "晚间 22:30 后开启手机勿扰与灰度模式", done: true },
          { id: "s6", text: "每周完成 3 次 20 分钟肩背拉伸", done: false },
          { id: "s7", text: "连续 14 天记录清晨精力评分", done: false }
        ]
      }
    ];

    // 8. 倒数日（覆盖本周 / 本月 / 更远 + 1条已过正数纪念日）
    const countdowns = [
      { id: "c1", title: "闺蜜生日晚餐", date: this.dateStr(4), type: "生日", note: "提前订好鲜花与奶油蛋糕" },
      { id: "c2", title: "月底技能考核提交", date: this.dateStr(16), type: "考试", note: "提前两天完成最终检查" },
      { id: "c3", title: "春季京都/大理短途旅行", date: this.dateStr(58), type: "节日", note: "订早鸟机票与民宿" },
      { id: "c4", title: "开始坚持日常记录", date: this.dateStr(-42), type: "其他", note: "已走过这么多认真生活的日子" }
    ];

    return {
      schemaVersion: 1,
      isDemoSeeded: true,
      lastOpenDate: today,
      habits,
      habitLogs,
      pomodoro,
      expenseBudget: 3200,
      expenseCategories: categories,
      expenses,
      foods,
      diaries,
      journalPages,
      plans,
      countdowns,
      security: {
        appPin: "",
        diaryPin: ""
      }
    };
  },
  createEmpty(skinId = "apple") {
    const today = this.dateStr(0);
    const skin = (window.APP_CONFIG && window.APP_CONFIG.skins[skinId]) || window.APP_CONFIG.skins.apple;
    return {
      schemaVersion: 1,
      isDemoSeeded: false,
      lastOpenDate: today,
      habits: [],
      habitLogs: {},
      pomodoro: {
        focusMin: 25,
        breakMin: 5,
        todayDate: today,
        todayCount: 0,
        todayMinutes: 0,
        totalCount: 0,
        totalMinutes: 0,
        history: []
      },
      expenseBudget: 3000,
      expenseCategories: window.APP_CONFIG.defaultExpenseCategories.slice(),
      expenses: [],
      foods: [],
      diaries: [],
      journalPages: [
        {
          id: "jp-init",
          title: "我的第一页手账",
          date: today,
          paper: skin.papers[0].id,
          elements: []
        }
      ],
      plans: [],
      countdowns: [],
      security: {
        appPin: "",
        diaryPin: ""
      }
    };
  }
};
