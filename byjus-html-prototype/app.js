const screenButtons = document.querySelectorAll('[data-open-screen]');
const screens = document.querySelectorAll('.screen');
const segmentButtons = document.querySelectorAll('.segment');
const tabContents = document.querySelectorAll('.tab-content');
const tabSummary = document.getElementById('tab-summary');
const accordionHeads = document.querySelectorAll('.accordion-head');
const otpForm = document.getElementById('otp-form');
const mobileInput = document.getElementById('mobile-number');
const formMessage = document.getElementById('form-message');
const dots = document.querySelectorAll('.dot');
const slides = document.querySelectorAll('.slide');
const bottomItems = document.querySelectorAll('.bottom-item');
const subjectCards = document.querySelectorAll('.subject-card');

const tabMeta = {
  library: '7 chapters, 32 journeys',
  personalised: 'Custom recommendations ready when you are'
};

function setActiveScreen(name) {
  screens.forEach(screen => {
    screen.classList.toggle('active', screen.id === `screen-${name}`);
  });
}

screenButtons.forEach(button => {
  button.addEventListener('click', () => setActiveScreen(button.dataset.openScreen));
});

segmentButtons.forEach(button => {
  button.addEventListener('click', () => {
    const tab = button.dataset.tab;

    segmentButtons.forEach(btn => btn.classList.toggle('active', btn === button));
    tabContents.forEach(panel => panel.classList.toggle('active', panel.id === `tab-${tab}`));

    if (tabSummary) {
      tabSummary.textContent = tabMeta[tab] || '';
    }
  });
});

accordionHeads.forEach(head => {
  head.addEventListener('click', () => {
    head.parentElement.classList.toggle('open');
  });
});

function formatPhoneNumber(value) {
  const digits = value.replace(/\D/g, '').slice(0, 10);
  const parts = [];
  if (digits.length > 0) parts.push(digits.slice(0, 3));
  if (digits.length > 3) parts.push(digits.slice(3, 6));
  if (digits.length > 6) parts.push(digits.slice(6, 10));
  return parts.join('-');
}

if (mobileInput) {
  mobileInput.addEventListener('input', e => {
    e.target.value = formatPhoneNumber(e.target.value);
  });
}

if (otpForm) {
  otpForm.addEventListener('submit', e => {
    e.preventDefault();
    const digits = mobileInput.value.replace(/\D/g, '');

    if (digits.length !== 10) {
      formMessage.textContent = 'Enter a valid 10-digit mobile number.';
      return;
    }

    formMessage.textContent = `Demo OTP sent to +91 ${mobileInput.value}`;
    setActiveScreen('home');
  });
}

function setSlide(index) {
  slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
  dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
}

dots.forEach(dot => {
  dot.addEventListener('click', () => setSlide(Number(dot.dataset.slide)));
});

let autoSlide = 0;
setInterval(() => {
  autoSlide = (autoSlide + 1) % slides.length;
  setSlide(autoSlide);
}, 3500);

bottomItems.forEach(item => {
  item.addEventListener('click', () => {
    bottomItems.forEach(btn => btn.classList.remove('active'));
    item.classList.add('active');
  });
});

subjectCards.forEach(card => {
  card.addEventListener('click', () => {
    const label = card.querySelector('small')?.textContent?.trim() || 'Subject';
    if (label.toLowerCase() === 'geography') {
      setActiveScreen('library');
    } else {
      alert(`${label} clicked. You can connect this to a new HTML section, modal, or separate page.`);
    }
  });
});