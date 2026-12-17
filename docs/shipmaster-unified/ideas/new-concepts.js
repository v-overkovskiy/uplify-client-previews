(()=>{'use strict';
 const fleet=document.querySelector('.palette-fleet');
 if(!fleet)return;
 const forms={yellow:'жовтий',orange:'помаранчевий',red:'червоний'};
 fleet.querySelectorAll('[data-fleet-choice]').forEach(button=>button.addEventListener('click',()=>{
  fleet.dataset.fleet=button.dataset.fleetChoice;
  fleet.querySelectorAll('[data-fleet-choice]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  document.querySelector('.fleet-status').textContent='Роздивіться '+forms[button.dataset.fleetChoice]+' корпус';
 }));
})();
