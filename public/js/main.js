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

  // 2. Developer API Code Tabs & Copy Button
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

  // 3. Official Account & Data Deletion Request Composer
  const composer = document.querySelector('[data-deletion-composer]');
  if (composer) {
    const modeBtns = composer.querySelectorAll('[data-del-mode]');
    const hintData = composer.querySelector('[data-del-hint-data]');
    const hintAccount = composer.querySelector('[data-del-hint-account]');
    const scopesWrap = composer.querySelector('[data-del-scopes]');
    const scopeInputs = composer.querySelectorAll('[data-del-scope]');
    const accountInput = composer.querySelector('[data-del-account]');
    const noteInput = composer.querySelector('[data-del-note]');
    const previewEl = composer.querySelector('[data-del-preview]');
    const emailLink = composer.querySelector('[data-del-email-link]');
    const waLink = composer.querySelector('[data-del-wa-link]');
    const copyBtn = composer.querySelector('[data-del-copy]');

    let currentMode = composer.dataset.defaultMode === 'account' ? 'account' : 'data';

    function updateComposer() {
      const isAccount = currentMode === 'account';
      const header = isAccount ? composer.dataset.headerAccount : composer.dataset.headerData;
      const subject = isAccount ? composer.dataset.subjectAccount : composer.dataset.subjectData;
      const modeLabel = isAccount ? composer.dataset.labelAccount : composer.dataset.labelData;
      const accountVal = (accountInput?.value || '').trim() || composer.dataset.placeholderAccount || '[email]';
      const noteVal = (noteInput?.value || '').trim();

      if (hintData) hintData.hidden = isAccount;
      if (hintAccount) hintAccount.hidden = !isAccount;
      if (scopesWrap) scopesWrap.hidden = isAccount;

      const lines = [
        header,
        '',
        `Aplikasi / App: ${composer.dataset.appName} (${composer.dataset.pkg})`,
        `Developer: ${composer.dataset.dev}`,
        `Account / Email: ${accountVal}`,
        `Request Type: ${modeLabel}`
      ];

      if (!isAccount) {
        const selected = Array.from(scopeInputs)
          .filter((el) => el.checked)
          .map((el) => `- ${el.value}`);
        if (selected.length) {
          lines.push('Data Scope:', ...selected);
        }
      }

      if (noteVal) {
        lines.push(`Note: ${noteVal}`);
      }

      const bodyText = lines.join('\n');
      if (previewEl) previewEl.textContent = bodyText;
      if (emailLink) {
        emailLink.href = `mailto:${composer.dataset.supportEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
      }
      if (waLink) {
        waLink.href = `${composer.dataset.waBase}?text=${encodeURIComponent(bodyText)}`;
      }
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentMode = btn.dataset.delMode === 'account' ? 'account' : 'data';
        modeBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', String(active));
        });
        updateComposer();
      });
    });

    wireTabKeyboard(modeBtns);

    scopeInputs.forEach((cb) => cb.addEventListener('change', updateComposer));
    if (accountInput) accountInput.addEventListener('input', updateComposer);
    if (noteInput) noteInput.addEventListener('input', updateComposer);

    if (copyBtn && previewEl) {
      copyBtn.addEventListener('click', async () => {
        if (await copyTextSafe(previewEl.textContent || '')) {
          flashCopied(copyBtn);
        }
      });
    }

    updateComposer();
  }

  // 4. Sticky Document TOC Active Highlight
  const tocLinks = Array.from(document.querySelectorAll('[data-toc-link]'));
  if (tocLinks.length && 'IntersectionObserver' in window) {
    const mapById = new Map();
    const targets = [];
    tocLinks.forEach((link) => {
      const id = (link.getAttribute('href') || '').replace(/^#/, '');
      const el = id ? document.getElementById(id) : null;
      if (el) {
        mapById.set(id, link);
        targets.push(el);
      }
    });

    if (targets.length) {
      const tocObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const activeLink = mapById.get(entry.target.id);
            if (!activeLink) return;
            tocLinks.forEach((l) => l.classList.remove('is-active'));
            activeLink.classList.add('is-active');
          });
        },
        { rootMargin: '-18% 0px -65% 0px', threshold: 0.01 }
      );
      targets.forEach((t) => tocObserver.observe(t));
    }
  }

  // 5. Smooth Scroll Reveal (Progressive Enhancement)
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

  // 6. Escape key closes popovers & restores focus cleanly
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
