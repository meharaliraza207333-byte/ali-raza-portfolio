/* ========== Theme Toggle (Local Storage) ========== */
(function initTheme() {
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;
  const storageKey = 'portfolio-theme';
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  function syncMeta(theme) {
    if (metaTheme) metaTheme.setAttribute('content', theme === 'light' ? '#f6f7fc' : '#06070c');
    if (themeToggle) themeToggle.setAttribute('aria-pressed', String(theme === 'light'));
  }

  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem(storageKey, theme);
    syncMeta(theme);
  }

  syncMeta(root.getAttribute('data-theme') || 'dark');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') || 'dark';
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }
})();

/* ========== Smooth Scroll ========== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const targetId = anchor.getAttribute('href');
    if (!targetId || targetId === '#') return;
    const target = document.querySelector(targetId);
    if (!target) return;
    e.preventDefault();
    // defer one frame so an open mobile drawer can release the scroll lock first
    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', targetId);
    });
  });
});

/* ========== Particle Background — Gradient Mesh Orbs ========== */
(function initOrbs() {
  const canvas = document.getElementById('particles');
  if (!canvas) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion) { canvas.style.display = 'none'; return; }

  const ctx = canvas.getContext('2d');
  let w, h;

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const orbs = [];
  const palette = [
    { r: 124, g: 108, b: 255, a: 0.10 },   // brand violet
    { r: 34, g: 211, b: 238, a: 0.07 },    // cyan
    { r: 255, g: 138, b: 76, a: 0.05 },    // warm accent
    { r: 124, g: 108, b: 255, a: 0.06 },
    { r: 34, g: 211, b: 238, a: 0.05 },
  ];
  // fewer orbs on phones keeps scrolling smooth
  const colors = palette.slice(0, window.innerWidth < 768 ? 3 : palette.length);

  class Orb {
    constructor(color) {
      this.color = color;
      this.reset();
    }
    reset() {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      this.radius = Math.random() * 300 + 150;
      this.speedX = (Math.random() - 0.5) * 0.3;
      this.speedY = (Math.random() - 0.5) * 0.3;
      this.phase = Math.random() * Math.PI * 2;
    }
    update(time) {
      this.x += this.speedX + Math.sin(time * 0.001 + this.phase) * 0.2;
      this.y += this.speedY + Math.cos(time * 0.0008 + this.phase) * 0.2;
      if (this.x < -this.radius) this.x = w + this.radius;
      if (this.x > w + this.radius) this.x = -this.radius;
      if (this.y < -this.radius) this.y = h + this.radius;
      if (this.y > h + this.radius) this.y = -this.radius;
    }
    draw() {
      const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius);
      gradient.addColorStop(0, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, ${this.color.a})`);
      gradient.addColorStop(1, `rgba(${this.color.r}, ${this.color.g}, ${this.color.b}, 0)`);
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  colors.forEach(c => orbs.push(new Orb(c)));

  let rafId = null;

  function animate(time) {
    ctx.clearRect(0, 0, w, h);
    orbs.forEach(orb => {
      orb.update(time);
      orb.draw();
    });
    rafId = requestAnimationFrame(animate);
  }

  function start() {
    if (rafId === null) rafId = requestAnimationFrame(animate);
  }

  function stop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  document.addEventListener('visibilitychange', () => {
    document.hidden ? stop() : start();
  });

  start();
})();

/* ========== Typing Animation ========== */
(function initTyping() {
  const titles = ['Full-Stack Developer', 'PHP & Laravel Expert', 'WordPress Specialist', 'React & Next.js Dev', 'UI/UX Enthusiast'];
  const el = document.getElementById('typedText');
  if (!el) return;
  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const current = titles[titleIndex];
    if (isDeleting) {
      el.textContent = current.substring(0, charIndex - 1);
      charIndex--;
    } else {
      el.textContent = current.substring(0, charIndex + 1);
      charIndex++;
    }

    let speed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === current.length) {
      speed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      speed = 400;
    }
    setTimeout(type, speed);
  }
  type();
})();

/* ========== Sticky Navbar ========== */
const navbar = document.getElementById('navbar');
const scrollProgress = document.getElementById('scrollProgress');
let scrollFramePending = false;

function updateScrollUI() {
  const scrollTop = window.scrollY;
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  navbar.classList.toggle('scrolled', scrollTop > 24);
  if (scrollProgress) {
    const progress = scrollable > 0 ? Math.min((scrollTop / scrollable) * 100, 100) : 0;
    scrollProgress.style.width = `${progress}%`;
  }
  scrollFramePending = false;
}

window.addEventListener('scroll', () => {
  if (!scrollFramePending) {
    requestAnimationFrame(updateScrollUI);
    scrollFramePending = true;
  }
}, { passive: true });

updateScrollUI();

/* ========== Mobile Menu Toggle ========== */
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  const closeMenu = () => {
    menuToggle.classList.remove('active');
    navLinks.classList.remove('open');
    document.body.classList.remove('menu-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open menu');
  };

  const openMenu = () => {
    menuToggle.classList.add('active');
    navLinks.classList.add('open');
    document.body.classList.add('menu-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Close menu');
  };

  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-controls', 'navLinks');

  menuToggle.addEventListener('click', () => {
    navLinks.classList.contains('open') ? closeMenu() : openMenu();
  });

  // any link inside the drawer (nav links, CTAs, socials) dismisses it
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      if (window.innerWidth >= 900) closeMenu();
    }, 120);
  });
}

/* ========== Active Nav Link on Scroll ========== */
(function initScrollSpy() {
  const sections = Array.from(document.querySelectorAll('section[id]'));
  if (!sections.length) return;

  const navMap = new Map();
  document.querySelectorAll('.nav-link[href^="#"]').forEach(link => {
    navMap.set(link.getAttribute('href').slice(1), [link]);
  });
  document.querySelectorAll('.sticky-btn[data-nav]').forEach(btn => {
    const id = btn.getAttribute('data-nav');
    if (!navMap.has(id)) navMap.set(id, []);
    navMap.get(id).push(btn);
  });

  let ticking = false;

  function highlightNav() {
    const probe = window.scrollY + (window.innerHeight * 0.28);
    let currentId = null;

    sections.forEach(section => {
      if (probe >= section.offsetTop && probe < section.offsetTop + section.offsetHeight) {
        currentId = section.id;
      }
    });

    if (!currentId) {
      // past the last section (footer) — keep the closest section above highlighted
      const passed = sections.filter(section => section.offsetTop <= probe);
      currentId = passed.length ? passed[passed.length - 1].id : 'hero';
    }

    if (!currentId) return;

    document.querySelectorAll('.nav-link.active').forEach(l => l.classList.remove('active'));
    navMap.forEach((elements, id) => {
      elements.forEach(el => el.classList.toggle('active', id === currentId));
    });

    if (typeof window.portfolioMoveNavIndicator === 'function') window.portfolioMoveNavIndicator();
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(highlightNav);
      ticking = true;
    }
  }, { passive: true });

  highlightNav();
})();

/* ========== Scroll Reveal ========== */
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // Find all reveal siblings in the same parent for staggering
      const parent = entry.target.parentElement;
      const siblings = parent ? parent.querySelectorAll('.reveal') : [entry.target];
      let delay = 0;
      siblings.forEach(sib => {
        if (sib === entry.target || !sib.classList.contains('active')) {
          // Only apply stagger to unrevealed items
        }
      });
      entry.target.style.transitionDelay = '0s';
      entry.target.classList.add('active');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

revealElements.forEach((el, index) => {
  el.style.transitionDelay = `${(index % 4) * 0.1}s`;
  revealObserver.observe(el);
});

/* ========== Counter Animation ========== */
const counters = document.querySelectorAll('.stat-number');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const target = parseInt(entry.target.getAttribute('data-count'));
      let count = 0;
      const duration = 1500;
      const start = performance.now();
      
      function animate(now) {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        count = Math.round(target * eased);
        entry.target.textContent = count;
        if (progress < 1) requestAnimationFrame(animate);
      }
      requestAnimationFrame(animate);
      counterObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });

counters.forEach(c => counterObserver.observe(c));

/* ========== Portfolio Filter ========== */
(function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card[data-category]');
  if (!filterBtns.length || !projectCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        const show = filter === 'all' || category === filter;
        card.classList.toggle('hidden', !show);
      });
    });
  });
})();

/* ========== Testimonials Slider ========== */
(function initTestimonialsSlider() {
  const track = document.getElementById('testimonialsTrack');
  const dotsContainer = document.getElementById('testimonialDots');
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');
  if (!track || !dotsContainer) return;

  const slides = Array.from(track.querySelectorAll('.testimonial-card'));
  let currentIndex = 0;
  let autoTimer = null;

  slides.forEach((_, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'testimonial-dot' + (index === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to review ${index + 1}`);
    dot.addEventListener('click', () => { goToSlide(index); resetAutoPlay(); });
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll('.testimonial-dot');

  function goToSlide(index) {
    currentIndex = (index + slides.length) % slides.length;
    // one card === 100% of the track width, so percent keeps it pixel-accurate
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
    dots.forEach((dot, i) => dot.classList.toggle('active', i === currentIndex));
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoTimer = setInterval(() => goToSlide(currentIndex + 1), 5200);
  }

  function stopAutoPlay() {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = null;
  }

  function resetAutoPlay() {
    if (window.matchMedia('(hover: hover)').matches) startAutoPlay();
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { goToSlide(currentIndex - 1); resetAutoPlay(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { goToSlide(currentIndex + 1); resetAutoPlay(); });

  /* touch swipe */
  let startX = 0;
  let startY = 0;
  let deltaX = 0;
  let swiping = false;

  track.addEventListener('touchstart', (e) => {
    const touch = e.touches[0];
    startX = touch.clientX;
    startY = touch.clientY;
    deltaX = 0;
    swiping = false;
    stopAutoPlay();
  }, { passive: true });

  track.addEventListener('touchmove', (e) => {
    const touch = e.touches[0];
    const dx = touch.clientX - startX;
    const dy = touch.clientY - startY;
    if (!swiping && Math.abs(dx) > 12 && Math.abs(dx) > Math.abs(dy)) swiping = true;
    if (swiping) deltaX = dx;
  }, { passive: true });

  track.addEventListener('touchend', () => {
    if (swiping && Math.abs(deltaX) > 45) {
      goToSlide(deltaX < 0 ? currentIndex + 1 : currentIndex - 1);
    }
    swiping = false;
    deltaX = 0;
  });

  /* keyboard support */
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') goToSlide(currentIndex + 1);
    if (e.key === 'ArrowLeft') goToSlide(currentIndex - 1);
  });

  window.addEventListener('resize', () => goToSlide(currentIndex));
  document.addEventListener('visibilitychange', () => document.hidden ? stopAutoPlay() : startAutoPlay());

  if (window.matchMedia('(hover: hover)').matches) startAutoPlay();
})();

