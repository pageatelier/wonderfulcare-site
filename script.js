const header = document.querySelector('.site-header');
let lastY = 0;
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (window.innerWidth > 920) {
    header.style.transform = y > lastY && y > 140 ? 'translateY(-100%)' : 'translateY(0)';
    header.style.transition = 'transform .32s ease';
  } else {
    header.style.transform = 'translateY(0)';
  }
  lastY = y;
}, { passive: true });
