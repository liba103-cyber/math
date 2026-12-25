/* 题库生成器 + 出题助手
 * Q.N(q, answer, hint, explain) 数值题；Q.C(q, options, answerIndex, hint, explain) 选择题
 * Q.build([...]) 把「生成器描述」和「固定题」混合展开成题目数组。
 */
window.G1Q = (function () {
  "use strict";

  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  function N(q, a, hint, explain) {
    return { type: "num", q: q, a: a, hint: hint || "", explain: explain || "" };
  }
  function C(q, options, a, hint, explain) {
    return { type: "choice", q: q, options: options, a: a, hint: hint || "", explain: explain || "" };
  }
  function tpl(str, o) {
    return str.replace(/\{(\w+)\}/g, function (m, k) { return o[k]; });
  }

  var WORD_ADD = {
    apple: "盘子里有 {a} 个苹果，妈妈又放进 {b} 个，现在一共有多少个苹果？",
    bird: "树上有 {a} 只小鸟，又飞来 {b} 只，现在一共有多少只小鸟？",
    kid: "操场上有 {a} 个小朋友，又来了 {b} 个，现在一共有多少个小朋友？",
    book: "书架上有 {a} 本书，又放上 {b} 本，现在一共有多少本书？"
  };
  var WORD_SUB = {
    apple: "盘子里有 {a} 个苹果，吃掉了 {b} 个，还剩多少个苹果？",
    bird: "树上有 {a} 只小鸟，飞走了 {b} 只，还剩多少只小鸟？",
    book: "书架上有 {a} 本书，借走了 {b} 本，还剩多少本书？",
    kid: "操场上有 {a} 个小朋友，走掉了 {b} 个，还剩多少个小朋友？"
  };

  var GEN = {
    add: function (s) {
      var max = s.max || 5, min = (s.min == null ? 1 : s.min);
      var a = ri(min, Math.max(min, max - min));
      var b = ri(min, Math.max(min, max - a));
      return N(a + " + " + b + " = ?", a + b, "先记住 " + a + "，再接着数 " + b + " 个。");
    },
    sub: function (s) {
      var max = s.max || 5;
      var a = ri(2, max);
      var b = ri(1, a - 1);
      return N(a + " − " + b + " = ?", a - b, "从 " + a + " 开始，往前倒数 " + b + " 个。");
    },
    cmp: function (s) {
      var max = s.max || 5;
      var a = ri(0, max), b = ri(0, max);
      var idx = a === b ? 2 : (a > b ? 0 : 1);
      return C(a + " ○ " + b + "，○ 里应该填什么？", [">", "<", "="], idx, "先想一想：哪边的数更大？");
    },
    split: function (s) {
      var t = s.total || 5;
      var part = ri(1, t - 1);
      var ans = t - part;
      if (Math.random() < 0.5) {
        return N(t + " 可以分成 " + part + " 和几？", ans, "想一想：" + part + " 和几合起来是 " + t + "？");
      }
      return N("几和 " + part + " 合起来是 " + t + "？", ans, t + " 可以分成 " + part + " 和几呢？");
    },
    missing: function (s) {
      var max = s.max || 5;
      var a = ri(1, max - 1);
      var b = ri(1, max - a);
      var sum = a + b;
      if (Math.random() < 0.5) return N(a + " + □ = " + sum, b, "想：" + a + " 加几等于 " + sum + "？");
      return N("□ + " + b + " = " + sum, a, "想：几加 " + b + " 等于 " + sum + "？");
    },
    missingSub: function (s) {
      var max = s.max || 18;
      var a = ri(11, max);
      var u = a % 10;
      var b = u >= 1 ? ri(u + 1, 9) : ri(2, 9);
      var res = a - b;
      if (Math.random() < 0.5) return N(a + " − □ = " + res, b, "想：" + a + " 减几等于 " + res + "？");
      return N("□ − " + b + " = " + res, a, "想：几减 " + b + " 等于 " + res + "？");
    },
    add3: function (s) {
      var max = s.max || 10;
      var a = ri(1, max - 2);
      var b = ri(1, max - a - 1);
      var c = ri(1, max - a - b);
      return N(a + " + " + b + " + " + c + " = ?", a + b + c, "从左往右算：先算前两个。");
    },
    sub3: function (s) {
      var max = s.max || 10;
      var a = ri(4, max);
      var b = ri(1, a - 2);
      var c = ri(1, a - b);
      return N(a + " − " + b + " − " + c + " = ?", a - b - c, "从左往右算：先算前两个。");
    },
    mix: function (s) {
      var max = s.max || 10;
      if (Math.random() < 0.5) {
        var a = ri(1, max - 1);
        var b = ri(1, max - a);
        var sum = a + b;
        var c = ri(1, sum);
        return N(a + " + " + b + " − " + c + " = ?", sum - c, "先算加法，再算减法：从左往右。");
      }
      var x = ri(2, max);
      var y = ri(1, x - 1);
      var d = x - y;
      var e = ri(1, max - d);
      return N(x + " − " + y + " + " + e + " = ?", d + e, "先算减法，再算加法：从左往右。");
    },
    carry: function (s) {
      var arr = Array.isArray(s.a) ? s.a : [s.a];
      var a = pick(arr);
      var bmin = s.bmin == null ? 2 : s.bmin;
      var bmax = s.bmax == null ? 9 : s.bmax;
      var lo = Math.max(bmin, 11 - a);
      if (lo > bmax) lo = bmax;
      var b = ri(lo, bmax);
      return N(a + " + " + b + " = ?", a + b, "凑十法：把 " + b + " 拆开，先让 " + a + " 凑成 10。");
    },
    subb: function (s) {
      var bs = s.b != null ? (Array.isArray(s.b) ? s.b : [s.b]) : null;
      var b = bs ? pick(bs) : ri(s.bmin == null ? 2 : s.bmin, s.bmax == null ? 9 : s.bmax);
      var u = ri(1, b - 1);
      var a = 10 + u;
      return N(a + " − " + b + " = ?", a - b, "破十法：10 − " + b + " = " + (10 - b) + "，" + (10 - b) + " + " + u + " = " + (a - b) + "。");
    },
    tens: function (s) {
      if (Math.random() < 0.5) {
        var t1 = ri(1, 8);
        var t2 = ri(1, 10 - t1);
        return N(t1 * 10 + " + " + t2 * 10 + " = ?", (t1 + t2) * 10, "想成几个十：" + t1 + " 个十 + " + t2 + " 个十。");
      }
      var u1 = ri(2, 10);
      var u2 = ri(1, u1 - 1);
      return N(u1 * 10 + " − " + u2 * 10 + " = ?", (u1 - u2) * 10, "想成几个十：" + u1 + " 个十 − " + u2 + " 个十。");
    },
    twoAdd1: function (s) {
      var a, b;
      if (s.carry) {
        do { a = ri(11, 89); } while (a % 10 < 1);
        b = ri(10 - (a % 10), 9);
      } else {
        do { a = ri(11, 89); } while (a % 10 < 1 || a % 10 > 8);
        b = ri(1, 9 - (a % 10));
      }
      return N(a + " + " + b + " = ?", a + b, s.carry ? "个位满十，向十位进 1。" : "先算个位：" + (a % 10) + " + " + b + "。");
    },
    twoAdd10: function (s) {
      var a = ri(11, 79);
      var maxT = Math.floor((100 - a) / 10);
      if (maxT < 1) maxT = 1;
      var b = ri(1, maxT) * 10;
      return N(a + " + " + b + " = ?", a + b, "先算十位：" + Math.floor(a / 10) + " 个十 + " + (b / 10) + " 个十。");
    },
    twoSub1: function (s) {
      var a, b;
      if (s.borrow) {
        do { a = ri(21, 99); } while (a % 10 > 8);
        b = ri(a % 10 + 1, 9);
      } else {
        do { a = ri(21, 99); } while (a % 10 < 1);
        b = ri(1, a % 10);
      }
      return N(a + " − " + b + " = ?", a - b, s.borrow ? "个位不够减，向十位借 1 当 10。" : "先算个位：" + (a % 10) + " − " + b + "。");
    },
    twoSub10: function (s) {
      var a = ri(21, 99);
      var maxT = Math.floor((a - 1) / 10);
      var b = ri(1, maxT) * 10;
      return N(a + " − " + b + " = ?", a - b, "先算十位：" + Math.floor(a / 10) + " 个十 − " + (b / 10) + " 个十。");
    },
    twoAdd2: function (s) {
      var a, b, guard = 0;
      do {
        a = ri(12, 88);
        b = ri(12, 99 - a);
        if (b < 12) { guard++; continue; }
        guard++;
      } while ((((a % 10) + (b % 10)) >= 10) !== !!s.carry && guard < 200);
      return N(a + " + " + b + " = ?", a + b, s.carry ? "个位满十，向十位进 1，别忘加上进位的 1。" : "相同数位对齐，从个位加起。");
    },
    twoSub2: function (s) {
      var a, b, guard = 0;
      do {
        a = ri(31, 99);
        b = ri(12, a - 11);
        guard++;
      } while ((((a % 10) < (b % 10))) !== !!s.borrow && guard < 200);
      return N(a + " − " + b + " = ?", a - b, s.borrow ? "个位不够减，从十位退 1 当 10。" : "相同数位对齐，从个位减起。");
    },
    moreLess: function (s) {
      var a = ri(11, 60);
      var b = ri(3, a - 1);
      if (Math.random() < 0.5) return N(a + " 比 " + b + " 多几？", a - b, "求多几，用大数减小数：" + a + " − " + b + "。");
      return N(b + " 比 " + a + " 少几？", a - b, "求少几，也用大数减小数：" + a + " − " + b + "。");
    },
    moreAdd: function (s) {
      var a = ri(5, 40), d = ri(2, 9);
      return N("比 " + a + " 多 " + d + " 的数是几？", a + d, "求比一个数多几，用加法：" + a + " + " + d + "。");
    },
    moreSub: function (s) {
      var a = ri(15, 60), d = ri(2, 9);
      return N("比 " + a + " 少 " + d + " 的数是几？", a - d, "求比一个数少几，用减法：" + a + " − " + d + "。");
    },
    mul: function (s) {
      var arr = s.a != null ? (Array.isArray(s.a) ? s.a : [s.a]) : [2, 3, 4, 5, 6, 7, 8, 9];
      var a = pick(arr);
      var bmin = s.bmin == null ? 1 : s.bmin, bmax = s.bmax == null ? 9 : s.bmax;
      var b = ri(bmin, bmax);
      return N(a + " × " + b + " = ?", a * b, "想乘法口诀，算出 " + a + " 乘 " + b + "。");
    },
    div: function (s) {
      var arr = s.b != null ? (Array.isArray(s.b) ? s.b : [s.b]) : [2, 3, 4, 5, 6, 7, 8, 9];
      var b = pick(arr), qv = ri(s.qmin == null ? 1 : s.qmin, s.qmax == null ? 9 : s.qmax);
      var a = b * qv;
      return N(a + " ÷ " + b + " = ?", qv, "想口诀：几乘 " + b + " 等于 " + a + "？");
    },
    divRem: function (s) {
      var b = ri(2, 9), qv = ri(2, 9), r = ri(1, b - 1), a = b * qv + r;
      if (s.want === "quo") return N(a + " ÷ " + b + " 的商是几？", qv, "余数要比除数 " + b + " 小。");
      return N(a + " ÷ " + b + " 的余数是几？", r, "余数一定要比除数 " + b + " 小。");
    },
    chain100: function (s) {
      if (Math.random() < 0.5) {
        var a = ri(10, 60), b = ri(5, 100 - a), sum = a + b;
        var c = ri(1, Math.min(30, sum));
        return N(a + " + " + b + " − " + c + " = ?", sum - c, "从左往右算：先算 " + a + " + " + b + " = " + sum + "，再减 " + c + "。");
      }
      var x = ri(30, 99), y = ri(5, x - 1), d = x - y;
      var e = ri(1, Math.min(30, 100 - d));
      return N(x + " − " + y + " + " + e + " = ?", d + e, "从左往右算：先算 " + x + " − " + y + " = " + d + "，再加 " + e + "。");
    },
    twoLevel: function (s) {
      var kind = ri(0, 3);
      if (kind === 0) {
        var b = ri(2, 9), c = ri(2, 9), bc = b * c;
        var a = ri(1, Math.max(1, 90 - bc));
        return N(a + " + " + b + " × " + c + " = ?", a + bc, "先乘后加：先算 " + b + " × " + c + " = " + bc + "。");
      }
      if (kind === 1) {
        var b2 = ri(2, 9), c2 = ri(2, 9), p = b2 * c2;
        var a2 = ri(1, Math.max(1, 100 - p));
        return N(b2 + " × " + c2 + " + " + a2 + " = ?", p + a2, "先乘后加：先算 " + b2 + " × " + c2 + " = " + p + "。");
      }
      if (kind === 2) {
        var b3 = ri(2, 9), c3 = ri(2, 9), p3 = b3 * c3;
        var d3 = ri(1, p3 - 1);
        return N(p3 + " − " + d3 + " = ?", p3 - d3, "先算乘法，再算减法。");
      }
      var qv = ri(2, 9), b4 = ri(2, 9), a4 = qv * b4;
      var d4 = ri(1, 30);
      return N(a4 + " ÷ " + b4 + " + " + d4 + " = ?", qv + d4, "先算除法 " + a4 + " ÷ " + b4 + " = " + qv + "。");
    },
    bracket: function (s) {
      var c = ri(2, 5);
      if (Math.random() < 0.6) {
        var a = ri(2, 9), b = ri(1, 9 - a < 1 ? 1 : 9 - a), sum = a + b;
        return N("(" + a + " + " + b + ") × " + c + " = ?", sum * c, "先算小括号里的：" + a + " + " + b + " = " + sum + "。");
      }
      var x = ri(4, 9), y = ri(1, x - 1), d = x - y;
      return N("(" + x + " − " + y + ") × " + c + " = ?", d * c, "先算小括号里的：" + x + " − " + y + " = " + d + "。");
    },
    mulTens: function (s) {
      var t = ri(2, 9), a = t * 10;
      if (Math.random() < 0.35) a *= 10;
      var b = ri(2, 9);
      var core = a / (a % 100 === 0 ? 100 : 10);
      return N(a + " × " + b + " = ?", a * b, "先算 " + core + " × " + b + "，再添 0。");
    },
    mulBig: function (s) {
      var a = ri(12, 999), b = ri(2, 9);
      return N(a + " × " + b + " = ?", a * b, "从个位乘起，哪一位满几十就向前一位进几。");
    },
    add3digit: function (s) {
      var a = ri(100, 450), b = ri(100, 999 - a);
      return N(a + " + " + b + " = ?", a + b, "相同数位对齐，从个位加起，满十进一。");
    },
    sub3digit: function (s) {
      var a = ri(300, 999), b = ri(100, a - 100);
      return N(a + " − " + b + " = ?", a - b, "相同数位对齐，从个位减起，不够减向前一位借 1。");
    },
    divBig: function (s) {
      var b = ri(2, 9), qv = ri(11, Math.floor(999 / b)), a = b * qv;
      return N(a + " ÷ " + b + " = ?", qv, "从被除数的最高位除起，除到哪一位，商就写在哪一位。");
    },
    divBigRem: function (s) {
      var a = ri(100, 999), b = ri(2, 9);
      var qv = Math.floor(a / b), r = a % b;
      if (s.want === "quo") return N(a + " ÷ " + b + " 的商是几？", qv, "余数要比除数 " + b + " 小。");
      return N(a + " ÷ " + b + " 的余数是几？", r, "余数一定要比除数 " + b + " 小。");
    },
    mul2: function (s) {
      var a = ri(12, 49), b = ri(12, 29);
      return N(a + " × " + b + " = ?", a * b, "先用第二个数的个位乘，再用十位乘，最后把两次结果加起来。");
    },
    perimeterRect: function (s) {
      var a = ri(4, 15), b = ri(2, 12);
      if (a === b) b = a - 1;
      return N("长 " + a + " 厘米、宽 " + b + " 厘米的长方形，周长是多少厘米？", 2 * (a + b), "长方形周长 =（长 + 宽）× 2。");
    },
    perimeterSquare: function (s) {
      var a = ri(3, 12);
      return N("边长 " + a + " 厘米的正方形，周长是多少厘米？", 4 * a, "正方形周长 = 边长 × 4。");
    },
    areaRect: function (s) {
      var a = ri(4, 15), b = ri(2, 12);
      if (a === b) b = a - 1;
      return N("长 " + a + " 厘米、宽 " + b + " 厘米的长方形，面积是多少平方厘米？", a * b, "长方形面积 = 长 × 宽。");
    },
    areaSquare: function (s) {
      var a = ri(3, 12);
      return N("边长 " + a + " 厘米的正方形，面积是多少平方厘米？", a * a, "正方形面积 = 边长 × 边长。");
    },
    timesQ: function (s) {
      var b = ri(2, 9), k = ri(2, 9), a = b * k;
      if (Math.random() < 0.5) return N(a + " 是 " + b + " 的几倍？", k, "求一个数是另一个数的几倍，用除法：" + a + " ÷ " + b + "。");
      return N(b + " 的 " + k + " 倍是多少？", a, "求一个数的几倍是多少，用乘法：" + b + " × " + k + "。");
    },
    fracCmp: function (s) {
      var den = ri(3, 9), a = ri(1, den - 1), c = ri(1, den - 1);
      while (c === a) c = ri(1, den - 1);
      var opts = [a + "/" + den, c + "/" + den, "一样大"];
      var idx = a > c ? 0 : 1;
      return C(a + "/" + den + " 和 " + c + "/" + den + "，哪个大？", opts, idx, "分母相同，分子大的分数就大。");
    },
    fracPart: function (s) {
      var den = ri(2, 9), k = ri(1, 9), total = den * k;
      return N("把 " + total + " 个苹果平均分成 " + den + " 份，每份是几个？", k, total + " ÷ " + den + " = " + k + "。");
    },
    mul3x2: function (s) {
      var a = ri(101, 999), b = ri(11, 99);
      return N(a + " × " + b + " = ?", a * b, "先用两位数个位上的数去乘，再用十位上的数去乘，最后把两次积相加。");
    },
    div2digit: function (s) {
      var b = ri(11, 99);
      var qv = ri(2, Math.max(2, Math.floor(999 / b)));
      var a = b * qv;
      return N(a + " ÷ " + b + " = ?", qv, "把除数看作和它接近的整十数来试商。");
    },
    div2rem: function (s) {
      var a = ri(100, 999), b = ri(11, 99);
      return N(a + " ÷ " + b + " 的余数是几？", a % b, "试商后，余数一定要比除数小。");
    },
    decAdd: function (s) {
      var sub = s.op === "−";
      var a, b, ans;
      if (sub) { a = ri(25, 99); b = ri(11, a - 5); ans = a - b; }
      else { a = ri(11, 60); b = ri(11, 60); ans = a + b; }
      function f(x) { return (x / 10).toFixed(1); }
      var set = [ans];
      [ans + 1, ans - 1, ans + 10].forEach(function (v) { if (v > 0 && set.indexOf(v) < 0) set.push(v); });
      while (set.length < 4) { var d = ans + ri(-20, 20); if (d > 0 && set.indexOf(d) < 0) set.push(d); }
      for (var si = set.length - 1; si > 0; si--) { var sj = ri(0, si); var st = set[si]; set[si] = set[sj]; set[sj] = st; }
      return C(f(a) + (sub ? " − " : " + ") + f(b) + " = ?", set.map(f), set.indexOf(ans), "小数点对齐，也就是相同数位对齐。");
    },
    triangleAngle: function (s) {
      var a = ri(20, 80), b = ri(20, 150 - a);
      var c = 180 - a - b;
      return N("三角形中，∠1 = " + a + "°，∠2 = " + b + "°，∠3 是多少度？", c, "三角形内角和是 180°。");
    },
    mean3: function (s) {
      var m = ri(8, 40), d1 = ri(-6, 6), d2 = ri(-6, 6);
      var x = m + d1, y = m + d2, z = 3 * m - x - y;
      return N("三个数 " + x + "、" + y + "、" + z + " 的平均数是多少？", m, "平均数 = 总和 ÷ 个数。");
    },
    chicken: function (s) {
      var h = ri(8, 15), r = ri(2, h - 2), c = h - r, legs = 2 * c + 4 * r;
      return N("鸡兔同笼：一共 " + h + " 个头，" + legs + " 只脚。兔有几只？", r, "假设全是鸡，脚少了 " + (legs - 2 * h) + " 只；每换一只兔多 2 只脚。");
    },
    wordAdd: function (s) {
      var max = s.max || 18;
      var a = max <= 20 ? ri(2, max - 3) : ri(12, Math.min(60, max - 15));
      var b = ri(1, Math.max(1, max - a));
      var scenes = s.scene || ["apple", "bird", "kid"];
      var key = pick(scenes);
      return N(tpl(WORD_ADD[key], { a: a, b: b }), a + b, "求“一共”，用加法：" + a + " + " + b + "。");
    },
    wordSub: function (s) {
      var max = s.max || 18;
      var a = max <= 20 ? ri(3, max - 1) : ri(20, max);
      var b = ri(1, a - 1);
      var scenes = s.scene || ["apple", "bird", "book"];
      var key = pick(scenes);
      return N(tpl(WORD_SUB[key], { a: a, b: b }), a - b, "求“还剩”，用减法：" + a + " − " + b + "。");
    }
  };

  function gen(spec) {
    var fn = GEN[spec.gen];
    if (!fn) throw new Error("未知题型: " + spec.gen);
    var out = [], n = spec.n || 1;
    for (var i = 0; i < n; i++) out.push(fn(spec));
    return out;
  }

  function build(list) {
    var out = [];
    list.forEach(function (it) {
      if (it && it.gen) out = out.concat(gen(it));
      else out.push(it);
    });
    return out;
  }

  return { N: N, C: C, build: build };
})();