// 🌗 Түнгі/күндізгі режим
const toggleBtn = document.createElement('button');
toggleBtn.textContent = '🌙';
toggleBtn.className = 'dark-toggle';
document.body.appendChild(toggleBtn);

toggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  toggleBtn.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});

// Header shadow on scroll
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    nav.classList.add('active');
  } else {
    nav.classList.remove('active');
  }
});
