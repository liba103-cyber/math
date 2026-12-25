/* 趣味增强：音效（WebAudio 合成，无需音频文件）+ 彩带 + 朗读 + 提示条 */
window.G1FX = (function () {
  "use strict";

  var ctx = null;
  var on = true;

  function ac() {
    try {
      if (!ctx) {
        var A = window.AudioContext || window.webkitAudioContext;
        if (A) ctx = new A();
      }
      if (ctx && ctx.state === "suspended") ctx.resume();
    } catch (e) {}
    return ctx;
  }

  function tone(freq, start, dur, type, vol) {
    if (!on) return;
    var c = ac();
    if (!c) return;
    try {
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = type || "sine";
      o.frequency.value = freq;
      var t = c.currentTime + (start || 0);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol || 0.1, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(c.destination);
      o.start(t);
      o.stop(t + dur + 0.05);
    } catch (e) {}
  }

  function setOn(v) { on = v !== false; }
  function isOn() { return on; }

  function click() { tone(680, 0, 0.06, "triangle", 0.05); }
  function pop() { tone(520 + Math.random() * 180, 0, 0.05, "square", 0.025); }
  function correct() { tone(784, 0, 0.12, "triangle", 0.1); tone(1046, 0.09, 0.16, "triangle", 0.1); }
  function wrong() { tone(230, 0, 0.18, "sine", 0.09); tone(180, 0.13, 0.22, "sine", 0.07); }
  function star() { tone(880, 0, 0.1, "triangle", 0.1); tone(1174, 0.08, 0.1, "triangle", 0.09); tone(1568, 0.16, 0.18, "triangle", 0.09); }
  function win() {
    var ns = [523, 659, 784, 1046];
    ns.forEach(function (f, i) { tone(f, i * 0.11, 0.24, "triangle", 0.1); });
  }
  function coin() { tone(988, 0, 0.07, "square", 0.05); tone(1318, 0.06, 0.12, "square", 0.05); }

  /* 彩带（DOM 元素，纯 CSS 动画） */
  function confetti(n) {
    try {
      n = n == null ? 46 : n;
      var layer = document.getElementById("fx-confetti");
      if (!layer) {
        layer = document.createElement("div");
        layer.id = "fx-confetti";
        document.body.appendChild(layer);
      }
      var colors = ["#FF8A3D", "#69C9FF", "#5FCF86", "#FFD152", "#B79CFF", "#FF9EC4"];
      for (var i = 0; i < n; i++) {
        var s = document.createElement("i");
        s.style.left = (Math.random() * 100).toFixed(1) + "%";
        s.style.background = colors[i % colors.length];
        s.style.animationDelay = (Math.random() * 0.3).toFixed(2) + "s";
        s.style.animationDuration = (1.1 + Math.random() * 0.9).toFixed(2) + "s";
        s.style.width = (6 + Math.random() * 8).toFixed(0) + "px";
        s.style.height = (8 + Math.random() * 10).toFixed(0) + "px";
        s.style.setProperty("--rt", (Math.random() * 360).toFixed(0) + "deg");
        layer.appendChild(s);
        (function (el) {
          setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 2500);
        })(s);
      }
    } catch (e) {}
  }

  /* 徽章提示条 */
  var toastTimer = null;
  function toast(html) {
    try {
      var t = document.getElementById("fx-toast");
      if (!t) {
        t = document.createElement("div");
        t.id = "fx-toast";
        document.body.appendChild(t);
      }
      t.innerHTML = html;
      t.classList.add("show");
      clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2800);
    } catch (e) {}
  }

  /* 朗读（浏览器自带 TTS） */
  function speak(text) {
    if (!("speechSynthesis" in window)) return false;
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = "zh-CN";
      u.rate = 0.95;
      u.pitch = 1.12;
      var voices = window.speechSynthesis.getVoices() || [];
      for (var i = 0; i < voices.length; i++) {
        if (/zh|Chinese|中文/i.test(voices[i].lang || voices[i].name || "")) { u.voice = voices[i]; break; }
      }
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }
  function stopSpeak() {
    try { if ("speechSynthesis" in window) window.speechSynthesis.cancel(); } catch (e) {}
  }

  return {
    setOn: setOn, isOn: isOn,
    click: click, pop: pop, correct: correct, wrong: wrong, star: star, win: win, coin: coin,
    confetti: confetti, toast: toast, speak: speak, stopSpeak: stopSpeak
  };
})();