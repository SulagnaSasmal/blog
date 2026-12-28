// GA4 for the portfolio and blog. Keep both repository copies in sync.
(function () {
  'use strict';
  var host = window.location.hostname;
  var isPortfolio = host === 'sulagnasasmal.com' || host === 'www.sulagnasasmal.com';
  var isBlog = host === 'sulagnasasmal.github.io' && /^\/blog(?:\/|$)/.test(window.location.pathname);
  if ((!isPortfolio && !isBlog) || window.ssAnalyticsLoaded) return;
  window.ssAnalyticsLoaded = true;
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
  window.gtag('set', 'linker', {
    domains: ['sulagnasasmal.com', 'sulagnasasmal.github.io']
  });
  window.gtag('js', new Date());
  window.gtag('config', 'G-61JQ4NMTC2', {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });
  var tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=G-61JQ4NMTC2';
  document.head.appendChild(tag);
}());
