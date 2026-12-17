// GA4 と Clarity は Cookie に同意した人にだけ読み込む
(function () {
  var loaded = false;
  function load() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', 'G-QHN047XV1Y');
    var ga = document.createElement('script');
    ga.async = true;
    ga.src = 'https://www.googletagmanager.com/gtag/js?id=G-QHN047XV1Y';
    document.head.appendChild(ga);
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    var cl = document.createElement('script');
    cl.async = true;
    cl.src = 'https://www.clarity.ms/tag/vvpe8lqsrz';
    document.head.appendChild(cl);
  }
  if (localStorage.getItem('cookie_consent') === 'accepted') load();
  var accept = document.getElementById('cookieAccept');
  if (accept) accept.addEventListener('click', load);
})();
