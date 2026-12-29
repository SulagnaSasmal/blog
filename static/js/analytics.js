// GA4 for the portfolio and blog. Keep both repository copies in sync.
(function () {
  'use strict';
  var host = window.location.hostname;
  var isPortfolio = host === 'sulagnasasmal.com' || host === 'www.sulagnasasmal.com';
  var isBlog = host === 'sulagnasasmal.github.io' && /^\/blog(?:\/|$)/.test(window.location.pathname);
  if ((!isPortfolio && !isBlog) || window.ssAnalyticsLoaded) return;
  window.ssAnalyticsLoaded = true;

  // Owner opt-out, saved per browser and per site: ?notrack=1 turns it on, ?notrack=0 turns it off.
  var choice = new URLSearchParams(window.location.search).get('notrack');
  var optedOut = choice === '1';
  try {
    if (choice === '1') window.localStorage.setItem('ss-notrack', '1');
    if (choice === '0') window.localStorage.removeItem('ss-notrack');
    optedOut = window.localStorage.getItem('ss-notrack') === '1';
  } catch (e) { /* Storage is blocked: the opt-out lasts for this page only. */ }
  if (optedOut) {
    console.info('Analytics is off in this browser.');
    return;
  }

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

  // Record only that these actions happened. Never send names, emails or chat text to GA4.
  document.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('a[href^="mailto:"], a[href^="tel:"]');
    if (!link) return;
    window.gtag('event', 'contact_click', {
      contact_method: link.protocol === 'tel:' ? 'phone' : 'email'
    });
  });
  document.addEventListener('submit', function (event) {
    if (event.target.id === 'chat-form') window.gtag('event', 'chat_question');
  }, true);
}());
