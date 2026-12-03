(() => {
  'use strict';
  const {one,motion}=Wander;
  // Static illustrative units per INR. Edit the rates here when updating the guide.
  const rates={INR:1,THB:.38,AED:.043,IDR:185,SGD:.015,MVR:.18,VND:300};
  const names={INR:'India',THB:'Thailand',AED:'Dubai',IDR:'Bali',SGD:'Singapore',MVR:'Maldives',VND:'Vietnam'};
  const amount=one('#amount'),from=one('#from'),to=one('#to'),result=one('#conversion'),unit=one('#unit-rate');
  Object.keys(rates).forEach(code=>{from.add(new Option(code,code));to.add(new Option(code,code));});
  from.value='INR';to.value='THB';
  const format=(n,digits=2)=>n.toLocaleString('en-IN',{maximumFractionDigits:digits});
  function convert(){
    const n=amount.valueAsNumber,rate=rates[to.value]/rates[from.value];
    result.textContent=Number.isFinite(n)&&n>=0?format(n*rate)+' '+to.value:'Enter a valid positive amount or zero.';
    unit.textContent='1 '+from.value+' ≈ '+format(rate,6)+' '+to.value+' · Static planning rate';
  }
  const list=document.createElement('dl');list.className='facts';
  Object.keys(rates).filter(k=>k!=='INR').forEach(code=>{const row=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=names[code];dd.textContent='₹1 ≈ '+rates[code]+' '+code;row.append(dt,dd);list.append(row);});
  one('#rate-table').append(list);amount.oninput=convert;from.onchange=convert;to.onchange=convert;
  const swap=one('[data-act=swap]');swap.onclick=()=>{const value=from.value;from.value=to.value;to.value=value;if(!motion.matches)swap.animate([{transform:'rotate(0)'},{transform:'rotate(180deg)'}],{duration:300});convert();};convert();
})();
