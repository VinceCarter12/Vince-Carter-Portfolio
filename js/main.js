/**
 * TRIFOLD PORTFOLIO — main.js
 * Handles: cursor, scroll reveals, parallax, hover image previews,
 *          marquee buttons, nav scroll state, page transitions
 */

(function () {
  'use strict';

  /* ─────────────────────────────────────────────────────────────
     1. CUSTOM CURSOR
  ───────────────────────────────────────────────────────────── */
  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');

  if (cursor && window.matchMedia('(pointer: fine)').matches) {
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursor.style.transform = `translate(${mouseX - 5}px, ${mouseY - 5}px)`;
    });

    // Smooth follower with lerp
    (function animateFollower() {
      followerX += (mouseX - followerX) * 0.12;
      followerY += (mouseY - followerY) * 0.12;
      if (follower) {
        follower.style.transform = `translate(${followerX - 2}px, ${followerY - 2}px)`;
      }
      requestAnimationFrame(animateFollower);
    })();

    // Hover state on interactive elements
    const hoverTargets = document.querySelectorAll(
      'a, button, .btn-marquee, .project-link, .footer__icon, .nav__icon, .back-link, .more-project-card, .credit-link'
    );
    hoverTargets.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });
  }

  /* ─────────────────────────────────────────────────────────────
     2. NAVIGATION SCROLL STATE
  ───────────────────────────────────────────────────────────── */
  const nav = document.querySelector('.nav, .back-nav');
  if (nav) {
    const onScroll = () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ─────────────────────────────────────────────────────────────
     3. HERO TAGLINE REVEAL (page load)
  ───────────────────────────────────────────────────────────── */
  const heroTagline = document.querySelector('.hero__tagline');
  if (heroTagline) {
    requestAnimationFrame(() => {
      setTimeout(() => heroTagline.classList.add('visible'), 80);
    });
  }

  /* ─────────────────────────────────────────────────────────────
     4. INTERSECTION OBSERVER — SCROLL REVEALS
  ───────────────────────────────────────────────────────────── */
  const revealEls = document.querySelectorAll(
    '.project-item, .gallery-item, .testimonial-section, .more-project-card, .reveal'
  );

  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08,
      rootMargin: '0px 0px -60px 0px'
    });

    revealEls.forEach(el => observer.observe(el));
  }

  /* ─────────────────────────────────────────────────────────────
     5. CURSOR-FOLLOWING PROJECT IMAGE PREVIEW
  ───────────────────────────────────────────────────────────── */
  const previewContainer = document.querySelector('.preview-images');
  const projectLinks = document.querySelectorAll('.project-link');

  if (previewContainer && projectLinks.length > 0 &&
      window.matchMedia('(pointer: fine)').matches) {

    let rafId;
    let targetX = 0, targetY = 0;
    let currentX = 0, currentY = 0;
    let activePreview = null;

    const lerp = (a, b, t) => a + (b - a) * t;

    projectLinks.forEach(link => {
      const projectId = link.dataset.project;
      const previewEl = document.querySelector(`.preview-img[data-project="${projectId}"]`);

      if (!previewEl) return;

      link.addEventListener('mouseenter', (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
        currentX = targetX;
        currentY = targetY;

        // Hide any currently shown preview
        if (activePreview && activePreview !== previewEl) {
          activePreview.classList.remove('active');
        }
        activePreview = previewEl;
        previewEl.classList.add('active');

        startTracking();
      });

      link.addEventListener('mouseleave', () => {
        previewEl.classList.remove('active');
        activePreview = null;
        stopTracking();
      });
    });

    document.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
    });

    function startTracking() {
      if (rafId) return;
      (function track() {
        currentX = lerp(currentX, targetX, 0.09);
        currentY = lerp(currentY, targetY, 0.09);

        if (activePreview) {
          activePreview.style.left = currentX + 'px';
          activePreview.style.top  = currentY + 'px';
        }
        rafId = requestAnimationFrame(track);
      })();
    }

    function stopTracking() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }
  }

  /* ─────────────────────────────────────────────────────────────
     6. PARALLAX — DISPLAY HEADING + COVER IMAGE
  ───────────────────────────────────────────────────────────── */
  const displayHeading = document.querySelector('.display-heading');
  const coverImg = document.querySelector('.project-cover__img .gradient-placeholder');

  if (displayHeading || coverImg) {
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;

          if (displayHeading) {
            displayHeading.style.transform = `translateY(${scrollY * 0.12}px)`;
          }

          if (coverImg) {
            // Parallax effect: cover moves slower than scroll
            coverImg.style.transform = `scale(1.06) translateY(${scrollY * 0.18}px)`;
          }

          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });

    // Init cover scale
    if (coverImg) {
      coverImg.style.transform = 'scale(1.06) translateY(0px)';
    }
  }

  /* ─────────────────────────────────────────────────────────────
     7. PAGE TRANSITIONS
  ───────────────────────────────────────────────────────────── */
  const transitionOverlay = document.querySelector('.page-transition');

  // Fade-in on page load
  if (transitionOverlay) {
    document.body.style.opacity = '0';
    transitionOverlay.style.transform = 'scaleY(1)';
    transitionOverlay.style.transformOrigin = 'top';

    requestAnimationFrame(() => {
      document.body.style.transition = 'opacity 0.01s';
      document.body.style.opacity = '1';

      transitionOverlay.style.transition = 'transform 0.6s cubic-bezier(0.76, 0, 0.24, 1)';
      transitionOverlay.style.transformOrigin = 'top';

      setTimeout(() => {
        transitionOverlay.style.transform = 'scaleY(0)';
      }, 80);
    });
  }

  // Click on internal links — animate out
  document.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');

    // Only internal, non-hash links
    if (!href || href.startsWith('#') || href.startsWith('http') ||
        href.startsWith('mailto') || href.startsWith('tel')) return;

    link.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      e.preventDefault();

      if (transitionOverlay) {
        transitionOverlay.style.transition = 'transform 0.45s cubic-bezier(0.76, 0, 0.24, 1)';
        transitionOverlay.style.transformOrigin = 'bottom';
        transitionOverlay.style.transform = 'scaleY(1)';

        setTimeout(() => {
          window.location.href = href;
        }, 460);
      } else {
        window.location.href = href;
      }
    });
  });

  /* ─────────────────────────────────────────────────────────────
     8. MARQUEE BUTTON — HOVER SCROLL EFFECT
     (CSS handles it, but ensure double text exists)
  ───────────────────────────────────────────────────────────── */
  document.querySelectorAll('.btn-marquee').forEach(btn => {
    const inner = btn.querySelector('.btn-marquee__inner');
    if (!inner) return;

    const texts = inner.querySelectorAll('.btn-marquee__text');
    // If only one text span, duplicate it
    if (texts.length === 1) {
      const clone = texts[0].cloneNode(true);
      inner.appendChild(clone);
    }
  });

  /* ─────────────────────────────────────────────────────────────
     9. PROJECT LIST — "DIM OTHERS ON HOVER" effect
     (Already done in CSS with :has() selector,
      but this adds a JS fallback for wider browser support)
  ───────────────────────────────────────────────────────────── */
  const projectItems = document.querySelectorAll('.project-item');

  if (projectItems.length > 0) {
    const projectSection = document.querySelector('.projects-list');

    projectItems.forEach(item => {
      const link = item.querySelector('.project-link');
      if (!link) return;

      link.addEventListener('mouseenter', () => {
        projectSection.classList.add('has-hover');
        item.classList.add('is-hovered');
      });

      link.addEventListener('mouseleave', () => {
        projectSection.classList.remove('has-hover');
        item.classList.remove('is-hovered');
      });
    });
  }

  /* ─────────────────────────────────────────────────────────────
     10. SMOOTH SCROLL OFFSET (for fixed nav)
  ───────────────────────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      const navH = parseInt(getComputedStyle(document.documentElement)
        .getPropertyValue('--nav-h')) || 80;
      const top = target.getBoundingClientRect().top + window.scrollY - navH - 20;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ─────────────────────────────────────────────────────────────
     11. BACK NAVIGATION SCROLL STATE (project pages)
  ───────────────────────────────────────────────────────────── */
  const backNav = document.querySelector('.back-nav');
  if (backNav) {
    const onBackScroll = () => {
      backNav.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onBackScroll, { passive: true });
    onBackScroll();
  }

})();
