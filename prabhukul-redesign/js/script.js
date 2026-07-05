/* ============================================================
   PRABHUKUL — INTERACTIONS
   3D tilt, scroll reveal, particles, nav, FAQ accordion
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- Preloader ---------- */
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('done'), 400);
  });
  // fallback in case load event is slow/blocked
  setTimeout(() => preloader && preloader.classList.add('done'), 2500);

  /* ---------- Sticky header shadow ---------- */
  const header = document.getElementById('siteHeader');
  const backToTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY > 40;
    header.classList.toggle('scrolled', scrolled);
    backToTop.classList.toggle('show', window.scrollY > 500);
  });
  backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---------- Mobile nav ---------- */
  const navToggle = document.getElementById('navToggle');
  const mainNav = document.getElementById('mainNav');
  navToggle.addEventListener('click', () => mainNav.classList.toggle('open'));
  mainNav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mainNav.classList.remove('open')));

  /* ---------- 3D Tilt effect (the "same pictures, 3D look, movement") ---------- */
  const MAX_TILT = 10; // degrees
  const tiltEls = document.querySelectorAll('[data-tilt]');

  tiltEls.forEach(el => {
    let bounds;

    const enter = () => { bounds = el.getBoundingClientRect(); };

    const move = (e) => {
      if (!bounds) bounds = el.getBoundingClientRect();
      const x = (e.clientX ?? (e.touches && e.touches[0].clientX)) - bounds.left;
      const y = (e.clientY ?? (e.touches && e.touches[0].clientY)) - bounds.top;
      const px = x / bounds.width;   // 0 -> 1
      const py = y / bounds.height;  // 0 -> 1
      const rotateY = (px - 0.5) * (MAX_TILT * 2);
      const rotateX = (0.5 - py) * (MAX_TILT * 2);
      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03,1.03,1.03)`;

      const shine = el.querySelector('.tilt-shine');
      if (shine) shine.style.background = `radial-gradient(circle at ${px*100}% ${py*100}%, rgba(255,255,255,.45), transparent 55%)`;
    };

    const leave = () => {
      el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
      const shine = el.querySelector('.tilt-shine');
      if (shine) shine.style.background = '';
    };

    el.addEventListener('mouseenter', enter);
    el.addEventListener('mousemove', move);
    el.addEventListener('mouseleave', leave);
    // Lightweight touch support: tilt based on touch position, reset on end
    el.addEventListener('touchstart', enter, { passive: true });
    el.addEventListener('touchmove', move, { passive: true });
    el.addEventListener('touchend', leave);
  });

  /* ---------- Scroll reveal ---------- */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  /* ---------- Floating hero particles (turmeric dust) ---------- */
  const particleHost = document.getElementById('heroParticles');
  if (particleHost) {
    const count = window.innerWidth < 700 ? 12 : 24;
    for (let i = 0; i < count; i++) {
      const p = document.createElement('span');
      const size = 4 + Math.random() * 8;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      p.style.left = `${Math.random() * 100}%`;
      p.style.bottom = `-${Math.random() * 20}px`;
      p.style.animationDuration = `${8 + Math.random() * 10}s`;
      p.style.animationDelay = `${Math.random() * 8}s`;
      particleHost.appendChild(p);
    }
  }

  /* ---------- FAQ accordion ---------- */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(open => open.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  /* ---------- Smooth anchor scroll offset for sticky header ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const id = link.getAttribute('href');
      if (id.length > 1) {
        const target = document.querySelector(id);
        if (target) {
          e.preventDefault();
          const y = target.getBoundingClientRect().top + window.scrollY - 90;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
    });
  });

});
