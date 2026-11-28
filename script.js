/* script.js - Interactive features for Adarsh Kumar premium portfolio */

const INTRO_ENABLED = true;
const INTRO_DURATION = 3500;

document.addEventListener('DOMContentLoaded', () => {
  
  /* ---------- Intro Screen ---------- */
  const introScreen = document.getElementById('intro-screen');
  const introGif = document.getElementById('intro-gif');
  
  const skipIntro = () => {
    if (introScreen) {
      introScreen.style.opacity = '0';
      setTimeout(() => {
        introScreen.remove();
        document.body.style.overflow = '';
      }, 500);
    }
  };

  if (introScreen && introGif) {
    const hasSeenIntro = sessionStorage.getItem('hasSeenIntro');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!INTRO_ENABLED || hasSeenIntro || prefersReducedMotion) {
      skipIntro();
    } else {
      document.body.style.overflow = 'hidden';
      
      introGif.onerror = skipIntro;

      if (introGif.complete) {
        setTimeout(() => introScreen.classList.add('play'), 100);
      } else {
        introGif.onload = () => {
          setTimeout(() => introScreen.classList.add('play'), 100);
        };
      }

      setTimeout(() => {
        skipIntro();
        sessionStorage.setItem('hasSeenIntro', 'true');
      }, INTRO_DURATION);
    }
  }

  /* ---------- Theme Toggle ---------- */
  const themeToggle = document.getElementById('themeToggle');
  
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }

  /* ---------- Hamburger Menu ---------- */
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('active');
      hamburger.setAttribute('aria-expanded', String(isOpen));
      document.body.classList.toggle('nav-open', isOpen);
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('nav-open');
      });
    });
  }

  /* ---------- Navbar Scroll & Active State ---------- */
  const navbar = document.getElementById('navbar');
  const sections = document.querySelectorAll('section[id]');
  const navItems = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Navbar shadow
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link highlight
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollY >= (sectionTop - sectionHeight / 3)) {
        current = section.getAttribute('id');
      }
    });

    navItems.forEach(item => {
      item.classList.remove('active');
      if (item.getAttribute('href').substring(1) === current) {
        item.classList.add('active');
      }
    });
  });

  /* ---------- Scroll Reveal Animations ---------- */
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  
  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Trigger specific sub-animations
        if (entry.target.classList.contains('stat-card')) {
          animateCounter(entry.target.querySelector('.counter'));
        }
        if (entry.target.classList.contains('skill-card')) {
          animateSkillBar(entry.target.querySelector('.skill-bar-fill'));
        }
        
        observer.unobserve(entry.target);
      }
    });
  }, revealOptions);

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });

  /* ---------- Number Counters ---------- */
  function animateCounter(counter) {
    if (!counter) return;
    const target = +counter.getAttribute('data-target');
    const duration = 2000;
    let start = 0;
    const stepTime = 16;
    const step = Math.ceil(target / (duration / stepTime));
    
    const update = () => {
      start += step;
      if (start >= target) {
        counter.textContent = target;
      } else {
        counter.textContent = start;
        requestAnimationFrame(update);
      }
    };
    update();
  }

  /* ---------- Skill Bars ---------- */
  function animateSkillBar(bar) {
    if (!bar) return;
    const width = bar.getAttribute('data-width');
    bar.style.width = width;
  }

  /* ---------- Gallery Lightbox ---------- */
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  if (galleryItems.length > 0) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = '<button class="lightbox-close">&times;</button><img src="" alt="Lightbox image">';
    document.body.appendChild(lightbox);
    
    const lightboxImg = lightbox.querySelector('img');
    const closeBtn = lightbox.querySelector('.lightbox-close');

    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const imgSrc = item.querySelector('img').getAttribute('src');
        lightboxImg.setAttribute('src', imgSrc);
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      });
    });

    const closeLightbox = () => {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
      setTimeout(() => { lightboxImg.setAttribute('src', ''); }, 300);
    };

    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
      }
    });
  }

  /* ---------- Hero Canvas Particles (Optional/Subtle) ---------- */
  const heroCanvas = document.getElementById('hero-canvas');
  if (heroCanvas) {
    const ctx = heroCanvas.getContext('2d');
    let particles = [];
    
    const canvasResize = () => {
      heroCanvas.width = heroCanvas.parentElement.clientWidth;
      heroCanvas.height = heroCanvas.parentElement.clientHeight;
    };
    canvasResize();
    window.addEventListener('resize', canvasResize);
    
    class Particle {
      constructor() { this.reset(); }
      reset() {
        this.x = Math.random() * heroCanvas.width;
        this.y = Math.random() * heroCanvas.height;
        this.size = Math.random() * 1.5 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.2;
        this.speedY = (Math.random() - 0.5) * 0.2;
        this.alpha = Math.random() * 0.4 + 0.1;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.x < 0 || this.x > heroCanvas.width || this.y < 0 || this.y > heroCanvas.height) this.reset();
      }
      draw() {
        ctx.fillStyle = `rgba(212, 175, 55, ${this.alpha})`; // Gold
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    
    const initParticles = () => {
      particles = [];
      const count = window.innerWidth > 768 ? 50 : 20;
      for (let i = 0; i < count; i++) particles.push(new Particle());
    };
    
    const animate = () => {
      ctx.clearRect(0, 0, heroCanvas.width, heroCanvas.height);
      particles.forEach(p => { p.update(); p.draw(); });
      requestAnimationFrame(animate);
    };
    
    initParticles();
    animate();
  }
});
