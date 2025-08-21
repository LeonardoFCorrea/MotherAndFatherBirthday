"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _createForOfIteratorHelper(r, e) { var t = "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (!t) { if (Array.isArray(r) || (t = _unsupportedIterableToArray(r)) || e && r && "number" == typeof r.length) { t && (r = t); var _n = 0, F = function F() {}; return { s: F, n: function n() { return _n >= r.length ? { done: !0 } : { done: !1, value: r[_n++] }; }, e: function e(r) { throw r; }, f: F }; } throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); } var o, a = !0, u = !1; return { s: function s() { t = t.call(r); }, n: function n() { var r = t.next(); return a = r.done, r; }, e: function e(r) { u = !0, o = r; }, f: function f() { try { a || null == t["return"] || t["return"](); } finally { if (u) throw o; } } }; }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _classCallCheck(a, n) { if (!(a instanceof n)) throw new TypeError("Cannot call a class as a function"); }
function _defineProperties(e, r) { for (var t = 0; t < r.length; t++) { var o = r[t]; o.enumerable = o.enumerable || !1, o.configurable = !0, "value" in o && (o.writable = !0), Object.defineProperty(e, _toPropertyKey(o.key), o); } }
function _createClass(e, r, t) { return r && _defineProperties(e.prototype, r), t && _defineProperties(e, t), Object.defineProperty(e, "prototype", { writable: !1 }), e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
var PI2 = Math.PI * 2;
var random = function random(min, max) {
  return Math.random() * (max - min + 1) + min | 0;
};
var timestamp = function timestamp() {
  return new Date().getTime();
};
var canvas = document.getElementById("birthday");
var ctx = canvas.getContext("2d");
var Birthday = /*#__PURE__*/function () {
  function Birthday() {
    _classCallCheck(this, Birthday);
    this.resize();
    this.fireworks = [];
    this.counter = 0;
  }
  return _createClass(Birthday, [{
    key: "resize",
    value: function resize() {
      this.width = canvas.width = window.innerWidth;
      var center = this.width / 2 | 0;
      this.spawnA = center - center / 4 | 0;
      this.spawnB = center + center / 4 | 0;
      this.height = canvas.height = window.innerHeight;
      this.spawnC = this.height * 0.1;
      this.spawnD = this.height * 0.5;
    }
  }, {
    key: "onClick",
    value: function onClick(evt) {
      var x = evt.clientX || evt.touches && evt.touches[0].pageX;
      var y = evt.clientY || evt.touches && evt.touches[0].pageY;
      var count = random(3, 5);
      for (var i = 0; i < count; i++) this.fireworks.push(new Firework(random(this.spawnA, this.spawnB), this.height, x, y, random(0, 260), random(30, 110)));
      this.counter = -1;
    }
  }, {
    key: "update",
    value: function update(delta) {
      ctx.globalCompositeOperation = "hard-light";
      ctx.fillStyle = "rgba(20,20,20,".concat(7 * delta, ")");
      ctx.fillRect(0, 0, this.width, this.height);
      ctx.globalCompositeOperation = "lighter";
      var _iterator = _createForOfIteratorHelper(this.fireworks),
        _step;
      try {
        for (_iterator.s(); !(_step = _iterator.n()).done;) {
          var f = _step.value;
          f.update(delta);
        }
      } catch (err) {
        _iterator.e(err);
      } finally {
        _iterator.f();
      }
      this.counter += delta * 3;
      if (this.counter >= 1) {
        this.fireworks.push(new Firework(random(this.spawnA, this.spawnB), this.height, random(0, this.width), random(this.spawnC, this.spawnD), random(0, 360), random(30, 110)));
        this.counter = 0;
      }
      if (this.fireworks.length > 1000) this.fireworks = this.fireworks.filter(function (f) {
        return !f.dead;
      });
    }
  }]);
}();
var Firework = /*#__PURE__*/function () {
  function Firework(x, y, targetX, targetY, shade, offsprings) {
    _classCallCheck(this, Firework);
    this.dead = false;
    this.offsprings = offsprings;
    this.x = x;
    this.y = y;
    this.targetX = targetX;
    this.targetY = targetY;
    this.shade = shade;
    this.history = [];
  }
  return _createClass(Firework, [{
    key: "update",
    value: function update(delta) {
      if (this.dead) return;
      var xDiff = this.targetX - this.x;
      var yDiff = this.targetY - this.y;
      if (Math.abs(xDiff) > 3 || Math.abs(yDiff) > 3) {
        this.x += xDiff * 2 * delta;
        this.y += yDiff * 2 * delta;
        this.history.push({
          x: this.x,
          y: this.y
        });
        if (this.history.length > 20) this.history.shift();
      } else {
        if (this.offsprings && !this.madeChilds) {
          var babies = this.offsprings / 2;
          for (var i = 0; i < babies; i++) {
            var targetX = this.x + this.offsprings * Math.cos(PI2 * i / babies) | 0;
            var targetY = this.y + this.offsprings * Math.sin(PI2 * i / babies) | 0;
            birthday.fireworks.push(new Firework(this.x, this.y, targetX, targetY, this.shade, 0));
          }
        }
        this.madeChilds = true;
        this.history.shift();
      }
      if (this.history.length === 0) this.dead = true;else if (this.offsprings) {
        for (var _i = 0; _i < this.history.length; _i++) {
          var p = this.history[_i];
          ctx.beginPath();
          ctx.fillStyle = "hsl(" + this.shade + ",100%," + _i + "%)";
          ctx.arc(p.x, p.y, 1, 0, PI2, false);
          ctx.fill();
        }
      } else {
        var _p = this.history[this.history.length - 1];
        ctx.beginPath();
        ctx.fillStyle = "hsl(" + this.shade + ",100%,50%)";
        ctx.arc(_p.x, _p.y, 1, 0, PI2, false);
        ctx.fill();
      }
    }
  }]);
}();
var birthday = new Birthday();
window.onresize = function () {
  return birthday.resize();
};
document.onclick = function (evt) {
  return birthday.onClick(evt);
};
document.ontouchstart = function (evt) {
  return birthday.onClick(evt);
};
var then = timestamp();
(function loop() {
  requestAnimationFrame(loop);
  var now = timestamp();
  var delta = now - then;
  then = now;
  birthday.update(delta / 1000);
})();

// ----------------------
// Música de fundo
// ----------------------
var bgMusic = new Audio("../src/musics/birthday-songR.mp3");
bgMusic.loop = true;
bgMusic.volume = 0.5;
var musicBtn = document.getElementById("music-btn");
var isPlaying = false;
var startMusic = function startMusic() {
  bgMusic.play().then(function () {
    musicBtn.textContent = "🔊"; // ícone som
    isPlaying = true;
  })["catch"](function () {
    console.log("Autoplay bloqueado, clique no botão para tocar a música.");
  });
};

// Começa música no primeiro clique na tela (necessário para autoplay)
document.addEventListener("click", startMusic, {
  once: true
});

// Botão de pausar/despausar música
musicBtn.addEventListener("click", function () {
  if (isPlaying) {
    bgMusic.pause();
    musicBtn.textContent = "🔇"; // ícone mudo
    isPlaying = false;
  } else {
    bgMusic.play();
    musicBtn.textContent = "🔊"; // ícone som
    isPlaying = true;
  }
});