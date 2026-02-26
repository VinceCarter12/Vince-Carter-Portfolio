/**
 * TRIFOLD PORTFOLIO — main.js
 */
(function () {
  'use strict';

  /* ─────────────────────────────────────
     1. CUSTOM CURSOR
  ───────────────────────────────────── */
  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');

  if (cursor && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = 0, mouseY = 0;
    let fX = 0, fY = 0;

    document.addEventListener('mousemove', e => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.transform = `translate(${mouseX - 4.5}px, ${mouseY - 4.5}px)`;
    });

    (function animateFollower() {
      fX += (mouseX - fX) * 0.12;
      fY += (mouseY - fY) * 0.12;
      if (follower) {
        follower.style.transform = `translate(${fX - 1.5}px, ${fY - 1.5}px)`;
      }
      requestAnimationFrame(animateFollower);
    })();

    document.querySelectorAll('a, button, .btn-marquee, .project-link, .more-project-link, .footer__icon, .nav__icon, .icon-btn, .back-link, .credit-link').forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }

  /* ─────────────────────────────────────
     2. HOMEPAGE — right panel image switch on hover
  ───────────────────────────────────── */
  const projectLinks = document.querySelectorAll('.project-link[data-project]');
  const previewImgs  = document.querySelectorAll('.home-preview-img');
  const homeRight    = document.querySelector('.home-right');

  if (projectLinks.length > 0 && previewImgs.length > 0) {
    // Show first image by default
    const firstImg = document.querySelector('.home-preview-img[data-project="lunet"]');
    if (firstImg) firstImg.classList.add('active');

    projectLinks.forEach(link => {
      const id = link.dataset.project;
      const preview = document.querySelector(`.home-preview-img[data-project="${id}"]`);

      link.addEventListener('mouseenter', () => {
        previewImgs.forEach(img => img.classList.remove('active'));
        if (preview) preview.classList.add('active');
      });
    });
  }

  /* ─────────────────────────────────────
     3. INTERSECTION OBSERVER — scroll reveals
  ───────────────────────────────────── */
  const revealTargets = document.querySelectorAll(
    '.gallery-item, .testimonial, .more-project-item, .reveal'
  );

  if (revealTargets.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06, rootMargin: '0px 0px -40px 0px' });

    revealTargets.forEach(el => observer.observe(el));
  }

  /* ─────────────────────────────────────
     4. PAGE TRANSITIONS
  ───────────────────────────────────── */
  const overlay = document.querySelector('.page-transition');

  if (overlay) {
    // Entrance: overlay wipes away from top
    document.body.style.opacity = '0';
    overlay.style.transform = 'scaleY(1)';
    overlay.style.transformOrigin = 'top';

    requestAnimationFrame(() => {
      document.body.style.transition = 'opacity 0.01s';
      document.body.style.opacity = '1';
      overlay.style.transition = 'transform 0.55s cubic-bezier(0.76,0,0.24,1)';
      setTimeout(() => { overlay.style.transform = 'scaleY(0)'; }, 60);
    });

    // Exit: overlay wipes up from bottom
    document.querySelectorAll('a[href]').forEach(link => {
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('http') ||
          href.startsWith('mailto') || href.startsWith('tel')) return;

      link.addEventListener('click', e => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        overlay.style.transition = 'transform 0.45s cubic-bezier(0.76,0,0.24,1)';
        overlay.style.transformOrigin = 'bottom';
        overlay.style.transform = 'scaleY(1)';
        setTimeout(() => { window.location.href = href; }, 450);
      });
    });
  }

  /* ─────────────────────────────────────
     5. MARQUEE BUTTON — ensure double text
  ───────────────────────────────────── */
  document.querySelectorAll('.btn-marquee').forEach(btn => {
    const inner = btn.querySelector('.btn-marquee__inner');
    if (!inner) return;
    const texts = inner.querySelectorAll('.btn-marquee__text');
    if (texts.length === 1) {
      const clone = texts[0].cloneNode(true);
      clone.setAttribute('aria-hidden', 'true');
      inner.appendChild(clone);
    }
  });

  /* ─────────────────────────────────────
     6. PROJECT LIST — dim others on hover (JS fallback)
  ───────────────────────────────────── */
  const projectItems = document.querySelectorAll('.project-item');
  if (projectItems.length > 0) {
    const list = document.querySelector('.projects-list');
    projectItems.forEach(item => {
      const link = item.querySelector('.project-link');
      if (!link) return;
      link.addEventListener('mouseenter', () => {
        list && list.classList.add('has-hover');
        item.classList.add('is-hovered');
      });
      link.addEventListener('mouseleave', () => {
        list && list.classList.remove('has-hover');
        item.classList.remove('is-hovered');
      });
    });
  }

  /* ─────────────────────────────────────
     7. PARALLAX — cover image (project pages)
  ───────────────────────────────────── */
  const coverImg = document.querySelector('.project-cover-panel img');
  if (coverImg) {
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          coverImg.style.transform = `scale(1.04) translateY(${scrollY * 0.06}px)`;
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ─────────────────────────────────────
     8. BACK NAV — scrolled state (not needed since sticky in right panel)
  ───────────────────────────────────── */
  const backNav = document.querySelector('.back-nav');
  if (backNav) {
    const scrollEl = backNav.closest('.split-right') || window;
    const onScroll = () => {
      const scrolled = typeof scrollEl.scrollTop !== 'undefined'
        ? scrollEl.scrollTop > 40
        : window.scrollY > 40;
      backNav.classList.toggle('scrolled', scrolled);
    };
    scrollEl.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
  }

})();
