/* Sets light/dark theme before the page paints. Saved choice wins, otherwise follows the phone/computer setting. */
(function () {
  var t = null;
  try { t = JSON.parse(localStorage.getItem('rmpc_theme')); } catch (e) {}
  if (t !== 'light' && t !== 'dark') t = (window.matchMedia && matchMedia('(prefers-color-scheme: light)').matches) ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', t);
})();
