(() => {
  'use strict';
  const {one,all,motion,countries,titleCase,mountPhoto,resolvePhoto,swipe,animateIn,localDate,copyText,toast}=Wander;
  // Share keyboard, swipe, pause and focus behaviour across the two carousels.
  function carousel(root, count, delay, paint) {
    const dots=all('[data-index]',root), status=one('.slider-status',root), pause=one('[data-act=pause]',root);
    let index=0, interval, stopped=motion.matches, hovered=false, focused=false;
    function clock() {
      clearInterval(interval);
      const hold=stopped || hovered || focused || document.hidden || motion.matches;
      root.classList.toggle('on-hold',hold);
      if(!hold)interval=setInterval(()=>show(index+1,false),delay);
    }
    function show(next,announce=true) {
      index=(next+count)%count; paint(index);
      dots.forEach((dot,i)=>{if(i===index)dot.setAttribute('aria-current','true');else dot.removeAttribute('aria-current');});
      if(announce)status.textContent='Slide '+(index+1)+' of '+count;
      clock();
    }
    const prev=()=>show(index-1), next=()=>show(index+1);
    one('[data-act=prev]',root).addEventListener('click',prev);one('[data-act=next]',root).addEventListener('click',next);
    dots.forEach((dot,i)=>dot.addEventListener('click',()=>show(i)));
    const playIcon='<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="currentColor"><path d="m7 3 14 9-14 9z"/></svg>';
    const pauseIcon=pause.innerHTML;
    function pauseUI(){pause.innerHTML=stopped?playIcon:pauseIcon;pause.setAttribute('aria-label',stopped?'Play slideshow':'Pause slideshow');pause.disabled=motion.matches;}
    pause.addEventListener('click',()=>{stopped=!stopped;pauseUI();clock();});
    root.addEventListener('mouseenter',()=>{hovered=true;clock();});
    root.addEventListener('mouseleave',()=>{hovered=false;clock();});
    root.addEventListener('focusin',()=>{focused=true;clock();});
    root.addEventListener('focusout',e=>{focused=root.contains(e.relatedTarget);clock();});
    root.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();(e.key==='ArrowLeft'?prev:next)();}});
    swipe(root,prev,next);document.addEventListener('visibilitychange',clock);
    motion.addEventListener('change',()=>{stopped=motion.matches;pauseUI();clock();});
    pauseUI();show(0,false);
  }
  const hero=one('.hero'), slides=all('[data-slide]',hero);
  carousel(hero,slides.length,6000,index=>slides.forEach((slide,i)=>{
    slide.classList.toggle('active',i===index);slide.inert=i!==index;slide.setAttribute('aria-hidden',String(i!==index));
  }));
  const reviews=one('.review-slider'), track=one('.review-track',reviews), quotes=all('.review',track);
  carousel(reviews,quotes.length,5000,index=>{
    track.style.transform='translateX(-'+index*100+'%)';
    quotes.forEach((q,i)=>{q.inert=i!==index;q.setAttribute('aria-hidden',String(i!==index));});
  });
  const form=one('.search-card'); form.elements.date.min=localDate(1);
  // All shows one landmark per country, each country reveals its four-photo set.
  const gallery=one('#trip-gallery'), dialog=one('.lightbox');
  let visible=[],selected=0;
  function galleryItems(country){
    visible=country==='all'?['thailand','bali','maldives','dubai','singapore','vietnam'].map(k=>k+'.0'):[0,1,2,3].map(i=>country+'.'+i);
    const frag=document.createDocumentFragment();
    visible.forEach((key,i)=>{
      const info=resolvePhoto(key),b=document.createElement('button'),p=document.createElement('span'),c=document.createElement('span');
      b.type='button';b.className='gallery-item';b.dataset.index=String(i);b.setAttribute('aria-label','View '+info.alt);
      p.className='photo';mountPhoto(p,key);c.className='caption';
      c.textContent=country==='all'?titleCase(key.split('.')[0]):['Landmark','Local food','Where to stay','Things to do'][i];
      b.append(p,c);frag.append(b);
    });gallery.replaceChildren(frag);animateIn(gallery);
  }
  function showPhoto(i){
    selected=(i+visible.length)%visible.length;const key=visible[selected],info=resolvePhoto(key);
    const box=one('.light-image',dialog);const p=document.createElement('span');p.className='photo';p.dataset.priority='high';mountPhoto(p,key);box.replaceChildren(p);
    one('.light-foot p',dialog).textContent=(selected+1)+' / '+visible.length+' · '+info.alt;
  }
  all('[data-country]').forEach(b=>b.addEventListener('click',()=>{
    all('[data-country]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));galleryItems(b.dataset.country);
  }));
  gallery.addEventListener('click',e=>{const b=e.target.closest('.gallery-item');if(!b)return;dialog.showModal();document.body.classList.add('locked');showPhoto(Number(b.dataset.index));});
  one('[data-act=close]',dialog).onclick=()=>dialog.close();
  one('[data-act=prev]',dialog).onclick=()=>showPhoto(selected-1);one('[data-act=next]',dialog).onclick=()=>showPhoto(selected+1);
  dialog.addEventListener('close',()=>document.body.classList.remove('locked'));
  dialog.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();showPhoto(selected+(e.key==='ArrowRight'?1:-1));}});
  swipe(dialog,()=>showPhoto(selected-1),()=>showPhoto(selected+1));galleryItems('all');
  const rail=one('.rail'), railSection=one('.packages-section');
  function step(dir){
    const card=one('.pack-card',rail);
    const distance=card.offsetWidth+parseFloat(getComputedStyle(rail).gap);
    const atEnd=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-3,atStart=rail.scrollLeft<3;
    rail.scrollTo({left:dir>0&&atEnd?0:dir<0&&atStart?rail.scrollWidth:rail.scrollLeft+distance*dir,behavior:motion.matches?'instant':'smooth'});
  }
  one('[data-act=prev]',railSection).onclick=()=>step(-1);one('[data-act=next]',railSection).onclick=()=>step(1);
  let origin=null,dragged=false;
  rail.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;origin={x:e.clientX,left:rail.scrollLeft};dragged=false;});
  rail.addEventListener('dragstart',e=>e.preventDefault());
  rail.addEventListener('pointermove',e=>{if(!origin)return;const dx=e.clientX-origin.x;if(Math.abs(dx)>5&&!dragged){dragged=true;rail.setPointerCapture(e.pointerId);rail.classList.add('dragging');}if(dragged)rail.scrollLeft=origin.left-dx;});
  function finish(){origin=null;rail.classList.remove('dragging');setTimeout(()=>{dragged=false;},0);}
  window.addEventListener('pointerup',finish);rail.addEventListener('pointercancel',finish);
  rail.addEventListener('click',e=>{if(dragged){e.preventDefault();e.stopPropagation();}},true);
  Wander.startTimers();
  one('.coupon').onclick=async e=>{const code=e.currentTarget.dataset.copy;toast(await copyText(code)?'Copied! '+code:'Coupon code: '+code);};
})();
