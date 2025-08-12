const swiper1 = new Swiper('#swiper1', {
  loop: true,
  spaceBetween: 20,
  slidesPerView: 1,
  speed: 2000,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  breakpoints: {
    640: {
      slidesPerView: 1,
    },
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 4,
    },
  },
});
swiper1.el.addEventListener("mouseenter", () => {
  swiper1.autoplay.stop();
});

// Resume autoplay on mouse leave
swiper1.el.addEventListener("mouseleave", () => {
  swiper1.autoplay.start();
});


const swiper2 = new Swiper('#swiper2', {
  loop: true,
  spaceBetween: 20,
  slidesPerView: 3,
  speed: 3000,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },
  breakpoints: {
    640: {
      slidesPerView: 3,
    },
    768: {
      slidesPerView: 5,
    },
    1024: {
      slidesPerView: 7,
    },
    1280: {
      slidesPerView: 7,
    },
  },

});

swiper2.el.addEventListener("mouseenter", () => {
  swiper2.autoplay.stop();
});

// Resume autoplay on mouse leave
swiper2.el.addEventListener("mouseleave", () => {
  swiper2.autoplay.start();
});
const swiper3 = new Swiper('#swiper3', {
  loop: true,
  spaceBetween: 20,
  slidesPerView: 1,
  speed: 3000,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
    pauseOnMouseEnter: true // we'll handle pause manually
  }
});

document.getElementById('btn-prev').addEventListener('click', () => {
  console.log(swiper2);
  swiper2.slidePrev();
});

document.getElementById('btn-next').addEventListener('click', () => {
  console.log(swiper2);
  swiper2.slideNext();
});