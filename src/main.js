Vue.config.devtools = true;

document.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("overlay");
  const btn = document.getElementById("reveal-btn");
  const envelope = document.getElementById("envelope");

  btn.addEventListener("click", () => {
    envelope.classList.add("open"); // abre o envelope

    // Depois da animação do envelope, some o overlay
    setTimeout(() => {
      overlay.classList.add("overlay-hidden");
    }, 1000); // 1s = duração da animação CSS
  });
});

Vue.component("custom-slider", {
  template: `
    <div class="slider">
      <div class="slider__slide slider__slide--active" data-slide="1">
        <div class="slider__wrap">
          <div class="slider__back"></div>
        </div>
        <div class="slider__inner">
          <div class="slider__content">
            <h1>Pai e<br> Maria</h1>
            <a class="go-to-next next">Próxima</a>
          </div>
        </div>
      </div>
      <div class="slider__slide" data-slide="2">
        <div class="slider__wrap">
          <div class="slider__back"></div>
        </div>
        <div class="slider__inner">
          <div class="slider__content">
            <h1>Mãe e<br> Leo</h1>
            <a class="go-to-next next">Próxima</a>
          </div>
        </div>
      </div>
      <div class="slider__slide" data-slide="3">
        <div class="slider__wrap">
          <div class="slider__back"></div>
        </div>
        <div class="slider__inner">
          <div class="slider__content">
            <h1>Pai e<br> Leo</h1>
            <a class="go-to-next next">Próxima</a>
          </div>
        </div>
      </div>
      <div class="slider__slide" data-slide="4">
        <div class="slider__wrap">
          <div class="slider__back"></div>
        </div>
        <div class="slider__inner">
          <div class="slider__content">
            <h1>Mãe e<br> Maria</h1>
            <a class="go-to-next next">Próxima</a>
          </div>
        </div>
      </div>
      <div class="slider__slide" data-slide="5">
        <div class="slider__wrap">
          <div class="slider__back"></div>
        </div>
        <div class="slider__inner">
          <div class="slider__content">
            <h1>Pai e<br> Leo</h1>
            <a class="go-to-next next">Próxima</a>
          </div>
        </div>
      </div>
      <div class="slider__slide" data-slide="6">
        <div class="slider__wrap">
          <div class="slider__back"></div>
        </div>
        <div class="slider__inner">
          <div class="slider__content">
            <h1>Mae e<br> Maria</h1>
            <a class="go-to-next next">Próxima</a>
          </div>
        </div>
      </div>
      <div class="slider__slide" data-slide="7">
        <div class="slider__wrap">
          <div class="slider__back"></div>
        </div>
        <div class="slider__inner">
          <div class="slider__content">
            <h1>Mãe e<br> Leo</h1>
            <a class="go-to-next next">Próxima</a>
          </div>
        </div>
      </div>
      <div class="slider__slide" data-slide="8">
        <div class="slider__wrap">
          <div class="slider__back"></div>
        </div>
        <div class="slider__inner">
          <div class="slider__content">
            <h1>Pai e<br> Maria</h1>
            <a class="go-to-next next">Próxima</a>
          </div>
        </div>
      </div>
      <div class="slider__indicators"></div>
      <a href="http://nathan.tokyo" target="_blank" class="sig">NATHAN.TOKYO</a>
    </div>
  `,
  mounted() {
    const vm = this;
    // Cria indicadores
    for (let i = 1; i <= $(".slider__slide").length; i++) {
      $(".slider__indicators").append(
        `<div class="slider__indicator" data-slide="${i}"></div>`
      );
    }

    setTimeout(() => {
      $(".slider__wrap").addClass("slider__wrap--hacked");
    }, 1000);

    // Função para ir para o slide
    function goToSlide(number) {
      $(".slider__slide").removeClass("slider__slide--active");
      $(`.slider__slide[data-slide=${number}]`).addClass(
        "slider__slide--active"
      );
    }

    // Clique no próximo
    $(".slider__next, .go-to-next").on("click", function () {
      let currentSlide = Number($(".slider__slide--active").data("slide"));
      const totalSlides = $(".slider__slide").length;
      currentSlide++;
      if (currentSlide > totalSlides) currentSlide = 1;
      goToSlide(currentSlide);
    });
  },
});

