"use strict";

Vue.config.devtools = true;
document.addEventListener("DOMContentLoaded", function () {
  var overlay = document.getElementById("overlay");
  var btn = document.getElementById("reveal-btn");
  var envelope = document.getElementById("envelope");
  btn.addEventListener("click", function () {
    envelope.classList.add("open"); // abre o envelope

    // Depois da animação do envelope, some o overlay
    setTimeout(function () {
      overlay.classList.add("overlay-hidden");
    }, 1000); // 1s = duração da animação CSS
  });
});
Vue.component("custom-slider", {
  template: "\n    <div class=\"slider\">\n      <div class=\"slider__slide slider__slide--active\" data-slide=\"1\">\n        <div class=\"slider__wrap\">\n          <div class=\"slider__back\"></div>\n        </div>\n        <div class=\"slider__inner\">\n          <div class=\"slider__content\">\n            <h1>Pai e<br> Maria</h1>\n            <a class=\"go-to-next next\">Pr\xF3xima</a>\n          </div>\n        </div>\n      </div>\n      <div class=\"slider__slide\" data-slide=\"2\">\n        <div class=\"slider__wrap\">\n          <div class=\"slider__back\"></div>\n        </div>\n        <div class=\"slider__inner\">\n          <div class=\"slider__content\">\n            <h1>M\xE3e e<br> Leo</h1>\n            <a class=\"go-to-next next\">Pr\xF3xima</a>\n          </div>\n        </div>\n      </div>\n      <div class=\"slider__slide\" data-slide=\"3\">\n        <div class=\"slider__wrap\">\n          <div class=\"slider__back\"></div>\n        </div>\n        <div class=\"slider__inner\">\n          <div class=\"slider__content\">\n            <h1>Pai e<br> Leo</h1>\n            <a class=\"go-to-next next\">Pr\xF3xima</a>\n          </div>\n        </div>\n      </div>\n      <div class=\"slider__slide\" data-slide=\"4\">\n        <div class=\"slider__wrap\">\n          <div class=\"slider__back\"></div>\n        </div>\n        <div class=\"slider__inner\">\n          <div class=\"slider__content\">\n            <h1>M\xE3e e<br> Maria</h1>\n            <a class=\"go-to-next next\">Pr\xF3xima</a>\n          </div>\n        </div>\n      </div>\n      <div class=\"slider__slide\" data-slide=\"5\">\n        <div class=\"slider__wrap\">\n          <div class=\"slider__back\"></div>\n        </div>\n        <div class=\"slider__inner\">\n          <div class=\"slider__content\">\n            <h1>Pai e<br> Leo</h1>\n            <a class=\"go-to-next next\">Pr\xF3xima</a>\n          </div>\n        </div>\n      </div>\n      <div class=\"slider__slide\" data-slide=\"6\">\n        <div class=\"slider__wrap\">\n          <div class=\"slider__back\"></div>\n        </div>\n        <div class=\"slider__inner\">\n          <div class=\"slider__content\">\n            <h1>Mae e<br> Maria</h1>\n            <a class=\"go-to-next next\">Pr\xF3xima</a>\n          </div>\n        </div>\n      </div>\n      <div class=\"slider__slide\" data-slide=\"7\">\n        <div class=\"slider__wrap\">\n          <div class=\"slider__back\"></div>\n        </div>\n        <div class=\"slider__inner\">\n          <div class=\"slider__content\">\n            <h1>M\xE3e e<br> Leo</h1>\n            <a class=\"go-to-next next\">Pr\xF3xima</a>\n          </div>\n        </div>\n      </div>\n      <div class=\"slider__slide\" data-slide=\"8\">\n        <div class=\"slider__wrap\">\n          <div class=\"slider__back\"></div>\n        </div>\n        <div class=\"slider__inner\">\n          <div class=\"slider__content\">\n            <h1>Pai e<br> Maria</h1>\n            <a class=\"go-to-next next\">Pr\xF3xima</a>\n          </div>\n        </div>\n      </div>\n      <div class=\"slider__indicators\"></div>\n      <a href=\"http://nathan.tokyo\" target=\"_blank\" class=\"sig\">NATHAN.TOKYO</a>\n    </div>\n  ",
  mounted: function mounted() {
    var vm = this;
    // Cria indicadores
    for (var i = 1; i <= $(".slider__slide").length; i++) {
      $(".slider__indicators").append("<div class=\"slider__indicator\" data-slide=\"".concat(i, "\"></div>"));
    }
    setTimeout(function () {
      $(".slider__wrap").addClass("slider__wrap--hacked");
    }, 1000);

    // Função para ir para o slide
    function goToSlide(number) {
      $(".slider__slide").removeClass("slider__slide--active");
      $(".slider__slide[data-slide=".concat(number, "]")).addClass("slider__slide--active");
    }

    // Clique no próximo
    $(".slider__next, .go-to-next").on("click", function () {
      var currentSlide = Number($(".slider__slide--active").data("slide"));
      var totalSlides = $(".slider__slide").length;
      currentSlide++;
      if (currentSlide > totalSlides) currentSlide = 1;
      goToSlide(currentSlide);
    });
  }
});
Vue.component("timeline-carousel", {
  template: "\n    <section class=\"timeline-carousel\">\n      <div class=\"timeline-carousel__item-wrapper\" ref=\"carousel\">\n        <div class=\"timeline-carousel__item\" v-for=\"(item,index) in items\" :key=\"index\">\n          <div class=\"timeline-carousel__image\">\n            <div class=\"media-wrapper media-wrapper--overlay\"\n                 :style=\"{\n                   background: 'url(' + item.image + ') center center',\n                   backgroundRepeat: 'no-repeat',\n                   backgroundSize: '65% 500px',\n                   filter: 'blur(' + item.blur + 'px)',\n                   transition: 'filter 0.1s'\n                 }\"\n                 @click=\"toggleBlur(index)\">\n            </div>\n          </div>\n          <div class=\"timeline-carousel__item-inner\">\n            <div v-if=\"item.pointer\" class=\"pointer\"></div>\n            <span class=\"year\" :style=\"{ color: item.color }\" v-if=\"item.year\">{{ item.year }}</span>\n            <span class=\"month\" v-if=\"item.month\">{{ item.month }}</span>\n            <p>{{ item.desc }}</p>\n            <a class=\"read-more\">{{ item.footer }}</a>\n          </div>\n        </div>\n      </div>\n    </section>\n  ",
  data: function data() {
    return {
      currentPlayingIndex: null,
      fadeInterval: null,
      items: [{
        year: "2012",
        image: "../src/imgs/aaa.jpeg",
        desc: "Em 2012 já se encontravam viajando em lugares lindos, visitando pontos turísticos juntinhos um do outro, esse amor permaneceu por muuuuuiiitos anos e vai prevalecer, né Niltinho e NoeNoe?? Fiquem juntos pelo amor de DEUS!!!",
        footer: "Canela - RS",
        blur: 10,
        isPlaying: false,
        music: "../src/musics/song1.mp3",
        audio: null
      }, {
        year: "2014",
        image: "../src/imgs/bbb.jpeg",
        desc: "Olha os dois pombinhos na praia, até parece cena de titanic, é o nosso casal Jack e Rose mesmo.",
        footer: "Praia da Penha - SC",
        color: "#44708D",
        blur: 10,
        isPlaying: false,
        music: "../src/musics/song2.mp3",
        audio: null
      }, {
        year: "2016",
        image: "../src/imgs/ddd.jpeg",
        desc: "Só curtindo o ventinho, água de coco, ai como é bom o amor.",
        footer: "Divisa entre RS e SC",
        blur: 10,
        isPlaying: false,
        music: "../src/musics/song3.mp3",
        audio: null
      }, {
        year: "2018",
        image: "../src/imgs/ccc.jpeg",
        desc: "Oia o natal chegando, papai noel juntando esse casal mais famoso de Erechim.",
        footer: "Frederico Westphalen - RS",
        color: "green",
        blur: 10,
        isPlaying: false,
        music: "../src/musics/song4.mp3",
        audio: null
      }, {
        year: "2025",
        image: "../src/imgs/eee.jpeg",
        desc: "E já chegamos em 2025 em, pra ver como ficaram juntos até hj, que união, mesmo tendo todas as confusões é claro, mas isso a gente ignora...",
        footer: "Erechim - RS",
        blur: 10,
        isPlaying: false,
        music: "../src/musics/song5.mp3",
        audio: null
      }]
    };
  },
  mounted: function mounted() {
    if (window.jQuery && $(this.$refs.carousel).slick) {
      $(this.$refs.carousel).slick({
        infinite: false,
        arrows: false,
        dots: true,
        autoplay: false,
        speed: 1100,
        slidesToShow: 2,
        slidesToScroll: 2,
        responsive: [{
          breakpoint: 800,
          settings: {
            slidesToShow: 1,
            slidesToScroll: 1
          }
        }]
      });
    }
    this.items.forEach(function (item) {
      var audio = new Audio(item.music);
      audio.loop = true;
      audio.volume = 0;
      item.audio = audio;
    });
  },
  methods: {
    toggleBlur: function toggleBlur(index) {
      var item = this.items[index];
      if (this.currentPlayingIndex !== null && this.currentPlayingIndex !== index) {
        var prevItem = this.items[this.currentPlayingIndex];
        if (prevItem) {
          prevItem.isPlaying = false;
          this.animateBlur(this.currentPlayingIndex, 10);
          this.fadeAudio(prevItem.audio, false, function () {
            return prevItem.audio.pause();
          }); // fade out + pause
        }
      }
      if (item.isPlaying) {
        this.animateBlur(index, 10);
        item.isPlaying = false;
        this.currentPlayingIndex = null;
        this.fadeAudio(item.audio, false, function () {
          return item.audio.pause();
        });
      } else {
        item.audio.currentTime = 0;
        item.audio.play();
        this.animateBlur(index, 0);
        item.isPlaying = true;
        this.currentPlayingIndex = index;
        this.fadeAudio(item.audio, true);
      }
    },
    animateBlur: function animateBlur(index, targetBlur) {
      var item = this.items[index];
      var duration = 800;
      var startBlur = item.blur;
      var startTime = performance.now();
      var _step = function step(currentTime) {
        var elapsed = currentTime - startTime;
        var progress = Math.min(elapsed / duration, 1);
        item.blur = startBlur + (targetBlur - startBlur) * progress;
        if (progress < 1) requestAnimationFrame(_step);else item.blur = targetBlur;
      };
      requestAnimationFrame(_step);
    },
    fadeAudio: function fadeAudio(audioObj) {
      var fadeIn = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : true;
      var callback = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : null;
      // cria uma chave única pro áudio
      if (!audioObj._fadeInterval) audioObj._fadeInterval = null;
      if (audioObj._fadeInterval) clearInterval(audioObj._fadeInterval);
      var step = 0.05;
      audioObj._fadeInterval = setInterval(function () {
        if (fadeIn) {
          audioObj.volume = Math.min(audioObj.volume + step, 1);
          if (audioObj.volume >= 1) {
            clearInterval(audioObj._fadeInterval);
            audioObj._fadeInterval = null;
          }
        } else {
          audioObj.volume = Math.max(audioObj.volume - step, 0);
          if (audioObj.volume <= 0) {
            clearInterval(audioObj._fadeInterval);
            audioObj._fadeInterval = null;
            if (callback) callback();
          }
        }
      }, 100);
    }
  }
});
Vue.component("card", {
  template: "\n    <div class=\"card-wrap\"\n      @mousemove=\"handleMouseMove\"\n      @mouseenter=\"handleMouseEnter\"\n      @mouseleave=\"handleMouseLeave\"\n      ref=\"card\">\n      <div class=\"card\" :style=\"cardStyle\">\n        <div class=\"card-bg\" :style=\"[cardBgTransform, cardBgImage]\"></div>\n        <div class=\"card-info\">\n          <slot name=\"header\"></slot>\n          <slot name=\"content\"></slot>\n        </div>\n      </div>\n    </div>",
  mounted: function mounted() {
    var _this = this;
    this.$nextTick(function () {
      _this.width = _this.$refs.card.offsetWidth;
      _this.height = _this.$refs.card.offsetHeight;
    });
    window.addEventListener("resize", this.updateSize);
  },
  beforeDestroy: function beforeDestroy() {
    window.removeEventListener("resize", this.updateSize);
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
      return this.width ? this.mouseX / this.width : 0;
    },
    mousePY: function mousePY() {
      return this.height ? this.mouseY / this.height : 0;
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
    updateSize: function updateSize() {
      if (this.$refs.card) {
        this.width = this.$refs.card.offsetWidth;
        this.height = this.$refs.card.offsetHeight;
      }
    },
    handleMouseMove: function handleMouseMove(e) {
      this.mouseX = e.pageX - this.$refs.card.offsetLeft - this.width / 2;
      this.mouseY = e.pageY - this.$refs.card.offsetTop - this.height / 2;
    },
    handleMouseEnter: function handleMouseEnter() {
      clearTimeout(this.mouseLeaveDelay);
    },
    handleMouseLeave: function handleMouseLeave() {
      var _this2 = this;
      this.mouseLeaveDelay = setTimeout(function () {
        _this2.mouseX = 0;
        _this2.mouseY = 0;
      }, 1000);
    }
  }
});
new Vue({
  el: "#app",
  template: "\n  \n    <div class=\"container\">\n      <custom-slider></custom-slider>\n      <timeline-carousel></timeline-carousel>  \n      \n      <card :data-image=\"'../src/imgs/pai1.png'\">\n        <h1 slot=\"header\">Pai</h1>\n        <p slot=\"content\">N\xF3s te amamos muito pai, n\xE3o pense que por causa de algumas intrigas o nosso amor por voc\xEA vai diminuir. Voc\xEA \xE9 o melhor pai que poder\xEDamos desejar.</p>\n      </card>\n\n      <card :data-image=\"'../src/imgs/mae1R.jpg'\">\n        <h1 slot=\"header\">M\xE3e</h1>\n        <p slot=\"content\">M\xE3e, voc\xEA at\xE9 em momentos dif\xEDceis nunca se abalou continuamente, sempre ficou forte e seguiu em frente, nos apoiando nos momentos bons, nos dif\xEDceis, n\xE3o d\xE1 pra pedir uma m\xE3e melhor que essa.</p>\n      </card>\n\n      <card :data-image=\"'../src/imgs/pai2.jpeg'\">\n        <h1 slot=\"header\">Niltinho</h1>\n        <p slot=\"content\">S\xF3 um Niltinho pra alegrar o dia da nossa fam\xEDlia, s\xE9rios nos momentos certos, exagerado do seu jeitinho, mas sempre buscando uma risada na nossa casa.</p>\n      </card>\n\n      <card :data-image=\"'../src/imgs/mae2.jpeg'\">\n        <h1 slot=\"header\">Noizinha</h1>\n        <p slot=\"content\">Noizinha do c\xE9u, como a gente te ama porque voc\xEA sempre nos ajuda em casa, fazendo todo o trabalho pesado, nos ajudou durante toda nossa vida, desde os momentos dif\xEDceis da escola at\xE9 um problema entre o amor de voc\xEAs dois.</p>\n      </card>\n      \n      <div class=\"button-container\">\n        <button onclick=\"window.location.href='birthday.html'\" class=\"birthday-btn\">\n          \uD83C\uDF89 Feliz Anivers\xE1rio!\n        </button>\n      </div>\n    </div>"
});