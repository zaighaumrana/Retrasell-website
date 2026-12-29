document.documentElement.classList.add('js');
const io = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}));
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
document.querySelector(`.nav nav a[href="${location.pathname.replace(/^(\/\w+)$/, '$1.html')}"]`)?.setAttribute('aria-current', 'page');

// Soft light that follows the pointer on product tiles
document.querySelectorAll('.bento').forEach(el => el.addEventListener('pointermove', e => {
  const r = el.getBoundingClientRect();
  el.style.setProperty('--x', `${e.clientX - r.left}px`);
  el.style.setProperty('--y', `${e.clientY - r.top}px`);
}));
// Contact form: opens the visitor's email app; nothing is stored
document.querySelector('#lead')?.addEventListener('submit', e => {
  e.preventDefault();
  const d = new FormData(e.target);
  const body = `Name: ${d.get('name')}\nShop: ${d.get('shop')}\nCity: ${d.get('city')}\nRepairs: ${d.get('repair')}`;
  location.href = `mailto:hello@example.com?subject=${encodeURIComponent('RetraSell demo request')}&body=${encodeURIComponent(body)}`;
});
