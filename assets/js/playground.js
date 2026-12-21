/* Demonstrações nativas de CSS: backdrop-filter e container queries. */
(() => {
  const slider = document.getElementById('glass-blur');
  const glass = document.getElementById('glass-demo');
  const output = document.getElementById('blur-value');
  const setBlur = () => {
    const px = Number(slider.value);
    glass.style.setProperty('--glass-demo-blur', px + 'px');
    output.value = px + ' px';
  };
  slider.addEventListener('input', setBlur);
  setBlur();
  const frame = document.getElementById('layout-frame');
  const widthOut = document.getElementById('layout-width');
  const buttons = [...document.querySelectorAll('[data-layout]')];
  function updateWidth() { widthOut.value = Math.round(frame.getBoundingClientRect().width) + ' px'; }
  function setLayout(value) {
    frame.classList.toggle('is-compact', value === 'compact');
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.layout === value)));
    updateWidth();
  }
  buttons.forEach(button => button.addEventListener('click', () => setLayout(button.dataset.layout)));
  if ('ResizeObserver' in window) new ResizeObserver(updateWidth).observe(frame);
  else window.addEventListener('resize',updateWidth,{passive:true});
  setLayout('wide');
})();
