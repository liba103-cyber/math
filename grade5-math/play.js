/* 互动课堂引擎 —— 让孩子“玩着学”，不靠刷题
 * 每个引擎提供 init / view / act / done 四个方法，
 * 由 app.js 在知识点流程的「玩一玩」阶段调用。
 */
window.G1PLAY = (function () {
  "use strict";

  var PALETTE = ["#FF8A3D", "#69C9FF", "#5FCF86", "#FFD152", "#B79CFF", "#FF9EC4"];

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ---------- 小图标（60x60） ---------- */
  var ICONS = {
    apple:
      '<svg viewBox="0 0 60 60"><path d="M30 18 C26 10 18 8 13 12 C17 18 24 20 30 20 Z" fill="#5FCF86" stroke="#3B3345" stroke-width="2.5" stroke-linejoin="round"/><path d="M30 17 L30 24" stroke="#8A5A2B" stroke-width="4" stroke-linecap="round"/><circle cx="30" cy="36" r="19" fill="#FF6B6B" stroke="#3B3345" stroke-width="3"/><ellipse cx="23" cy="31" rx="4" ry="6" fill="#fff" opacity=".45"/></svg>',
    star:
      '<svg viewBox="0 0 60 60"><path d="M30 6 L37 22 L55 24 L41 37 L45 55 L30 45 L15 55 L19 37 L5 24 L23 22 Z" fill="#FFD152" stroke="#3B3345" stroke-width="3" stroke-linejoin="round"/></svg>',
    chick:
      '<svg viewBox="0 0 60 60"><ellipse cx="28" cy="36" rx="19" ry="17" fill="#FFD152" stroke="#3B3345" stroke-width="3"/><circle cx="36" cy="32" r="3.4" fill="#3B3345"/><path d="M44 35 L55 39 L44 43 Z" fill="#FF8A3D" stroke="#3B3345" stroke-width="2.5" stroke-linejoin="round"/><path d="M10 33 Q18 44 26 46" fill="none" stroke="#3B3345" stroke-width="2.5" stroke-linecap="round"/><path d="M20 52 L18 58 M28 53 L28 59" stroke="#FF8A3D" stroke-width="3" stroke-linecap="round"/></svg>',
    fish:
      '<svg viewBox="0 0 60 60"><path d="M8 30 L22 18 L22 42 Z" fill="#69C9FF" stroke="#3B3345" stroke-width="3" stroke-linejoin="round"/><ellipse cx="36" cy="30" rx="20" ry="14" fill="#69C9FF" stroke="#3B3345" stroke-width="3"/><circle cx="44" cy="27" r="3" fill="#3B3345"/></svg>',
    flower:
      '<svg viewBox="0 0 60 60"><g fill="#FF9EC4" stroke="#3B3345" stroke-width="2.5"><circle cx="30" cy="14" r="10"/><circle cx="46" cy="26" r="10"/><circle cx="40" cy="45" r="10"/><circle cx="20" cy="45" r="10"/><circle cx="14" cy="26" r="10"/></g><circle cx="30" cy="31" r="9" fill="#FFD152" stroke="#3B3345" stroke-width="3"/></svg>',
    balloon:
      '<svg viewBox="0 0 60 60"><ellipse cx="30" cy="24" rx="14" ry="17" fill="#B79CFF" stroke="#3B3345" stroke-width="3"/><path d="M30 41 L30 52" stroke="#3B3345" stroke-width="3" stroke-linecap="round"/><path d="M25 40 L30 47 L35 40" fill="none" stroke="#3B3345" stroke-width="2.5" stroke-linejoin="round"/></svg>',
    rabbit:
      '<svg viewBox="0 0 60 60"><ellipse cx="20" cy="16" rx="6" ry="13" fill="#FFE3EE" stroke="#3B3345" stroke-width="3"/><ellipse cx="40" cy="16" rx="6" ry="13" fill="#FFE3EE" stroke="#3B3345" stroke-width="3"/><circle cx="30" cy="36" r="17" fill="#FFE3EE" stroke="#3B3345" stroke-width="3"/><circle cx="24" cy="34" r="2.6" fill="#3B3345"/><circle cx="36" cy="34" r="2.6" fill="#3B3345"/><ellipse cx="30" cy="41" rx="4" ry="3" fill="#FF9EC4" stroke="#3B3345" stroke-width="2"/></svg>',
    carrot:
      '<svg viewBox="0 0 60 60"><path d="M22 24 L38 24 L30 55 Z" fill="#FF8A3D" stroke="#3B3345" stroke-width="3" stroke-linejoin="round"/><path d="M30 24 Q22 11 17 13 Q24 17 29 24 M30 24 Q30 9 35 7 Q35 16 32 24" fill="#5FCF86" stroke="#3B3345" stroke-width="2.5" stroke-linejoin="round"/></svg>',
    cat:
      '<svg viewBox="0 0 60 60"><path d="M13 26 L10 8 L27 16 Z" fill="#FF9A52" stroke="#3B3345" stroke-width="3" stroke-linejoin="round"/><path d="M47 26 L50 8 L33 16 Z" fill="#FF9A52" stroke="#3B3345" stroke-width="3" stroke-linejoin="round"/><circle cx="30" cy="35" r="18" fill="#FF9A52" stroke="#3B3345" stroke-width="3"/><circle cx="24" cy="33" r="2.6" fill="#3B3345"/><circle cx="36" cy="33" r="2.6" fill="#3B3345"/><path d="M27 41 Q30 45 33 41" fill="none" stroke="#3B3345" stroke-width="2.5" stroke-linecap="round"/><path d="M4 36 L14 38 M4 43 L14 41 M56 36 L46 38 M56 43 L46 41" stroke="#3B3345" stroke-width="2" stroke-linecap="round"/></svg>',
    ball:
      '<svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="22" fill="#69C9FF" stroke="#3B3345" stroke-width="3"/><path d="M12 26 Q30 36 48 26 M12 38 Q30 28 48 38" fill="none" stroke="#3B3345" stroke-width="2.5" opacity=".45"/><ellipse cx="23" cy="20" rx="5" ry="3" fill="#fff" opacity=".55"/></svg>'
  };
  function ico(kind) {
    return '<span class="pl-ico">' + (ICONS[kind] || ICONS.star) + "</span>";
  }

  /* ---------- 形状（64x64） ---------- */
  var SHAPES = {
    circle: '<circle cx="32" cy="32" r="24" fill="{F}" stroke="#3B3345" stroke-width="3"/>',
    square: '<rect x="10" y="10" width="44" height="44" rx="3" fill="{F}" stroke="#3B3345" stroke-width="3"/>',
    rect: '<rect x="4" y="17" width="56" height="30" rx="3" fill="{F}" stroke="#3B3345" stroke-width="3"/>',
    triangle: '<path d="M32 8 L56 52 L8 52 Z" fill="{F}" stroke="#3B3345" stroke-width="3" stroke-linejoin="round"/>',
    parallelogram: '<path d="M18 16 L58 16 L46 48 L6 48 Z" fill="{F}" stroke="#3B3345" stroke-width="3" stroke-linejoin="round"/>',
    cube: '<path d="M32 5 L57 15 L57 46 L32 57 L7 46 L7 15 Z" fill="{F}" stroke="#3B3345" stroke-width="3" stroke-linejoin="round"/><path d="M7 15 L32 26 L57 15 M32 26 L32 57" fill="none" stroke="#3B3345" stroke-width="3"/>',
    cuboid: '<path d="M6 24 L40 24 L54 12 L20 12 Z" fill="{F}" stroke="#3B3345" stroke-width="3" stroke-linejoin="round"/><rect x="6" y="24" width="34" height="26" fill="{F}" stroke="#3B3345" stroke-width="3"/><path d="M40 24 L54 12 L54 38 L40 50 Z" fill="{F}" stroke="#3B3345" stroke-width="3" stroke-linejoin="round"/>',
    cylinder: '<path d="M14 16 L14 46 A18 8 0 0 0 50 46 L50 16 Z" fill="{F}" stroke="#3B3345" stroke-width="3" stroke-linejoin="round"/><ellipse cx="32" cy="16" rx="18" ry="8" fill="{F}" stroke="#3B3345" stroke-width="3"/>',
    sphere: '<circle cx="32" cy="32" r="24" fill="{F}" stroke="#3B3345" stroke-width="3"/><path d="M11 30 Q32 40 53 30" fill="none" stroke="#3B3345" opacity=".35" stroke-width="3"/>',
    line: '<line x1="10" y1="32" x2="54" y2="32" stroke="#3B3345" stroke-width="5" stroke-linecap="round"/><circle cx="10" cy="32" r="5" fill="{F}" stroke="#3B3345" stroke-width="2.5"/><circle cx="54" cy="32" r="5" fill="{F}" stroke="#3B3345" stroke-width="2.5"/>',
    curve: '<path d="M8 42 Q22 8 32 32 T56 26" fill="none" stroke="#3B3345" stroke-width="5" stroke-linecap="round"/>',
    angleA: '<path d="M10 54 L30 10 L56 54" fill="none" stroke="#3B3345" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
    angleR: '<path d="M14 12 L14 52 L54 52" fill="none" stroke="#3B3345" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M14 40 L26 40 L26 52" fill="none" stroke="#3B3345" stroke-width="3" stroke-linejoin="round"/>',
    angleO: '<path d="M6 16 L32 46 L60 16" fill="none" stroke="#3B3345" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>',
    trapezoid: '<path d="M18 18 L46 18 L58 50 L6 50 Z" fill="{F}" stroke="#3B3345" stroke-width="3" stroke-linejoin="round"/>'
  };
  function shape(kind, fill) {
    var t = SHAPES[kind];
    if (!t) return "";
    return '<svg viewBox="0 0 64 64">' + t.replace(/\{F\}/g, fill || "#FFD152") + "</svg>";
  }

  function fmtMoney(jiao) {
    if (jiao >= 10) {
      var y = Math.floor(jiao / 10), j = jiao % 10;
      return y + " 元" + (j ? " " + j + " 角" : "");
    }
    return jiao + " 角";
  }

  var ENG = {};

  /* ================= 1. 数字连线 ================= */
  ENG.connectDots = {
    init: function (cfg) {
      var from = cfg.from || 1, to = cfg.to || 10, step = cfg.step || 1;
      var nums = [];
      for (var n = from; n <= to; n += step) nums.push(n);
      var total = nums.length;
      var cols = total <= 12 ? 4 : 5;
      var rows = Math.ceil(total / cols);
      var cells = [];
      for (var i = 0; i < cols * rows; i++) cells.push(i);
      shuffle(cells);
      var pts = nums.map(function (v, k) {
        var cell = cells[k];
        var cx = cell % cols, cy = Math.floor(cell / cols);
        var x = ((cx + 0.5) / cols) * 100 + (Math.random() - 0.5) * (40 / cols);
        var y = ((cy + 0.5) / rows) * 100 + (Math.random() - 0.5) * (36 / rows);
        return { n: v, x: Math.max(9, Math.min(91, x)), y: Math.max(10, Math.min(90, y)) };
      });
      return { pts: pts, next: 0, order: [], done: false, msg: "" };
    },
    view: function (cfg, st) {
      var linePts = st.order.map(function (i) {
        return st.pts[i].x.toFixed(1) + "," + st.pts[i].y.toFixed(1);
      }).join(" ");
      var dots = st.pts.map(function (p, i) {
        var c = "pl-dot";
        if (i < st.next) c += " done";
        else if (i === st.next) c += " next";
        return '<button class="' + c + '" data-act="pl-dot" data-i="' + i + '" style="left:' + p.x.toFixed(1) + "%;top:" + p.y.toFixed(1) + '%">' + p.n + "</button>";
      }).join("");
      return (
        '<div class="pl-prompt">' + esc(cfg.prompt || "按顺序点一点，把数字连起来") + "</div>" +
        '<div class="pl-dots-board">' +
        '<svg class="pl-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">' +
        (linePts ? '<polyline points="' + linePts + '" vector-effect="non-scaling-stroke"/>' : "") + "</svg>" + dots +
        "</div>" +
        '<div class="pl-dot-meta">已经连了 <b>' + st.next + "</b> / " + st.pts.length + " 个" +
        (st.msg ? '　<span class="pl-hint">' + esc(st.msg) + "</span>" : "") + "</div>" +
        (st.done ? '<div class="pl-success">连好啦！按顺序数数，一个也没有漏！</div>' : "")
      );
    },
    act: function (cfg, st, act, data) {
      if (act !== "pl-dot" || st.done) return;
      var i = parseInt(data.i, 10);
      if (i === st.next) {
        st.order.push(i); st.next++; st.msg = "";
        if (st.next === st.pts.length) st.done = true;
      } else {
        st.msg = "再找找，下一个是 " + st.pts[st.next].n + " 哦";
      }
    },
    done: function (cfg, st) { return st.done; }
  };

  /* ================= 2. 点一点数一数 ================= */
  ENG.countTap = {
    init: function (cfg) {
      return { n: cfg.n, items: new Array(cfg.n).fill(false), clicks: 0, done: false };
    },
    view: function (cfg, st) {
      var items = st.items.map(function (on, i) {
        return '<button class="pl-item' + (on ? " done" : "") + '" data-act="pl-item" data-i="' + i + '">' +
          ico(cfg.icon || "star") + (on ? '<span class="pl-check">✓</span>' : "") + "</button>";
      }).join("");
      return (
        '<div class="pl-prompt">' + esc(cfg.prompt || "点一点，数一数，一共有几个？") + "</div>" +
        '<div class="pl-count-badge">已经数了 <b>' + st.clicks + "</b> 个</div>" +
        '<div class="pl-items">' + items + "</div>" +
        (st.done ? '<div class="pl-success">一共 <b>' + st.n + "</b> 个！</div>" : "")
      );
    },
    act: function (cfg, st, act, data) {
      if (act !== "pl-item" || st.done) return;
      var i = parseInt(data.i, 10);
      if (st.items[i]) return;
      st.items[i] = true; st.clicks++;
      if (st.clicks === st.n) st.done = true;
    },
    done: function (cfg, st) { return st.done; }
  };

  /* ================= 3. 点一点算一算（加减法、连加连减、加减混合） ================= */
  ENG.dotsMath = {
    init: function (cfg) {
      return { tokens: new Array(cfg.start).fill(true), i: 0, removed: 0, done: false };
    },
    view: function (cfg, st) {
      var steps = cfg.steps || [];
      var item = cfg.item || "apple";
      var cur = st.tokens.filter(Boolean).length;
      var expr = String(cfg.start);
      for (var k = 0; k < st.i; k++) expr += (steps[k].op === "+" ? " + " : " − ") + steps[k].n;

      var tokens = st.tokens.map(function (alive, idx) {
        return alive
          ? '<button class="pl-token" data-act="pl-token" data-i="' + idx + '">' + ico(item) + "</button>"
          : '<span class="pl-token dead">' + ico(item) + "</span>";
      }).join("");

      var ctrl = "";
      if (st.i < steps.length) {
        var step = steps[st.i];
        if (step.op === "+") {
          ctrl = '<div class="pl-add-btn"><button class="btn btn-orange btn-big" data-act="pl-addstep">再拿来 ' + step.n + " 个 →</button></div>";
        } else {
          var left = step.n - st.removed;
          ctrl = '<div class="pl-subhint">点掉 ' + step.n + " 个" + (step.n - st.removed !== step.n ? "（还差 " + left + " 个）" : "") + "，还剩几个呢？</div>";
        }
      }
      return (
        '<div class="pl-prompt">' + esc(cfg.prompt || "") + "</div>" +
        '<div class="pl-mathline"><span class="pl-expr">' + expr + '</span><span class="pl-eq">= ' + cur + "</span></div>" +
        '<div class="pl-tokens' + (st.i < steps.length && steps[st.i].op === "-" ? " picking" : "") + '">' + tokens + "</div>" +
        ctrl +
        (st.done ? '<div class="pl-success">算对啦！现在一共有 <b>' + cur + "</b> 个。</div>" : "")
      );
    },
    act: function (cfg, st, act, data) {
      if (st.done) return;
      var steps = cfg.steps || [];
      if (act === "pl-addstep") {
        var step = steps[st.i];
        if (!step || step.op !== "+") return;
        for (var i = 0; i < step.n; i++) st.tokens.push(true);
        st.i++; st.removed = 0;
        if (st.i === steps.length) st.done = true;
        return;
      }
      if (act === "pl-token") {
        var s2 = steps[st.i];
        if (!s2 || s2.op !== "-") return;
        var idx = parseInt(data.i, 10);
        if (!st.tokens[idx]) return;
        st.tokens[idx] = false;
        st.removed++;
        if (st.removed === s2.n) {
          st.i++; st.removed = 0;
          if (st.i === steps.length) st.done = true;
        }
      }
    },
    done: function (cfg, st) { return st.done; }
  };

  /* ================= 4. 分与合：两个盘子 ================= */
  ENG.splitBaskets = {
    init: function (cfg) {
      return { pile: cfg.total, left: 0, right: 0, splits: [], done: false };
    },
    view: function (cfg, st) {
      var item = cfg.item || "apple";
      var pile = "", l = "", r = "";
      for (var i = 0; i < st.pile; i++) pile += ico(item);
      for (var j = 0; j < st.left; j++) l += ico(item);
      for (var k = 0; k < st.right; k++) r += ico(item);
      var mid;
      if (st.pile === 0) {
        mid = '<span class="pl-split-text">' + cfg.total + " = " + st.left + " + " + st.right + "</span>" +
          '<button class="btn btn-sm btn-sky" data-act="pl-basket-reset">再分一种</button>';
      } else {
        mid = "<span>还剩 " + st.pile + " 个<br>点盘子来分</span>";
      }
      var found = st.splits.length
        ? '<div class="pl-found">已经找到 ' + st.splits.length + " 种分法：" + st.splits.join("、") + "</div>"
        : '<div class="pl-found">点左边的盘子或右边的盘子，把苹果一个一个分出去～</div>';
      return (
        '<div class="pl-prompt">' + esc(cfg.prompt || ("把 " + cfg.total + " 个分到两个盘子里，有几种分法？")) + "</div>" +
        '<div class="pl-pile">' + pile + "</div>" +
        '<div class="pl-baskets">' +
        '<button class="pl-basket" data-act="pl-basket" data-side="l"><span class="pl-basket-label">左盘</span><span class="pl-basket-items">' + l + '</span><span class="pl-basket-n">' + st.left + "</span></button>" +
        '<div class="pl-basket-mid">' + mid + "</div>" +
        '<button class="pl-basket" data-act="pl-basket" data-side="r"><span class="pl-basket-label">右盘</span><span class="pl-basket-items">' + r + '</span><span class="pl-basket-n">' + st.right + "</span></button>" +
        "</div>" + found +
        (st.done ? '<div class="pl-success">分与合真有趣：' + cfg.total + " 可以分成 " + st.left + " 和 " + st.right + "！</div>" : "")
      );
    },
    act: function (cfg, st, act, data) {
      if (act === "pl-basket") {
        if (st.pile <= 0) return;
        if (data.side === "l") st.left++; else st.right++;
        st.pile--;
        if (st.pile === 0) {
          var key = st.left + " 和 " + st.right;
          var dup = false;
          for (var i = 0; i < st.splits.length; i++) if (st.splits[i] === key) dup = true;
          if (!dup) st.splits.push(key);
          if (st.splits.length >= 2) st.done = true;
        }
        return;
      }
      if (act === "pl-basket-reset") {
        st.pile = cfg.total; st.left = 0; st.right = 0;
      }
    },
    done: function (cfg, st) { return st.done; }
  };

  /* ================= 5. 比一比（> < =） ================= */
  ENG.compareGroups = {
    init: function (cfg) { return { picked: null, done: false, msg: "" }; },
    view: function (cfg, st) {
      var a = cfg.a, b = cfg.b;
      function side(x) {
        if (cfg.asNumber) return '<span class="pl-big">' + x.n + "</span>";
        var out = "";
        for (var i = 0; i < x.n; i++) out += ico(x.icon || "star");
        return out;
      }
      var sym = st.picked === null ? "?" : st.picked;
      return (
        '<div class="pl-prompt">' + esc(cfg.prompt || "比一比：哪边多？选一个符号") + "</div>" +
        '<div class="pl-compare">' +
        '<div class="pl-cmp-card">' + side(a) + "</div>" +
        '<div class="pl-cmp-sym">' + sym + "</div>" +
        '<div class="pl-cmp-card">' + side(b) + "</div>" +
        "</div>" +
        '<div class="pl-cmp-btns">' +
        '<button data-act="pl-cmp" data-v="&gt;">&gt;</button>' +
        '<button data-act="pl-cmp" data-v="&lt;">&lt;</button>' +
        '<button data-act="pl-cmp" data-v="=">=</button>' +
        "</div>" +
        (st.msg ? '<div class="pl-hint" style="text-align:center;margin-top:10px">' + esc(st.msg) + "</div>" : "") +
        (st.done ? '<div class="pl-success">比对啦：' + (st.picked === ">" ? "左边多！" : (st.picked === "<" ? "右边多！" : "一样多！")) + "</div>" : "")
      );
    },
    act: function (cfg, st, act, data) {
      if (act !== "pl-cmp" || st.done) return;
      var v = data.v;
      var a = cfg.a.n, b = cfg.b.n;
      var right = a > b ? ">" : (a < b ? "<" : "=");
      if (v === right) { st.picked = v; st.done = true; st.msg = ""; }
      else st.msg = "再比一比：一个对一个地看，哪边多？";
    },
    done: function (cfg, st) { return st.done; }
  };

  /* ================= 6. 第几（排队） ================= */
  ENG.lineUp = {
    init: function (cfg) { return { picked: null, done: false, msg: "" }; },
    view: function (cfg, st) {
      var n = cfg.n, icons = cfg.icons || ["rabbit", "cat", "fish", "chick", "star"];
      var from = cfg.from || "front";
      var row = "";
      for (var i = 0; i < n; i++) {
        var label = from === "back" ? n - i : i + 1;
        row += '<div class="pl-lu' + (st.picked === i ? " done" : "") + '">' +
          '<button class="pl-lu-btn" data-act="pl-line" data-i="' + i + '">' + ico(icons[i % icons.length]) + "</button>" +
          '<span class="pl-lu-label">' + label + "</span></div>";
      }
      return (
        '<div class="pl-prompt">' + esc(cfg.prompt || "从前面数，点一点第 3 个小动物") + "</div>" +
        '<div class="pl-lineup">' + row + "</div>" +
        (st.msg ? '<div class="pl-hint" style="text-align:center">' + esc(st.msg) + "</div>" : "") +
        (st.done ? '<div class="pl-success">找对啦！' + (from === "back" ? "从后面数第 " + cfg.k + " 个" : "从前面数第 " + cfg.k + " 个") + "就是它！</div>" : "")
      );
    },
    act: function (cfg, st, act, data) {
      if (act !== "pl-line" || st.done) return;
      var i = parseInt(data.i, 10);
      var n = cfg.n, k = cfg.k, from = cfg.from || "front";
      var right = from === "back" ? n - k : k - 1;
      if (i === right) { st.picked = i; st.done = true; st.msg = ""; }
      else st.msg = "从" + (from === "back" ? "后面" : "前面") + "开始数：1、2、3……再找一找。";
    },
    done: function (cfg, st) { return st.done; }
  };

  /* ================= 7. 位置（上下左右） ================= */
  ENG.positionScene = {
    init: function (cfg) { return { picked: null, done: false, msg: "" }; },
    view: function (cfg, st) {
      var z = st.picked;
      function zone(id, label) {
        return '<button class="pl-zone pl-z-' + id + (z === id ? " done" : "") + '" data-act="pl-zone" data-z="' + id + '">' +
          (z === id ? ico(cfg.item || "ball") : esc(label)) + "</button>";
      }
      var table = '<svg viewBox="0 0 160 110"><rect x="18" y="26" width="124" height="18" rx="5" fill="#E8B884" stroke="#3B3345" stroke-width="4"/><rect x="28" y="44" width="10" height="46" rx="3" fill="#C98F55" stroke="#3B3345" stroke-width="4"/><rect x="122" y="44" width="10" height="46" rx="3" fill="#C98F55" stroke="#3B3345" stroke-width="4"/><rect x="46" y="44" width="68" height="26" rx="4" fill="#FFE8CC" stroke="#3B3345" stroke-width="3"/></svg>';
      return (
        '<div class="pl-prompt">' + esc(cfg.task || "把小球放到桌子的下面") + "</div>" +
        '<div class="pl-scene">' +
        zone("up", "上面") +
        zone("left", "左边") +
        '<div class="pl-scene-center"><div class="pl-sctable">' + table + "</div></div>" +
        zone("right", "右边") +
        zone("down", "下面") +
        "</div>" +
        (st.msg ? '<div class="pl-hint" style="text-align:center">' + esc(st.msg) + "</div>" : "") +
        (st.done ? '<div class="pl-success">放对啦！小球在桌子的' + ({ up: "上面", down: "下面", left: "左边", right: "右边" }[z]) + "。</div>" : "")
      );
    },
    act: function (cfg, st, act, data) {
      if (act !== "pl-zone" || st.done) return;
      if (data.z === cfg.target) { st.picked = data.z; st.done = true; st.msg = ""; }
      else st.msg = "再想一想：哪边是“" + ({ up: "上面", down: "下面", left: "左边", right: "右边" }[cfg.target]) + "”呢？";
    },
    done: function (cfg, st) { return st.done; }
  };

  /* ================= 8. 计数器（拨珠子） ================= */
  ENG.placeValue = {
    init: function (cfg) {
      var t = 0, o = 0;
      if (cfg.start) { t = Math.floor(cfg.start / 10); o = cfg.start % 10; }
      return { tens: t, ones: o, msg: "" };
    },
    val: function (st) { return st.tens * 10 + st.ones; },
    view: function (cfg, st) {
      var v = st.tens * 10 + st.ones;
      var done = v === cfg.target;
      function col(cls, name) {
        return '<div class="pl-pv-col ' + cls + '"><div class="pl-pv-name">' + name + "</div>" +
          '<div class="pl-pv-beads">' + beads(cls === "ones" ? st.ones : st.tens) + "</div>" +
          '<div class="pl-pv-btns">' +
          '<button data-act="pl-pv" data-c="' + cls + '" data-d="1">＋</button>' +
          '<button data-act="pl-pv" data-c="' + cls + '" data-d="-1">－</button>' +
          "</div></div>";
      }
      function beads(n) {
        var s = "";
        if (n > 12) n = 12;
        for (var i = 0; i < n; i++) s += '<span class="pl-pv-bead"></span>';
        return s;
      }
      return (
        '<div class="pl-prompt">' + esc(cfg.prompt || ("在计数器上拨出 " + cfg.target)) + "</div>" +
        '<div class="pl-pv">' + col("t", "十位") + col("ones", "个位") + "</div>" +
        '<div class="pl-pv-num">现在计数器上是 <b>' + v + "</b>　（十位 " + st.tens + " 颗，个位 " + st.ones + " 颗）</div>" +
        (st.msg ? '<div class="pl-hint" style="text-align:center">' + esc(st.msg) + "</div>" : "") +
        (done ? '<div class="pl-success">拨对啦！' + cfg.target + " = " + Math.floor(cfg.target / 10) + " 个十" + (cfg.target % 10 ? " 和 " + (cfg.target % 10) + " 个一" : "") + "。</div>" : "")
      );
    },
    act: function (cfg, st, act, data) {
      if (act !== "pl-pv") return;
      var c = data.c, d = parseInt(data.d, 10);
      st.msg = "";
      if (c === "t") {
        if (d > 0) { if (st.tens < 10) st.tens++; }
        else { if (st.tens > 0) st.tens--; }
      } else {
        if (d > 0) {
          st.ones++;
          if (st.ones >= 10) { st.ones = 0; if (st.tens < 10) st.tens++; st.msg = "满十进一！10 个一换成 1 个十。"; }
        } else {
          if (st.ones > 0) st.ones--;
          else if (st.tens > 0) { st.tens--; st.ones = 9; st.msg = "十位借 1 当 10 个一！"; }
        }
      }
    },
    done: function (cfg, st) { return st.tens * 10 + st.ones === cfg.target; }
  };

  /* ================= 9. 数轴 / 百数表 ================= */
  ENG.numberLine = {
    init: function (cfg) {
      return { cur: 0, filled: {}, done: false, msg: "", opts: null, optCur: -1 };
    },
    answerAt: function (cfg, index) {
      if (cfg.mode === "chart") {
        var row = Math.floor(index / 4), col = index % 4;
        return cfg.start + row * 10 + col;
      }
      return cfg.from + index;
    },
    cells: function (cfg) {
      if (cfg.mode === "chart") {
        var arr = [];
        for (var i = 0; i < 12; i++) {
          var row = Math.floor(i / 4), col = i % 4;
          arr.push({ idx: i, n: cfg.start + row * 10 + col });
        }
        return arr;
      }
      var out = [];
      for (var k = 0; k <= (cfg.to - cfg.from); k++) out.push({ idx: k, n: cfg.from + k });
      return out;
    },
    view: function (cfg, st) {
      var blanks = cfg.blanks || [];
      var curIdx = blanks[st.cur];
      var cells = ENG.numberLine.cells(cfg);
      var cellHTML = cells.map(function (c) {
        var isBlank = blanks.indexOf(c.idx) >= 0;
        var filled = st.filled[c.idx] != null;
        var cls = "pl-nl-cell";
        if (isBlank && !filled) cls += " blank";
        if (isBlank && !filled && c.idx === curIdx) cls += " cur";
        if (filled) cls += " filled";
        return '<div class="' + cls + '">' + (filled ? st.filled[c.idx] : (isBlank ? "?" : c.n)) + "</div>";
      }).join("");

      var opts = [];
      if (st.cur < blanks.length) {
        var ans = ENG.numberLine.answerAt(cfg, curIdx);
        if (st.optCur !== st.cur || !st.opts) {
          var set = [ans];
          var tries = 0;
          while (set.length < 4 && tries++ < 40) {
            var d = ans + (Math.floor(Math.random() * 7) - 3);
            if (d >= 0 && d !== ans && set.indexOf(d) < 0) set.push(d);
          }
          shuffle(set);
          st.opts = set; st.optCur = st.cur;
        }
        opts = st.opts.map(function (v) {
          return '<button class="pl-nl-chip" data-act="pl-nl" data-v="' + v + '">' + v + "</button>";
        }).join("");
      }
      var gridCls = cfg.mode === "chart" ? "pl-nl-chart" : "pl-nl-row";
      return (
        '<div class="pl-prompt">' + esc(cfg.prompt || "找规律，把空格填上") + "</div>" +
        '<div class="' + gridCls + '">' + cellHTML + "</div>" +
        (opts ? '<div class="pl-nl-chips">' + opts + "</div>" : "") +
        (st.msg ? '<div class="pl-hint" style="text-align:center;margin-top:8px">' + esc(st.msg) + "</div>" : "") +
        (st.done ? '<div class="pl-success">填对啦！数的顺序你记住啦。</div>' : "")
      );
    },
    act: function (cfg, st, act, data) {
      if (act !== "pl-nl" || st.done) return;
      var v = parseInt(data.v, 10);
      var blanks = cfg.blanks || [];
      var cur = blanks[st.cur];
      var ans = ENG.numberLine.answerAt(cfg, cur);
      if (v === ans) {
        st.filled[cur] = ans; st.cur++; st.msg = "";
        if (st.cur >= blanks.length) st.done = true;
      } else {
        st.msg = cfg.mode === "chart" ? "想一想：往右一个多 1，往下一行多 10。" : "数一数：一个一个数，别跳哦。";
      }
    },
    done: function (cfg, st) { return st.done; }
  };

  /* ================= 10. 十格阵（凑十法） ================= */
  ENG.tenFrame = {
    init: function (cfg) { return { filled: cfg.a, pool: cfg.b, done: false }; },
    view: function (cfg, st) {
      var cells = "";
      for (var i = 0; i < 10; i++) {
        cells += '<span class="pl-cell' + (i < st.filled ? " fill" : "") + '">' + (i < st.filled ? "●" : "") + "</span>";
      }
      var pool = "";
      for (var j = 0; j < st.pool; j++) pool += '<button class="pl-bean" data-act="pl-bean" aria-label="放进十格阵"></button>';
      var line = st.filled >= 10
        ? '<span class="pl-expr">' + cfg.a + " + " + cfg.b + " = 10 + " + st.pool + "</span><span class=\"pl-eq\">= " + (10 + st.pool) + "</span>"
        : '<span class="pl-expr">' + cfg.a + " + " + cfg.b + " = ?</span>";
      return (
        '<div class="pl-prompt">' + esc(cfg.prompt || "点一点外面的圆点，把十格阵凑成 10 个") + "</div>" +
        '<div class="pl-ten-wrap">' +
        '<div class="pl-ten-frame">' + cells + "</div>" +
        '<div class="pl-pool"><b>外面还有 ' + st.pool + " 个</b>" + (st.pool ? '<div class="pl-pool-dots">' + pool + "</div>" : "") + "</div>" +
        "</div>" +
        '<div class="pl-mathline">' + line + "</div>" +
        (st.filled >= 10 ? '<div class="pl-hint" style="text-align:center">凑成 10 啦！10 再加剩下的 ' + st.pool + " 个，就是 " + (10 + st.pool) + "。</div>" : "") +
        (st.done ? '<div class="pl-success">凑十法真好用：' + cfg.a + " + " + cfg.b + " = " + (cfg.a + cfg.b) + "！</div>" : "")
      );
    },
    act: function (cfg, st, act, data) {
      if (act !== "pl-bean" || st.done) return;
      if (st.filled >= 10 || st.pool <= 0) return;
      st.filled++; st.pool--;
      if (st.filled >= 10) st.done = true;
    },
    done: function (cfg, st) { return st.done; }
  };

  /* ================= 11. 送回家（分类） ================= */
  ENG.sortBins = {
    init: function (cfg) { return { placed: {}, sel: null, msg: "", done: false }; },
    view: function (cfg, st) {
      var placedCount = Object.keys(st.placed).length;
      var items = cfg.items.map(function (it, i) {
        if (st.placed[it.id]) return "";
        var inner = it.s ? shape(it.s, PALETTE[i % PALETTE.length]) : esc(it.text || "");
        var longText = !it.s && (it.text || "").length > 5;
        return '<button class="pl-sort-item' + (longText ? " long" : "") + (st.sel === it.id ? " sel" : "") + '" data-act="pl-sort-item" data-id="' + it.id + '">' + inner + "</button>";
      }).join("");

      var bins = cfg.bins.map(function (b) {
        var inside = cfg.items.filter(function (it) { return st.placed[it.id] === b.id; }).map(function (it, i) {
          var inner = it.s ? shape(it.s, PALETTE[i % PALETTE.length]) : '<span class="pl-mini-text">' + esc(it.text || "") + "</span>";
          return '<span class="pl-mini">' + inner + "</span>";
        }).join("");
        return '<button class="pl-bin" data-act="pl-bin" data-id="' + b.id + '">' +
          '<span class="pl-bin-head">' + (b.s ? shape(b.s, "#FFE6B8") : "") + esc(b.label) + "</span>" +
          '<span class="pl-bin-body">' + inside + "</span></button>";
      }).join("");

      return (
        '<div class="pl-prompt">' + esc(cfg.prompt || "先点一个，再点它该去的筐") + "</div>" +
        '<div class="pl-sort-items">' + items + "</div>" +
        '<div class="pl-bins">' + bins + "</div>" +
        '<div class="pl-dot-meta">已放好 <b>' + placedCount + "</b> / " + cfg.items.length + (st.msg ? '　<span class="pl-hint">' + esc(st.msg) + "</span>" : "") + "</div>" +
        (st.done ? '<div class="pl-success">全部分好啦！分类真清楚。</div>' : "")
      );
    },
    act: function (cfg, st, act, data) {
      if (st.done) return;
      if (act === "pl-sort-item") {
        st.sel = data.id; st.msg = ""; return;
      }
      if (act === "pl-bin") {
        if (!st.sel) { st.msg = "先点一个图形，再点筐哦"; return; }
        var it = cfg.items.filter(function (x) { return x.id === st.sel; })[0];
        if (!it) return;
        if (it.bin === data.id) {
          st.placed[it.id] = data.id; st.sel = null; st.msg = "";
          if (Object.keys(st.placed).length === cfg.items.length) st.done = true;
        } else {
          st.msg = "再看看，它是不是这个家的？";
        }
      }
    },
    done: function (cfg, st) { return st.done; }
  };

  /* ================= 12. 小小收银台（人民币） ================= */
  ENG.payCoins = {
    init: function (cfg) { return { paid: 0, done: false }; },
    view: function (cfg, st) {
      var coins = cfg.coins || [
        { v: 10, label: "1 元" }, { v: 5, label: "5 角" }, { v: 1, label: "1 角" }
      ];
      var coinBtns = coins.map(function (c) {
        return '<button class="pl-coin" data-act="pl-coin" data-v="' + c.v + '" data-kind="' + c.v + '">' + esc(c.label) + "</button>";
      }).join("");
      var tail;
      if (st.paid === 0) tail = "还没有付钱";
      else if (st.paid < cfg.price) tail = "还差 " + fmtMoney(cfg.price - st.paid);
      else if (st.paid === cfg.price) tail = "正好！";
      else tail = "应找回 " + fmtMoney(st.paid - cfg.price);
      var done = st.paid >= cfg.price;
      return (
        '<div class="pl-prompt">' + esc(cfg.prompt || "点一点人民币，来付钱吧") + "</div>" +
        '<div class="pl-shop">' +
        '<div class="pl-shop-item"><b>' + esc(cfg.name || "小商品") + '</b><span>价格 ' + fmtMoney(cfg.price) + "</span></div>" +
        '<div class="pl-paid">已经付了 <b>' + fmtMoney(st.paid) + "</b>　" + tail + "</div>" +
        '<div class="pl-coins">' + coinBtns + "</div>" +
        '<button class="btn btn-sm" data-act="pl-coin-reset">重新付</button>' +
        "</div>" +
        (done ? '<div class="pl-success">' + (st.paid === cfg.price ? "正好付好了，收银员给你点赞！" : "付好啦，收银员要找你 " + fmtMoney(st.paid - cfg.price) + " 哦！") + "</div>" : "")
      );
    },
    act: function (cfg, st, act, data) {
      if (act === "pl-coin") {
        var v = parseInt(data.v, 10);
        if (st.paid >= cfg.price) return;
        st.paid += v;
      } else if (act === "pl-coin-reset") {
        st.paid = 0;
      }
    },
    done: function (cfg, st) { return st.paid >= cfg.price; }
  };

  /* ================= 13. 算式拼一拼 ================= */
  ENG.eqBuilder = {
    init: function (cfg) {
      return { slots: new Array(cfg.answer.length).fill(null), done: false, msg: "" };
    },
    view: function (cfg, st) {
      var slots = st.slots.map(function (t, i) {
        return '<button class="pl-slot' + (t != null ? " filled" : "") + '" data-act="pl-slot" data-i="' + i + '">' + (t != null ? esc(t) : "?") + "</button>";
      }).join("");
      var toks = cfg.tokens.map(function (t) {
        return '<button class="pl-eq-token" data-act="pl-eqtok" data-v="' + esc(t) + '">' + esc(t) + "</button>";
      }).join("");
      return (
        '<div class="pl-prompt">' + esc(cfg.prompt || "把算式拼完整") + "</div>" +
        '<div class="pl-eq-slots">' + slots + "</div>" +
        '<div class="pl-eq-tokens">' + toks + "</div>" +
        '<div class="pl-eq-actions"><button class="btn btn-sm" data-act="pl-eqclear">清空重来</button></div>' +
        (st.msg ? '<div class="pl-hint" style="text-align:center;margin-top:8px">' + esc(st.msg) + "</div>" : "") +
        (st.done ? '<div class="pl-success">算式拼对啦！' + esc(cfg.answer.join(" ")) + "</div>" : "")
      );
    },
    check: function (cfg, st) {
      if (st.slots.some(function (x) { return x == null; })) return;
      var got = st.slots.join("").replace(/\s/g, "");
      var want = cfg.answer.join("").replace(/\s/g, "");
      if (got === want) { st.done = true; st.msg = ""; }
      else { st.msg = "再检查一下：数字放对了吗？是加法还是减法？"; }
    },
    act: function (cfg, st, act, data) {
      if (act === "pl-eqclear") { st.slots = new Array(cfg.answer.length).fill(null); st.done = false; st.msg = ""; return; }
      if (act === "pl-slot") {
        var i = parseInt(data.i, 10);
        if (st.slots[i] != null) { st.slots[i] = null; st.done = false; st.msg = ""; }
        return;
      }
      if (act === "pl-eqtok") {
        if (st.done) return;
        var first = st.slots.indexOf(null);
        if (first < 0) return;
        st.slots[first] = data.v;
        ENG.eqBuilder.check(cfg, st);
      }
    },
    done: function (cfg, st) { return st.done; }
  };

  /* ---------- 对外接口 ---------- */
  return {
    has: function (eng) { return !!ENG[eng]; },
    newState: function (cfg) { return ENG[cfg.eng].init(cfg); },
    render: function (cfg, st) { return ENG[cfg.eng].view(cfg, st); },
    act: function (cfg, st, act, data) { var e = ENG[cfg.eng]; if (e && e.act) e.act(cfg, st, act, data || {}); },
    done: function (cfg, st) { var e = ENG[cfg.eng]; return e.done ? e.done(cfg, st) : false; }
  };
})();