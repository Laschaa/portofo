// Long-press to preview full project image and reveal sections on scroll
(function(){
  const LONGPRESS_MS = 600;
  let timer = null;
  let currentTarget = null;

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxBackdrop = document.getElementById('lightbox-backdrop');
  const revealElements = document.querySelectorAll('.reveal, .reveal-card');

  function openLightbox(src, alt){
    lightboxImg.src = src;
    lightboxImg.alt = alt || 'Preview';
    lightbox.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox(){
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
  }

  function startPress(e){
    const el = e.target.closest('.project-thumb-img');
    if(!el) return;
    currentTarget = el;
    timer = setTimeout(()=>{
      openLightbox(el.src || el.dataset.src, el.alt || '');
    }, LONGPRESS_MS);
  }

  function cancelPress(){
    if(timer) clearTimeout(timer);
    timer = null;
    currentTarget = null;
  }

  function revealOnScroll() {
    const options = {
      threshold: 0.15
    };
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('active');
        obs.unobserve(entry.target);
      });
    }, options);

    revealElements.forEach(el => observer.observe(el));
  }

  // Mouse events
  document.addEventListener('mousedown', startPress);
  document.addEventListener('mouseup', cancelPress);
  document.addEventListener('mouseleave', cancelPress);
  // Touch events
  document.addEventListener('touchstart', startPress, { passive: true });
  document.addEventListener('touchend', cancelPress);
  document.addEventListener('touchmove', cancelPress);
  document.addEventListener('touchcancel', cancelPress);

  // Close handlers
  lightboxClose.addEventListener('click', closeLightbox);
  lightboxBackdrop.addEventListener('click', closeLightbox);
  document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closeLightbox(); });

  // Initialize reveal animation
  if(revealElements.length) {
    revealOnScroll();
  }
})();
