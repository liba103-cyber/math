/* 二年级 每个知识点的「玩一玩」互动配置 */
window.G1PLAY_CFG = {
  /* ================= 二年级上册 ================= */
  "s1u0-0": { eng: "numberLine", mode: "row", from: 0, to: 10, blanks: [2, 6], prompt: "尺子上的刻度：0、1、2…… 把缺的刻度填上（单位：厘米）" },
  "s1u0-1": { eng: "eqBuilder", prompt: "1 米 = 多少厘米？把等式拼完整", tokens: ["1", "米", "=", "100", "厘米", "10"], answer: ["1", "米", "=", "100", "厘米"] },
  "s1u0-2": {
    eng: "sortBins", prompt: "先点图形，再点它是“线段”还是“不是线段”",
    bins: [{ id: "yes", label: "线段" }, { id: "no", label: "不是线段" }],
    items: [{ id: "l1", s: "line", bin: "yes" }, { id: "c1", s: "curve", bin: "no" }, { id: "l2", s: "line", bin: "yes" }, { id: "c2", s: "curve", bin: "no" }, { id: "l3", s: "line", bin: "yes" }]
  },
  "s1u1-0": { eng: "eqBuilder", prompt: "24 + 35 = ? 把算式拼完整", tokens: ["24", "35", "59", "69", "+", "−", "="], answer: ["24", "+", "35", "=", "59"] },
  "s1u1-1": { eng: "eqBuilder", prompt: "52 − 27 = ? 把算式拼完整", tokens: ["52", "27", "25", "79", "+", "−", "="], answer: ["52", "−", "27", "=", "25"] },
  "s1u1-2": { eng: "eqBuilder", prompt: "28 + 15 − 9 = ? 连加连减，把算式拼完整", tokens: ["28", "15", "9", "34", "43", "+", "−", "="], answer: ["28", "+", "15", "−", "9", "=", "34"] },
  "s1u1-3": { eng: "eqBuilder", prompt: "小明有 15 张邮票，小红比小明多 8 张，小红有几张？", tokens: ["15", "8", "23", "7", "+", "−", "="], answer: ["15", "+", "8", "=", "23"] },
  "s1u1-4": { eng: "eqBuilder", prompt: "47 + 28 = ? 把算式拼完整", tokens: ["47", "28", "75", "65", "+", "−", "="], answer: ["47", "+", "28", "=", "75"] },

  "s1u2-0": {
    eng: "sortBins", prompt: "把直角送进“直角”筐，其它的送进“不是直角”筐",
    bins: [{ id: "yes", label: "直角" }, { id: "no", label: "不是直角" }],
    items: [{ id: "a1", s: "angleR", bin: "yes" }, { id: "a2", s: "angleA", bin: "no" }, { id: "a3", s: "angleR", bin: "yes" }, { id: "a4", s: "angleO", bin: "no" }, { id: "a5", s: "angleA", bin: "no" }]
  },
  "s1u2-1": {
    eng: "sortBins", prompt: "给角找家：先点角，再点它是锐角、直角还是钝角",
    bins: [{ id: "acute", label: "锐角" }, { id: "right", label: "直角" }, { id: "obtuse", label: "钝角" }],
    items: [{ id: "a1", s: "angleA", bin: "acute" }, { id: "a2", s: "angleR", bin: "right" }, { id: "a3", s: "angleO", bin: "obtuse" }, { id: "a4", s: "angleA", bin: "acute" }, { id: "a5", s: "angleR", bin: "right" }, { id: "a6", s: "angleO", bin: "obtuse" }]
  },

  "s1u3-0": { eng: "eqBuilder", prompt: "4 + 4 + 4 = 12，写成乘法算式：4 × 3 = 12，把算式拼完整", tokens: ["4", "3", "12", "×", "=", "+"], answer: ["4", "×", "3", "=", "12"] },
  "s1u3-1": { eng: "eqBuilder", prompt: "3 × 4 = ? 把算式拼完整", tokens: ["3", "4", "12", "7", "×", "+", "="], answer: ["3", "×", "4", "=", "12"] },
  "s1u3-2": { eng: "eqBuilder", prompt: "每盘放 4 个苹果，3 盘一共多少个？把算式拼出来", tokens: ["4", "3", "12", "7", "×", "+", "="], answer: ["4", "×", "3", "=", "12"] },

  "s1u4-0": {
    eng: "sortBins", prompt: "从上面看、从侧面看，这些圆柱和正方体看到的是“圆”还是“正方形”？",
    bins: [{ id: "circle", label: "看到圆" }, { id: "square", label: "看到正方形" }],
    items: [
      { id: "i1", text: "从上面看圆柱", bin: "circle" }, { id: "i2", text: "从侧面看正方体", bin: "square" },
      { id: "i3", text: "从上面看正方体", bin: "square" }, { id: "i4", text: "从前面看球", bin: "circle" }
    ]
  },

  "s1u5-0": { eng: "eqBuilder", prompt: "7 × 8 = ? 把算式拼完整", tokens: ["7", "8", "56", "54", "×", "+", "="], answer: ["7", "×", "8", "=", "56"] },
  "s1u5-1": { eng: "eqBuilder", prompt: "8 × 6 = ? 把算式拼完整", tokens: ["8", "6", "48", "42", "×", "+", "="], answer: ["8", "×", "6", "=", "48"] },
  "s1u5-2": { eng: "eqBuilder", prompt: "9 × 7 = ? 把算式拼完整", tokens: ["9", "7", "63", "56", "×", "+", "="], answer: ["9", "×", "7", "=", "63"] },
  "s1u5-3": { eng: "eqBuilder", prompt: "4 × 5 + 3 = ? 先算乘法，再算加法，把算式拼完整", tokens: ["4", "5", "3", "23", "×", "+", "="], answer: ["4", "×", "5", "+", "3", "=", "23"] },

  "s1u6-0": { eng: "eqBuilder", prompt: "1 时 = 多少分？把等式拼完整", tokens: ["1", "时", "=", "60", "分", "100"], answer: ["1", "时", "=", "60", "分"] },
  "s1u6-1": { eng: "eqBuilder", prompt: "从 7 时到 9 时，经过几小时？把算式拼出来", tokens: ["9", "7", "2", "−", "+", "="], answer: ["9", "−", "7", "=", "2"] },

  "s1u7-0": {
    eng: "sortBins", prompt: "用 1、2 组成两位数（数字不重复），哪些可以？哪些不行？",
    bins: [{ id: "ok", label: "可以" }, { id: "no", label: "不行" }],
    items: [{ id: "i1", text: "12", bin: "ok" }, { id: "i2", text: "21", bin: "ok" }, { id: "i3", text: "11", bin: "no" }, { id: "i4", text: "22", bin: "no" }, { id: "i5", text: "1", bin: "no" }]
  },
  "s1u7-1": {
    eng: "sortBins", prompt: "哪些和顺序无关（组合）？哪些和顺序有关（排列）？",
    bins: [{ id: "combo", label: "和顺序无关" }, { id: "perm", label: "和顺序有关" }],
    items: [{ id: "i1", text: "3 人每两人握手一次", bin: "combo" }, { id: "i2", text: "3 人排成一排照相", bin: "perm" }, { id: "i3", text: "从 3 人中选 2 人", bin: "combo" }, { id: "i4", text: "用 1、2 组两位数", bin: "perm" }]
  },

  "s1u8-0": { eng: "eqBuilder", prompt: "45 + 28 = ? 把算式拼完整", tokens: ["45", "28", "73", "63", "+", "−", "="], answer: ["45", "+", "28", "=", "73"] },
  "s1u8-1": { eng: "numberLine", mode: "row", from: 0, to: 12, blanks: [4, 9], prompt: "钟面上的数：0、1、2……12 把缺的数填上" },
  "s1u8-2": { eng: "eqBuilder", prompt: "54 + 38 = ? 把算式拼完整", tokens: ["54", "38", "92", "82", "+", "−", "="], answer: ["54", "+", "38", "=", "92"] },

  /* ================= 二年级下册 ================= */
  "s2u0-0": { eng: "eqBuilder", prompt: "一个“正”字表示 5 人，3 个“正”字表示多少人？把算式拼出来", tokens: ["3", "5", "15", "8", "×", "+", "="], answer: ["3", "×", "5", "=", "15"] },

  "s2u1-0": { eng: "eqBuilder", prompt: "把 6 个苹果平均分成 2 份，每份几个？把算式拼出来", tokens: ["6", "2", "3", "12", "÷", "−", "="], answer: ["6", "÷", "2", "=", "3"] },
  "s2u1-1": { eng: "eqBuilder", prompt: "12 ÷ 3 = ? 把算式拼完整", tokens: ["12", "3", "4", "9", "÷", "−", "="], answer: ["12", "÷", "3", "=", "4"] },
  "s2u1-2": { eng: "eqBuilder", prompt: "24 ÷ 4 = ? 把算式拼完整", tokens: ["24", "4", "6", "20", "÷", "−", "="], answer: ["24", "÷", "4", "=", "6"] },
  "s2u1-3": { eng: "eqBuilder", prompt: "15 只小鸡平均放到 3 个笼子里，每个笼子几只？", tokens: ["15", "3", "5", "12", "÷", "−", "="], answer: ["15", "÷", "3", "=", "5"] },

  "s2u2-0": {
    eng: "sortBins", prompt: "哪些图形是轴对称图形？先点图形，再点筐",
    bins: [{ id: "yes", label: "轴对称图形" }, { id: "no", label: "不是" }],
    items: [{ id: "i1", s: "square", bin: "yes" }, { id: "i2", s: "circle", bin: "yes" }, { id: "i3", s: "rect", bin: "yes" }, { id: "i4", s: "parallelogram", bin: "no" }, { id: "i5", s: "circle", bin: "yes" }]
  },
  "s2u2-1": {
    eng: "sortBins", prompt: "这些是平移还是旋转？",
    bins: [{ id: "move", label: "平移" }, { id: "turn", label: "旋转" }],
    items: [{ id: "i1", text: "电梯上下", bin: "move" }, { id: "i2", text: "风车转动", bin: "turn" }, { id: "i3", text: "推拉窗户", bin: "move" }, { id: "i4", text: "钟表指针转动", bin: "turn" }, { id: "i5", text: "推拉抽屉", bin: "move" }]
  },

  "s2u3-0": { eng: "eqBuilder", prompt: "56 ÷ 7 = ? 把算式拼完整", tokens: ["56", "7", "8", "63", "÷", "−", "="], answer: ["56", "÷", "7", "=", "8"] },
  "s2u3-1": { eng: "eqBuilder", prompt: "42 个桃子平均分给 7 只小猴，每只几个？", tokens: ["42", "7", "6", "35", "÷", "−", "="], answer: ["42", "÷", "7", "=", "6"] },

  "s2u4-0": { eng: "eqBuilder", prompt: "24 + 16 − 20 = ? 从左往右算，把算式拼完整", tokens: ["24", "16", "20", "+", "−", "="], answer: ["24", "+", "16", "−", "20", "=", "20"] },
  "s2u4-1": { eng: "eqBuilder", prompt: "12 + 8 × 3 = ? 先算乘法，把算式拼完整", tokens: ["12", "8", "3", "36", "×", "+", "="], answer: ["12", "+", "8", "×", "3", "=", "36"] },
  "s2u4-2": { eng: "eqBuilder", prompt: "(12 + 8) ÷ 5 = ? 先算小括号里的，把算式拼完整", tokens: ["(", ")", "12", "8", "5", "4", "÷", "+", "="], answer: ["(", "12", "+", "8", ")", "÷", "5", "=", "4"] },
  "s2u4-3": { eng: "eqBuilder", prompt: "40 元买了 6 本 5 元的书，还剩多少元？把算式拼出来", tokens: ["40", "6", "5", "10", "−", "×", "="], answer: ["40", "−", "6", "×", "5", "=", "10"] },

  "s2u5-0": { eng: "eqBuilder", prompt: "17 ÷ 5 = 3 …… 2，把算式拼完整", tokens: ["17", "5", "3", "2", "÷", "=", "……"], answer: ["17", "÷", "5", "=", "3", "……", "2"] },
  "s2u5-1": { eng: "eqBuilder", prompt: "23 ÷ 5 = 4 …… 3，把算式拼完整", tokens: ["23", "5", "4", "3", "÷", "=", "……"], answer: ["23", "÷", "5", "=", "4", "……", "3"] },
  "s2u5-2": { eng: "eqBuilder", prompt: "26 ÷ 5 = 4 …… 1，至少要租 4 + 1 = 5 条船。把算式拼出来", tokens: ["4", "1", "5", "+", "−", "="], answer: ["4", "+", "1", "=", "5"] },

  "s2u6-0": { eng: "eqBuilder", prompt: "326 = 300 + 20 + 6，把等式拼完整", tokens: ["326", "300", "20", "6", "=", "+"], answer: ["326", "=", "300", "+", "20", "+", "6"] },
  "s2u6-1": { eng: "eqBuilder", prompt: "8320 = 8000 + 300 + 20，把等式拼完整", tokens: ["8320", "8000", "300", "20", "=", "+"], answer: ["8320", "=", "8000", "+", "300", "+", "20"] },
  "s2u6-2": { eng: "compareGroups", asNumber: true, a: { n: 2998 }, b: { n: 3000 }, prompt: "2998 和 3000，哪个大？选一个符号" },
  "s2u6-3": { eng: "eqBuilder", prompt: "1200 + 800 = ? 把算式拼完整", tokens: ["1200", "800", "2000", "400", "+", "−", "="], answer: ["1200", "+", "800", "=", "2000"] },
  "s2u6-4": { eng: "eqBuilder", prompt: "600 + 700 = ? 把算式拼完整", tokens: ["600", "700", "1300", "100", "+", "−", "="], answer: ["600", "+", "700", "=", "1300"] },

  "s2u7-0": { eng: "eqBuilder", prompt: "1 千克 = 多少克？把等式拼完整", tokens: ["1", "千克", "=", "1000", "克", "100"], answer: ["1", "千克", "=", "1000", "克"] },
  "s2u7-1": { eng: "eqBuilder", prompt: "2 千克 300 克 = 2300 克，把等式拼完整", tokens: ["2", "千克", "300", "克", "2300", "="], answer: ["2", "千克", "300", "克", "=", "2300", "克"] },

  "s2u8-0": { eng: "lineUp", n: 4, k: 2, from: "front", icons: ["rabbit", "cat", "fish", "chick"], prompt: "小推理：从前往后数，点一点第 2 个小动物" },

  "s2u9-0": { eng: "eqBuilder", prompt: "45 ÷ 9 = ? 把算式拼完整", tokens: ["45", "9", "5", "36", "÷", "−", "="], answer: ["45", "÷", "9", "=", "5"] },
  "s2u9-1": {
    eng: "sortBins", prompt: "复习：这些是平移还是旋转？",
    bins: [{ id: "move", label: "平移" }, { id: "turn", label: "旋转" }],
    items: [{ id: "i1", text: "电梯上下", bin: "move" }, { id: "i2", text: "风车转动", bin: "turn" }, { id: "i3", text: "推拉窗户", bin: "move" }, { id: "i4", text: "钟表指针转动", bin: "turn" }]
  },
  "s2u9-2": { eng: "eqBuilder", prompt: "23 ÷ 4 = 5 …… 3，把算式拼完整", tokens: ["23", "4", "5", "3", "÷", "=", "……"], answer: ["23", "÷", "4", "=", "5", "……", "3"] }
};