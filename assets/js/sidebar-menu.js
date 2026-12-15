(() => {
  const button = document.querySelector('.sidebar-menu-toggle');
  const menu = document.getElementById('site-sidebar-nav');
  if (!button || !menu) return;
  const compact = matchMedia('(max-width: 900px)');
  const collapse = () => {
    if (compact.matches) {
      const inside = menu.contains(document.activeElement);
      button.hidden = false;
      button.setAttribute('aria-expanded', 'false');
      if (inside) button.focus();
    } else {
      if (document.activeElement === button) menu.querySelector('a')?.focus();
      button.hidden = true;
    }
  };
  button.addEventListener('click', () => button.setAttribute('aria-expanded', button.getAttribute('aria-expanded') === 'true' ? 'false' : 'true'));
  button.parentElement.addEventListener('keydown', event => {
    if (event.key === 'Escape' && compact.matches && button.getAttribute('aria-expanded') === 'true') {
      event.preventDefault();
      button.setAttribute('aria-expanded', 'false');
      button.focus();
    }
  });
  compact.addEventListener('change', collapse);
  collapse();
})();
