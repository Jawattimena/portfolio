const aboutSlider = new Swiper('.about-swiper', {
  slidesPerView: 1,
  spaceBetween: 15,
  grabCursor: true,
  breakpoints: {
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
  },
});
