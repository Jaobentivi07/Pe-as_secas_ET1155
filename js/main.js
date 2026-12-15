// Peças Secas ET155 - pequeno tempero JS

document.addEventListener('DOMContentLoaded', () => {
  // Suaviza o scroll nos links de âncora
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Pequeno easter egg no logo
 // Pequeno easter egg no logo
const logo = document.querySelector('.logo');

if (logo) {
    let clicks = 0;

    logo.addEventListener('click', (e) => {

        const isHome = window.location.pathname.endsWith('index.html') ||
                       window.location.pathname.endsWith('/');

        if (isHome) {
            e.preventDefault();

            clicks++;

            if (clicks >= 5) {
                alert('SECO SECO SECO\n\nVocê clicou demais no logo.\nIsso é gap de clique.');
                clicks = 0;
            }
        }
    });
}

  // Marca o link ativo conforme a seção (opcional, simples)
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav a[href^="#"]');

  function onScroll() {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (window.scrollY >= sectionTop - 120) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll);
});
