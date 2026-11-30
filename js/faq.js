const faqs = [
  {
    question: 'A duhet rezervim paraprak?',
    answer: 'Po, për konsultat specialistike duhet termin paraprak, me telefon ose përmes formës së kontaktit. Urgjenca pranon pacientë pa rezervim, 24 orë në ditë.'
  },
  {
    question: 'Sa zgjat një konsultë?',
    answer: 'Një konsultë zgjat zakonisht 20 deri në 30 minuta, varësisht nga lloji i kontrollës.'
  },
  {
    question: 'A pranoni sigurime?',
    answer: 'Po, pranojmë sigurime shëndetësore private. Para vizitës, kontrolloni me kompaninë tuaj të sigurimit nëse shërbimi mbulohet.'
  }
];

let current = 0;

const faqQuestion = document.getElementById('faq-question');
const faqAnswer = document.getElementById('faq-answer');

function showFaq() {
  faqQuestion.textContent = faqs[current].question;
  faqAnswer.textContent = faqs[current].answer;
}

document.getElementById('faq-next').addEventListener('click', function () {
  current = (current + 1) % faqs.length;
  showFaq();
});

document.getElementById('faq-prev').addEventListener('click', function () {
  current = (current - 1 + faqs.length) % faqs.length;
  showFaq();
});

showFaq();
