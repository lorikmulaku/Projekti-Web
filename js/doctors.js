const doctorCards = document.getElementById('doctor-cards');
const categoryFilter = document.getElementById('category-filter');

function createDoctorCard(doctor) {
  const card = document.createElement('article');
  card.className = 'doctor-card';

  const name = document.createElement('h3');
  name.textContent = doctor.name;

  const category = document.createElement('p');
  category.className = 'doctor-category';
  category.textContent = doctor.category;

  // mjeket pa vetine available (te ruajtur me heret) llogariten ne dispozicion
  const neDispozicion = doctor.available !== false;

  const statusi = document.createElement('span');

  if (neDispozicion) {
    statusi.className = 'doctor-status available';
    statusi.textContent = 'Në dispozicion';
  } else {
    statusi.className = 'doctor-status unavailable';
    statusi.textContent = 'Jo në dispozicion';
  }

  const description = document.createElement('p');
  description.textContent = doctor.description;

  const button = document.createElement('button');
  button.className = 'btn';
  button.setAttribute('data-id', doctor.id);
  button.textContent = 'Rezervo konsultë';

  if (!neDispozicion) {
    button.setAttribute('disabled', 'disabled');
  }

  card.appendChild(name);
  card.appendChild(category);
  card.appendChild(statusi);
  card.appendChild(description);
  card.appendChild(button);

  return card;
}

function renderDoctors(category) {
  const doctors = getDoctors();
  let count = 0;

  doctorCards.innerHTML = '';

  for (let i = 0; i < doctors.length; i++) {
    if (category === '' || doctors[i].category === category) {
      doctorCards.appendChild(createDoctorCard(doctors[i]));
      count++;
    }
  }

  if (count === 0) {
    const message = document.createElement('p');
    message.textContent = 'Nuk ka mjekë në këtë kategori.';
    doctorCards.appendChild(message);
  }
}

function addCategoryButtons() {
  for (let i = 0; i < CATEGORIES.length; i++) {
    const item = document.createElement('li');
    const button = document.createElement('button');

    button.className = 'filter-btn';
    button.setAttribute('data-category', CATEGORIES[i]);
    button.textContent = CATEGORIES[i];

    item.appendChild(button);
    categoryFilter.appendChild(item);
  }
}

function setupFilter() {
  const buttons = document.querySelectorAll('.filter-btn');

  for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener('click', function () {
      for (let j = 0; j < buttons.length; j++) {
        buttons[j].className = 'filter-btn';
      }

      buttons[i].className = 'filter-btn active';
      renderDoctors(buttons[i].getAttribute('data-category'));
    });
  }
}

// faqja e sherbimeve dergon kategorine ne adrese, p.sh. doktoret.html?kategoria=Kardiologji
function getCategoryFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const category = params.get('kategoria');

  if (CATEGORIES.indexOf(category) === -1) {
    return '';
  }

  return category;
}

function selectCategory(category) {
  const buttons = document.querySelectorAll('.filter-btn');

  for (let i = 0; i < buttons.length; i++) {
    if (buttons[i].getAttribute('data-category') === category) {
      buttons[i].className = 'filter-btn active';
    } else {
      buttons[i].className = 'filter-btn';
    }
  }

  renderDoctors(category);
}

addCategoryButtons();
setupFilter();
selectCategory(getCategoryFromUrl());
