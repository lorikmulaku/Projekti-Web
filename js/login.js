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

const emailValid = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

const telefoniValid = (telefoni) => {
  const regex = /^0\d{2}[ -]?\d{3}[ -]?\d{3}$/;
  return regex.test(telefoni);
};

const formaRegjistrimit = document.getElementById('formaRegjistrimit');

if (formaRegjistrimit) {
  const emri = document.getElementById('emri');
  const mbiemri = document.getElementById('mbiemri');
  const email = document.getElementById('email');
  const telefoni = document.getElementById('telefoni');
  const qyteti = document.getElementById('qyteti');
  const fjalekalimi = document.getElementById('fjalekalimi');
  const konfirmoFjalekalimin = document.getElementById('konfirmoFjalekalimin');
  const kushtet = document.getElementById('kushtet');
  const btnRegjistrohu = document.getElementById('btnRegjistrohu');

  const validoRegjistrimin = (ngjarja) => {
    ngjarja.preventDefault();

    if (emri.value.trim() === '') {
      showMessage(formaRegjistrimit, 'Ju lutem shkruani emrin.', 'error');
      emri.focus();
      return false;
    }

    if (mbiemri.value.trim() === '') {
      showMessage(formaRegjistrimit, 'Ju lutem shkruani mbiemrin.', 'error');
      mbiemri.focus();
      return false;
    }

    if (email.value.trim() === '') {
      showMessage(formaRegjistrimit, 'Ju lutem shkruani email-in.', 'error');
      email.focus();
      return false;
    }

    if (!emailValid(email.value.trim())) {
      showMessage(formaRegjistrimit, 'Ju lutem shkruani një email valid.', 'error');
      email.focus();
      return false;
    }

    if (!telefoniValid(telefoni.value.trim())) {
      showMessage(formaRegjistrimit, 'Ju lutem shkruani një numër telefoni valid.', 'error');
      telefoni.focus();
      return false;
    }

    if (qyteti.value === '') {
      showMessage(formaRegjistrimit, 'Ju lutem zgjidhni qytetin.', 'error');
      qyteti.focus();
      return false;
    }

    if (!document.querySelector('input[name="gjinia"]:checked')) {
      showMessage(formaRegjistrimit, 'Ju lutem zgjidhni gjininë.', 'error');
      document.getElementById('femer').focus();
      return false;
    }

    showMessage(formaRegjistrimit, '', '');
    return true;
  };

  btnRegjistrohu.addEventListener('click', validoRegjistrimin);
}
