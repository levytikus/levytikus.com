/* Foto ampliada: arrastar para os lados troca de foto (celular). */
(function(){
  var lb=document.getElementById('lb'),fig=lb&&lb.querySelector('figure'),pv=document.getElementById('lbp'),nx=document.getElementById('lbn');
  if(!lb||!fig||!pv||!nx)return;
  var x0=0,y0=0,dx=0,on=false,lock=null;
  lb.addEventListener('touchstart',function(e){if(e.touches.length!==1){on=false;return}var t=e.touches[0];x0=t.clientX;y0=t.clientY;dx=0;on=true;lock=null;fig.style.transition='none'},{passive:true});
  lb.addEventListener('touchmove',function(e){
    if(!on||e.touches.length!==1)return;var t=e.touches[0],mx=t.clientX-x0,my=t.clientY-y0;
    if(lock===null&&(Math.abs(mx)>8||Math.abs(my)>8))lock=Math.abs(mx)>Math.abs(my)*1.2?'x':'y';
    if(lock!=='x')return;dx=mx;fig.style.transform='translateX('+dx+'px)';fig.style.opacity=String(Math.max(.35,1-Math.abs(dx)/420))},{passive:true});
  function end(){
    if(!on)return;on=false;var go=lock==='x'&&Math.abs(dx)>50;
    fig.style.transition='transform .22s ease,opacity .22s ease';fig.style.transform='';fig.style.opacity='';
    if(go)(dx<0?nx:pv).click()}
  lb.addEventListener('touchend',end,{passive:true});lb.addEventListener('touchcancel',end,{passive:true});
  document.addEventListener('keydown',function(){});
})();
