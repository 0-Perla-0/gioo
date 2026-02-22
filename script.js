function toggleMenu() {
  const links = document.querySelector('.nav-links');
  links.classList.toggle('open');
}

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.remove('open');
  });
});
window.addEventListener('scroll', () => {
  const header = document.querySelector('header');
  if (window.scrollY > 20) {
    header.style.boxShadow = '0 4px 30px rgba(194,24,91,0.15)';
  } else {
    header.style.boxShadow = '0 2px 20px rgba(194,24,91,0.10)';
  }
});

function enviarForm(e) {
  e.preventDefault();
  const nombre  = document.getElementById('nombre').value;
  const correo  = document.getElementById('correo').value;
  const mensaje = document.getElementById('mensaje').value;

  if (!nombre || !correo || !mensaje) {
    document.getElementById('form-ok').textContent = '⚠️ Por favor llena todos los campos.';
    return;
  }

  document.getElementById('form-ok').textContent = `✅ ¡Gracias ${nombre}! Tu mensaje fue enviado.`;
  e.target.reset();

  setTimeout(() => {
    document.getElementById('form-ok').textContent = '';
  }, 4000);
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.skill-card, .proyecto-card, .info-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