/* ========== Back to Top ========== */
const backToTop = document.getElementById('backToTop');
if (backToTop) {
  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  });
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ========== Contact Form ========== */
(function initContactForm() {
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const formNext = document.getElementById('formNext');
  const FORM_EMAIL = 'meharaliraza207333@gmail.com';

  if (formNext) {
    const returnUrl = `${window.location.origin}${window.location.pathname}?sent=1#contact`;
    formNext.value = returnUrl;
  }

  if (new URLSearchParams(window.location.search).get('sent') === '1') {
    if (formStatus) {
      formStatus.textContent = 'Thank you! Your message was sent successfully.';
      formStatus.className = 'form-status success';
    }
    history.replaceState(null, '', `${window.location.pathname}#contact`);
  }

  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    const btn = contactForm.querySelector('button[type="submit"]');
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    }
    if (formStatus) {
      formStatus.textContent = 'Sending your message...';
      formStatus.className = 'form-status';
    }
  });
})();

/* ========== Skills Tabs Switching ========== */
(function initSkillsTabs() {
  const tabs = document.querySelectorAll('.skill-tab');
  const panels = document.querySelectorAll('.skills-panel');
  if (!tabs.length || !panels.length) return;

  // feed each bar its target width so CSS can animate it
  document.querySelectorAll('.skill-progress').forEach(bar => {
    const width = bar.getAttribute('data-width');
    if (width) bar.style.setProperty('--w', `${width}%`);
  });

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tab');

      tabs.forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      panels.forEach(panel => {
        panel.classList.toggle('active', panel.getAttribute('id') === `tab-${target}`);
      });

      tab.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    });
  });
})();

