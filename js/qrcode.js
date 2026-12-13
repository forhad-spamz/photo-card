/* Loads Google Analytics 4 only when config.js has a gaId. IP anonymised, no ad signals. */
(function () {
  var id = (window.PC_CONFIG || {}).gaId;
  if (!id || !/^G-[A-Z0-9]{4,15}$/.test(id)) return;
  var s = document.createElement('script'); s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + id; document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', id, { anonymize_ip: true, allow_google_signals: false, allow_ad_personalization_signals: false });
})();
