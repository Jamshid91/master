var result = new Swiper('.slide-result', {
  loop: true,
  slidesPerView: 'auto',
  navigation: {
    nextEl: '.result-next',
    prevEl: '.result-prev',
  }, 
  pagination: {
    el: '.result-pagination',
    clickable: true,
  },
  breakpoints: {
    0: {
      slidesPerView: 1,
      spaceBetween: 15,
    },
    576: {
      slidesPerView: 2,
      spaceBetween: 0,
    },
  },
});

var certificate = new Swiper('.slide-certificate', {
  loop: true,
  slidesPerView: 1,
  spaceBetween: 15,
  navigation: {
    nextEl: '.certificate-next',
    prevEl: '.certificate-prev',
  }, 
  pagination: {
    el: '.certificate-pagination',
    clickable: true,
  },
});