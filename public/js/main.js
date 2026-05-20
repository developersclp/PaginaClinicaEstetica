document.addEventListener('DOMContentLoaded', () => {
  // Loader
  const loader = document.getElementById('loader');
  if (loader) {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 1200);
  }

  // Navbar Scroll Effect
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
    });

    // Close menu when clicking link
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileToggle.classList.remove('active');
        navLinks.classList.remove('active');
      });
    });
  }

  // Scroll Reveal Animation
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  
  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    reveals.forEach(el => {
      const elementTop = el.getBoundingClientRect().top;
      const elementVisible = 100; // threshold
      
      if (elementTop < windowHeight - elementVisible) {
        el.classList.add('visible');
      }
    });
  };

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Run once on load

  // Counter Animation for Stats
  const stats = document.querySelectorAll('.stat-number');
  const speed = 200;

  const animateCounters = () => {
    stats.forEach(counter => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText.replace('+', '').replace('%', '');
      const increment = target / speed;

      const updateCount = () => {
        const current = +counter.innerText.replace('+', '').replace('%', '');
        if (current < target) {
          const nextVal = Math.ceil(current + increment);
          if (counter.innerText.includes('%')) {
            counter.innerText = (nextVal > target ? target : nextVal) + '%';
          } else {
            counter.innerText = '+' + (nextVal > target ? target : nextVal);
          }
          setTimeout(updateCount, 1);
        } else {
          if (counter.innerText.includes('%')) {
            counter.innerText = target + '%';
          } else {
            counter.innerText = '+' + target;
          }
        }
      };
      updateCount();
    });
  };

  // Trigger counters when scrolled to Stats section
  const statsSection = document.getElementById('stats');
  if (statsSection) {
    let animated = false;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
          animateCounters();
          animated = true;
        }
      });
    }, { threshold: 0.5 });
    observer.observe(statsSection);
  }

  // Form Submission Mock with elegant alert
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('.form-submit');
      const originalText = submitBtn.innerText;
      
      submitBtn.innerText = 'Enviando...';
      submitBtn.disabled = true;

      // Simulate sending
      setTimeout(() => {
        // Show elegant custom modal or toast
        alert('✨ Agendamento pré-solicitado com sucesso! Entraremos em contato via WhatsApp nas próximas 24 horas para confirmar.');
        contactForm.reset();
        submitBtn.innerText = originalText;
        submitBtn.disabled = false;
      }, 1500);
    });
  }
});