Vue.component("timeline-carousel", {
  template: `
    <section class="timeline-carousel">
      <div class="timeline-carousel__item-wrapper" ref="carousel">
        <div class="timeline-carousel__item" v-for="(item,index) in items" :key="index">
          <div class="timeline-carousel__image">
            <div class="media-wrapper media-wrapper--overlay"
                 :style="{
                   background: 'url(' + item.image + ') center center',
                   backgroundRepeat: 'no-repeat',
                   backgroundSize: '65% 500px',
                   filter: 'blur(' + item.blur + 'px)',
                   transition: 'filter 0.1s'
                 }"
                 @click="toggleBlur(index)">
            </div>
          </div>
          <div class="timeline-carousel__item-inner">
            <div v-if="item.pointer" class="pointer"></div>
            <span class="year" :style="{ color: item.color }" v-if="item.year">{{ item.year }}</span>
            <span class="month" v-if="item.month">{{ item.month }}</span>
            <p>{{ item.desc }}</p>
            <a class="read-more">{{ item.footer }}</a>
          </div>
        </div>
      </div>
    </section>
  `,
  data() {
    return {
      currentPlayingIndex: null,
      fadeInterval: null,
      items: [
        {
          year: "2012",
          image: "../src/imgs/aaa.jpeg",
          desc: "Em 2012 já se encontravam viajando em lugares lindos, visitando pontos turísticos juntinhos um do outro, esse amor permaneceu por muuuuuiiitos anos e vai prevalecer, né Niltinho e NoeNoe?? Fiquem juntos pelo amor de DEUS!!!",
          footer: "Canela - RS",
          blur: 10,
          isPlaying: false,
          music: "../src/musics/song1.mp3",
          audio: null,
        },
        {
          year: "2014",
          image: "../src/imgs/bbb.jpeg",
          desc: "Olha os dois pombinhos na praia, até parece cena de titanic, é o nosso casal Jack e Rose mesmo.",
          footer: "Praia da Penha - SC",
          color: "#44708D",
          blur: 10,
          isPlaying: false,
          music: "../src/musics/song2.mp3",
          audio: null,
        },
        {
          year: "2016",
          image: "../src/imgs/ddd.jpeg",
          desc: "Só curtindo o ventinho, água de coco, ai como é bom o amor.",
          footer: "Divisa entre RS e SC",
          blur: 10,
          isPlaying: false,
          music: "../src/musics/song3.mp3",
          audio: null,
        },
        {
          year: "2018",
          image: "../src/imgs/ccc.jpeg",
          desc: "Oia o natal chegando, papai noel juntando esse casal mais famoso de Erechim.",
          footer: "Frederico Westphalen - RS",
          color: "green",
          blur: 10,
          isPlaying: false,
          music: "../src/musics/song4.mp3",
          audio: null,
        },
        {
          year: "2025",
          image: "../src/imgs/eee.jpeg",
          desc: "E já chegamos em 2025 em, pra ver como ficaram juntos até hj, que união, mesmo tendo todas as confusões é claro, mas isso a gente ignora...",
          footer: "Erechim - RS",
          blur: 10,
          isPlaying: false,
          music: "../src/musics/song5.mp3",
          audio: null,
        },
      ],
    };
  },
  mounted() {
    if (window.jQuery && $(this.$refs.carousel).slick) {
      $(this.$refs.carousel).slick({
        infinite: false,
        arrows: false,
        dots: true,
        autoplay: false,
        speed: 1100,
        slidesToShow: 2,
        slidesToScroll: 2,
        responsive: [
          { breakpoint: 800, settings: { slidesToShow: 1, slidesToScroll: 1 } },
        ],
      });
    }

    this.items.forEach((item) => {
      const audio = new Audio(item.music);
      audio.loop = true;
      audio.volume = 0;
      item.audio = audio;
    });
  },
  methods: {
    toggleBlur(index) {
      const item = this.items[index];

      if (
        this.currentPlayingIndex !== null &&
        this.currentPlayingIndex !== index
      ) {
        const prevItem = this.items[this.currentPlayingIndex];
        if (prevItem) {
          prevItem.isPlaying = false;
          this.animateBlur(this.currentPlayingIndex, 10);
          this.fadeAudio(prevItem.audio, false, () => prevItem.audio.pause()); // fade out + pause
        }
      }

      if (item.isPlaying) {
        this.animateBlur(index, 10);
        item.isPlaying = false;
        this.currentPlayingIndex = null;
        this.fadeAudio(item.audio, false, () => item.audio.pause());
      } else {
        item.audio.currentTime = 0;
        item.audio.play();
        this.animateBlur(index, 0);
        item.isPlaying = true;
        this.currentPlayingIndex = index;
        this.fadeAudio(item.audio, true);
      }
    },

    animateBlur(index, targetBlur) {
      const item = this.items[index];
      const duration = 800;
      const startBlur = item.blur;
      const startTime = performance.now();

      const step = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        item.blur = startBlur + (targetBlur - startBlur) * progress;
        if (progress < 1) requestAnimationFrame(step);
        else item.blur = targetBlur;
      };

      requestAnimationFrame(step);
    },

    fadeAudio(audioObj, fadeIn = true, callback = null) {
      // cria uma chave única pro áudio
      if (!audioObj._fadeInterval) audioObj._fadeInterval = null;

      if (audioObj._fadeInterval) clearInterval(audioObj._fadeInterval);
      const step = 0.05;
      audioObj._fadeInterval = setInterval(() => {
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
    },
  },
});

Vue.component("card", {
  template: `
    <div class="card-wrap"
      @mousemove="handleMouseMove"
      @mouseenter="handleMouseEnter"
      @mouseleave="handleMouseLeave"
      ref="card">
      <div class="card" :style="cardStyle">
        <div class="card-bg" :style="[cardBgTransform, cardBgImage]"></div>
        <div class="card-info">
          <slot name="header"></slot>
          <slot name="content"></slot>
        </div>
      </div>
    </div>`,
  mounted() {
    this.$nextTick(() => {
      this.width = this.$refs.card.offsetWidth;
      this.height = this.$refs.card.offsetHeight;
    });
    window.addEventListener("resize", this.updateSize);
  },
  beforeDestroy() {
    window.removeEventListener("resize", this.updateSize);
  },
  props: ["dataImage"],
  data: () => ({
    width: 0,
    height: 0,
    mouseX: 0,
    mouseY: 0,
    mouseLeaveDelay: null,
  }),
  computed: {
    mousePX() {
      return this.width ? this.mouseX / this.width : 0;
    },
    mousePY() {
      return this.height ? this.mouseY / this.height : 0;
    },
    cardStyle() {
      const rX = this.mousePX * 30;
      const rY = this.mousePY * -30;
      return { transform: `rotateY(${rX}deg) rotateX(${rY}deg)` };
    },
    cardBgTransform() {
      const tX = this.mousePX * -40;
      const tY = this.mousePY * -40;
      return { transform: `translateX(${tX}px) translateY(${tY}px)` };
    },
    cardBgImage() {
      return { backgroundImage: `url(${this.dataImage})` };
    },
  },
  methods: {
    updateSize() {
      if (this.$refs.card) {
        this.width = this.$refs.card.offsetWidth;
        this.height = this.$refs.card.offsetHeight;
      }
    },
    handleMouseMove(e) {
      this.mouseX = e.pageX - this.$refs.card.offsetLeft - this.width / 2;
      this.mouseY = e.pageY - this.$refs.card.offsetTop - this.height / 2;
    },
    handleMouseEnter() {
      clearTimeout(this.mouseLeaveDelay);
    },
    handleMouseLeave() {
      this.mouseLeaveDelay = setTimeout(() => {
        this.mouseX = 0;
        this.mouseY = 0;
      }, 1000);
    },
  },
});

new Vue({
  el: "#app",
  template: `
  
    <div class="container">
      <custom-slider></custom-slider>
      <timeline-carousel></timeline-carousel>  
      
      <card :data-image="'../src/imgs/pai1.png'">
        <h1 slot="header">Pai</h1>
        <p slot="content">Nós te amamos muito pai, não pense que por causa de algumas intrigas o nosso amor por você vai diminuir. Você é o melhor pai que poderíamos desejar.</p>
      </card>

      <card :data-image="'../src/imgs/mae1R.jpg'">
        <h1 slot="header">Mãe</h1>
        <p slot="content">Mãe, você até em momentos difíceis nunca se abalou continuamente, sempre ficou forte e seguiu em frente, nos apoiando nos momentos bons, nos difíceis, não dá pra pedir uma mãe melhor que essa.</p>
      </card>

      <card :data-image="'../src/imgs/pai2.jpeg'">
        <h1 slot="header">Niltinho</h1>
        <p slot="content">Só um Niltinho pra alegrar o dia da nossa família, sérios nos momentos certos, exagerado do seu jeitinho, mas sempre buscando uma risada na nossa casa.</p>
      </card>

      <card :data-image="'../src/imgs/mae2.jpeg'">
        <h1 slot="header">Noizinha</h1>
        <p slot="content">Noizinha do céu, como a gente te ama porque você sempre nos ajuda em casa, fazendo todo o trabalho pesado, nos ajudou durante toda nossa vida, desde os momentos difíceis da escola até um problema entre o amor de vocês dois.</p>
      </card>
      
      <div class="button-container">
        <button onclick="window.location.href='birthday.html'" class="birthday-btn">
          🎉 Feliz Aniversário!
        </button>
      </div>
    </div>`,
});
