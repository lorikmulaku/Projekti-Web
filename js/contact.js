const contactForm = document.getElementById('contact-form');
const contactMessage = contactForm.querySelector('.form-message');

contactForm.addEventListener('submit', function (event) {
  event.preventDefault();

  contactMessage.textContent = 'Mesazhi u dërgua.';
  contactMessage.className = 'form-message success';

  contactForm.reset();
});
