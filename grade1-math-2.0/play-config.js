/* 每个知识点的「玩一玩」互动配置（68 个知识点全覆盖） */
window.G1PLAY_CFG = {
  /* ================= 上学期 ================= */
  "s1u0-0": { eng: "countTap", n: 5, icon: "bird", prompt: "点一点小鸟，数一数一共有几只？" },
  "s1u0-1": { eng: "compareGroups", a: { n: 4, icon: "rabbit" }, b: { n: 3, icon: "carrot" }, prompt: "小兔和胡萝卜，一一对应地比一比：哪边多？" },
  "s1u0-2": { eng: "positionScene", item: "ball", target: "down", task: "把小球放到桌子的下面" },
  "s1u0-3": { eng: "lineUp", n: 5, k: 3, from: "front", icons: ["rabbit", "cat", "fish", "chick", "star"], prompt: "从前往后数，点一点第 3 个小朋友" },

  "s1u1-0": { eng: "connectDots", from: 1, to: 5, step: 1, prompt: "从 1 开始，按顺序点一点，连到 5" },
  "s1u1-1": { eng: "compareGroups", asNumber: true, a: { n: 3 }, b: { n: 5 }, prompt: "3 和 5，哪个大？选一个符号" },
  "s1u1-2": { eng: "lineUp", n: 5, k: 2, from: "back", icons: ["cat", "rabbit", "fish", "chick", "star"], prompt: "从后往前数，点一点第 2 个小动物" },
  "s1u1-3": { eng: "splitBaskets", total: 5, item: "apple", prompt: "把 5 个苹果分到两个盘子里，看看有几种分法？" },
  "s1u1-4": { eng: "dotsMath", start: 3, steps: [{ op: "+", n: 2 }], item: "apple", prompt: "盘子里有 3 个苹果，妈妈又拿来 2 个，一共有几个？" },
  "s1u1-5": { eng: "dotsMath", start: 4, steps: [{ op: "-", n: 1 }], item: "apple", prompt: "盘子里有 4 个苹果，吃掉了 1 个，还剩几个？点掉 1 个吧" },
  "s1u1-6": { eng: "dotsMath", start: 3, steps: [{ op: "-", n: 3 }], item: "apple", prompt: "3 个苹果都吃完了，还剩几个？点掉这 3 个苹果" },

  "s1u2-0": { eng: "dotsMath", start: 5, steps: [{ op: "+", n: 2 }], item: "star", prompt: "有 5 颗星星，又来 2 颗，一共几颗？" },
  "s1u2-1": { eng: "dotsMath", start: 6, steps: [{ op: "+", n: 3 }], item: "star", prompt: "有 6 颗星星，又来 3 颗，一共几颗？" },
  "s1u2-2": { eng: "splitBaskets", total: 10, item: "star", prompt: "把 10 颗星星分到两个盒子里，试试有几种分法？" },
  "s1u2-3": { eng: "dotsMath", start: 2, steps: [{ op: "+", n: 3 }, { op: "+", n: 4 }], item: "apple", prompt: "2 个 + 3 个 + 4 个，一步一步来，最后一共多少个？" },
  "s1u2-4": { eng: "dotsMath", start: 5, steps: [{ op: "+", n: 3 }, { op: "-", n: 2 }], item: "apple", prompt: "5 个苹果，拿来 3 个，又吃掉 2 个，现在有几个？" },
  "s1u2-5": { eng: "connectDots", from: 1, to: 10, step: 1, prompt: "从 1 开始，按顺序连到 10" },

  "s1u3-0": {
    eng: "sortBins", prompt: "把立体图形送回自己的家：先点图形，再点它的名字",
    bins: [{ id: "cuboid", label: "长方体" }, { id: "cube", label: "正方体" }, { id: "cylinder", label: "圆柱" }, { id: "sphere", label: "球" }],
    items: [
      { id: "i1", s: "cube", bin: "cube" }, { id: "i2", s: "cylinder", bin: "cylinder" }, { id: "i3", s: "sphere", bin: "sphere" },
      { id: "i4", s: "cuboid", bin: "cuboid" }, { id: "i5", s: "sphere", bin: "sphere" }, { id: "i6", s: "cube", bin: "cube" }
    ]
  },
  "s1u3-1": {
    eng: "sortBins", prompt: "放倒以后会滚的放进“会滚”筐，不会滚的放进“能站稳”筐",
    bins: [{ id: "roll", label: "会滚" }, { id: "stand", label: "能站稳" }],
    items: [
      { id: "i1", s: "sphere", bin: "roll" }, { id: "i2", s: "cube", bin: "stand" }, { id: "i3", s: "cylinder", bin: "roll" },
      { id: "i4", s: "cuboid", bin: "stand" }, { id: "i5", s: "sphere", bin: "roll" }
    ]
  },

  "s1u4-0": { eng: "placeValue", target: 15, prompt: "在计数器上拨出 15：十位拨 1 颗珠，个位拨 5 颗珠" },
  "s1u4-1": { eng: "dotsMath", start: 10, steps: [{ op: "+", n: 6 }], item: "star", prompt: "10 颗星星，再加 6 颗，一共几颗？" },
  "s1u4-2": { eng: "dotsMath", start: 12, steps: [{ op: "+", n: 3 }], item: "star", prompt: "12 + 3：先数一数，再拿来 3 颗星星" },

  "s1u5-0": { eng: "tenFrame", a: 9, b: 3, prompt: "9 + 3：点一点外面的圆点，把十格阵凑满 10 个" },
  "s1u5-1": { eng: "tenFrame", a: 8, b: 4, prompt: "8 + 4：用凑十法把十格阵凑满 10 个" },
  "s1u5-2": { eng: "tenFrame", a: 8, b: 5, prompt: "8 + 5：先凑成 10，再加剩下的" },
  "s1u5-3": { eng: "eqBuilder", prompt: "树上有 8 只小鸟，又飞来 5 只，现在一共有多少只？把算式拼出来", tokens: ["8", "5", "13", "+", "−", "="], answer: ["8", "+", "5", "=", "13"] },
  "s1u5-4": { eng: "eqBuilder", prompt: "9 + 5 = ? 把算式拼完整", tokens: ["9", "5", "14", "13", "+", "−", "="], answer: ["9", "+", "5", "=", "14"] },

  "s1u6-0": {
    eng: "sortBins", prompt: "把算式分到加法筐或者减法筐里",
    bins: [{ id: "add", label: "加法算式" }, { id: "sub", label: "减法算式" }],
    items: [
      { id: "i1", text: "5 + 3", bin: "add" }, { id: "i2", text: "9 − 4", bin: "sub" }, { id: "i3", text: "2 + 6", bin: "add" },
      { id: "i4", text: "8 − 2", bin: "sub" }, { id: "i5", text: "7 − 5", bin: "sub" }, { id: "i6", text: "1 + 8", bin: "add" }
    ]
  },
  "s1u6-1": {
    eng: "sortBins", prompt: "给立体图形找家：先点图形，再点它的名字",
    bins: [{ id: "cuboid", label: "长方体" }, { id: "cube", label: "正方体" }, { id: "cylinder", label: "圆柱" }, { id: "sphere", label: "球" }],
    items: [
      { id: "i1", s: "cuboid", bin: "cuboid" }, { id: "i2", s: "cube", bin: "cube" }, { id: "i3", s: "sphere", bin: "sphere" },
      { id: "i4", s: "cylinder", bin: "cylinder" }, { id: "i5", s: "cube", bin: "cube" }
    ]
  },
  "s1u6-2": { eng: "eqBuilder", prompt: "小明有 8 本书，妈妈又买了 5 本，现在一共有多少本？把算式拼出来", tokens: ["8", "5", "13", "+", "−", "="], answer: ["8", "+", "5", "=", "13"] },

  /* ================= 下学期 ================= */
  "s2u0-0": {
    eng: "sortBins", prompt: "把平面图形送回自己的家：先点图形，再点它的名字",
    bins: [{ id: "rect", label: "长方形" }, { id: "square", label: "正方形" }, { id: "triangle", label: "三角形" }, { id: "circle", label: "圆" }],
    items: [
      { id: "i1", s: "square", bin: "square" }, { id: "i2", s: "circle", bin: "circle" }, { id: "i3", s: "triangle", bin: "triangle" }, { id: "i4", s: "rect", bin: "rect" },
      { id: "i5", s: "circle", bin: "circle" }, { id: "i6", s: "square", bin: "square" }, { id: "i7", s: "triangle", bin: "triangle" }, { id: "i8", s: "rect", bin: "rect" }
    ]
  },
  "s2u0-1": {
    eng: "sortBins", prompt: "哪个是平行四边形？把它送进“平行四边形”筐，其它的送进“不是”筐",
    bins: [{ id: "yes", label: "平行四边形" }, { id: "no", label: "不是" }],
    items: [
      { id: "i1", s: "parallelogram", bin: "yes" }, { id: "i2", s: "circle", bin: "no" }, { id: "i3", s: "triangle", bin: "no" },
      { id: "i4", s: "parallelogram", bin: "yes" }, { id: "i5", s: "circle", bin: "no" }
    ]
  },
  "s2u0-2": {
    eng: "sortBins", prompt: "七巧板里一共有 7 块：分一分、数一数，三角形有几块？",
    bins: [{ id: "triangle", label: "三角形", s: "triangle" }, { id: "square", label: "正方形", s: "square" }, { id: "parallelogram", label: "平行四边形", s: "parallelogram" }],
    items: [
      { id: "t1", s: "triangle", bin: "triangle" }, { id: "t2", s: "triangle", bin: "triangle" }, { id: "t3", s: "triangle", bin: "triangle" },
      { id: "t4", s: "triangle", bin: "triangle" }, { id: "t5", s: "triangle", bin: "triangle" }, { id: "q1", s: "square", bin: "square" }, { id: "p1", s: "parallelogram", bin: "parallelogram" }
    ]
  },

  "s2u1-0": { eng: "dotsMath", start: 14, steps: [{ op: "-", n: 9 }], item: "star", prompt: "14 − 9：14 颗星星，点掉 9 颗，还剩几颗？" },
  "s2u1-1": { eng: "dotsMath", start: 13, steps: [{ op: "-", n: 8 }], item: "star", prompt: "13 − 8：点掉 8 颗，还剩几颗？" },
  "s2u1-2": { eng: "dotsMath", start: 11, steps: [{ op: "-", n: 3 }], item: "star", prompt: "11 − 3：点掉 3 颗，还剩几颗？" },
  "s2u1-3": { eng: "eqBuilder", prompt: "小明有 12 本书，看完了 5 本，还剩几本？把算式拼出来", tokens: ["12", "5", "7", "+", "−", "="], answer: ["12", "−", "5", "=", "7"] },
  "s2u1-4": { eng: "dotsMath", start: 15, steps: [{ op: "-", n: 8 }], item: "star", prompt: "15 − 8：点掉 8 颗星星，还剩几颗？" },

  "s2u2-0": { eng: "connectDots", from: 10, to: 100, step: 10, prompt: "十个十个地数：从 10 开始，按顺序连到 100" },
  "s2u2-1": { eng: "placeValue", target: 34, prompt: "在计数器上拨出 34，读一读：三十四" },
  "s2u2-2": { eng: "numberLine", mode: "chart", start: 42, blanks: [5, 10], prompt: "百数表找规律：往右一个多 1，往下一行多 10。把空格填上" },
  "s2u2-3": { eng: "placeValue", target: 56, prompt: "拨出 56：5 个十和 6 个一" },
  "s2u2-4": { eng: "numberLine", mode: "row", from: 68, to: 75, blanks: [2, 5], prompt: "按顺序数一数：68、69、70……把空格填上" },

  "s2u3-0": { eng: "placeValue", start: 20, target: 50, prompt: "先有 20（十位 2 颗珠），再加 3 颗十位的珠：20 + 30 = ？" },
  "s2u3-1": { eng: "eqBuilder", prompt: "34 + 5 = ? 把算式拼完整", tokens: ["34", "5", "39", "43", "+", "−", "="], answer: ["34", "+", "5", "=", "39"] },
  "s2u3-2": { eng: "eqBuilder", prompt: "57 − 4 = ? 把算式拼完整", tokens: ["57", "4", "53", "61", "+", "−", "="], answer: ["57", "−", "4", "=", "53"] },
  "s2u3-3": { eng: "placeValue", start: 36, target: 43, prompt: "36 + 7：先拨出 36，再在个位加 7 颗珠，看看会怎样？" },
  "s2u3-4": { eng: "placeValue", start: 52, target: 45, prompt: "52 − 7：先拨出 52，再在个位减 7 颗珠——个位不够减，会退位哦！" },
  "s2u3-5": { eng: "eqBuilder", prompt: "图书角有 32 本书，借出 15 本，又买来 12 本，现在有多少本？", tokens: ["32", "15", "12", "29", "27", "+", "−", "="], answer: ["32", "−", "15", "+", "12", "=", "29"] },
  "s2u3-6": { eng: "placeValue", target: 48, prompt: "拨一拨：4 个十和 8 个一，合起来是多少？" },

  "s2u4-0": { eng: "eqBuilder", prompt: "34 + 25 = ? 把算式拼完整", tokens: ["34", "25", "59", "68", "+", "−", "="], answer: ["34", "+", "25", "=", "59"] },
  "s2u4-1": { eng: "eqBuilder", prompt: "36 + 28 = ? 把算式拼完整", tokens: ["36", "28", "64", "54", "+", "−", "="], answer: ["36", "+", "28", "=", "64"] },
  "s2u4-2": { eng: "eqBuilder", prompt: "58 − 23 = ? 把算式拼完整", tokens: ["58", "23", "35", "81", "+", "−", "="], answer: ["58", "−", "23", "=", "35"] },
  "s2u4-3": { eng: "eqBuilder", prompt: "52 − 27 = ? 把算式拼完整", tokens: ["52", "27", "25", "79", "+", "−", "="], answer: ["52", "−", "27", "=", "25"] },
  "s2u4-4": { eng: "eqBuilder", prompt: "47 + 26 − 38 = ? 连加连减，把算式拼完整", tokens: ["47", "26", "38", "35", "73", "+", "−", "="], answer: ["47", "+", "26", "−", "38", "=", "35"] },
  "s2u4-5": { eng: "eqBuilder", prompt: "妈妈买了 26 个鸡蛋，吃了 8 个，还剩多少个？", tokens: ["26", "8", "18", "34", "+", "−", "="], answer: ["26", "−", "8", "=", "18"] },
  "s2u4-6": { eng: "eqBuilder", prompt: "46 + 37 = ? 把算式拼完整", tokens: ["46", "37", "83", "73", "+", "−", "="], answer: ["46", "+", "37", "=", "83"] },

  "s2u5-0": { eng: "eqBuilder", prompt: "小明有 15 张卡片，小红有 9 张，小明比小红多几张？", tokens: ["15", "9", "6", "24", "+", "−", "="], answer: ["15", "−", "9", "=", "6"] },
  "s2u5-1": { eng: "eqBuilder", prompt: "小红有 7 颗糖，小明有 12 颗，小红比小明少几颗？", tokens: ["12", "7", "5", "19", "+", "−", "="], answer: ["12", "−", "7", "=", "5"] },
  "s2u5-2": { eng: "eqBuilder", prompt: "比 8 多 5 的数是几？把算式拼出来", tokens: ["8", "5", "13", "3", "+", "−", "="], answer: ["8", "+", "5", "=", "13"] },
  "s2u5-3": { eng: "eqBuilder", prompt: "比 12 少 4 的数是几？把算式拼出来", tokens: ["12", "4", "8", "16", "+", "−", "="], answer: ["12", "−", "4", "=", "8"] },
  "s2u5-4": { eng: "eqBuilder", prompt: "小军有 18 支铅笔，比小丽多 5 支，小丽有多少支？", tokens: ["18", "5", "13", "23", "+", "−", "="], answer: ["18", "−", "5", "=", "13"] },

  "s2u6-0": { eng: "payCoins", name: "一支铅笔", price: 10, prompt: "一支铅笔 1 元：点一点人民币，正好付 1 元吧！" },
  "s2u6-1": { eng: "payCoins", name: "一个文具盒", price: 60, prompt: "一个文具盒 6 元：点一点人民币来付钱吧！" },
  "s2u6-2": {
    eng: "payCoins", name: "一本故事书", price: 120, prompt: "一本故事书 12 元：付 12 元，想想可以怎么付？",
    coins: [{ v: 100, label: "10 元" }, { v: 50, label: "5 元" }, { v: 10, label: "1 元" }, { v: 5, label: "5 角" }, { v: 1, label: "1 角" }]
  },

  "s2u7-0": { eng: "eqBuilder", prompt: "64 − 28 = ? 把算式拼完整", tokens: ["64", "28", "36", "92", "+", "−", "="], answer: ["64", "−", "28", "=", "36"] },
  "s2u7-1": { eng: "eqBuilder", prompt: "比 35 多 8 的数是几？把算式拼出来", tokens: ["35", "8", "43", "27", "+", "−", "="], answer: ["35", "+", "8", "=", "43"] },
  "s2u7-2": { eng: "eqBuilder", prompt: "56 − 27 = ? 把算式拼完整", tokens: ["56", "27", "29", "83", "+", "−", "="], answer: ["56", "−", "27", "=", "29"] }
};