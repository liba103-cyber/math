/* 小学数学乐园 —— 共享单页应用（无依赖，离线可用）：6 个年级共用同一份 app.js
 * 各年级差异通过 data.js 的 meta.store / meta.feat1 / meta.feat2 提供
 */
(function () {
  "use strict";

  var DATA = window.G1MATH;
  var CONT = window.G1CONTENT;
  var Q = window.G1Q;
  var app = document.getElementById("app");

  /* ================= 本地存储与账号 ================= */
  var STORE = (DATA.meta && DATA.meta.store) || "kidsmath-v1";
  var ACCT_KEY = "kidsmath-accounts-v1";
  var AVATARS = ["🦊", "🐼", "🐰", "🐯", "🐨", "🐧", "🐸", "🦁"];
  function loadAccounts() {
    var o = null;
    try { o = JSON.parse(localStorage.getItem(ACCT_KEY) || "null"); } catch (e) {}
    if (!o || typeof o !== "object" || !Array.isArray(o.list) || !o.list.length) {
      o = { current: "default", list: [{ id: "default", name: "小朋友", avatar: "🦊", createdAt: Date.now() }] };
    }
    if (!o.list.some(function (p) { return p && p.id === o.current; })) o.current = o.list[0].id;
    return o;
  }
  function saveAccounts(a) { try { localStorage.setItem(ACCT_KEY, JSON.stringify(a)); } catch (e) {} }
  var accounts = loadAccounts();
  function currentProfile() {
    for (var i = 0; i < accounts.list.length; i++) if (accounts.list[i].id === accounts.current) return accounts.list[i];
    return accounts.list[0];
  }
  function stateKey() {
    var p = currentProfile();
    return (p && p.id && p.id !== "default") ? STORE + "@" + p.id : STORE;
  }
  var state = fixState(load());
  function fixState(st) {
    if (!st || typeof st !== "object") st = {};
    if (!st.progress || typeof st.progress !== "object") st.progress = {};
    if (!Array.isArray(st.wrongs)) st.wrongs = [];
    if (!st.tests || typeof st.tests !== "object") st.tests = {};
    if (typeof st.gcBest !== "number") st.gcBest = 0;
    if (typeof st.gpBest !== "number") st.gpBest = 0;
    if (typeof st.soundOn !== "boolean") st.soundOn = true;
    if (!st.badges || typeof st.badges !== "object") st.badges = {};
    if (!st.played || typeof st.played !== "object") st.played = {};
    if (typeof st.bestStreak !== "number") st.bestStreak = 0;
    if (!st.daily || typeof st.daily !== "object") st.daily = {};
    if (!st.boss || typeof st.boss !== "object") st.boss = {};
    if (!st.stats || typeof st.stats !== "object") st.stats = {};
    if (!st.pet || typeof st.pet !== "object") st.pet = {};
    if (typeof st.pet.fed !== "number") st.pet.fed = 0;
    if (typeof st.pet.care !== "number") st.pet.care = 0;
    if (typeof st.pet.look !== "string") st.pet.look = "auto";
    if (!st.time || typeof st.time !== "object") st.time = {};
    return st;
  }
  function load() {
    try {
      var o = JSON.parse(localStorage.getItem(stateKey()) || "{}");
      return o && typeof o === "object" ? o : {};
    } catch (e) { return {}; }
  }
  function save() {
    try { localStorage.setItem(stateKey(), JSON.stringify(state)); } catch (e) {}
  }

  /* ================= 小工具 ================= */
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
  function shuffle(arr) {
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function hashStr(s) {
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h) ^ s.charCodeAt(i);
    return (h >>> 0).toString(36);
  }

  /* ================= 大纲索引 ================= */
  function findNode(key) {
    var k = String(key).lastIndexOf("-");
    if (k < 0) return null;
    var uid = key.slice(0, k), idx = parseInt(key.slice(k + 1), 10);
    for (var si = 0; si < DATA.semesters.length; si++) {
      var sem = DATA.semesters[si];
      for (var ui = 0; ui < sem.units.length; ui++) {
        var u = sem.units[ui];
        if (u.id === uid && u.nodes[idx]) {
          return { sem: sem, si: si, unit: u, ui: ui, idx: idx, node: u.nodes[idx], key: key };
        }
      }
    }
    return null;
  }
  function allKeys() {
    var arr = [];
    DATA.semesters.forEach(function (sem) {
      sem.units.forEach(function (u) {
        u.nodes.forEach(function (_, i) { arr.push(u.id + "-" + i); });
      });
    });
    return arr;
  }
  var KEYS = allKeys();
  function nextKeyAfter(key) {
    var i = KEYS.indexOf(key);
    return (i >= 0 && i + 1 < KEYS.length) ? KEYS[i + 1] : null;
  }
  function isDone(key) { return !!(state.progress[key] && state.progress[key].done); }
  function doneCount() { return KEYS.filter(isDone).length; }
  function starTotal() {
    var t = 0;
    KEYS.forEach(function (k) {
      var p = state.progress[k];
      if (p && typeof p.stars === "number") t += p.stars;
    });
    return t;
  }
  function firstUndoneKey() {
    for (var i = 0; i < KEYS.length; i++) if (!isDone(KEYS[i])) return KEYS[i];
    return null;
  }
  function semStats(sem) {
    var t = 0, d = 0, st = 0;
    sem.units.forEach(function (u) {
      u.nodes.forEach(function (_, i) {
        var k = u.id + "-" + i;
        t++;
        var p = state.progress[k];
        if (p && p.done) { d++; st += (p.stars || 0); }
      });
    });
    return { t: t, d: d, st: st };
  }
  function unitStats(u) {
    var t = u.nodes.length, d = 0, st = 0;
    u.nodes.forEach(function (_, i) {
      var p = state.progress[u.id + "-" + i];
      if (p && p.done) { d++; st += (p.stars || 0); }
    });
    return { t: t, d: d, st: st };
  }
  function lessonOf(key) {
    var l = CONT.lessons[key];
    return l || { say: "这个小知识点正在准备中～", tips: [], quiz: [] };
  }
  function starsHTML(n) {
    var out = "";
    for (var i = 0; i < 3; i++) out += '<span class="st ' + (i < n ? "on" : "") + '">★</span>';
    return out;
  }
  function pctText(a, b) { return b ? Math.round((a / b) * 100) : 0; }
  /* ================= 小狐成长 ================= */
  var FOX_NAMES = ["小狐宝宝", "小狐学徒", "小狐老师", "小狐博士"];
  function foxLevel() {
    var pct = KEYS.length ? doneCount() / KEYS.length : 0;
    if (pct >= 0.8) return 4;
    if (pct >= 0.5) return 3;
    if (pct >= 0.2) return 2;
    return 1;
  }
  function foxNext() {
    var lv = foxLevel();
    if (lv >= 4) return null;
    var th = lv === 1 ? 0.2 : (lv === 2 ? 0.5 : 0.8);
    var need = Math.ceil(KEYS.length * th);
    return { lv: lv + 1, more: Math.max(0, need - doneCount()) };
  }
  function foxPct(lv) {
    var lo = lv === 1 ? 0 : (lv === 2 ? 0.2 : (lv === 3 ? 0.5 : 0.8));
    var hi = lv === 1 ? 0.2 : (lv === 2 ? 0.5 : (lv === 3 ? 0.8 : 1));
    var pct = KEYS.length ? doneCount() / KEYS.length : 0;
    return Math.max(0, Math.min(100, Math.round(((pct - lo) / (hi - lo)) * 100)));
  }


  /* ================= 徽章 / 成就 ================= */
  var BADGES = [
    { id: "first", name: "小小学者", desc: "完成第 1 个知识点", test: function () { return doneCount() >= 1; } },
    { id: "three", name: "三星达人", desc: "任意知识点拿到 3 颗星", test: function () { return KEYS.some(function (k) { return state.progress[k] && state.progress[k].stars >= 3; }); } },
    { id: "connect", name: "连线小能手", desc: "完成一次数字连线", test: function () { return playedHas("connectDots"); } },
    { id: "sort", name: "分类小达人", desc: "完成一次图形或算式分类", test: function () { return playedHas("sortBins"); } },
    { id: "ten", name: "凑十高手", desc: "在十格阵里凑成一次 10", test: function () { return playedHas("tenFrame"); } },
    { id: "pv", name: "拨珠小能手", desc: "在计数器上拨对珠子", test: function () { return playedHas("placeValue"); } },
    { id: "streak", name: "五连对", desc: "连续答对 5 道题", test: function () { return (state.bestStreak || 0) >= 5; } },
    { id: "test", name: "闯关测试", desc: "通过一次期中或期末测试", test: function () { return Object.keys(state.tests).some(function (id) { var r = state.tests[id]; return r && r.bestPct >= 60; }); } },
    { id: "rocket", name: "口算小火箭", desc: "口算小火箭拿到 10 分", test: function () { return (state.gcBest || 0) >= 10; } },
    { id: "tenplus", name: "十关小勇士", desc: "完成 10 个知识点", test: function () { return doneCount() >= 10; } },
    { id: "grow", name: "小狐升级", desc: "小狐成长到 Lv.2", test: function () { return foxLevel() >= 2; } },
    { id: "daily", name: "今日之星", desc: "完成一天的全部小任务", test: function () { return !!(state.daily && state.daily.rewarded); } },
    { id: "boss", name: "Boss 终结者", desc: "打败一个单元 Boss", test: function () { return bossWinCount() >= 1; } },
    { id: "pet", name: "小狐的好朋友", desc: "在小狐之家喂一次小鱼干", test: function () { return (state.pet.fed || 0) >= 1; } }
  ];

  function playedHas(eng) {
    var CFG = window.G1PLAY_CFG || {};
    for (var k in state.played) if (CFG[k] && CFG[k].eng === eng) return true;
    return false;
  }

  function checkBadges() {
    if (!state.badges) state.badges = {};
    var newly = [];
    BADGES.forEach(function (b) {
      if (!state.badges[b.id] && b.test()) { state.badges[b.id] = Date.now(); newly.push(b); }
    });
    if (newly.length) {
      save();
      var fx = window.G1FX;
      newly.forEach(function (b, i) {
        setTimeout(function () {
          if (fx) { fx.star(); fx.toast("获得新徽章　<b>" + b.name + "</b>"); }
        }, i * 1400);
      });
    }
  }

  function badgeCount() { return Object.keys(state.badges || {}).length; }

  function todayDoneCount() {
    var today = new Date().toDateString();
    return KEYS.filter(function (k) {
      var p = state.progress[k];
      return p && p.done && p.at && new Date(p.at).toDateString() === today;
    }).length;
  }

  /* ================= 每日小任务 ================= */
  function dayKey(d) {
    var t = d || new Date();
    return t.getFullYear() + "-" + (t.getMonth() + 1) + "-" + t.getDate();
  }
  function ensureDaily() {
    var dk = dayKey();
    if (!state.daily || typeof state.daily !== "object") state.daily = {};
    if (state.daily.day !== dk) {
      state.daily.day = dk;
      state.daily.right = 0;
      state.daily.plays = 0;
      state.daily.rewarded = false;
    }
    if (typeof state.daily.streak !== "number") state.daily.streak = 0;
    if (typeof state.daily.lastDay !== "string") state.daily.lastDay = "";
  }
  function dailyTasks() {
    ensureDaily();
    return [
      { em: "学", name: "学 1 个知识点", ok: todayDoneCount() >= 1 },
      { em: "答", name: "答对 5 道题", ok: (state.daily.right || 0) >= 5 },
      { em: "玩", name: "完成 1 次「玩一玩」", ok: (state.daily.plays || 0) >= 1 }
    ];
  }
  function checkDaily() {
    ensureDaily();
    var ts = dailyTasks();
    var all = ts.every(function (t) { return t.ok; });
    if (!all || state.daily.rewarded) return;
    state.daily.rewarded = true;
    var y = new Date(Date.now() - 86400000);
    state.daily.streak = (state.daily.lastDay === dayKey(y)) ? (state.daily.streak || 0) + 1 : 1;
    state.daily.lastDay = state.daily.day;
    save();
    checkBadges();
    var fx = window.G1FX;
    if (fx) { fx.win(); fx.confetti(60); fx.toast("今日小任务全部完成！<b>连续打卡 " + state.daily.streak + " 天</b>"); }
  }

  /* ================= 小鱼干 · 学情记录 ================= */
  function bossWinCount() {
    return Object.keys(state.boss || {}).filter(function (k) { return state.boss[k] && state.boss[k].won; }).length;
  }
  function fishTotal() {
    var testsPassed = Object.keys(state.tests || {}).filter(function (id) { return state.tests[id] && state.tests[id].bestPct >= 60; }).length;
    return doneCount() + bossWinCount() * 3 + testsPassed;
  }
  function fishLeft() { return Math.max(0, fishTotal() - (state.pet.fed || 0)); }
  function statsRecord(key, correct) {
    if (!state.stats) state.stats = {};
    var o = state.stats[key] || { t: 0, r: 0 };
    o.t++; if (correct) o.r++;
    state.stats[key] = o;
  }
  function statsOverall() {
    var t = 0, r = 0;
    for (var k in state.stats) { t += state.stats[k].t || 0; r += state.stats[k].r || 0; }
    return { t: t, r: r, pct: t ? Math.round((r / t) * 100) : 0 };
  }
  function weakNodes() {
    var arr = [];
    for (var k in state.stats) {
      var o = state.stats[k];
      if (!findNode(k) || !o.t) continue;
      var p = o.r / o.t;
      if (p < 0.99) arr.push({ key: k, pct: p, t: o.t, r: o.r });
    }
    arr.sort(function (a, b) { return a.pct - b.pct || b.t - a.t; });
    return arr.slice(0, 4);
  }

  /* ================= 学习时长 ================= */
  function ensureTime() {
    if (!state.time || typeof state.time !== "object") state.time = {};
    if (typeof state.time.total !== "number") state.time.total = 0;
    if (!state.time.days || typeof state.time.days !== "object") state.time.days = {};
  }
  function addStudyTime(sec) {
    ensureTime();
    if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
    state.time.total += sec;
    var dk = dayKey();
    state.time.days[dk] = (state.time.days[dk] || 0) + sec;
    var ks2 = Object.keys(state.time.days);
    if (ks2.length > 40) { ks2.sort(); ks2.slice(0, ks2.length - 30).forEach(function (k) { delete state.time.days[k]; }); }
    save();
  }
  function last7Days() {
    ensureTime();
    var arr = [];
    for (var i = 6; i >= 0; i--) {
      var d = new Date(Date.now() - i * 86400000);
      arr.push({ key: dayKey(d), label: (d.getMonth() + 1) + "/" + d.getDate(), sec: state.time.days[dayKey(d)] || 0 });
    }
    return arr;
  }

  /* ================= 图形 ================= */
  function mascot(cls) {
    return (
      '<svg class="mascot ' + cls + '" viewBox="0 0 200 200" aria-hidden="true">' +
      '<path d="M36 88 L24 28 L76 58 Z" fill="#FF9A52" stroke="#3B3345" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M164 88 L176 28 L124 58 Z" fill="#FF9A52" stroke="#3B3345" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M44 78 L36 44 L64 60 Z" fill="#FFD9BC"/>' +
      '<path d="M156 78 L164 44 L136 60 Z" fill="#FFD9BC"/>' +
      '<ellipse cx="100" cy="114" rx="76" ry="70" fill="#FF9A52" stroke="#3B3345" stroke-width="6"/>' +
      '<path d="M100 128 C74 108 44 124 50 146 C58 166 84 164 100 176 C116 164 142 166 150 146 C156 124 126 108 100 128 Z" fill="#FFF7EC"/>' +
      '<ellipse cx="72" cy="106" rx="8" ry="10" fill="#3B3345"/>' +
      '<ellipse cx="128" cy="106" rx="8" ry="10" fill="#3B3345"/>' +
      '<circle cx="75" cy="102" r="3" fill="#fff"/><circle cx="131" cy="102" r="3" fill="#fff"/>' +
      '<ellipse cx="52" cy="130" rx="9" ry="5.5" fill="#FFB3C7" opacity=".85"/>' +
      '<ellipse cx="148" cy="130" rx="9" ry="5.5" fill="#FFB3C7" opacity=".85"/>' +
      '<path d="M92 134 Q100 128 108 134 Q104 140 100 141 Q96 140 92 134 Z" fill="#3B3345"/>' +
      '<path d="M100 141 Q96 150 88 147 M100 141 Q104 150 112 147" fill="none" stroke="#3B3345" stroke-width="4" stroke-linecap="round"/>' +
      '</svg>'
    );
  }

  function mascotCheer(cls) {
    return (
      '<svg class="mascot ' + cls + '" viewBox="0 0 200 200" aria-hidden="true">' +
      '<path d="M36 88 L24 28 L76 58 Z" fill="#FF9A52" stroke="#3B3345" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M164 88 L176 28 L124 58 Z" fill="#FF9A52" stroke="#3B3345" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M44 78 L36 44 L64 60 Z" fill="#FFD9BC"/>' +
      '<path d="M156 78 L164 44 L136 60 Z" fill="#FFD9BC"/>' +
      '<ellipse cx="100" cy="114" rx="76" ry="70" fill="#FF9A52" stroke="#3B3345" stroke-width="6"/>' +
      '<path d="M100 128 C74 108 44 124 50 146 C58 166 84 164 100 176 C116 164 142 166 150 146 C156 124 126 108 100 128 Z" fill="#FFF7EC"/>' +
      '<path d="M62 108 Q72 96 82 108" fill="none" stroke="#3B3345" stroke-width="5.5" stroke-linecap="round"/>' +
      '<path d="M118 108 Q128 96 138 108" fill="none" stroke="#3B3345" stroke-width="5.5" stroke-linecap="round"/>' +
      '<ellipse cx="52" cy="130" rx="9" ry="5.5" fill="#FFB3C7" opacity=".85"/>' +
      '<ellipse cx="148" cy="130" rx="9" ry="5.5" fill="#FFB3C7" opacity=".85"/>' +
      '<path d="M92 134 Q100 128 108 134 Q104 140 100 141 Q96 140 92 134 Z" fill="#3B3345"/>' +
      '<path d="M84 149 Q100 168 116 149 Z" fill="#FF6B6B" stroke="#3B3345" stroke-width="4" stroke-linejoin="round"/>' +
      '</svg>'
    );
  }

  function foxAcc(lv) {
    if (lv >= 4) return '<path d="M68 42 L76 16 L100 34 L124 16 L132 42 Z" fill="#FFD152" stroke="#3B3345" stroke-width="5" stroke-linejoin="round"/><circle cx="100" cy="27" r="5" fill="#FF6B6B" stroke="#3B3345" stroke-width="3"/>';
    if (lv >= 3) return '<circle cx="72" cy="106" r="23" fill="rgba(255,255,255,.28)" stroke="#3B3345" stroke-width="5"/><circle cx="128" cy="106" r="23" fill="rgba(255,255,255,.28)" stroke="#3B3345" stroke-width="5"/><path d="M95 106 L105 106" stroke="#3B3345" stroke-width="5"/>';
    if (lv >= 2) return '<path d="M54 40 L100 12 L146 40 L100 36 Z" fill="#69C9FF" stroke="#3B3345" stroke-width="5" stroke-linejoin="round"/>';
    return "";
  }
  function mascotLv(cls, lv) {
    return mascot(cls).replace("</svg>", foxAcc(lv) + "</svg>");
  }
  function foxAccLook(look) {
    if (look === "crown") return foxAcc(4);
    if (look === "glasses") return foxAcc(3);
    if (look === "cap") return foxAcc(2);
    return "";
  }
  function mascotLook(cls, look) {
    return mascot(cls).replace("</svg>", foxAccLook(look) + "</svg>");
  }
  function petLookNow() {
    var look = (state.pet && state.pet.look) || "auto";
    if (look !== "auto") return look;
    var lv = foxLevel();
    return lv >= 4 ? "crown" : (lv >= 3 ? "glasses" : (lv >= 2 ? "cap" : "none"));
  }

  var PRAISE = ["太棒了！答对啦！", "答对啦，真厉害！", "好眼力，答对啦！", "又对啦，你真棒！", "小狐为你鼓掌！答对啦！"];

  var ICON = {
    test:
      '<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><rect x="10" y="8" width="28" height="34" rx="6"/><path d="M17 18h14M17 25h8"/><path d="M18 33l4 4 8-8"/></svg>',
    wrong:
      '<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11c0-1.5 1.5-3 3-3h24c1.5 0 3 1.5 3 3v28l-6-4-6 4-6-4-6 4-6-4V11z"/><path d="M16 19h16M16 26h10"/></svg>',
    progress:
      '<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"><path d="M10 38V24M24 38V10M38 38V29"/><path d="M6 42h36"/></svg>',
    game:
      '<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M24 5c6 5 10 13 10 22l-4 4H18l-4-4c0-9 4-17 10-22z"/><circle cx="24" cy="22" r="4"/><path d="M18 34l-4 8M30 34l4 8"/></svg>',
    pet:
      '<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="24" cy="31" rx="10" ry="8"/><circle cx="11" cy="20" r="4"/><circle cx="19" cy="13" r="4"/><circle cx="29" cy="13" r="4"/><circle cx="37" cy="20" r="4"/></svg>',
    parent:
      '<svg viewBox="0 0 48 48" width="34" height="34" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8h18l6 6v26H12z"/><path d="M30 8v6h6"/><path d="M18 23h12M18 29h12M18 35h8"/></svg>'
  };

  /* ================= 路由 ================= */
  function parseHash() {
    var h = (location.hash || "#/home").replace(/^#\/?/, "");
    var parts = h.split("/").filter(Boolean);
    return { name: parts[0] || "home", arg: parts[1] || "", arg2: parts[2] || "" };
  }

  var R = { lesson: null, test: null, redo: null, gc: null, gcTimer: null, gp: null, gpTimer: null, boss: null };

  function currentMode() {
    var r = parseHash();
    if (r.name === "lesson") return "lesson";
    if (r.name === "test") return "test";
    if (r.name === "boss") return "boss";
    if (r.name === "wrongredo") return "redo";
    return null;
  }

  function clearTimers() {
    if (R.gcTimer) { clearInterval(R.gcTimer); R.gcTimer = null; }
    if (R.gpTimer) { clearTimeout(R.gpTimer); R.gpTimer = null; }
  }

  function onRoute() {
    clearTimers();
    if (window.G1FX) window.G1FX.stopSpeak();
    var r = parseHash();
    if (r.name === "lesson") R.lesson = newLesson(r.arg);
    if (r.name === "test") R.test = newTestSession(r.arg);
    if (r.name === "boss") R.boss = newBoss(r.arg);
    if (r.name === "lab") { if (!R.lab) R.lab = newLab(); R.lab.tool = LAB_TOOLS.indexOf(r.arg) >= 0 ? r.arg : "discs"; }
    if (r.name === "wrongredo" && !R.redo) { location.hash = "#/wrong"; return; }
    if (r.name === "game" && r.arg === "compute") R.gc = newGC();
    if (r.name === "game" && r.arg === "pair") R.gp = newGP();
    R.animNext = true;
    render();
    window.scrollTo(0, 0);
  }

  /* ================= 首页 ================= */
  function viewDailyCard() {
    var ts = dailyTasks();
    var all = ts.every(function (t) { return t.ok; });
    var items = ts.map(function (t) {
      return '<div class="task' + (t.ok ? " ok" : "") + '"><span class="tk-ic">' + (t.ok ? "✓" : t.em) + '</span><span class="tk-name">' + t.name + "</span></div>";
    }).join("");
    return '<section class="daily-card">' +
      '<div class="daily-head"><h2>今日小任务</h2><span class="daily-streak">连续打卡 <b>' + (state.daily.streak || 0) + '</b> 天</span></div>' +
      '<div class="daily-list">' + items + "</div>" +
      '<p class="daily-tip">' + (all ? "今天的任务全部完成啦，明天再来！" : "完成全部小任务，小狐会放彩带奖励你哦！") + "</p>" +
      "</section>";
  }

  function viewHome() {
    var total = KEYS.length, done = doneCount();
    var lv = foxLevel();
    var curP = currentProfile();
    var nk = firstUndoneKey();
    var nInfo = nk ? findNode(nk) : null;
    var cta = nInfo ? ("继续学习 · " + nInfo.node.t) : "全部学完啦，去复习！";
    var s1 = semStats(DATA.semesters[0]), s2 = semStats(DATA.semesters[1]);

    function semCard(sem, st, cls) {
      var pct = pctText(st.d, st.t);
      var feat = sem.id === "s1" ? (DATA.meta.feat1 || "") : (DATA.meta.feat2 || "");
      return (
        '<a class="sem-card ' + cls + '" href="#/sem/' + sem.id + '">' +
        '<div class="sem-card-top"><span class="sem-name">' + esc(sem.name) + '</span><span class="sem-short">' + esc(sem.short) + '</span></div>' +
        '<p class="sem-feat">' + esc(feat) + '</p>' +
        '<div class="pbar"><i style="width:' + pct + '%"></i></div>' +
        '<div class="sem-card-foot"><span>已学 ' + st.d + " / " + st.t + ' 个知识点</span><span class="go">去闯关 →</span></div>' +
        "</a>"
      );
    }

    var wrongN = state.wrongs.length;

    return (
      '<div class="page home-page">' +
      '<header class="home-top">' +
      '<a class="brand" href="../小学数学乐园.html" title="返回选择年级" aria-label="返回选择年级">' + mascot("sm") + '<span>' + DATA.meta.title + "乐园</span></a>" +
      '<div class="pills">' +
      '<a class="pill pill-user" href="#/account" title="账号管理"><span class="pu-av">' + curP.avatar + "</span>" + esc(curP.name) + "</a>" +
      '<span class="pill pill-star">★ <b>' + starTotal() + "</b></span>" +
      '<span class="pill pill-badge">徽章 <b>' + badgeCount() + "</b></span>" +
      '<a class="pill" href="#/progress">已学 ' + done + "/" + total + "</a>" +
      soundBtnHTML() +
      '<a class="pill pill-grade" href="../小学数学乐园.html">选年级</a>' +
      "</div></header>" +

      '<section class="home-hero">' +
      '<div class="hero-deco" aria-hidden="true"><span class="hd">＋</span><span class="hd">×</span><span class="hd">−</span><span class="hd">÷</span><span class="hd">＝</span><span class="hd">½</span></div>' +
      '<div class="hero-fox">' + mascotLv("xl", lv) + '<span class="bubble">你好呀！我是小狐老师，<br>今天也一起玩数学吧！</span></div>' +
      '<div class="hero-text">' +
      "<h1>" + DATA.meta.title + " <em>闯关乐园</em></h1>" +
      '<p class="hero-sub">每天 10 分钟：听小狐讲一讲 → 闯关练一练 → 错题再攻克</p>' +
      '<div class="hero-actions"><a class="btn btn-orange btn-big" href="' + (nk ? "#/lesson/" + nk : "#/sem/s1") + '">' + esc(cta) + " →</a>" +
      '<span class="today-chip">今日已学 <b>' + todayDoneCount() + "</b> 个知识点</span>" +
      '<span class="growth-chip">小狐 <b>Lv.' + lv + "</b> " + FOX_NAMES[lv - 1] + "</span></div>" +
      "</div></section>" +

      '<section class="sem-cards">' + semCard(DATA.semesters[0], s1, "sem1") + semCard(DATA.semesters[1], s2, "sem2") + "</section>" +
      viewDailyCard() +
      '<a class="lab-banner" href="#/lab"><span class="lb-ic">✦</span><span class="lb-tx"><b>数学画板实验室</b><em>圆片画板 · 数轴跳一跳 · 分数条 · 乘法阵列 · 钟面 —— 自由摆一摆、拖一拖</em></span><span class="lb-go">进去玩 →</span></a>' +

      '<h2 class="home-h2">还想做什么？</h2>' +
      '<section class="quick-grid">' +
      '<a class="quick q-test" href="#/tests"><span class="quick-ic">' + ICON.test + '</span><span class="quick-tx"><b>期中·期末测试</b><em>4 套测试卷</em></span></a>' +
      '<a class="quick q-wrong" href="#/wrong"><span class="quick-ic">' + ICON.wrong + '</span><span class="quick-tx"><b>错题本</b><em>' + (wrongN ? wrongN + " 道错题等你攻克" : "还没有错题") + "</em></span></a>" +
      '<a class="quick q-prog" href="#/progress"><span class="quick-ic">' + ICON.progress + '</span><span class="quick-tx"><b>学习进度 · 徽章</b><em>已学 ' + done + " / " + total + " · 徽章 " + badgeCount() + "</em></span></a>" +
      '<a class="quick q-game" href="#/game"><span class="quick-ic">' + ICON.game + '</span><span class="quick-tx"><b>小游戏</b><em>口算小火箭 · 凑十对对碰</em></span></a>' +
      '<a class="quick q-pet" href="#/pet"><span class="quick-ic">' + ICON.pet + '</span><span class="quick-tx"><b>小狐之家</b><em>小鱼干 ' + fishLeft() + ' · 喂一喂 · 换装</em></span></a>' +
      '<a class="quick q-parent" href="#/parent"><span class="quick-ic">' + ICON.parent + '</span><span class="quick-tx"><b>家长报告</b><em>学习时长 · 周报 · 打印</em></span></a>' +
      "</section>" +
      '<p class="app-foot">' + DATA.meta.title + "乐园 · v9.2 · 纯本地离线运行，学习数据只保存在本机浏览器</p>" +
      "</div>"
    );
  }

  /* ================= 学期页 ================= */
  function soundBtnHTML() {
    return '<button class="pill sound-btn" type="button" data-act="toggle-sound" aria-label="声音开关">' + (state.soundOn === false ? "声音关" : "声音开") + "</button>";
  }

  function topBar(title, back) {
    return (
      '<header class="bar">' +
      '<a class="bar-back" href="' + (back || "#/home") + '" aria-label="返回">←</a>' +
      '<div class="bar-title">' + esc(title) + "</div>" +
      '<div class="bar-right">' + soundBtnHTML() + '<span class="pill pill-star">★ <b>' + starTotal() + "</b></span>" +
      '<a class="pill pill-grade" href="../小学数学乐园.html">选年级</a></div>' +
      "</header>"
    );
  }

  function viewSem(semId) {
    var si = semId === "s2" ? 1 : 0;
    var sem = DATA.semesters[si];
    if (!sem) return topBar("", "#/home") + '<div class="page">找不到这个学期</div>';
    var st = semStats(sem);
    var nextKey = firstUndoneKey();

    var stageList = (sem.stages && sem.stages.length) ? sem.stages : [{ id: "all", name: "", range: "", units: sem.units.map(function (u) { return u.id; }) }];
    function unitCard(u) {
      var us = unitStats(u);
      var nodes = u.nodes.map(function (n, i) {
        var k = u.id + "-" + i;
        var p = state.progress[k];
        var dn = p && p.done;
        var cur = k === nextKey;
        return (
          '<a class="node' + (dn ? " done" : "") + (cur ? " cur" : "") + '" href="#/lesson/' + k + '">' +
          '<div class="node-top"><span class="node-num">' + (dn ? "✓" : i + 1) + '</span><span class="node-name">' + esc(n.t) + "</span></div>" +
          '<div class="node-bot">' + (dn ? '<span class="node-stars">' + starsHTML(p.stars || 0) + "</span>" : (cur ? '<span class="node-go-start">从这里出发</span>' : '<span class="node-go">开始 →</span>')) + "</div>" +
          "</a>"
        );
      }).join("");
      var bw = state.boss && state.boss[u.id] && state.boss[u.id].won;
      var allDone = us.d >= us.t && us.t > 0;
      var bossCls = "boss-gate" + (bw ? " won" : (allDone ? " ready" : ""));
      var bossTxt = bw ? "已击败 Boss ✓" : (allDone ? "Boss 挑战 ⚔" : "Boss 挑战 · 先学完本单元更稳");
      return (
        '<section class="unit-card">' +
        '<div class="unit-head"><span class="unit-tag">' + esc(u.num) + "</span><h2>" + esc(u.name) + '</h2><span class="unit-week">' + esc(u.weeks) + '</span><span class="unit-done">' + us.d + " / " + us.t + "</span></div>" +
        '<div class="node-grid">' + nodes + "</div>" +
        '<div class="unit-links"><a class="' + bossCls + '" href="#/boss/' + u.id + '"><span class="bg-ico">' + (bw ? "✓" : "⚔") + "</span><span>" + bossTxt + "</span></a>" +
        "</section>"
      );
    }
    var units = stageList.map(function (stg, si2) {
      var su = stg.units.map(function (uid) {
        var found = null;
        sem.units.forEach(function (u) { if (u.id === uid) found = u; });
        return found;
      }).filter(Boolean);
      if (!su.length) return "";
      var sDone = 0, sTotal = 0;
      su.forEach(function (u) { var q = unitStats(u); sDone += q.d; sTotal += q.t; });
      var band = (sem.stages && sem.stages.length)
        ? '<div class="stage-band"><span class="stage-no">阶段 ' + (si2 + 1) + '</span><b>' + esc(stg.name) + '</b><em>' + esc(stg.range || "") + '</em><span class="stage-pct">' + sDone + " / " + sTotal + "</span></div>"
        : "";
      return '<div class="stage-wrap">' + band + su.map(unitCard).join("") + "</div>";
    }).join("");

    var tests = sem.id === "s1"
      ? '<a class="chip-link" href="#/test/s1mid">期中测试</a><a class="chip-link" href="#/test/s1final">期末测试</a>'
      : '<a class="chip-link" href="#/test/s2mid">期中测试</a><a class="chip-link" href="#/test/s2final">期末测试</a>';

    return (
      topBar(sem.name + " · 数学", "#/home") +
      '<div class="page sem-page">' +
      '<section class="sem-hero ' + (sem.id === "s1" ? "sem1" : "sem2") + '">' +
      '<div><h1>' + esc(sem.name) + "数学</h1><p>" + esc(sem.intro) + "</p></div>" +
      '<div class="sem-hero-side"><div class="pbar"><i style="width:' + pctText(st.d, st.t) + '%"></i></div>' +
      '<div class="sem-hero-n">已学 ' + st.d + " / " + st.t + ' · 收集 ★ ' + st.st + '</div>' +
      '<div class="sem-hero-links">' + tests + bookVideoChip(sem.id) + "</div></div>" +
      "</section>" +
      units +
      "</div>"
    );
  }

  /* ================= 单元 BOSS 战 ================= */
  function findUnit(uid) {
    for (var si = 0; si < DATA.semesters.length; si++) {
      var sem = DATA.semesters[si];
      for (var ui = 0; ui < sem.units.length; ui++) if (sem.units[ui].id === uid) return { sem: sem, unit: sem.units[ui] };
    }
    return null;
  }
  function bossQsFor(unit) {
    var specs = [];
    unit.nodes.forEach(function (n, i) {
      var l = CONT.lessons[unit.id + "-" + i];
      if (l && l.quiz) specs = specs.concat(l.quiz);
    });
    var all = [];
    specs.forEach(function (sp) {
      try {
        Q.build([sp]).forEach(function (q) {
          if (q && q.q && !all.some(function (x) { return x.q === q.q; })) all.push(q);
        });
      } catch (e) {}
    });
    shuffle(all);
    return all.slice(0, Math.min(8, all.length));
  }
  function newBoss(uid) {
    var f = findUnit(uid);
    if (!f) return null;
    var qs = bossQsFor(f.unit);
    return { unitId: uid, unit: f.unit, sem: f.sem, qs: qs, i: 0, hp: qs.length, maxHp: qs.length, hearts: 3, phase: "intro", answered: null, input: "", right: 0, hit: 0 };
  }
  function monsterSVG(mood) {
    var eyes = (mood === "hit" || mood === "dead")
      ? '<path d="M62 92 L82 108 M82 92 L62 108" stroke="#3B3345" stroke-width="7" stroke-linecap="round"/><path d="M118 92 L138 108 M138 92 L118 108" stroke="#3B3345" stroke-width="7" stroke-linecap="round"/>'
      : '<circle cx="72" cy="100" r="13" fill="#fff" stroke="#3B3345" stroke-width="5"/><circle cx="128" cy="100" r="13" fill="#fff" stroke="#3B3345" stroke-width="5"/><circle cx="75" cy="102" r="6" fill="#3B3345"/><circle cx="131" cy="102" r="6" fill="#3B3345"/>';
    var mouth = mood === "dead"
      ? '<path d="M78 136 Q100 150 122 136" fill="none" stroke="#3B3345" stroke-width="6" stroke-linecap="round"/>'
      : (mood === "hit" ? '<ellipse cx="100" cy="138" rx="12" ry="9" fill="#3B3345"/>' : '<path d="M80 134 Q100 152 120 134" fill="none" stroke="#3B3345" stroke-width="6" stroke-linecap="round"/><path d="M90 138 L94 146 L98 138 Z M102 138 L106 146 L110 138 Z" fill="#fff" stroke="#3B3345" stroke-width="2.5"/>');
    return '<svg class="monster" viewBox="0 0 200 200" aria-hidden="true">' +
      '<path d="M40 66 L28 26 L66 46 Z" fill="#8E7CF0" stroke="#3B3345" stroke-width="6" stroke-linejoin="round"/>' +
      '<path d="M160 66 L172 26 L134 46 Z" fill="#8E7CF0" stroke="#3B3345" stroke-width="6" stroke-linejoin="round"/>' +
      '<ellipse cx="100" cy="112" rx="78" ry="70" fill="#B79CFF" stroke="#3B3345" stroke-width="6"/>' +
      '<ellipse cx="78" cy="146" rx="9" ry="5.5" fill="#FFB3C7" opacity=".8"/><ellipse cx="122" cy="146" rx="9" ry="5.5" fill="#FFB3C7" opacity=".8"/>' +
      eyes + mouth +
      (mood === "hit" ? '<path d="M142 52 Q152 64 142 72 Q132 64 142 52 Z" fill="#69C9FF" stroke="#3B3345" stroke-width="3"/>' : "") +
      '</svg>';
  }
  function viewBoss() {
    var b = R.boss;
    if (!b) return topBar("Boss 挑战", "#/home") + '<div class="page">找不到这个单元的 Boss</div>';
    var head = topBar(b.unit.name + " · Boss 挑战", "#/sem/" + b.sem.id);

    if (b.phase === "intro") {
      var beaten = state.boss[b.unitId] && state.boss[b.unitId].won;
      return head + '<div class="page boss-page"><div class="boss-intro">' +
        '<div class="boss-stage">' + monsterSVG("normal") + '</div>' +
        '<span class="boss-tag">单元 Boss</span>' +
        '<h1>“错题小怪兽” 拦住了去路！</h1>' +
        '<p>' + esc(b.unit.name) + ' 的 Boss 有 <b>' + b.maxHp + '</b> 点体力。答对一题打它一下，答错会扣 1 颗心，3 颗心扣完就要重来。</p>' +
        (beaten ? '<p class="boss-best">你已经打败过它啦，再打一次会更熟练！</p>' : '<p class="boss-best">学完本单元的 ' + b.unit.nodes.length + ' 个知识点，再来挑战更稳哦。</p>') +
        '<div class="btns"><button class="btn btn-orange btn-big" data-act="boss-start">开始挑战 →</button><a class="btn" href="#/sem/' + b.sem.id + '">先回地图</a></div>' +
        '</div></div>';
    }

    if (b.phase === "win" || b.phase === "lose") {
      var won = b.phase === "win";
      return head + '<div class="page boss-page"><div class="result boss-result">' +
        '<div class="boss-stage sm">' + monsterSVG(won ? "dead" : "normal") + '</div>' +
        '<h1>' + (won ? "Boss 被打败啦！" : "差一点点，再来一次！") + '</h1>' +
        '<p>' + (won ? "你答对了 " + b.right + " 题，打败了「错题小怪兽」，奖励 3 条小鱼干！" : "还剩 " + Math.max(0, b.hp) + " 点体力没打完，把小狐的例题再看一遍，回来准能赢。") + '</p>' +
        (won ? '<p class="boss-reward">★ 本单元 Boss 已击败 · 小鱼干 +3</p>' : "") +
        '<div class="btns"><button class="btn btn-orange" data-act="boss-again">再打一次</button><a class="btn" href="#/sem/' + b.sem.id + '">返回地图</a><a class="btn btn-sky" href="#/progress">看学习报告</a></div>' +
        '</div></div>';
    }

    var q = b.qs[b.i];
    var hpPct = Math.max(0, Math.round((b.hp / b.maxHp) * 100));
    var hearts = "";
    for (var hi = 0; hi < 3; hi++) hearts += '<span class="bh' + (hi < b.hearts ? " on" : "") + '">♥</span>';
    var fb = "";
    if (b.answered) {
      if (b.answered.correct) {
        fb = '<div class="fb ok"><div class="fb-title">打中啦！Boss 掉 1 点体力！</div>' + (q.explain ? '<div class="fb-text">' + esc(q.explain) + "</div>" : "") + "</div>";
      } else {
        fb = '<div class="fb bad"><div class="fb-title">Boss 反击啦！扣 1 颗心</div><div class="fb-text">正确答案是 <b>' + esc(answerText(q)) + "</b>" + (q.explain ? "。" + esc(q.explain) : (q.hint ? "。" + esc(q.hint) : "")) + "</div></div>";
      }
    }
    return head + '<div class="page boss-page"><div class="boss-fight">' +
      '<div class="boss-bar"><div class="boss-stage sm">' + monsterSVG(b.hit ? "hit" : "normal") + '</div>' +
      '<div class="boss-hp-wrap"><div class="boss-hp-top"><b>错题小怪兽</b><span>体力 <b>' + b.hp + ' / ' + b.maxHp + '</b></span></div>' +
      '<div class="pbar boss-hp"><i style="width:' + hpPct + '%"></i></div>' +
      '<div class="boss-hearts">小狐的心 ' + hearts + '</div></div></div>' +
      '<div class="q-top"><div class="q-count">第 ' + (b.i + 1) + " 题 / 共 " + b.qs.length + ' 题</div></div>' +
      '<div class="q-card"><div class="q-text">' + esc(q.q) + '</div><button class="read-btn read-inline" type="button" data-act="speak" data-text="' + esc(q.q) + '">读题</button>' + qInputHTML(q, b.answered, b.input) + fb +
      (b.answered ? '<div class="fb-actions"><button class="btn btn-green btn-big" data-act="boss-next">' + (b.i === b.qs.length - 1 ? "看看结果 →" : "下一题 →") + "</button></div>" : "") +
      '</div></div></div>';
  }
  function bossStart() {
    var b = R.boss;
    if (!b) return;
    b.phase = "fight"; b.i = 0; b.hp = b.maxHp; b.hearts = 3; b.answered = null; b.input = ""; b.right = 0; b.hit = 0;
    render(); window.scrollTo(0, 0);
  }
  function bossSubmit(val) {
    var b = R.boss;
    if (!b || b.phase !== "fight" || b.answered) return;
    var q = b.qs[b.i];
    var correct = q.type === "choice" ? val === q.a : String(val) === String(q.a);
    b.input = "";
    statsRecord("boss:" + b.unitId, correct);
    if (correct) {
      b.right++; b.hp--; b.hit = 1;
      state.daily.right = (state.daily.right || 0) + 1;
      save();
      checkDaily();
      if (window.G1FX) window.G1FX.correct();
    } else {
      b.hearts--; b.hit = 0;
      recordWrong(q, val);
      if (window.G1FX) window.G1FX.wrong();
    }
    b.answered = { correct: correct, given: val };
    if (b.hp <= 0) {
      b.phase = "win";
      state.boss[b.unitId] = { won: true, wins: ((state.boss[b.unitId] && state.boss[b.unitId].wins) || 0) + 1, at: Date.now() };
      save();
      checkDaily();
      checkBadges();
      if (window.G1FX) { window.G1FX.win(); window.G1FX.confetti(90); }
    } else if (b.hearts <= 0) {
      b.phase = "lose";
      if (window.G1FX) window.G1FX.wrong();
    }
    render();
  }
  function bossNext() {
    var b = R.boss;
    if (!b || b.phase !== "fight" || !b.answered) return;
    b.answered = null; b.input = ""; b.hit = 0;
    b.i++;
    if (b.i >= b.qs.length) b.i = b.qs.length - 1;
    render();
    window.scrollTo(0, 0);
  }

  /* ================= 知识点：学 + 练 ================= */
  function newLesson(key) {
    var info = findNode(key);
    var lesson = lessonOf(key);
    var qs = Q.build(lesson.quiz || []);
    var pcfg = (window.G1PLAY_CFG || {})[key] || null;
    var play = null;
    if (pcfg && window.G1PLAY && window.G1PLAY.has(pcfg.eng)) {
      play = { cfg: pcfg, st: window.G1PLAY.newState(pcfg) };
    }
    return {
      key: key, info: info, lesson: lesson, qs: qs, i: 0, phase: "teach", exStep: 0,
      answered: null, input: "", triedWrong: {}, stars: 0, wrongCount: 0,
      play: play
    };
  }

  function lessonTeach(s) {
    var tips = (s.lesson.tips || []).map(function (t, i) {
      return '<li class="tip"><span class="n">' + (i + 1) + "</span><span>" + esc(t) + "</span></li>";
    }).join("");
    return (
      '<div class="teach-wrap">' +
      '<div class="teach-head">' + mascot("md") +
      '<div class="speech">小狐老师说：<br><b>先读一读这句话，再记住下面的小秘诀。</b></div></div>' +
      '<div class="h1-row"><h1 class="lesson-h1">' + esc(s.info.node.t) + "</h1>" +
      '<button class="read-btn" type="button" data-act="speak" data-text="' + esc(s.info.node.t + "。" + s.lesson.say) + '">读一读</button>' +
      "</div>" +
      '<div class="say-card"><span class="say-tag">一句话记住</span><p>' + sayHTML(s.lesson.say) + "</p></div>" +
      (tips ? '<ul class="tips">' + tips + "</ul>" : "") +
      exampleHTML(s) +
      videoCardHTML(s) +
      '<div class="teach-actions"><button class="btn btn-green btn-big" data-act="teach-start">我学会啦 → ' + (s.play ? "玩一玩" : "练一练") + "</button></div>" +
      "</div>"
    );
  }

  function sayHTML(text) {
    return esc(text).replace(/(\d+(?:\.\d+)?(?:\/\d+)?%?)/g, '<b class="say-num">$1</b>');
  }
  function exampleHTML(s) {
    var q = s.qs && s.qs[0];
    if (!q) return "";
    var step = s.exStep || 0;
    var answer = q.type === "choice" ? q.options[q.a] : String(q.a);
    var body = '<div class="ex-q"><span class="ex-tag">例题</span>' + esc(q.q) + "</div>";
    if (q.type === "choice" && q.options) {
      body += '<div class="ex-opts">' + q.options.map(function (o, i) {
        return '<span class="ex-opt' + (step >= 2 && i === q.a ? " right" : "") + '">' + esc(o) + "</span>";
      }).join("") + "</div>";
    }
    if (step >= 1) body += '<div class="ex-line ex-hint"><b>小狐想：</b>' + esc(q.hint || "先想一想：题目告诉了我们什么？要求的是什么？") + "</div>";
    if (step >= 2) body += '<div class="ex-line ex-ans"><b>答案：</b>' + esc(answer) + (q.explain ? "　" + esc(q.explain) : "") + "</div>";
    return '<section class="example-card">' +
      '<div class="ex-head">' + mascot("sm") + '<b>小狐带你做一道例题</b><span class="ex-sub">先想一想，再点开看</span></div>' +
      body +
      (step < 2
        ? '<div class="ex-actions"><button class="btn btn-sm btn-sky" data-act="ex-step">' + (step === 0 ? "先想一想 · 看小提示" : "再看看答案和讲解") + " →</button></div>"
        : '<div class="ex-done">看懂啦！等一会儿去「玩一玩」里试试身手吧～</div>') +
      "</section>";
  }

  function qInputHTML(q, answered, input) {
    if (q.type === "choice") {
      var opts = q.options.map(function (o, i) {
        var c = "opt";
        if (answered) {
          if (i === q.a) c += " correct";
          else if (i === answered.given) c += " wrong";
        }
        return '<button class="' + c + '" data-act="opt" data-i="' + i + '"' + (answered ? " disabled" : "") + ">" + esc(o) + "</button>";
      }).join("");
      return '<div class="opts">' + opts + "</div>";
    }
    var dis = answered ? " disabled" : "";
    var nums = [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (d) {
      return '<button data-act="pad" data-d="' + d + '"' + dis + ">" + d + "</button>";
    }).join("");
    return (
      '<div class="num-wrap">' +
      '<div class="answer-box">' + (input ? esc(input) : '<span class="ph">?</span>') + "</div>" +
      '<div class="pad">' + nums +
      '<button data-act="pad-del"' + dis + ">删除</button>" +
      '<button data-act="pad" data-d="0"' + dis + ">0</button>" +
      '<button class="pad-ok" data-act="pad-ok"' + dis + ">确定</button>" +
      "</div></div>"
    );
  }

  function lessonQuizHTML(s) {
    var q = s.qs[s.i];
    if (!q) return "";
    var dots = s.qs.map(function (_, i) {
      var c = "dot";
      if (i === s.i) c += " now";
      else if (i < s.i) c += " ok";
      return '<span class="' + c + '"></span>';
    }).join("");

    var fb = "";
    if (s.answered) {
      if (s.answered.correct) {
        fb =
          '<div class="fb ok"><div class="fb-title">' + PRAISE[Math.floor(Math.random() * PRAISE.length)] + (s.streak >= 2 ? '<span class="combo">连对 ' + s.streak + ' 题！</span>' : '') + '</div>' +
          (q.explain ? '<div class="fb-text">' + esc(q.explain) + "</div>" : "") + "</div>" +
          '<div class="fb-actions"><button class="btn btn-green btn-big" data-act="next-q">' +
          (s.i === s.qs.length - 1 ? "看看成绩 →" : "下一题 →") + "</button></div>";
      } else {
        fb =
          '<div class="fb bad"><div class="fb-title">再想想～</div>' +
          (q.hint ? '<div class="fb-text">提示：' + esc(q.hint) + "</div>" : "") + "</div>" +
          '<div class="fb-actions"><button class="btn btn-big" data-act="retry-q">再试一次</button></div>';
      }
    }

    return (
      '<div class="quiz-wrap">' +
      '<div class="q-top"><div class="dots">' + dots + '</div><div class="q-count">第 ' + (s.i + 1) + " 题 / 共 " + s.qs.length + " 题</div></div>" +
      '<div class="q-card"><div class="q-text">' + esc(q.q) + '</div><button class="read-btn read-inline" type="button" data-act="speak" data-text="' + esc(q.q) + '">读题</button>' + qInputHTML(q, s.answered, s.input) + fb + "</div>" +
      "</div>"
    );
  }

  function lessonResultHTML(s) {
    var st = s.stars || 0;
    var rightFirst = s.qs.length - Object.keys(s.triedWrong).length;
    var nextKey = nextKeyAfter(s.key);
    var title = st >= 3 ? "太棒啦，全对！" : (st === 2 ? "很不错哦！" : "过关啦！");
    return (
      '<div class="result">' +
      '<div class="result-fox">' + mascotCheer("md") + '</div>' +
      '<div class="result-stars">' + [0, 1, 2].map(function (i) {
        return '<span class="star ' + (i < st ? "on" : "off") + ' pop" style="animation-delay:' + (i * 0.14) + 's">★</span>';
      }).join("") + "</div>" +
      "<h1>" + title + "</h1>" +
      "<p>共 " + s.qs.length + " 题，第一次就答对 " + rightFirst + " 题</p>" +
      '<div class="btns">' +
      '<a class="btn" href="#/sem/' + s.info.sem.id + '">返回单元</a>' +
      (nextKey ? '<a class="btn btn-orange" href="#/lesson/' + nextKey + '">下一个知识点 →</a>' : "") +
      '<button class="btn btn-sky" data-act="retry-lesson">再练一遍</button>' +
      "</div></div>"
    );
  }

  function lessonSteps(s) {
    var items = [["teach", "学一学"]];
    if (s.play) items.push(["play", "玩一玩"]);
    items.push(["quiz", "练一练"]);
    var order = ["teach", "play", "quiz"];
    var curIdx = s.phase === "result" ? 99 : order.indexOf(s.phase);
    var marks = "①②③";
    return '<div class="lsteps">' + items.map(function (it, idx) {
      var cls = "ls";
      if (order.indexOf(it[0]) < curIdx) cls += " done";
      if (it[0] === s.phase) cls += " act";
      return '<span class="' + cls + '">' + marks.charAt(idx) + " " + it[1] + "</span>";
    }).join("") + "</div>";
  }

  function lessonPlayHTML(s) {
    if (!s.play) return "";
    var cfg = s.play.cfg, st = s.play.st;
    var done = window.G1PLAY.done(cfg, st);
    var dragTip = (cfg.eng === "sortBins" || cfg.eng === "eqBuilder") ? '<div class="pl-drag-tip">小提示：点一点也行，把卡片直接拖到筐 / 空格里也行哦！</div>' : "";
    return '<div class="play-wrap">' + dragTip + window.G1PLAY.render(cfg, st) +
      (done ? '<div class="play-done-bar"><button class="btn btn-green btn-big" data-act="play-finish">太棒啦，去练一练 →</button></div>' : "") +
      "</div>";
  }

  function viewLesson() {
    var s = R.lesson;
    if (!s || !s.info) return topBar("学习", "#/home") + '<div class="page">没有找到这个知识点</div>';
    var body;
    if (s.phase === "teach") body = lessonTeach(s);
    else if (s.phase === "play") body = lessonPlayHTML(s);
    else if (s.phase === "quiz") body = lessonQuizHTML(s);
    else body = lessonResultHTML(s);
    return topBar(s.info.unit.name, "#/sem/" + s.info.sem.id) + '<div class="page lesson-page">' + lessonSteps(s) + body + "</div>";
  }

  function lessonSubmit(val) {
    var s = R.lesson;
    if (!s || s.phase !== "quiz" || s.answered) return;
    var q = s.qs[s.i];
    var correct = q.type === "choice" ? val === q.a : String(val) === String(q.a);
    if (correct) {
      s.answered = { correct: true, given: val };
      s.input = "";
      s.streak = (s.streak || 0) + 1;
      if (s.streak > (state.bestStreak || 0)) { state.bestStreak = s.streak; }
      state.daily.right = (state.daily.right || 0) + 1;
      statsRecord(s.key, true);
      save();
      checkDaily();
      if (window.G1FX) window.G1FX.correct();
      checkBadges();
    } else {
      s.triedWrong[s.i] = true;
      s.answered = { correct: false, given: val };
      s.streak = 0;
      recordWrong(q, val);
      statsRecord(s.key, false);
      save();
      if (window.G1FX) window.G1FX.wrong();
    }
    render();
  }

  function lessonNext() {
    var s = R.lesson;
    if (!s) return;
    if (s.i < s.qs.length - 1) {
      s.i++; s.answered = null; s.input = "";
      render();
      return;
    }
    var wrongs = Object.keys(s.triedWrong).length;
    var stars = wrongs === 0 ? 3 : (wrongs === 1 ? 2 : 1);
    var lvBefore = foxLevel();
    var prev = state.progress[s.key];
    var best = Math.max(prev && prev.stars ? prev.stars : 0, stars);
    state.progress[s.key] = { stars: best, done: true, at: Date.now() };
    save();
    s.stars = stars; s.wrongCount = wrongs; s.phase = "result";
    checkDaily();
    checkBadges();
    render();
    if (window.G1FX) {
      window.G1FX.win();
      window.G1FX.confetti(stars >= 3 ? 70 : 36);
    }
    var lvAfter = foxLevel();
    if (lvAfter > lvBefore && window.G1FX) {
      setTimeout(function () { window.G1FX.win(); window.G1FX.confetti(60); window.G1FX.toast("小狐升级啦！<b>Lv." + lvAfter + " · " + FOX_NAMES[lvAfter - 1] + "</b>"); }, 900);
    }
    window.scrollTo(0, 0);
  }

  /* ================= 测试 ================= */
  function newTestSession(id) {
    var t = CONT.tests[id];
    if (!t) return null;
    return { id: id, t: t, qs: Q.build(t.quiz), i: 0, phase: "intro", results: [], input: "", right: 0, pct: 0, stars: 0 };
  }

  function viewTests() {
    var order = ["s1mid", "s1final", "s2mid", "s2final"];
    var cards = order.map(function (id) {
      var t = CONT.tests[id];
      var rec = state.tests[id];
      var best = rec && typeof rec.best === "number" ? rec.best : null;
      var bestPct = rec && typeof rec.bestPct === "number" ? rec.bestPct : null;
      return (
        '<div class="test-card ' + (t.sem === "s1" ? "tc-yellow" : "tc-sky") + '">' +
        '<div class="tc-head"><span class="tc-tag">' + (id.indexOf("mid") >= 0 ? "期中" : "期末") + "</span><h3>" + esc(t.name) + "</h3></div>" +
        '<p class="tc-sub">' + esc(t.sub) + "</p>" +
        '<div class="tc-res">' + (best != null
          ? "最好成绩 <b>" + best + "</b> 题 · " + bestPct + "% " + starsHTML(bestPct >= 90 ? 3 : bestPct >= 75 ? 2 : bestPct >= 60 ? 1 : 0)
          : "还没有测试过哦") + "</div>" +
        '<a class="btn btn-orange" href="#/test/' + id + '">' + (best != null ? "再测一次" : "开始测试") + "</a>" +
        "</div>"
      );
    }).join("");
    return topBar("期中 · 期末测试", "#/home") + '<div class="page tests-page"><h1 class="page-h1">期中 · 期末测试</h1><p class="page-sub">每套卷子都不一样，每次做都是新题哦！</p><div class="test-grid">' + cards + "</div></div>";
  }

  function viewTest() {
    var s = R.test;
    if (!s) return topBar("测试", "#/tests") + '<div class="page">没有找到这套测试，<a href="#/tests">返回测试列表</a></div>';
    var head = topBar(s.t.name, "#/tests");
    var body;

    if (s.phase === "intro") {
      body =
        '<div class="page test-page"><div class="test-intro">' +
        '<span class="tc-tag">' + (s.id.indexOf("mid") >= 0 ? "期中" : "期末") + "</span>" +
        '<h1>' + esc(s.t.name) + "</h1>" +
        '<p class="ti-sub">' + esc(s.t.sub) + "</p>" +
        '<p class="ti-tip">' + esc(s.t.tip) + "</p>" +
        '<div class="ti-meta">共 ' + s.qs.length + ' 题 · 每题选完自动下一题</div>' +
        '<button class="btn btn-orange btn-big" data-act="test-start">开始测试 →</button>' +
        "</div></div>";
      return head + body;
    }

    if (s.phase === "quiz") {
      var q = s.qs[s.i];
      body =
        '<div class="page test-page"><div class="quiz-wrap">' +
        '<div class="q-top"><div class="q-count">第 ' + (s.i + 1) + " 题 / 共 " + s.qs.length + ' 题</div></div>' +
        '<div class="pbar"><i style="width:' + Math.round(((s.i) / s.qs.length) * 100) + '%"></i></div>' +
        '<div class="q-card" style="margin-top:14px"><div class="q-text">' + esc(q.q) + '</div><button class="read-btn read-inline" type="button" data-act="speak" data-text="' + esc(q.q) + '">读题</button>' + qInputHTML(q, null, s.input) + "</div>" +
        "</div></div>";
      return head + body;
    }

    // result
    var wrongRows = "";
    s.qs.forEach(function (q, i) {
      var r = s.results[i];
      if (r && !r.correct) {
        wrongRows +=
          '<div class="res-wrong-item"><div class="rw-q">' + esc(q.q) + "</div>" +
          '<div class="rw-meta">你的答案：<b>' + esc(yourText(q, r.given)) + "</b>　正确答案：<b>" + esc(answerText(q)) + "</b></div>" +
          (q.explain ? '<div class="rw-ex">' + esc(q.explain) + "</div>" : (q.hint ? '<div class="rw-ex">提示：' + esc(q.hint) + "</div>" : "")) +
          "</div>";
      }
    });

    var st = s.stars;
    body =
      '<div class="page test-page"><div class="result">' +
      '<div class="result-stars">' + [0, 1, 2].map(function (i) {
        return '<span class="star ' + (i < st ? "on" : "off") + ' pop" style="animation-delay:' + (i * 0.14) + 's">★</span>';
      }).join("") + "</div>" +
      "<h1>" + (s.pct >= 90 ? "太厉害啦！" : s.pct >= 75 ? "做得不错！" : s.pct >= 60 ? "过关啦！" : "再努力一下！") + "</h1>" +
      '<p class="res-score">答对 <b>' + s.right + "</b> / " + s.qs.length + " 题 · " + s.pct + "%</p>" +
      (wrongRows ? '<div class="res-wrong"><h3>错题看一下</h3>' + wrongRows + "</div>" : '<p class="res-allok">全部答对，太棒了！</p>') +
      '<div class="btns">' +
      '<a class="btn" href="#/tests">返回测试列表</a>' +
      '<button class="btn btn-orange" data-act="test-again">再测一次</button>' +
      '<a class="btn btn-sky" href="#/wrong">去错题本</a>' +
      "</div></div></div>";

    return head + body;
  }

  function answerText(q) {
    if (q.type === "choice") return q.options[q.a];
    return String(q.a);
  }
  function yourText(q, given) {
    if (q.type === "choice") return q.options[given];
    return String(given);
  }

  function testStart() {
    var s = R.test;
    if (!s) return;
    s.phase = "quiz"; s.i = 0; s.results = []; s.input = "";
    render();
    window.scrollTo(0, 0);
  }

  function testSubmit(val) {
    var s = R.test;
    if (!s || s.phase !== "quiz") return;
    var q = s.qs[s.i];
    var correct = q.type === "choice" ? val === q.a : String(val) === String(q.a);
    s.results.push({ given: val, correct: correct });
    if (!correct) recordWrong(q, val);
    else { state.daily.right = (state.daily.right || 0) + 1; checkDaily(); }
    statsRecord("t:" + s.id, correct);
    s.input = "";
    if (s.i < s.qs.length - 1) {
      s.i++;
      render();
      window.scrollTo(0, 0);
      return;
    }
    var right = s.results.filter(function (r) { return r.correct; }).length;
    var pct = Math.round((right / s.qs.length) * 100);
    s.right = right; s.pct = pct;
    s.stars = pct >= 90 ? 3 : (pct >= 75 ? 2 : (pct >= 60 ? 1 : 0));
    var prev = state.tests[s.id] || {};
    state.tests[s.id] = {
      best: Math.max(prev.best || 0, right),
      bestPct: Math.max(prev.bestPct || 0, pct),
      total: s.qs.length,
      at: Date.now()
    };
    save();
    s.phase = "result";
    checkBadges();
    render();
    if (window.G1FX) {
      if (pct >= 60) { window.G1FX.win(); window.G1FX.confetti(pct >= 90 ? 70 : 40); }
      else window.G1FX.wrong();
    }
    window.scrollTo(0, 0);
  }

  /* ================= 错题本 ================= */
  function recordWrong(q, given) {
    var id = hashStr(q.q + "|" + (q.options ? q.options.join(",") : "") + "|" + q.a);
    var your = q.type === "choice" ? q.options[given] : String(given);
    var existing = null;
    for (var i = 0; i < state.wrongs.length; i++) if (state.wrongs[i].id === id) { existing = state.wrongs[i]; break; }
    if (existing) {
      existing.at = Date.now();
      existing.your = your;
      existing.times = (existing.times || 1) + 1;
    } else {
      state.wrongs.push({
        id: id, q: q.q, type: q.type, options: q.options || null, a: q.a,
        hint: q.hint || "", explain: q.explain || "", your: your, at: Date.now(), times: 1
      });
    }
    save();
  }

  function viewWrong() {
    var list = state.wrongs.slice().sort(function (a, b) { return b.at - a.at; });
    var head = topBar("错题本", "#/home");
    if (!list.length) {
      return head + '<div class="page wrong-page"><div class="empty-state">' + mascot("md") +
        "<h1>错题本是空的！</h1><p>做错的题会自动跑到这里来；把它们都做对，就能从错题本里“毕业”。</p>" +
        '<a class="btn btn-orange btn-big" href="#/home">回首页</a></div></div>';
    }
    var rows = list.map(function (w, i) {
      var correct = w.type === "choice" ? w.options[w.a] : String(w.a);
      return (
        '<div class="wrong-item">' +
        '<div class="wi-no">' + (i + 1) + "</div>" +
        '<div class="wi-main"><div class="wi-q">' + esc(w.q) + "</div>" +
        '<div class="wi-meta">你的答案：<b class="bad">' + esc(w.your) + "</b>　正确答案：<b class='good'>" + esc(correct) + "</b>" +
        (w.times > 1 ? "　错 " + w.times + " 次" : "") + "</div>" +
        ((w.explain || w.hint) ? '<div class="wi-ex">' + esc(w.explain || ("提示：" + w.hint)) + "</div>" : "") +
        '<button class="btn btn-sm btn-green" data-act="wrong-redo" data-id="' + w.id + '">重新做一做</button>' +
        "</div></div>"
      );
    }).join("");

    return head +
      '<div class="page wrong-page">' +
      '<div class="wrong-head"><div><h1 class="page-h1">错题本</h1><p class="page-sub">共 ' + list.length + ' 道错题——做对一道，就从本子里去掉一道！</p></div>' +
      '<button class="btn btn-orange" data-act="wrong-all">全部重做</button></div>' +
      rows + "</div>";
  }

  function startRedo(items) {
    if (!items || !items.length) return;
    R.redo = { items: items.map(function (w) { return w; }), i: 0, answered: null, input: "", right: 0, done: false };
    if (location.hash === "#/wrongredo") render();
    else location.hash = "#/wrongredo";
  }

  function viewRedo() {
    var s = R.redo;
    if (!s) return topBar("错题订正", "#/wrong") + '<div class="page">没有要订正的题</div>';
    var head = topBar("错题订正", "#/wrong");
    if (s.done) {
      return head + '<div class="page redo-page"><div class="result">' +
        '<div class="result-stars"><span class="star on pop">★</span></div>' +
        "<h1>订正完成！</h1><p>做对了 " + s.right + " / " + s.items.length + " 道，做对的题已经离开错题本啦。</p>" +
        '<div class="btns"><a class="btn btn-orange" href="#/wrong">回错题本</a><a class="btn" href="#/home">回首页</a></div>' +
        "</div></div>";
    }
    var w = s.items[s.i];
    var q = { type: w.type, q: w.q, options: w.options, a: w.a, hint: w.hint || "", explain: w.explain || "" };
    var fb = "";
    if (s.answered) {
      if (s.answered.correct) {
        fb = '<div class="fb ok"><div class="fb-title">做对啦！这道题从错题本里毕业了！</div>' +
          (q.explain ? '<div class="fb-text">' + esc(q.explain) + "</div>" : "") + "</div>" +
          '<div class="fb-actions"><button class="btn btn-green btn-big" data-act="redo-next">' +
          (s.i === s.items.length - 1 ? "完成 →" : "下一题 →") + "</button></div>";
      } else {
        fb = '<div class="fb bad"><div class="fb-title">又错啦，别灰心～</div>' +
          '<div class="fb-text">正确答案是 <b>' + esc(answerText(q)) + "</b>" + (q.explain ? "。" + esc(q.explain) : "") + "</div></div>" +
          '<div class="fb-actions"><button class="btn btn-big" data-act="redo-next">' +
          (s.i === s.items.length - 1 ? "完成 →" : "下一题 →") + "</button></div>";
      }
    }
    return head + '<div class="page redo-page"><div class="quiz-wrap">' +
      '<div class="q-top"><div class="q-count">第 ' + (s.i + 1) + " 题 / 共 " + s.items.length + " 题</div></div>" +
      '<div class="q-card"><div class="q-text">' + esc(q.q) + "</div>" + qInputHTML(q, s.answered, s.input) + fb + "</div>" +
      "</div></div>";
  }

  function redoSubmit(val) {
    var s = R.redo;
    if (!s || s.done || s.answered) return;
    var w = s.items[s.i];
    var correct = w.type === "choice" ? val === w.a : String(val) === String(w.a);
    if (correct) {
      s.answered = { correct: true, given: val };
      s.right++;
      state.daily.right = (state.daily.right || 0) + 1;
      checkDaily();
      state.wrongs = state.wrongs.filter(function (x) { return x.id !== w.id; });
      save();
      if (window.G1FX) window.G1FX.correct();
    } else {
      s.answered = { correct: false, given: val };
      if (window.G1FX) window.G1FX.wrong();
    }
    s.input = "";
    render();
  }

  /* ================= 小狐之家 ================= */
  var PET_TALK = ["今天也要开开心心学数学哦！", "摸一摸头，小狐就有力气啦～", "答对一个知识点，就能换一条小鱼干！", "不会的题不要怕，多试一次就记住啦。", "你今天已经很棒了，再学一个更好！"];
  function viewPet() {
    var lv = foxLevel();
    var look = petLookNow();
    var talk = PET_TALK[Math.floor(Math.random() * PET_TALK.length)];
    var heartsN = Math.max(1, Math.min(5, Math.round((state.pet.care || 0) / 4)));
    var hearts = "";
    for (var hi = 0; hi < heartsN; hi++) hearts += "♥";
    var looks = [
      { id: "none", name: "不戴", lv: 1 },
      { id: "cap", name: "学士帽", lv: 2 },
      { id: "glasses", name: "圆眼镜", lv: 3 },
      { id: "crown", name: "小皇冠", lv: 4 }
    ].map(function (it) {
      var ok = lv >= it.lv;
      var sel = look === it.id;
      return '<button class="look-btn' + (sel ? " sel" : "") + (ok ? "" : " locked") + '" type="button" data-act="pet-look" data-look="' + it.id + '"' + (ok ? "" : " disabled") + ">" + it.name + (ok ? "" : " · Lv." + it.lv) + "</button>";
    }).join("");
    return topBar("小狐之家", "#/home") +
      '<div class="page pet-page">' +
      '<section class="pet-room">' +
      '<div class="pet-fox">' + mascotLook("xl", look) + '<span class="bubble">' + esc(talk) + "</span></div>" +
      '<div class="pet-side">' +
      '<h1 class="page-h1">小狐之家</h1>' +
      '<p class="page-sub">小狐最喜欢吃小鱼干啦。完成知识点、打败 Boss、通过测试，都能赚到小鱼干。</p>' +
      '<div class="pet-stats">' +
      '<div class="pet-stat"><b>' + fishLeft() + '</b><span>小鱼干（共 ' + fishTotal() + "）</span></div>" +
      '<div class="pet-stat"><b>' + (state.pet.care || 0) + '</b><span>亲密值</span></div>' +
      '<div class="pet-stat"><b>' + hearts + '</b><span>小狐的心情</span></div>' +
      "</div>" +
      '<div class="pet-actions"><button class="btn btn-orange btn-big" data-act="pet-feed"' + (fishLeft() ? "" : " disabled") + '>喂 1 条小鱼干 →</button>' +
      '<button class="btn btn-sky" data-act="pet-pat">摸一摸小狐</button></div>' +
      '<p class="pet-hint">' + (fishLeft() ? "小鱼干可以直接喂给小狐，亲密值会上升哦！" : "小鱼干吃完啦！去学 1 个知识点、打败 1 个 Boss 或通过 1 次测试，就能赚到新的小鱼干。") + "</p>" +
      '<h2 class="pet-h2">给小狐换装 · 当前 Lv.' + lv + " " + FOX_NAMES[lv - 1] + "</h2>" +
      '<div class="look-row">' + looks + "</div>" +
      '<p class="pet-hint">升级到 Lv.2 / Lv.3 / Lv.4 解锁「学士帽 / 圆眼镜 / 小皇冠」。</p>' +
      "</div></section>" +
      "</div>";
  }
  function petFeed() {
    if (fishLeft() <= 0) { if (window.G1FX) window.G1FX.toast("没有小鱼干啦，去学一个知识点吧！"); return; }
    state.pet.fed = (state.pet.fed || 0) + 1;
    state.pet.care = (state.pet.care || 0) + 2;
    save();
    checkBadges();
    if (window.G1FX) { window.G1FX.coin(); window.G1FX.confetti(30); window.G1FX.toast("小狐吃到小鱼干啦！<b>亲密值 +2</b>"); }
    render();
  }
  function petPat() {
    state.pet.care = (state.pet.care || 0) + 1;
    save();
    if (window.G1FX) { window.G1FX.pop(); window.G1FX.toast("小狐眯起眼睛：好舒服呀～"); }
    render();
  }
  function petLook(look) {
    state.pet.look = look || "auto";
    save();
    render();
  }

  /* ================= 学情报告 ================= */
  function viewReportCard() {
    var ov = statsOverall();
    var weak = weakNodes();
    var weakHTML = weak.length
      ? weak.map(function (w) {
          var nd = findNode(w.key);
          return '<a class="weak-item" href="#/lesson/' + w.key + '"><span class="wi-name">' + esc(nd.node.t) + '</span><span class="wi-pct">' + Math.round(w.pct * 100) + '%</span><span class="wi-go">去复习 →</span></a>';
        }).join("")
      : '<p class="report-empty">还没有需要复习的知识点。去学一个知识点，小狐就能给你出学习报告啦！</p>';
    return '<section class="report-card">' +
      '<div class="report-head"><h2 class="home-h2">小狐学习报告</h2><span class="report-pill">答题 ' + ov.t + " 次 · 正确率 " + ov.pct + '%</span><a class="report-more" href="#/parent">家长报告 →</a></div>' +
      '<p class="report-sub">' + (weak.length ? "这几个知识点还不太稳，点一下去复习：" : (ov.t ? "练过的知识点都很稳，继续保持！" : "")) + "</p>" +
      '<div class="weak-list">' + weakHTML + "</div>" +
      "</section>";
  }

  /* ================= 家长报告 ================= */
  function viewParent() {
    var ov = statsOverall();
    var weak = weakNodes();
    var days = last7Days();
    var weekSec = 0, weekDays = 0, maxSec = 1;
    days.forEach(function (d) { weekSec += d.sec; if (d.sec >= 60) weekDays++; if (d.sec > maxSec) maxSec = d.sec; });
    var weekDone = 0;
    for (var k in state.progress) {
      var p = state.progress[k];
      if (p && p.done && p.at && (Date.now() - p.at) <= 7 * 86400000) weekDone++;
    }
    var bars = days.map(function (d) {
      var h = d.sec ? Math.max(6, Math.round((d.sec / maxSec) * 100)) : 0;
      return '<div class="pw-day"><div class="pw-bar-wrap"><i style="height:' + h + '%"></i></div><span class="pw-min">' + Math.round(d.sec / 60) + '</span><em>' + d.label + "</em></div>";
    }).join("");
    var weakHTML = weak.length
      ? weak.map(function (w) {
          var nd = findNode(w.key);
          return '<a class="weak-item" href="#/lesson/' + w.key + '"><span class="wi-name">' + esc(nd.node.t) + '</span><span class="wi-pct">' + Math.round(w.pct * 100) + '%</span><span class="wi-go">去复习 →</span></a>';
        }).join("")
      : '<p class="report-empty">还没有薄弱记录，继续加油！</p>';
    var kpi = [
      { n: weekDays, u: "天", l: "本周学习天数" },
      { n: Math.round(weekSec / 60), u: "分钟", l: "本周学习时长" },
      { n: weekDone, u: "个", l: "本周学会知识点" },
      { n: ov.pct + "%", u: "", l: "累计答题正确率" },
      { n: bossWinCount(), u: "个", l: "击败单元 Boss" },
      { n: (state.daily && state.daily.streak) || 0, u: "天", l: "连续打卡" }
    ].map(function (x) {
      return '<div class="pk"><b>' + x.n + (x.u ? "<small>" + x.u + "</small>" : "") + "</b><span>" + x.l + "</span></div>";
    }).join("");
    var tip = weekSec < 60
      ? "这周还没开始学习哦，每天 10 分钟，坚持一周就能看到变化。"
      : (weekDays >= 5 ? "这周学习很稳定，小狐为你点赞！记得每学 15 分钟休息一下眼睛。" : "这周已经学了 " + weekDays + " 天，试着把每天 10 分钟固定下来吧。");
    return topBar("家长报告", "#/progress") +
      '<div class="page parent-page">' +
      '<section class="parent-hero"><div><h1 class="page-h1">家长报告</h1><p class="page-sub">' + esc(DATA.meta.title) + ' · 最近 7 天学习情况一览</p></div>' +
      '<div class="parent-actions"><button class="btn btn-sm btn-sky" data-act="print-report">打印 / 存为 PDF</button><a class="btn btn-sm" href="#/progress">回学习进度</a></div></section>' +
      '<div class="pk-row">' + kpi + "</div>" +
      '<section class="parent-card"><h2 class="home-h2">最近 7 天学习时长（分钟）</h2><div class="pw-chart">' + bars + '</div><p class="parent-tip">' + esc(tip) + "</p></section>" +
      '<section class="parent-card"><h2 class="home-h2">最需要加强的知识点</h2><div class="weak-list">' + weakHTML + "</div></section>" +
      '<section class="parent-card"><h2 class="home-h2">学习概况</h2><div class="parent-lines">' +
      "<p><span>知识点进度</span><b>" + doneCount() + " / " + KEYS.length + "</b></p>" +
      "<p><span>收集星星</span><b>" + starTotal() + " 颗</b></p>" +
      "<p><span>错题本待攻克</span><b>" + state.wrongs.length + " 道</b></p>" +
      "<p><span>徽章</span><b>" + badgeCount() + " / " + BADGES.length + " 枚</b></p>" +
      "</div></section>" +
      '<p class="parent-note">说明：学习时长按页面打开且处于前台的时间累计（每 15 秒记一次），仅保存在本机浏览器中，不会上传。</p>' +
      "</div>";
  }

  /* ================= 账号管理 ================= */
  function newProfileId() { return "p" + Date.now().toString(36) + Math.floor(Math.random() * 1000); }
  function profileDoneCount(id) {
    var key = (id && id !== "default") ? STORE + "@" + id : STORE;
    try {
      var o = JSON.parse(localStorage.getItem(key) || "{}");
      var n = 0;
      if (o && o.progress) for (var k in o.progress) if (o.progress[k] && o.progress[k].done && findNode(k)) n++;
      return n;
    } catch (e) { return 0; }
  }
  function resetSession() {
    R.lesson = null; R.test = null; R.redo = null; R.boss = null; R.gc = null; R.gp = null;
    if (window.G1FX) window.G1FX.setOn(state.soundOn !== false);
    checkBadges();
  }
  function switchAccount(id) {
    if (!accounts.list.some(function (p) { return p.id === id; })) return;
    accounts.current = id;
    saveAccounts(accounts);
    state = fixState(load());
    resetSession();
    render();
    window.scrollTo(0, 0);
  }
  function createProfile(name, avatar) {
    name = String(name == null ? "" : name).trim().slice(0, 12);
    if (!name) name = "小朋友";
    if (AVATARS.indexOf(avatar) < 0) avatar = AVATARS[0];
    var id = newProfileId();
    accounts.list.push({ id: id, name: name, avatar: avatar, createdAt: Date.now() });
    accounts.current = id;
    saveAccounts(accounts);
    state = fixState(load());
    resetSession();
    if (window.G1FX) window.G1FX.toast("已创建账号 <b>" + esc(name) + "</b>，现在开始用新账号啦！");
    render();
    window.scrollTo(0, 0);
  }
  function updateProfile(id, name, avatar) {
    for (var i = 0; i < accounts.list.length; i++) if (accounts.list[i].id === id) {
      if (name != null) { name = String(name).trim().slice(0, 12); if (name) accounts.list[i].name = name; }
      if (avatar && AVATARS.indexOf(avatar) >= 0) accounts.list[i].avatar = avatar;
    }
    saveAccounts(accounts);
  }
  function deleteProfile(id) {
    if (id === "default" || accounts.list.length <= 1) return;
    accounts.list = accounts.list.filter(function (p) { return p.id !== id; });
    if (accounts.current === id) {
      accounts.current = accounts.list[0].id;
      state = fixState(load());
      resetSession();
    }
    saveAccounts(accounts);
    try { localStorage.removeItem(STORE + "@" + id); } catch (e) {}
    render();
  }
  function exportAllData() {
    var data = {};
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (k === ACCT_KEY || /math-kids-v1(@|$)/.test(k)) data[k] = localStorage.getItem(k);
    }
    var payload = { app: "小学数学乐园", version: "5.1", exportedAt: new Date().toISOString(), data: data };
    try {
      var blob = new Blob([JSON.stringify(payload, null, 1)], { type: "application/json" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url; a.download = "小学数学乐园-数据备份.json";
      document.body.appendChild(a); a.click();
      setTimeout(function () { if (a.parentNode) a.parentNode.removeChild(a); URL.revokeObjectURL(url); }, 500);
      if (window.G1FX) window.G1FX.toast("已导出全部数据（JSON 文件）");
    } catch (e) { if (window.G1FX) window.G1FX.toast("导出失败，请稍后再试"); }
  }
  document.addEventListener("change", function (e) {
    var el = e.target;
    if (!el || el.id !== "acc-import-file" || !el.files || !el.files[0]) return;
    var fr = new FileReader();
    fr.onload = function () {
      try {
        var obj = JSON.parse(String(fr.result));
        if (!obj || !obj.data || typeof obj.data !== "object") throw new Error("bad");
        if (typeof window.confirm === "function" && !window.confirm("导入会覆盖本机现有数据，确定继续吗？")) return;
        Object.keys(obj.data).forEach(function (k) {
          if (k === ACCT_KEY || /math-kids-v1(@|$)/.test(k)) localStorage.setItem(k, obj.data[k]);
        });
        accounts = loadAccounts();
        state = fixState(load());
        resetSession();
        if (window.G1FX) window.G1FX.toast("导入成功！已切换到导入后的账号");
        render();
      } catch (err) {
        if (window.G1FX) window.G1FX.toast("文件格式不对，导入失败");
      }
    };
    fr.readAsText(el.files[0]);
  });

  document.addEventListener("input", function (e) {
    var el = e.target;
    if (!el) return;
    if (el.id === "acc-new-name") R.newName = el.value;
    else if (el.id === "acc-edit-name") R.editName = el.value;
  });

  function viewAccount() {
    var cur = currentProfile();
    var newAv = R.newAvatar || AVATARS[0];
    var cards = accounts.list.map(function (p) {
      var isCur = p.id === cur.id;
      var editing = R.accountEdit === p.id;
      var deleting = R.accountDel === p.id;
      var inner;
      if (editing) {
        inner = '<div class="acc-edit">' +
          '<div class="acc-avatars">' + AVATARS.map(function (a) { return '<button type="button" class="acc-av' + (a === p.avatar ? " sel" : "") + '" data-act="acc-edit-av" data-av="' + a + '" data-id="' + p.id + '">' + a + "</button>"; }).join("") + "</div>" +
          '<div class="acc-new-row"><input class="acc-input" type="text" maxlength="12" id="acc-edit-name" value="' + esc(R.editName != null ? R.editName : p.name) + '" aria-label="昵称">' +
          '<button type="button" class="btn btn-sm btn-green" data-act="acc-save" data-id="' + p.id + '">保存</button><button type="button" class="btn btn-sm" data-act="acc-cancel">取消</button></div>' +
          "</div>";
      } else {
        inner =
          '<div class="acc-main"><span class="acc-av-big">' + p.avatar + '</span><div><b class="acc-name">' + esc(p.name) + "</b>" + (isCur ? '<span class="acc-cur">当前</span>' : "") +
          '<span class="acc-done">本年级已学 ' + profileDoneCount(p.id) + " / " + KEYS.length + " 个知识点</span></div></div>" +
          '<div class="acc-ops">' +
          (isCur ? '<span class="acc-using">✓ 正在使用</span>' : '<button type="button" class="btn btn-sm btn-orange" data-act="acc-use" data-id="' + p.id + '">进入这个账号</button>') +
          '<button type="button" class="btn btn-sm btn-sky" data-act="acc-edit" data-id="' + p.id + '">编辑</button>' +
          (p.id !== "default" ? (deleting
            ? '<button type="button" class="btn btn-sm" style="background: var(--red-soft)" data-act="acc-del-yes" data-id="' + p.id + '">确认删除（不可恢复）</button><button type="button" class="btn btn-sm" data-act="acc-cancel">取消</button>'
            : '<button type="button" class="btn btn-sm" data-act="acc-del" data-id="' + p.id + '">删除</button>') : "") +
          "</div>";
      }
      return '<div class="acc-card' + (isCur ? " current" : "") + '">' + inner + "</div>";
    }).join("");

    return topBar("账号管理", "#/home") +
      '<div class="page account-page">' +
      '<section class="acc-hero"><h1 class="page-h1">账号管理</h1><p class="page-sub">一台设备可以给几个孩子分别建账号，学习进度互不影响；所有数据只保存在本机浏览器。</p></section>' +
      '<section class="acc-list">' + cards + "</section>" +
      '<section class="acc-card acc-new"><h2 class="home-h2">新建孩子账号</h2>' +
      '<div class="acc-avatars">' + AVATARS.map(function (a) { return '<button type="button" class="acc-av' + (a === newAv ? " sel" : "") + '" data-act="acc-new-av" data-av="' + a + '">' + a + "</button>"; }).join("") + "</div>" +
      '<div class="acc-new-row"><input class="acc-input" type="text" maxlength="12" id="acc-new-name" value="' + esc(R.newName != null ? R.newName : "") + '" placeholder="输入昵称，如：乐乐" aria-label="新账号昵称">' +
      '<button type="button" class="btn btn-orange" data-act="acc-create">创建并进入</button></div>' +
      '<p class="acc-tip">创建后会自动切换到新账号；想换回原来的账号，点「进入这个账号」即可。</p></section>' +
      '<section class="acc-card"><h2 class="home-h2">数据备份（本机）</h2>' +
      '<p class="acc-tip">换设备或清理浏览器前，可以先导出全部孩子的学习数据（JSON 文件），之后在新设备上导入恢复。导入会覆盖本机现有数据。</p>' +
      '<div class="acc-ops"><button type="button" class="btn btn-sm btn-sky" data-act="acc-export">导出全部数据</button>' +
      '<label class="btn btn-sm" for="acc-import-file">导入数据…</label><input id="acc-import-file" type="file" accept=".json,application/json" class="acc-file" aria-label="选择导入的数据文件"></div>' +
      "</section>" +
      "</div>";
  }

  /* ================= 数学画板实验室 ================= */
  var LAB_TOOLS = ["discs", "line", "frac", "array", "clock"];
  var LAB_COLORS = ["#FF8A3D", "#69C9FF", "#5FCF86"];
  var LAB_COLNAMES = ["橙", "蓝", "绿"];
  function newLab(tool) {
    return {
      tool: LAB_TOOLS.indexOf(tool) >= 0 ? tool : "discs",
      discs: { items: [], color: 0 },
      line: { pos: 0, hist: [] },
      frac: { sel: { 2: [], 3: [], 4: [], 6: [], 8: [] } },
      array: { rows: 3, cols: 5 },
      clock: { h: 12, m: 0 },
      tasks: {}
    };
  }
  function labDiscs(L) {
    var d = L.discs;
    var counts = [0, 0, 0];
    d.items.forEach(function (it) { counts[it.c] = (counts[it.c] || 0) + 1; });
    var items = d.items.map(function (it, i) {
      return '<button type="button" class="lab-coin" data-i="' + i + '" style="left:' + it.x + "%;top:" + it.y + "%;background:" + LAB_COLORS[it.c] + '" aria-label="圆片"></button>';
    }).join("");
    var palette = LAB_COLORS.map(function (c, i) {
      return '<button type="button" class="lab-color' + (d.color === i ? " on" : "") + '" data-act="lab-color" data-c="' + i + '" style="background:' + c + '" aria-label="' + LAB_COLNAMES[i] + '色"></button>';
    }).join("");
    return '<div class="lab-head"><h2 class="lab-h2">圆片画板</h2><p class="lab-sub">点空白处放圆片 · 拖动圆片可以移动 · 轻点圆片就能拿走。用小圆片摆一摆，加减法里的“一共、还剩、多几个”就看得见了。</p></div>' +
      '<div class="lab-toolbar"><span class="lab-res">橙 <b>' + counts[0] + "</b> · 蓝 <b>" + counts[1] + "</b> · 绿 <b>" + counts[2] + "</b> · 一共 <b>" + d.items.length + "</b> 个</span>" +
      '<span class="lab-pal">' + palette + '</span><button type="button" class="btn btn-sm" data-act="lab-clear">全部清空</button></div>' +
      '<div class="lab-canvas" id="lab-canvas" data-lab="discs">' + items + (d.items.length ? "" : '<span class="lab-empty">点一点画板，放上第一个圆片吧！</span>') + "</div>";
  }
  function labLine(L) {
    var s = L.line;
    var pct = (s.pos / 20) * 100;
    var ticks = "";
    for (var i = 0; i <= 20; i++) ticks += '<button type="button" class="nl-tick" data-act="lab-nl-go" data-v="' + i + '" style="left:' + ((i / 20) * 100) + '%"><i></i><span>' + i + "</span></button>";
    var hist = s.hist.length ? s.hist.map(function (h) { return h.from + " → " + h.to; }).join("　") : "还没有跳，按下面的按钮试试！";
    var jumps = [[1, "+1"], [3, "+3"], [5, "+5"], [10, "+10"], [-1, "−1"], [-3, "−3"], [-5, "−5"], [-10, "−10"]].map(function (j) {
      return '<button type="button" class="btn btn-sm nl-jump" data-act="lab-nl-jump" data-d="' + j[0] + '">' + j[1] + "</button>";
    }).join("");
    return '<div class="lab-head"><h2 class="lab-h2">数轴跳一跳</h2><p class="lab-sub">小兔在 0 的位置，按按钮跳一跳，看看跳到了哪里；也可以直接点线上的数字。在数轴上跳，加减法就变成“往前走、往后退”。</p></div>' +
      '<div class="nl-board"><div class="nl-track"><div class="nl-line"></div>' + ticks +
      '<div class="nl-bunny" style="left:' + pct + '%">🐰</div></div></div>' +
      '<div class="nl-now">小兔现在在 <b>' + s.pos + "</b></div>" +
      '<div class="nl-history">' + hist + "</div>" +
      '<div class="lab-toolbar nl-jumps">' + jumps + '<button type="button" class="btn btn-sm" data-act="lab-nl-reset">回 0 重新开始</button></div>';
  }
  function labFrac(L) {
    var ds = [2, 3, 4, 6, 8];
    var rows = ds.map(function (d) {
      var sel = L.frac.sel[d];
      if (!sel || sel.length !== d) {
        sel = [];
        for (var k = 0; k < d; k++) sel.push(false);
        L.frac.sel[d] = sel;
      }
      var cells = sel.map(function (v, i) {
        return '<button type="button" class="fc-cell' + (v ? " on" : "") + '" data-act="lab-fc" data-d="' + d + '" data-i="' + i + '" aria-label="第 ' + (i + 1) + ' 份"></button>';
      }).join("");
      var cnt = sel.filter(function (x) { return x; }).length;
      return '<div class="fc-row"><span class="fc-label">整体 “1”</span><div class="fc-bar" style="grid-template-columns: repeat(' + d + ', 1fr)">' + cells + '</div><span class="fc-num">涂了 <b>' + cnt + "/" + d + "</b></span></div>";
    }).join("");
    return '<div class="lab-head"><h2 class="lab-h2">分数条</h2><p class="lab-sub">点每一份，看看涂了几份；比一比 2/4 和 1/2 是不是一样长？涂一涂就明白：分数就是“把 1 个整体平均分成几份、取几份”。</p></div>' + rows +
      '<div class="lab-toolbar"><button type="button" class="btn btn-sm" data-act="lab-fc-clear">全部清空</button></div>';
  }
  function labArray(L) {
    var a = L.array;
    var dots = "";
    for (var r = 0; r < a.rows; r++) for (var c = 0; c < a.cols; c++) dots += "<i></i>";
    return '<div class="lab-head"><h2 class="lab-h2">乘法阵列</h2><p class="lab-sub">用行和列摆出点子图：3 行 4 列，一共多少个？摆一摆，乘法就是“几个几”。</p></div>' +
      '<div class="lab-toolbar"><span class="lab-res">行 <button type="button" class="ab-btn" data-act="lab-ar" data-d="r" data-v="-1">−</button><b>' + a.rows + '</b><button type="button" class="ab-btn" data-act="lab-ar" data-d="r" data-v="1">＋</button></span>' +
      '<span class="lab-res">列 <button type="button" class="ab-btn" data-act="lab-ar" data-d="c" data-v="-1">−</button><b>' + a.cols + '</b><button type="button" class="ab-btn" data-act="lab-ar" data-d="c" data-v="1">＋</button></span>' +
      '<span class="ab-eq">' + a.rows + " × " + a.cols + " = <b>" + (a.rows * a.cols) + "</b></span></div>" +
      '<div class="ab-grid" style="grid-template-columns: repeat(' + a.cols + ', 28px)">' + dots + "</div>";
  }
  function labClock(L) {
    var c = L.clock;
    var hh = c.h % 12;
    var mAngle = c.m * 6;
    var hAngle = hh * 30 + c.m * 0.5;
    var digits = c.h + ":" + (c.m < 10 ? "0" : "") + c.m;
    var nums = "", ticks = "";
    for (var t = 0; t < 60; t++) {
      var a2 = t * 6 * Math.PI / 180;
      var r1 = t % 5 === 0 ? 82 : 89, r2 = 95;
      ticks += '<line x1="' + (100 + r1 * Math.sin(a2)).toFixed(1) + '" y1="' + (100 - r1 * Math.cos(a2)).toFixed(1) + '" x2="' + (100 + r2 * Math.sin(a2)).toFixed(1) + '" y2="' + (100 - r2 * Math.cos(a2)).toFixed(1) + '" stroke="#3B3345" stroke-width="' + (t % 5 === 0 ? 3 : 1.5) + '"/>';
    }
    for (var i = 1; i <= 12; i++) {
      var ang = (i * 30 - 90) * Math.PI / 180;
      nums += '<text x="' + (100 + 70 * Math.cos(ang)).toFixed(1) + '" y="' + (100 + 70 * Math.sin(ang) + 6).toFixed(1) + '" text-anchor="middle" font-size="17" font-weight="900" fill="#3B3345">' + i + "</text>";
    }
    var hands = '<line x1="100" y1="100" x2="100" y2="54" stroke="#3B3345" stroke-width="8" stroke-linecap="round" transform="rotate(' + hAngle + ' 100 100)"/>' +
      '<line x1="100" y1="100" x2="100" y2="26" stroke="#EE6F1F" stroke-width="5" stroke-linecap="round" transform="rotate(' + mAngle + ' 100 100)"/>' +
      '<circle cx="100" cy="100" r="8" fill="#3B3345"/>';
    return '<div class="lab-head"><h2 class="lab-h2">钟面</h2><p class="lab-sub">按按钮拨动时针和分针，看看几点几分；分针走过 12 时，时针也会往前走哦。自己拨一拨，认时间不用死记。</p></div>' +
      '<div class="clock-wrap"><svg class="clock-svg" viewBox="0 0 200 200" aria-label="钟面">' +
      '<circle cx="100" cy="100" r="94" fill="#fff" stroke="#3B3345" stroke-width="6"/>' + ticks + nums + hands + "</svg>" +
      '<div class="clock-side"><div class="clock-digi">' + digits + '</div>' +
      '<div class="clock-btns"><button type="button" class="btn btn-sm" data-act="lab-ck" data-d="h" data-v="1">时针 +1 时</button><button type="button" class="btn btn-sm" data-act="lab-ck" data-d="h" data-v="-1">时针 −1 时</button>' +
      '<button type="button" class="btn btn-sm" data-act="lab-ck" data-d="m" data-v="5">分针 +5 分</button><button type="button" class="btn btn-sm" data-act="lab-ck" data-d="m" data-v="-5">分针 −5 分</button>' +
      '<button type="button" class="btn btn-sm" data-act="lab-ck" data-d="m" data-v="1">分针 +1 分</button></div>' +
      '<p class="lab-sub">先看时针指在哪，再看分针从 12 走了多少小格。</p></div></div>';
  }
  /* ---- 画板小任务（动手做数学） ---- */
  function labNewTask(tool) {
    if (tool === "discs") {
      var kind = ri(0, 2);
      if (kind === 0) { var a = ri(2, 5), b = ri(2, 5); return { type: "add", a: a, b: b, text: "放 " + a + " 个橙色圆片，再放 " + b + " 个蓝色圆片，数一数一共几个？" }; }
      if (kind === 1) { var a2 = ri(3, 6), b2 = ri(1, a2 - 1); return { type: "sub", a: a2, b: b2, text: "先放 " + a2 + " 个橙色圆片，再点掉 " + b2 + " 个（拿走），还剩几个？" }; }
      var c = ri(2, 4), d = ri(1, 3);
      return { type: "more", c: c, d: c + d, text: "摆一摆：让蓝色圆片比橙色圆片多 " + d + " 个。" };
    }
    if (tool === "line") {
      if (ri(0, 1) === 0) { var t = ri(3, 18); return { type: "to", target: t, text: "让小兔从 0 跳到 " + t + "（可以用 +10、+5 这些按钮）。" }; }
      var la = ri(2, 9), lb = ri(2, 20 - la);
      return { type: "to", target: la + lb, text: "先跳 " + la + "，再跳 " + lb + "，小兔最后一共跳到几？" };
    }
    if (tool === "frac") {
      var fd = [2, 3, 4, 6, 8][ri(0, 4)], fn = ri(1, fd - 1);
      return { type: "frac", d: fd, n: fn, text: "在 " + fd + " 等分的分数条上涂 " + fn + " 份，看看它是几分之几？" };
    }
    if (tool === "array") {
      var ar = ri(2, 6), ac = ri(2, 6);
      return { type: "array", a: ar, b: ac, text: "把行和列调成 " + ar + " 行 " + ac + " 列（或 " + ac + " 行 " + ar + " 列），一共多少个点子？" };
    }
    var times = [[3, 0], [6, 30], [7, 15], [9, 45], [10, 5], [12, 30], [4, 40]];
    var tt = times[ri(0, times.length - 1)];
    return { type: "clock", h: tt[0], m: tt[1], text: "把钟面拨到 " + tt[0] + ":" + (tt[1] < 10 ? "0" : "") + tt[1] + "。" };
  }
  function labTaskOk(tool) {
    var L = R.lab, tk = L && L.tasks && L.tasks[tool];
    if (!tk) return false;
    if (tool === "discs") {
      var c0 = 0, c1 = 0;
      L.discs.items.forEach(function (it) { if (it.c === 0) c0++; else if (it.c === 1) c1++; });
      if (tk.type === "add") return c0 === tk.a && c1 === tk.b;
      if (tk.type === "sub") return c0 === tk.a - tk.b;
      if (tk.type === "more") return c0 > 0 && c1 - c0 === tk.d - tk.c;
    }
    if (tool === "line") return L.line.pos === tk.target;
    if (tool === "frac") { var sel = L.frac.sel[tk.d] || []; return sel.filter(function (x) { return x; }).length === tk.n; }
    if (tool === "array") return (L.array.rows === tk.a && L.array.cols === tk.b) || (L.array.rows === tk.b && L.array.cols === tk.a);
    if (tool === "clock") return L.clock.h === tk.h && L.clock.m === tk.m;
    return false;
  }
  function labAfterChange() {
    var L = R.lab;
    if (!L || !L.tasks) return;
    var tk = L.tasks[L.tool];
    if (!tk || tk.done) return;
    if (labTaskOk(L.tool)) {
      tk.done = true;
      if (window.G1FX) { window.G1FX.win(); window.G1FX.confetti(36); window.G1FX.toast("小任务完成啦！点「下一题」继续"); }
    }
  }
  function labResetTool(tool) {
    var L = R.lab;
    if (tool === "discs") L.discs = { items: [], color: 0 };
    else if (tool === "line") L.line = { pos: 0, hist: [] };
    else if (tool === "frac") L.frac = { sel: { 2: [], 3: [], 4: [], 6: [], 8: [] } };
    else if (tool === "array") L.array = { rows: 1, cols: 1 };
    else if (tool === "clock") L.clock = { h: 12, m: 0 };
  }
  function labNextTask() {
    var L = R.lab;
    if (!L) return;
    if (!L.tasks) L.tasks = {};
    labResetTool(L.tool);
    L.tasks[L.tool] = labNewTask(L.tool);
    render();
  }
  function labTaskBarHTML() {
    var L = R.lab;
    var tk = L && L.tasks && L.tasks[L.tool];
    if (!tk) return "";
    var ok = !!tk.done;
    return '<div class="lab-task' + (ok ? " ok" : "") + '"><span class="lt-tag">小任务</span><span class="lt-text">' + esc(tk.text) + (ok ? '　<span class="lt-done">✓ 完成啦！</span>' : "") + '</span><button type="button" class="btn btn-sm' + (ok ? " btn-green" : "") + '" data-act="lab-next-task">' + (ok ? "下一题 →" : "换一题") + "</button></div>";
  }

  function viewLab() {
    var L = R.lab || (R.lab = newLab());
    if (!L.tasks) L.tasks = {};
    if (!L.tasks[L.tool]) { labResetTool(L.tool); L.tasks[L.tool] = labNewTask(L.tool); }
    var tabs = [
      { id: "discs", name: "圆片画板", em: "●" },
      { id: "line", name: "数轴跳一跳", em: "↔" },
      { id: "frac", name: "分数条", em: "▤" },
      { id: "array", name: "乘法阵列", em: "▦" },
      { id: "clock", name: "钟面", em: "◔" }
    ].map(function (t) {
      return '<a class="lab-tab' + (L.tool === t.id ? " on" : "") + '" href="#/lab/' + t.id + '"><i>' + t.em + "</i>" + t.name + "</a>";
    }).join("");
    var body = L.tool === "line" ? labLine(L) : (L.tool === "frac" ? labFrac(L) : (L.tool === "array" ? labArray(L) : (L.tool === "clock" ? labClock(L) : labDiscs(L))));
    return topBar("数学画板实验室", "#/home") +
      '<div class="page lab-page">' +
      '<div class="lab-tabs">' + tabs + "</div>" +
      labTaskBarHTML() +
      '<div class="lab-body">' + body + "</div>" +
      "</div>";
  }
  function labAct(act, el) {
    var L = R.lab;
    if (!L) return;
    if (act === "lab-next-task") { labNextTask(); return; }
    if (act === "lab-color") { L.discs.color = parseInt(el.getAttribute("data-c"), 10) || 0; render(); return; }
    if (act === "lab-clear") { L.discs.items = []; render(); return; }
    if (act === "lab-nl-go") {
      var v = parseInt(el.getAttribute("data-v"), 10);
      if (v !== L.line.pos) { L.line.hist.push({ from: L.line.pos, to: v }); L.line.pos = v; if (window.G1FX) window.G1FX.pop(); render(); }
      return;
    }
    if (act === "lab-nl-jump") {
      var d = parseInt(el.getAttribute("data-d"), 10) || 0;
      var to = Math.max(0, Math.min(20, L.line.pos + d));
      if (to !== L.line.pos) { L.line.hist.push({ from: L.line.pos, to: to }); L.line.pos = to; if (window.G1FX) window.G1FX.pop(); render(); }
      return;
    }
    if (act === "lab-nl-reset") { L.line.pos = 0; L.line.hist = []; render(); return; }
    if (act === "lab-fc") {
      var dn = parseInt(el.getAttribute("data-d"), 10), ci = parseInt(el.getAttribute("data-i"), 10);
      var sel = L.frac.sel[dn];
      if (sel && ci >= 0 && ci < sel.length) { sel[ci] = !sel[ci]; render(); }
      return;
    }
    if (act === "lab-fc-clear") { L.frac.sel = { 2: [], 3: [], 4: [], 6: [], 8: [] }; render(); return; }
    if (act === "lab-ar") {
      var dd = el.getAttribute("data-d"), vv = parseInt(el.getAttribute("data-v"), 10);
      if (dd === "r") L.array.rows = Math.max(1, Math.min(10, L.array.rows + vv));
      else L.array.cols = Math.max(1, Math.min(10, L.array.cols + vv));
      render(); return;
    }
    if (act === "lab-ck") {
      var kd = el.getAttribute("data-d"), kv = parseInt(el.getAttribute("data-v"), 10) || 0;
      var c = L.clock;
      var total = ((c.h % 12) * 60 + c.m + (kd === "h" ? kv * 60 : kv)) % 720;
      if (total < 0) total += 720;
      var hh = Math.floor(total / 60) % 12;
      c.h = hh === 0 ? 12 : hh;
      c.m = total % 60;
      render(); return;
    }
  }
  var labDrag = null;
  function labCanvasPos(e) {
    var c = document.getElementById("lab-canvas");
    if (!c) return null;
    var r = c.getBoundingClientRect();
    return { x: Math.max(4, Math.round(((e.clientX - r.left) / r.width) * 100)), y: Math.max(6, Math.round(((e.clientY - r.top) / r.height) * 100)) };
  }
  document.addEventListener("pointerdown", function (e) {
    if (!(R.lab && R.lab.tool === "discs")) return;
    var c = document.getElementById("lab-canvas");
    if (!c) return;
    var coin = e.target.closest && e.target.closest(".lab-coin");
    var p = labCanvasPos(e);
    if (!p) return;
    if (coin) {
      var i = parseInt(coin.getAttribute("data-i"), 10);
      labDrag = { i: i, el: coin, x0: e.clientX, y0: e.clientY, moved: false, px: p.x, py: p.y };
    } else if (e.target === c || (e.target.closest && e.target.closest(".lab-empty"))) {
      R.lab.discs.items.push({ x: p.x, y: p.y, c: R.lab.discs.color });
      if (window.G1FX) window.G1FX.pop();
      render();
    }
  });
  document.addEventListener("pointermove", function (e) {
    if (!labDrag) return;
    if (!labDrag.moved) {
      if (Math.abs(e.clientX - labDrag.x0) < 6 && Math.abs(e.clientY - labDrag.y0) < 6) return;
      labDrag.moved = true;
    }
    e.preventDefault();
    var p = labCanvasPos(e);
    if (!p) return;
    labDrag.px = p.x; labDrag.py = p.y;
    labDrag.el.style.left = p.x + "%";
    labDrag.el.style.top = p.y + "%";
  });
  document.addEventListener("pointerup", function () {
    if (!labDrag) return;
    var d = labDrag;
    labDrag = null;
    if (!(R.lab && R.lab.tool === "discs" && R.lab.discs.items[d.i])) return;
    if (!d.moved) {
      R.lab.discs.items.splice(d.i, 1);
      if (window.G1FX) window.G1FX.pop();
      render();
    } else {
      R.lab.discs.items[d.i].x = Math.max(4, Math.min(96, d.px));
      R.lab.discs.items[d.i].y = Math.max(6, Math.min(94, d.py));
      render();
    }
  });

  /* ================= 视频讲解（外部链接：B 站 / 网易公开课） ================= */
  function biliSearchUrl(kw) { return "https://search.bilibili.com/all?keyword=" + encodeURIComponent(kw); }
  function gradeVideoData() {
    return (window.G1VIDEO && window.G1VIDEO.grades && window.G1VIDEO.grades[STORE]) || null;
  }
  function videoClip(s, n) {
    s = String(s || "");
    return s.length > n ? s.slice(0, n) + "…" : s;
  }
  function videoBookInfo(semId) {
    var gd = gradeVideoData();
    return gd && gd.books ? (gd.books[semId] || null) : null;
  }
  function gradeShortName() {
    return String(DATA.meta.title || "").replace(/数学$/, "") || "小学";
  }
  function unitVideoSearch(u, sem) {
    var book = sem.id === "s1" ? "上册" : "下册";
    return biliSearchUrl("人教版 " + gradeShortName() + book + " 数学 " + u.name + " 视频");
  }
  function bookVideoChip(semId) {
    var b = videoBookInfo(semId);
    if (!b) return "";
    return '<a class="chip-link" target="_blank" rel="noopener" href="' + esc(b.url) + '">▶ 本册视频课</a>';
  }
  function videoCardHTML(s) {
    var gd = gradeVideoData();
    if (!gd) return "";
    var key = s.key;
    var semId = key.slice(0, 2);
    var book = videoBookInfo(semId);
    var nb = (gd.nodes && gd.nodes[key]) || null;
    var ne = (gd.ne && gd.ne[key]) || null;
    var link = "";
    if (nb) {
      link = '<a class="vlink vlink-main" target="_blank" rel="noopener" href="' + esc(nb.url) + '">' +
        '<span class="vl-tag">B站</span><span class="vl-body"><b>' + esc(nb.title) + '</b>' +
        '<em>▶ ' + esc(nb.playF || "") + '次播放 · ' + esc(nb.dur || "") + ' · 点击在新页面播放</em></span><span class="vl-go">去看 →</span></a>';
    } else if (ne) {
      link = '<a class="vlink vlink-main" target="_blank" rel="noopener" href="' + esc(ne.url) + '">' +
        '<span class="vl-tag vl-tag-ne">网易</span><span class="vl-body"><b>' + esc(ne.t) + '</b>' +
        '<em>网易公开课 · 人教版 1–6 年级全套课程 · 新页面播放</em></span><span class="vl-go">去看 →</span></a>';
    } else if (book) {
      link = '<a class="vlink vlink-main" target="_blank" rel="noopener" href="' + esc(book.url) + '">' +
        '<span class="vl-tag vl-tag-b">全册</span><span class="vl-body"><b>' + esc(videoClip(book.title, 40)) + '</b>' +
        '<em>本册整套同步课 · ' + esc(book.dur || "") + ' · 新页面播放</em></span><span class="vl-go">去看 →</span></a>';
    }
    if (!link) return "";
    return '<section class="vcard">' +
      '<div class="vcard-head"><span class="vcard-ic">▶</span><div><b>视频讲解</b><span>为这一节精选了一个高播放、时长较短的视频（新页面播放，需要联网）</span></div></div>' +
      '<div class="vlist">' + link + "</div>" +
      "</section>";
  }

  /* ================= 学习进度 ================= */
  function viewProgress() {
    var total = KEYS.length, done = doneCount();
    var pct = pctText(done, total);
    var lv = foxLevel(), nx = foxNext();

    var semBlocks = DATA.semesters.map(function (sem) {
      var st = semStats(sem);
      var units = sem.units.map(function (u) {
        var us = unitStats(u);
        return (
          '<div class="ubar"><span class="ubar-name">' + esc(u.name) + '</span>' +
          '<span class="pbar pbar-sm"><i style="width:' + pctText(us.d, us.t) + '%"></i></span>' +
          '<span class="ubar-n">' + us.d + "/" + us.t + " ★" + us.st + "</span></div>"
        );
      }).join("");
      return (
        '<section class="prog-sem ' + (sem.id === "s1" ? "sem1" : "sem2") + '">' +
        '<div class="prog-sem-head"><h3>' + esc(sem.name) + '</h3><span>' + st.d + " / " + st.t + " · ★ " + st.st + "</span></div>" +
        units + "</section>"
      );
    }).join("");

    var testRows = ["s1mid", "s1final", "s2mid", "s2final"].map(function (id) {
      var t = CONT.tests[id], rec = state.tests[id];
      return (
        '<div class="ptest"><span>' + esc(t.name) + '</span><b>' +
        (rec && typeof rec.best === "number" ? rec.best + "/" + (rec.total || "?") + " · " + rec.bestPct + "%" : "还没做过") +
        "</b></div>"
      );
    }).join("");

    return topBar("学习进度", "#/home") +
      '<div class="page progress-page">' +
      '<section class="prog-hero">' +
      '<div class="prog-num"><b>' + done + "</b><span>/ " + total + " 个知识点</span></div>" +
      '<div class="prog-hero-mid"><div class="pbar"><i style="width:' + pct + '%"></i></div>' +
      '<p>已完成 ' + pct + '%　·　收集星星 ★ ' + starTotal() + ' 颗　·　错题本 ' + state.wrongs.length + " 道</p></div>" +
      "</section>" +
      '<section class="fox-card">' + mascotLv("md", lv) + '<div class="fox-card-mid"><b>小狐成长 · Lv.' + lv + " " + FOX_NAMES[lv - 1] + "</b>" +
      '<div class="pbar" style="margin-top:6px"><i style="width:' + foxPct(lv) + '%"></i></div>' +
      "<p>" + (nx ? "再完成 " + nx.more + " 个知识点，小狐就升到 Lv." + nx.lv + "「" + FOX_NAMES[nx.lv - 1] + "」啦！" : "小狐已经长成最厉害的狐博士啦，太棒了！") + "</p></div></section>" +
      viewReportCard() +
      semBlocks +
      '<section class="prog-badges"><h2 class="home-h2">徽章墙 · 已获得 ' + badgeCount() + " / " + BADGES.length + ' 枚</h2><div class="badge-grid">' + BADGES.map(function (b) {
        var got = state.badges && state.badges[b.id];
        return '<div class="badge-item' + (got ? " got" : "") + '"><span class="bi-star">★</span><b>' + b.name + "</b><em>" + b.desc + "</em></div>";
      }).join("") + "</div></section>" +
      '<section class="prog-tests"><h2 class="home-h2">期中 · 期末成绩</h2>' + testRows + "</section>" +
      "</div>";
  }

  /* ================= 小游戏 ================= */
  function viewGames() {
    return topBar("小游戏", "#/home") +
      '<div class="page games-page"><h1 class="page-h1">小游戏</h1><p class="page-sub">学累了？来玩一玩，越玩越熟练！</p>' +
      '<div class="game-cards">' +
      '<a class="game-card gc-orange" href="#/game/compute"><h2>口算小火箭</h2><p>30 秒内答对越多越好，答对得 1 分！</p><div class="game-best">最高分 ' + state.gcBest + '</div><span class="go">开始挑战 →</span></a>' +
      '<a class="game-card gc-sky" href="#/game/pair"><h2>凑十对对碰</h2><p>点两张卡片，加起来的和是 10 就消掉它！</p><div class="game-best">已玩 ' + state.gpBest + ' 局</div><span class="go">开始配一配 →</span></a>' +
      "</div></div>";
  }

  /* --- 口算小火箭 --- */
  function newGC() {
    return { phase: "idle", score: 0, time: 30, best: state.gcBest || 0, qStr: "", opts: [], ans: 0, flash: null, locked: false };
  }
  function gcQuestion() {
    var g = R.gc;
    var kind = Math.floor(Math.random() * 4);
    var a, b, ans, qStr;
    if (kind === 0) { a = ri(1, 8); b = ri(1, 10 - a); ans = a + b; qStr = a + " + " + b + " = ?"; }
    else if (kind === 1) { a = ri(3, 10); b = ri(1, a - 1); ans = a - b; qStr = a + " − " + b + " = ?"; }
    else if (kind === 2) { a = 9; b = ri(2, 9); ans = a + b; qStr = a + " + " + b + " = ?"; }
    else { b = 9; a = ri(11, 18); ans = a - b; qStr = a + " − " + b + " = ?"; }
    var set = [ans];
    while (set.length < 4) {
      var d = ans + ri(-3, 3);
      if (d >= 0 && d <= 20 && set.indexOf(d) < 0) set.push(d);
    }
    shuffle(set);
    g.qStr = qStr; g.opts = set; g.ans = ans; g.flash = null;
  }
  function gcStart() {
    var g = R.gc;
    g.phase = "play"; g.score = 0; g.time = 30; g.flash = null; g.locked = false;
    gcQuestion();
    if (R.gcTimer) clearInterval(R.gcTimer);
    R.gcTimer = setInterval(function () {
      var gg = R.gc;
      if (!gg || gg.phase !== "play") { clearInterval(R.gcTimer); R.gcTimer = null; return; }
      gg.time--;
      var t = document.getElementById("gc-time");
      if (t) t.textContent = Math.max(0, gg.time);
      var bar = document.getElementById("gc-bar");
      if (bar) bar.style.width = Math.max(0, (gg.time / 30) * 100) + "%";
      if (gg.time <= 0) {
        clearInterval(R.gcTimer); R.gcTimer = null;
        gg.phase = "over";
        if (gg.score > state.gcBest) state.gcBest = gg.score;
        save();
        gg.best = state.gcBest;
        checkBadges();
        render();
        if (window.G1FX) {
          if (gg.score >= 10) { window.G1FX.win(); window.G1FX.confetti(60); }
          else if (gg.score > 0) window.G1FX.star();
        }
        window.scrollTo(0, 0);
      }
    }, 1000);
    render();
    window.scrollTo(0, 0);
  }
  function viewGC() {
    var g = R.gc || newGC();
    var head = topBar("口算小火箭", "#/game");
    if (g.phase === "idle") {
      return head + '<div class="page game-page"><div class="game-intro">' +
        '<div class="gi-badge">30 秒挑战</div>' +
        "<h1>口算小火箭</h1>" +
        "<p>火箭要起飞啦！30 秒内，看到算式就点出正确答案。<br>答对得 1 分，答错不扣分，越快越好！</p>" +
        '<p class="game-best-big">你的最高分：<b>' + (state.gcBest || 0) + "</b></p>" +
        '<button class="btn btn-orange btn-big" data-act="gc-start">发射 →</button>' +
        "</div></div>";
    }
    if (g.phase === "over") {
      var rank = g.score >= 15 ? "超级神算手！" : (g.score >= 10 ? "口算小火箭！" : (g.score >= 6 ? "口算小能手！" : "继续加油！"));
      return head + '<div class="page game-page"><div class="result">' +
        '<div class="result-fox">' + mascotCheer("md") + '</div>' +
        '<div class="result-stars"><span class="star on pop">★</span></div>' +
        "<h1>" + rank + "</h1>" +
        '<p class="res-score">你答对了 <b>' + g.score + "</b> 题</p>" +
        '<p>最高分：' + (state.gcBest || 0) + "</p>" +
        '<div class="btns"><button class="btn btn-orange" data-act="gc-start">再来一次</button><a class="btn" href="#/game">返回游戏</a></div>' +
        "</div></div>";
    }
    var optHTML = g.opts.map(function (o, i) {
      var c = "gc-opt";
      if (g.flash === "ok" && o === g.ans) c += " correct";
      if (g.flash === i) c += " wrong";
      return '<button class="' + c + '" data-act="gc-opt" data-i="' + i + '">' + o + "</button>";
    }).join("");
    return head + '<div class="page game-page"><div class="game-wrap">' +
      '<div class="gc-top"><div class="gc-stat">得分 <b id="gc-score">' + g.score + '</b></div>' +
      '<div class="gc-stat">剩余 <b id="gc-time">' + Math.max(0, g.time) + '</b> 秒</div>' +
      '<div class="gc-stat">最高 <b>' + (state.gcBest || 0) + "</b></div></div>" +
      '<div class="pbar"><i id="gc-bar" style="width:' + Math.max(0, (g.time / 30) * 100) + '%"></i></div>' +
      '<div class="gc-q">' + esc(g.qStr) + "</div>" +
      '<div class="gc-opts">' + optHTML + "</div>" +
      "</div></div>";
  }
  function gcAnswer(i) {
    var g = R.gc;
    if (!g || g.phase !== "play" || g.locked) return;
    if (g.opts[i] === g.ans) {
      g.score++;
      if (window.G1FX) window.G1FX.correct();
      gcQuestion();
      render();
    } else {
      g.flash = i; g.locked = true;
      if (window.G1FX) window.G1FX.wrong();
      render();
      if (R.gpTimer) clearTimeout(R.gpTimer);
      R.gpTimer = setTimeout(function () {
        var gg = R.gc;
        if (gg && gg.phase === "play" && gg.locked) { gg.flash = null; gg.locked = false; gcQuestion(); render(); }
      }, 600);
    }
  }

  /* --- 凑十对对碰 --- */
  function newGP() {
    var base = shuffle([[1, 9], [2, 8], [3, 7], [4, 6], [5, 5]]).slice(0, 4);
    var tiles = [];
    base.forEach(function (p, i) { tiles.push({ n: p[0], done: false }); tiles.push({ n: p[1], done: false }); });
    shuffle(tiles);
    return { tiles: tiles, sel: null, wrongs: [], phase: "play", doneCount: 0 };
  }
  function viewGP() {
    var g = R.gp || newGP();
    var head = topBar("凑十对对碰", "#/game");
    if (g.phase === "won") {
      return head + '<div class="page game-page"><div class="result">' +
        '<div class="result-stars"><span class="star on pop">★</span><span class="star on pop" style="animation-delay:.14s">★</span></div>' +
        "<h1>全部配对成功！</h1><p>两个数合起来是 10，它们就是好朋友。</p>" +
        '<div class="btns"><button class="btn btn-orange" data-act="gp-new">再来一局</button><a class="btn" href="#/game">返回游戏</a></div>' +
        "</div></div>";
    }
    var tiles = g.tiles.map(function (t, i) {
      var c = "tile";
      if (t.done) c += " matched";
      if (g.sel === i) c += " sel";
      if (g.wrongs.indexOf(i) >= 0) c += " wrong";
      return '<button class="' + c + '" data-act="gp-tile" data-i="' + i + '">' + t.n + "</button>";
    }).join("");
    return head + '<div class="page game-page"><div class="game-wrap">' +
      '<p class="gp-tip">点两张卡片：它们的和是 <b>10</b>，就一起消失！</p>' +
      '<div class="pair-grid">' + tiles + "</div>" +
      '<p class="gp-count">已配对 ' + g.doneCount + " / " + (g.tiles.length / 2) + " 组</p>" +
      "</div></div>";
  }
  function gpClick(i) {
    var g = R.gp;
    if (!g || g.phase !== "play") return;
    var t = g.tiles[i];
    if (!t || t.done) return;
    if (g.sel === i) { g.sel = null; render(); return; }
    if (g.sel === null) { g.sel = i; render(); return; }
    var s = g.sel;
    if (g.tiles[s].n + t.n === 10) {
      g.tiles[s].done = true; g.tiles[i].done = true; g.sel = null; g.wrongs = []; g.doneCount++;
      if (g.doneCount === g.tiles.length / 2) {
        g.phase = "won"; state.gpBest++; save();
        if (window.G1FX) { window.G1FX.win(); window.G1FX.confetti(50); }
      } else if (window.G1FX) window.G1FX.correct();
      render();
    } else {
      g.wrongs = [s, i]; g.sel = null;
      if (window.G1FX) window.G1FX.wrong();
      render();
      if (R.gpTimer) clearTimeout(R.gpTimer);
      R.gpTimer = setTimeout(function () {
        var gg = R.gp;
        if (gg) { gg.wrongs = []; render(); }
      }, 600);
    }
  }

  /* ================= 事件 ================= */
  function appendDigit(d) {
    var mode = currentMode();
    var s = mode === "boss" ? R.boss : (mode === "lesson" ? R.lesson : (mode === "test" ? R.test : R.redo));
    if (!s || (s.answered)) return;
    var q = (mode === "lesson" || mode === "test" || mode === "boss") ? s.qs[s.i] : s.items[s.i];
    if (!q || q.type !== "num") return;
    if (s.input.length >= 5) return;
    if (s.input === "0") s.input = "";
    s.input += String(d);
    render();
  }
  function delDigit() {
    var mode = currentMode();
    var s = mode === "boss" ? R.boss : (mode === "lesson" ? R.lesson : (mode === "test" ? R.test : R.redo));
    if (!s || s.answered) return;
    s.input = s.input.slice(0, -1);
    render();
  }
  function submitCurrent(val) {
    var mode = currentMode();
    if (mode === "lesson") lessonSubmit(val);
    else if (mode === "test") testSubmit(val);
    else if (mode === "boss") bossSubmit(val);
    else if (mode === "redo") redoSubmit(val);
  }

  /* ================= 拖拽：把卡片拖到筐 / 空格 ================= */
  var suppressClick = false, dragState = null;
  function playActFeedback(cfg, st, act, data) {
    var wasDone = window.G1PLAY.done(cfg, st);
    window.G1PLAY.act(cfg, st, act, data);
    var nowDone = window.G1PLAY.done(cfg, st);
    if (!wasDone && nowDone && window.G1FX) { window.G1FX.win(); window.G1FX.confetti(36); }
  }
  document.addEventListener("pointerdown", function (e) {
    if (!R.lesson || R.lesson.phase !== "play" || !R.lesson.play) return;
    var cfg = R.lesson.play.cfg;
    if (cfg.eng !== "sortBins" && cfg.eng !== "eqBuilder") return;
    var t = e.target.closest && e.target.closest(cfg.eng === "sortBins" ? ".pl-sort-item" : ".pl-eq-token");
    if (!t) return;
    dragState = { el: t, x: e.clientX, y: e.clientY, ghost: null, moved: false, hot: null };
  });
  document.addEventListener("pointermove", function (e) {
    var d = dragState;
    if (!d) return;
    if (!d.moved) {
      if (Math.abs(e.clientX - d.x) < 8 && Math.abs(e.clientY - d.y) < 8) return;
      d.moved = true;
      var r = d.el.getBoundingClientRect();
      var g = d.el.cloneNode(true);
      g.className = d.el.className + " pl-drag-ghost";
      g.style.width = r.width + "px"; g.style.height = r.height + "px";
      g.removeAttribute("data-act");
      document.body.appendChild(g);
      d.ghost = g;
      d.el.classList.add("pl-dragging");
      dragState = d;
    }
    e.preventDefault();
    d.ghost.style.left = e.clientX + "px";
    d.ghost.style.top = e.clientY + "px";
    var over = document.elementFromPoint(e.clientX, e.clientY);
    var eng = R.lesson.play.cfg.eng;
    var hot = over && over.closest && over.closest(eng === "sortBins" ? ".pl-bin" : ".pl-eq-slots");
    if (d.hot && d.hot !== hot) d.hot.classList.remove("pl-drop-hot");
    if (hot) hot.classList.add("pl-drop-hot");
    d.hot = hot;
  });
  document.addEventListener("pointerup", function (e) {
    var d = dragState;
    if (!d) return;
    dragState = null;
    if (!d.moved) return;
    suppressClick = true;
    setTimeout(function () { suppressClick = false; }, 80);
    if (d.ghost && d.ghost.parentNode) d.ghost.parentNode.removeChild(d.ghost);
    d.el.classList.remove("pl-dragging");
    if (d.hot) d.hot.classList.remove("pl-drop-hot");
    var rl = R.lesson;
    if (!rl || !rl.play) return;
    var cfg = rl.play.cfg, st = rl.play.st;
    var over = document.elementFromPoint(e.clientX, e.clientY);
    if (cfg.eng === "sortBins") {
      var bin = over && over.closest && over.closest(".pl-bin");
      if (bin) {
        playActFeedback(cfg, st, "pl-sort-item", { id: d.el.getAttribute("data-id") });
        playActFeedback(cfg, st, "pl-bin", { id: bin.getAttribute("data-id") });
      }
    } else if (cfg.eng === "eqBuilder") {
      var slots = over && over.closest && over.closest(".pl-eq-slots");
      if (slots) playActFeedback(cfg, st, "pl-eqtok", { v: d.el.getAttribute("data-v") });
    }
    render();
  });
  document.addEventListener("pointercancel", function () {
    var d = dragState;
    dragState = null;
    if (!d) return;
    if (d.ghost && d.ghost.parentNode) d.ghost.parentNode.removeChild(d.ghost);
    if (d.hot) d.hot.classList.remove("pl-drop-hot");
    if (d.moved) render();
  });

  document.addEventListener("click", function (e) {
    if (suppressClick) { suppressClick = false; return; }
    var el = e.target.closest("[data-act]");
    if (!el) return;
    var act = el.getAttribute("data-act");
    var mode = currentMode();
    var s = mode === "boss" ? R.boss : (mode === "lesson" ? R.lesson : (mode === "test" ? R.test : R.redo));

    if (act === "toggle-sound") {
      state.soundOn = state.soundOn === false;
      save();
      if (window.G1FX) window.G1FX.setOn(state.soundOn);
      render();
      return;
    }
    if (act === "speak") {
      if (window.G1FX) window.G1FX.speak(el.getAttribute("data-text") || "");
      return;
    }
    if (window.G1FX) window.G1FX.click();

    if (act.indexOf("pl-") === 0) {
      if (R.lesson && R.lesson.play && R.lesson.play.cfg) {
        var pcfg = R.lesson.play.cfg, pst = R.lesson.play.st;
        var wasDone = window.G1PLAY.done(pcfg, pst);
        window.G1PLAY.act(pcfg, pst, act, el.dataset);
        var nowDone = window.G1PLAY.done(pcfg, pst);
        if (!wasDone && nowDone && window.G1FX) { window.G1FX.win(); window.G1FX.confetti(36); }
        render();
      }
      return;
    }
    if (act === "play-finish") {
      if (R.lesson) {
        state.played[R.lesson.key] = 1;
        state.daily.plays = (state.daily.plays || 0) + 1;
        save();
        checkDaily();
        checkBadges();
        R.lesson.phase = "quiz"; R.lesson.i = 0; R.lesson.answered = null; R.lesson.input = "";
        render(); window.scrollTo(0, 0);
      }
      return;
    }

    if (act === "opt") {
      var i = parseInt(el.getAttribute("data-i"), 10);
      if (mode === "boss") bossSubmit(i);
      else if (mode === "test") testSubmit(i);
      else if (mode === "lesson") lessonSubmit(i);
      else if (mode === "redo") redoSubmit(i);
      return;
    }
    if (act === "pad") { appendDigit(parseInt(el.getAttribute("data-d"), 10)); return; }
    if (act === "pad-del") { delDigit(); return; }
    if (act === "pad-ok") {
      if (s && s.input) submitCurrent(s.input);
      return;
    }

    if (act === "ex-step") {
      if (R.lesson) { R.lesson.exStep = Math.min(2, (R.lesson.exStep || 0) + 1); render(); }
      return;
    }
    if (act === "teach-start") {
      if (R.lesson) {
        if (R.lesson.play) {
          R.lesson.phase = "play";
        } else {
          R.lesson.phase = "quiz"; R.lesson.i = 0; R.lesson.answered = null; R.lesson.input = "";
        }
        render(); window.scrollTo(0, 0);
      }
      return;
    }
    if (act === "retry-q") { if (R.lesson) { R.lesson.answered = null; R.lesson.input = ""; render(); } return; }
    if (act === "next-q") { lessonNext(); return; }
    if (act === "retry-lesson") { if (R.lesson) { R.lesson = newLesson(R.lesson.key); render(); window.scrollTo(0, 0); } return; }

    if (act === "test-start") { testStart(); return; }
    if (act === "test-again") { if (R.test) { R.test = newTestSession(R.test.id); render(); window.scrollTo(0, 0); } return; }

    if (act === "wrong-redo") {
      var id = el.getAttribute("data-id");
      var w = state.wrongs.filter(function (x) { return x.id === id; })[0];
      if (w) startRedo([w]);
      return;
    }
    if (act === "wrong-all") { startRedo(state.wrongs.slice()); return; }
    if (act === "redo-next") {
      if (!R.redo) return;
      if (R.redo.i < R.redo.items.length - 1) { R.redo.i++; R.redo.answered = null; R.redo.input = ""; render(); window.scrollTo(0, 0); }
      else { R.redo.done = true; render(); window.scrollTo(0, 0); }
      return;
    }

    if (act === "boss-start") { bossStart(); return; }
    if (act === "boss-next") { bossNext(); return; }
    if (act === "boss-again") { if (R.boss) { R.boss = newBoss(R.boss.unitId); render(); window.scrollTo(0, 0); } return; }
    if (act === "pet-feed") { petFeed(); return; }
    if (act === "pet-pat") { petPat(); return; }
    if (act === "pet-look") { petLook(el.getAttribute("data-look")); return; }
    if (act === "print-report") { window.print(); return; }
    if (act === "acc-use") { switchAccount(el.getAttribute("data-id")); return; }
    if (act === "acc-edit") { R.accountEdit = el.getAttribute("data-id"); R.accountDel = null; R.editName = null; render(); return; }
    if (act === "acc-cancel") { R.accountEdit = null; R.accountDel = null; R.editName = null; render(); return; }
    if (act === "acc-edit-av") { updateProfile(el.getAttribute("data-id"), null, el.getAttribute("data-av")); render(); return; }
    if (act === "acc-save") {
      var accInp = document.getElementById("acc-edit-name");
      updateProfile(el.getAttribute("data-id"), R.editName != null ? R.editName : (accInp ? accInp.value : null), null);
      R.accountEdit = null;
      R.editName = null;
      if (window.G1FX) window.G1FX.toast("已保存账号信息");
      render(); return;
    }
    if (act === "acc-del") { R.accountDel = el.getAttribute("data-id"); R.accountEdit = null; render(); return; }
    if (act === "acc-del-yes") { R.accountDel = null; deleteProfile(el.getAttribute("data-id")); return; }
    if (act === "acc-new-av") { R.newAvatar = el.getAttribute("data-av"); render(); return; }
    if (act === "acc-create") {
      var newInp = document.getElementById("acc-new-name");
      createProfile(R.newName != null ? R.newName : (newInp ? newInp.value : ""), R.newAvatar || AVATARS[0]);
      R.newAvatar = null;
      R.newName = null;
      return;
    }
    if (act === "acc-export") { exportAllData(); return; }
    if (act.indexOf("lab-") === 0) { labAct(act, el); return; }
    if (act === "gc-start") { gcStart(); return; }
    if (act === "gc-opt") { gcAnswer(parseInt(el.getAttribute("data-i"), 10)); return; }
    if (act === "gp-tile") { gpClick(parseInt(el.getAttribute("data-i"), 10)); return; }
    if (act === "gp-new") { R.gp = newGP(); render(); return; }
  });

  document.addEventListener("keydown", function (e) {
    var mode = currentMode();
    if (!mode) return;
    var s = mode === "boss" ? R.boss : (mode === "lesson" ? R.lesson : (mode === "test" ? R.test : R.redo));
    if (!s) return;
    var q = (mode === "lesson" || mode === "test" || mode === "boss") ? s.qs[s.i] : s.items[s.i];
    if (!q) return;
    var tag = (e.target && e.target.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (q.type === "choice" && q.options) {
      if (!s.answered && /^[1-9]$/.test(e.key)) {
        var idx = parseInt(e.key, 10) - 1;
        if (idx < q.options.length) {
          e.preventDefault();
          if (mode === "boss") bossSubmit(idx);
          else if (mode === "test") testSubmit(idx);
          else if (mode === "lesson") lessonSubmit(idx);
          else if (mode === "redo") redoSubmit(idx);
        }
      } else if (s.answered && e.key === "Enter") {
        if (mode === "lesson") { lessonNext(); e.preventDefault(); }
        else if (mode === "boss") { bossNext(); e.preventDefault(); }
        else if (mode === "redo") {
          var nb = document.querySelector('[data-act="redo-next"]');
          if (nb) { nb.click(); e.preventDefault(); }
        }
      }
      return;
    }
    if (q.type !== "num" || s.answered) return;
    if (/^[0-9]$/.test(e.key)) { appendDigit(parseInt(e.key, 10)); e.preventDefault(); }
    else if (e.key === "Backspace") { delDigit(); e.preventDefault(); }
    else if (e.key === "Enter") { if (s.input) { submitCurrent(s.input); e.preventDefault(); } }
  });

  /* ================= 渲染入口 ================= */
  function render() {
    var r = parseHash();
    if (r.name === "lab" && R.lab && R.lab.tasks) labAfterChange();
    var html;
    switch (r.name) {
      case "home": html = viewHome(); break;
      case "sem": html = viewSem(r.arg); break;
      case "lesson": html = viewLesson(); break;
      case "tests": html = viewTests(); break;
      case "test": html = viewTest(); break;
      case "boss": html = viewBoss(); break;
      case "wrong": html = viewWrong(); break;
      case "wrongredo": html = viewRedo(); break;
      case "progress": html = viewProgress(); break;
      case "pet": html = viewPet(); break;
      case "parent": html = viewParent(); break;
      case "account": html = viewAccount(); break;
      case "lab": html = viewLab(); break;
      case "game": html = r.arg === "compute" ? viewGC() : (r.arg === "pair" ? viewGP() : viewGames()); break;
      default: html = viewHome();
    }
    app.innerHTML = html;
    if (R.animNext) {
      R.animNext = false;
      var pg = app.querySelector(".page");
      if (pg) pg.classList.add("page-enter");
    }
  }

  /* 调试/测试用只读句柄 */
  window.__G1 = { R: R, save: save, get state() { return state; } };

  if (window.G1FX) window.G1FX.setOn(state.soundOn !== false);
  ensureTime();
  setInterval(function () { addStudyTime(15); }, 15000);
  checkBadges();
  window.addEventListener("hashchange", onRoute);
  if (!location.hash) location.hash = "#/home";
  onRoute();
})();