/* 四年级 每个知识点的「玩一玩」互动配置 */
window.G1PLAY_CFG = {
  /* ================= 四年级上册 ================= */
  "s1u0-0": { eng: "compareGroups", asNumber: true, a: { n: 999999 }, b: { n: 1000000 }, prompt: "999999 和 1000000，哪个大？选一个符号" },
  "s1u0-1": {
    eng: "sortBins", prompt: "把数字和它的读法连起来：先点数字，再点读法",
    bins: [{ id: "a", label: "三十万五千" }, { id: "b", label: "三十五万" }, { id: "c", label: "三十万零五百" }],
    items: [{ id: "i1", text: "305000", bin: "a" }, { id: "i2", text: "350000", bin: "b" }, { id: "i3", text: "300500", bin: "c" }]
  },
  "s1u0-2": { eng: "eqBuilder", prompt: "10 个一万是十万：10 × 10000 = ? 把算式拼完整", tokens: ["10", "10000", "100000", "1000", "×", "+", "="], answer: ["10", "×", "10000", "=", "100000"] },
  "s1u0-3": { eng: "compareGroups", asNumber: true, a: { n: 100000000 }, b: { n: 99999999 }, prompt: "1 亿和 99999999，哪个大？" },
  "s1u0-4": {
    eng: "sortBins", prompt: "四舍五入到千位，这些数各约是几千？",
    bins: [{ id: "a", label: "约 3000" }, { id: "b", label: "约 4000" }],
    items: [{ id: "i1", text: "3456", bin: "a" }, { id: "i2", text: "3650", bin: "b" }, { id: "i3", text: "3200", bin: "a" }, { id: "i4", text: "3800", bin: "b" }]
  },
  "s1u0-5": {
    eng: "sortBins", prompt: "这些是算盘还是计算器的特点？",
    bins: [{ id: "abacus", label: "算盘" }, { id: "calc", label: "计算器" }],
    items: [
      { id: "i1", text: "由框、梁、档、珠组成", bin: "abacus" },
      { id: "i2", text: "有显示屏和按键", bin: "calc" },
      { id: "i3", text: "一颗上珠表示 5", bin: "abacus" },
      { id: "i4", text: "按数字键和运算键计算", bin: "calc" }
    ]
  },
  "s1u1-0": { eng: "eqBuilder", prompt: "1 公顷 = 多少平方米？把等式拼完整", tokens: ["1", "公顷", "=", "10000", "平方米", "100"], answer: ["1", "公顷", "=", "10000", "平方米"] },
  "s1u1-1": { eng: "eqBuilder", prompt: "1 平方千米 = 多少公顷？把等式拼完整", tokens: ["1", "平方千米", "=", "100", "公顷", "10"], answer: ["1", "平方千米", "=", "100", "公顷"] },
  "s1u2-0": {
    eng: "sortBins", prompt: "这些说法说的是哪种线？先点句子，再点它的名字",
    bins: [{ id: "seg", label: "线段" }, { id: "ray", label: "射线" }, { id: "line", label: "直线" }],
    items: [
      { id: "i1", text: "有两个端点", bin: "seg" }, { id: "i2", text: "有一个端点", bin: "ray" }, { id: "i3", text: "没有端点", bin: "line" },
      { id: "i4", text: "可以量出长度", bin: "seg" }, { id: "i5", text: "可以向一端无限延伸", bin: "ray" }, { id: "i6", text: "可以向两端无限延伸", bin: "line" }
    ]
  },
  "s1u2-1": {
    eng: "sortBins", prompt: "按度数给角分类：先点度数，再点它是什么角",
    bins: [{ id: "acute", label: "锐角" }, { id: "right", label: "直角" }, { id: "obtuse", label: "钝角" }, { id: "flat", label: "平角" }, { id: "round", label: "周角" }],
    items: [{ id: "i1", text: "30°", bin: "acute" }, { id: "i2", text: "90°", bin: "right" }, { id: "i3", text: "120°", bin: "obtuse" }, { id: "i4", text: "180°", bin: "flat" }, { id: "i5", text: "360°", bin: "round" }]
  },
  "s1u2-2": {
    eng: "sortBins", prompt: "画角前先认一认：这些度数各是什么角？",
    bins: [{ id: "acute", label: "锐角" }, { id: "right", label: "直角" }, { id: "obtuse", label: "钝角" }, { id: "flat", label: "平角" }],
    items: [{ id: "i1", text: "45°", bin: "acute" }, { id: "i2", text: "90°", bin: "right" }, { id: "i3", text: "120°", bin: "obtuse" }, { id: "i4", text: "180°", bin: "flat" }]
  },
  "s1u3-0": { eng: "eqBuilder", prompt: "123 × 45 = ? 把算式拼完整", tokens: ["123", "45", "5535", "5035", "×", "+", "="], answer: ["123", "×", "45", "=", "5535"] },
  "s1u3-1": { eng: "eqBuilder", prompt: "150 × 30 = ? 把算式拼完整", tokens: ["150", "30", "4500", "450", "×", "+", "="], answer: ["150", "×", "30", "=", "4500"] },
  "s1u3-2": { eng: "eqBuilder", prompt: "12 × 5 = 60，那么 12 × 50 = ? 把算式拼完整", tokens: ["12", "50", "600", "60", "×", "+", "="], answer: ["12", "×", "50", "=", "600"] },
  "s1u4-0": {
    eng: "sortBins", prompt: "这些说法说的是平行还是垂直？",
    bins: [{ id: "para", label: "平行" }, { id: "perp", label: "垂直" }],
    items: [
      { id: "i1", text: "同一平面内不相交的两条直线", bin: "para" }, { id: "i2", text: "两条直线相交成直角", bin: "perp" },
      { id: "i3", text: "黑板的上下两条边", bin: "para" }, { id: "i4", text: "三角尺的两条直角边", bin: "perp" }
    ]
  },
  "s1u4-1": {
    eng: "sortBins", prompt: "把平行四边形送进“平行四边形”筐，其它的放“不是”筐",
    bins: [{ id: "yes", label: "平行四边形" }, { id: "no", label: "不是" }],
    items: [{ id: "i1", s: "parallelogram", bin: "yes" }, { id: "i2", s: "trapezoid", bin: "no" }, { id: "i3", s: "triangle", bin: "no" }, { id: "i4", s: "circle", bin: "no" }, { id: "i5", s: "parallelogram", bin: "yes" }]
  },
  "s1u4-2": {
    eng: "sortBins", prompt: "把梯形送进“梯形”筐，其它的放“不是梯形”筐",
    bins: [{ id: "yes", label: "梯形" }, { id: "no", label: "不是梯形" }],
    items: [{ id: "i1", s: "trapezoid", bin: "yes" }, { id: "i2", s: "parallelogram", bin: "no" }, { id: "i3", s: "trapezoid", bin: "yes" }, { id: "i4", s: "rect", bin: "no" }, { id: "i5", s: "triangle", bin: "no" }]
  },
  "s1u5-0": { eng: "eqBuilder", prompt: "80 ÷ 20 = ? 把算式拼完整", tokens: ["80", "20", "4", "40", "÷", "−", "="], answer: ["80", "÷", "20", "=", "4"] },
  "s1u5-1": { eng: "eqBuilder", prompt: "196 ÷ 28 = ? 把算式拼完整", tokens: ["196", "28", "7", "6", "÷", "−", "="], answer: ["196", "÷", "28", "=", "7"] },
  "s1u5-2": { eng: "eqBuilder", prompt: "576 ÷ 18 = ? 把算式拼完整", tokens: ["576", "18", "32", "23", "÷", "−", "="], answer: ["576", "÷", "18", "=", "32"] },
  "s1u5-3": { eng: "eqBuilder", prompt: "480 ÷ 60 = ? 把算式拼完整", tokens: ["480", "60", "8", "80", "÷", "−", "="], answer: ["480", "÷", "60", "=", "8"] },
  "s1u6-0": { eng: "compareGroups", asNumber: true, a: { n: 12 }, b: { n: 18 }, prompt: "条形统计图：甲班 12 人，乙班 18 人，哪个多？" },
  "s1u7-0": { eng: "eqBuilder", prompt: "每次最多烙 2 张饼，每面 3 分钟，烙 3 张饼最少几分钟？3 × 3 = 9", tokens: ["3", "9", "×", "="], answer: ["3", "×", "3", "=", "9"] },
  "s1u7-1": {
    eng: "sortBins", prompt: "田忌赛马：这些对阵的结果是赢还是输？",
    bins: [{ id: "win", label: "田忌赢" }, { id: "lose", label: "田忌输" }],
    items: [
      { id: "i1", text: "田忌下等马 — 齐王上等马", bin: "lose" },
      { id: "i2", text: "田忌上等马 — 齐王中等马", bin: "win" },
      { id: "i3", text: "田忌中等马 — 齐王下等马", bin: "win" }
    ]
  },
  "s1u8-0": { eng: "eqBuilder", prompt: "345 × 27 = ? 把算式拼完整", tokens: ["345", "27", "9315", "9215", "×", "+", "="], answer: ["345", "×", "27", "=", "9315"] },
  "s1u8-1": { eng: "eqBuilder", prompt: "1 公顷 = 多少平方米？把等式拼完整", tokens: ["1", "公顷", "=", "10000", "平方米", "100"], answer: ["1", "公顷", "=", "10000", "平方米"] },
  "s1u8-2": { eng: "eqBuilder", prompt: "408 × 25 = ? 把算式拼完整", tokens: ["408", "25", "10200", "10000", "×", "+", "="], answer: ["408", "×", "25", "=", "10200"] },

  /* ================= 四年级下册 ================= */
  "s2u0-0": { eng: "eqBuilder", prompt: "1200 − 800 = ? 把算式拼完整", tokens: ["1200", "800", "400", "1600", "−", "+", "="], answer: ["1200", "−", "800", "=", "400"] },
  "s2u0-1": { eng: "eqBuilder", prompt: "25 × 8 = ? 把算式拼完整", tokens: ["25", "8", "200", "33", "×", "+", "="], answer: ["25", "×", "8", "=", "200"] },
  "s2u0-2": { eng: "eqBuilder", prompt: "(45 − 15) ÷ 6 = ? 先算小括号里的", tokens: ["(", ")", "45", "15", "6", "5", "−", "÷", "="], answer: ["(", "45", "−", "15", ")", "÷", "6", "=", "5"] },
  "s2u1-0": {
    eng: "sortBins", prompt: "从上面看、从前面看，看到的是“圆”还是“正方形”？",
    bins: [{ id: "circle", label: "看到圆" }, { id: "square", label: "看到正方形" }],
    items: [{ id: "i1", text: "从上面看圆柱", bin: "circle" }, { id: "i2", text: "从前面看正方体", bin: "square" }, { id: "i3", text: "从上面看正方体", bin: "square" }, { id: "i4", text: "从前面看球", bin: "circle" }]
  },
  "s2u1-1": {
    eng: "sortBins", prompt: "从上面看有几个小正方体？",
    bins: [{ id: "four", label: "4 个" }, { id: "three", label: "3 个" }],
    items: [{ id: "i1", text: "从上面看有 4 个正方形", bin: "four" }, { id: "i2", text: "从上面看有 3 个正方形", bin: "three" }]
  },

  "s2u2-0": { eng: "eqBuilder", prompt: "加法交换律：36 + 45 = 45 + 36，把等式拼完整", tokens: ["36", "45", "+", "="], answer: ["36", "+", "45", "=", "45", "+", "36"] },
  "s2u2-1": { eng: "eqBuilder", prompt: "乘法交换律：25 × 4 = 4 × 25，把等式拼完整", tokens: ["25", "4", "×", "="], answer: ["25", "×", "4", "=", "4", "×", "25"] },
  "s2u2-2": { eng: "eqBuilder", prompt: "用乘法分配律计算 (4 + 6) × 25 = ?", tokens: ["(", ")", "4", "6", "25", "250", "+", "×", "="], answer: ["(", "4", "+", "6", ")", "×", "25", "=", "250"] },
  "s2u2-3": { eng: "eqBuilder", prompt: "简便计算：25 × 4 = ?", tokens: ["25", "4", "100", "105", "×", "+", "="], answer: ["25", "×", "4", "=", "100"] },
  "s2u3-0": {
    eng: "sortBins", prompt: "这些小数的读法是哪一个？先点小数，再点读法",
    bins: [{ id: "a", label: "零点五" }, { id: "b", label: "零点五零" }, { id: "c", label: "零点零五" }],
    items: [{ id: "i1", text: "0.5", bin: "a" }, { id: "i2", text: "0.50", bin: "b" }, { id: "i3", text: "0.05", bin: "c" }]
  },
  "s2u3-1": { eng: "eqBuilder", prompt: "小数的性质：0.30 和 0.3 相等，把关系式拼出来", tokens: ["0.30", "0.3", "=", ">", "<"], answer: ["0.30", "=", "0.3"] },
  "s2u3-2": { eng: "eqBuilder", prompt: "0.15 × 10 = ? 把算式拼完整", tokens: ["0.15", "10", "1.5", "0.015", "×", "÷", "="], answer: ["0.15", "×", "10", "=", "1.5"] },
  "s2u3-3": { eng: "compareGroups", asNumber: true, a: { n: 3.5 }, b: { n: 3.45 }, prompt: "3.5 和 3.45，哪个大？" },
  "s2u3-4": {
    eng: "sortBins", prompt: "保留一位小数，这些数各约是 3.5 还是 3.6？",
    bins: [{ id: "a", label: "约 3.5" }, { id: "b", label: "约 3.6" }],
    items: [{ id: "i1", text: "3.52", bin: "a" }, { id: "i2", text: "3.58", bin: "b" }, { id: "i3", text: "3.46", bin: "a" }, { id: "i4", text: "3.64", bin: "b" }]
  },
  "s2u3-5": { eng: "eqBuilder", prompt: "30 厘米 = 多少米？30 ÷ 100 = 0.3，把算式拼完整", tokens: ["30", "100", "0.3", "3", "÷", "="], answer: ["30", "÷", "100", "=", "0.3"] },
  "s2u4-0": {
    eng: "sortBins", prompt: "哪组线段能围成三角形？能围的放“能”，不能的放“不能”",
    bins: [{ id: "yes", label: "能围成" }, { id: "no", label: "不能围成" }],
    items: [{ id: "i1", text: "3cm、4cm、5cm", bin: "yes" }, { id: "i2", text: "1cm、2cm、3cm", bin: "no" }, { id: "i3", text: "2cm、3cm、6cm", bin: "no" }, { id: "i4", text: "5cm、5cm、5cm", bin: "yes" }]
  },
  "s2u4-1": {
    eng: "sortBins", prompt: "这些三角形各是什么三角形？",
    bins: [{ id: "acute", label: "锐角三角形" }, { id: "right", label: "直角三角形" }, { id: "obtuse", label: "钝角三角形" }],
    items: [{ id: "i1", text: "三个角都是锐角", bin: "acute" }, { id: "i2", text: "有一个直角", bin: "right" }, { id: "i3", text: "有一个钝角", bin: "obtuse" }, { id: "i4", text: "两个角都是 45°", bin: "right" }]
  },
  "s2u4-2": { eng: "eqBuilder", prompt: "三角形三个角 50°、60°、70°，内角和是多少？50 + 60 + 70 = 180", tokens: ["50", "60", "70", "180", "+", "="], answer: ["50", "+", "60", "+", "70", "=", "180"] },
  "s2u5-0": { eng: "eqBuilder", prompt: "3.5 + 2.4 = ? 把算式拼完整", tokens: ["3.5", "2.4", "5.9", "5.8", "+", "−", "="], answer: ["3.5", "+", "2.4", "=", "5.9"] },
  "s2u5-1": { eng: "eqBuilder", prompt: "1.2 + 0.8 − 0.5 = ? 把算式拼完整", tokens: ["1.2", "0.8", "0.5", "1.5", "2.0", "+", "−", "="], answer: ["1.2", "+", "0.8", "−", "0.5", "=", "1.5"] },
  "s2u6-0": {
    eng: "sortBins", prompt: "哪些图形是轴对称图形？先点图形，再点筐",
    bins: [{ id: "yes", label: "轴对称图形" }, { id: "no", label: "不是" }],
    items: [{ id: "i1", s: "square", bin: "yes" }, { id: "i2", s: "circle", bin: "yes" }, { id: "i3", s: "rect", bin: "yes" }, { id: "i4", s: "parallelogram", bin: "no" }, { id: "i5", s: "circle", bin: "yes" }]
  },
  "s2u6-1": {
    eng: "sortBins", prompt: "这些是平移还是旋转？",
    bins: [{ id: "move", label: "平移" }, { id: "turn", label: "旋转" }],
    items: [{ id: "i1", text: "电梯上下", bin: "move" }, { id: "i2", text: "风车转动", bin: "turn" }, { id: "i3", text: "推拉窗户", bin: "move" }, { id: "i4", text: "钟表指针转动", bin: "turn" }]
  },
  "s2u7-0": { eng: "eqBuilder", prompt: "12、15、18 的平均数：(12 + 15 + 18) ÷ 3 = ?", tokens: ["(", ")", "12", "15", "18", "3", "15", "+", "÷", "="], answer: ["(", "12", "+", "15", "+", "18", ")", "÷", "3", "=", "15"] },
  "s2u7-1": { eng: "compareGroups", asNumber: true, a: { n: 12 }, b: { n: 18 }, prompt: "复式条形统计图：甲组 12 人，乙组 18 人，哪个多？" },
  "s2u8-0": { eng: "eqBuilder", prompt: "鸡兔同笼：8 个头，假设全是鸡，脚一共有几只？8 × 2 = 16", tokens: ["8", "2", "16", "10", "×", "+", "="], answer: ["8", "×", "2", "=", "16"] },
  "s2u9-0": { eng: "eqBuilder", prompt: "125 × 8 = ? 把算式拼完整", tokens: ["125", "8", "1000", "800", "×", "+", "="], answer: ["125", "×", "8", "=", "1000"] },
  "s2u9-1": { eng: "eqBuilder", prompt: "周角 360° 平均分成 4 份，每份是多少度？360° ÷ 4 = 90°", tokens: ["360°", "4", "90°", "100°", "÷", "×", "="], answer: ["360°", "÷", "4", "=", "90°"] },
  "s2u9-2": { eng: "eqBuilder", prompt: "102 × 25 = ? 把算式拼完整", tokens: ["102", "25", "2550", "2650", "×", "+", "="], answer: ["102", "×", "25", "=", "2550"] }
};