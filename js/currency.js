(() => {
  'use strict';
  const {one,motion}=Wander;
  const names={INR:'India',THB:'Thailand',AED:'United Arab Emirates',IDR:'Indonesia',SGD:'Singapore',MVR:'Maldives',VND:'Vietnam'};
  const amount=one('#amount'),from=one('#from'),to=one('#to'),result=one('#conversion'),unit=one('#unit-rate'),table=one('#rate-table');
  const codes=Object.keys(names),rates=new Map(),cache=new Map();
  codes.forEach(code=>{from.add(new Option(code,code));to.add(new Option(code,code));});
  from.value='INR';to.value='THB';
  const format=(n,digits=2)=>n.toLocaleString('en-IN',{maximumFractionDigits:digits});
  const status=document.createElement('p');status.className='small rate-status';status.setAttribute('role','status');status.setAttribute('aria-live','polite');table.before(status);
  let requestId=0;
  async function loadRates(base){
    const cached=cache.get(base);
    if(cached && Date.now()-cached.time<30*60*1000)return cached.rates;
    const response=await fetch('https://open.er-api.com/v6/latest/'+encodeURIComponent(base),{headers:{Accept:'application/json'}});
    if(!response.ok)throw new Error('Rate service unavailable');
    const data=await response.json();
    if(data.result!=='success'||!data.rates)throw new Error('Rate data unavailable');
    cache.set(base,{time:Date.now(),rates:data.rates});
    return data.rates;
  }
  async function convert(){
    const id=++requestId,n=amount.valueAsNumber,base=from.value,target=to.value;
    if(!Number.isFinite(n)||n<0){result.textContent='Enter a valid positive amount or zero.';return;}
    result.textContent='Loading latest rate…';status.textContent='Updating exchange rates…';
    try{
      const data=await loadRates(base);
      if(id!==requestId)return;
      const rate=data[target];
      if(!Number.isFinite(rate))throw new Error('This currency is not available right now.');
      result.textContent=format(n*rate)+' '+target;
      unit.textContent='1 '+base+' ≈ '+format(rate,6)+' '+target+' · Live indicative rate';
      status.textContent='Rates updated '+new Date().toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit'})+'. Rates are indicative and may differ from bank or card provider rates.';
      const rows=await loadRates('INR');
      if(id===requestId){
        const list=document.createElement('dl');list.className='facts';
        codes.filter(code=>code!=='INR'&&Number.isFinite(rows[code])).forEach(code=>{
          const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');
          dt.textContent=names[code];dd.textContent='₹1 ≈ '+format(rows[code],6)+' '+code;row.append(dt,dd);list.append(row);
        });
        table.replaceChildren(list);
      }
    }catch(error){
      if(id!==requestId)return;
      result.textContent='Live rate temporarily unavailable.';
      unit.textContent='Please try again in a moment.';
      status.textContent='Could not refresh live rates. Check your connection and retry; no stale rate is presented as live.';
    }
  }
  amount.addEventListener('input',convert);from.addEventListener('change',convert);to.addEventListener('change',convert);
  const swap=one('[data-act=swap]');
  swap.addEventListener('click',()=>{
    const value=from.value;from.value=to.value;to.value=value;
    if(!motion.matches)swap.animate([{transform:'rotate(0)'},{transform:'rotate(180deg)'}],{duration:300});
    convert();
  });
  convert();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){cache.clear();convert();}});
})();