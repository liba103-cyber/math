/* 五年级 每个知识点的「玩一玩」互动配置 */
window.G1PLAY_CFG = {
  /* ================= 五年级上册 ================= */
  "s1u0-0": { eng: "eqBuilder", prompt: "0.8 × 3 = ? 先按 8×3 算，再点小数点", tokens: ["0.8", "3", "2.4", "2.5", "×", "+", "="], answer: ["0.8", "×", "3", "=", "2.4"] },
  "s1u0-1": { eng: "eqBuilder", prompt: "0.3 × 0.4 = ? 把算式拼完整", tokens: ["0.3", "0.4", "0.12", "0.7", "×", "+", "="], answer: ["0.3", "×", "0.4", "=", "0.12"] },
  "s1u0-2": {
    eng: "sortBins", prompt: "下面各题的结果保留一位小数后，约是 7.9 还是 7.8？",
    bins: [{ id: "a", label: "约 7.9" }, { id: "b", label: "约 7.8" }],
    items: [{ id: "i1", text: "3.14 × 2.5 = 7.85", bin: "a" }, { id: "i2", text: "2.6 × 3 = 7.8", bin: "b" }, { id: "i3", text: "3.1 × 2.5 = 7.75", bin: "b" }, { id: "i4", text: "1.58 × 5 = 7.9", bin: "a" }]
  },
  "s1u0-3": { eng: "eqBuilder", prompt: "0.25 × 4 = ? 把算式拼完整", tokens: ["0.25", "4", "1", "0.1", "×", "+", "="], answer: ["0.25", "×", "4", "=", "1"] },
  "s1u1-0": { eng: "eqBuilder", prompt: "第 3 列第 4 行记作数对（3，4），把数对拼出来", tokens: ["(", ")", "3", "4", ",", "5"], answer: ["(", "3", ",", "4", ")"] },
  "s1u1-1": { eng: "eqBuilder", prompt: "第 5 列第 2 行用数对表示，把数对拼出来", tokens: ["(", ")", "5", "2", ",", "3"], answer: ["(", "5", ",", "2", ")"] },
  "s1u2-0": { eng: "eqBuilder", prompt: "7.2 ÷ 3 = ? 把算式拼完整", tokens: ["7.2", "3", "2.4", "24", "÷", "−", "="], answer: ["7.2", "÷", "3", "=", "2.4"] },
  "s1u2-1": { eng: "eqBuilder", prompt: "0.96 ÷ 0.3 = ? 把除数变成 3 再算", tokens: ["0.96", "0.3", "3.2", "32", "÷", "−", "="], answer: ["0.96", "÷", "0.3", "=", "3.2"] },
  "s1u2-2": { eng: "eqBuilder", prompt: "1 ÷ 3 保留两位小数约是多少？把式子拼出来", tokens: ["1", "3", "0.33", "0.34", "÷", "≈"], answer: ["1", "÷", "3", "≈", "0.33"] },
  "s1u2-3": {
    eng: "sortBins", prompt: "解决问题时用“进一法”还是“去尾法”？",
    bins: [{ id: "up", label: "进一法" }, { id: "down", label: "去尾法" }],
    items: [
      { id: "i1", text: "把油装进瓶子，至少需要几个瓶子", bin: "up" }, { id: "i2", text: "用布做衣服，最多能做几套", bin: "down" },
      { id: "i3", text: "租车出行，至少需要几辆车", bin: "up" }, { id: "i4", text: "买书，最多能买几本", bin: "down" }
    ]
  },
  "s1u2-4": {
    eng: "sortBins", prompt: "用计算器算一算：哪些除法算式的商是循环小数？",
    bins: [{ id: "yes", label: "循环小数" }, { id: "no", label: "不是循环小数" }],
    items: [{ id: "i1", text: "1 ÷ 3", bin: "yes" }, { id: "i2", text: "1 ÷ 2", bin: "no" }, { id: "i3", text: "1 ÷ 6", bin: "yes" }, { id: "i4", text: "3 ÷ 4", bin: "no" }]
  },
  "s1u3-0": {
    eng: "sortBins", prompt: "这些事件是“一定”“可能”还是“不可能”发生？",
    bins: [{ id: "must", label: "一定" }, { id: "maybe", label: "可能" }, { id: "never", label: "不可能" }],
    items: [
      { id: "i1", text: "太阳从东边升起", bin: "must" }, { id: "i2", text: "明天会下雨", bin: "maybe" },
      { id: "i3", text: "从只装红球的袋子里摸出白球", bin: "never" }, { id: "i4", text: "抛硬币正面朝上", bin: "maybe" }
    ]
  },
  "s1u4-0": { eng: "eqBuilder", prompt: "当 a = 4 时，3a = 3 × 4 = ? 把算式拼完整", tokens: ["3", "4", "12", "7", "×", "+", "="], answer: ["3", "×", "4", "=", "12"] },
  "s1u4-1": {
    eng: "sortBins", prompt: "这些式子哪些是方程？先点式子，再点筐",
    bins: [{ id: "yes", label: "是方程" }, { id: "no", label: "不是方程" }],
    items: [{ id: "i1", text: "3x + 2 = 8", bin: "yes" }, { id: "i2", text: "3 + 2 = 5", bin: "no" }, { id: "i3", text: "5x = 15", bin: "yes" }, { id: "i4", text: "x + 3 > 6", bin: "no" }, { id: "i5", text: "2x − 4 = 6", bin: "yes" }]
  },
  "s1u4-2": { eng: "eqBuilder", prompt: "解方程 x + 5 = 12：把 x = 12 − 5 拼出来", tokens: ["x", "=", "12", "5", "−", "+"], answer: ["x", "=", "12", "−", "5"] },
  "s1u4-3": { eng: "eqBuilder", prompt: "一个数的 3 倍是 18，设这个数为 x，列方程：3x = 18", tokens: ["3", "x", "3x", "18", "=", "+"], answer: ["3x", "=", "18"] },
  "s1u5-0": { eng: "eqBuilder", prompt: "平行四边形底 8 厘米、高 5 厘米，面积是多少？8 × 5 = 40", tokens: ["8", "5", "40", "13", "×", "+", "="], answer: ["8", "×", "5", "=", "40"] },
  "s1u5-1": { eng: "eqBuilder", prompt: "三角形底 8 厘米、高 6 厘米，面积是多少？8 × 6 ÷ 2 = 24", tokens: ["8", "6", "2", "24", "×", "÷", "="], answer: ["8", "×", "6", "÷", "2", "=", "24"] },
  "s1u5-2": { eng: "eqBuilder", prompt: "梯形上底 3、下底 5、高 4（厘米），面积是多少？(3 + 5) × 4 ÷ 2 = 16", tokens: ["(", ")", "3", "5", "4", "2", "16", "+", "×", "÷", "="], answer: ["(", "3", "+", "5", ")", "×", "4", "÷", "2", "=", "16"] },
  "s1u5-3": { eng: "eqBuilder", prompt: "长 10 厘米、宽 6 厘米的长方形剪掉边长 2 厘米的正方形，剩下面积：10 × 6 − 2 × 2 = 56", tokens: ["10", "6", "2", "56", "×", "−", "="], answer: ["10", "×", "6", "−", "2", "×", "2", "=", "56"] },
  "s1u6-0": { eng: "eqBuilder", prompt: "一条路长 20 米，每隔 5 米栽一棵树（两端都栽），一共几棵？20 ÷ 5 + 1 = 5", tokens: ["20", "5", "1", "5", "÷", "+", "="], answer: ["20", "÷", "5", "+", "1", "=", "5"] },
  "s1u7-0": { eng: "eqBuilder", prompt: "0.25 × 4 = ? 把算式拼完整", tokens: ["0.25", "4", "1", "0.1", "×", "+", "="], answer: ["0.25", "×", "4", "=", "1"] },
  "s1u7-1": { eng: "eqBuilder", prompt: "平行四边形底 8 厘米、高 5 厘米，面积是多少？8 × 5 = 40", tokens: ["8", "5", "40", "13", "×", "+", "="], answer: ["8", "×", "5", "=", "40"] },
  "s1u7-2": { eng: "eqBuilder", prompt: "7.2 ÷ 3 = ? 把算式拼完整", tokens: ["7.2", "3", "2.4", "24", "÷", "−", "="], answer: ["7.2", "÷", "3", "=", "2.4"] },

  /* ================= 五年级下册 ================= */
  "s2u0-0": {
    eng: "sortBins", prompt: "根据看到的形状，这些小正方体至少有几个（几层）？",
    bins: [{ id: "three", label: "3 个" }, { id: "two", label: "2 层" }],
    items: [{ id: "i1", text: "从上面看有 3 个正方形排成一排（底层至少几个）", bin: "three" }, { id: "i2", text: "从正面看有 2 层（至少几层）", bin: "two" }]
  },
  "s2u1-0": {
    eng: "sortBins", prompt: "这些数是 12 的因数吗？先点数字，再点筐",
    bins: [{ id: "yes", label: "12 的因数" }, { id: "no", label: "不是" }],
    items: [{ id: "i1", text: "1", bin: "yes" }, { id: "i2", text: "2", bin: "yes" }, { id: "i3", text: "3", bin: "yes" }, { id: "i4", text: "4", bin: "yes" }, { id: "i5", text: "6", bin: "yes" }, { id: "i6", text: "12", bin: "yes" }, { id: "i7", text: "5", bin: "no" }, { id: "i8", text: "8", bin: "no" }, { id: "i9", text: "24", bin: "no" }]
  },
  "s2u1-1": {
    eng: "sortBins", prompt: "这些数分别是 2、5、3 的倍数？把它们送进对应的筐",
    bins: [{ id: "m2", label: "2 的倍数" }, { id: "m5", label: "5 的倍数" }, { id: "m3", label: "3 的倍数" }],
    items: [{ id: "i1", text: "38", bin: "m2" }, { id: "i2", text: "35", bin: "m5" }, { id: "i3", text: "51", bin: "m3" }, { id: "i4", text: "46", bin: "m2" }, { id: "i5", text: "65", bin: "m5" }, { id: "i6", text: "27", bin: "m3" }]
  },
  "s2u1-2": {
    eng: "sortBins", prompt: "这些数是质数还是合数？",
    bins: [{ id: "prime", label: "质数" }, { id: "comp", label: "合数" }],
    items: [{ id: "i1", text: "7", bin: "prime" }, { id: "i2", text: "9", bin: "comp" }, { id: "i3", text: "11", bin: "prime" }, { id: "i4", text: "12", bin: "comp" }, { id: "i5", text: "15", bin: "comp" }, { id: "i6", text: "2", bin: "prime" }]
  },
  "s2u2-0": { eng: "eqBuilder", prompt: "棱长 5 厘米的正方体，棱长总和 5 × 12 = 60，把算式拼完整", tokens: ["5", "12", "60", "17", "×", "+", "="], answer: ["5", "×", "12", "=", "60"] },
  "s2u2-1": { eng: "eqBuilder", prompt: "棱长 3 厘米的正方体表面积：3 × 3 × 6 = 54", tokens: ["3", "6", "54", "27", "×", "+", "="], answer: ["3", "×", "3", "×", "6", "=", "54"] },
  "s2u2-2": { eng: "eqBuilder", prompt: "1 立方分米 = 多少立方厘米？把等式拼完整", tokens: ["1", "立方分米", "=", "1000", "立方厘米", "100"], answer: ["1", "立方分米", "=", "1000", "立方厘米"] },
  "s2u2-3": { eng: "eqBuilder", prompt: "长 4、宽 3、高 2（厘米）的长方体体积：4 × 3 × 2 = 24", tokens: ["4", "3", "2", "24", "×", "+", "="], answer: ["4", "×", "3", "×", "2", "=", "24"] },
  "s2u2-4": { eng: "eqBuilder", prompt: "1 升 = 多少毫升？把等式拼完整", tokens: ["1", "升", "=", "1000", "毫升", "10"], answer: ["1", "升", "=", "1000", "毫升"] },
  "s2u2-5": { eng: "eqBuilder", prompt: "1 立方米 = 多少立方分米？把等式拼完整", tokens: ["1", "立方米", "=", "1000", "立方分米", "100"], answer: ["1", "立方米", "=", "1000", "立方分米"] },
  "s2u3-0": { eng: "eqBuilder", prompt: "5/8 的分数单位是 1/8 还是 1/5？把答案拼出来", tokens: ["1/8", "1/5", "1/3"], answer: ["1/8"] },
  "s2u3-1": {
    eng: "sortBins", prompt: "这些分数是真分数还是假分数？",
    bins: [{ id: "proper", label: "真分数" }, { id: "improper", label: "假分数" }],
    items: [{ id: "i1", text: "2/5", bin: "proper" }, { id: "i2", text: "5/4", bin: "improper" }, { id: "i3", text: "7/5", bin: "improper" }, { id: "i4", text: "3/7", bin: "proper" }, { id: "i5", text: "6/6", bin: "improper" }]
  },
  "s2u3-2": { eng: "eqBuilder", prompt: "1/2 的分子、分母同时乘 3 得到 3/6，把关系式拼出来", tokens: ["1/2", "3/6", "=", ">", "<"], answer: ["1/2", "=", "3/6"] },
  "s2u3-3": { eng: "eqBuilder", prompt: "12/18 约成最简分数是 2/3，把关系式拼出来", tokens: ["12/18", "2/3", "=", "1/2", ">", "<"], answer: ["12/18", "=", "2/3"] },
  "s2u3-4": { eng: "eqBuilder", prompt: "把 1/2 通分成分母是 6 的分数：1/2 = 3/6", tokens: ["1/2", "3/6", "=", "1/3", "2/6"], answer: ["1/2", "=", "3/6"] },
  "s2u3-5": { eng: "eqBuilder", prompt: "1/2 = 0.5 吗？把关系式拼出来", tokens: ["1/2", "0.5", "=", "0.2", ">", "<"], answer: ["1/2", "=", "0.5"] },
  "s2u4-0": {
    eng: "sortBins", prompt: "这些是旋转现象还是平移现象？",
    bins: [{ id: "rot", label: "旋转" }, { id: "move", label: "平移" }],
    items: [{ id: "i1", text: "风车转动", bin: "rot" }, { id: "i2", text: "电梯上下", bin: "move" }, { id: "i3", text: "钟表指针转动", bin: "rot" }, { id: "i4", text: "推拉窗户", bin: "move" }]
  },
  "s2u4-1": {
    eng: "sortBins", prompt: "画旋转后的图形：这些现象是旋转还是平移？",
    bins: [{ id: "rot", label: "旋转" }, { id: "move", label: "平移" }],
    items: [{ id: "i1", text: "钟表指针转动", bin: "rot" }, { id: "i2", text: "电梯上下", bin: "move" }, { id: "i3", text: "风车转动", bin: "rot" }, { id: "i4", text: "推拉抽屉", bin: "move" }]
  },
  "s2u5-0": { eng: "eqBuilder", prompt: "2/7 + 3/7 = ? 把算式拼完整", tokens: ["2/7", "3/7", "5/7", "5/14", "+", "−", "="], answer: ["2/7", "+", "3/7", "=", "5/7"] },
  "s2u5-1": { eng: "eqBuilder", prompt: "1/2 + 1/3 = ? 先通分再算", tokens: ["1/2", "1/3", "5/6", "2/5", "+", "−", "="], answer: ["1/2", "+", "1/3", "=", "5/6"] },
  "s2u5-2": { eng: "eqBuilder", prompt: "1/2 + 1/3 + 1/6 = ? 把算式拼完整", tokens: ["1/2", "1/3", "1/6", "1", "+", "−", "="], answer: ["1/2", "+", "1/3", "+", "1/6", "=", "1"] },
  "s2u5-3": { eng: "eqBuilder", prompt: "1 − 1/3 − 2/3 = ? 把算式拼完整", tokens: ["1", "1/3", "2/3", "0", "−", "+", "="], answer: ["1", "−", "1/3", "−", "2/3", "=", "0"] },
  "s2u6-0": { eng: "compareGroups", asNumber: true, a: { n: 12 }, b: { n: 18 }, prompt: "折线统计图：甲组 12 人，乙组 18 人，哪个多？" },
  "s2u7-0": {
    eng: "sortBins", prompt: "找次品：这些物品至少称几次能保证找出次品？",
    bins: [{ id: "one", label: "1 次" }, { id: "two", label: "2 次" }, { id: "three", label: "3 次" }],
    items: [{ id: "i1", text: "3 个物品", bin: "one" }, { id: "i2", text: "9 个物品", bin: "two" }, { id: "i3", text: "27 个物品", bin: "three" }]
  },
  "s2u8-0": { eng: "eqBuilder", prompt: "2/3 + 1/6 = ? 先通分再算", tokens: ["2/3", "1/6", "5/6", "3/9", "+", "−", "="], answer: ["2/3", "+", "1/6", "=", "5/6"] },
  "s2u8-1": { eng: "eqBuilder", prompt: "棱长 2 厘米的正方体体积：2 × 2 × 2 = 8", tokens: ["2", "8", "6", "×", "="], answer: ["2", "×", "2", "×", "2", "=", "8"] },
  "s2u8-2": { eng: "eqBuilder", prompt: "1/2 + 1/3 = ? 把算式拼完整", tokens: ["1/2", "1/3", "5/6", "2/5", "+", "−", "="], answer: ["1/2", "+", "1/3", "=", "5/6"] }
};