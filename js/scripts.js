// Menu toggle simple
const menuBtn = document.getElementById('menuBtn');
menuBtn && menuBtn.addEventListener('click', () => {
  const navLinks = document.querySelectorAll('.nav a');
  navLinks.forEach(a => {
    a.style.display = a.style.display === 'inline-block' ? 'none' : 'inline-block';
  });
});

// Theme toggle (dark/light)
const themeToggle = document.getElementById('themeToggle');
const root = document.documentElement;
const savedTheme = localStorage.getItem('theme');
if (savedTheme) root.setAttribute('data-theme', savedTheme);
themeToggle && themeToggle.addEventListener('click', () => {
  const isDark = root.getAttribute('data-theme') === 'dark';
  root.setAttribute('data-theme', isDark ? 'light' : 'dark');
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
});

// Scroll reveal (observer)
document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('inview');
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.section-title, .hero-left').forEach(el => {
    if (el) { observer.observe(el); el.classList.add('reveal'); }
  });

  // Observe cards after they are rendered
  const gridObserver = new MutationObserver(() => {
    document.querySelectorAll('.card').forEach(el => {
      if (!el.classList.contains('observed')) {
        observer.observe(el);
        el.classList.add('reveal','observed');
      }
    });
  });
  gridObserver.observe(document.getElementById('projectsGrid'), { childList: true });
});

// Proyectos estáticos (tus 3 proyectos)
const proyectos = [
  {
    id: "gym",
    title: "Gestión de Empleados y Acceso — GymProjects",
    desc: "Interfaz Angular para administrar empleados, roles y control de accesos; comunica con backend Spring Boot.",
    img: "assets/img/proyecto1.png",
    tags: ["Angular","Java","Spring Boot","MySQL"],
    url: "https://github.com/Sistemas22021/GymProjects/tree/feature/rojo-gestionempleados-frontend"
  },
  {
    id: "grafos",
    title: "Grafos en Racket",
    desc: "Implementación y pruebas de estructuras de grafos y algoritmos básicos en Racket.",
    img: "assets/img/proyecto2.png",
    tags: ["Racket","Algoritmos"],
    url: "https://github.com/joseCadenasZapata/proyectos/tree/main/grafo"
  },
  {
    id: "clinica",
    title: "Control de Citas — Clínica",
    desc: "Para reserva y gestión de citas médicas, con validaciones y conexión al backend en Python.",
    img: "assets/img/proyecto3.png",
    tags: ["Python"],
    url: "https://github.com/joseCadenasZapata/proyectos"
  }
];

// Render projects with staggered reveal
const grid = document.getElementById('projectsGrid');
function createCard(p){
  const article = document.createElement('article');
  article.className = 'card project-card';
  article.innerHTML = `
    <img src="${p.img}" alt="${p.title}" class="card-img">
    <div class="card-body">
      <h4 class="card-title">${p.title}</h4>
      <p class="card-excerpt">${p.desc}</p>
      <div class="tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
      <div class="card-links">
        <a class="btn" href="${p.url}" target="_blank" rel="noopener">Repo</a>
      </div>
    </div>
  `;
  return article;
}
function renderProjects(list){
  if(!grid) return;
  grid.innerHTML = '';
  list.forEach((p, i) => {
    const card = createCard(p);
    // initial state for stagger
    card.style.opacity = 0;
    card.style.transform = 'translateY(12px)';
    grid.appendChild(card);
    // staggered reveal
    const delay = i * 120;
    setTimeout(() => {
      card.style.transition = `opacity var(--anim-medium, 380ms) ease, transform var(--anim-medium, 380ms) ease`;
      card.style.opacity = 1;
      card.style.transform = 'none';
    }, delay);
  });
}
renderProjects(proyectos);

// CTA pop on load (one-time subtle animation)
window.addEventListener('load', () => {
  const cta = document.querySelector('.btn-primary');
  if (cta && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    cta.classList.add('animated');
    setTimeout(() => cta.classList.remove('animated'), 8000);
  }
});

// Avatar subtle parallax (respects prefers-reduced-motion)
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const avatar = document.querySelector('.avatar-card');
  window.addEventListener('scroll', () => {
    if (!avatar) return;
    const sc = window.scrollY;
    const offset = Math.min(20, sc * 0.06);
    avatar.style.transform = `translateY(${offset}px)`;
  }, { passive: true });
}
