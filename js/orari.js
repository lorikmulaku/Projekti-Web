// thekson diten e sotme ne secilen karte te orarit
const ditaSot = new Date().getDay();
const rreshtatSot = document.querySelectorAll('.week-list li[data-dita="' + ditaSot + '"]');

for (let i = 0; i < rreshtatSot.length; i++) {
  rreshtatSot[i].classList.add('today');

  const etiketa = document.createElement('span');
  etiketa.className = 'today-label';
  etiketa.textContent = 'Sot';
  rreshtatSot[i].firstElementChild.appendChild(etiketa);
}
