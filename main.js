// ============================================================
// 水上工芸 — Main JavaScript
// ============================================================

(function () {
  'use strict';

  // ============================================================
  // INTRO ANIMATION
  // ============================================================
  const intro         = document.getElementById('intro');
  const introLogo     = document.getElementById('intro-logo');
  const introCatch    = document.getElementById('intro-catch');
  const introBg       = intro ? intro.querySelector('.intro-bg') : null;
  const introSideBtns = document.getElementById('intro-side-btns');
  const introScroll   = document.getElementById('intro-scroll');
  const introBrandBtn = document.getElementById('intro-brand-btn');
  const introBrandOverlay = document.getElementById('intro-brand-overlay');
  const introBrandClose   = document.getElementById('intro-brand-close');
  const catchBodyPs   = introCatch ? introCatch.querySelectorAll('.intro-catch-body p') : [];

  function runIntro() {
    if (!intro) return;

    // Phase 1 (0.3s): ロゴをフェードイン
    setTimeout(() => {
      introLogo.classList.add('visible');
    }, 300);

    // Phase 2 (1.6s): 背景画像をフェードイン
    setTimeout(() => {
      introBg.classList.add('visible');
    }, 1600);

    // Phase 3 (2.4s): ロゴを中央から消し、キャッチコピー表示
    setTimeout(() => {
      introLogo.classList.add('move-to-corner');
    }, 2400);

    setTimeout(() => {
      introCatch.classList.add('visible');
      catchBodyPs.forEach((p) => p.classList.add('visible'));
    }, 2800);

    // Phase 4 (3.4s): サイドボタン・スクロールテキスト表示
    setTimeout(() => {
      if (introSideBtns) introSideBtns.classList.add('visible');
      if (introScroll)   introScroll.classList.add('visible');
    }, 3400);

    // Phase 5: スクロールでイントロを閉じる
    let introScrolled = false;
    function closeIntroOnScroll() {
      if (introScrolled) return;
      introScrolled = true;
      closeIntro();
      window.removeEventListener('wheel', closeIntroOnScroll);
      window.removeEventListener('touchmove', closeIntroOnScroll);
    }
    // 3.5秒後からスクロール検知を有効化
    setTimeout(() => {
      window.addEventListener('wheel', closeIntroOnScroll, { passive: true });
      window.addEventListener('touchmove', closeIntroOnScroll, { passive: true });
    }, 3500);
  }

  function closeIntro() {
    intro.classList.add('is-done');
    document.body.classList.remove('is-loading');
    setTimeout(() => {
      intro.classList.add('is-hidden');
      intro.setAttribute('aria-hidden', 'true');
    }, 900);
  }

  // Brand Story オーバーレイ開閉
  if (introBrandBtn && introBrandOverlay) {
    introBrandBtn.addEventListener('click', () => {
      introBrandOverlay.classList.add('visible');
    });
  }
  if (introBrandClose && introBrandOverlay) {
    introBrandClose.addEventListener('click', () => {
      introBrandOverlay.classList.remove('visible');
    });
    // ESCキーでも閉じる
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') introBrandOverlay.classList.remove('visible');
    });
  }

  runIntro();

  // --- Header scroll effect ---
  const header = document.getElementById('site-header');
  let lastScrollY = 0;

  function onScroll() {
    const y = window.scrollY;
    if (y > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScrollY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  // --- Mobile hamburger ---
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');

  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileNav.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
      mobileNav.setAttribute('aria-hidden', String(!isOpen));

      // Animate hamburger lines
      const spans = hamburger.querySelectorAll('span');
      if (isOpen) {
        spans[0].style.transform = 'translateY(6px) rotate(45deg)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'translateY(-6px) rotate(-45deg)';
      } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      }
    });

    // Close mobile nav when a link is clicked
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        mobileNav.setAttribute('aria-hidden', 'true');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
      });
    });
  }

  // --- Scroll reveal (IntersectionObserver) ---
  const fadeTargets = document.querySelectorAll(
    '.philosophy-card, .people-card, .service-card, .news-item, .commitment-text, .commitment-img-wrap, .contact-cta .container > *'
  );

  fadeTargets.forEach(el => el.classList.add('fade-up'));

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    fadeTargets.forEach(el => io.observe(el));
  } else {
    // Fallback: show all immediately
    fadeTargets.forEach(el => el.classList.add('visible'));
  }

  // --- Smooth active nav highlighting ---
  const navLinks = document.querySelectorAll('.header-nav a[href^="#"]');
  const sections = [];
  navLinks.forEach(link => {
    const id = link.getAttribute('href').slice(1);
    const el = document.getElementById(id);
    if (el) sections.push({ id, el, link });
  });

  function updateActiveNav() {
    let current = '';
    sections.forEach(({ id, el }) => {
      if (window.scrollY >= el.offsetTop - 120) {
        current = id;
      }
    });
    navLinks.forEach(link => {
      const href = link.getAttribute('href').slice(1);
      link.style.color = href === current ? 'var(--color-text)' : '';
    });
  }
  window.addEventListener('scroll', updateActiveNav, { passive: true });

})();
