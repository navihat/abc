// ===== HAMBURGER MENU =====
const hamburger = document.getElementById('hamburger');
const mainNav = document.getElementById('mainNav');

if (hamburger && mainNav) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mainNav.classList.toggle('open');
  });
}

// ===== SCROLL TO TOP BUTTON =====
const scrollBtn = document.getElementById('scrollTop');

if (scrollBtn) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      scrollBtn.classList.add('visible');
    } else {
      scrollBtn.classList.remove('visible');
    }
  });

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ===== ACTIVE NAV LINK =====
const currentPath = window.location.pathname;
document.querySelectorAll('.main-nav a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPath || (href !== '/' && currentPath.startsWith(href))) {
    link.style.background = 'rgba(255,255,255,0.2)';
    link.style.color = '#fff';
  }
});

// ===== FILE UPLOAD DRAG OVER =====
const fileArea = document.getElementById('fileArea');
if (fileArea) {
  fileArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    fileArea.style.borderColor = '#4f46e5';
    fileArea.style.background = '#f0f4ff';
  });
  fileArea.addEventListener('dragleave', () => {
    fileArea.style.borderColor = '#c7d2fe';
    fileArea.style.background = '#f8f9ff';
  });
  fileArea.addEventListener('drop', (e) => {
    e.preventDefault();
    const input = fileArea.querySelector('.file-input');
    if (input && e.dataTransfer.files.length) {
      input.files = e.dataTransfer.files;
      document.getElementById('fileName').textContent = e.dataTransfer.files[0].name;
    }
  });
}