/* ========== Mobile Bottom App Nav ========== */
(function initMobileStickyBar() {
  const bar = document.getElementById('mobileStickyBar');
  if (!bar) return;

  let lastY = window.scrollY;
  let ticking = false;

  function update() {
    const y = window.scrollY;
    const goingDown = y > lastY && y > 220;
    // keep the bar available when the user is near the end of the page
    const nearBottom = y + window.innerHeight >= document.documentElement.scrollHeight - 120;

    bar.classList.toggle('nav-hidden', goingDown && !nearBottom);
    lastY = y;
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
})();

/* ========== WhatsApp Chat Widget Logic ========== */
(function initWhatsAppWidget() {
  const toggleBtn = document.getElementById('waToggleBtn');
  const widget = document.getElementById('waChatWidget');
  const closeBtn = document.getElementById('waChatClose');
  const sendBtn = document.getElementById('waChatSend');
  const input = document.getElementById('waChatInput');

  if (!toggleBtn || !widget) return;

  toggleBtn.addEventListener('click', () => {
    widget.classList.toggle('active');
    const badge = toggleBtn.querySelector('.whatsapp-badge');
    if (badge) badge.style.display = 'none';
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      widget.classList.remove('active');
    });
  }

  function sendMsg() {
    const text = input.value.trim();
    const phone = '923281132589';
    let url = `https://wa.me/${phone}`;
    if (text) {
      url += `?text=${encodeURIComponent(text)}`;
    } else {
      url += `?text=${encodeURIComponent("Hello! I visited your portfolio and I'm interested in working with you.")}`;
    }
    window.open(url, '_blank');
    input.value = '';
    widget.classList.remove('active');
  }

  if (sendBtn) {
    sendBtn.addEventListener('click', sendMsg);
  }

  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        sendMsg();
      }
    });
  }
})();

