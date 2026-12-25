document.documentElement.classList.add('js');
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}));
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
document.querySelector(`.nav nav a[href="${location.pathname.replace(/^(\/\w+)$/, '$1.html')}"]`)?.setAttribute('aria-current', 'page');
