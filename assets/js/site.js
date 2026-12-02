(function () {
  'use strict';

  var prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------
   * 1. Mobile Navigation Drawer & Active Scroll-Spy
   * ------------------------------------------------------------------ */
  var mobileToggle = document.getElementById('mobile-menu-toggle');
  var mobileMenu = document.getElementById('mobile-menu');
  var mobileBackdrop = document.getElementById('mobile-menu-backdrop');
  var mobileToggleIcon = document.getElementById('mobile-menu-icon');
  var desktopNavLinks = Array.prototype.slice.call(
    document.querySelectorAll('#desktop-nav a[data-nav-id]'),
  );
  var mobileNavLinks = Array.prototype.slice.call(
    document.querySelectorAll('#mobile-menu a[data-nav-id]'),
  );
  var navIds = ['dich-vu', 'cong-trinh', 'bang-gia', 'quy-trinh'];
  var mobileOpen = false;

  function setMobileMenu(open) {
    mobileOpen = open;
    if (!mobileToggle || !mobileMenu || !mobileBackdrop) return;

    mobileToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileToggle.setAttribute(
      'aria-label',
      open ? 'Đóng menu điều hướng' : 'Mở menu điều hướng',
    );

    if (open) {
      mobileToggle.classList.add('border-safety-orange', 'bg-primary-container/50', 'text-primary');
      mobileToggle.classList.remove('bg-surface-dim', 'text-on-surface', 'border-outline-subtle');
      if (mobileToggleIcon) {
        mobileToggleIcon.textContent = 'close';
        mobileToggleIcon.classList.add('rotate-90');
      }
      mobileBackdrop.classList.remove('opacity-0', 'pointer-events-none');
      mobileBackdrop.classList.add('opacity-100', 'pointer-events-auto');
      mobileMenu.classList.remove('opacity-0', '-translate-y-4', 'pointer-events-none');
      mobileMenu.classList.add('opacity-100', 'translate-y-0', 'pointer-events-auto');
    } else {
      mobileToggle.classList.remove('border-safety-orange', 'bg-primary-container/50', 'text-primary');
      mobileToggle.classList.add('bg-surface-dim', 'text-on-surface', 'border-outline-subtle');
      if (mobileToggleIcon) {
        mobileToggleIcon.textContent = 'menu';
        mobileToggleIcon.classList.remove('rotate-90');
      }
      mobileBackdrop.classList.add('opacity-0', 'pointer-events-none');
      mobileBackdrop.classList.remove('opacity-100', 'pointer-events-auto');
      mobileMenu.classList.add('opacity-0', '-translate-y-4', 'pointer-events-none');
      mobileMenu.classList.remove('opacity-100', 'translate-y-0', 'pointer-events-auto');
    }
  }

  function setActiveNav(currentId) {
    desktopNavLinks.forEach(function (link) {
      var id = link.getAttribute('data-nav-id');
      if (id === currentId) {
        link.classList.add('is-active');
        link.setAttribute('aria-current', 'true');
      } else {
        link.classList.remove('is-active');
        link.removeAttribute('aria-current');
      }
    });

    mobileNavLinks.forEach(function (link) {
      var id = link.getAttribute('data-nav-id');
      if (id === currentId) {
        link.classList.add('text-primary', 'bg-primary-container/40');
        link.classList.remove('text-on-surface');
      } else {
        link.classList.remove('text-primary', 'bg-primary-container/40');
        link.classList.add('text-on-surface');
      }
    });
  }

  function updateActiveNavOnScroll() {
    var triggerY = Math.min(window.innerHeight * 0.35, 220);
    var current = '';
    for (var i = 0; i < navIds.length; i++) {
      var el = document.getElementById(navIds[i]);
      if (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom > 96) {
          current = navIds[i];
        }
      }
    }
    setActiveNav(current);
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', function () {
      setMobileMenu(!mobileOpen);
    });
  }

  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', function () {
      setMobileMenu(false);
    });
  }

  desktopNavLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      var id = link.getAttribute('data-nav-id') || '';
      setActiveNav(id);
    });
  });

  Array.prototype.slice
    .call(document.querySelectorAll('#mobile-menu a'))
    .forEach(function (link) {
      link.addEventListener('click', function () {
        var id = link.getAttribute('data-nav-id') || '';
        if (id) setActiveNav(id);
        setMobileMenu(false);
      });
    });

  document.addEventListener('click', function (e) {
    if (!mobileOpen || !mobileMenu || !mobileToggle) return;
    var target = /** @type {Node} */ (e.target);
    if (!mobileMenu.contains(target) && !mobileToggle.contains(target)) {
      setMobileMenu(false);
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mobileOpen) {
      setMobileMenu(false);
    }
  });

  updateActiveNavOnScroll();
  window.addEventListener('scroll', updateActiveNavOnScroll, { passive: true });

  /* ------------------------------------------------------------------
   * 2. Hero Slideshow
   * ------------------------------------------------------------------ */
  var heroSection = document.getElementById('hero-slider-section');
  var heroSlides = Array.prototype.slice.call(document.querySelectorAll('.hero-slide'));
  var heroDots = Array.prototype.slice.call(document.querySelectorAll('.hero-dot'));
  var heroPrev = document.getElementById('hero-prev');
  var heroNext = document.getElementById('hero-next');
  var heroIdx = 0;
  var heroPaused = false;

  function renderHeroSlide(nextIdx) {
    if (!heroSlides.length) return;
    heroIdx = (nextIdx + heroSlides.length) % heroSlides.length;

    heroSlides.forEach(function (slide, idx) {
      if (idx === heroIdx) {
        slide.classList.remove('opacity-0', 'pointer-events-none', 'z-0');
        slide.classList.add('opacity-100', 'z-10');
      } else {
        slide.classList.remove('opacity-100', 'z-10');
        slide.classList.add('opacity-0', 'pointer-events-none', 'z-0');
      }
    });

    heroDots.forEach(function (dot, idx) {
      var active = idx === heroIdx;
      dot.setAttribute('aria-selected', active ? 'true' : 'false');
      if (active) {
        dot.classList.remove('w-2.5', 'bg-surface/75', 'hover:bg-surface');
        dot.classList.add('w-7', 'lg:w-8', 'bg-safety-orange');
      } else {
        dot.classList.remove('w-7', 'lg:w-8', 'bg-safety-orange');
        dot.classList.add('w-2.5', 'bg-surface/75', 'hover:bg-surface');
      }
    });
  }

  if (heroPrev) {
    heroPrev.addEventListener('click', function () {
      renderHeroSlide(heroIdx - 1);
    });
  }
  if (heroNext) {
    heroNext.addEventListener('click', function () {
      renderHeroSlide(heroIdx + 1);
    });
  }
  heroDots.forEach(function (dot, idx) {
    dot.addEventListener('click', function () {
      renderHeroSlide(idx);
    });
  });

  if (heroSection) {
    heroSection.addEventListener('mouseenter', function () {
      heroPaused = true;
    });
    heroSection.addEventListener('mouseleave', function () {
      heroPaused = false;
    });
  }

  if (!prefersReducedMotion && heroSlides.length > 1) {
    window.setInterval(function () {
      if (!heroPaused) {
        renderHeroSlide(heroIdx + 1);
      }
    }, 5500);
  }

  /* ------------------------------------------------------------------
   * 3. Company Credentials Count-Up Animation
   * ------------------------------------------------------------------ */
  var statsGrid = document.getElementById('stats-grid');
  var statCounters = Array.prototype.slice.call(document.querySelectorAll('.stat-counter'));
  var hasAnimatedStats = false;

  function runStatsCountUp() {
    if (hasAnimatedStats || !statCounters.length) return;
    hasAnimatedStats = true;
    var duration = 2200;
    var startTime = null;

    function step(timestamp) {
      if (startTime === null) startTime = timestamp;
      var elapsed = timestamp - startTime;
      var progress = Math.min(elapsed / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);

      statCounters.forEach(function (el) {
        var target = Number(el.getAttribute('data-target') || '0');
        var suffix = el.getAttribute('data-suffix') || '';
        el.textContent = Math.round(eased * target) + suffix;
      });

      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    }

    window.requestAnimationFrame(step);
  }

  if (statsGrid && !prefersReducedMotion) {
    if ('IntersectionObserver' in window) {
      var observer = new IntersectionObserver(
        function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
              runStatsCountUp();
              observer.disconnect();
              break;
            }
          }
        },
        { threshold: 0.25 },
      );
      observer.observe(statsGrid);
    } else {
      runStatsCountUp();
    }
  }

  /* ------------------------------------------------------------------
   * 4. Completed Projects Carousel (11 Projects, 3 Desktop / 1 Mobile)
   * ------------------------------------------------------------------ */
  var projCarousel = document.getElementById('projects-carousel');
  var projTrack = document.getElementById('projects-track');
  var projPrev = document.getElementById('proj-prev');
  var projNext = document.getElementById('proj-next');
  var projCounter = document.getElementById('proj-counter');
  var totalProjects = projTrack ? projTrack.children.length : 11;
  var projIdx = 0;
  var projPaused = false;

  function getVisibleCount() {
    return window.innerWidth >= 768 ? 3 : 1;
  }

  function updateProjectsCarousel() {
    if (!projTrack) return;
    var visibleCount = getVisibleCount();
    var maxIdx = Math.max(0, totalProjects - visibleCount);
    if (projIdx > maxIdx) projIdx = maxIdx;
    if (projIdx < 0) projIdx = 0;

    var stepPct = 100 / visibleCount;
    projTrack.style.transform = 'translateX(-' + projIdx * stepPct + '%)';

    if (projCounter) {
      var startLabel = projIdx + 1;
      var endLabel = Math.min(totalProjects, projIdx + visibleCount);
      projCounter.textContent =
        visibleCount > 1
          ? 'Dự án tiêu biểu ' + startLabel + ' – ' + endLabel + ' / ' + totalProjects
          : 'Dự án tiêu biểu ' + startLabel + ' / ' + totalProjects;
    }
  }

  if (projPrev) {
    projPrev.addEventListener('click', function () {
      var maxIdx = Math.max(0, totalProjects - getVisibleCount());
      projIdx = projIdx <= 0 ? maxIdx : projIdx - 1;
      updateProjectsCarousel();
    });
  }

  if (projNext) {
    projNext.addEventListener('click', function () {
      var maxIdx = Math.max(0, totalProjects - getVisibleCount());
      projIdx = projIdx >= maxIdx ? 0 : projIdx + 1;
      updateProjectsCarousel();
    });
  }

  if (projCarousel) {
    projCarousel.addEventListener('mouseenter', function () {
      projPaused = true;
    });
    projCarousel.addEventListener('mouseleave', function () {
      projPaused = false;
    });
  }

  window.addEventListener('resize', updateProjectsCarousel);
  updateProjectsCarousel();

  if (!prefersReducedMotion && totalProjects > 1) {
    window.setInterval(function () {
      if (!projPaused) {
        var maxIdx = Math.max(0, totalProjects - getVisibleCount());
        projIdx = projIdx >= maxIdx ? 0 : projIdx + 1;
        updateProjectsCarousel();
      }
    }, 4000);
  }

  /* ------------------------------------------------------------------
   * 5. Pricing Filter Tabs
   * ------------------------------------------------------------------ */
  var pricingTabs = Array.prototype.slice.call(
    document.querySelectorAll('#pricing-tabs button[role="tab"]'),
  );
  var pricingRows = Array.prototype.slice.call(
    document.querySelectorAll('tr[data-pricing-category]'),
  );

  function applyPricingFilter(filterKey) {
    pricingTabs.forEach(function (tab) {
      var active = tab.getAttribute('data-filter') === filterKey;
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
      if (active) {
        tab.classList.add('bg-surface', 'text-primary', 'shadow-sm');
        tab.classList.remove('text-on-surface-muted', 'hover:text-on-surface');
      } else {
        tab.classList.remove('bg-surface', 'text-primary', 'shadow-sm');
        tab.classList.add('text-on-surface-muted', 'hover:text-on-surface');
      }
    });

    pricingRows.forEach(function (row) {
      var cat = row.getAttribute('data-pricing-category');
      if (filterKey === 'all' || cat === filterKey) {
        row.classList.remove('hidden');
      } else {
        row.classList.add('hidden');
      }
    });
  }

  pricingTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var key = tab.getAttribute('data-filter') || 'all';
      applyPricingFilter(key);
    });
  });

  /* ------------------------------------------------------------------
   * 6. Service Card -> Quote Form Prefill & Validation
   * ------------------------------------------------------------------ */
  var quoteForm = document.getElementById('quote-form');
  var formSuccess = document.getElementById('form-success');
  var customerNameInput = /** @type {HTMLInputElement | null} */ (
    document.getElementById('customer-name')
  );
  var customerPhoneInput = /** @type {HTMLInputElement | null} */ (
    document.getElementById('customer-phone')
  );
  var quoteNoteInput = /** @type {HTMLInputElement | null} */ (
    document.getElementById('quote-note')
  );
  var quoteErrorBox = document.getElementById('quote-error');
  var quoteErrorText = document.getElementById('quote-error-text');
  var successNameEl = document.getElementById('success-customer-name');
  var successPhoneEl = document.getElementById('success-customer-phone');
  var successServicesEl = document.getElementById('success-services');
  var resetFormBtn = document.getElementById('btn-reset-form');
  var serviceCheckboxes = Array.prototype.slice.call(
    document.querySelectorAll('#quote-form input[name="service"]'),
  );

  function syncCheckboxStyles() {
    serviceCheckboxes.forEach(function (cb) {
      var input = /** @type {HTMLInputElement} */ (cb);
      var label = input.closest('label');
      if (!label) return;
      if (input.checked) {
        label.classList.add('border-safety-orange/60', 'bg-primary-container/30');
        label.classList.remove('border-outline-subtle', 'bg-surface-dim', 'hover:border-outline');
      } else {
        label.classList.remove('border-safety-orange/60', 'bg-primary-container/30');
        label.classList.add('border-outline-subtle', 'bg-surface-dim', 'hover:border-outline');
      }
    });
  }

  serviceCheckboxes.forEach(function (cb) {
    cb.addEventListener('change', syncCheckboxStyles);
  });

  function showFormError(msg) {
    if (!quoteErrorBox || !quoteErrorText) return;
    if (msg) {
      quoteErrorText.textContent = msg;
      quoteErrorBox.classList.remove('hidden');
    } else {
      quoteErrorText.textContent = '';
      quoteErrorBox.classList.add('hidden');
    }
  }

  function showQuoteForm() {
    if (quoteForm) quoteForm.classList.remove('hidden');
    if (formSuccess) formSuccess.classList.add('hidden');
    showFormError('');
  }

  Array.prototype.slice
    .call(document.querySelectorAll('[data-quote-category]'))
    .forEach(function (btn) {
      btn.addEventListener('click', function () {
        var category = btn.getAttribute('data-quote-category') || '';
        var serviceTitle = btn.getAttribute('data-quote-title') || '';

        showQuoteForm();

        if (category) {
          serviceCheckboxes.forEach(function (cb) {
            var input = /** @type {HTMLInputElement} */ (cb);
            if (input.value === category) {
              input.checked = true;
            }
          });
          syncCheckboxStyles();
        }

        if (quoteNoteInput && serviceTitle) {
          quoteNoteInput.value = 'Quan tâm hạng mục: ' + serviceTitle;
        }

        var quoteEl = document.getElementById('bao-gia');
        if (quoteEl) {
          quoteEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      });
    });

  if (customerNameInput) {
    customerNameInput.addEventListener('input', function () {
      showFormError('');
    });
  }
  if (customerPhoneInput) {
    customerPhoneInput.addEventListener('input', function () {
      showFormError('');
    });
  }

  if (quoteForm) {
    quoteForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var trimmedName = customerNameInput ? customerNameInput.value.trim() : '';
      var trimmedPhone = customerPhoneInput ? customerPhoneInput.value.trim() : '';

      if (trimmedName.length < 2) {
        showFormError('Vui lòng nhập họ tên hoặc tên gọi (tối thiểu 2 ký tự).');
        return;
      }

      var cleanedPhone = trimmedPhone.replace(/[\s.-]/g, '');
      if (!/^(0|\+84)[2-9]\d{8,9}$/.test(cleanedPhone)) {
        showFormError('Số điện thoại chưa đúng định dạng Việt Nam (ví dụ: 0909 123 456).');
        return;
      }

      var chosen = [];
      serviceCheckboxes.forEach(function (cb) {
        var input = /** @type {HTMLInputElement} */ (cb);
        if (input.checked) chosen.push(input.value);
      });
      if (!chosen.length) chosen.push('Tư vấn tổng thể');

      showFormError('');
      if (successNameEl) successNameEl.textContent = trimmedName;
      if (successPhoneEl) successPhoneEl.textContent = trimmedPhone;
      if (successServicesEl) successServicesEl.textContent = chosen.join(', ');

      quoteForm.classList.add('hidden');
      if (formSuccess) formSuccess.classList.remove('hidden');

      if (customerNameInput) customerNameInput.value = '';
      if (customerPhoneInput) customerPhoneInput.value = '';
      if (quoteNoteInput) quoteNoteInput.value = '';
      serviceCheckboxes.forEach(function (cb) {
        var input = /** @type {HTMLInputElement} */ (cb);
        input.checked = input.value === 'Sửa chữa cải tạo';
      });
      syncCheckboxStyles();
    });
  }

  if (resetFormBtn) {
    resetFormBtn.addEventListener('click', showQuoteForm);
  }

  /* ------------------------------------------------------------------
   * 7. Floating Quick Actions & Scroll-to-Top
   * ------------------------------------------------------------------ */
  var floatingActions = document.getElementById('floating-actions');
  var pageTopBtn = document.getElementById('btn-page-top');

  function updateFabVisibility() {
    if (!floatingActions) return;
    var scrollTop =
      window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    if (scrollTop > 400) {
      floatingActions.classList.remove('opacity-0', 'translate-y-4', 'pointer-events-none');
      floatingActions.classList.add('opacity-100', 'translate-y-0', 'pointer-events-auto');
    } else {
      floatingActions.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
      floatingActions.classList.remove('opacity-100', 'translate-y-0', 'pointer-events-auto');
    }
  }

  if (pageTopBtn) {
    pageTopBtn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    });
  }

  updateFabVisibility();
  window.addEventListener('scroll', updateFabVisibility, { passive: true });
})();
