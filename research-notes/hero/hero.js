(() => {
  'use strict';
  const center = 20;
  const last = 40;
  const scriptURL = document.currentScript && document.currentScript.src;
  const frameDir = new URL('frames/', scriptURL || new URL('hero/hero.js', document.baseURI));
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const models = new WeakMap();
  function setup(box) {
    if (models.has(box)) return;
    const poster = box.querySelector('.research-model-image');
    if (!poster) return;
    box.tabIndex = 0;
    box.setAttribute('role', 'slider');
    box.setAttribute('aria-label', '旋转研究笔记本');
    box.setAttribute('aria-valuemin', '-20');
    box.setAttribute('aria-valuemax', '20');
    box.setAttribute('aria-valuenow', '0');
    const urls = Array.from({length: last + 1}, (_, i) =>
      new URL(i === center ? 'cover.webp' : 'angle-' + String(i).padStart(2, '0') + '.webp', frameDir).href);
    const ready = new Map([[center, poster]]);
    const pending = new Set();
    const failed = new Set();
    let frame = 0, phase = 0, prevTime = 0, pos = center, origin = center;
    let direction = 1, idleUntil = 0, paused = false, visible = false, pointer = null;
    let lastA = center, preloadStarted = false;
    function requestOne(index) {
      if (ready.has(index) || failed.has(index)) return Promise.resolve();
      if (pending.has(index)) return Promise.resolve();
      pending.add(index);
      return new Promise(resolve => {
        const image = new Image();
        image.decoding = 'async';
        image.onload = () => { ready.set(index, image); pending.delete(index); paint(); resolve(); };
        image.onerror = () => { pending.delete(index); failed.add(index); resolve(); };
        image.src = urls[index];
      });
    }
    function preload() {
      if (preloadStarted) return;
      preloadStarted = true;
      const queue = [];
      for (let d = 1; d <= center; d++) queue.push(center + d, center - d);
      async function worker() {
        while (queue.length && box.isConnected) await requestOne(queue.shift());
      }
      worker(); worker();
    }
    function paint() {
      if (!visible || !box.isConnected) return;
      let lo = Math.floor(pos), hi = Math.ceil(pos);
      if (!ready.has(lo)) { requestOne(lo); lo = center; }
      if (!ready.has(hi)) { requestOne(hi); hi = lo; }
      if (Math.abs(hi-lo)>1) { if (lo === center) lo = hi; else hi = lo; }
      // A single isolated image prevents the transparent edges of adjacent poses from doubling.
      const selected = pos - Math.floor(pos) < .50 ? lo : hi;
      if (lastA !== selected) { poster.src = urls[selected]; lastA = selected; }
      box.style.setProperty('--model-turn', (Math.abs(pos - selected) <= .55 ? (pos - selected) * -.68 : 0).toFixed(3) + 'deg');
      box.style.setProperty('--model-float', (reducedMotion.matches || paused ? 0 : -3 * Math.sin(phase)).toFixed(2) + 'px');
    }
    function animate(time) {
      frame = 0;
      if (!visible || !box.isConnected || document.hidden) return;
      const dt = Math.min(45, time - (prevTime || time));
      prevTime = time;
      if (pointer === null && !paused && !reducedMotion.matches && time >= idleUntil) {
        phase += dt * .0008;
        const left = Math.max(0, origin - 13), right = Math.min(last, origin + 13);
        pos += direction * dt * .0057;
        if (pos >= right) { pos = right; direction = -1; }
        else if (pos <= left) { pos = left; direction = 1; }
      }
      paint();
      if (!paused && !reducedMotion.matches) frame = requestAnimationFrame(animate);
    }
    function start() {
      if (!visible || !box.isConnected) return;
      if (!frame) { prevTime = 0; frame = requestAnimationFrame(animate); }
    }
    function stop() {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    }
    function move(value) {
      pos = Math.max(0, Math.min(last, value));
      origin = pos;
      idleUntil = performance.now() + 2200;
      box.setAttribute('aria-valuenow', String(Math.round(pos - center)));
      box.setAttribute('aria-valuetext', '角度 ' + Math.round(pos - center));
      paint();
    }
    let startX = 0, startPos = center;
    box.addEventListener('pointerdown', e => {
      if (!e.isPrimary || e.button !== 0) return;
      preload();
      pointer = e.pointerId; startX = e.clientX; startPos = pos;
      box.classList.add('is-turning'); box.setPointerCapture(e.pointerId);
    });
    box.addEventListener('pointermove', e => {
      if (pointer === e.pointerId) move(startPos + (e.clientX - startX) * 90 / Math.max(240, box.clientWidth));
    });
    function release(e) {
      if (pointer !== e.pointerId) return;
      pointer = null; idleUntil = performance.now() + 2000; origin = pos;
      box.classList.remove('is-turning');
      if (box.hasPointerCapture(e.pointerId)) box.releasePointerCapture(e.pointerId);
    }
    ['pointerup','pointercancel','lostpointercapture'].forEach(event => box.addEventListener(event, release));
    box.addEventListener('keydown', e => {
      const changes = {ArrowLeft: -3, ArrowRight: 3, ArrowDown: -3, ArrowUp: 3};
      if (!(e.key in changes) && e.key !== 'Home' && e.key !== 'End') return;
      e.preventDefault(); e.stopPropagation(); preload();
      move(e.key === 'Home' ? 0 : e.key === 'End' ? last : pos + changes[e.key]);
    });
    const controls = {
      pause() { paused = true; stop(); paint(); },
      play() { paused = false; start(); },
      rotate(value) { preload(); move(center + value); },
      get paused() { return paused; }
    };
    models.set(box, controls); box.modelControls = controls;
    const show = yes => {
      visible = yes;
      if (yes) {
        if (!reducedMotion.matches) preload();
        start(); paint();
      } else stop();
    };
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => show(entries[0].isIntersecting));
      observer.observe(box);
    } else show(true);
    document.addEventListener('visibilitychange', () => document.hidden ? stop() : start());
    reducedMotion.addEventListener?.('change', () => { stop(); start(); });
  }
  window.initResearchModel = (root = document) => root.querySelectorAll('.research-model').forEach(setup);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => window.initResearchModel());
  else window.initResearchModel();
})();
