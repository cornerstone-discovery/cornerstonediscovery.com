// Site behaviour, no dependencies (replaces jQuery + bootstrap.js):
// mobile nav, About Us accordion, testimonial carousel, lazy Turnstile,
// GA4 key events, and the contact/newsletter/landing-page forms.
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- nav: mark the current section (the server marks most pages; this catches the rest)
  var here = window.location.pathname;
  $$('.site-nav-link').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href && href !== '/' && here.indexOf(href) === 0) { a.parentNode.classList.add('active'); }
  });

  // ---- nav: the menu button opens the mobile panel; Escape or a click outside the header closes it
  var navToggle = $('.nav-toggle');
  var nav = $('#site-nav');
  function setNavOpen(open) {
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    nav.classList.toggle('is-open', open);
  }
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      setNavOpen(navToggle.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') { setNavOpen(false); navToggle.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.main-nav-top')) { setNavOpen(false); }
    });
  }

  // ---- section tabs: when the strip has to scroll, start with the current tab in view, and fade each edge
  // while there is more to scroll to on that side
  $$('.section-tabs ul').forEach(function (ul) {
    function update() {
      ul.classList.toggle('is-overflowing', ul.scrollLeft + ul.clientWidth < ul.scrollWidth - 1);
      ul.classList.toggle('is-scrolled', ul.scrollLeft > 1);
    }
    var cur = $('[aria-current]', ul);
    if (cur && ul.scrollWidth > ul.clientWidth) {
      var left = cur.getBoundingClientRect().left - ul.getBoundingClientRect().left + ul.scrollLeft;
      ul.scrollLeft = left - (ul.clientWidth - cur.offsetWidth) / 2;
    }
    update();
    ul.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
  });

  // ---- Bootstrap-style collapse: the About Us team accordion
  function setOpen(target, open, trigger) {
    target.classList.toggle('in', open);
    if (trigger) {
      trigger.setAttribute('aria-expanded', open ? 'true' : 'false');
      trigger.classList.toggle('collapsed', !open);
      var icon = trigger.querySelector('i.indicator');
      if (icon) {
        icon.classList.toggle('fa-chevron-up', open);
        icon.classList.toggle('fa-chevron-down', !open);
      }
    }
  }
  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-toggle="collapse"]');
    if (!trigger) { return; }
    e.preventDefault();
    var target = document.querySelector(trigger.getAttribute('data-target') || trigger.getAttribute('href'));
    if (!target) { return; }
    var open = !target.classList.contains('in');
    var parentSel = trigger.getAttribute('data-parent');
    if (open && parentSel) {
      $$('.panel-collapse.in', document.querySelector(parentSel)).forEach(function (other) {
        if (other !== target) {
          setOpen(other, false, document.querySelector('[data-toggle="collapse"][href="#' + other.id + '"]'));
        }
      });
    }
    setOpen(target, open, trigger);
  });

  // ---- testimonial carousel (Bootstrap 3 markup; slide classes so the theme CSS animates it)
  $$('.carousel[data-ride="carousel"]').forEach(function (carousel) {
    var items = $$('.item', carousel);
    if (items.length < 2) { return; }
    var interval = parseInt(carousel.getAttribute('data-interval'), 10) || 5000;
    var busy = false;
    var timer = null;

    function current() { return items.findIndex(function (i) { return i.classList.contains('active'); }); }
    function go(dir) {
      if (busy) { return; }
      var from = items[current()];
      var to = items[(current() + (dir === 'next' ? 1 : items.length - 1)) % items.length];
      if (reduceMotion) {
        from.classList.remove('active'); to.classList.add('active');
        return;
      }
      busy = true;
      var side = dir === 'next' ? 'left' : 'right';
      to.classList.add(dir);
      void to.offsetWidth; // force reflow so the transition runs
      from.classList.add(side);
      to.classList.add(side);
      var done = function () {
        to.classList.remove(dir, side); to.classList.add('active');
        from.classList.remove('active', side);
        busy = false;
      };
      var fired = false;
      from.addEventListener('transitionend', function once() { from.removeEventListener('transitionend', once); if (!fired) { fired = true; done(); } });
      setTimeout(function () { if (!fired) { fired = true; done(); } }, 700);
    }
    function start() { stop(); if (!reduceMotion) { timer = setInterval(function () { go('next'); }, interval); } }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    $$('[data-slide]', carousel).forEach(function (btn) {
      btn.addEventListener('click', function (e) { e.preventDefault(); go(btn.getAttribute('data-slide')); start(); });
    });
    carousel.addEventListener('mouseenter', stop);
    carousel.addEventListener('mouseleave', start);
    carousel.addEventListener('focusin', stop);
    carousel.addEventListener('focusout', start);
    document.addEventListener('visibilitychange', function () { if (document.hidden) { stop(); } else { start(); } });
    start();
  });

  // ---- GA4 key events, mirrored to the Meta Pixel as its standard events (no-ops when analytics isn't configured)
  var META_EVENTS = { generate_lead: 'Lead', click_to_call: 'Contact', click_to_email: 'Contact', sign_up: 'Subscribe' };
  function track(name, params) {
    if (typeof window.gtag === 'function') { window.gtag('event', name, params || {}); }
    if (typeof window.fbq === 'function' && META_EVENTS[name]) { window.fbq('track', META_EVENTS[name]); }
  }
  // ---- home hero A/B test (docs/HERO-TEST.md): one event when the hero is shown, one for a click on any of
  // its buttons, links or tabs. Preview links (?hero=) aren't reported.
  var heroTest = window.CSD_HERO;
  if (heroTest && !heroTest.forced) {
    track('hero_view', { hero_variant: heroTest.variant });
    document.addEventListener('click', function (e) {
      var a = e.target.closest('.jumbotron .hv a, .ribbon-offset a');
      if (a) { track('hero_click', { hero_variant: heroTest.variant, link_text: a.textContent.trim().slice(0, 100), link_url: a.href }); }
    });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="tel:"], a[href^="mailto:"]');
    if (!a) { return; }
    track(a.protocol === 'tel:' ? 'click_to_call' : 'click_to_email', { link_url: a.href, page_location: window.location.href });
  });

  // ---- Cloudflare Turnstile: fetch the script only once a form is near the viewport or touched, then render
  // a widget in each form's .cf-turnstile box. It adds a hidden cf-turnstile-response field for the worker.
  var captchaLoaded = false;
  window.csdTurnstileReady = function () {
    $$('.cf-turnstile').forEach(function (box) {
      if (box.hasAttribute('data-widget-id')) { return; }
      box.setAttribute('data-widget-id', window.turnstile.render(box, {
        sitekey: box.getAttribute('data-sitekey'),
        size: box.getAttribute('data-size') || 'flexible',
        action: box.getAttribute('data-action') || undefined
      }));
    });
  };
  function loadCaptcha() {
    if (captchaLoaded || !document.querySelector('.cf-turnstile')) { return; }
    captchaLoaded = true;
    var s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=csdTurnstileReady';
    s.async = true;
    document.head.appendChild(s);
  }
  var forms = $$('form.js-contact-form');
  if (forms.length && document.querySelector('.cf-turnstile')) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        if (entries.some(function (en) { return en.isIntersecting; })) { loadCaptcha(); io.disconnect(); }
      }, { rootMargin: '400px' });
      forms.forEach(function (f) { io.observe(f); });
    } else {
      loadCaptcha();
    }
    forms.forEach(function (f) { f.addEventListener('focusin', loadCaptcha, { once: true }); });
  }

  // ---- checkbox groups: "Select All", and "at least one" for required groups
  document.addEventListener('change', function (e) {
    if (!e.target.classList.contains('js-select-all')) { return; }
    $$('input[type=checkbox]', e.target.closest('fieldset')).forEach(function (cb) {
      if (cb !== e.target) { cb.checked = e.target.checked; }
    });
  });
  function missingRequiredGroup(form) {
    var groups = $$('fieldset.js-require-one', form);
    for (var i = 0; i < groups.length; i++) {
      if (!$('input[type=checkbox]:not(.js-select-all):checked', groups[i])) {
        var legend = $('legend', groups[i]);
        return legend ? legend.textContent.replace(/\s*(\*|\(Required\))\s*$/, '').trim() : 'options';
      }
    }
    return null;
  }

  // ---- forms: submit to the worker with fetch; a plain POST still works without JS
  forms.forEach(function (form) {
    var status = $('.form-status', form);
    var button = $('button[type=submit]', form);

    function show(kind, msg) {
      status.classList.remove('alert-success', 'alert-danger', 'hidden');
      status.classList.add('alert-' + kind);
      status.textContent = msg;
    }

    // a no-JS post that failed comes back to the contact page as ?error=<message>
    var failed = /[?&]error=([^&]+)/.exec(window.location.search);
    if (failed && form === forms[0]) {
      try { show('danger', decodeURIComponent(failed[1].replace(/\+/g, ' '))); } catch (err) { /* malformed query */ }
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var group = missingRequiredGroup(form);
      if (group) { show('danger', 'Please choose at least one option for "' + group + '".'); return; }
      if (form.hasAttribute('data-unconnected')) {
        show('danger', 'Online submissions aren’t switched on yet. Please call (267) 639-6900 or email info@cornerstonediscovery.com.');
        return;
      }
      var captcha = $('.cf-turnstile', form);
      var token = captcha && $('input[name="cf-turnstile-response"]', captcha);
      if (captcha && !(token && token.value)) {
        loadCaptcha();
        show('danger', 'One moment: we\'re still confirming you\'re not a robot. Please try again in a few seconds.');
        return;
      }
      button.disabled = true;
      fetch(form.getAttribute('action'), {
        method: 'POST',
        headers: { 'Accept': 'application/json' },
        body: new FormData(form)
      })
        .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
        .then(function (data) {
          if (data.ok) {
            show('success', 'Thanks — your message is on its way. We\'ll get right back to you.');
            var idField = form.querySelector('input[name=form_id]');
            var fid = (idField && idField.value) || 'contact';
            track(fid === 'newsletter' ? 'sign_up' : 'generate_lead', { form_id: fid, page_location: window.location.href });
            if (window.CSD_ADS_LEAD && fid !== 'newsletter') { track('conversion', { send_to: window.CSD_ADS_LEAD }); }
            form.reset();
          } else {
            show('danger', data.error || 'Something went wrong sending your message. Please email or call us instead.');
          }
        })
        .catch(function () {
          show('danger', 'We couldn\'t reach the server. Please email or call us instead.');
        })
        .then(function () {
          button.disabled = false;
          // a token can be verified only once, so get a fresh one for the next attempt
          var box = $('.cf-turnstile', form);
          if (box && window.turnstile) { try { window.turnstile.reset(box.getAttribute('data-widget-id')); } catch (err) { /* widget not rendered */ } }
        });
    });
  });
})();
