const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;

function showSlide(index) {
  if (index >= slides.length) {
    index = 0;
  }

  if (index < 0) {
    index = slides.length - 1;
  }

  for (let i = 0; i < slides.length; i++) {
    slides[i].className = 'slide';
    dots[i].className = 'dot';
  }

  slides[index].className = 'slide active';
  dots[index].className = 'dot active';
  currentSlide = index;
}

document.querySelector('.slider-next').addEventListener('click', function () {
  showSlide(currentSlide + 1);
});

document.querySelector('.slider-prev').addEventListener('click', function () {
  showSlide(currentSlide - 1);
});

for (let i = 0; i < dots.length; i++) {
  dots[i].addEventListener('click', function () {
    showSlide(i);
  });
}
