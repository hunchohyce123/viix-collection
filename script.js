(function () {
  const root = document.documentElement;
  const themeBtn = document.getElementById('btn');
  const themeBtnText = document.getElementById('btntext');
  const themeBtnIcon = document.getElementById('btnicon');
  const navToggle = document.getElementById('nav-toggle');
  const navbar = document.getElementById('navbar');

  function updateTheme(isDark) {
    if (!themeBtn || !themeBtnText || !themeBtnIcon) return;
    if (isDark) {
      root.setAttribute('data-theme', 'dark');
      themeBtn.setAttribute('aria-pressed', 'true');
      themeBtnText.textContent = 'Light Mode';
      themeBtnIcon.classList.remove('fa-moon');
      themeBtnIcon.classList.add('fa-sun');
    } else {
      root.removeAttribute('data-theme');
      themeBtn.setAttribute('aria-pressed', 'false');
      themeBtnText.textContent = 'Dark Mode';
      themeBtnIcon.classList.remove('fa-sun');
      themeBtnIcon.classList.add('fa-moon');
    }
  }

  function initThemeToggle() {
    if (!themeBtn) return;
    const saved = localStorage.getItem('viix-theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDarkInit = saved ? saved === 'dark' : prefersDark;
    updateTheme(isDarkInit);

    if (!saved && window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        updateTheme(e.matches);
      });
    }

    themeBtn.addEventListener('click', function () {
      const isDark = root.getAttribute('data-theme') === 'dark';
      const next = !isDark;
      updateTheme(next);
      localStorage.setItem('viix-theme', next ? 'dark' : 'light');
    });
  }

  function initMobileNav() {
    if (!navToggle || !navbar) return;
    navToggle.addEventListener('click', function () {
      const isOpen = navbar.classList.toggle('show');
      navToggle.classList.toggle('active');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    navbar.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (navbar.classList.contains('show')) {
          navbar.classList.remove('show');
          navToggle.classList.remove('active');
          navToggle.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  initThemeToggle();
  initMobileNav();
})();