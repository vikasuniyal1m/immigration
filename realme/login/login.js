(function () {
  window.realMeCommon = window.realMeCommon || {
    switchLanguage: function () {
      /* Live B2C only; INZ login clone stays English (selector hidden). */
    }
  };

  var form = document.getElementById('localAccountForm');
  var user = document.getElementById('signInName');
  var pass = document.getElementById('password');
  function entryError(input) {
    var item = input && input.closest ? input.closest('.entry-item') : null;
    return item ? item.querySelector('.error.itemLevel') : null;
  }
  var errUser = entryError(user);
  var errPass = entryError(pass);
  var failBanner = document.getElementById('banner-login-fail');
  var lockedBanner = document.getElementById('banner-account-locked');
  var nextBtn = document.getElementById('next');
  var caps = document.getElementById('capsLockMessage');
  var params = new URLSearchParams(location.search);
  var ret = params.get('return') || params.get('redirect') || '';
  // Page that routed the user into this login, passed as ?from= by site.js
  var fromPage = params.get('from') || '';
  if (fromPage) {
    try { sessionStorage.setItem('realmeLoginFrom', fromPage); } catch (err) {}
  }

  // Boolean: true when the login was launched from the Visa Verification Service page
  var fromVisaVerification = /the-visa-verification-service/i.test(fromPage);
  if (fromVisaVerification) {
    try { sessionStorage.setItem('realmeFromVisaVerification', '1'); } catch (err) {}
  }

  function prettyFrom(path) {
    var clean = path.split('?')[0].split('#')[0].replace(/\/+$/, '');
    var last = clean.split('/').filter(Boolean).pop() || 'home';
    return last.replace(/-/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  }

  function resolveReturn(url) {
    if (!url) return '/nzeta/check-status/';
    // Absolute http(s) or root-absolute path
    if (/^https?:\/\//i.test(url) || url.charAt(0) === '/') return url;
    // Already relative with ../ or ./
    if (url.indexOf('../') === 0 || url.indexOf('./') === 0) return url;
    // Site-root relative (e.g. "nzeta/check-status/") — force from host root
    return '/' + url.replace(/^\/+/, '');
  }

  // Immigration NZ cobranding (this clone always mirrors the INZ RealMe login).
  // Live applies black header, white RealMe logo, and the Immigration NZ logo.
  var agencyImg = document.getElementById('img-agency-logo');
  var realmeLogo = document.getElementById('img-realme-logo');
  var cobrandHeader = document.querySelector('header.cobranding');
  var backLink = document.getElementById('realme-return-link');
  if (cobrandHeader) cobrandHeader.style.backgroundColor = '#000';
  if (realmeLogo) realmeLogo.src = '/realme/b2c-ui/images/icons/realme-header-logo-white.png';
  if (agencyImg) {
    agencyImg.src = '/realme/login/assets/agency-inz.png';
    agencyImg.alt = 'Logo for Ministry of Business, Innovation & Employment, Immigration New Zealand';
  }
  if (backLink) {
    var backText = 'Go back to  Immigration New Zealand';
    backLink.textContent = backText;
    backLink.title = backText;
    backLink.href = '#';
    backLink.setAttribute('data-realmebaseurl', 'https://www.realme.govt.nz');
    backLink.addEventListener('click', function (e) {
      e.preventDefault();
      // Return to the page the user came from, if we know it
      window.location.href = fromPage || '/';
    });
  }

  // Show which Immigration NZ page sent the user here (both mobile + desktop copies)
  if (fromPage) {
    var msg =
      'You\u2019ve been redirected from \u201C' + prettyFrom(fromPage) + '\u201D so you can log in with RealMe';
    Array.prototype.forEach.call(document.querySelectorAll('.details'), function (el) {
      if (/redirected/i.test(el.textContent)) el.textContent = msg;
    });
  }

  function showErr(el, input, on, msg) {
    if (!el || !input) return;
    var p = el.querySelector('p') || el;
    if (on && msg) p.textContent = msg;
    el.classList.toggle('show', !!on);
    el.setAttribute('aria-hidden', on ? 'false' : 'true');
    input.classList.toggle('highlightError', !!on);
  }

  // Floating-label helper: mark non-empty (matches live .not-empty behaviour)
  function syncEmpty(input) {
    if (!input) return;
    if ((input.value || '').length) input.classList.add('not-empty');
    else input.classList.remove('not-empty');
  }
  [user, pass].forEach(function (el) {
    if (!el) return;
    el.addEventListener('input', function () { syncEmpty(el); });
    el.addEventListener('blur', function () { syncEmpty(el); });
    syncEmpty(el);
  });

  // Mobile split panels (live behaviour)
  var left = document.getElementById('select-left');
  var right = document.getElementById('select-right');
  var leftPanel = document.querySelector('.split-page-left');
  var rightPanel = document.querySelector('.split-page-right');
  function syncPanels() {
    if (!leftPanel || !rightPanel) return;
    if (right && right.checked) {
      leftPanel.classList.remove('is-selected');
      rightPanel.classList.add('is-selected');
    } else {
      leftPanel.classList.add('is-selected');
      rightPanel.classList.remove('is-selected');
    }
  }
  if (left) left.addEventListener('change', syncPanels);
  if (right) right.addEventListener('change', syncPanels);
  if (left) left.addEventListener('click', syncPanels);
  if (right) right.addEventListener('click', syncPanels);

  if (pass && caps) {
    pass.addEventListener('keyup', function (e) {
      var on = e.getModifierState && e.getModifierState('CapsLock');
      caps.classList.toggle('is-on', !!on);
      caps.style.display = on ? 'block' : 'none';
    });
  }

  if (user) setTimeout(function () { user.focus(); }, 300);

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (failBanner) failBanner.style.display = 'none';
      if (lockedBanner) lockedBanner.style.display = 'none';

      var u = (user.value || '').trim();
      var p = pass.value || '';
      var badUser = !u;
      var badPass = !p;
      showErr(errUser, user, badUser, 'Please enter your username');
      showErr(errPass, pass, badPass, 'Please enter your password');
      if (badUser || badPass) return;

      var low = u.toLowerCase();
      if (low === 'locked' || p.toLowerCase() === 'locked') {
        if (lockedBanner) lockedBanner.style.display = '';
        return;
      }
      if (low === 'fail' || p.toLowerCase() === 'fail') {
        if (failBanner) failBanner.style.display = '';
        return;
      }

      // Demo credentials:CPCONSULENZA@gmail.com / CPCONSULENZA@1221
      if (u === 'CPCONSULENZA@gmail.com' && p === 'CPCONSULENZA@1221') {
        if (nextBtn) nextBtn.style.display = 'none';
        try { sessionStorage.setItem('realmeCloneUser', u); } catch (err) {}
        // Visa Verification Service login lands on its own info page; normal login keeps the usual return.
        var go = fromVisaVerification
          ? '/process-to-apply/once-you-have-a-visa/manage-your-visa-and-passport/visa-verification-confirmation/'
          : resolveReturn(ret);
        setTimeout(function () {
          location.href = go;
        }, 400);
        return;
      }

      if (failBanner) {
        failBanner.style.display = '';
        var title = failBanner.querySelector('.banner-message-title');
        if (title) title.textContent = 'Wrong username or password';
        var detail = failBanner.querySelectorAll('p');
        if (detail.length > 1) detail[1].textContent = 'Please check your username or password.';
      }
      return;
    });
  }
})();
