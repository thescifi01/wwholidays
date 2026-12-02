const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const params = new URLSearchParams(location.search);

function filterCards() {
  const place = one('.finder [name=place]')?.value;
  const limit = one('#budget, .finder [name=budget]')?.value;
  const query = one('#search')?.value.trim().toLowerCase() || '';
  const cards = all('article[data-price], article[data-title]');
  for (const card of cards) {
    const data = card.dataset;
    card.hidden = Boolean((data.place && place && data.place !== place) ||
      (limit && Number(data.price) > Number(limit)) ||
      (data.title && !data.title.toLowerCase().includes(query)));
  }
  if (one('#matches')) {
    const count = cards.filter(card => !card.hidden).length;
    one('#matches').textContent = count ? count + ' results' : 'No matches. Try another selection.';
  }
}

for (const field of all('select[name=place], select[name=budget]')) {
  if (params.has(field.name)) field.value = params.get(field.name);
}
if (one('#budget') || one('#matches')) {
  filterCards();
  for (const field of all('#budget, #search, .finder select')) field.addEventListener('input', filterCards);
}
for (const box of all('.check input')) {
  box.addEventListener('change', () => {
    const card = box.closest('article');
    card.querySelector('output').textContent = card.querySelectorAll(':checked').length + ' of 3 ready';
  });
}
function updateOffers() {
  for (const timer of all('[data-end]')) {
    const hours = Math.floor((Date.parse(timer.dataset.end) - Date.now()) / 3600000);
    timer.textContent = hours < 0 ? 'Expired' : Math.floor(hours / 24) + ' days · ' + hours % 24 + ' hours left';
  }
}
if (one('[data-end]')) { updateOffers(); setInterval(updateOffers, 30000); }
if (one('#conversion')) {
  function convert() {
    const amount = one('#amount').valueAsNumber;
    one('#conversion').textContent = Number.isFinite(amount) && amount >= 0
      ? (amount * Number(one('#currency').value)).toLocaleString('en-IN', {style:'currency',currency:'INR'})
      : 'Enter a positive amount or zero.';
  }
  for (const field of all('#amount, #currency')) field.addEventListener('input', convert);
  convert();
}
const enquiry = one('#enquiry');
if (enquiry) {
  const today = new Date();
  enquiry.elements.date.min = new Date(today.getTime() - today.getTimezoneOffset()*60000).toISOString().slice(0,10);
  enquiry.addEventListener('input', () => { one('#summary').textContent = ''; });
  enquiry.addEventListener('submit', event => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(enquiry));
    one('#summary').textContent = 'Enquiry preview · ' + values.name + '\n' + values.place + ' · ' +
      values.date + ' · ' + values.people + ' traveler(s) · ₹' + Number(values.budget).toLocaleString('en-IN') +
      '\n' + values.email + ' · ' + values.phone + '\n' + values.message;
  });
}
