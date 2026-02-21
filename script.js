/* ============================================================
   EIRA ANAND — script.js
   1. Scroll-reveal (IntersectionObserver)
   2. Floating nav pill visibility
   3. Contact form → mailto handler
   4. Lucide icons init
   ============================================================ */

// ── 1. Scroll reveal ──────────────────────────────────────────
const reveals = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target); // fire once
    }
  });
}, { threshold: 0.1 });

reveals.forEach(el => revealObserver.observe(el));


// ── 2. Floating nav pill ──────────────────────────────────────
const navPill = document.querySelector('.nav-pill');

window.addEventListener('scroll', () => {
  navPill.classList.toggle('visible', window.scrollY > 200);
}, { passive: true });


// ── 3. Contact form → mailto ──────────────────────────────────
const EIRA_EMAIL = 'lovueira@gmail.com';

const contactForm   = document.getElementById('contact-form');
const formSuccess   = document.getElementById('form-success');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name    = document.getElementById('name').value.trim();
  const replyTo = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  const subject = encodeURIComponent(`Hi Eira, from ${name}`);
  const body    = encodeURIComponent(
    `Hi Eira,\n\n${message}\n\n—\nFrom: ${name}\nReply to: ${replyTo}`
  );

  window.location.href = `mailto:${EIRA_EMAIL}?subject=${subject}&body=${body}`;

  // Show confirmation
  contactForm.style.display = 'none';
  formSuccess.classList.remove('hidden');
});


// ── 4. Lucide icons ───────────────────────────────────────────
lucide.createIcons();
