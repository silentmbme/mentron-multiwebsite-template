(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const headerNav = document.querySelector('#main-nav');
  const sidebarLinks = [...document.querySelectorAll('.sidebar-nav a')];
  const topicSearch = document.querySelector('#topic-search');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (menuButton && headerNav) {
    menuButton.addEventListener('click', () => {
      const open = menuButton.getAttribute('aria-expanded') !== 'true';
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
      headerNav.classList.toggle('is-open', open);
      menuButton.innerHTML = `<i class="ri-${open ? 'close' : 'menu-3'}-line" aria-hidden="true"></i>`;
    });
    headerNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      headerNav.classList.remove('is-open');
      menuButton.innerHTML = '<i class="ri-menu-3-line" aria-hidden="true"></i>';
    }));
  }

  if (topicSearch) {
    const searchableLinks = [...document.querySelectorAll('.sidebar-nav a')];
    topicSearch.addEventListener('input', () => {
      const query = topicSearch.value.trim().toLocaleLowerCase();
      searchableLinks.forEach((link) => {
        link.hidden = query.length > 0 && !link.textContent.toLocaleLowerCase().includes(query);
      });
      document.querySelectorAll('.sidebar-group').forEach((group) => {
        group.hidden = query.length > 0 && !group.querySelector('.sidebar-nav a:not([hidden])');
      });
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
        event.preventDefault();
        topicSearch.focus();
      }
      if (event.key === 'Escape' && document.activeElement === topicSearch) {
        topicSearch.value = '';
        topicSearch.dispatchEvent(new Event('input'));
        topicSearch.blur();
      }
    });
  }

  const setActive = (id) => sidebarLinks.forEach((link) => {
    const active = link.hash === `#${id}`;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });

  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.2, 0.5] });
    sidebarLinks.forEach((link) => {
      const section = document.querySelector(link.hash);
      if (section) sectionObserver.observe(section);
    });
  }

  const demoSelect = document.querySelector('#demo-select');
  const devCommand = document.querySelector('#dev-command');
  if (demoSelect && devCommand) {
    demoSelect.addEventListener('change', () => {
      devCommand.textContent = `npm.cmd run dev:${demoSelect.value}`;
    });
  }

  let toastTimer;
  const toast = document.createElement('div');
  toast.className = 'copy-status';
  toast.setAttribute('role', 'status');
  toast.setAttribute('aria-live', 'polite');
  document.body.append(toast);
  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 1700);
  };

  document.querySelectorAll('[data-copy], [data-copy-target]').forEach((button) => {
    button.addEventListener('click', async () => {
      const target = button.dataset.copyTarget && document.getElementById(button.dataset.copyTarget);
      const value = button.dataset.copy || target?.textContent?.trim();
      if (!value) return;
      try {
        await navigator.clipboard.writeText(value);
        showToast('Command copied to clipboard');
      } catch {
        const input = document.createElement('textarea');
        input.value = value;
        input.style.position = 'fixed';
        input.style.opacity = '0';
        document.body.append(input);
        input.select();
        document.execCommand('copy');
        input.remove();
        showToast('Command copied');
      }
      const icon = button.querySelector('i');
      if (icon) {
        icon.className = 'ri-check-line';
        window.setTimeout(() => { icon.className = 'ri-file-copy-line'; }, 1200);
      }
    });
  });

  if (!reducedMotion && 'IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.08 });
    document.querySelectorAll('.step-card, .workspace-grid article, .file-map, .tip-card, .build-card, .faq-list details').forEach((element) => {
      element.classList.add('js-reveal');
      revealObserver.observe(element);
    });
  }
})();
