(() => {
'use strict';
// Replace a src below with images/your-photo.webp or a full Unsplash URL.
const IMAGES = {
  "hero": [
    {
      "src": "images/hero-thai-coast.webp",
      "alt": "Wooden longtail boat beside the limestone cliffs of Thailand",
      "width": 1600,
      "height": 900,
      "unsplash": "https://images.unsplash.com/photo-1528181304800-259b08848526?auto=format&fit=crop&w=1600&q=80"
    },
    {
      "src": "images/bali-landmark.webp",
      "alt": "Lakeside shrines at Ulun Danu Beratan in Bali",
      "width": 1600,
      "height": 1280,
      "unsplash": "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=80"
    },
    {
      "src": "images/hero-maldives.webp",
      "alt": "Overwater villas beside a bright blue Maldives lagoon",
      "width": 1600,
      "height": 900,
      "unsplash": "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=1600&q=80"
    },
    {
      "src": "images/dubai-wide-landmark.webp",
      "alt": "Dubai skyline at sunset framed by a sweeping arch",
      "width": 1600,
      "height": 2400,
      "unsplash": "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80"
    },
    {
      "src": "images/vietnam-landmark.webp",
      "alt": "A boat among the limestone islands of Ha Long Bay",
      "width": 1600,
      "height": 1064,
      "unsplash": "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1600&q=80"
    }
  ],
  "thailand": [
    {
      "src": "images/hero-thailand.webp",
      "alt": "Longtail boat entering a turquoise limestone lagoon",
      "width": 1600,
      "height": 900
    },
    {
      "src": "images/thailand-food.webp",
      "alt": "Pad Thai noodles with lime and spring onions",
      "width": 800,
      "height": 1200
    },
    {
      "src": "images/thailand-resort.webp",
      "alt": "Tropical gardens around a Thai resort",
      "width": 800,
      "height": 1067
    },
    {
      "src": "images/thailand-activity.webp",
      "alt": "Ornate temple spires in Bangkok",
      "width": 800,
      "height": 1065
    }
  ],
  "bali": [
    {
      "src": "images/bali-landmark.webp",
      "alt": "Lakeside shrines at Ulun Danu Beratan in Bali",
      "width": 1600,
      "height": 1280
    },
    {
      "src": "images/bali-food.webp",
      "alt": "An Indonesian rice plate with sambal and side dishes",
      "width": 800,
      "height": 475
    },
    {
      "src": "images/bali-resort.webp",
      "alt": "Morning mist and palm trees near a Balinese retreat",
      "width": 800,
      "height": 1199
    },
    {
      "src": "images/bali-activity.webp",
      "alt": "A walking route beside green rice terraces in Bali",
      "width": 800,
      "height": 533
    }
  ],
  "maldives": [
    {
      "src": "images/hero-maldives.webp",
      "alt": "Overwater villas beside a bright blue Maldives lagoon",
      "width": 1600,
      "height": 900
    },
    {
      "src": "images/maldives-dish.webp",
      "alt": "A plate of rice with fish and fresh coconut",
      "width": 800,
      "height": 1200
    },
    {
      "src": "images/maldives-resort.webp",
      "alt": "Palm trees lining a sandy island resort beach",
      "width": 800,
      "height": 600
    },
    {
      "src": "images/maldives-activity.webp",
      "alt": "Shallow turquoise water above a coral reef",
      "width": 800,
      "height": 533
    }
  ],
  "dubai": [
    {
      "src": "images/dubai-landmark2.webp",
      "alt": "The sail-shaped Burj Al Arab seen between palm trees",
      "width": 800,
      "height": 1067
    },
    {
      "src": "images/dubai-food.webp",
      "alt": "A bowl of hummus with olive oil and herbs",
      "width": 800,
      "height": 1200
    },
    {
      "src": "images/dubai-resort.webp",
      "alt": "A quiet courtyard with traditional Gulf architecture",
      "width": 800,
      "height": 1200
    },
    {
      "src": "images/dubai-activity.webp",
      "alt": "Wind-shaped desert dunes outside Dubai",
      "width": 800,
      "height": 534
    }
  ],
  "singapore": [
    {
      "src": "images/singapore-landmark.webp",
      "alt": "Singapore waterfront and the towers of Marina Bay",
      "width": 1600,
      "height": 2133
    },
    {
      "src": "images/singapore-dish.webp",
      "alt": "Noodle soup served at a hawker-centre table",
      "width": 800,
      "height": 533
    },
    {
      "src": "images/singapore-resort.webp",
      "alt": "Poolside chairs on a city hotel terrace",
      "width": 800,
      "height": 1200
    },
    {
      "src": "images/singapore-activity.webp",
      "alt": "Supertrees and elevated walkway at Gardens by the Bay",
      "width": 800,
      "height": 1067
    }
  ],
  "vietnam": [
    {
      "src": "images/vietnam-landmark.webp",
      "alt": "A boat among the limestone islands of Ha Long Bay",
      "width": 1600,
      "height": 1064
    },
    {
      "src": "images/vietnam-food.webp",
      "alt": "Vietnamese noodle soup with fresh herbs and condiments",
      "width": 800,
      "height": 533
    },
    {
      "src": "images/vietnam-hotel.webp",
      "alt": "Daybeds beside an outdoor hotel swimming pool",
      "width": 800,
      "height": 1000
    },
    {
      "src": "images/vietnam-activity.webp",
      "alt": "Colourful Vietnamese lanterns hanging in a market",
      "width": 800,
      "height": 533
    }
  ],
  "packages": [
    {
      "src": "images/thailand-activity.webp",
      "alt": "Temple towers on the Bangkok sightseeing route",
      "width": 800,
      "height": 1065
    },
    {
      "src": "images/bali-activity.webp",
      "alt": "A walking route beside green rice terraces in Bali",
      "width": 800,
      "height": 533
    },
    {
      "src": "images/maldives-landmark.webp",
      "alt": "An aerial view of a Maldivian lagoon and resort jetty",
      "width": 1600,
      "height": 1174
    },
    {
      "src": "images/dubai-landmark2.webp",
      "alt": "The sail-shaped Burj Al Arab seen between palm trees",
      "width": 800,
      "height": 1067
    },
    {
      "src": "images/singapore-activity.webp",
      "alt": "Supertrees and elevated walkway at Gardens by the Bay",
      "width": 800,
      "height": 1067
    },
    {
      "src": "images/vietnam-landmark.webp",
      "alt": "A boat among the limestone islands of Ha Long Bay",
      "width": 1600,
      "height": 1064
    }
  ],
  "blog": [
    {
      "src": "images/blog-1.webp",
      "alt": "Boats and colourful parasols in a Thai floating market",
      "width": 800,
      "height": 533
    },
    {
      "src": "images/blog-2.webp",
      "alt": "A quiet palm-lined path in Bali",
      "width": 800,
      "height": 533
    },
    {
      "src": "images/blog-3.webp",
      "alt": "A timber shelter in a shallow Maldivian lagoon",
      "width": 800,
      "height": 536
    },
    {
      "src": "images/blog-5.webp",
      "alt": "Singapore Jewel’s indoor garden and waterfall",
      "width": 800,
      "height": 533
    },
    {
      "src": "images/blog-4.webp",
      "alt": "Sunlight across a street in an old Vietnamese neighbourhood",
      "width": 800,
      "height": 533
    }
  ],
  "team": [
    {
      "src": "images/team-1.webp",
      "alt": "Editorial direction · illustrative travel studio portrait",
      "width": 400,
      "height": 600
    },
    {
      "src": "images/team-2.webp",
      "alt": "Itinerary design · illustrative travel studio portrait",
      "width": 400,
      "height": 500
    },
    {
      "src": "images/team-3.webp",
      "alt": "Stay research · illustrative travel studio portrait",
      "width": 400,
      "height": 600
    },
    {
      "src": "images/team-4.webp",
      "alt": "Travel coordination · illustrative travel studio portrait",
      "width": 400,
      "height": 300
    }
  ],
  "avatars": [
    "AS",
    "KM",
    "MR",
    "ZK",
    "AP",
    "ND"
  ]
};
// Each key is a destination or collection. Prefer the bundled photo; a remote URL may also be used as src.
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
const one = (selector, parent = document) => parent.querySelector(selector);
const all = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));
const countries = ['thailand', 'dubai', 'bali', 'singapore', 'maldives', 'vietnam'];
const titleCase = value => value.charAt(0).toUpperCase() + value.slice(1);
function resolvePhoto(key) {
  const [collection, index] = key.split('.');
  return IMAGES[collection]?.[Number(index)];
}
function placeholder(name) {
  const safe = name.replace(/[<>&"']/g, '');
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><defs><linearGradient id="g"><stop stop-color="#023e8a"/><stop offset="1" stop-color="#0077b6"/></linearGradient></defs><rect width="800" height="500" fill="url(#g)"/><text x="50%" y="53%" fill="white" text-anchor="middle" font-size="25" font-family="sans-serif">'+safe+'</text></svg>';
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}
function mountPhoto(host, key = host.dataset.photo) {
  const data = resolvePhoto(key);
  if (!data) return;
  const image = new Image();
  const priority = host.dataset.priority === 'high';
  image.alt = data.alt;
  image.width = data.width || 800;
  image.height = data.height || 500;
  image.loading = priority ? 'eager' : 'lazy';
  image.decoding = 'async';
  if (priority) image.fetchPriority = 'high';
  host.dataset.photo = key;
  host.classList.remove('ready');
  image.onload = () => host.classList.add('ready');
  image.onerror = () => {
    image.onerror = null;
    image.src = placeholder(data.alt);
    host.classList.add('ready');
  };
  host.replaceChildren(image);
  image.src = data.src;
}
function animateIn(el) {
  if (!motion.matches) el.animate([{opacity:.25,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:260,easing:'ease-out'});
}
function localDate(days = 0) {
  const d = new Date(); d.setDate(d.getDate()+days);
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
}
function budgetMatch(price, band) {
  return !band || (band==='under50' && price<50000) || (band==='50to75' && price>=50000 && price<=75000) || (band==='over75' && price>75000);
}
function toast(message) {
  const el = one('#toast'); el.textContent = message; el.classList.add('visible');
  clearTimeout(toast.timeout); toast.timeout = setTimeout(()=>el.classList.remove('visible'),2300);
}
function swipe(el, previous, next) {
  let start;
  el.addEventListener('touchstart', e=>{const p=e.changedTouches[0]; start=[p.clientX,p.clientY];},{passive:true});
  el.addEventListener('touchend', e=>{
    if (!start) return;
    const p=e.changedTouches[0], dx=p.clientX-start[0], dy=p.clientY-start[1];
    if (Math.abs(dx)>48 && Math.abs(dx)>Math.abs(dy)*1.4) (dx>0?previous:next)();
    start=null;
  },{passive:true});
}
function observeOnce(elements, callback) {
  if (!('IntersectionObserver' in window)) {elements.forEach(callback);return;}
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if (entry.isIntersecting) {observer.unobserve(entry.target);callback(entry.target);}
  }),{threshold:.06});
  elements.forEach(el=>observer.observe(el));
}
// Shared behaviour for form chips. The page owns filtering and its empty state.
function filterChips(root, changed) {
  root.addEventListener('click', e=>{
    const b=e.target.closest('button[data-filter]'); if(!b) return;
    all('[data-filter="'+b.dataset.filter+'"]',root).forEach(x=>x.setAttribute('aria-pressed',String(x===b)));
    changed();
  });
}
function setFilterVisibility(items, predicate, status, noun) {
  const previous=new Map(items.filter(el=>!el.hidden).map(el=>[el,el.getBoundingClientRect()]));
  let count=0;
  items.forEach(el=>{el.hidden=!predicate(el);if(!el.hidden)count++;});
  if(!motion.matches) items.filter(el=>!el.hidden).forEach(el=>{
    const old=previous.get(el), now=el.getBoundingClientRect();
    if(!old) animateIn(el);
    else if(old.x!==now.x || old.y!==now.y) el.animate([{transform:'translate('+(old.x-now.x)+'px,'+(old.y-now.y)+'px)'},{transform:'none'}],{duration:300,easing:'ease-out'});
  });
  status.textContent=count ? count+' '+noun+(count===1?'':'s')+' found' : 'No matches. Try a different filter or reset your search.';
}
function startTimers() {
  const clocks=all('[data-until]');
  if(!clocks.length) return;
  function update(){
    clocks.forEach(clock=>{
      const diff=Math.max(0,Math.floor((Date.parse(clock.dataset.until)-Date.now())/1000));
      const parts=[Math.floor(diff/86400),Math.floor(diff/3600)%24,Math.floor(diff/60)%60,diff%60];
      all('b',clock).forEach((el,i)=>{
        const value=String(parts[i]).padStart(2,'0');if(el.textContent===value)return;
        el.textContent=value;el.classList.remove('flip');requestAnimationFrame(()=>el.classList.add('flip'));
      });
      if(!diff) {const block=clock.closest('.deal,.offer-band');const copy=one('[data-copy]',block);if(copy){copy.disabled=true;copy.textContent='Offer expired';}}
    });
  }
  update(); setInterval(update,1000);
}
async function copyText(text) {
  try {await navigator.clipboard.writeText(text);return true;} catch{}
  const input=document.createElement('textarea');input.className='sr';input.value=text;document.body.append(input);input.select();
  let ok=false;try{ok=document.execCommand('copy');}catch{}input.remove();return ok;
}
// Expose only the small shared API needed by the page scripts (also works with file://).
window.Wander=Object.freeze({one,all,motion,countries,titleCase,mountPhoto,resolvePhoto,animateIn,localDate,budgetMatch,toast,swipe,filterChips,setFilterVisibility,startTimers,copyText});
all('[data-photo]').forEach(host=>mountPhoto(host));
const drawer=one('.drawer'), menu=one('[data-act=menu]');
menu.setAttribute('aria-controls','mobile-nav');menu.setAttribute('aria-expanded','false');drawer.id='mobile-nav';
menu.addEventListener('click',()=>{drawer.showModal();document.body.classList.add('locked');menu.setAttribute('aria-expanded','true');});
one('[data-act=close]',drawer).addEventListener('click',()=>drawer.close());
drawer.addEventListener('click',e=>{if(e.target===drawer && e.clientX<drawer.getBoundingClientRect().left)drawer.close();});
drawer.addEventListener('close',()=>{document.body.classList.remove('locked');menu.setAttribute('aria-expanded','false');menu.focus();});
const guide=one('.guide-menu');
document.addEventListener('click',e=>{if(!guide.contains(e.target))guide.open=false;});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && guide.open){guide.open=false;one('summary',guide).focus();}});
if(one('[aria-current=page]',guide))one('summary',guide).classList.add('current-guide');
const topButton=one('.to-top'), ring=one('circle',topButton), progress=one('.scroll-progress'),header=one('.header');
const parallax=all('.parallax');let frame=0;
function syncScroll(){
  frame=0;const y=window.scrollY;const fraction=Math.min(1,y/Math.max(1,document.documentElement.scrollHeight-innerHeight));
  progress.style.transform='scaleX('+fraction+')';ring.style.strokeDashoffset=String(1-fraction);
  topButton.classList.toggle('show',y>300);header.classList.toggle('scrolled',y>50);
  if(!motion.matches)parallax.forEach(photo=>{
    const box=photo.parentElement.getBoundingClientRect();
    if(box.top<innerHeight && box.bottom>0)photo.style.transform='translateY('+Math.max(-18,Math.min(18,-box.top*.1))+'px)';
  });
}
function schedule(){if(!frame)frame=requestAnimationFrame(syncScroll);}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);syncScroll();
topButton.addEventListener('click',()=>scrollTo({top:0,behavior:motion.matches?'instant':'smooth'}));
all('.journal-card,.plan,.storyline,.team-card').forEach((el,i)=>el.classList.add('reveal',['fade-left','zoom-in','fade-right'][i%3]));
document.documentElement.classList.add('motion-ready');observeOnce(all('.reveal'),el=>el.classList.add('seen'));
observeOnce(all('[data-count]'),el=>{
  const target=Number(el.dataset.count);if(motion.matches)return;
  const start=performance.now();function tick(now){const t=Math.min(1,(now-start)/1050);el.textContent=Math.round(target*(1-(1-t)**3)).toLocaleString('en-IN');if(t<1)requestAnimationFrame(tick);}requestAnimationFrame(tick);
});
all('.fold').forEach(fold=>{
  const summary=one('summary',fold),content=one('.fold-content',fold);let active;
  summary.addEventListener('click',e=>{
    if(motion.matches || !content.animate)return;
    e.preventDefault();if(active)return;const closing=fold.open;if(!closing)fold.open=true;
    const room=content.offsetHeight;fold.style.overflow='hidden';
    // Smooth layout expansion while the inner text fades into place.
    active=fold.animate(closing?[{height:fold.offsetHeight+'px'},{height:(fold.offsetHeight-room)+'px'}]:[{height:(fold.offsetHeight-room)+'px'},{height:fold.offsetHeight+'px'}],{duration:230,easing:'ease-in-out'});
    active.onfinish=()=>{fold.open=!closing;fold.style.overflow='';active=null;};
  });
});
const canonical=location.protocol==='file:'?'https://wwholidays.vercel.app/'+(location.pathname.split('/').pop()||'index.html'):location.href;
all('[data-share]').forEach(a=>{
  const u=encodeURIComponent(canonical);
  a.href=({wa:'https://wa.me/?text='+encodeURIComponent('WanderWorld Holidays · '+canonical),fb:'https://www.facebook.com/sharer/sharer.php?u='+u,pinterest:'https://www.pinterest.com/pin/create/button/?url='+u+'&description=WanderWorld%20Holidays'})[a.dataset.share];
});
const newsletter=one('.newsletter');
newsletter.addEventListener('submit',e=>{
  e.preventDefault();const email=newsletter.elements.email.value.trim(), status=one('.news-status');
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){status.textContent='Enter a valid email address.';newsletter.elements.email.focus();return;}
  const a=document.createElement('a');a.href='mailto:?subject=Travel%20newsletter%20request&body='+encodeURIComponent('Please send WanderWorld travel notes to '+email+'.');a.textContent='Open newsletter email draft';
  status.replaceChildren('Choose your travel desk as the recipient. ',a);
});
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');if(!a || e.defaultPrevented || e.button!==0 || e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||a.target||a.hasAttribute('download')||motion.matches)return;
  const raw=a.getAttribute('href');if(!/^[a-z-]+\.html(?:[?#].*)?$/.test(raw))return;
  e.preventDefault();document.body.classList.add('leaving');setTimeout(()=>location.assign(a.href),130);
});
addEventListener('pageshow',()=>document.body.classList.remove('leaving'));

})();
