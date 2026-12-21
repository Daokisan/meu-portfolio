(() => {
  'use strict';
  const $ = id=>document.getElementById(id);
  const {contact,profile}=window.PortfolioData;
  if (profile?.portrait) {
    document.querySelectorAll('#profile-portrait,[data-profile-portrait]').forEach(portrait => {
      const img = new Image();
      img.alt = portrait.id === 'profile-portrait' ? 'Retrato de João Pedro' : '';
      img.onload = () => { portrait.replaceChildren(img); portrait.removeAttribute('aria-label'); };
      img.src = profile.portrait;
    });
  }
  if (contact.whatsapp) document.querySelectorAll('.whatsapp-link').forEach(link => link.href = contact.whatsapp);
  const make = (tag, cls, text) => {const node = document.createElement(tag);if(cls)node.className=cls;if(text!==undefined)node.textContent=text;return node;};
  $('hero-case-button')?.addEventListener('click',e=>window.CaseGallery.open('marckup',e.currentTarget));
  // Navigation is a native dialog on every viewport (focus containment, Escape).
  const menu=$('menu-toggle'), menuDialog=$('menu-dialog'), closeMenu=$('close-menu');
  let menuOrigin=null;
  function showMenu(){
    menuOrigin=document.activeElement;
    menuDialog.showModal();document.body.classList.add('menu-open');
    menu.setAttribute('aria-expanded','true');menu.setAttribute('aria-label','Fechar menu');closeMenu.focus();
  }
  function hideMenu(){
    document.body.classList.remove('menu-open');
    if(menuDialog.open)menuDialog.close();
  }
  menu.addEventListener('click',showMenu);
  closeMenu.addEventListener('click',hideMenu);
  menuDialog.addEventListener('close',()=>{
    document.body.classList.remove('menu-open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu');
    if(menuOrigin?.isConnected)menuOrigin.focus({preventScroll:true});menuOrigin=null;
  });
  menuDialog.addEventListener('click',e=>{
    const a=e.target.closest('a');if(a){hideMenu();return}
    if(e.target!==menuDialog)return;const r=menuDialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)hideMenu();
  });
  // Contact channels: use the provided WhatsApp and Behance links.
  // Static links are also present as a no-JavaScript fallback.
  const extraLinks=[['E-mail',contact.email?'mailto:'+contact.email:null],['GitHub',contact.github],['LinkedIn',contact.linkedin],['Currículo',contact.resume]].filter(([,url])=>url);
  extraLinks.forEach(([label,url])=>{const a=make('a','button glass-button',label);a.href=url;if(!url.startsWith('mailto:')){a.target='_blank';a.rel='noopener noreferrer'}$('contact-actions').append(a)});
  // Automatic scroll animation: animate single components rather than nested sections.
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  if('IntersectionObserver' in window && !reduced.matches){
    const targets=[...document.querySelectorAll('.project,.section-heading,.bento,.design-work,.design-panel,.service-card,.tech-card,.lab-card,.contact-inner')];
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.remove('reveal-pending');observer.unobserve(entry.target)}
    }),{threshold:.01,rootMargin:'100px 0px 120px 0px'});
    targets.forEach(el=>{
      if(el.getBoundingClientRect().top>innerHeight+30){
        el.classList.add('reveal','reveal-pending');
        const ordinal=[...el.parentElement.children].indexOf(el);
        el.style.setProperty('--reveal-delay',Math.min(ordinal%4,3)*35+'ms');
        observer.observe(el);
      }
    });
    // Keyboard focus and reduced-motion changes must always reveal content.
    document.addEventListener('focusin',e=>{const item=e.target.closest('.reveal-pending');if(item){item.classList.remove('reveal-pending');observer.unobserve(item)}});
    reduced.addEventListener?.('change',e=>{if(e.matches){observer.disconnect();targets.forEach(el=>el.classList.remove('reveal-pending'))}});
  }
  // Thin reading progress indicator; only visual, updated once per frame.
  const progress=$('scroll-progress');let pending=false;
  function updateProgress(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform='scaleX('+((max>0)?Math.max(0,Math.min(1,scrollY/max)):0)+')';pending=false}
  function requestProgress(){if(!pending){pending=true;requestAnimationFrame(updateProgress)}}
  addEventListener('scroll',requestProgress,{passive:true});addEventListener('resize',requestProgress,{passive:true});updateProgress();
  window.CaseGallery.syncHash();
})();
