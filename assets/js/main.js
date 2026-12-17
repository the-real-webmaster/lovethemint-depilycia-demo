(function () {
  // mobile menu
  var burger = document.getElementById('burger');
  var menu = document.getElementById('menu');
  burger.addEventListener('click', function () {
    var open = menu.classList.toggle('is-open');
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  // services submenu: toggles on click (touch screens, mobile menu)
  var subToggle = document.querySelector('.menu__sub-toggle');
  var subItem = subToggle.parentElement;
  subToggle.addEventListener('click', function (e) {
    e.preventDefault();
    var open = subItem.classList.toggle('is-open');
    subToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  document.addEventListener('click', function (e) {
    if (!subItem.contains(e.target)) {
      subItem.classList.remove('is-open');
      subToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // close mobile menu after choosing an anchor
  menu.querySelectorAll('a[href^="#"]:not(.menu__sub-toggle)').forEach(function (a) {
    a.addEventListener('click', function () {
      menu.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
    });
  });

  // popups
  document.querySelectorAll('[data-popup]').forEach(function (b) {
    b.addEventListener('click', function (e) {
      var d = document.getElementById(b.getAttribute('data-popup'));
      if (!d) { return; }
      e.preventDefault();
      d.showModal();
    });
  });
  document.querySelectorAll('dialog.popup').forEach(function (d) {
    d.querySelector('[data-close]').addEventListener('click', function () { d.close(); });
    d.addEventListener('click', function (e) { if (e.target === d) { d.close(); } });
  });

  // demo forms: check required fields, send nothing
  document.querySelectorAll('dialog.popup form').forEach(function (f) {
    var msg = f.querySelector('.form__msg');
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      f.querySelectorAll('input[required]').forEach(function (i) {
        var bad = !i.value.trim();
        i.classList.toggle('is-error', bad);
        if (bad) { ok = false; }
      });
      msg.textContent = ok ? 'Демо-версия: заявка не отправляется.' : 'Заполните имя и номер телефона.';
    });
  });

  // reviews slider
  var slider = document.getElementById('slider');
  var slides = slider.querySelectorAll('.review');
  var dots = slider.querySelector('.slider__dots');
  var current = 0;
  slides.forEach(function (s, i) {
    var dot = document.createElement('button');
    dot.type = 'button';
    dot.setAttribute('role', 'tab');
    dot.setAttribute('aria-label', 'Отзыв ' + (i + 1));
    dot.addEventListener('click', function () { show(i); });
    dots.appendChild(dot);
  });
  function show(i) {
    current = (i + slides.length) % slides.length;
    slides.forEach(function (s, k) {
      s.classList.toggle('is-active', k === current);
      s.setAttribute('aria-hidden', k === current ? 'false' : 'true');
    });
    dots.querySelectorAll('button').forEach(function (d, k) {
      d.setAttribute('aria-selected', k === current ? 'true' : 'false');
    });
  }
  slider.querySelectorAll('.slider__arrow').forEach(function (a) {
    a.addEventListener('click', function () { show(current + Number(a.getAttribute('data-dir'))); });
  });
  var startX = null;
  slider.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
  slider.addEventListener('touchend', function (e) {
    if (startX === null) { return; }
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 40) { show(current + (dx < 0 ? 1 : -1)); }
    startX = null;
  });
  show(0);

  // map: Yandex JS API, loaded when the block comes near the screen
  var mapEl = document.getElementById('map');
  var lat = Number(mapEl.dataset.lat), lng = Number(mapEl.dataset.lng), zoom = Number(mapEl.dataset.zoom);
  function mapFallback() {
    mapEl.outerHTML = '<iframe src="https://yandex.ru/map-widget/v1/?ll=' + lng + '%2C' + lat + '&z=' + zoom + '&pt=' + lng + '%2C' + lat + '%2Cpm2grm" title="' + mapEl.dataset.title + ' на карте" allowfullscreen></iframe>';
  }
  function mapInit() {
    var sc = document.createElement('script');
    sc.src = 'https://api-maps.yandex.ru/2.1/?lang=ru_RU';
    sc.onerror = mapFallback;
    sc.onload = function () {
      ymaps.ready(function () {
        var m = new ymaps.Map(mapEl, { center: [lat, lng], zoom: zoom, controls: [] }, { autoFitToViewport: 'always' });
        m.controls.add(new ymaps.control.ZoomControl({ options: { size: 'small', position: { right: 10, top: 10 } } }));
        m.behaviors.disable('scrollZoom');
        m.geoObjects.add(new ymaps.Placemark([lat, lng], { hintContent: mapEl.dataset.title, balloonContent: mapEl.dataset.title }, { preset: 'islands#darkGreenDotIcon' }));
      });
    };
    document.head.appendChild(sc);
  }
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { io.disconnect(); mapInit(); }
    }, { rootMargin: '400px' });
    io.observe(mapEl);
  } else { mapInit(); }

  // "Мы на связи" button on phones
  var fab = document.getElementById('fab');
  var fabBtn = fab.querySelector('.contact-fab__toggle');
  fabBtn.addEventListener('click', function () {
    var open = fab.classList.toggle('is-open');
    fabBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();
