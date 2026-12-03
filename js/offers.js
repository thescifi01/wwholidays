(() => {
  'use strict';
  const {all,copyText,startTimers,toast}=Wander;startTimers();
  all('[data-copy]').forEach(b=>b.onclick=async()=>{const code=b.dataset.copy;toast(await copyText(code)?'Copied! '+code:'Coupon code: '+code);});
})();
