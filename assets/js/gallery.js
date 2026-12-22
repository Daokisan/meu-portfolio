(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const dialog = $('case-dialog'), imageDialog = $('image-dialog');
  const data = window.PortfolioData;
  const live = $('live-status');
  let current = null, index = 0, origin = null, previousHash = '', initiated = false;
  let imageOrigin = null, touch = null, suppressClickUntil = 0;
  const el = (tag, className, value) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  };
  function button(className, text, label, action) {
    const node = el('button', className, text);
    node.type = 'button'; if (label) node.setAttribute('aria-label', label);
    node.addEventListener('click', action); return node;
  }
  function stackList(items) {
    const n = el('div', 'project-stack');
    items.forEach(item => n.append(el('span', '', item)));
    return n;
  }
  function gallery(p) {
    const figure = el('figure', 'case-gallery');
    const screen = el('div', 'gallery-screen'); screen.id = 'gallery-screen';
    const enlarge = button('', undefined, 'Ampliar captura', () => { if (Date.now() > suppressClickUntil) openImage() }); enlarge.id = 'enlarge-image';
    const img = el('img'); img.id = 'gallery-img'; enlarge.append(img, el('span', 'zoom-label', 'Ampliar')); screen.append(enlarge);
    const controls = el('div', 'gallery-controls');
    const caption = el('figcaption', 'gallery-caption'); caption.id = 'gallery-caption';
    const nav = el('div', 'gallery-navigation');
    const count = el('span', 'gallery-count'); count.id = 'gallery-count';
    const prev = button('icon-button', '←', 'Imagem anterior', () => updateGallery(index - 1));
    const next = button('icon-button', '→', 'Próxima imagem', () => updateGallery(index + 1));
    nav.append(prev, count, next);
    if (p.gallery.length === 1) { prev.hidden = true; next.hidden = true }
    controls.append(caption, nav);
    const thumbs = el('div', 'gallery-thumbs'); thumbs.setAttribute('aria-label', 'Selecionar captura');
    p.gallery.forEach((img, i) => {
      const thumb = button('gallery-thumb', undefined, img.caption, () => updateGallery(i));
      thumb.dataset.galleryIndex = String(i);
      const picture = el('img'); picture.src = img.src; picture.alt = ''; picture.loading = 'lazy';
      thumb.append(picture); thumbs.append(thumb);
    });
    figure.append(screen, controls, thumbs);
    screen.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'touch') return;
      touch = { x: e.clientX, y: e.clientY };
    });
    screen.addEventListener('pointercancel', () => { touch = null });
    screen.addEventListener('pointerup', e => {
      if (!touch) return;
      const dx = e.clientX - touch.x, dy = e.clientY - touch.y; touch = null;
      if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.4) { updateGallery(index + (dx < 0 ? 1 : -1)); suppressClickUntil = Date.now() + 450 }
    });
    return figure;
  }
  function updateGallery(next) {
    if (!current?.gallery.length) return;
    index = (next + current.gallery.length) % current.gallery.length;
    const item = current.gallery[index];
    const img = $('gallery-img'); img.src = item.src; img.alt = item.alt;
    $('gallery-caption').textContent = item.caption;
    $('gallery-count').textContent = (index + 1) + ' / ' + current.gallery.length;
    document.querySelectorAll('.gallery-thumb').forEach((t, i) => t.setAttribute('aria-pressed', String(index === i)));
    live.textContent = 'Imagem ' + (index + 1) + ' de ' + current.gallery.length + ': ' + item.caption;
  }
  function section(title, content, isList = false) {
    const n = el('section', 'detail'); n.append(el('h3', '', title));
    if (isList) { const ul = el('ul'); content.forEach(x => ul.append(el('li', '', x))); n.append(ul) }
    else n.append(el('p', '', content));
    return n;
  }
  async function shareCase() {
    const url = new URL(location.href); url.hash = 'projeto/' + current.id;
    const shareValue = location.protocol === 'file:' ? url.hash : url.href;
    try {
      if (!navigator.clipboard?.writeText) throw Error('clipboard unavailable');
      await navigator.clipboard.writeText(shareValue);
      live.textContent = 'Link copiado.'; $('share-case').textContent = 'Link copiado ✓';
    } catch {
      // Exibir endereço selecionável caso clipboard não esteja disponível (por exemplo file://).
      const field = el('input'); field.type = 'text'; field.value = shareValue; field.readOnly = true; field.setAttribute('aria-label', 'Link para copiar');
      field.style.cssText = 'width:100%;padding:10px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--text);font:inherit;font-size:16px';
      const old = $('share-fallback'); if (old) old.remove();
      const wrap = el('div'); wrap.id = 'share-fallback'; wrap.style.width = '100%'; wrap.append(field); $('case-footer').append(wrap); field.focus(); field.select();
      live.textContent = 'Link disponível para cópia manual.';
    }
  }
  function render(p) {
    $('case-category').textContent = p.category;
    const body = $('case-content'); body.replaceChildren();
    const intro = el('div', 'case-intro');
    const title = el('h2', '', p.title); title.id = 'case-title';
    intro.append(title, el('p', '', p.summary));
    const actions = el('div', 'case-direct-links');
    Object.entries({ live: 'Visitar site', preview: 'Ver prévia', social: 'Instagram', demo: 'Abrir demonstração', repository: 'Ver código' }).forEach(([key, label]) => {
      if (p.links?.[key]) { const a = el('a', 'button project-external', label); a.href = p.links[key]; a.target = '_blank'; a.rel = 'noopener noreferrer'; actions.append(a) }
    });
    if (actions.children.length) intro.append(actions);
    const facts = el('div', 'case-facts');
    [['Status', p.status], ['Data', p.date], ['Papel', p.role]].filter(([, value]) => value).forEach(([label, value]) => {
      const item = el('div', 'fact'); item.append(el('span', '', label), el('strong', '', value)); facts.append(item);
    });
    const detail = el('div', 'case-details');
    if (p.context) detail.append(section('Contexto', p.context));
    if (p.solutions?.length) detail.append(section('Soluções', p.solutions, true));
    const status = el('div', 'case-status'); status.append(el('h3', '', 'Status do projeto'), el('p', '', p.limitation));
    const footer = el('div', 'case-footer'); footer.id = 'case-footer';
    const share = button('share-case', location.protocol === 'file:' ? 'Copiar atalho do case' : 'Copiar link do case', null, shareCase); share.id = 'share-case';
    if (p.stack.length) footer.append(stackList(p.stack)); footer.append(share);
    body.append(intro);
    if (facts.children.length) body.append(facts);
    if (p.gallery.length) { body.append(gallery(p)); updateGallery(0) }
    if (detail.children.length) body.append(detail);
    if (p.limitation) body.append(status);
    body.append(footer);
    if (p.imageSource) { const note = el('p', 'gallery-caption', p.imageSource); note.style.marginTop = '20px'; body.append(note) }
  }
  function open(id, trigger = null, writeHash = true) {
    const p = data.projects.find(item => item.id === id); if (!p) return;
    if (!dialog.open) { origin = trigger || document.activeElement; previousHash = location.hash.startsWith('#projeto/') ? '#projetos' : location.hash; initiated = writeHash }
    current = p; index = 0; render(p);
    if (!dialog.open) { dialog.showModal(); document.body.classList.add('modal-open') }
    dialog.scrollTop = 0; $('close-case').focus();
    if (writeHash && location.hash !== '#projeto/' + id) history.pushState({ case: id }, '', '#projeto/' + id)
  }
  function closeCase() {
    if (imageDialog.open) imageDialog.close();
    if (dialog.open) dialog.close();
  }
  function openImage() {
    if (!current) return;
    openArtwork(current.gallery[index], document.activeElement);
  }
  function openArtwork(item, trigger) {
    imageOrigin = trigger || document.activeElement;
    $('image-expanded').src = item.src; $('image-expanded').alt = item.alt || '';
    $('image-title').textContent = item.caption || 'Imagem ampliada';
    const projectLink = $('image-project-link');
    projectLink.hidden = !item.url;
    if (item.url) projectLink.href = item.url; else projectLink.removeAttribute('href');
    imageDialog.classList.toggle('artwork-dialog', !!item.url);
    if (!imageDialog.open) imageDialog.showModal();
    document.body.classList.add('modal-open');
    $('close-image').focus();
  }
  function syncHash() {
    const id = location.hash.startsWith('#projeto/') ? location.hash.slice(9) : null;
    if (id && data.projects.some(p => p.id === id)) { if (!dialog.open || current?.id !== id) open(id, null, false) }
    else if (dialog.open) { initiated = false; closeCase() }
  }
  $('close-case').addEventListener('click', closeCase);
  $('close-image').addEventListener('click', () => imageDialog.close());
  imageDialog.addEventListener('close', () => { if (!dialog.open) document.body.classList.remove('modal-open'); imageOrigin?.focus(); imageOrigin = null });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('modal-open');
    if (location.hash.startsWith('#projeto/')) {
      // Remove case hash without re-opening the modal through history loops.
      history.replaceState(null, '', previousHash || '#projetos');
    }
    if (origin?.isConnected) origin.focus(); origin = null; current = null; initiated = false;
  });
  // Close only if the click is on the backdrop, not the padded dialog itself.
  for (const d of [dialog, imageDialog]) {
    d.addEventListener('click', e => {
      if (e.target !== d) return; const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close()
    });
  }
  dialog.addEventListener('keydown', e => {
    if (imageDialog.open || !current || !current.gallery.length) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
      e.preventDefault(); updateGallery(index + (e.key === 'ArrowRight' ? 1 : -1))
    }
  });
  window.addEventListener('popstate', syncHash);
  window.addEventListener('hashchange', syncHash);
  window.CaseGallery = { open, syncHash, openArtwork };
})();
