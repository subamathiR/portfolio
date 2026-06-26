/* ======================================================
   THEME TOGGLE
====================================================== */
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') document.body.classList.add('light-mode');

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('light-mode');
  localStorage.setItem('theme', document.body.classList.contains('light-mode') ? 'light' : 'dark');
});

/* ======================================================
   MOBILE NAV TOGGLE
====================================================== */
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

/* ======================================================
   ACTIVE NAV ON SCROLL
====================================================== */
const sections = document.querySelectorAll('section[id]');

function updateActiveNav() {
  const scrollY = window.scrollY + 100;
  sections.forEach(sec => {
    const top = sec.offsetTop;
    const bottom = top + sec.offsetHeight;
    const id = sec.getAttribute('id');
    const link = document.querySelector(`.nav-link[data-target="${id}"]`);
    if (link) {
      if (scrollY >= top && scrollY < bottom) link.classList.add('active');
      else link.classList.remove('active');
    }
  });
}
window.addEventListener('scroll', updateActiveNav);
updateActiveNav();

/* ======================================================
   TYPED STATUS TEXT
====================================================== */
const phrases = [
  ' Full Stack Developer',
   'UI/UX Design','Data analyst','wed developer'
];
let phraseIndex = 0, charIndex = 0, deleting = false;
const typedEl = document.getElementById('typedStatus');

function typeLoop() {
  const current = phrases[phraseIndex];
  if (!deleting) {
    typedEl.textContent = current.slice(0, ++charIndex);
    if (charIndex === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    typedEl.textContent = current.slice(0, --charIndex);
    if (charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }
  setTimeout(typeLoop, deleting ? 48 : 82);
}
typeLoop();

/* ======================================================
   SCROLL REVEAL
====================================================== */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.12 });
revealEls.forEach(el => revealObserver.observe(el));

/* ======================================================
   SKILL BAR ANIMATION
====================================================== */
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('in-view');
  });
}, { threshold: 0.3 });
document.querySelectorAll('.skill-pill').forEach(el => skillObserver.observe(el));

/* ======================================================
   3D TILT ON GLASS CARDS
====================================================== */
document.querySelectorAll('.glass-card, .project-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    card.style.transform = `rotateX(${y}deg) rotateY(${x}deg) translateZ(6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

/* ======================================================
   CERTIFICATE MODAL
====================================================== */
const certFiles = {
  responsive:  { type: 'image', src: 'responsive web design.jpeg' },
  uiux:        { type: 'image', src: 'website using chatgpt_page-0001.jpg' },
  fullstack:   { type: 'image', src: 'full stack development certificate.png' },
  analytics:   { type: 'image', src: 'data analytics.jpeg' },
  genai:       { type: 'image', src: 'gen ai certificate_page-0001.jpg' },
  gemini:      { type: 'image', src: 'cert-gemini.jpeg' },
  tata:        { type: 'image', src: 'cert-tata.jpeg' },
  internship:  { type: 'image', src: 'internship certification_page-0001.jpg' },
};

const modal      = document.getElementById('certModal');
const modalTitle = document.getElementById('certModalTitle');
const modalImg   = document.getElementById('certModalImg');
const modalPdf   = document.getElementById('certModalPdf');
const modalEmpty = document.getElementById('certModalEmpty');
const modalClose = document.getElementById('certModalClose');

function openCertModal(certKey, label) {
  const cert = certFiles[certKey];
  modalTitle.textContent = label || certKey;

  // reset all
  modalImg.style.display   = 'none';
  modalPdf.style.display   = 'none';
  modalEmpty.style.display = 'none';
  modalImg.src = '';
  modalPdf.src = '';

  if (!cert) {
    modalEmpty.innerHTML = `
      <i class="fa-solid fa-file-circle-xmark"></i>
      <p style="font-size:14px;">Certificate not available yet.</p>
    `;
    modalEmpty.style.display = 'flex';

  } else if (cert.type === 'image') {
    // show loading state
    modalEmpty.innerHTML = `
      <p style="color:var(--muted);font-size:13px;">Loading…</p>
    `;
    modalEmpty.style.display = 'flex';

    const testImg = new Image();
    testImg.onload = () => {
      modalEmpty.style.display = 'none';
      modalImg.src = cert.src;
      modalImg.style.display = 'block';
    };
    testImg.onerror = () => {
      modalEmpty.innerHTML = `
        <i class="fa-solid fa-file-circle-xmark"></i>
        <p style="font-size:14px;">Could not load certificate.<br>
        <span style="font-size:12px;opacity:.6;">Make sure <code style="font-family:var(--ff-mono);background:rgba(185,107,240,0.1);padding:2px 6px;border-radius:4px;color:var(--amber);">${cert.src}</code> exists.</span></p>
      `;
      modalEmpty.style.display = 'flex';
    };
    testImg.src = cert.src;

  } else if (cert.type === 'pdf') {
    modalPdf.src = cert.src;
    modalPdf.style.display = 'block';
  }

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCertModal() {
  modal.classList.remove('open');
  document.body.style.overflow = '';
  modalImg.src = '';
  modalPdf.src = '';
}

document.querySelectorAll('[data-cert]').forEach(btn => {
  btn.addEventListener('click', () => {
    openCertModal(btn.dataset.cert, btn.dataset.label);
  });
});

modalClose.addEventListener('click', closeCertModal);
modal.addEventListener('click', e => { if (e.target === modal) closeCertModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCertModal(); });