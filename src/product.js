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

let shift = 0;
function log(text) {
  const time = new Date().toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit' });
  $('#log').insertAdjacentHTML('afterbegin', `<li><span>${text}</span><span>${time}</span></li>`);
}

let step = 0;
$('#next').onclick = () => {
  step = (step + 1) % 3;
  all('#steps li').forEach((li, i) => li.classList.toggle('on', i <= step));
  $('#next').textContent = step === 2 ? 'Start again' : 'Move job forward';
  log('Repair: ' + all('#steps li')[step].textContent);
};
$('#finish').onclick = () => {
  const items = picked('item'), method = $('.pay[aria-pressed="true"]').textContent;
  if (!items.length) return;
  const note = method === 'Udhar' ? 'Added to udhar' : 'Paid by ' + method;
  $('#stamp').textContent = note;
  shift += sum(items);
  $('#shift').textContent = money(shift);
  log(`Sale ${money(sum(items))}, ${note}`);
};
$('#signin').onclick = () => {
  $('#who').textContent = 'Signed in ✓';
  log('Demo cashier signed in');
};

let pin = 0, action = '';
all('.act').forEach(b => b.onclick = () => {
  all('.act').forEach(x => x.setAttribute('aria-pressed', x === b));
  action = b.textContent;
  pin = 0;
  $('#dots').textContent = 'Enter admin PIN';
});
all('#pad button').forEach(b => b.onclick = () => {
  if (!action) return;
  $('#dots').textContent = '●'.repeat(++pin);
  if (pin < 4) return;
  $('#dots').textContent = 'Approved ✓';
  log(action + ', admin approved');
  action = '';
  all('.act').forEach(x => x.setAttribute('aria-pressed', 'false'));
});
draw();
