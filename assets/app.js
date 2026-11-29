const menu=document.querySelector('#menu-toggle'), nav=document.querySelector('#navigation');
menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('open')){menu.setAttribute('aria-expanded','false');nav.classList.remove('open');menu.focus()}});
document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>document.getElementById('project-'+button.dataset.project).showModal()));
document.querySelectorAll('dialog').forEach(dialog=>{dialog.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}})});
const form=document.getElementById('enquiry-form');
if(form){const m=JSON.parse(document.getElementById('messages').textContent),status=document.getElementById('form-status');
const validate=()=>{let valid=true;for(const field of form.querySelectorAll('input,textarea')){const ok=field.checkValidity()&&(!field.required||field.value.trim().length>0);field.setAttribute('aria-invalid',String(!ok));if(!ok)valid=false}if(!valid){status.textContent=m.validation;form.querySelector('[aria-invalid="true"]').focus()}return valid};
const message=()=>{const f=new FormData(form);return `${m.name}: ${f.get('name')}\n${m.company}: ${f.get('company')||'—'}\n${m.mailLabel}: ${f.get('email')}\n\n${f.get('message')}`};
form.addEventListener('submit',e=>{e.preventDefault();if(!validate())return;const subject=document.documentElement.lang==='de'?'Projektanfrage an Arnold':'Project enquiry for Arnold';const a=document.createElement('a');a.href='mailto:info@arnold-ing.de?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(message());a.click();status.textContent=m.formStatus});
document.getElementById('copy-message').addEventListener('click',async()=>{if(!validate())return;try{await navigator.clipboard.writeText(message());status.textContent=m.copied}catch{status.textContent=m.copyFail}});
form.addEventListener('input',e=>{e.target.removeAttribute('aria-invalid');status.textContent=''})}
