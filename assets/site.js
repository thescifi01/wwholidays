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

document.documentElement.classList.add('js');
const menu = one('.menu-toggle');
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', one('#site-menu').classList.toggle('open'));
});

const slides = all('.slide');
if (slides.length) {
  const names = ['Thailand','Bali','Maldives'];
  let current = 0;
  let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer;
  function changeSlide(step) {
    slides[current].classList.remove('current');
    slides[current].setAttribute('aria-hidden','true');
    current = (current + step + slides.length) % slides.length;
    slides[current].classList.add('current');
    slides[current].setAttribute('aria-hidden','false');
    one('#slide-name').textContent = names[current] + ' · ' + (current + 1) + ' / ' + slides.length;
  }
  function schedule() {
    clearInterval(timer);
    one('.hero').classList.toggle('paused',paused);
    one('#pause').textContent = paused ? '▶' : 'Ⅱ';
    one('#pause').setAttribute('aria-label',paused ? 'Play slideshow' : 'Pause slideshow');
    if (!paused && !document.hidden) timer = setInterval(() => changeSlide(1),8000);
  }
  slides.forEach((slide,i) => slide.setAttribute('aria-hidden',String(i !== current)));
  one('#prev').onclick = () => { changeSlide(-1); schedule(); };
  one('#next').onclick = () => { changeSlide(1); schedule(); };
  one('#pause').onclick = () => { paused = !paused; schedule(); };
  document.addEventListener('visibilitychange',schedule);
  schedule();
}

const icons = {
 whatsapp:'<path d="M12 2a9.8 9.8 0 0 0-8.5 14.7L2 22l5.5-1.4A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.1 14.9l-.4-.2-2.6.7.7-2.6-.3-.5A8 8 0 0 1 12 4zm-3.4 3c-.8 0-1.5 1-1.5 2 0 2.9 4.1 7.2 7.6 7.6 1.2.1 2.4-.7 2.5-1.8l.1-.7-2.6-1.3-1 1.3c-1.7-.7-2.9-1.7-3.8-3.3l.9-1.2L9.6 7z"/>',
 facebook:'<path d="M14 22v-9h3l.5-3H14V8c0-1 .4-1.6 1.7-1.6H18V3.3C17 3.1 16 3 15 3c-3.1 0-4.8 1.8-4.8 5v2H7v3h3.2v9z"/>',
 pinterest:'<path d="M12 2a10 10 0 0 0-3.7 19.3l1.4-6.4s-.4-.8-.4-2c0-1.8 1.1-3.2 2.4-3.2 1.2 0 1.7.9 1.7 1.9 0 1.2-.8 3-1.3 4.6-.4 1.4.7 2.4 2 2.4 2.5 0 4.1-3.3 4.1-6.7 0-2.6-1.7-4.5-4.9-4.5-3.6 0-5.8 2.7-5.8 5.6 0 1 .3 1.8.8 2.4l-.4 1.6c-1.7-.5-2.6-2.3-2.6-4.3 0-3.3 2.9-7.3 8.4-7.3 4.5 0 7.4 3.2 7.4 6.7 0 4.6-2.5 8-6.1 8-1.3 0-2.6-.7-3-1.5l-.9 3.3-.5 1.1A10 10 0 1 0 12 2z"/>'
};
const pageUrl = encodeURIComponent(location.href);
function socialLink(name,url,label) {
  const link = document.createElement('a');
  link.className = name;
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.title = label;
  link.setAttribute('aria-label',label);
  link.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[name]+'</svg>';
  return link;
}
const socials = document.createElement('div');
socials.className = 'socials';
const wa = socialLink('whatsapp','https://wa.me/?text='+encodeURIComponent(document.title+' '+location.href),'Share this page on WhatsApp');
socials.append(wa,socialLink('facebook','https://www.facebook.com/sharer/sharer.php?u='+pageUrl,'Share on Facebook'),socialLink('pinterest','https://pinterest.com/pin/create/button/?url='+pageUrl+'&media='+encodeURIComponent(new URL('assets/coast.webp',location.href).href),'Save to Pinterest'));
one('footer').append(socials);
const floating = wa.cloneNode(true);
floating.classList.add('wa-float');
document.body.append(floating);

if (enquiry) {
  const share = document.createElement('a');
  share.className = 'wa-link';
  share.hidden = true;
  share.target = '_blank';
  share.rel = 'noopener noreferrer';
  share.textContent = 'Share trip enquiry via WhatsApp →';
  enquiry.append(share);
  enquiry.addEventListener('input',() => { share.hidden = true; });
  enquiry.addEventListener('submit',() => {
    const f = enquiry.elements;
    share.href = 'https://wa.me/?text='+encodeURIComponent('WanderWorld trip enquiry: '+f.place.value+', '+f.date.value+', '+f.people.value+' traveler(s), budget ₹'+f.budget.value+'. '+f.message.value);
    share.hidden = false;
  });
}
