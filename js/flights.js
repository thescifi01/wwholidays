(() => {
  'use strict';
  const form=document.querySelector('#travel-search');
  if(!form)return;
  const status=document.querySelector('#travel-search-status');
  const params=new URLSearchParams(location.search);
  const tomorrow=new Date();tomorrow.setDate(tomorrow.getDate()+1);
  const dateValue=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  form.elements.departure.min=dateValue(tomorrow);
  form.elements.departure.value=params.get('departure')||dateValue(tomorrow);
  form.elements.destination.value=params.get('destination')||'Bangkok, Thailand';
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!form.reportValidity())return;
    const data=new FormData(form),origin=String(data.get('origin')).trim(),destination=String(data.get('destination')).trim();
    const departure=String(data.get('departure')),travellers=String(data.get('travellers'));
    const flights=new URL('https://www.google.com/travel/flights');
    flights.searchParams.set('q','Flights from '+origin+' to '+destination+' on '+departure);
    const hotels=new URL('https://www.google.com/travel/hotels');
    hotels.searchParams.set('q',destination);
    hotels.searchParams.set('checkin',departure);
    const enquiry='contact.html?destination='+encodeURIComponent(destination.split(',')[0])+'&date='+encodeURIComponent(departure)+'&travellers='+encodeURIComponent(travellers);
    status.replaceChildren();
    const note=document.createElement('p');note.textContent='Search links are ready. Live prices and availability are shown by the external providers; WW Holidays does not sell or confirm tickets or rooms on this page.';status.append(note);
    [[flights.href,'Search flights'],[hotels.href,'Search hotels'],[enquiry,'Send a trip enquiry']].forEach(([href,label])=>{
      const link=document.createElement('a');link.href=href;link.textContent=label;link.className='btn outline';link.style.margin='.35rem';
      if(href.startsWith('https:')){link.target='_blank';link.rel='noopener noreferrer';}
      status.append(link);
    });
  });
})();