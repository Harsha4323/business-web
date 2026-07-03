document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".cf-slide");
  let current = 0;

  function updateSlides() {
    slides.forEach(slide => {
      slide.classList.remove("active", "prev", "next");
    });

    slides[current].classList.add("active");

    const prev = (current - 1 + slides.length) % slides.length;
    const next = (current + 1) % slides.length;

    slides[prev].classList.add("prev");
    slides[next].classList.add("next");
  }

  window.nextSlide = function () {
    current = (current + 1) % slides.length;
    updateSlides();
  };

  window.prevSlide = function () {
    current = (current - 1 + slides.length) % slides.length;
    updateSlides();
  };

  updateSlides();
  setInterval(window.nextSlide, 5000);
});

  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('show');
  });
