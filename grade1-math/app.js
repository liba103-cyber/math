/* 一年级数学 · 学习路线 —— 单页应用（无依赖，直接打开 index.html 即可） */
(function () {
  "use strict";

  var DATA = window.G1MATH;
  var KEY = "grade1math.v1";
  var progress = {};
  var semIdx = 0;
  var openNode = null; // { ui, ni }

  try { progress = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch (e) { progress = {}; }
  try {
    var savedSem = localStorage.getItem(KEY + ".sem");
    if (savedSem === "s2") semIdx = 1;
  } catch (e) {}

  var els = {
    semSwitch: document.getElementById("semSwitch"),
    topProg: document.getElementById("topProg"),
    eyebrow: document.getElementById("heroEyebrow"),
    title: document.getElementById("heroTitle"),
    lede: document.getElementById("heroLede"),
    stats: document.getElementById("heroStats"),
    ring: document.getElementById("heroRing"),
    cta: document.getElementById("ctaBtn"),
    stageBar: document.getElementById("stageBar"),
    units: document.getElementById("units"),
    drawer: document.getElementById("drawer"),
    scrim: document.getElementById("scrim")
  };

  var PEEK = {
    prep: "试看任务：\n1. 看一看：这一节要学的数或图形，你见过吗？\n2. 圈一圈：把图中同样的物品圈起来。\n3. 想一想：你有什么问题想问？",
    explain: "试看要点：\n· 核心概念 / 算理图示\n· 教材例题对照\n· 一句话记住关键\n例：看图说一说，这里的“几个”和“第几”有什么不同？",
    example: "试看例题：\n【例 1】读题 → 找条件 → 列式 → 检验\n【例 2】同类型变式：换个数，再试一次\n【例 3】把思路讲给爸爸妈妈听",
    practice: "试看题目：\n1. 口算：5 + 3 = □　　9 − 4 = □\n2. 看图列式：○○○○ ○○　□ + □ = □\n3. 想一想：你还能提出什么问题？",
    trap: "试看易错点：\n① 把“几个”当成“第几”\n② 进位时忘记向十位进 1\n③ 写答案时漏写单位",
    test: "试看卷面：\n口算 6 题（限时 1 分钟）· 填空 2 题 · 解决问题 2 题\n（示例卷面，附答案页）",
    challenge: "试看思考题：\n★ 把 10 个棋子摆成 3 行，每行 4 个，能摆吗？试试看。\n（答案不唯一，鼓励孩子说出理由）"
  };

  /* ---------- 基础状态 ---------- */
  function sem() { return DATA.semesters[semIdx]; }
  function pkey(u, i) { return sem().id + "/" + u.id + "/" + i; }
  function isDone(u, i) { return !!progress[pkey(u, i)]; }

  function store() {
    try {
      localStorage.setItem(KEY, JSON.stringify(progress));
      localStorage.setItem(KEY + ".sem", sem().id);
    } catch (e) {}
  }

  function countNodes(s) {
    var n = 0;
    s.units.forEach(function (u) { n += u.nodes.length; });
    return n;
  }

  function countDone(s) {
    var n = 0;
    s.units.forEach(function (u) {
      u.nodes.forEach(function (_, i) { if (isDone(u, i)) n++; });
    });
    return n;
  }

  function nextNode(s) {
    for (var ui = 0; ui < s.units.length; ui++) {
      var u = s.units[ui];
      for (var ni = 0; ni < u.nodes.length; ni++) {
        if (!isDone(u, ni)) return { ui: ui, ni: ni };
      }
    }
    return { ui: 0, ni: 0 };
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  /* ---------- 渲染 ---------- */
  function renderSemSwitch() {
    els.semSwitch.innerHTML = DATA.semesters.map(function (s, i) {
      return '<button type="button" class="sem-btn" data-sem="' + i + '" aria-pressed="' + (i === semIdx) + '">' +
        esc(s.name) + '<span class="sem-short">' + esc(s.short) + "</span></button>";
    }).join("");
  }

  function renderHero() {
    var s = sem();
    var total = countNodes(s);
    var done = countDone(s);
    var pct = total ? Math.round((done / total) * 100) : 0;

    els.eyebrow.textContent = DATA.meta.edition + " · " + DATA.meta.note;
    els.title.innerHTML = esc(DATA.meta.title) + "<small>" + esc(s.name) + " · " + esc(s.weeks) + "学习路线</small>";
    els.lede.textContent = s.intro;

    els.stats.innerHTML = [
      ["学习阶段", s.stages.length + " 个"],
      ["单元", s.units.length + " 个"],
      ["学习节点", total + " 个"],
      ["建议用时", s.weeks]
    ].map(function (x) {
      return "<div><dt>" + x[0] + "</dt><dd>" + x[1] + "</dd></div>";
    }).join("");

    var R = 70;
    var C = 2 * Math.PI * R;
    els.ring.innerHTML =
      '<svg viewBox="0 0 164 164" aria-hidden="true">' +
      '<circle class="ring-track" cx="82" cy="82" r="' + R + '"></circle>' +
      '<circle class="ring-val" cx="82" cy="82" r="' + R + '" stroke-dasharray="' + C.toFixed(1) +
      '" stroke-dashoffset="' + (C * (1 - pct / 100)).toFixed(1) + '"></circle></svg>' +
      '<div class="ring-num"><b>' + pct + '%</b><span>已学完 ' + done + " / " + total + "</span></div>";

    var next = nextNode(s);
    var allDone = total > 0 && done === total;
    els.cta.textContent = allDone ? "全部学完 · 从头复习" : (done === 0 ? "开始学习 · " + s.units[next.ui].nodes[next.ni].t : "继续学习 · " + s.units[next.ui].nodes[next.ni].t);
    els.cta.dataset.u = String(next.ui);
    els.cta.dataset.n = String(next.ni);

    els.topProg.textContent = "已学 " + done + " / " + total + " 个节点";
  }

  function renderStages() {
    var s = sem();
    var firstIncomplete = -1;

    var metrics = s.stages.map(function (st, i) {
      var tot = 0, dn = 0;
      st.units.forEach(function (uid) {
        var u = s.units.filter(function (x) { return x.id === uid; })[0];
        if (!u) return;
        tot += u.nodes.length;
        u.nodes.forEach(function (_, j) { if (isDone(u, j)) dn++; });
      });
      if (dn < tot && firstIncomplete === -1) firstIncomplete = i;
      return { tot: tot, dn: dn, units: st.units };
    });

    els.stageBar.innerHTML = s.stages.map(function (st, i) {
      var m = metrics[i];
      var cls = m.dn === m.tot ? "done" : (i === firstIncomplete ? "active" : "");
      var first = st.units[0];
      return '<li class="stage ' + cls + '"><button type="button" data-scroll="' + first + '">' +
        '<span class="stage-dot">' + (m.dn === m.tot ? "✓" : (i + 1)) + "</span>" +
        '<span class="stage-txt"><b>' + esc(st.name) + "</b><em>" + esc(st.range) + " · " + m.tot + " 个节点" +
        (m.dn ? " · 已学 " + m.dn : "") + "</em></span></button></li>";
    }).join("");
  }

  function renderUnits() {
    var s = sem();
    els.units.innerHTML = s.units.map(function (u, ui) {
      var done = 0;
      u.nodes.forEach(function (_, i) { if (isDone(u, i)) done++; });

      var goals = u.goals.map(function (g) { return "<li>" + esc(g) + "</li>"; }).join("");

      var rows = u.nodes.map(function (n, ni) {
        var d = isDone(u, ni);
        return '<li class="node' + (d ? " done" : "") + '" data-u="' + ui + '" data-n="' + ni + '">' +
          '<button class="check" type="button" aria-label="' + (d ? "取消完成" : "标记完成") + "：" + esc(n.t) + '" aria-pressed="' + d + '">' +
          '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5 10 17.5 19 7"/></svg></button>' +
          '<button class="node-main" type="button">' +
          '<span class="node-title">' + esc(n.t) + "</span>" +
          '<span class="node-goal">' + esc(n.g) + "</span></button>" +
          '<span class="node-meta">' + n.m + " 分钟 · " + n.res.length + " 份资料</span></li>";
      }).join("");

      return '<article class="unit" id="unit-' + u.id + '">' +
        '<header class="unit-head">' +
        '<span class="unit-no">' + esc(u.num) + "</span>" +
        '<h3 class="unit-name">' + esc(u.name) + "</h3>" +
        '<span class="unit-week">' + esc(u.weeks) + "</span>" +
        '<span class="unit-prog">已学 ' + done + " / " + u.nodes.length + "</span></header>" +
        '<ul class="goals">' + goals + "</ul>" +
        '<ol class="nodes">' + rows + "</ol></article>";
    }).join("");
  }

  function renderDrawer() {
    if (!openNode) return;
    var s = sem();
    var u = s.units[openNode.ui];
    var ni = openNode.ni;
    var n = u.nodes[ni];
    var done = isDone(u, ni);

    var resCards = n.res.map(function (type) {
      var meta = DATA.resTypes[type] || { label: type, pages: 1, blurb: "" };
      return '<article class="res" data-type="' + type + '">' +
        '<div class="res-top"><span class="tag tag-' + type + '">' + esc(meta.label) + "</span>" +
        '<span class="res-pages">' + meta.pages + ' 页</span><span class="res-demo">示例</span></div>' +
        '<h4 class="res-title">' + esc(n.t) + " · " + esc(meta.label) + "</h4>" +
        '<p class="res-blurb">' + esc(meta.blurb) + "</p>" +
        '<button class="peek-toggle" type="button" data-peek aria-expanded="false">试看</button>' +
        '<div class="peek-body">' + esc(PEEK[type] || "") + "</div>" +
        "</article>";
    }).join("");

    els.drawer.innerHTML =
      '<header class="drawer-head"><div>' +
      '<p class="drawer-eyebrow">' + esc(u.num) + " · " + esc(u.name) + "</p>" +
      '<h2 id="drawerTitle">' + esc(n.t) + "</h2></div>" +
      '<button class="icon-btn" type="button" data-close aria-label="关闭">×</button></header>' +
      '<div class="drawer-body">' +
      '<p class="node-goal-box">' + esc(n.g) + "</p>" +
      '<p class="node-meta-line">建议 ' + n.m + " 分钟 · " + n.res.length + " 份配套资料</p>" +
      '<h3 class="res-h">配套资料</h3>' + resCards +
      '<p class="demo-note">资料为示例数据，用于演示卡片与试看流程；正式版将按知识点匹配精选资料（知识讲解、练习题等）。</p>' +
      '<button class="done-btn' + (done ? " is-done" : "") + '" type="button" data-done>' +
      (done ? "已完成 · 点击取消" : "标记为已完成") + "</button>" +
      "</div>";
  }

  function renderAll() {
    renderSemSwitch();
    renderHero();
    renderStages();
    renderUnits();
  }

  /* ---------- 交互 ---------- */
  function openDrawer(ui, ni) {
    openNode = { ui: ui, ni: ni };
    renderDrawer();
    els.drawer.classList.add("open");
    els.drawer.setAttribute("aria-hidden", "false");
    els.scrim.classList.add("show");
    document.body.classList.add("drawer-open");
    var closeBtn = els.drawer.querySelector("[data-close]");
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    openNode = null;
    els.drawer.classList.remove("open");
    els.drawer.setAttribute("aria-hidden", "true");
    els.scrim.classList.remove("show");
    document.body.classList.remove("drawer-open");
  }

  function toggleNode(ui, ni) {
    var s = sem();
    var u = s.units[ui];
    var k = pkey(u, ni);
    if (progress[k]) delete progress[k];
    else progress[k] = Date.now();
    store();
    renderAll();
    if (openNode) renderDrawer();
  }

  els.semSwitch.addEventListener("click", function (e) {
    var b = e.target.closest("[data-sem]");
    if (!b) return;
    var idx = parseInt(b.getAttribute("data-sem"), 10);
    if (idx === semIdx) return;
    semIdx = idx;
    store();
    closeDrawer();
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  els.cta.addEventListener("click", function () {
    var ui = parseInt(this.getAttribute("data-u"), 10);
    var ni = parseInt(this.getAttribute("data-n"), 10);
    if (ui >= 0) openDrawer(ui, ni);
  });

  els.stageBar.addEventListener("click", function (e) {
    var b = e.target.closest("[data-scroll]");
    if (!b) return;
    var el = document.getElementById("unit-" + b.getAttribute("data-scroll"));
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  els.units.addEventListener("click", function (e) {
    var check = e.target.closest(".check");
    if (check) {
      var row = check.closest(".node");
      toggleNode(parseInt(row.getAttribute("data-u"), 10), parseInt(row.getAttribute("data-n"), 10));
      return;
    }
    var main = e.target.closest(".node-main");
    if (main) {
      var row2 = main.closest(".node");
      openDrawer(parseInt(row2.getAttribute("data-u"), 10), parseInt(row2.getAttribute("data-n"), 10));
    }
  });

  els.drawer.addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) { closeDrawer(); return; }
    var doneBtn = e.target.closest("[data-done]");
    if (doneBtn && openNode) { toggleNode(openNode.ui, openNode.ni); return; }
    var peek = e.target.closest("[data-peek]");
    if (peek) {
      var body = peek.parentElement.querySelector(".peek-body");
      var show = body.classList.toggle("show");
      peek.setAttribute("aria-expanded", show ? "true" : "false");
      peek.textContent = show ? "收起试看" : "试看";
    }
  });

  els.scrim.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && openNode) closeDrawer();
  });

  renderAll();
})();