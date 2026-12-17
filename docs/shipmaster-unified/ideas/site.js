(()=>{'use strict';
 const names={yellow:'Жовтий',orange:'Помаранчевий',red:'Червоний'};
 const menu=document.querySelector('.menu-button'),nav=document.getElementById('mobile-menu');
 menu?.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.hidden=open;});
 nav?.addEventListener('click',e=>{if(e.target.closest('a')){nav.hidden=true;menu.setAttribute('aria-expanded','false');}});
 document.addEventListener('click',async e=>{
  const sw=e.target.closest('button[data-colour]');if(!sw)return;
  const stage=sw.closest('[data-colour-stage]');if(!stage)return;
  if(sw.getAttribute('aria-pressed')==='true')return;
  const colour=sw.dataset.colour,img=stage.querySelector('[data-colour-photo]');
  stage.dataset.pendingColour=colour;
  const preload=new Image();preload.src='assets/amur-'+colour+'-cutout-v2.webp';
  try{await preload.decode();}catch(_){document.getElementById('colour-status').textContent='Фото не завантажилося. Спробуйте ще раз.';return;}
  if(stage.dataset.pendingColour!==colour)return;
  img.classList.add('loading-photo');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduce)await new Promise(r=>setTimeout(r,160));
  if(stage.dataset.pendingColour!==colour)return;
  img.src=preload.src;img.alt='Кораблик Амур, '+names[colour].toLowerCase()+' корпус';stage.dataset.colour=colour;
  stage.querySelectorAll('button[data-colour]').forEach(b=>b.setAttribute('aria-pressed',String(b===sw)));
  stage.querySelector('[data-colour-name]').textContent=names[colour];
  if(stage.dataset.model){const m=models.find(x=>x.id===stage.dataset.model);stage.querySelector('[data-buy-link]').href=m.urls[colour];}
  requestAnimationFrame(()=>img.classList.remove('loading-photo'));
  document.getElementById('colour-status').textContent='Обрано колір: '+names[colour]+'.';
 });
 document.querySelectorAll('[data-select-column]').forEach(b=>b.addEventListener('click',()=>{
  const id=b.dataset.selectColumn;
  document.querySelectorAll('[data-column]').forEach(c=>c.classList.toggle('active',c.dataset.column===id));
  document.querySelectorAll('[data-select-column]').forEach(c=>c.setAttribute('aria-pressed',String(c===b)));
 }));
 const models=JSON.parse(document.getElementById('model-data').textContent),dialog=document.getElementById('model-dialog');
 document.querySelectorAll('[data-detail]').forEach(b=>b.addEventListener('click',()=>{
  const m=models.find(x=>x.id===b.dataset.detail),stage=b.closest('[data-colour-stage]'),colour=stage.dataset.colour||'yellow';
  document.getElementById('dialog-title').textContent=m.name;
  document.getElementById('dialog-description').textContent=m.description;
  document.getElementById('dialog-price').textContent=m.price+' грн';
  const image=document.getElementById('dialog-image');image.src='assets/amur-'+colour+'-cutout-v2.webp';image.alt='Кораблик Амур, '+names[colour].toLowerCase();
  document.getElementById('dialog-specs').innerHTML='<div><dt>Радіус сигналу</dt><dd>600 м</dd></div><div><dt>Бункер</dt><dd>3 літри</dd></div><div><dt>Автопілот GPS</dt><dd>'+(m.gps?'Є':'Немає')+'</dd></div><div><dt>Контроль глибини</dt><dd>'+m.depth+'</dd></div><div><dt>Охолодження</dt><dd>Повітряне</dd></div><div><dt>Гарантія</dt><dd>2 роки</dd></div>';
  document.getElementById('dialog-buy').href=m.urls[colour];
  dialog.showModal();
 }));
 document.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
})();
