document.documentElement.classList.add('js');

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile nav
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');

if (toggle && nav) {
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // Close after choosing a link
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) setOpen(false);
  });

  // Close with Escape and return focus to the button
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
}

// Reveal-on-scroll
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

// Timeline: Launch / Growth toggle swaps durations shown in .dur spans
const toggleBtns = document.querySelectorAll('.toggle-btn');
const durs = document.querySelectorAll('.dur');
const showPlan = (plan) => {
  toggleBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.plan === plan)));
  durs.forEach((d) => { d.textContent = d.dataset[plan]; });
};
if (toggleBtns.length) {
  toggleBtns.forEach((b) => b.addEventListener('click', () => showPlan(b.dataset.plan)));
  const pt = document.querySelector('.plan-toggle');
  if (pt) pt.hidden = false;
  showPlan('launch');
}
