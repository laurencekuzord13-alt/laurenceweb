// Remplis les informations de ton portfolio dans content.js.
// Animations d'apparition au scroll (sans bibliothèque externe).
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
document.getElementById('year').textContent = new Date().getFullYear();

// Les deux vidéos de fond se relaient avec une transition douce.
const backgroundVideos = [...document.querySelectorAll('.site-video')];
backgroundVideos.forEach((video, index) => {
  video.addEventListener('ended', () => {
    const nextVideo = backgroundVideos[(index + 1) % backgroundVideos.length];
    nextVideo.currentTime = 0;
    nextVideo.play().catch(() => {});
    video.classList.remove('is-active');
    nextVideo.classList.add('is-active');
  });
});

// Progression et parallaxe discrètes sur le fond vidéo.
const scrollFill = document.querySelector('.background-scroll span');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const updateBackgroundOnScroll = () => {
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
  if (scrollFill) scrollFill.style.transform = `scaleY(${progress})`;
  if (!reducedMotion) backgroundVideos.forEach(video => {
    video.style.transform = `scale(1.04) translateY(${progress * -30}px)`;
  });
};
window.addEventListener('scroll', updateBackgroundOnScroll, { passive: true });
updateBackgroundOnScroll();

// Message de confirmation du formulaire PHP après redirection.
const contactStatus = new URLSearchParams(window.location.search).get('contact');
const contactStatusElement = document.querySelector('.form-status');
if (contactStatusElement && contactStatus) {
  const messages = {
    success: 'Merci, votre message a bien été envoyé.',
    invalid: 'Merci de vérifier les informations du formulaire.',
    error: 'Le message n’a pas pu être envoyé. Réessayez plus tard.'
  };
  contactStatusElement.textContent = messages[contactStatus] || '';
}

// FormSubmit doit connaître l’URL complète de la page de confirmation.
document.querySelector('[data-formsubmit-next]')?.setAttribute(
  'value',
  new URL('message-envoye.php', window.location.href).href
);

// Navigation mobile simple
document.querySelector('.menu')?.addEventListener('click', () => {
  const nav = document.querySelector('.topbar nav');
  const open = nav.classList.toggle('open');
  nav.style.display = open ? 'flex' : '';
  nav.style.position = open ? 'absolute' : '';
  nav.style.top = open ? '68px' : '';
  nav.style.left = open ? '0' : '';
  nav.style.right = open ? '0' : '';
  nav.style.padding = open ? '24px 7vw' : '';
  nav.style.background = open ? '#10130f' : '';
  nav.style.flexDirection = open ? 'column' : '';
});
document.querySelectorAll('.topbar nav a').forEach(a => a.addEventListener('click', () => {
  document.querySelector('.topbar nav').classList.remove('open');
  if (window.innerWidth <= 640) document.querySelector('.topbar nav').style.display = 'none';
}));
