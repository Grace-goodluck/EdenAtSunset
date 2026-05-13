/* ===== EDEN @ SUNSET — Main Script ===== */

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initFAQ();
  initGallery();
  initForms();
  setActiveNav();
});

/* ---- Navbar ---- */
function initNavbar() {
  const hamburger = document.querySelector('.hamburger');
  const links     = document.querySelector('.navbar__links');
  if (!hamburger || !links) return;

  hamburger.addEventListener('click', () => {
    links.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', links.classList.contains('open'));
  });

  document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !links.contains(e.target)) {
      links.classList.remove('open');
    }
  });
}

function setActiveNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navbar__links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

/* ---- FAQ accordion ---- */
function initFAQ() {
  document.querySelectorAll('.faq-item__question').forEach(q => {
    q.addEventListener('click', () => {
      const item = q.closest('.faq-item');
      const wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
      if (!wasOpen) item.classList.add('open');
    });
  });
}

/* ---- Gallery lightbox ---- */
function initGallery() {
  const lightbox  = document.querySelector('.lightbox');
  const lbImg     = document.querySelector('.lightbox img');
  const lbClose   = document.querySelector('.lightbox__close');
  if (!lightbox) return;

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const src = item.querySelector('img')?.src || item.dataset.src;
      if (src && lbImg) lbImg.src = src;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLB = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  lbClose?.addEventListener('click', closeLB);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLB(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLB(); });
}

/* ---- Form handling ---- */
function initForms() {
  document.querySelectorAll('form[data-form]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const type = form.dataset.form;
      const messages = {
        reservation: 'Reservation request received! We\'ll confirm within 2 hours.',
        order:       'Order placed successfully! Expected delivery in 35–50 minutes.',
        contact:     'Message sent! We\'ll get back to you within 24 hours.',
        newsletter:  'You\'re subscribed! Welcome to the Eden family.',
      };
      showToast(messages[type] || 'Submitted successfully!');
      form.reset();
    });
  });
}

/* ---- Toast notification ---- */
function showToast(message, duration = 4000) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), duration);
}

/* ---- Smooth scroll for anchor links ---- */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

/* ---- Quantity controls (ordering page) ---- */
document.querySelectorAll('.qty-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = btn.parentElement.querySelector('.qty-input');
    if (!input) return;
    let val = parseInt(input.value) || 0;
    if (btn.dataset.action === 'inc') val++;
    if (btn.dataset.action === 'dec' && val > 0) val--;
    input.value = val;
    updateOrderTotal();
  });
});

function updateOrderTotal() {
  let total = 0;
  document.querySelectorAll('.menu-item').forEach(item => {
    const qty   = parseInt(item.querySelector('.qty-input')?.value) || 0;
    const price = parseFloat(item.dataset.price) || 0;
    total += qty * price;
  });
  const el = document.querySelector('#order-total');
  if (el) el.textContent = '$' + total.toFixed(2);
}

/* ---- Date input: prevent past dates on reservation ---- */
const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
}
