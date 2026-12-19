/* ==========================================================================
   CORE LAYOUT MODULE — 2ThinhLe.dev
   Tự động render Header, Mobile Nav, Footer, Toast, Theme Toggle,
   Scroll Progress Bar và Scroll Reveal cho tất cả các trang.
   ========================================================================== */

(function () {
  const data = window.SITE_DATA;
  const currentPage = document.body.dataset.page || 'home';

  function getHeaderHTML() {
    const navLinks = data.nav
      .map(
        (item) => `
        <a href="${item.href}" class="nav-link ${item.id === currentPage ? 'is-active' : ''}">
          ${item.label}
        </a>`
      )
      .join('');

    return `
      <div id="scroll-progress" aria-hidden="true"></div>
      <div class="ambient-layer" aria-hidden="true">
        <div class="glow-orb glow-orb-1"></div>
        <div class="glow-orb glow-orb-2"></div>
      </div>

      <header class="site-header">
        <div class="site-container header-inner">
          <a href="index.html" class="brand-link" aria-label="${data.profile.fullName} — Trang chủ">
            <span class="brand-dot" aria-hidden="true"></span>
            <span>${data.profile.brand}<span class="brand-suffix">${data.profile.brandSuffix}</span></span>
          </a>

          <nav class="nav-desktop" aria-label="Điều hướng chính">
            ${navLinks}
          </nav>

          <div class="header-actions">
            <button id="theme-toggle" class="icon-btn" type="button" aria-label="Đổi giao diện Sáng/Tối" title="Đổi giao diện Sáng/Tối">
              <i data-lucide="moon" id="theme-icon-moon" style="width:18px;height:18px;display:none;"></i>
              <i data-lucide="sun" id="theme-icon-sun" style="width:18px;height:18px;display:none;"></i>
            </button>

            <a href="contact.html" class="btn btn-dark btn-sm header-cta">
              <i data-lucide="mail" style="width:14px;height:14px;"></i>
              Liên hệ
            </a>

            <button id="mobile-menu-toggle" class="icon-btn mobile-menu-btn" type="button" aria-label="Mở menu điều hướng" aria-expanded="false" aria-controls="mobile-nav">
              <i data-lucide="menu" style="width:18px;height:18px;"></i>
            </button>
          </div>
        </div>
      </header>

      <nav id="mobile-nav" class="mobile-nav" aria-label="Điều hướng di động">
        ${navLinks}
      </nav>
    `;
  }

  function getFooterHTML() {
    const footerLinks = data.nav
      .map((item) => `<a href="${item.href}">${item.label}</a>`)
      .join('');

    return `
      <footer class="site-footer">
        <div class="site-container footer-inner">
          <div>
            <div style="font-weight:600;font-size:0.9rem;">
              © ${data.profile.year} ${data.profile.fullName} (${data.profile.shortName})
            </div>
            <div class="muted-text" style="font-size:0.78rem;margin-top:0.2rem;">
              ${data.profile.university} · ${data.profile.tagline}
            </div>
          </div>

          <div class="footer-links">
            ${footerLinks}
            <a href="${data.profile.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
          </div>
        </div>
      </footer>

      <div id="toast" role="status" aria-live="polite"></div>
    `;
  }

  function syncThemeIcons() {
    const isDark = document.documentElement.classList.contains('dark');
    const moonIcon = document.getElementById('theme-icon-moon');
    const sunIcon = document.getElementById('theme-icon-sun');
    if (moonIcon) moonIcon.style.display = isDark ? 'block' : 'none';
    if (sunIcon) sunIcon.style.display = isDark ? 'none' : 'block';
  }

  function initTheme() {
    const saved = localStorage.getItem('theme');
    if (saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    syncThemeIcons();

    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        syncThemeIcons();
      });
    }
  }

  function initMobileMenu() {
    const btn = document.getElementById('mobile-menu-toggle');
    const nav = document.getElementById('mobile-nav');
    if (!btn || !nav) return;

    btn.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  function initScrollProgress() {
    const bar = document.getElementById('scroll-progress');
    if (!bar) return;

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      bar.style.width = pct + '%';
    };

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function initRevealObserver() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-open');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-open');
    }, 2600);
  }

  function copyText(text, successMessage) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast(successMessage || 'Đã sao chép: ' + text))
        .catch(() => fallbackCopy(text, successMessage));
      return;
    }
    fallbackCopy(text, successMessage);
  }

  function fallbackCopy(text, successMessage) {
    const input = document.createElement('textarea');
    input.value = text;
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand('copy');
      showToast(successMessage || 'Đã sao chép: ' + text);
    } catch {
      showToast('Không thể sao chép tự động');
    }
    document.body.removeChild(input);
  }

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }

  // Expose helper utilities globally for page scripts
  window.SiteUI = {
    showToast,
    copyText,
    refreshIcons,
    observeReveals: initRevealObserver
  };

  function mountShell() {
    const headerHost = document.getElementById('site-header-host');
    const footerHost = document.getElementById('site-footer-host');

    if (headerHost) headerHost.innerHTML = getHeaderHTML();
    if (footerHost) footerHost.innerHTML = getFooterHTML();

    document.body.classList.add('bg-circuit-grid');
    initTheme();
    initMobileMenu();
    initScrollProgress();
    refreshIcons();
    initRevealObserver();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountShell);
  } else {
    mountShell();
  }
})();
