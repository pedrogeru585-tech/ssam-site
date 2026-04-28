// ============================================
//   SSAM Korean Steakhouse — script.js
// ============================================
 
// --- Navbar scroll ---
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});
 
// --- Hamburger menu ---
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
hamburger?.addEventListener('click', () => {
  navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
  navLinks.style.flexDirection = 'column';
  navLinks.style.position = 'absolute';
  navLinks.style.top = '100%';
  navLinks.style.left = '0';
  navLinks.style.right = '0';
  navLinks.style.background = 'rgba(10,10,8,0.97)';
  navLinks.style.padding = '2rem';
  navLinks.style.gap = '1.5rem';
  navLinks.style.backdropFilter = 'blur(12px)';
});
 
// Fechar menu ao clicar em link (só no mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 900) {
      navLinks.style.display = 'none';
    }
  });
});
 
// --- Scroll reveal ---
const revealElements = document.querySelectorAll(
  '.sobre-text, .sobre-visual, .card-item, .reservas-text, .reservas-form-wrap, .contato-info, .mapa-wrap, .horarios-card'
);
 
revealElements.forEach(el => el.classList.add('reveal'));
 
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, 80 * i);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
 
revealElements.forEach(el => observer.observe(el));
 
// --- Formulário de reserva ---
const form = document.getElementById('reservaForm');
form?.addEventListener('submit', (e) => {
  e.preventDefault();
 
  const nome = form.querySelector('input[type="text"]').value;
  const tel = form.querySelector('input[type="tel"]').value;
  const data = form.querySelector('input[type="date"]').value;
  const horario = form.querySelector('select').value;
  const pessoas = form.querySelectorAll('select')[1].value;
 
  const msg = encodeURIComponent(
    `Olá! Gostaria de fazer uma reserva:\n\n` +
    `👤 Nome: ${nome}\n` +
    `📅 Data: ${data}\n` +
    `🕐 Horário: ${horario}\n` +
    `👥 Pessoas: ${pessoas}\n\n` +
    `Aguardo confirmação!`
  );
 
  // Abre WhatsApp com a mensagem pré-preenchida
  // Substitua o número abaixo pelo WhatsApp real do restaurante
  window.open(`https://wa.me/5561983133033?text=${msg}`, '_blank');
});
 
// --- Active link no scroll ---
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');
 
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 200) {
      current = section.getAttribute('id');
    }
  });
  navItems.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}`
      ? 'var(--gold)'
      : '';
  });
});
 
// --- Data mínima no input de data (hoje) ---
const dateInput = document.querySelector('input[type="date"]');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.setAttribute('min', today);
}