/* ========== Interaction Layer ========== */
(function initInteractions() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ---------- toast ---------- */
  const toastStack = document.getElementById('toastStack');

  function toast(message, icon = 'fa-check') {
    if (!toastStack) return;
    const el = document.createElement('div');
    el.className = 'toast';
    const iconEl = document.createElement('i');
    iconEl.className = `fas ${icon}`;
    const textEl = document.createElement('span');
    textEl.textContent = message;
    el.append(iconEl, textEl);
    toastStack.appendChild(el);
    setTimeout(() => {
      el.classList.add('leaving');
      el.addEventListener('animationend', () => el.remove(), { once: true });
    }, 2200);
  }
  window.portfolioToast = toast;

  /* ---------- click ripple ---------- */
  const rippleTargets = '.btn, .filter-btn, .skill-tab, .testimonial-btn, .sticky-btn, .nav-link';

  document.addEventListener('pointerdown', (event) => {
    if (reduceMotion) return;
    const target = event.target.closest(rippleTargets);
    if (!target) return;

    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 1.1;
    const ripple = document.createElement('span');

    ripple.className = 'ripple';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

    target.classList.add('ripple-host');
    target.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
  });

  /* ---------- pointer spotlight on cards ---------- */
  if (canHover && !reduceMotion) {
    const glowTargets = document.querySelectorAll('.service-card, .project-card, .skill-card, .timeline-card, .contact-item');
    glowTargets.forEach((card) => {
      card.classList.add('glow-card');
      card.addEventListener('pointermove', (event) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
        card.style.setProperty('--my', `${event.clientY - rect.top}px`);
      });
    });
  }

  /* ---------- whole project card opens its live demo ---------- */
  document.querySelectorAll('.project-card').forEach((card) => {
    const primary = card.querySelector('.project-hover a[href]');
    if (!primary) return;

    card.classList.add('is-clickable');
    card.addEventListener('click', (event) => {
      if (event.target.closest('a, button')) return;
      if (window.getSelection().toString()) return;
      window.open(primary.getAttribute('href'), primary.getAttribute('target') || '_self', 'noopener');
    });
  });

  /* ---------- copy to clipboard ---------- */
  function legacyCopy(value) {
    try {
      const helper = document.createElement('textarea');
      helper.value = value;
      helper.setAttribute('readonly', '');
      helper.style.position = 'fixed';
      helper.style.top = '-9999px';
      document.body.appendChild(helper);
      helper.select();
      helper.setSelectionRange(0, value.length);
      const done = document.execCommand('copy');
      helper.remove();
      return done;
    } catch (err) {
      return false;
    }
  }

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-copy');
      const icon = btn.querySelector('i');
      let settled = false;

      const flash = (ok) => {
        if (settled) return;
        settled = true;
        if (icon) icon.className = ok ? 'fas fa-check' : 'fas fa-times';
        btn.classList.toggle('copied', ok);
        toast(ok ? 'Email address copied' : 'Press and hold the address to copy', ok ? 'fa-check' : 'fa-circle-exclamation');
        setTimeout(() => {
          if (icon) icon.className = 'far fa-copy';
          btn.classList.remove('copied');
        }, 1800);
      };

      // synchronous path first so the feedback is instant in every browser
      if (legacyCopy(value)) {
        flash(true);
        return;
      }

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(value).then(() => flash(true)).catch(() => flash(false));
        setTimeout(() => flash(false), 1500);
        return;
      }

      flash(false);
    });
  });

  /* ---------- images fade in when decoded ---------- */
  document.querySelectorAll('.hero-avatar-img, .about-avatar-img').forEach((img) => {
    if (img.complete && img.naturalWidth) {
      img.classList.add('loaded');
      return;
    }
    img.addEventListener('load', () => img.classList.add('loaded'), { once: true });
    img.addEventListener('error', () => img.classList.add('loaded'), { once: true });
  });

  /* ---------- sliding active pill in the desktop nav ---------- */
  const indicator = document.getElementById('navIndicator');
  const navList = document.getElementById('navLinks');

  function moveNavIndicator() {
    if (!indicator || !navList) return;
    const active = navList.querySelector('.nav-link.active:not(.nav-hire)');

    if (!active || window.innerWidth < 900) {
      indicator.classList.remove('ready');
      return;
    }

    indicator.style.left = `${active.offsetLeft}px`;
    indicator.style.width = `${active.offsetWidth}px`;
    indicator.classList.add('ready');
  }

  window.portfolioMoveNavIndicator = moveNavIndicator;

  let navResizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(navResizeTimer);
    navResizeTimer = setTimeout(moveNavIndicator, 130);
  });

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(moveNavIndicator);
  }
  moveNavIndicator();
})();
