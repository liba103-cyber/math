/* 题库生成器 + 出题助手
 * Q.N(q, answer, hint, explain) 数值题；Q.C(q, options, answerIndex, hint, explain) 选择题
 * Q.build([...]) 把「生成器描述」和「固定题」混合展开成题目数组。
 */
window.G1Q = (function () {
  "use strict";

  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function gcdv(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
  function fracs(n, d) { var k = gcdv(n, d); n /= k; d /= k; return d === 1 ? String(n) : n + "/" + d; }
  function opt4(ans, cand) {
    var set = [ans];
    cand.forEach(function (x) { if (x !== ans && set.indexOf(x) < 0) set.push(x); });
    while (set.length < 4) { var f = (Math.random() * 90 + 1).toFixed(2); if (set.indexOf(f) < 0) set.push(f); }
    set = set.slice(0, 4);
    for (var i = set.length - 1; i > 0; i--) { var j = ri(0, i); var t = set[i]; set[i] = set[j]; set[j] = t; }
    return { arr: set, idx: set.indexOf(ans) };
  }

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
    decMul: function (s) {
      var a = ri(11, 60);
      function f1(x) { return (x / 10).toFixed(1); }
      if (Math.random() < 0.5) {
        var b1 = ri(2, 9), ansT = a * b1;
        var arr = [ansT];
        [ansT + 1, ansT - 1, ansT + 10].forEach(function (v) { if (v > 0 && arr.indexOf(v) < 0) arr.push(v); });
        while (arr.length < 4) { var d = ansT + ri(-20, 20); if (d > 0 && arr.indexOf(d) < 0) arr.push(d); }
        for (var i = arr.length - 1; i > 0; i--) { var j = ri(0, i); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
        return C(f1(a) + " × " + b1 + " = ?", arr.map(f1), arr.indexOf(ansT), "先按整数乘法算，再看因数中一共有几位小数。");
      }
      var b2 = ri(11, 29), ansH = a * b2;
      function f2(x) { return (x / 100).toFixed(2); }
      var arr2 = [ansH];
      [ansH + 10, ansH - 10, ansH + 100].forEach(function (v) { if (v > 0 && arr2.indexOf(v) < 0) arr2.push(v); });
      while (arr2.length < 4) { var d2 = ansH + ri(-200, 200); if (d2 > 0 && arr2.indexOf(d2) < 0) arr2.push(d2); }
      for (var k = arr2.length - 1; k > 0; k--) { var m = ri(0, k); var t2 = arr2[k]; arr2[k] = arr2[m]; arr2[m] = t2; }
      return C(f1(a) + " × " + f1(b2) + " = ?", arr2.map(f2), arr2.indexOf(ansH), "先按整数乘法算，再看因数中一共有几位小数。");
    },
    decDiv: function (s) {
      var b = ri(2, 9), q = ri(11, 60), aT = b * q;
      function f(x) { return (x / 10).toFixed(1); }
      var arr = [q];
      [q + 1, q - 1, q + 10].forEach(function (v) { if (v > 0 && arr.indexOf(v) < 0) arr.push(v); });
      while (arr.length < 4) { var d = q + ri(-20, 20); if (d > 0 && arr.indexOf(d) < 0) arr.push(d); }
      for (var i = arr.length - 1; i > 0; i--) { var j = ri(0, i); var t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
      return C(f(aT) + " ÷ " + b + " = ?", arr.map(f), arr.indexOf(q), "按整数除法算，商的小数点要和被除数的小数点对齐。");
    },
    eqSolve: function (s) {
      var kind = ri(0, 3);
      if (kind === 0) { var a = ri(5, 30), x = ri(5, 30); return N("解方程：x + " + a + " = " + (x + a) + "，x = ?", x, "等式两边同时减去 " + a + "。"); }
      if (kind === 1) { var a2 = ri(5, 30), x2 = ri(5, 30); return N("解方程：x − " + a2 + " = " + (x2 - a2) + "，x = ?", x2, "等式两边同时加上 " + a2 + "。"); }
      if (kind === 2) { var a3 = ri(2, 9), x3 = ri(2, 12); return N("解方程：" + a3 + "x = " + (a3 * x3) + "，x = ?", x3, "等式两边同时除以 " + a3 + "。"); }
      var a4 = ri(2, 9), qv = ri(2, 12);
      return N("解方程：x ÷ " + a4 + " = " + qv + "，x = ?", a4 * qv, "等式两边同时乘 " + a4 + "。");
    },
    areaPar: function (s) { var a = ri(4, 20), h = ri(3, 12); return N("一个平行四边形的底是 " + a + " 厘米，高是 " + h + " 厘米，面积是多少平方厘米？", a * h, "平行四边形面积 = 底 × 高。"); },
    areaTri: function (s) { var a = ri(4, 20), h = ri(1, 6) * 2; return N("一个三角形的底是 " + a + " 厘米，高是 " + h + " 厘米，面积是多少平方厘米？", a * h / 2, "三角形面积 = 底 × 高 ÷ 2。"); },
    areaTrap: function (s) { var a = ri(2, 10), b = ri(a + 1, 15), h = ri(1, 6) * 2; return N("一个梯形的上底 " + a + " 厘米、下底 " + b + " 厘米、高 " + h + " 厘米，面积是多少平方厘米？", (a + b) * h / 2, "梯形面积 =（上底 + 下底）× 高 ÷ 2。"); },
    treePlant: function (s) {
      var step = ri(2, 10), seg = ri(3, 12), L = step * seg, kind = ri(0, 2);
      var q = "一条小路长 " + L + " 米，每隔 " + step + " 米栽一棵树，";
      if (kind === 0) return N(q + "两端都栽，一共要栽几棵？", seg + 1, "两端都栽：棵数 = 间隔数 + 1。");
      if (kind === 1) return N(q + "只在一端栽，一共要栽几棵？", seg, "一端栽：棵数 = 间隔数。");
      return N(q + "两端都不栽，一共要栽几棵？", seg - 1, "两端不栽：棵数 = 间隔数 − 1。");
    },
    gcdLcm: function (s) {
      var pairs = [[12, 18], [8, 12], [15, 20], [16, 24], [9, 12], [10, 15], [6, 8], [12, 16]];
      var p = pick(pairs), x = p[0], y = p[1];
      function g(a, b) { return b ? g(b, a % b) : a; }
      var gg = g(x, y), l = x / gg * y;
      if (s.want === "lcm") return N(x + " 和 " + y + " 的最小公倍数是几？", l, "先求最大公因数，再求最小公倍数。");
      return N(x + " 和 " + y + " 的最大公因数是几？", gg, "用列举法或短除法求最大公因数。");
    },
    fracAdd: function (s) {
      var d = ri(3, 9), a = ri(1, d - 1), b = ri(1, d - 1), sub = s.op === "−";
      if (sub) { if (a <= b) { var t = a; a = b + 1; b = t; if (a >= d) { d = Math.max(d, a + 1); } } }
      var num = sub ? a - b : a + b;
      if (num <= 0) num = 1;
      var right = num + "/" + d;
      var arr = [right, num + "/" + (2 * d), Math.max(1, num - 1) + "/" + d];
      for (var i = arr.length - 1; i > 0; i--) { var j = ri(0, i); var z = arr[i]; arr[i] = arr[j]; arr[j] = z; }
      return C(a + "/" + d + (sub ? " − " : " + ") + b + "/" + d + " = ?", arr, arr.indexOf(right), "同分母分数加减：分母不变，只把分子相加减。");
    },
    cubeVol: function (s) {
      if (s.shape === "cube") { var a = ri(2, 9); return N("棱长 " + a + " 厘米的正方体，体积是多少立方厘米？", a * a * a, "正方体体积 = 棱长 × 棱长 × 棱长。"); }
      var x = ri(2, 9), y = ri(2, 9), h = ri(2, 9);
      return N("长 " + x + " 厘米、宽 " + y + " 厘米、高 " + h + " 厘米的长方体，体积是多少立方厘米？", x * y * h, "长方体体积 = 长 × 宽 × 高。");
    },
    surface: function (s) {
      var a = ri(2, 8), b = ri(2, 8), h = ri(2, 8);
      return N("长 " + a + " 厘米、宽 " + b + " 厘米、高 " + h + " 厘米的长方体，表面积是多少平方厘米？", 2 * (a * b + a * h + b * h), "表面积 =（长×宽 + 长×高 + 宽×高）× 2。");
    },
    positionQ: function (s) {
      var col = ri(1, 9), row = ri(1, 9);
      while (col === row) row = ri(1, 9);
      var right = "(" + col + "," + row + ")";
      var arr = [right, "(" + row + "," + col + ")", "(" + col + "," + row + ",0)"];
      for (var i = arr.length - 1; i > 0; i--) { var j = ri(0, i); var z = arr[i]; arr[i] = arr[j]; arr[j] = z; }
      return C("小明坐在第 " + col + " 列第 " + row + " 行，用数对表示是？", arr, arr.indexOf(right), "数对先写列，再写行。");
    },
    fracMul: function (s) {
      if (Math.random() < 0.5) {
        var d1 = ri(2, 9), n1 = ri(1, d1 - 1), m = ri(2, 5);
        var ans = fracs(n1 * m, d1);
        var o = opt4(ans, [fracs(n1, d1 * m), fracs(n1 + m, d1), fracs(n1 * m, d1 * m), fracs(n1 * m + 1, d1)]);
        return C(fracs(n1, d1) + " × " + m + " = ?", o.arr, o.idx, "分数乘整数：分子乘整数，分母不变，能约分的先约分。");
      }
      var b1 = ri(2, 6), a1 = ri(1, b1 - 1), b2 = ri(2, 6), a2 = ri(1, b2 - 1);
      var ans2 = fracs(a1 * a2, b1 * b2);
      var o2 = opt4(ans2, [fracs(a1 * a2, b1 + b2), fracs(a1 + a2, b1 + b2), fracs(a1 * a2, b1 * b2 * 2), fracs(a1 + b2, a2 + b1)]);
      return C(fracs(a1, b1) + " × " + fracs(a2, b2) + " = ?", o2.arr, o2.idx, "分数乘分数：分子乘分子，分母乘分母，能约分的先约分。");
    },
    fracDiv: function (s) {
      var b1 = ri(2, 6), a1 = ri(1, b1 - 1), b2 = ri(2, 6), a2 = ri(1, b2 - 1);
      var ans = fracs(a1 * b2, b1 * a2);
      var o = opt4(ans, [fracs(a1 * a2, b1 * b2), fracs(a1 * b1, a2 * b2), fracs(a1 + b2, b1 + a2), "1"]);
      return C(fracs(a1, b1) + " ÷ " + fracs(a2, b2) + " = ?", o.arr, o.idx, "除以一个分数，等于乘这个分数的倒数。");
    },
    reciprocal: function (s) {
      var d = ri(2, 9), n = ri(1, d - 1);
      var ans = fracs(d, n);
      var o = opt4(ans, [fracs(n, d), "1", fracs(d + 1, n)]);
      return C(fracs(n, d) + " 的倒数是？", o.arr, o.idx, "求一个分数的倒数，把分子和分母调换位置。");
    },
    ratioSimplify: function (s) {
      var p = ri(1, 9), q = ri(1, 9);
      while (p === q) q = ri(1, 9);
      var k = ri(2, 6), a = p * k, b = q * k, g = gcdv(a, b);
      var ans = (a / g) + " : " + (b / g);
      var o = opt4(ans, [a + " : " + b, (b / g) + " : " + (a / g), (a / g + 1) + " : " + (b / g)]);
      return C(a + " : " + b + " 化成最简整数比是？", o.arr, o.idx, "比的前项和后项同时除以它们的最大公因数。");
    },
    ratioShare: function (s) {
      var p = ri(1, 5), q = ri(1, 5), k = ri(3, 9), total = (p + q) * k;
      return N("把 " + total + " 个苹果按 " + p + " : " + q + " 分给甲、乙两个班，甲班分到多少个？", p * k, "总份数 " + (p + q) + " 份，每份 " + k + " 个。");
    },
    circleC: function (s) {
      var d = ri(2, 10), c = +(d * 3.14).toFixed(2);
      var str = function (x) { return (+x).toFixed(2); };
      var o = opt4(str(c), [str(c + 3.14), str(c - 3.14), str(d * 3.14 * 2)]);
      return C("一个圆的直径是 " + d + " 厘米，它的周长是多少厘米？（π 取 3.14）", o.arr, o.idx, "圆的周长 C = πd。");
    },
    circleA: function (s) {
      var r = ri(2, 9), a = +(r * r * 3.14).toFixed(2);
      var str2 = function (x) { return (+x).toFixed(2); };
      var o = opt4(str2(a), [str2(a / 2), str2(r * 2 * 3.14), str2(a * 2)]);
      return C("一个圆的半径是 " + r + " 厘米，它的面积是多少平方厘米？（π 取 3.14）", o.arr, o.idx, "圆的面积 S = πr²。");
    },
    pctOf: function (s) {
      var total = ri(2, 9) * 10, pct = ri(1, 9) * 10, ans = (total / 10) * (pct / 10);
      return N(total + " 的 " + pct + "% 是多少？", ans, "求一个数的百分之几：用乘法，把百分数化成分数或小数。");
    },
    cylinderV: function (s) {
      var S = ri(1, 8) * 3, h = ri(2, 9);
      if (s.shape === "cone") return N("一个圆锥的底面积是 " + S + " 平方厘米，高是 " + h + " 厘米，它的体积是多少立方厘米？", S * h / 3, "圆锥的体积 = 底面积 × 高 ÷ 3。");
      return N("一个圆柱的底面积是 " + S + " 平方厘米，高是 " + h + " 厘米，它的体积是多少立方厘米？", S * h, "圆柱的体积 = 底面积 × 高。");
    },
    proportion: function (s) {
      var a = ri(2, 9), b = ri(2, 6), t = ri(2, 4);
      return N("解比例：x : " + b + " = " + (a * t) + " : " + (b * t) + "，x = ?", a, "比例的内项之积等于外项之积。");
    },
    discount: function (s) {
      var price = ri(3, 20) * 10, zhe = pick([7, 8, 9]);
      var zname = { 7: "七", 8: "八", 9: "九" }[zhe];
      return N("一件商品原价 " + price + " 元，打" + zname + "折出售，现价多少元？", price * zhe / 10, "打" + zname + "折就是按原价的 " + (zhe * 10) + "% 出售。");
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