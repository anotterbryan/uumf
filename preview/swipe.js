/* UUMF preview: four ways to swipe. Vanilla, no dependencies. transform and opacity only. */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* next fourth Monday, computed from the clock */
  $$('[data-next-date]').forEach(function (el) {
    var n = new Date(), y = n.getFullYear(), m = n.getMonth(), d;
    function fourth(yy, mm) { var f = new Date(yy, mm, 1), off = (8 - f.getDay()) % 7; return new Date(yy, mm, 1 + off + 21); }
    d = fourth(y, m);
    var t = new Date(n.getFullYear(), n.getMonth(), n.getDate());
    if (d < t) d = fourth(m === 11 ? y + 1 : y, (m + 1) % 12);
    var same = d.getTime() === t.getTime();
    el.textContent = same ? 'Tonight' : d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
  });

  /* shared: pointer drag helper */
  function drag(el, o) {
    var sx = 0, sy = 0, st = 0, on = false, moved = false, id = null;
    el.addEventListener('pointerdown', function (e) {
      if (e.button > 0) return;
      on = true; moved = false; sx = e.clientX; sy = e.clientY; st = performance.now(); id = e.pointerId;
      o.start && o.start(e);
    });
    el.addEventListener('pointermove', function (e) {
      if (!on) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      if (!moved && Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) { moved = true; try { el.setPointerCapture(id); } catch (_) {} }
      if (moved) o.move(dx, dy, e);
    });
    function end(e) {
      if (!on) return; on = false;
      var dx = e.clientX - sx, v = dx / Math.max(1, performance.now() - st);
      if (moved) { o.end(dx, v, e); el.addEventListener('click', function k(ev) { ev.preventDefault(); ev.stopPropagation(); }, { capture: true, once: true }); }
      else o.cancel && o.cancel();
    }
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  }

  /* 1. COVERFLOW (Hearth): cards fan in 3D, drag or arrows */
  $$('[data-coverflow]').forEach(function (root) {
    var items = $$('.cf-item', root), i = 0, w = 0, live = root.querySelector('[data-live]');
    function layout(dx) {
      dx = dx || 0;
      var f = -dx / (root.clientWidth * 0.32);
      items.forEach(function (it, k) {
        var o = k - i + f, a = Math.abs(o), s = Math.max(0.62, 1 - a * 0.16);
        it.style.transform = 'translateX(' + (o * 58) + '%) translateZ(' + (-a * 140) + 'px) rotateY(' + (-Math.max(-1, Math.min(1, o)) * 38) + 'deg) scale(' + s + ')';
        it.style.opacity = a > 2.6 ? 0 : 1 - a * 0.22;
        it.style.zIndex = 100 - Math.round(a * 10);
        it.setAttribute('aria-current', k === i ? 'true' : 'false');
        it.tabIndex = k === i ? 0 : -1;
      });
      if (live && !dx) live.textContent = (i + 1) + ' of ' + items.length + ': ' + (items[i].dataset.title || '');
    }
    function go(n) { i = Math.max(0, Math.min(items.length - 1, n)); root.classList.remove('is-dragging'); layout(); }
    drag(root.querySelector('.cf-stage'), {
      start: function () { root.classList.add('is-dragging'); },
      move: function (dx) { layout(dx); },
      end: function (dx, v) { go(i + (dx < -root.clientWidth * 0.08 || v < -0.4 ? 1 : dx > root.clientWidth * 0.08 || v > 0.4 ? -1 : 0)); },
      cancel: function () { root.classList.remove('is-dragging'); }
    });
    items.forEach(function (it, k) { it.addEventListener('click', function () { if (k !== i) go(k); }); });
    $$('[data-prev]', root).forEach(function (b) { b.onclick = function () { go(i - 1); }; });
    $$('[data-next]', root).forEach(function (b) { b.onclick = function () { go(i + 1); }; });
    root.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { go(i + 1); e.preventDefault(); } if (e.key === 'ArrowLeft') { go(i - 1); e.preventDefault(); } });
    layout();
  });

  /* 2. FIELD TRACK (Grove): native snap scroll, mouse drag, cards tilt toward the centre */
  $$('[data-track]').forEach(function (root) {
    var tr = root.querySelector('.tk-rail'), cards = $$('.tk-card', root), bar = root.querySelector('[data-bar]'), cnt = root.querySelector('[data-count]');
    var raf = 0;
    function paint() {
      raf = 0;
      var c = tr.scrollLeft + tr.clientWidth / 2, best = 0, bd = 1e9, lead = tr.scrollLeft + parseFloat(getComputedStyle(tr).paddingLeft) + 2;
      cards.forEach(function (el, k) {
        var mid = el.offsetLeft + el.offsetWidth / 2, d = (mid - c) / tr.clientWidth;
        var a = Math.min(1, Math.abs(d));
        if (!reduce) el.style.transform = 'perspective(1200px) rotateY(' + (-d * 16) + 'deg) scale(' + (1 - a * 0.07) + ')';
        el.style.opacity = 1 - a * 0.35;
        if (Math.abs(el.offsetLeft - lead) < bd) { bd = Math.abs(el.offsetLeft - lead); best = k; }
      });
      var max = tr.scrollWidth - tr.clientWidth;
      if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.max(0.04, tr.scrollLeft / max) : 1) + ')';
      if (cnt) cnt.textContent = (best + 1) + ' of ' + cards.length;
    }
    tr.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(paint); }, { passive: true });
    window.addEventListener('resize', paint);
    var sx = 0, sl = 0, down = false, mv = false;
    tr.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; down = true; mv = false; sx = e.clientX; sl = tr.scrollLeft; });
    window.addEventListener('pointermove', function (e) { if (!down) return; var dx = e.clientX - sx; if (Math.abs(dx) > 4) { mv = true; tr.classList.add('is-grabbing'); } if (mv) tr.scrollLeft = sl - dx; });
    window.addEventListener('pointerup', function () { if (!down) return; down = false; tr.classList.remove('is-grabbing'); });
    tr.addEventListener('click', function (e) { if (mv) { e.preventDefault(); mv = false; } }, true);
    function step(dir) { var w = cards[0].offsetWidth + 24; tr.scrollBy({ left: dir * w, behavior: reduce ? 'auto' : 'smooth' }); }
    $$('[data-prev]', root).forEach(function (b) { b.onclick = function () { step(-1); }; });
    $$('[data-next]', root).forEach(function (b) { b.onclick = function () { step(1); }; });
    tr.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { step(1); e.preventDefault(); } if (e.key === 'ArrowLeft') { step(-1); e.preventDefault(); } });
    paint();
  });

  /* 3. DECK (Almanac): throw the top card aside, it slips to the back; undo brings it home */
  $$('[data-deck]').forEach(function (root) {
    var cards = $$('.dk-card', root), order = cards.map(function (_, k) { return k; }), cnt = root.querySelector('[data-count]'), busy = false;
    function rest() {
      order.forEach(function (idx, pos) {
        var el = cards[idx], p = Math.min(pos, 3);
        el.style.transition = reduce ? 'none' : 'transform 420ms var(--ease-out), opacity 220ms var(--ease-out)';
        el.style.transform = 'translate(' + (p * 10) + 'px,' + (p * 14) + 'px) rotate(' + (p ? (p % 2 ? 1.6 : -1.6) * p : 0) + 'deg) scale(' + (1 - p * 0.03) + ')';
        el.style.opacity = pos > 3 ? 0 : 1;
        el.style.zIndex = 50 - pos;
        el.style.pointerEvents = pos === 0 ? 'auto' : 'none';
        el.tabIndex = pos === 0 ? 0 : -1;
        el.setAttribute('aria-hidden', pos === 0 ? 'false' : 'true');
      });
      if (cnt) cnt.textContent = (order[0] + 1) + ' of ' + cards.length;
    }
    function fling(dir) {
      if (busy) return; busy = true;
      var top = cards[order[0]];
      top.style.transition = reduce ? 'none' : 'transform 360ms var(--ease-in), opacity 360ms var(--ease-in)';
      top.style.transform = 'translate(' + (dir * 130) + '%,40px) rotate(' + (dir * 24) + 'deg)';
      top.style.opacity = 0;
      setTimeout(function () { order.push(order.shift()); busy = false; rest(); }, reduce ? 0 : 340);
    }
    function back() { if (busy) return; order.unshift(order.pop()); rest(); }
    cards.forEach(function (el) {
      drag(el, {
        start: function () { el.style.transition = 'none'; },
        move: function (dx, dy) { el.style.transform = 'translate(' + dx + 'px,' + (dy * 0.25) + 'px) rotate(' + (dx / 18) + 'deg)'; },
        end: function (dx, v) { if (Math.abs(dx) > 90 || Math.abs(v) > 0.5) fling(dx < 0 ? -1 : 1); else rest(); },
        cancel: rest
      });
    });
    $$('[data-prev]', root).forEach(function (b) { b.onclick = back; });
    $$('[data-next]', root).forEach(function (b) { b.onclick = function () { fling(-1); }; });
    root.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { fling(-1); e.preventDefault(); } if (e.key === 'ArrowLeft') { back(); e.preventDefault(); } });
    rest();
  });

  /* 4. STACK (Ink): cards pin and pile as you scroll; earlier ones settle back */
  $$('[data-stack]').forEach(function (root) {
    var cards = $$('.sk-card', root), raf = 0;
    function paint() {
      raf = 0;
      cards.forEach(function (el, k) {
        var nxt = cards[k + 1]; if (!nxt) { el.style.transform = ''; return; }
        var r = nxt.getBoundingClientRect(), vh = window.innerHeight;
        var t = Math.max(0, Math.min(1, 1 - (r.top - 80) / (vh * 0.7)));
        el.style.transform = reduce ? '' : 'scale(' + (1 - t * 0.06) + ')';
        el.style.opacity = 1 - t * 0.25;
      });
    }
    window.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(paint); }, { passive: true });
    window.addEventListener('resize', paint);
    paint();
  });
})();
