/* =========================
   TOKAJ PROJECT - SCRIPT.JS
   interaktivita (dark mode + toast + validácia)
   ========================= */

// =========================
// DARK MODE TOGGLE (BUTTON)
// =========================
// Ovládanie cez tlačidlo #darkToggle

const body = document.body;
const darkBtn = document.getElementById('darkToggle');

function setDarkMode(enabled) {
  if (enabled) {
    body.classList.add('dark-mode');
    localStorage.setItem('darkMode', '1');
    if (darkBtn) darkBtn.innerText = '☀️ Light mode';
  } else {
    body.classList.remove('dark-mode');
    localStorage.setItem('darkMode', '0');
    if (darkBtn) darkBtn.innerText = '🌙 Dark mode';
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('darkMode');
  setDarkMode(saved === '1');
});

if (darkBtn) {
  darkBtn.addEventListener('click', () => {
    const isDark = body.classList.contains('dark-mode');
    setDarkMode(!isDark);
  });
}

// =========================
// CONTACT FORM + BOOTSTRAP TOAST
// =========================
const form = document.getElementById('contactForm');
const toastEl = document.getElementById('successToast');

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let valid = true;
    const inputs = form.querySelectorAll('input, textarea, select');

    inputs.forEach(input => {
      if (!input.checkValidity()) {
        input.classList.add('is-invalid');
        valid = false;
      } else {
        input.classList.remove('is-invalid');
        input.classList.add('is-valid');
      }
    });

    if (!valid) return;

    form.reset();
    inputs.forEach(i => i.classList.remove('is-valid'));

    const toast = new bootstrap.Toast(toastEl);
    toast.show();
  });
}

// =========================
// NAVBAR SHADOW ON SCROLL
// =========================
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('shadow');
  } else {
    navbar.classList.remove('shadow');
  }
});

// =========================
// CONSOLE EASTER EGG
// =========================
console.log('%cTokaj projekt beží 🚀', 'color: #c89b3c; font-size: 16px; font-weight: bold;');
