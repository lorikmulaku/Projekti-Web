const CATEGORIES = [
  'Mjekësi familjare',
  'Kardiologji',
  'Pediatri',
  'Dermatologji',
  'Gjinekologji',
  'Ortopedi'
];

// localStorage ruan vetem tekst, prandaj listat i kthejme ne tekst me JSON
function readList(key) {
  const data = localStorage.getItem(key);

  if (data === null) {
    return [];
  }

  return JSON.parse(data);
}

function writeList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

function getDoctors() {
  return readList('doctors');
}

function saveDoctors(list) {
  writeList('doctors', list);
}

function getBookings() {
  return readList('bookings');
}

function saveBookings(list) {
  writeList('bookings', list);
}

function getNextId(list) {
  let maxId = 0;

  for (let i = 0; i < list.length; i++) {
    if (list[i].id > maxId) {
      maxId = list[i].id;
    }
  }

  return maxId + 1;
}

function seedDoctors() {
  if (getDoctors().length > 0) {
    return;
  }

  const doctors = [
    {
      name: 'Dr. Arta Krasniqi',
      category: 'Mjekësi familjare',
      available: true,
      description: 'Kontrolla të përgjithshme dhe referim te specialisti kur nevojitet.'
    },
    {
      name: 'Dr. Besnik Hoxha',
      category: 'Kardiologji',
      available: true,
      description: 'Kontrolla të zemrës, EKG dhe matja e tensionit.'
    },
    {
      name: 'Dr. Drita Berisha',
      category: 'Pediatri',
      available: true,
      description: 'Kontrolla për fëmijët nga lindja deri në moshën 18 vjeç.'
    },
    {
      name: 'Dr. Ilir Gashi',
      category: 'Ortopedi',
      available: false,
      description: 'Trajtimi i dhimbjeve dhe lëndimeve të kockave e nyjeve.'
    },
    {
      name: 'Dr. Vjosa Morina',
      category: 'Dermatologji',
      available: true,
      description: 'Kontrolla të lëkurës dhe të nishaneve, trajtimi i aknes dhe i ekzemës.'
    },
    {
      name: 'Dr. Liridona Shala',
      category: 'Gjinekologji',
      available: true,
      description: 'Kontrolla gjinekologjike dhe përcjellja e shtatzënisë.'
    }
  ];

  for (let i = 0; i < doctors.length; i++) {
    doctors[i].id = i + 1;
  }

  saveDoctors(doctors);
}

seedDoctors();
