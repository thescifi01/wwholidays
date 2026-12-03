(() => {
  'use strict';
  const {one,all,setFilterVisibility,budgetMatch,mountPhoto,swipe,animateIn}=Wander;
  const params=new URLSearchParams(location.search),form=one('#package-filter'),cards=all('.itinerary-card');
  for(const key of ['destination','budget']){
    const value=params.get(key);if([...form.elements[key].options].some(o=>o.value===value))form.elements[key].value=value;
  }
  function apply(){
    const dest=form.elements.destination.value, budget=form.elements.budget.value;
    setFilterVisibility(cards,c=>(!dest||c.dataset.id===dest)&&budgetMatch(+c.dataset.price,budget),one('.result-summary'),'package');
    for(const key of ['destination','budget']){const val=form.elements[key].value;if(val)params.set(key,val);else params.delete(key);}
    if(location.protocol!=='file:'){const url=new URL(location.href);url.search=params.toString();history.replaceState(null,'',url);}
    const date=params.get('date'),travellers=params.get('travellers');
    const context=[];if(/^\d{4}-\d{2}-\d{2}$/.test(date||''))context.push('Departure '+date);
    if(/^\d{1,2}$/.test(travellers||''))context.push(travellers+' traveller'+(travellers==='1'?'':'s'));
    one('.search-context').textContent=context.length?context.join(' · ')+' · Final availability confirmed on enquiry.':'';
    cards.forEach(c=>{
      const booking=new URLSearchParams({package:c.dataset.id});
      for(const key of ['date','travellers','budget'])if(params.get(key))booking.set(key,params.get(key));
      one('.booking-line a',c).href='contact.html?'+booking.toString();
    });
  }
  form.onchange=apply;form.onsubmit=e=>{e.preventDefault();apply();};
  one('[data-reset]',form).onclick=()=>{form.reset();for(const k of ['date','travellers','budget','destination'])params.delete(k);apply();};
  cards.forEach(card=>{
    const gallery=one('.pack-gallery',card),photo=one('.photo',gallery);let index=0;
    function show(next){index=(next+4)%4;mountPhoto(photo,card.dataset.id+'.'+index);animateIn(photo);one('.photo-number',gallery).textContent=(index+1)+' / 4';}
    const previous=()=>show(index-1),next=()=>show(index+1);
    one('[data-act=prev]',gallery).onclick=previous;one('[data-act=next]',gallery).onclick=next;
    gallery.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();(e.key==='ArrowRight'?next:previous)();}});
    swipe(gallery,previous,next);
  });apply();
})();
