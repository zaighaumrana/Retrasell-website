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

// Mirrors the app: online payments and unpaid udhar never count as register cash.
let reg = null;
function show() {
  $('#status').textContent = reg ? 'Register open' : 'Register closed';
  $('#opening').hidden = !!reg;
  $('#closing').hidden = !reg;
  if (!reg) return;
  const line = (n, v) => `<li><span>${n}</span><span>${v}</span></li>`;
  $('#stats').innerHTML = line('Opening cash', money(reg.opening)) + line('Cash sales', money(reg.cash)) +
    line('Returns paid in cash', '-' + money(reg.refunds)) + line('Expected in register', money(expected())) +
    line('Online (not in register)', money(reg.online)) + line('Udhar given', money(reg.udhar)) + line('Returns', reg.returns);
}
const expected = () => reg.opening + reg.cash - reg.refunds;
function open(opening) {
  reg = { opening, cash: 0, online: 0, udhar: 0, refunds: 0, returns: 0 };
  $('#counted').value = '';
  $('#verdict').textContent = '';
  $('#approve').hidden = true;
  show();
}
function closeRegister(note) {
  reg = null;
  show();
  $('#status').textContent = 'Register closed. ' + note;
}
$('#open5').onclick = () => open(5000);
$('#open0').onclick = () => open(0);
$('#close').onclick = () => {
  if ($('#counted').value === '') { $('#verdict').textContent = 'Enter the counted cash first.'; return; }
  const diff = +$('#counted').value - expected();
  if (diff >= 0) return closeRegister(diff ? 'Over ' + money(diff) : 'Cash matches');
  $('#verdict').textContent = `Short ${money(-diff)}. A cashier must give a reason and get the owner’s PIN.`;
  $('#approve').hidden = false;
};
$('#approve').onclick = () => closeRegister('Shortage approved by owner');

let step = 0;
$('#next').onclick = () => {
  step = (step + 1) % 3;
  all('#steps li').forEach((li, i) => li.classList.toggle('on', i <= step));
  $('#next').textContent = step === 2 ? 'Start again' : 'Move job forward';
};
$('#finish').onclick = () => {
  const items = picked('item'), method = $('.pay[aria-pressed="true"]').textContent;
  if (!items.length) return;
  if (!reg) { $('#stamp').textContent = 'Open the register first'; return; }
  const total = sum(items);
  if (method === 'Cash') reg.cash += total;
  else if (method === 'Udhar') reg.udhar += total;
  else reg.online += total;
  $('#stamp').textContent = method === 'Udhar' ? 'Added to udhar' : 'Paid by ' + method;
  show();
};
$('#signin').onclick = () => {
  $('#who').textContent = 'Signed in ✓';
};

let pin = 0, action = '';
all('.act').forEach(b => b.onclick = () => {
  all('.act').forEach(x => x.setAttribute('aria-pressed', x === b));
  action = b.textContent;
  pin = 0;
  $('#dots').textContent = 'Enter override PIN';
});
all('#pad button').forEach(b => b.onclick = () => {
  if (!action) return;
  $('#dots').textContent = '●'.repeat(++pin);
  if (pin < 4) return;
  $('#dots').textContent = 'Approved ✓';
  if (action === 'Process return') {
    if (reg) { reg.refunds += 500; reg.returns += 1; show(); $('#dots').textContent = 'Approved ✓ Rs. 500 refunded in cash'; }
    else $('#dots').textContent = 'Open the register first';
  }
  action = '';
  all('.act').forEach(x => x.setAttribute('aria-pressed', 'false'));
});
draw();

// Tabs and pop-ups
function view(name) {
  all('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === name));
  $('#v-overview').hidden = name !== 'overview';
  $('#v-try').hidden = name !== 'try';
}
all('[data-view]').forEach(b => b.onclick = () => { view(b.dataset.view); history.replaceState(null, '', '#' + b.dataset.view); });
if (location.hash === '#try') view('try');
all('[data-open]').forEach(b => b.onclick = () => {
  all('dialog[open]').forEach(d => d.close());
  document.getElementById('d-' + b.dataset.open).showModal();
});
all('dialog').forEach(d => {
  d.querySelector('.x').onclick = () => d.close();
  d.onclick = e => { if (e.target === d) d.close(); };
});
