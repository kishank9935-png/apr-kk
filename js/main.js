(function () {
  var P = [
    { n: 'Rajpura Phase 1', r: 2500, u: 'project-rajpura.html' },
    { n: 'Ugapur, Bhadohi', r: 1300, u: 'project-ugapur.html' },
    { n: 'Kanshraipur', r: 2300, u: 'project-kanshraipur.html' },
    { n: 'Chauri Bazar', r: 1300, u: 'project-chauri.html' },
    { n: 'Gosai Bazar, Gyanpur', r: 1000, u: 'project-gosai.html' },
    { n: 'Parjapatpur, Bhadohi', r: 1200, u: 'project-parjapatpur.html' }
  ];

  var S = [500, 600, 800, 1000, 1200, 1500, 1800, 2000, 2400, 3000];
  var B = [3, 5, 7, 10, 15, 20, 30, 50];
  var WA = 'https://wa.me/916392199296';
  var TEL = 'tel:+916392199296';

  var $ = function (id) {
    return document.getElementById(id);
  };

  var M = function (n) {
    return '₹' + Math.round(n).toLocaleString('en-IN');
  };

  function opt(id, v, t) {
    var s = $(id);
    if (!s) return;
    var o = document.createElement('option');
    o.value = v;
    o.textContent = t;
    s.appendChild(o);
  }

  P.forEach(function (p, i) {
    opt('loc', i, p.n + ' (' + M(p.r) + ' / Sq. Ft.)');
    opt('fproj', p.n, p.n);
    opt('bk-proj', i, p.n + ' (' + M(p.r) + ' / Sq. Ft.)');
  });
  S.forEach(function (s) {
    opt('size', s, s + ' Sq. Ft.');
    opt('psize', s, s + ' Sq. Ft.');
    opt('bk-size', s, s + ' Sq. Ft.');
  });
  B.forEach(function (b) {
    opt('b1', b * 100000, 'Up to ₹' + b + ' Lakh');
    opt('b2', b * 100000, '₹' + b + ' Lakh');
  });

  if ($('yr')) {
    $('yr').textContent = new Date().getFullYear();
  }

  // Fallback if images are placed flat in root instead of images/ folder
  function fixImgSrc(img) {
    var s = img.getAttribute('src') || '';
    if (s.indexOf('images/') === 0 && !img.dataset.retried) {
      img.dataset.retried = '1';
      img.src = s.slice(7);
    }
  }
  document.querySelectorAll('img').forEach(function (img) {
    img.addEventListener('error', function () {
      fixImgSrc(img);
    });
    if (img.complete && img.naturalWidth === 0) {
      fixImgSrc(img);
    }
  });

  // Mobile Menu & Dropdown
  var nav = $('nav');
  var bg = $('bg');
  var pm = $('pm');

  if (bg && nav) {
    bg.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('open');
      bg.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    document.addEventListener('click', function (e) {
      if (
        window.innerWidth <= 1080 &&
        nav.classList.contains('open') &&
        !nav.contains(e.target) &&
        !bg.contains(e.target)
      ) {
        nav.classList.remove('open');
        bg.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (pm && pm.firstElementChild) {
    pm.firstElementChild.addEventListener('click', function (e) {
      if (window.innerWidth <= 1080 && !pm.classList.contains('open')) {
        e.preventDefault();
        pm.classList.add('open');
      }
    });
  }

  // Smooth Scroll triggers
  document.querySelectorAll('[data-go]').forEach(function (b) {
    b.addEventListener('click', function () {
      var target = $(b.dataset.go);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Project Image Sliders (Hero 6-project showcase, cards, about, project detail hero)
  document.querySelectorAll('[data-slider]').forEach(function (slider) {
    var track = slider.querySelector('.proj-track');
    var slides = track ? track.querySelectorAll('img') : [];
    if (!track || slides.length <= 1) return;

    var dots = slider.querySelectorAll('.proj-dot');
    var prev = slider.querySelector('.proj-nav.prev');
    var next = slider.querySelector('.proj-nav.next');
    var capWrap = slider.parentElement ? slider.parentElement.querySelector('.frame-caption') : null;
    var capTitle = capWrap ? capWrap.querySelector('[data-cap-title]') : null;
    var capSub = capWrap ? capWrap.querySelector('[data-cap-sub]') : null;
    var capRate = capWrap ? capWrap.querySelector('[data-cap-rate]') : null;
    var cur = 0;
    var timer = null;

    function go(i) {
      cur = (i + slides.length) % slides.length;
      track.style.transform = 'translateX(-' + cur * 100 + '%)';
      dots.forEach(function (d, idx) {
        d.classList.toggle('on', idx === cur);
      });
      var activeImg = slides[cur];
      if (activeImg && capTitle && activeImg.dataset.title) {
        capTitle.textContent = activeImg.dataset.title;
      }
      if (activeImg && capSub && activeImg.dataset.sub) {
        capSub.textContent = activeImg.dataset.sub;
      }
      if (activeImg && capRate && activeImg.dataset.rate) {
        capRate.textContent = activeImg.dataset.rate;
      }
    }

    function start() {
      stop();
      timer = setInterval(function () {
        go(cur + 1);
      }, 3200);
    }

    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    if (prev) {
      prev.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        go(cur - 1);
        start();
      });
    }

    if (next) {
      next.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        go(cur + 1);
        start();
      });
    }

    dots.forEach(function (d, idx) {
      d.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        go(idx);
        start();
      });
    });

    slider.addEventListener('mouseenter', stop);
    slider.addEventListener('mouseleave', start);
    start();
  });

  // Home Plot Calculator (Pure English)
  var res = $('res');
  function card(label, val) {
    return '<div class="rc"><small>' + label + '</small><strong>' + val + '</strong></div>';
  }

  document.querySelectorAll('.tab').forEach(function (t) {
    t.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (x) {
        x.classList.remove('on');
      });
      t.classList.add('on');
      if ($('m-loc')) $('m-loc').style.display = t.dataset.m === 'loc' ? 'block' : 'none';
      if ($('m-bud')) $('m-bud').style.display = t.dataset.m === 'bud' ? 'block' : 'none';
      if (res) res.style.display = 'none';
    });
  });

  if ($('c1')) {
    $('c1').addEventListener('click', function () {
      var i = $('loc').value;
      var s = +$('size').value;
      var b = +$('b1').value;
      if (i === '' || !s || !b) {
        alert('Please select a project location, plot size, and budget.');
        return;
      }
      var p = P[i];
      var total = s * p.r;
      var msg =
        'Hello APR Group, I calculated an estimate for ' +
        p.n +
        ' (' +
        s +
        ' Sq. Ft., estimated price ' +
        M(total) +
        '). Please share available plots.';
      res.innerHTML =
        '<h3>Your Plot Price Estimate</h3>' +
        '<div class="rg">' +
        card('Selected Project', p.n) +
        card('Selected Plot Area', s + ' Sq. Ft.') +
        card('Rate Per Sq. Ft.', M(p.r)) +
        card('Estimated Total Price', M(total)) +
        '</div>' +
        '<div class="res-actions">' +
        '<p style="margin:0;color:var(--navy);font-weight:600">' +
        (total <= b
          ? 'This plot fits within your selected budget of ' + M(b) + '.'
          : 'This plot exceeds your selected budget by ' + M(total - b) + '. Consider a smaller plot size or another location.') +
        '</p>' +
        '<div class="btn-set-3">' +
        '<button class="btn b" type="button" data-book-idx="' + i + '" data-book-size="' + s + '">Book</button>' +
        '<a class="btn g" target="_blank" rel="noopener" href="' + WA + '?text=' + encodeURIComponent(msg) + '">WhatsApp</a>' +
        '<a class="btn c-btn" href="' + TEL + '">Call</a>' +
        '</div></div>';
      res.style.display = 'block';
    });
  }

  if ($('c2')) {
    $('c2').addEventListener('click', function () {
      var b = +$('b2').value;
      if (!b) {
        alert('Please select your total budget.');
        return;
      }
      var html = '<h3>Estimated Plot Area Within ' + M(b) + '</h3><div class="rg">';
      P.forEach(function (p) {
        var area = Math.floor(b / p.r);
        html +=
          '<div class="rc"><small>' +
          p.n +
          ' (' +
          M(p.r) +
          ' / Sq. Ft.)</small><strong>Approximately ' +
          area.toLocaleString('en-IN') +
          ' Sq. Ft.</strong><br><a href="' +
          p.u +
          '">View Project Details</a></div>';
      });
      res.innerHTML =
        html +
        '</div><p style="margin:14px 0 0;font-size:13px">Estimated area equals your budget divided by the listed rate per square foot. Please confirm final plot dimensions and charges with APR Group.</p>';
      res.style.display = 'block';
    });
  }

  // Project Detail Page Calculator (Pure English)
  if ($('pcalc')) {
    $('pcalc').addEventListener('click', function () {
      var s = +$('psize').value;
      var r = +$('pcalc').dataset.rate;
      if (!s) {
        alert('Please choose a plot size.');
        return;
      }
      $('pout').innerHTML =
        'Estimated price for <b>' + s + ' Sq. Ft.</b>: <b style="color:var(--green);font-size:1.1rem">' + M(s * r) + '</b>';
    });
  }

  // Contact / WhatsApp Form
  var f = $('f');
  if (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('fn').value.trim();
      var phone = $('fp').value.trim();
      var proj = $('fproj') && $('fproj').value ? $('fproj').value : 'Any Bhadohi Location';
      var msg = $('fm').value.trim();
      var full =
        'NEW ENQUIRY - APR GROUP\n' +
        'Name: ' + name + '\n' +
        'Phone: ' + phone + '\n' +
        'Project: ' + proj + '\n' +
        (msg ? 'Message: ' + msg + '\n' : '') +
        'Page: ' + window.location.href;
      window.open(WA + '?text=' + encodeURIComponent(full), '_blank', 'noopener');
    });
  }

  // Plot Booking Modal System (Direct WhatsApp Notification)
  var bkModal = $('bk-modal');
  var bkProj = $('bk-proj');
  var bkSize = $('bk-size');
  var bkEst = $('bk-est');
  var bkForm = $('bk-form');

  function updateBkEst() {
    if (!bkEst || !bkProj || !bkSize) return;
    var pi = bkProj.value;
    var s = +bkSize.value;
    if (pi !== '' && s) {
      var p = P[pi];
      bkEst.innerHTML =
        '<span>' + p.n + ' - ' + s + ' Sq. Ft. (' + M(p.r) + ' / Sq. Ft.)</span>' +
        '<strong>Estimated: ' + M(s * p.r) + '</strong>';
    } else if (pi !== '') {
      var pOnly = P[pi];
      bkEst.innerHTML =
        '<span>' + pOnly.n + ' Listed Rate</span>' +
        '<strong>' + M(pOnly.r) + ' / Sq. Ft.</strong>';
    } else {
      bkEst.innerHTML =
        '<span>Select a project and plot size for an instant estimate</span>' +
        '<strong>₹1,000+ / Sq. Ft.</strong>';
    }
  }

  function openBooking(projIdx, plotSize) {
    if (!bkModal) return;
    if (projIdx !== undefined && projIdx !== '' && bkProj) {
      bkProj.value = String(projIdx);
    }
    if (plotSize && bkSize) {
      bkSize.value = String(plotSize);
    }
    updateBkEst();
    bkModal.classList.add('on');
    if (nav && nav.classList.contains('open')) {
      nav.classList.remove('open');
      if (bg) bg.setAttribute('aria-expanded', 'false');
    }
  }

  document.addEventListener('click', function (e) {
    var trigger = e.target.closest('[data-book], [data-book-idx]');
    if (!trigger) return;
    e.preventDefault();
    var idx = trigger.dataset.bookIdx !== undefined ? trigger.dataset.bookIdx : trigger.dataset.book;
    var sz = trigger.dataset.bookSize || ($('psize') ? $('psize').value : '');
    openBooking(idx === 'open' ? '' : idx, sz);
  });

  if (bkProj) bkProj.addEventListener('change', updateBkEst);
  if (bkSize) bkSize.addEventListener('change', updateBkEst);
  if ($('bk-close')) {
    $('bk-close').addEventListener('click', function () {
      bkModal.classList.remove('on');
    });
  }
  if (bkModal) {
    bkModal.addEventListener('click', function (e) {
      if (e.target === bkModal) bkModal.classList.remove('on');
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && bkModal && bkModal.classList.contains('on')) {
      bkModal.classList.remove('on');
    }
  });

  if (bkForm) {
    bkForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = $('bk-name').value.trim();
      var phone = $('bk-phone').value.trim();
      var pi = bkProj.value;
      var s = +bkSize.value;
      var type = $('bk-type').value;
      var visit = $('bk-date').value;
      var note = $('bk-note').value.trim();

      if (!name || !phone || pi === '' || !s) {
        alert('Please enter your name, phone number, project location, and plot size.');
        return;
      }

      var p = P[pi];
      var est = s * p.r;
      var refId = 'APR-' + Math.floor(100000 + Math.random() * 900000);
      var msg =
        'NEW PLOT BOOKING REQUEST\n' +
        'Booking Reference: ' + refId + '\n' +
        'Request Type: ' + type + '\n' +
        'Customer Name: ' + name + '\n' +
        'Mobile / WhatsApp: ' + phone + '\n' +
        'Project Location: ' + p.n + '\n' +
        'Plot Size: ' + s + ' Sq. Ft.\n' +
        'Rate Per Sq. Ft.: ' + M(p.r) + '\n' +
        'Estimated Price: ' + M(est) + '\n' +
        (visit ? 'Preferred Visit Date: ' + visit + '\n' : '') +
        (note ? 'Additional Note: ' + note + '\n' : '') +
        'Submitted From: ' + window.location.href;

      if ($('bk-status')) {
        $('bk-status').innerHTML =
          'Booking <b>' + refId + '</b> prepared. Opening WhatsApp to send your details to APR Group (+91 63921 99296).';
        $('bk-status').style.display = 'block';
      }
      window.open(WA + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    });
  }

  // Filter Buttons (Projects & Gallery)
  document.querySelectorAll('[data-filter]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var group = btn.dataset.group || 'filter';
      var val = btn.dataset.filter;
      document.querySelectorAll('[data-filter][data-group="' + group + '"]').forEach(function (b) {
        b.classList.remove('on');
      });
      btn.classList.add('on');
      document.querySelectorAll('[data-cat]').forEach(function (item) {
        var cats = (item.dataset.cat || '').split(',');
        var show = val === 'all' || cats.indexOf(val) !== -1;
        item.style.display = show ? '' : 'none';
      });
    });
  });

  // Lightbox Gallery with Prev / Next / Escape
  var lb = $('lb');
  if (lb) {
    var lbImg = $('lb-img');
    var lbCap = $('lb-cap');
    var items = [];
    var idx = 0;

    function refreshItems() {
      items = Array.prototype.slice.call(document.querySelectorAll('.gal-item')).filter(function (el) {
        return el.style.display !== 'none';
      });
    }

    function openAt(i) {
      if (!items.length) return;
      idx = (i + items.length) % items.length;
      var item = items[idx];
      var thumb = item.querySelector('img');
      var href = item.getAttribute('href');
      if (thumb && thumb.dataset.retried === '1' && href.indexOf('images/') === 0) {
        href = href.slice(7);
      }
      delete lbImg.dataset.retried;
      lbImg.src = href;
      lbImg.alt = item.dataset.caption || 'APR Group Site Photo';
      if (lbCap) lbCap.textContent = item.dataset.caption || '';
      lb.classList.add('on');
    }

    document.querySelectorAll('.gal-item').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        refreshItems();
        var i = items.indexOf(a);
        openAt(i >= 0 ? i : 0);
      });
    });

    if ($('lb-close')) $('lb-close').addEventListener('click', function () { lb.classList.remove('on'); });
    if ($('lb-prev')) $('lb-prev').addEventListener('click', function (e) { e.stopPropagation(); openAt(idx - 1); });
    if ($('lb-next')) $('lb-next').addEventListener('click', function (e) { e.stopPropagation(); openAt(idx + 1); });

    lb.addEventListener('click', function (e) {
      if (e.target === lb) lb.classList.remove('on');
    });

    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('on')) return;
      if (e.key === 'Escape') lb.classList.remove('on');
      if (e.key === 'ArrowLeft') openAt(idx - 1);
      if (e.key === 'ArrowRight') openAt(idx + 1);
    });
  }
})();
