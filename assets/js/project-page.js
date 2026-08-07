document.addEventListener('DOMContentLoaded', () => {
  const setLanguage = (language) => {
    document.documentElement.lang = language;
    document.querySelectorAll('.translatable').forEach((element) => {
      const translation = element.getAttribute(`data-${language}`);
      if (translation) element.innerHTML = translation;
    });
    document.querySelectorAll('.langToggleLabel').forEach((label) => {
      label.textContent = language.toUpperCase();
    });
  };

  document.querySelectorAll('.lang-toggle').forEach((button) => {
    button.addEventListener('click', () => {
      setLanguage(document.documentElement.lang === 'es' ? 'en' : 'es');
    });
  });

  const menuButton = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (menuButton && mobileMenu) {
    menuButton.addEventListener('click', () => {
      const isOpen = !mobileMenu.classList.toggle('hidden');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.querySelector('.material-symbols-outlined').textContent = isOpen ? 'close' : 'menu';
    });
  }

  const items = [...document.querySelectorAll('.gallery-item')];
  const lightbox = document.getElementById('lightbox');
  if (!items.length || !lightbox) return;

  const image = document.getElementById('lbImg');
  const counter = document.getElementById('lbCounter');
  let currentIndex = 0;

  const show = (index) => {
    currentIndex = (index + items.length) % items.length;
    image.src = items[currentIndex].dataset.full;
    image.alt = items[currentIndex].querySelector('img').alt;
    counter.textContent = `${currentIndex + 1} / ${items.length}`;
  };
  const open = (index) => {
    show(index);
    lightbox.classList.add('open');
    document.body.style.overflow = 'hidden';
    document.getElementById('lbClose').focus();
  };
  const close = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    image.src = '';
    items[currentIndex].focus();
  };

  items.forEach((item, index) => item.addEventListener('click', () => open(index)));
  document.getElementById('lbClose').addEventListener('click', close);
  document.getElementById('lbPrev').addEventListener('click', () => show(currentIndex - 1));
  document.getElementById('lbNext').addEventListener('click', () => show(currentIndex + 1));
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) close(); });
  document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('open')) return;
    if (event.key === 'Escape') close();
    if (event.key === 'ArrowLeft') show(currentIndex - 1);
    if (event.key === 'ArrowRight') show(currentIndex + 1);
  });
});
