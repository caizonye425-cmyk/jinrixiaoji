/**
 * 全局应用配置（改 name 一处即可全局生效）
 */
window.APP_CONFIG = {
  name: "今日小记",
  version: "1.1.0",
  tagline: "离线纯本地 · 打卡与日常手账",
  defaultSkin: "apple",
  skins: {
    apple: {
      id: "apple",
      label: "苹果极简",
      shortLabel: "石墨灰",
      badge: "引流免费 / ¥0.99",
      passcode: null,
      themeColor: "#F4F5F7",
      heroImg: "", // 苹果极简改用双环精密仪表，不用动物吉祥物
      heroAlt: "今日进度双环",
      greeting: "记录今天，也为明天留出节奏。",
      stickers: [
        { id: "st-dirty-solo", label: "冰 Dirty", src: "assets/stickers/heytea-dirty-solo.png" },
        { id: "st-pudding", label: "焦糖布丁", src: "assets/stickers/retro-pudding.png" },
        { id: "st-basque", label: "巴斯克", src: "assets/stickers/heytea-notebook.png" },
        { id: "st-stamp", label: "复古邮票", src: "assets/stickers/retro-stamp.png" },
        { id: "st-ribbon", label: "丝绸缎带", src: "assets/stickers/retro-ribbon.png" },
        { id: "st-jam", label: "草莓果酱", src: "assets/stickers/retro-jam.png" }
      ],
      papers: [
        { id: "clean-white", name: "极简纯白", bg: "#FFFFFF", pattern: "none" },
        { id: "dot-gray", name: "石墨点阵", bg: "#F7F8FA", pattern: "dots" },
        { id: "grid-fine", name: "细线方格", bg: "#FFFFFF", pattern: "grid" },
        { id: "warm-stone", name: "暖石灰纸", bg: "#F2F1EE", pattern: "lines" }
      ]
    },
    heytea: {
      id: "heytea",
      label: "喜茶风手绘",
      shortLabel: "DAYBOOK 纸感",
      badge: "口令款 · ¥3.99",
      passcode: "HEYTEA",
      themeColor: "#FAF6EE",
      heroImg: "assets/stickers/heytea-pencil-check.png",
      heroAlt: "铅笔推勾打卡插画",
      greeting: "一件一件来，把今天过得松弛有回响。",
      stickers: [
        { id: "st-pencil", label: "铅笔推勾", src: "assets/stickers/heytea-pencil-check.png" },
        { id: "st-dirty-solo", label: "单杯 Dirty", src: "assets/stickers/heytea-dirty-solo.png" },
        { id: "st-milktea", label: "石榴果茶", src: "assets/stickers/heytea-milktea.png" },
        { id: "st-basque", label: "巴斯克笔记", src: "assets/stickers/heytea-notebook.png" },
        { id: "st-pudding", label: "焦糖布丁", src: "assets/stickers/retro-pudding.png" },
        { id: "st-stamp", label: "复古邮票", src: "assets/stickers/retro-stamp.png" }
      ],
      papers: [
        { id: "cotton", name: "暖白棉纸", bg: "#FAF6EE", pattern: "dots" },
        { id: "kraft", name: "牛皮笔记", bg: "#F2E9DC", pattern: "lines" },
        { id: "cafe-grid", name: "咖啡方格", bg: "#FCFBF8", pattern: "grid" },
        { id: "blank-ivory", name: "留白素纸", bg: "#FFFDF9", pattern: "none" }
      ]
    },
    retro: {
      id: "retro",
      label: "复古甜美",
      shortLabel: "奶油梅红",
      badge: "口令款 · ¥3.99",
      passcode: "SWEET9",
      themeColor: "#FAF2E8",
      heroImg: "assets/stickers/retro-pudding.png",
      heroAlt: "午后焦糖布丁",
      greeting: "午后三点，把日常细碎收进温柔甜美里。",
      stickers: [
        { id: "st-pudding", label: "焦糖布丁", src: "assets/stickers/retro-pudding.png" },
        { id: "st-jam", label: "草莓果酱", src: "assets/stickers/retro-jam.png" },
        { id: "st-ribbon", label: "豆沙缎带", src: "assets/stickers/retro-ribbon.png" },
        { id: "st-stamp", label: "复古邮票", src: "assets/stickers/retro-stamp.png" },
        { id: "st-dirty-solo", label: "单杯 Dirty", src: "assets/stickers/heytea-dirty-solo.png" },
        { id: "st-milktea", label: "果茶冰饮", src: "assets/stickers/heytea-milktea.png" }
      ],
      papers: [
        { id: "cream-lace", name: "奶油信纸", bg: "#FFFBF5", pattern: "lines" },
        { id: "rose-dot", name: "豆沙点点", bg: "#FCF3F3", pattern: "dots" },
        { id: "caramel-grid", name: "焦糖格纹", bg: "#FAF2E6", pattern: "grid" },
        { id: "parchment", name: "复古象牙", bg: "#F7EFE3", pattern: "none" }
      ]
    },
    bear: {
      id: "bear",
      label: "轻松熊",
      shortLabel: "Rilakkuma",
      badge: "口令款",
      passcode: "BEAR9",
      themeColor: "#FCF6EC",
      heroImg: "assets/stickers/bear-hero.png",
      gateImg: "assets/stickers/bear-icon.png",
      gateAlt: "轻松熊和管家小鸡的草莓松饼杯",
      heroAlt: "轻松熊、牛奶熊和管家小鸡的松饼野餐",
      greeting: "慢悠悠打个勾，今天也要好好善待自己。",
      stickers: [
        { id: "st-bear-hero", label: "轻松熊的野餐", src: "assets/stickers/bear-hero.png" },
        { id: "st-bear-icon", label: "轻松熊松饼杯", src: "assets/stickers/bear-icon.png" },
        { id: "st-pudding", label: "焦糖布丁", src: "assets/stickers/retro-pudding.png" },
        { id: "st-dirty-solo", label: "单杯 Dirty", src: "assets/stickers/heytea-dirty-solo.png" },
        { id: "st-basque", label: "巴斯克笔记", src: "assets/stickers/heytea-notebook.png" },
        { id: "st-stamp", label: "复古邮票", src: "assets/stickers/retro-stamp.png" }
      ],
      papers: [
        { id: "honey-cream", name: "暖奶蜂蜜纸", bg: "#FFFDF7", pattern: "dots" },
        { id: "caramel-note", name: "焦糖横线纸", bg: "#FAF2E4", pattern: "lines" },
        { id: "waffle-grid", name: "松饼方格纸", bg: "#FFF9EE", pattern: "grid" },
        { id: "milk-plain", name: "温润奶油纸", bg: "#FCF6EC", pattern: "none" }
      ]
    },
    crayon: {
      id: "crayon",
      label: "蜡笔小新",
      shortLabel: "Crayon Shin-chan",
      badge: "口令款",
      passcode: "CRAYON9",
      themeColor: "#FFFDF3",
      heroImg: "assets/stickers/crayon-hero.png",
      gateImg: "assets/stickers/crayon-icon.png",
      gateAlt: "小新抱着小白和星星饼干",
      heroAlt: "小新和小白的巧克比时间",
      greeting: "像小朋友画画一样，高高兴兴记完今天！",
      stickers: [
        { id: "st-crayon-hero", label: "小新和小白", src: "assets/stickers/crayon-hero.png" },
        { id: "st-crayon-icon", label: "小新抱小白", src: "assets/stickers/crayon-icon.png" },
        { id: "st-milktea", label: "果茶冰饮", src: "assets/stickers/heytea-milktea.png" },
        { id: "st-jam", label: "草莓果酱", src: "assets/stickers/retro-jam.png" },
        { id: "st-pudding", label: "焦糖布丁", src: "assets/stickers/retro-pudding.png" },
        { id: "st-stamp", label: "手账邮票", src: "assets/stickers/retro-stamp.png" }
      ],
      papers: [
        { id: "crayon-butter", name: "奶黄绘本纸", bg: "#FFFDF3", pattern: "dots" },
        { id: "crayon-grid", name: "童趣方格纸", bg: "#FFFFFF", pattern: "grid" },
        { id: "crayon-lines", name: "作业本横线", bg: "#FFFDF6", pattern: "lines" },
        { id: "crayon-sky", name: "晴空浅蓝纸", bg: "#F4FAFE", pattern: "none" }
      ]
    }
  },
  defaultExpenseCategories: [
    "餐饮美食", "咖啡奶茶", "交通出行", "日用百货",
    "服饰美妆", "住房水电", "学习成长", "娱乐影音",
    "健康医疗", "人情礼物", "宠物花销", "其他杂项"
  ],
  expenseNatures: [
    { id: "必需", label: "必需" },
    { id: "改善", label: "改善" },
    { id: "娱乐", label: "娱乐" },
    { id: "冲动消费", label: "冲动消费" },
    { id: "社交", label: "社交" }
  ],
  diaryMoods: ["平静", "开心", "充实", "微醺", "疲惫", "期待"],
  countdownTypes: ["生日", "节日", "考试", "其他"]
};
