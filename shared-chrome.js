(function () {
  'use strict';
  function initSharedChrome() {
    var path = window.location.pathname;
    if (path.endsWith('index.html')) path = path.slice(0, -10);
    if (!path.endsWith('/')) path += '/';
    var isEnglish = path === '/en/' || path.indexOf('/en/') === 0;
    var lang = isEnglish ? 'en' : 'fa';
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', isEnglish ? 'ltr' : 'rtl');
    try { window.localStorage.setItem('selectedLanguage', lang); } catch (error) {}

    var labels = isEnglish ? {
      home:'Home', products:'Products', departments:'Departments', about:'About Us',
      contact:'Contact', special:'Special Offers', quote:'Get a Quote',
      language:'Select language', menu:'Toggle Menu', exit:'Exit Website',
      social:'Follow Us on Social Media', copyright:'All rights reserved by Mohajer Group.'
    } : {
      home:'خانه', products:'محصولات', departments:'دپارتمان‌ها', about:'درباره ما',
      contact:'تماس با ما', special:'فروش ویژه', quote:'استعلام قیمت',
      language:'انتخاب زبان', menu:'باز کردن منو', exit:'خروج از سایت',
      social:'ما را در شبکه‌های اجتماعی دنبال کنید', copyright:'تمام حقوق برای گروه مهاجر محفوظ است.'
    };

    var headerHtml = [
      '<header class="main-header" id="sharedMainHeader">',
      '<a class="logo-wrapper" id="headerLogoBtn" href="/" aria-label="MOHAJER MOBIN STEEL — Go to homepage">',
      '<img src="https://res.cloudinary.com/dqhbyqftq/image/upload/v1784362545/%D9%88%D9%85_tuh2d5.webp" alt="MOHAJER MOBIN STEEL" class="main-logo-img">',
      '<span class="logo-glow-line" aria-hidden="true"></span></a>',
      '<nav class="nav-links" id="navLinks" aria-label="' + (isEnglish ? 'Main navigation' : 'منوی اصلی') + '">',
      '<a href="/#mainLandingView" id="navHomeLink">' + labels.home + '</a>',
      '<a href="/#catalogSectionAnchor" id="navProductsLink">' + labels.products + '</a>',
      '<a href="/#departments" id="navDepartmentsLink">' + labels.departments + '</a>',
      '<a href="/#about" id="navAboutLink">' + labels.about + '</a>',
      '<a href="/#contactView" id="navContactLink">' + labels.contact + '</a>',
      '<a href="/loading-transport/" id="navTransportLink" hidden>' + (isEnglish ? 'Loading &amp; Transport Services' : 'خدمات بارگیری و حمل') + '</a>',
      '<a href="/#specialSaleView" id="navSpecialSaleLink" class="special-offer-nav">' + labels.special + '</a>',
      '<a href="https://wa.me/message/4XJJK7VC6GWYD1" target="_blank" rel="noopener noreferrer" class="btn-quote mobile-only-quote"><span>' + labels.quote + '</span><svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></a>',
      '</nav><div class="header-actions">',
      '<button id="exitSiteBtn" class="btn-exit" type="button" aria-label="' + labels.exit + '" title="' + (isEnglish ? 'Exit' : 'خروج') + '"><svg aria-hidden="true" focusable="false" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg></button>',
      '<div class="lang-selector-container"><div class="lang-selector" id="langBtn" role="button" tabindex="0" aria-haspopup="listbox" aria-expanded="false" aria-controls="langDropdown" aria-label="' + labels.language + '"><span id="currentLang">' + lang.toUpperCase() + '</span><svg aria-hidden="true" focusable="false" class="chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg></div>',
      '<ul class="lang-dropdown" id="langDropdown" role="listbox" aria-label="Language">',
      '<li data-lang="en" role="option" aria-selected="' + (lang === 'en' ? 'true' : 'false') + '">EN</li>',
      '<li data-lang="fa" role="option" aria-selected="' + (lang === 'fa' ? 'true' : 'false') + '">FA</li>',
      '<li data-lang="ar" role="option" aria-selected="false">AR</li><li data-lang="ru" role="option" aria-selected="false">RU</li>',
      '</ul></div>',
      '<a href="https://wa.me/message/4XJJK7VC6GWYD1" target="_blank" rel="noopener noreferrer" class="btn-quote desktop-only-quote"><span>' + labels.quote + '</span><svg aria-hidden="true" focusable="false" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg></a>',
      '<button class="mobile-menu-toggle" id="mobileMenuBtn" type="button" aria-label="' + labels.menu + '" aria-expanded="false" aria-controls="navLinks"><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="28" height="28" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg></button>',
      '</div></header>'
    ].join('');

    var footerHtml = [
      '<footer class="main-footer-section new-white-footer" id="mainFooter"><div class="footer-container-new"><div class="footer-content-flex-new"><div class="footer-contact-grid-new">',
      '<div class="footer-info-col"><div class="f-icon-box"><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 12.84 12.84 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg></div><div class="f-text-box"><p dir="ltr" data-key="contact-phone-val">+98 51 3705 7124-5<br>+98 915 302 7342</p></div></div>',
      '<div class="footer-info-col"><div class="f-icon-box"><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg></div><div class="f-text-box"><p data-key="contact-email-val">info@mohajer-group.com</p></div></div>',
      '<div class="footer-info-col"><div class="f-icon-box"><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg></div><div class="f-text-box"><p data-key="contact-addr-val">Mashhad, Janbaz Blvd, Pazh Admin Center 2, Floor 3, Unit 313</p></div></div>',
      '</div><div class="footer-social-block-new"><span class="social-title-new" data-key="footer-social-title">' + labels.social + '</span><div class="footer-social-icons-new">',
      '<a href="https://www.instagram.com/invites/contact/?utm_source=ig_contact_invite&amp;utm_medium=copy_link&amp;utm_content=mjqk7ab" target="_blank" rel="noopener noreferrer" class="f-social-icon-new" aria-label="Instagram"><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg></a>',
      '<a href="https://t.me/Mtmsteel313" target="_blank" rel="noopener noreferrer" class="f-social-icon-new" aria-label="Telegram"><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg></a>',
      '<a href="https://chat.whatsapp.com/BYjE96DaIzA84qHml19v6" target="_blank" rel="noopener noreferrer" class="f-social-icon-new" aria-label="WhatsApp"><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg></a>',
      '</div></div></div><div class="footer-copyright-new"><div class="copyright-line"></div><div class="copyright-content"><span data-key="footer-copyright-text">' + labels.copyright + '</span><div class="copyright-icon-new"><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg></div></div><div class="copyright-line"></div></div></div></footer>'
    ].join('');

    var oldHeader = document.querySelector('body > header, body header');
    if (oldHeader) oldHeader.outerHTML = headerHtml;
    else document.body.insertAdjacentHTML('afterbegin', headerHtml);
    var oldFooters = Array.prototype.slice.call(document.querySelectorAll('footer'));
    if (oldFooters.length) {
      oldFooters[0].outerHTML = footerHtml;
      oldFooters.slice(1).forEach(function (node) { node.remove(); });
    } else document.body.insertAdjacentHTML('beforeend', footerHtml);

    // Completely remove the shared footer from the DOM while the Contact view is active.
    // Keep a placeholder so it can be restored when the visitor leaves Contact.
    var contactView = document.getElementById('contactView');
    var sharedFooter = document.getElementById('mainFooter');
    var footerPlaceholder = null;
    if (sharedFooter && sharedFooter.parentNode) {
      footerPlaceholder = document.createComment('shared-footer-position');
      sharedFooter.parentNode.insertBefore(footerPlaceholder, sharedFooter);
    }
    function syncContactFooter() {
      if (!contactView || !sharedFooter || !footerPlaceholder) return;
      var contactIsVisible = window.getComputedStyle(contactView).display !== 'none' &&
        contactView.getAttribute('aria-hidden') !== 'true' &&
        !contactView.hidden;
      if (contactIsVisible && sharedFooter.parentNode) {
        sharedFooter.remove();
      } else if (!contactIsVisible && !sharedFooter.parentNode && footerPlaceholder.parentNode) {
        footerPlaceholder.parentNode.insertBefore(sharedFooter, footerPlaceholder.nextSibling);
      }
    }
    if (contactView && sharedFooter && footerPlaceholder) {
      syncContactFooter();
      var contactViewObserver = new MutationObserver(syncContactFooter);
      contactViewObserver.observe(contactView, {
        attributes: true,
        attributeFilter: ['style', 'class', 'hidden', 'aria-hidden']
      });
      if (contactView.parentElement) {
        contactViewObserver.observe(contactView.parentElement, {
          attributes: true,
          attributeFilter: ['style', 'class', 'hidden']
        });
      }
    }

    var menuButton = document.getElementById('mobileMenuBtn');
    var nav = document.getElementById('navLinks');
    if (menuButton && nav) {
      menuButton.addEventListener('click', function (event) {
        event.stopPropagation();
        var open = nav.classList.toggle('active');
        menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      nav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          nav.classList.remove('active');
          menuButton.setAttribute('aria-expanded', 'false');
        });
      });
      document.addEventListener('click', function (event) {
        if (nav.classList.contains('active') && !nav.contains(event.target) && !menuButton.contains(event.target)) {
          nav.classList.remove('active');
          menuButton.setAttribute('aria-expanded', 'false');
        }
      });
      window.addEventListener('scroll', function () {
        if (nav.classList.contains('active')) {
          nav.classList.remove('active');
          menuButton.setAttribute('aria-expanded', 'false');
        }
      }, { passive: true });
    }

    var langButton = document.getElementById('langBtn');
    var langDropdown = document.getElementById('langDropdown');
    function languageDestination(target) {
      var basePath = isEnglish ? path.slice(3) : path;
      if (!basePath || basePath.charAt(0) !== '/') basePath = '/' + basePath;
      if (target === 'ar' || target === 'ru') return '/';
      if (target === 'fa') return basePath;
      var candidate = '/en' + basePath;
      var supported = {
        '/en/': true, '/en/steel-export/': true, '/en/trading/': true,
        '/en/products/rebar/': true, '/en/products/steel-billet/': true,
        '/en/products/steel-plate/': true, '/en/products/steel-slab/': true
      };
      return supported[candidate] ? candidate : '/en/';
    }
    if (langButton && langDropdown) {
      langButton.addEventListener('click', function (event) {
        event.stopPropagation();
        var open = !langDropdown.classList.contains('show');
        langDropdown.classList.toggle('show', open);
        langButton.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      langButton.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); langButton.click(); }
      });
      langDropdown.querySelectorAll('li[data-lang]').forEach(function (item) {
        item.addEventListener('click', function () {
          var target = item.getAttribute('data-lang');
          try { window.localStorage.setItem('selectedLanguage', target); } catch (error) {}
          window.location.assign(languageDestination(target));
        });
      });
      document.addEventListener('click', function (event) {
        if (!langDropdown.contains(event.target) && !langButton.contains(event.target)) {
          langDropdown.classList.remove('show');
          langButton.setAttribute('aria-expanded', 'false');
        }
      });
    }
    var exitButton = document.getElementById('exitSiteBtn');
    if (exitButton) exitButton.addEventListener('click', function () {
      var message = lang === 'fa' ? 'آیا مطمئن هستید که می‌خواهید از سایت خارج شوید؟' : 'Are you sure you want to exit?';
      if (window.confirm(message)) window.location.href = 'https://www.google.com';
    });
    var mainHeader = document.getElementById('sharedMainHeader');
    function updateScrollState() {
      if (mainHeader) mainHeader.classList.toggle('scrolled', window.scrollY > 12);
    }
    updateScrollState();
    window.addEventListener('scroll', updateScrollState, { passive: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initSharedChrome, { once: true });
  else initSharedChrome();
})();