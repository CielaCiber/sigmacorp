// ============================================
//  SIGMACORP — Scripts principales
// ============================================

// Resalta el enlace de nav activo según la sección visible
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 100) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + current
      ? 'var(--gold)'
      : '';
  });
});

// Feedback visual al enviar el formulario de contacto
document.querySelector('.form-submit').addEventListener('click', function () {
  this.textContent = '✓ Mensaje enviado';
  this.style.background = '#3a6b3a';
  setTimeout(() => {
    this.textContent = 'Enviar Consulta →';
    this.style.background = '';
  }, 3000);
});
