/* =====================================================
   PORTFOLIO JHONATAN OLIVEIRA — script.js
   ===================================================== */

/* ----- Animar skill bars ao entrar na tela ----- */
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bars = entry.target.querySelectorAll('.skill-bar-fill');
      bars.forEach(bar => {
        const targetWidth = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
          bar.style.width = targetWidth;
        }, 100);
      });
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.skill-panel').forEach(el => skillObserver.observe(el));

/* ----- Efeito glitch no nome ao passar o mouse ----- */
document.querySelectorAll('.hero-name').forEach(el => {
  el.addEventListener('mouseenter', () => {
    el.style.animation = 'none';
    setTimeout(() => { el.style.animation = ''; }, 50);
  });
});

/* ----- Highlight do link ativo no nav ao scrollar ----- */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}`
      ? 'var(--cyan)'
      : '';
  });
});
