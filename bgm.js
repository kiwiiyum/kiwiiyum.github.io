'use strict';
(() => {
  const audio = new Audio('kiwii-byte.mp3');
  audio.preload = 'auto';
  audio.loop = true;
  const level = 0.28, fade = 0.8;
  let muted = false, starting = false;
  audio.volume = 0;
  function update() {
    const d = audio.duration, t = audio.currentTime;
    const envelope = Number.isFinite(d) ? Math.max(0, Math.min(1, t / fade, (d-t) / fade)) : 0;
    audio.volume = muted ? 0 : level * envelope;
    requestAnimationFrame(update);
  }
  async function start() {
    if (muted || starting || !audio.paused) return;
    starting = true;
    try { await audio.play(); } catch (_) { /* retry on user gesture */ }
    finally { starting = false; }
  }
  window.KiwiiBGM = { setMuted(value) { muted = value; audio.muted = value; if (!value) start(); } };
  for (const event of ['pointerdown', 'click', 'keydown', 'touchend']) {
    window.addEventListener(event, start, { passive: true });
  }
  requestAnimationFrame(update);
  start();
})();
