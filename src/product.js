// Demo only: sample prices, nothing is saved or sent.
const $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
const money = n => 'Rs. ' + n.toLocaleString('en-PK');
const pressed = el => el.getAttribute('aria-pressed') === 'true';
const flip = el => el.setAttribute('aria-pressed', !pressed(el));
const picked = g => all(`[data-group="${g}"][aria-pressed="true"]`);
const rows = list => list.map(b => `<li><span>${b.dataset.name}</span><span>${money(+b.dataset.price)}</span></li>`).join('');
const sum = list => list.reduce((t, b) => t + +b.dataset.price, 0);

function draw() {
  const faults = picked('fault'), items = picked('item');
  $('#ticket').innerHTML = rows(faults) + (pressed($('#advance')) ? '<li><span>Advance</span><span>-Rs. 1,000</span></li>' : '');
  $('#balance').textContent = money(Math.max(0, sum(faults) - (pressed($('#advance')) ? 1000 : 0)));
  $('#cart').innerHTML = rows(items);
  $('#total').textContent = money(sum(items));
}
all('[data-group], #advance').forEach(b => b.onclick = () => { flip(b); $('#stamp').textContent = ''; draw(); });
all('.pay').forEach(b => b.onclick = () => {
  all('.pay').forEach(x => x.setAttribute('aria-pressed', x === b));
  $('#stamp').textContent = '';
});

let step = 0;
$('#next').onclick = () => {
  step = (step + 1) % 3;
  all('#steps li').forEach((li, i) => li.classList.toggle('on', i <= step));
  $('#next').textContent = step === 2 ? 'Start again' : 'Move job forward';
};
$('#finish').onclick = () => {
  const method = $('.pay[aria-pressed="true"]').textContent;
  $('#stamp').textContent = !picked('item').length ? '' : method === 'Udhar' ? 'Added to udhar' : 'Paid by ' + method;
};

let pin = 0;
all('#pad button').forEach(b => b.onclick = () => {
  pin = pin >= 4 ? 1 : pin + 1;
  $('#dots').textContent = pin === 4 ? 'Signed in ✓' : '●'.repeat(pin);
});
draw();
