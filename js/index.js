document.addEventListener('DOMContentLoaded', function () {
  const homePhotoSlider = new Swiper('.swiper.photo', {
    slidesPerView: 1,
    grabCursor: true,
    centeredSlides: true,
    scrollbar: {
      el: '.swiper-scrollbar',
      dragSize: 30,
      draggable: true,
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      },
    },
    on: {
      slideChange: function () {
        // Update the active slide number
        document.querySelector('.photo .active-slide').textContent = this.realIndex + 1;
      }
    }
  });

  const homeDesignSlider = new Swiper('.swiper.design', {
    slidesPerView: 1,
    grabCursor: true,
    centeredSlides: true,
    scrollbar: {
      el: '.swiper-scrollbar',
      dragSize: 30,
      draggable: true,
    },
    breakpoints: {
      768: {
        slidesPerView: 2,
      },
    },
    on: {
      slideChange: function () {
        // Update the active slide number
        document.querySelector('.design .active-slide').textContent = this.realIndex + 1;
      }
    }
  });
});

function openVenster() {
  const popup = window.open(
    '/projecten/basiswebsite/ikea.html',
    'MijnVenster',
    'width=414,height=896,left=100,top=100,resizable=yes'
  );
  
  // Optioneel: focus op het nieuwe venster
  if (popup) popup.focus();
}

