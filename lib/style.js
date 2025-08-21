"use strict";

var _vue = _interopRequireDefault(require("vue"));
function _interopRequireDefault(e) { return e && e.__esModule ? e : { "default": e }; }
_vue["default"].component("card", {
  template: "\n    <div class=\"card-wrap\"\n      @mousemove=\"handleMouseMove\"\n      @mouseenter=\"handleMouseEnter\"\n      @mouseleave=\"handleMouseLeave\"\n      ref=\"card\">\n      <div class=\"card\" :style=\"cardStyle\">\n        <div class=\"card-bg\" :style=\"[cardBgTransform, cardBgImage]\"></div>\n        <div class=\"card-info\">\n          <slot name=\"header\"></slot>\n          <slot name=\"content\"></slot>\n        </div>\n      </div>\n    </div>\n  ",
  mounted: function mounted() {
    this.width = this.$refs.card.offsetWidth;
    this.height = this.$refs.card.offsetHeight;
  },
  props: ["dataImage"],
  data: function data() {
    return {
      width: 0,
      height: 0,
      mouseX: 0,
      mouseY: 0,
      mouseLeaveDelay: null
    };
  },
  computed: {
    mousePX: function mousePX() {
      return this.mouseX / this.width;
    },
    mousePY: function mousePY() {
      return this.mouseY / this.height;
    },
    cardStyle: function cardStyle() {
      var rX = this.mousePX * 30;
      var rY = this.mousePY * -30;
      return {
        transform: "rotateY(".concat(rX, "deg) rotateX(").concat(rY, "deg)")
      };
    },
    cardBgTransform: function cardBgTransform() {
      var tX = this.mousePX * -40;
      var tY = this.mousePY * -40;
      return {
        transform: "translateX(".concat(tX, "px) translateY(").concat(tY, "px)")
      };
    },
    cardBgImage: function cardBgImage() {
      return {
        backgroundImage: "url(".concat(this.dataImage, ")")
      };
    }
  },
  methods: {
    handleMouseMove: function handleMouseMove(e) {
      this.mouseX = e.pageX - this.$refs.card.offsetLeft - this.width / 2;
      this.mouseY = e.pageY - this.$refs.card.offsetTop - this.height / 2;
    },
    handleMouseEnter: function handleMouseEnter() {
      clearTimeout(this.mouseLeaveDelay);
    },
    handleMouseLeave: function handleMouseLeave() {
      var _this = this;
      this.mouseLeaveDelay = setTimeout(function () {
        _this.mouseX = 0;
        _this.mouseY = 0;
      }, 1000);
    }
  }
});
new _vue["default"]({
  el: "#app",
  template: "\n    <div class=\"container\">\n      <card :data-image=\"'https://images.unsplash.com/photo-1479660656269-197ebb83b540?auto=format&fit=crop&w=1199&h=798&q=80'\">\n        <h1 slot=\"header\">Canyons</h1>\n        <p slot=\"content\">Lorem ipsum dolor sit amet.</p>\n      </card>\n      <card :data-image=\"'https://images.unsplash.com/photo-1479659929431-4342107adfc1?auto=format&fit=crop&w=1199&h=799&q=80'\">\n        <h1 slot=\"header\">Beaches</h1>\n        <p slot=\"content\">Lorem ipsum dolor sit amet.</p>\n      </card>\n    </div>\n  "
});