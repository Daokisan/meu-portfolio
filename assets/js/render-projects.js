/* Renderização do acervo. Adicione conteúdo somente em projects.js. */
(() => {
  const { projects, behanceProjects, profile, contact } = window.PortfolioData;
  const el = (tag, cls, text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const img = (src, alt) => {
    const image = el('img');
    image.src = src; image.alt = alt || ''; image.loading = 'lazy'; image.decoding = 'async';
    return image;
  };
  const externalLink = (url, label, cls = '') => {
    const link = el('a', cls, label);
    link.href = url; link.target = '_blank'; link.rel = 'noopener noreferrer';
    return link;
  };
  const caseButton = (project, cls, label) => {
    const button = el('button', cls, label);
    button.type = 'button';
    button.setAttribute('aria-label', 'Ver case ' + project.title);
    button.addEventListener('click', () => window.CaseGallery.open(project.id, button));
    return button;
  };
  const grid = document.getElementById('projects-grid');
  for (const project of projects) {
    const card = el('article', 'project');
    card.dataset.project = project.id;
    const visual = caseButton(project, 'project-visual');
    visual.style.setProperty('--project-color', project.color || '#262626');
    if (project.mobileImage) visual.classList.add('has-mobile');
    if (project.coverImage) {
      const device = el('div', 'case-device');
      device.append(img(project.coverImage.src, project.coverImage.alt));
      visual.append(device);
    }
    if (project.mobileImage) {
      const phone = el('div', 'cover-phone');
      phone.append(img(project.mobileImage.src, project.mobileImage.alt));
      visual.append(phone);
    }
    const badge = el('span', 'project-arrow', '+'); badge.setAttribute('aria-hidden', 'true'); visual.append(badge);
    const content = el('div', 'project-content');
    const meta = el('div', 'project-meta-row');
    meta.append(el('p', 'project-meta', project.category));
    if (project.status) meta.append(el('span', 'project-state', project.status));
    const title = el('h3', 'project-title', project.title);
    const summary = el('p', 'project-summary', project.summary);
    const bottom = el('div', 'project-bottom');
    const actions = el('div', 'project-actions');
    actions.append(caseButton(project, 'button case-cta', 'Ver case'));
    if (project.links.live) actions.append(externalLink(project.links.live, 'Visitar site', 'button project-external'));
    else if (project.links.preview) actions.append(externalLink(project.links.preview, 'Ver prévia', 'button project-external'));
    bottom.append(actions);
    content.append(meta, title, summary);
    if (project.role) content.append(el('p', 'project-role', project.role));
    if (project.stack?.length) {
      const stack = el('div', 'card-stack');
      project.stack.forEach(name => stack.append(el('span', '', name)));
      content.append(stack);
    }
    content.append(bottom);
    card.append(visual, content);
    grid.append(card);
  }
  // Projetos do Behance agrupados por campanha — sem repetir a marcação.
  const visuals = document.getElementById('design-grid');
  const avatar = document.getElementById('behance-avatar');
  if (profile.behanceAvatar) avatar.src = profile.behanceAvatar;
  else avatar.hidden = true;
  for (const work of behanceProjects) {
    const group = el('article', 'design-work');
    const header = el('div', 'design-info');
    const title = externalLink(work.url, work.title, 'design-project-link');
    title.setAttribute('aria-label', 'Ver projeto ' + work.title + ' no Behance');
    header.append(title, el('span', '', work.category));
    const pair = el('div', 'design-pair');
    for (const art of work.artworks || []) {
      const base = 'assets/images/design/behance/';
      const src = base + art.image;
      const preview = base + art.image.replace(/\.webp$/, '-thumb.webp');
      const media = el('button', 'design-preview');
      media.type = 'button';
      media.setAttribute('aria-label', 'Ampliar: ' + art.title);
      const image = img(preview, art.alt);
      image.width = 540; image.height = 675;
      media.append(image);
      media.append(el('span', 'design-zoom', 'Ampliar'));
      media.addEventListener('click', () => window.CaseGallery.openArtwork(
        { src, alt: art.alt, caption: work.title + ' · ' + art.title, url: work.url }, media));
      pair.append(media);
    }
    group.append(header, pair);
    visuals.append(group);
  }
  document.querySelectorAll('[data-behance-link]').forEach(link => link.href = contact.behance);
})();
