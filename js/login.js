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
  const emailRegex = /^([A-Za-z0-9_\-.])+@([A-Za-z0-9_\-.])+\.([A-Za-z]{2,4})$/;
  return emailRegex.test(email.toLowerCase());
}

const telefoniValid = (telefoni) => {
  const regex = /^0\d{2}[ -]?\d{3}[ -]?\d{3}$/;
  return regex.test(telefoni);
};

const validoRegjistrimin = (ngjarja) => {
  ngjarja.preventDefault();

  const formaRegjistrimit = document.getElementById('formaRegjistrimit');
  const emri = document.getElementById('emri');
  const mbiemri = document.getElementById('mbiemri');
  const email = document.getElementById('email');
  const telefoni = document.getElementById('telefoni');
  const qyteti = document.getElementById('qyteti');
  const fjalekalimi = document.getElementById('fjalekalimi');
  const konfirmoFjalekalimin = document.getElementById('konfirmoFjalekalimin');
  const kushtet = document.getElementById('kushtet');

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

  if (fjalekalimi.value === '') {
    showMessage(formaRegjistrimit, 'Ju lutem shkruani fjalëkalimin.', 'error');
    fjalekalimi.focus();
    return false;
  }

  if (fjalekalimi.value.length < 6) {
    showMessage(formaRegjistrimit, 'Fjalëkalimi duhet të ketë së paku 6 karaktere.', 'error');
    fjalekalimi.focus();
    return false;
  }

  if (fjalekalimi.value !== konfirmoFjalekalimin.value) {
    showMessage(formaRegjistrimit, 'Fjalëkalimet nuk përputhen.', 'error');
    konfirmoFjalekalimin.focus();
    return false;
  }

  if (!kushtet.checked) {
    showMessage(formaRegjistrimit, 'Ju lutem pranoni kushtet e përdorimit.', 'error');
    kushtet.focus();
    return false;
  }

  showMessage(formaRegjistrimit, 'Regjistrimi u krye me sukses.', 'success');
  formaRegjistrimit.reset();
  return true;
};

const btnRegjistrohu = document.getElementById('btnRegjistrohu');

if (btnRegjistrohu) {
  btnRegjistrohu.addEventListener('click', validoRegjistrimin);
}
