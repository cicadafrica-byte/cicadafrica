/* ═══════════════════════════════════════════════════════════
   CICAD AFRICA — Interactions « Premium » v3
   Tout est progressif : sans JS le site reste lisible,
   et prefers-reduced-motion désactive les animations continues.
═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var NS = 'http://www.w3.org/2000/svg';
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function fr(v, d) { return v.toFixed(d).replace('.', ','); }

  /* Courbe lissée (Catmull-Rom → Bézier) */
  function smooth(p) {
    var d = 'M' + p[0][0].toFixed(1) + ',' + p[0][1].toFixed(1);
    for (var i = 0; i < p.length - 1; i++) {
      var p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
      d += ' C' + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + ',' + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) +
           ' ' + (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + ',' + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) +
           ' ' + p2[0].toFixed(1) + ',' + p2[1].toFixed(1);
    }
    return d;
  }
  function drawIn(path, ms) {
    var len = path.getTotalLength();
    path.style.transition = 'none';
    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = len;
    path.getBoundingClientRect();
    path.style.transition = 'stroke-dashoffset ' + ms + 'ms cubic-bezier(.16,1,.3,1)';
    path.style.strokeDashoffset = 0;
  }

  /* ───────── 1. Progression de lecture + chronologie ───────── */
  var prog = $('#scroll-progress'), tl = $('#tl'), tlSteps = $$('.tl__step'), ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (prog) prog.style.transform = 'scaleX(' + (max > 0 ? clamp(window.scrollY / max, 0, 1) : 0) + ')';
      if (tl) {
        var r = tl.getBoundingClientRect(), vh = window.innerHeight;
        var p = clamp((vh * 0.78 - r.top) / (r.height * 0.9 + 140), 0, 1);
        tl.style.setProperty('--p', p.toFixed(3));
        tlSteps.forEach(function (s, i) { s.classList.toggle('is-on', p * tlSteps.length > i + 0.12 || (i === 0 && p > 0.02)); });
      }
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ───────── 2. Réseau de données (canvas) dans l'accueil ───────── */
  (function network() {
    var cv = $('#hero-net'); if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d'), hero = cv.parentElement;
    var W = 0, H = 0, dpr = 1, nodes = [], mx = -9999, my = -9999, raf = 0, visible = true;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      var r = hero.getBoundingClientRect(); W = r.width; H = r.height;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(clamp(W * H / 26000, 18, 62));
      nodes = [];
      for (var i = 0; i < n; i++) {
        nodes.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .28, vy: (Math.random() - .5) * .28, r: i % 7 === 0 ? 2.6 : 1.3 + Math.random() * .9, hub: i % 7 === 0 });
      }
      if (reduce) frame(true);
    }
    function frame(still) {
      ctx.clearRect(0, 0, W, H);
      var i, j, a, b, d, link = 140;
      for (i = 0; i < nodes.length; i++) {
        a = nodes[i];
        if (!still) {
          a.x += a.vx; a.y += a.vy;
          if (a.x < -20) a.x = W + 20; else if (a.x > W + 20) a.x = -20;
          if (a.y < -20) a.y = H + 20; else if (a.y > H + 20) a.y = -20;
        }
        for (j = i + 1; j < nodes.length; j++) {
          b = nodes[j]; d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < link) {
            ctx.strokeStyle = 'rgba(140,230,236,' + ((1 - d / link) * 0.26).toFixed(3) + ')';
            ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
        d = Math.hypot(a.x - mx, a.y - my);
        if (d < 200) {
          ctx.strokeStyle = 'rgba(25,211,197,' + ((1 - d / 200) * 0.55).toFixed(3) + ')';
          ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mx, my); ctx.stroke();
        }
        ctx.fillStyle = a.hub ? 'rgba(25,211,197,.95)' : 'rgba(190,246,242,.65)';
        ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, 6.2832); ctx.fill();
        if (a.hub) { ctx.strokeStyle = 'rgba(25,211,197,.28)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(a.x, a.y, a.r + 5, 0, 6.2832); ctx.stroke(); }
      }
      if (!still && visible) raf = requestAnimationFrame(function () { frame(false); });
    }
    function start() { if (reduce || raf) return; raf = requestAnimationFrame(function () { frame(false); }); }
    function stop() { cancelAnimationFrame(raf); raf = 0; }

    resize();
    window.addEventListener('resize', function () { resize(); });
    hero.addEventListener('pointermove', function (e) { var r = hero.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
    hero.addEventListener('pointerleave', function () { mx = my = -9999; });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; visible ? start() : stop(); }, { threshold: 0 }).observe(hero);
    } else start();
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : (visible && start()); });
    start();
  })();

  /* ───────── 3. Tableau de bord d'accueil : compteurs, courbe, inclinaison ───────── */
  (function heroDash() {
    var dash = $('#hero-dash'), vis = $('#hero-visual'), hero = $('.hero'); if (!dash) return;

    $$('[data-count]', dash).forEach(function (el) {
      var to = parseFloat(el.getAttribute('data-count')), dec = +el.getAttribute('data-dec') || 0;
      if (reduce) { el.textContent = fr(to, dec); return; }
      el.textContent = fr(0, dec);
      setTimeout(function () {
        var t0 = null;
        (function step(t) {
          if (!t0) t0 = t; var p = clamp((t - t0) / 1400, 0, 1), e = 1 - Math.pow(1 - p, 3);
          el.textContent = fr(to * e, dec); if (p < 1) requestAnimationFrame(step);
        })(performance.now());
      }, 800);
    });

    var svg = $('#hero-chart');
    if (svg) {
      var data = [34, 38, 36, 44, 41, 52, 49, 60, 57, 68, 64, 78], mn = 30, mxv = 80, W = 400, H = 110;
      var pts = data.map(function (v, i) { return [i * (W / 11), 10 + (1 - (v - mn) / (mxv - mn)) * 84]; });
      var line = smooth(pts), last = pts[pts.length - 1];
      svg.innerHTML =
        '<defs><linearGradient id="hg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#19D3C5" stop-opacity=".38"/><stop offset="1" stop-color="#19D3C5" stop-opacity="0"/></linearGradient></defs>' +
        '<path id="hg-area" d="' + line + ' L' + W + ',' + H + ' L0,' + H + ' Z" fill="url(#hg)" style="opacity:0;transition:opacity 1s ease .5s"/>' +
        '<path id="hg-line" d="' + line + '" fill="none" stroke="#19D3C5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle class="hero-pulse" cx="' + last[0] + '" cy="' + last[1] + '" r="4" fill="#19D3C5"/>' +
        '<circle cx="' + last[0] + '" cy="' + last[1] + '" r="4.2" fill="#fff" stroke="#19D3C5" stroke-width="2"/>';
      var lp = $('#hg-line', svg), ar = $('#hg-area', svg);
      if (!reduce) { setTimeout(function () { drawIn(lp, 1800); ar.style.opacity = 1; }, 700); } else { ar.style.opacity = 1; }
    }

    if (finePointer && !reduce && hero) {
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width - .5, ny = (e.clientY - r.top) / r.height - .5;
        dash.style.setProperty('--ry', (nx * 7).toFixed(2) + 'deg');
        dash.style.setProperty('--rx', (-ny * 6).toFixed(2) + 'deg');
        if (vis) { vis.style.setProperty('--tx', (nx * 2).toFixed(3)); vis.style.setProperty('--ty', (ny * 2).toFixed(3)); }
      });
      hero.addEventListener('pointerleave', function () {
        dash.style.setProperty('--ry', '0deg'); dash.style.setProperty('--rx', '0deg');
        if (vis) { vis.style.setProperty('--tx', 0); vis.style.setProperty('--ty', 0); }
      });
    }
  })();

  /* ───────── 4. Lueur qui suit la souris (cartes) ───────── */
  if (finePointer) {
    var SPOT = '.svc-card,.why-card,.feat,.sol-card,.saas-card,.form-dyn-card,.blog-card,.viz,.card,.testi-card';
    var sp = null, spE = null;
    document.addEventListener('pointermove', function (e) {
      spE = e; if (sp) return;
      sp = requestAnimationFrame(function () {
        sp = null; var t = spE.target.closest && spE.target.closest(SPOT); if (!t) return;
        var r = t.getBoundingClientRect();
        t.style.setProperty('--mx', (spE.clientX - r.left) + 'px'); t.style.setProperty('--my', (spE.clientY - r.top) + 'px');
      });
    }, { passive: true });
  }

  /* ───────── 5. Boutons magnétiques ───────── */
  if (finePointer && !reduce) {
    $$('[data-magnetic]').forEach(function (el) {
      el.addEventListener('pointermove', function (e) {
        var r = el.getBoundingClientRect();
        el.style.translate = clamp((e.clientX - r.left - r.width / 2) * .16, -8, 8) + 'px ' + clamp((e.clientY - r.top - r.height / 2) * .24, -6, 6) + 'px';
      });
      el.addEventListener('pointerleave', function () { el.style.translate = '0 0'; });
    });
  }

  /* ───────── 6. Courbe financière interactive (section Data) ───────── */
  (function viz() {
    var box = $('#viz'); if (!box) return;
    var svg = $('#viz-svg'), tip = $('#viz-tip'), chart = $('#viz-chart');
    var labelEl = $('#viz-label'), valEl = $('#viz-value'), deltaEl = $('#viz-delta');
    var tiles = $$('.tile', box);
    var MONTHS = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
    var M = {
      ca:       { label: "Chiffre d'affaires",            up: true,  d: [32, 34, 33, 37, 39, 38, 42, 44, 43, 47, 46, 48.2], f: function (v) { return fr(v, 1) + ' M'; } },
      marge:    { label: 'Marge nette',                   up: true,  d: [12.4, 12.9, 13.1, 13.8, 14.2, 14, 15.1, 15.9, 16.4, 17.2, 17.9, 18.7], f: function (v) { return fr(v, 1) + ' %'; } },
      tre:      { label: 'Trésorerie nette',              up: true,  d: [3.1, 3.4, 3, 4.2, 4.8, 4.5, 5.9, 6.4, 6.1, 7.8, 8.5, 9.4], f: function (v) { return fr(v, 1) + ' M'; } },
      charges:  { label: "Charges en % du chiffre d'affaires", up: false, d: [88, 87, 88, 86, 85, 86, 84, 83, 83, 81, 81, 80], f: function (v) { return Math.round(v) + ' %'; } },
      creances: { label: 'Délai de paiement clients',     up: false, d: [54, 53, 52, 50, 49, 48, 46, 45, 43, 42, 40, 38], f: function (v) { return Math.round(v) + ' j'; } },
      bfr:      { label: 'BFR (en jours de CA)',          up: false, d: [48, 47, 46, 45, 43, 42, 40, 38, 37, 35, 34, 32], f: function (v) { return Math.round(v) + ' j'; } }
    };
    var W = 640, H = 250, PL = 10, PR = 10, PT = 24, PB = 14, STEP = (W - PL - PR) / 11;
    var cur = 'ca', pts = [], prevVal = null, auto = null, userTouched = false, shown = false;

    function geo(d) {
      var mn = Math.min.apply(null, d), mx = Math.max.apply(null, d), pad = (mx - mn) * .18 || 1; mn -= pad; mx += pad;
      return d.map(function (v, i) { return [PL + i * STEP, PT + (1 - (v - mn) / (mx - mn)) * (H - PT - PB)]; });
    }
    function spark(svgEl, d) {
      var mn = Math.min.apply(null, d), mx = Math.max.apply(null, d), s = (mx - mn) || 1;
      svgEl.innerHTML = '<polyline fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" vector-effect="non-scaling-stroke" points="' +
        d.map(function (v, i) { return (i * 100 / 11).toFixed(1) + ',' + (21 - (v - mn) / s * 18).toFixed(1); }).join(' ') + '"/>';
    }
    function tween(el, from, to, f) {
      if (reduce || from == null) { el.textContent = f(to); return; }
      var t0 = null;
      (function step(t) { if (!t0) t0 = t; var p = clamp((t - t0) / 650, 0, 1), e = 1 - Math.pow(1 - p, 3); el.textContent = f(from + (to - from) * e); if (p < 1) requestAnimationFrame(step); })(performance.now());
    }

    tiles.forEach(function (t) {
      var k = t.getAttribute('data-k'), m = M[k], d = m.d;
      $('.tile__val', t).textContent = m.f(d[11]);
      var sk = $('.tile__spark', t); spark(sk, d);
      var good = m.up ? d[11] >= d[0] : d[11] <= d[0];
      sk.style.color = good ? '#34D7A6' : '#FF8A8A';
      t.addEventListener('click', function () { userTouched = true; select(k, true); });
    });

    function select(k, animate) {
      cur = k; var m = M[k]; pts = geo(m.d);
      tiles.forEach(function (t) { var on = t.getAttribute('data-k') === k; t.classList.toggle('is-active', on); t.setAttribute('aria-selected', on ? 'true' : 'false'); });
      labelEl.textContent = m.label;
      tween(valEl, prevVal, m.d[11], m.f); prevVal = m.d[11];
      var pct = (m.d[11] - m.d[0]) / m.d[0] * 100, good = m.up ? pct >= 0 : pct <= 0;
      deltaEl.className = 'viz__delta ' + (good ? 'up' : 'down') + (pct >= 0 ? ' dir-up' : ' dir-down');
      deltaEl.textContent = (pct >= 0 ? '+' : '−') + fr(Math.abs(pct), 1) + ' % sur 12 mois';

      var line = smooth(pts), base = H - PB, grid = '';
      for (var g = 0; g < 4; g++) { var y = PT + g * (H - PT - PB) / 3; grid += '<line x1="' + PL + '" x2="' + (W - PR) + '" y1="' + y + '" y2="' + y + '" stroke="rgba(255,255,255,.07)" stroke-dasharray="3 6"/>'; }
      svg.innerHTML =
        '<defs><linearGradient id="vg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#19D3C5" stop-opacity=".34"/><stop offset="1" stop-color="#19D3C5" stop-opacity="0"/></linearGradient></defs>' + grid +
        '<path id="v-area" d="' + line + ' L' + (W - PR) + ',' + base + ' L' + PL + ',' + base + ' Z" fill="url(#vg)" style="opacity:' + (animate ? 0 : 1) + ';transition:opacity .9s ease .35s"/>' +
        '<path id="v-line" d="' + line + '" fill="none" stroke="#19D3C5" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<line id="v-guide" y1="' + PT + '" y2="' + base + '" stroke="rgba(25,211,197,.5)" stroke-dasharray="3 4" style="opacity:0"/>' +
        '<circle id="v-dot" r="6" fill="#04101F" stroke="#19D3C5" stroke-width="3" style="opacity:0"/>' +
        '<circle id="v-end" cx="' + pts[11][0] + '" cy="' + pts[11][1] + '" r="5" fill="#fff" stroke="#19D3C5" stroke-width="3"/>';
      var l = $('#v-line', svg), a = $('#v-area', svg);
      if (animate && !reduce) { drawIn(l, 1100); requestAnimationFrame(function () { a.style.opacity = 1; }); }
    }

    function hover(e) {
      var r = svg.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W;
      var i = clamp(Math.round((x - PL) / STEP), 0, 11), p = pts[i], m = M[cur];
      var guide = $('#v-guide', svg), dot = $('#v-dot', svg); if (!guide || !dot) return;
      guide.setAttribute('x1', p[0]); guide.setAttribute('x2', p[0]); guide.style.opacity = 1;
      dot.setAttribute('cx', p[0]); dot.setAttribute('cy', p[1]); dot.style.opacity = 1;
      tip.innerHTML = m.f(m.d[i]) + '<small>' + MONTHS[i] + ' · données illustratives</small>';
      tip.style.left = clamp(p[0] / W * 100, 8, 92) + '%'; tip.style.top = (p[1] / H * r.height) + 'px'; tip.style.opacity = 1;
    }
    function leave() {
      var guide = $('#v-guide', svg), dot = $('#v-dot', svg);
      if (guide) guide.style.opacity = 0; if (dot) dot.style.opacity = 0; tip.style.opacity = 0;
    }
    chart.addEventListener('pointermove', function (e) { userTouched = true; hover(e); });
    chart.addEventListener('pointerleave', leave);
    box.addEventListener('pointerenter', function () { userTouched = true; });

    function cycle() {
      if (userTouched || reduce) return;
      var keys = Object.keys(M); select(keys[(keys.indexOf(cur) + 1) % keys.length], true);
    }
    select('ca', false);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) {
          if (!shown) { shown = true; select('ca', true); }
          if (!auto) auto = setInterval(cycle, 5200);
        } else if (auto) { clearInterval(auto); auto = null; }
      }, { threshold: .35 }).observe(box);
    } else { select('ca', true); }
  })();
})();
