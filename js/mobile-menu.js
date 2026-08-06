document.addEventListener('DOMContentLoaded', () => {
  let overlay = document.querySelector('.menu-overlay');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.className = 'menu-overlay';
    document.body.appendChild(overlay);
  }

  document.querySelectorAll('header').forEach((header) => {
    const navRow = header.querySelector('.nav-row');
    const navLinks = header.querySelector('.main-links');
    const navIcons = header.querySelector('.nav-icons');

    if (!navRow || !navLinks || !navIcons) {
      return;
    }

    let toggleButton = navIcons.querySelector('.menu-toggle');

    const createToggleButton = () => {
      const button = document.createElement('button');
      button.className = 'menu-toggle';
      button.type = 'button';
      button.setAttribute('aria-label', 'Toggle navigation');
      button.setAttribute('aria-expanded', 'false');
      button.innerHTML = '<span></span>';

      button.addEventListener('click', () => {
        if (navLinks.classList.contains('open')) {
          closeMenu();
        } else {
          openMenu();
        }
      });

      return button;
    };

    const closeMenu = () => {
      navLinks.classList.remove('open');
      overlay.classList.remove('open');
      if (toggleButton) {
        toggleButton.classList.remove('active');
        toggleButton.setAttribute('aria-expanded', 'false');
      }
      document.body.style.overflow = '';
    };

    const openMenu = () => {
      navLinks.classList.add('open');
      overlay.classList.add('open');
      if (toggleButton) {
        toggleButton.classList.add('active');
        toggleButton.setAttribute('aria-expanded', 'true');
      }
      document.body.style.overflow = 'hidden';
    };

    const syncMenuState = () => {
      if (window.innerWidth > 900) {
        closeMenu();
        if (toggleButton) {
          toggleButton.remove();
          toggleButton = null;
        }
        return;
      }

      if (!toggleButton) {
        toggleButton = createToggleButton();
        navIcons.appendChild(toggleButton);
      }
    };

    overlay.addEventListener('click', closeMenu);

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    window.addEventListener('resize', syncMenuState);
    syncMenuState();
  });
});
