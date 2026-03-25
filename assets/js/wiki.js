/* Hertz Car Rental Wiki -- wiki.js */
(function () {
  'use strict';

  /* -- Sidebar collapse toggle -- */
  var sidebar = document.getElementById('sidebar');
  var sidebarToggle = document.getElementById('sidebarToggle');
  var topbarToggle  = document.getElementById('topbarToggle');

  function collapseState() {
    try { return localStorage.getItem('sidebarCollapsed') === '1'; } catch(e) { return false; }
  }
  function setCollapseState(v) {
    try { localStorage.setItem('sidebarCollapsed', v ? '1' : '0'); } catch(e) {}
  }

  if (sidebar) {
    if (collapseState()) sidebar.classList.add('collapsed');

    if (sidebarToggle) {
      sidebarToggle.addEventListener('click', function () {
        var c = sidebar.classList.toggle('collapsed');
        setCollapseState(c);
      });
    }

    /* Mobile overlay toggle */
    if (topbarToggle) {
      topbarToggle.addEventListener('click', function () {
        sidebar.classList.toggle('mobile-open');
      });
    }

    /* -- L1 domain accordion -- */
    sidebar.querySelectorAll('.nav-l1').forEach(function (el) {
      el.addEventListener('click', function (e) {
        if (sidebar.classList.contains('collapsed')) return;
        var domain = el.closest('.nav-domain');
        if (!domain) return;
        /* Close siblings */
        sidebar.querySelectorAll('.nav-domain.open').forEach(function (d) {
          if (d !== domain) d.classList.remove('open');
        });
        domain.classList.toggle('open');
        e.preventDefault();
        /* Navigate after small delay so accordion opens first */
        var href = el.getAttribute('href');
        if (href && href !== '#') setTimeout(function(){ window.location.href = href; }, 120);
      });
    });

    /* -- L2 accordion -- */
    sidebar.querySelectorAll('.nav-l2-title').forEach(function (el) {
      el.addEventListener('click', function (e) {
        var group = el.closest('.nav-l2-group');
        if (!group) return;
        group.classList.toggle('open');
        e.preventDefault();
        var href = el.getAttribute('href');
        if (href && href !== '#') setTimeout(function(){ window.location.href = href; }, 120);
      });
    });
  }

  /* -- Lightbox -- */
  var overlay  = document.getElementById('lightbox');
  var lbImg    = document.getElementById('lightboxImg');

  if (overlay && lbImg) {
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
  }

})();
