(() => {
  const menu = document.querySelector('.mobile-menu');
  const toggle = menu.querySelector('.menu-toggle');

  document.addEventListener('pointerdown', event => {
    if (menu.open && !menu.contains(event.target)) {
      menu.open = false;
    }
  });

  menu.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      event.preventDefault();
      menu.open = false;
      toggle.focus();
    }
  });

  menu.querySelector('nav').addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link) {
      menu.open = false;
      if (link.target === '_blank') toggle.focus();
    }
  });
})();
