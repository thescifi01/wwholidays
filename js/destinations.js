(() => {
  'use strict';
  const {one,all,filterChips,setFilterVisibility,budgetMatch}=Wander;
  const panel=one('.filter-panel'),search=one('[type=search]',panel),cards=all('.destination-record');
  function apply(){
    const values=Object.fromEntries(all('[aria-pressed=true]',panel).map(b=>[b.dataset.filter,b.dataset.value]));
    const term=search.value.trim().toLowerCase();
    setFilterVisibility(cards,c=>c.dataset.id.includes(term)&&budgetMatch(+c.dataset.price,values.budget)&&(!values.region||c.dataset.region===values.region)&&(!values.season||c.dataset.season===values.season),one('.result-summary'),'destination');
  }
  filterChips(panel,apply);search.oninput=apply;
  one('[data-reset]').onclick=()=>{search.value='';all('[data-filter]',panel).forEach(b=>b.setAttribute('aria-pressed',String(!b.dataset.value)));apply();};
  const initial=new URLSearchParams(location.search).get('destination');
  if(cards.some(c=>c.dataset.id===initial)){search.value=initial;one('details',cards.find(c=>c.dataset.id===initial)).open=true;}
  apply();
})();
