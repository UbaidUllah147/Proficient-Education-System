/* ==========================================================================
   Proficient School and College — Interactive Website Logic
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------------------------------------------
  // 1. HERO CAROUSEL (3 Slides with Dynamic Copy & Autoplay)
  // ------------------------------------------------------------------
  const slidesData = [
    {
      badge: 'Admissions Open · Session 2026–27',
      title: 'Proficient School &amp; College — <span class="serif-accent">Shaping Future Leaders</span>',
      desc: 'Concept-based education from Bagless Montessori to Matric, FSc (Pre-Medical &amp; Pre-Engineering) and ICS on safe, modern campuses with dedicated wings for boys and girls.',
      secText: 'Book a Campus Visit',
      secHref: '#campuses'
    },
    {
      badge: 'Academic Excellence · Board &amp; Olympiad Toppers',
      title: 'Outstanding Board Positions &amp; <span class="serif-accent">Gold Medals</span>',
      desc: 'Our students lead in BISE Matric &amp; Intermediate exams and shine in national Mathematics, Science, Debate, and Art competitions.',
      secText: 'See High Achievers',
      secHref: '#results'
    },
    {
      badge: 'College Wing · FSc &amp; ICS Programmes',
      title: 'FSc Pre-Medical, Pre-Engineering &amp; <span class="serif-accent">ICS Labs</span>',
      desc: 'Senior subject specialists, practical science &amp; coding laboratories, built-in MDCAT/ECAT orientation, and generous merit scholarships.',
      secText: 'Explore Programmes',
      secHref: '#academics'
    }
  ];

  const slideEls = document.querySelectorAll('.hero-slide');
  const dotEls = document.querySelectorAll('.hero-dot');
  const heroBadge = document.getElementById('heroBadge');
  const heroTitle = document.getElementById('heroTitle');
  const heroDesc = document.getElementById('heroDesc');
  const heroSecBtn = document.getElementById('heroSecondaryBtn');
  const heroCounter = document.getElementById('heroCounter');
  let currentSlide = 0;
  let slideTimer;

  function goToSlide(idx) {
    currentSlide = (idx + slidesData.length) % slidesData.length;
    slideEls.forEach((el, i) => el.classList.toggle('active', i === currentSlide));
    dotEls.forEach((el, i) => el.classList.toggle('active', i === currentSlide));
    const d = slidesData[currentSlide];
    heroBadge.innerHTML = d.badge;
    heroTitle.innerHTML = d.title;
    heroDesc.innerHTML = d.desc;
    heroSecBtn.textContent = d.secText;
    heroSecBtn.setAttribute('href', d.secHref);
    heroCounter.textContent = `0${currentSlide + 1} / 0${slidesData.length}`;
  }

  function startCarousel() {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => goToSlide(currentSlide + 1), 6200);
  }

  dotEls.forEach(dot => {
    dot.addEventListener('click', () => {
      goToSlide(Number(dot.dataset.slide));
      startCarousel();
    });
  });

  document.getElementById('heroPrev')?.addEventListener('click', () => {
    goToSlide(currentSlide - 1);
    startCarousel();
  });

  document.getElementById('heroNext')?.addEventListener('click', () => {
    goToSlide(currentSlide + 1);
    startCarousel();
  });

  startCarousel();

  // ------------------------------------------------------------------
  // 2. STICKY NAVBAR, BACK-TO-TOP & SCROLL SPY
  // ------------------------------------------------------------------
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = Array.from(navLinks)
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    navbar?.classList.toggle('scrolled', y > 24);
    backToTop?.classList.toggle('visible', y > 450);

    let activeId = 'home';
    for (const sec of sections) {
      if (y >= sec.offsetTop - 130) activeId = sec.id;
    }
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${activeId}`));
  }, { passive: true });

  backToTop?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // ------------------------------------------------------------------
  // 3. MOBILE NAVIGATION DRAWER
  // ------------------------------------------------------------------
  const mobileDrawer = document.getElementById('mobileDrawer');
  const openDrawer = () => {
    mobileDrawer.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };
  const closeDrawer = () => {
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.getElementById('mobileMenuBtn')?.addEventListener('click', openDrawer);
  document.getElementById('mobileMenuClose')?.addEventListener('click', closeDrawer);
  mobileDrawer?.addEventListener('click', (e) => {
    if (e.target === mobileDrawer) closeDrawer();
  });
  mobileDrawer?.querySelectorAll('a, button[data-open-modal]').forEach(el => {
    el.addEventListener('click', closeDrawer);
  });

  // ------------------------------------------------------------------
  // 4. SCROLL REVEAL & ANIMATED STAT COUNTERS
  // ------------------------------------------------------------------
  const reveals = document.querySelectorAll('.reveal');
  const revealObs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        const counter = entry.target.querySelector('[data-count]');
        if (counter && !counter.dataset.animated) {
          animateCount(counter);
        }
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  reveals.forEach(el => revealObs.observe(el));

  function animateCount(el) {
    el.dataset.animated = '1';
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const dur = 1100;
    const start = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString() + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  // ------------------------------------------------------------------
  // 5. ACADEMIC PROGRAMMES FILTER TABS
  // ------------------------------------------------------------------
  const progFilterBtns = document.querySelectorAll('#programFilters .filter-tab');
  const progCards = document.querySelectorAll('#programGrid .program-card');

  progFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      progFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      progCards.forEach(card => {
        const cat = card.dataset.category;
        const show = f === 'all' || cat === f || cat === 'all';
        card.classList.toggle('hidden', !show);
      });
    });
  });

  // ------------------------------------------------------------------
  // 6. INTERACTIVE LMS PREVIEW TABS
  // ------------------------------------------------------------------
  const lmsTabBtns = document.querySelectorAll('#lmsTabs .lms-tab-btn');
  const lmsPanels = document.querySelectorAll('.lms-panel');

  lmsTabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      lmsTabBtns.forEach(b => b.classList.remove('active'));
      lmsPanels.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`lms-${btn.dataset.lmsTab}`)?.classList.add('active');
    });
  });

  // ------------------------------------------------------------------
  // 7. CAMPUS GALLERY FILTERS + LIGHTBOX / VIDEO MODAL
  // ------------------------------------------------------------------
  const gFilterBtns = document.querySelectorAll('#galleryFilters .filter-tab');
  const gItems = document.querySelectorAll('#galleryGrid .gallery-item');

  gFilterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      gFilterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.gfilter;
      gItems.forEach(item => {
        const cats = (item.dataset.gcat || '').split(' ');
        item.classList.toggle('hidden', f !== 'all' && !cats.includes(f));
      });
    });
  });

  const mediaModal = document.getElementById('modal-media');
  const mediaSlot = document.getElementById('mediaSlot');
  const mediaTitle = document.getElementById('mediaTitle');
  const mediaDesc = document.getElementById('mediaDesc');
  const mediaActions = document.getElementById('mediaActions');

  gItems.forEach(item => {
    item.addEventListener('click', () => {
      const type = item.dataset.type;
      mediaTitle.textContent = item.dataset.title || '';
      mediaDesc.textContent = item.dataset.desc || '';
      if (type === 'video') {
        const fbUrl = item.dataset.fb || 'https://www.facebook.com/TheProficients';
        mediaSlot.innerHTML = `
          <div style="position:relative;">
            <img src="${item.dataset.poster}" alt="${item.dataset.title}" style="width:100%;max-height:380px;object-fit:cover;opacity:0.75;" />
            <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;padding:20px;text-align:center;color:#fff;">
              <div style="width:72px;height:72px;border-radius:50%;background:var(--sky-500);display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 12px rgba(56,189,248,0.28);">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>
              </div>
              <strong style="font-size:1.05rem;">Watch Official Video on @TheProficients Facebook Page</strong>
            </div>
          </div>`;
        mediaActions.innerHTML = `
          <a href="${fbUrl}" target="_blank" rel="noopener" class="btn btn-fb">Watch on Facebook &rarr;</a>
        `;
      } else {
        mediaSlot.innerHTML = `<img src="${item.dataset.src}" alt="${item.dataset.title}" style="width:100%;max-height:460px;object-fit:cover;" />`;
        mediaActions.innerHTML = `
          <a href="https://www.facebook.com/TheProficients/photos" target="_blank" rel="noopener" class="btn btn-outline btn-sm">More Photos on Facebook</a>
        `;
      }
      openModal(mediaModal);
    });
  });

  // ------------------------------------------------------------------
  // 8. FAQ ACCORDION
  // ------------------------------------------------------------------
  const faqItems = document.querySelectorAll('#faqList .faq-item');
  faqItems.forEach(item => {
    const qBtn = item.querySelector('.faq-q');
    const ans = item.querySelector('.faq-a');
    qBtn?.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach(other => {
        other.classList.remove('open');
        other.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        ans.style.maxHeight = ans.scrollHeight + 'px';
      }
    });
  });

  // ------------------------------------------------------------------
  // 9. MODALS & FORM SUBMISSIONS WITH TOAST FEEDBACK
  // ------------------------------------------------------------------
  function openModal(modal) {
    if (!modal) return;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    document.querySelectorAll('.modal-backdrop.open').forEach(m => m.classList.remove('open'));
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-modal]').forEach(trigger => {
    trigger.addEventListener('click', () => {
      const id = trigger.getAttribute('data-open-modal');
      openModal(document.getElementById(id));
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach(btn => {
    btn.addEventListener('click', closeAllModals);
  });

  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      closeDrawer();
    }
  });

  const toast = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 4200);
  }

  document.querySelectorAll('form[data-demo-form]').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const baseMsg = form.getAttribute('data-demo-form');
      const refCode = 'PSC-' + Math.floor(10000 + Math.random() * 90000);
      form.reset();
      closeAllModals();
      showToast(`${baseMsg} (${refCode})`);
    });
  });
});
