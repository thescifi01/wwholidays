(() => {
  'use strict';
  const {one,all,animateIn,motion}=Wander,tabs=all('[role=tab]'),panels=all('[role=tabpanel]'),line=one('.tab-line');
  let selected;
  function underline(){
    const b=tabs[selected];line.style.width=b.offsetWidth+'px';line.style.transform='translateX('+b.offsetLeft+'px)';
  }
  function open(i,focus=false){
    selected=i;tabs.forEach((b,j)=>{b.setAttribute('aria-selected',String(j===i));b.tabIndex=j===i?0:-1;});
    panels.forEach((p,j)=>p.hidden=i!==j);animateIn(panels[i]);underline();if(focus)tabs[i].focus();
  }
  tabs.forEach((b,i)=>{
    b.onclick=()=>open(i);b.onkeydown=e=>{
      const next={ArrowRight:(i+1)%tabs.length,ArrowLeft:(i+tabs.length-1)%tabs.length,Home:0,End:tabs.length-1}[e.key];
      if(next!==undefined){e.preventDefault();open(next,true);}
    };
  });
  panels.forEach(panel=>{
    const key='wanderworld:visa:v1:'+panel.dataset.id,boxes=all('[type=checkbox]',panel);
    try {const saved=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(saved))boxes.forEach(b=>b.checked=saved.includes(b.value));}catch{}
    function update(save){
      const values=boxes.filter(b=>b.checked).map(b=>b.value);one('progress',panel).value=values.length;one('[role=status]',panel).textContent=values.length+' of '+boxes.length+' ready';
      if(save)try{localStorage.setItem(key,JSON.stringify(values));}catch{one('[role=status]',panel).textContent+=' · Browser storage unavailable';}
    }
    boxes.forEach(b=>b.onchange=()=>update(true));update(false);
  });
  open(Math.max(0,tabs.findIndex(b=>b.dataset.key===new URLSearchParams(location.search).get('destination'))));addEventListener('resize',underline);
  if(!motion.matches)line.style.transition='transform .3s ease';
})();
