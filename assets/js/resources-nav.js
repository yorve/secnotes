(() => {
  const menus = [...document.querySelectorAll('details.sn-more')];
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const open = menus.filter(menu => menu.open);
    if (!open.length) return;
    const focused = open.find(menu => menu.contains(document.activeElement));
    open.forEach(menu => { menu.open = false; });
    if (focused) {
      event.preventDefault();
      focused.querySelector('summary')?.focus();
    }
  });
  document.addEventListener('click', event => {
    menus.forEach(menu => {
      if (menu.open && !menu.contains(event.target)) menu.open = false;
    });
  });
})();
