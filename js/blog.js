(() => {
  'use strict';
  const {one,all,filterChips,setFilterVisibility}=Wander,panel=one('.filter-panel'),search=one('input',panel),articles=all('.article-card');
  function apply(){const term=search.value.trim().toLowerCase(),category=one('[aria-pressed=true]',panel).dataset.value;
    setFilterVisibility(articles,a=>one('h2',a).textContent.toLowerCase().includes(term)&&(!category||a.dataset.category===category),one('.result-summary'),'article');}
  filterChips(panel,apply);search.oninput=apply;one('[data-reset]').onclick=()=>{search.value='';all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(!b.dataset.value)));apply();};
  const initial=new URLSearchParams(location.search).get('article'),article=articles.find(a=>a.dataset.id===initial);
  if(article){search.value=one('h2',article).textContent;one('details',article).open=true;}apply();
})();
