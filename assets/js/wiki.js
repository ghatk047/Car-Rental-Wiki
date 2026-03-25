/* Hertz Car Rental Wiki -- wiki.js */
(function () {
  'use strict';

  /* -- Lightbox -- */
  var overlay = document.createElement('div');
  overlay.className = 'lightbox-overlay';
  var lbImg = document.createElement('img');
  overlay.appendChild(lbImg);
  document.body.appendChild(overlay);

  document.querySelectorAll('a[data-lightbox]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      lbImg.src = a.href;
      lbImg.alt = a.dataset.title || '';
      overlay.classList.add('active');
    });
  });
  overlay.addEventListener('click', function () {
    overlay.classList.remove('active');
    lbImg.src = '';
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { overlay.classList.remove('active'); lbImg.src = ''; }
  });
})();
