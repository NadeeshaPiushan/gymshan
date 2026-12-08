(function () {
  var WHATSAPP_NUMBER = '94740766572';

  // Analytics: sends events to Google Analytics 4 when it is enabled (ga4Id in _src/site.config.js)
  function track(name, params) {
    if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var label = (a.getAttribute('aria-label') || a.textContent || '').replace(/[↗↘↑]/g, '').trim().slice(0, 80);
    var base = { link_text: label, link_url: href, page_location: location.pathname };
    if (href.indexOf('wa.me') !== -1) track('whatsapp_click', base);
    else if (href.indexOf('tel:') === 0) track('phone_click', base);
    else if (a.closest('.social-links')) track('social_click', Object.assign({ platform: a.title || label }, base));
    else if (a.matches('.button, .nav-cta, .text-link')) track('cta_click', base);
  });

  // Mobile navigation
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    });
    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Footer year
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Pre-select a program in the enquiry form
  var interest = document.getElementById('interest');
  document.querySelectorAll('.enquiry-link').forEach(function (link) {
    link.addEventListener('click', function () {
      if (interest && link.dataset.program) interest.value = link.dataset.program;
    });
  });

  // WhatsApp enquiry form
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (event) {
      event.preventDefault();
      var name = document.getElementById('name').value.trim();
      var choice = interest ? interest.value : '';
      var message = document.getElementById('message').value.trim();
      var text = 'Hi Gymshan! My name is ' + name + '. I\'m interested in: ' + choice + '.' +
        (message ? '\n\nA little more about my enquiry: ' + message : '') +
        '\n\nPlease share more details.';
      track('generate_lead', { interest: choice, page_location: location.pathname });
      window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    });
  }
})();
