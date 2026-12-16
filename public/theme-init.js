// Apply the saved theme before the application renders to avoid a theme flash.
(function () {
  try {
    var saved = localStorage.getItem('peptidelab_theme_v1');
    var isLight = saved === 'light';
    var root = document.documentElement;
    if (isLight) {
      root.classList.remove('dark');
      root.dataset.theme = 'light';
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', '#FFFFFF');
    } else {
      root.classList.add('dark');
      root.dataset.theme = 'dark';
    }
  } catch (error) {
    // Theme preference is optional; retain the document's default dark theme.
  }
})();
