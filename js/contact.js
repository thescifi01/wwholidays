(() => {
  'use strict';
  const {one,all,localDate,animateIn}=Wander,form=one('#enquiry'),fields=form.elements,params=new URLSearchParams(location.search);
  fields.date.min=localDate(1);
  for(const key of ['package','destination','budget']){
    const val=params.get(key);if([...fields[key].options].some(opt=>opt.value===val))fields[key].value=val;
  }
  if(fields.package.value)fields.destination.value=fields.package.value;
  fields.package.onchange=()=>{if(fields.package.value)fields.destination.value=fields.package.value;};
  fields.destination.onchange=()=>{if(fields.package.value!==fields.destination.value)fields.package.value='';};
  if(/^\d{4}-\d{2}-\d{2}$/.test(params.get('date')||''))fields.date.value=params.get('date');
  if(/^[1-9]\d?$/.test(params.get('travellers')||''))fields.travellers.value=params.get('travellers');
  if(params.has('offer'))fields.message.value='Please check availability for offer '+params.get('offer').slice(0,24)+'.';
  if(params.has('plan'))fields.message.value='I would like information about the '+params.get('plan').slice(0,24)+' insurance option.';
  function validate(input){
    const value=input.value.trim();let error='';
    if(input.required&&!value)error='Please complete this field.';
    else if(input.name==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))error='Enter a valid email address.';
    else if(input.name==='phone'&&!/^\d{10}$/.test(value))error='Enter a 10-digit mobile number.';
    else if(input.name==='date'&&value<localDate(1))error='Choose a future departure date.';
    else if(input.name==='travellers'&&(!Number.isInteger(+value)||+value<1||+value>99))error='Enter 1 to 99 travellers.';
    const hint=one('#err-'+input.name);if(hint)hint.textContent=error;
    input.setAttribute('aria-invalid',String(Boolean(error)));return !error;
  }
  const required=all('[required]',form);required.forEach(el=>{el.addEventListener('blur',()=>{if(el.value)validate(el);});el.addEventListener('input',()=>{if(el.getAttribute('aria-invalid')==='true')validate(el);});});
  const success=one('.success'),button=one('[type=submit]',form);
  form.addEventListener('submit',e=>{
    e.preventDefault();const invalid=required.filter(input=>!validate(input));
    if(invalid.length){invalid[0].focus();return;}
    button.disabled=true;button.classList.add('busy');button.textContent='Preparing enquiry';
    const pick=key=>fields[key].selectedOptions[0].textContent;
    const brief=['WanderWorld Holidays — booking enquiry','Name: '+fields.name.value.trim(),'Email: '+fields.email.value.trim(),'Phone: '+fields.phone.value.trim(),'Destination: '+pick('destination'),'Package: '+pick('package'),'Departure: '+fields.date.value,'Travellers: '+fields.travellers.value,'Budget per person: '+pick('budget'),fields.message.value.trim()].filter(Boolean).join('\n');
    one('#send-wa').href='https://wa.me/?text='+encodeURIComponent(brief);one('#send-email').href='mailto:?subject='+encodeURIComponent('WanderWorld enquiry · '+pick('destination'))+'&body='+encodeURIComponent(brief);
    setTimeout(()=>{form.hidden=true;success.hidden=false;button.disabled=false;button.classList.remove('busy');button.textContent='Prepare my enquiry';animateIn(success);one('#send-wa').focus();},320);
  });
  one('[data-act=edit]').onclick=()=>{success.hidden=true;form.hidden=false;fields.name.focus();};
})();
