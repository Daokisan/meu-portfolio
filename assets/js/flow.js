/**
 * Arte generativa do rodapé em Canvas 2D.
 * Inicia sem clique, desenha uma fita orgânica de filamentos vermelhos
 * e reage ao cursor/toque. Pausa automaticamente fora da tela; não usa libs.
 */
(() => {
  'use strict';
  const canvas = document.getElementById('flow-canvas');
  const panel = canvas?.closest('.flow-panel');
  const toggle = document.getElementById('flow-toggle');
  if (!canvas || !panel || !toggle) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return; // A arte estática permanece visível caso Canvas não esteja disponível.

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const coarse = matchMedia('(pointer: coarse)');
  const pointer = { x: .5, y: .5, targetX: .5, targetY: .5, strength: 0, targetStrength: 0 };
  let width = 0, height = 0, phase = 0, raf = 0, last = 0;
  let inView = true, playing = !reduced.matches, releaseTimer = 0;

  function updateControl() {
    toggle.hidden = false;
    const label = playing ? 'Pausar animação' : 'Retomar animação';
    toggle.setAttribute('aria-label', label);
    toggle.title = label;
    toggle.querySelector('span').textContent = playing ? 'Ⅱ' : '▶';
    panel.dataset.playing = String(playing);
  }

  function paint() {
    if (!width || !height) return;
    ctx.clearRect(0, 0, width, height);
    const count = Math.min(63, Math.max(32, Math.round(height / 4.5)));
    const segments = Math.min(180, Math.max(76, Math.round(width / 7)));
    const time = phase * .00125;
    ctx.lineWidth = 1.05;
    ctx.lineJoin = 'round';
    for (let line = 0; line <= count; line++) {
      const u = line / count * 2 - 1;
      const tone = .48 + .4 * (1 - Math.abs(u));
      ctx.strokeStyle = 'rgba(255,51,72,' + tone.toFixed(3) + ')';
      ctx.beginPath();
      for (let point = 0; point <= segments; point++) {
        const v = point / segments * 1.18 - .09;
        const center = .5 + .17 * Math.sin(v * 7.2 + time) + .06 * Math.sin(v * 15 - time * .7);
        const spread = .27 + .10 * Math.cos(v * 9 - time * .62);
        let x = v + .018 * Math.sin(u * 3.8 + v * 8 - time * .4);
        let y = center + u * spread + .06 * Math.sin(v * 13 + u * 3.5 + time * .8);
        // A interação desloca suavemente os filamentos nas proximidades do cursor.
        const dx = (x - pointer.x) * width / Math.max(height, 1);
        const dy = y - pointer.y;
        const influence = Math.exp(-(dx * dx + dy * dy) * 4.5) * pointer.strength;
        y += (dy * .44 + .07 * Math.sin(dx * 5)) * influence;
        x += (x - pointer.x) * influence * .15;
        if (point === 0) ctx.moveTo(x * width, y * height);
        else ctx.lineTo(x * width, y * height);
      }
      ctx.stroke();
    }
  }

  const canAnimate = () => playing && inView;
  function frame(now) {
    raf = 0;
    if (!canAnimate()) { last = 0; return; }
    const interval = coarse.matches ? 34 : 24;
    if (!last || now - last >= interval) {
      phase += last ? Math.min(80, now - last) : interval;
      last = now;
      pointer.x += (pointer.targetX - pointer.x) * .14;
      pointer.y += (pointer.targetY - pointer.y) * .14;
      pointer.strength += (pointer.targetStrength - pointer.strength) * .12;
      paint();
    }
    raf = requestAnimationFrame(frame);
  }

  function syncLoop() {
    if (canAnimate() && !raf) { last = 0; raf = requestAnimationFrame(frame); }
    if (!canAnimate() && raf) { cancelAnimationFrame(raf); raf = 0; last = 0; }
  }

  function resize() {
    const rect = panel.getBoundingClientRect();
    width = Math.max(1, rect.width); height = Math.max(1, rect.height);
    const dpr = Math.min(window.devicePixelRatio || 1, 1.8);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paint();
  }

  function interact(e) {
    if (!playing || e.target === toggle || toggle.contains(e.target)) return;
    clearTimeout(releaseTimer);
    const rect = panel.getBoundingClientRect();
    pointer.targetX = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    pointer.targetY = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
    pointer.targetStrength = 1;
  }
  const release = () => { pointer.targetStrength = 0; };
  panel.addEventListener('pointermove', interact, { passive:true });
  panel.addEventListener('pointerdown', interact, { passive:true });
  panel.addEventListener('pointerleave', release);
  panel.addEventListener('pointercancel', release);
  panel.addEventListener('pointerup', e => { if (e.pointerType === 'touch') releaseTimer = setTimeout(release, 220); });
  toggle.addEventListener('click', () => { playing = !playing; updateControl(); syncLoop(); });
  reduced.addEventListener?.('change', e => {
    playing = !e.matches; updateControl(); syncLoop();
  });
  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(panel);
  else window.addEventListener('resize', resize, { passive:true });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      inView = entries[0].isIntersecting;
      syncLoop();
    }, { rootMargin:'140px 0px', threshold:0 }).observe(panel);
  }
  // A animação é iniciada desde o carregamento e retorna à tela sem clique.
  // Quando o documento está em background, o próprio navegador limita rAF.
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) { last = 0; syncLoop(); }
  });
  window.addEventListener('pageshow', () => { resize(); syncLoop(); });
  resize();
  panel.classList.add('canvas-ready');
  updateControl();
  syncLoop();
})();
