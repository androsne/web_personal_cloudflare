(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Menú móvil responsive
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  const closeMenu = () => {
    if (!mainNav || !menuToggle) return;
    mainNav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  };

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  /* ------------------------------------------------------------------------
     2. Estado del header y enlace activo al hacer scroll
     ------------------------------------------------------------------------ */
  const header = document.getElementById('header');
  const sections = document.querySelectorAll('main section[id], #explorar');

  const onScroll = () => {
    if (header) {
      header.classList.toggle('scrolled', window.scrollY > 24);
    }

    const scrollPos = window.scrollY + 180;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);

      if (link) {
        link.classList.toggle('active', scrollPos >= top && scrollPos < top + height);
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     3. Parallax sutil en el fondo del Hero (respeta reduced-motion)
     ------------------------------------------------------------------------ */
  const heroBackdrop = document.getElementById('hero-backdrop');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (heroBackdrop && !prefersReducedMotion) {
    window.addEventListener(
      'mousemove',
      (event) => {
        const x = (event.clientX / window.innerWidth - 0.5) * -14;
        const y = (event.clientY / window.innerHeight - 0.5) * -10;
        heroBackdrop.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.03)`;
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     4. Filtro interactivo de proyectos
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      projectCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  /* ------------------------------------------------------------------------
     5. Animación reveal con IntersectionObserver
     ------------------------------------------------------------------------ */
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('visible'));
  }

  /* ------------------------------------------------------------------------
     6. Copiar correo electrónico al portapapeles
     ------------------------------------------------------------------------ */
  const copyBtn = document.getElementById('copy-email');
  const emailEl = document.getElementById('email-address');

  if (copyBtn && emailEl) {
    copyBtn.addEventListener('click', async () => {
      const email = emailEl.textContent.trim();
      try {
        await navigator.clipboard.writeText(email);
        const original = copyBtn.textContent;
        copyBtn.textContent = '¡COPIADO!';
        setTimeout(() => {
          copyBtn.textContent = original;
        }, 2000);
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Validación del formulario de contacto
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = contactForm.name.value.trim();
      const email = contactForm.email.value.trim();
      const message = contactForm.message.value.trim();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!name || !email || !message) {
        formFeedback.textContent = 'ERR // Completa todos los campos requeridos.';
        formFeedback.className = 'form-feedback error';
        return;
      }

      if (!emailRegex.test(email)) {
        formFeedback.textContent = 'ERR // Introduce un correo electrónico válido.';
        formFeedback.className = 'form-feedback error';
        return;
      }

      formFeedback.textContent = `OK // Transmisión recibida, ${name}. Gracias por conectar.`;
      formFeedback.className = 'form-feedback success';
      contactForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     8. Año dinámico en el footer
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
