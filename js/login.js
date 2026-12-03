const toggleButtons = document.querySelectorAll('.toggle-password');

toggleButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    const input = document.getElementById(button.dataset.target);

    if (input.type === 'password') {
      input.type = 'text';
      button.textContent = 'Fshih';
    } else {
      input.type = 'password';
      button.textContent = 'Shfaq';
    }
  });
});

function showMessage(form, text, type) {
  const message = form.querySelector('.form-message');
  message.textContent = text;
  message.className = 'form-message ' + type;
}

const loginForm = document.getElementById('login-form');

if (loginForm) {
  loginForm.addEventListener('submit', function (event) {
    event.preventDefault();
    showMessage(loginForm, 'U kyçët me sukses.', 'success');
    document.getElementById('email').value = '';
    document.getElementById('password').value = '';
  });
}
