(() => {
  'use strict';

  const copyTimers = new WeakMap();

  async function copyTextSafe(text) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch (_) {
        // Fallback below
      }
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  }

  function flashCopied(btn) {
    const labelSpan = btn.querySelector('span');
    if (!labelSpan) return;
    if (copyTimers.has(btn)) clearTimeout(copyTimers.get(btn));
    labelSpan.textContent = btn.dataset.labelCopied || 'Copied';
    const handle = setTimeout(() => {
      labelSpan.textContent = btn.dataset.labelDefault || 'Copy';
      copyTimers.delete(btn);
    }, 1600);
    copyTimers.set(btn, handle);
  }

  function wireTabKeyboard(tabList) {
    const tabs = Array.from(tabList);
    const isRtl = document.documentElement.dir === 'rtl';
    tabs.forEach((tab, idx) => {
      tab.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        const delta = e.key === 'ArrowRight' ? (isRtl ? -1 : 1) : (isRtl ? 1 : -1);
        const next = tabs[(idx + delta + tabs.length) % tabs.length];
        next.focus();
        next.click();
      });
    });
  }

  // 1. Language Switcher Dropdowns & Mobile Drawer Coordination
  const switchers = document.querySelectorAll('[data-lang-switcher]');
  const mobileToggle = document.querySelector('[data-mobile-toggle]');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function closeAllSwitchers() {
    switchers.forEach((sw) => {
      sw.classList.remove('is-open');
      const btn = sw.querySelector('.lang-trigger');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }

  function closeMobileDrawer() {
    if (mobileToggle && mobileDrawer && !mobileDrawer.hidden) {
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileDrawer.hidden = true;
    }
  }

  switchers.forEach((sw) => {
    const btn = sw.querySelector('.lang-trigger');
    if (!btn) return;
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const willOpen = !sw.classList.contains('is-open');
      closeAllSwitchers();
      closeMobileDrawer();
      if (willOpen) {
        sw.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = mobileToggle.getAttribute('aria-expanded') === 'true';
      closeAllSwitchers();
      mobileToggle.setAttribute('aria-expanded', String(!open));
      mobileDrawer.hidden = open;
    });

    mobileDrawer.addEventListener('click', (e) => e.stopPropagation());

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileDrawer);
    });
  }

  document.addEventListener('click', () => {
    closeAllSwitchers();
    closeMobileDrawer();
  });

  // 2. Interactive Hero OTP Device Simulator
  const sim = document.querySelector('[data-otp-sim]');
  if (sim) {
    const tabs = sim.querySelectorAll('[data-sim-preset]');
    const elService = sim.querySelector('[data-sim-service]');
    const elCountry = sim.querySelector('[data-sim-country]');
    const elNumber = sim.querySelector('[data-sim-number]');
    const elCode = sim.querySelector('[data-sim-code]');
    const elServer = sim.querySelector('[data-sim-server]');
    const elTimer = sim.querySelector('[data-sim-timer]');
    const copyBtn = sim.querySelector('[data-copy-otp]');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t) => {
          t.classList.remove('is-active');
          t.setAttribute('aria-selected', 'false');
        });
        tab.classList.add('is-active');
        tab.setAttribute('aria-selected', 'true');

        if (elService) elService.textContent = tab.dataset.service || '';
        if (elCountry) elCountry.textContent = tab.dataset.country || '';
        if (elNumber) elNumber.textContent = tab.dataset.number || '';
        if (elCode) elCode.textContent = tab.dataset.code || '';
        if (elServer) elServer.textContent = tab.dataset.server || '';
        if (elTimer) elTimer.textContent = tab.dataset.timer || '';
      });
    });

    wireTabKeyboard(tabs);

    if (copyBtn && elCode) {
      copyBtn.addEventListener('click', async () => {
        const cleanCode = (elCode.textContent || '').replace(/\s+/g, '');
        if (await copyTextSafe(cleanCode)) {
          flashCopied(copyBtn);
        }
      });
    }
  }

  // 3. Developer API Code Tabs & Copy Button
  const codeRoot = document.querySelector('[data-code-tabs]');
  if (codeRoot) {
    const tabs = codeRoot.querySelectorAll('[data-tab]');
    const panels = codeRoot.querySelectorAll('[data-panel]');
    const copyBtn = codeRoot.querySelector('[data-copy-code]');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const target = tab.dataset.tab;
        tabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
        panels.forEach((p) => {
          const match = p.dataset.panel === target;
          p.classList.toggle('is-active', match);
          p.hidden = !match;
        });
      });
    });

    wireTabKeyboard(tabs);

    if (copyBtn) {
      copyBtn.addEventListener('click', async () => {
        const activePanel = codeRoot.querySelector('.code-pre.is-active code');
        if (!activePanel) return;
        if (await copyTextSafe(activePanel.textContent || '')) {
          flashCopied(copyBtn);
        }
      });
    }
  }

  // 4. Smooth Scroll Reveal (Progressive Enhancement)
  const reveals = document.querySelectorAll('.reveal');
  if (reveals.length && 'IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.add('js-ready');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  }

  // 5. Escape key closes popovers & restores focus cleanly
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const openSw = document.querySelector('[data-lang-switcher].is-open .lang-trigger');
    closeAllSwitchers();
    if (openSw) openSw.focus();
    if (mobileToggle && mobileDrawer && !mobileDrawer.hidden) {
      closeMobileDrawer();
      mobileToggle.focus();
    }
  });
})();
