/* Foto ampliada: arrastar para os lados troca de foto, com deslize fluido (celular). */
(function(){
  var lb=document.getElementById('lb'),fig=lb&&lb.querySelector('figure'),img=document.getElementById('lbi'),pv=document.getElementById('lbp'),nx=document.getElementById('lbn');
  if(!lb||!fig||!pv||!nx)return;
  var W=function(){return window.innerWidth},x0=0,y0=0,t0=0,dx=0,on=false,lock=null,busy=false;
  fig.style.willChange='transform,opacity';lb.style.touchAction='pan-y';
  function set(x,o,ms,ease){fig.style.transition=ms?('transform '+ms+'ms '+ease+',opacity '+ms+'ms '+ease):'none';fig.style.transform='translate3d('+x+'px,0,0)';fig.style.opacity=o}
  function op(x){return Math.max(0,1-Math.abs(x)/(W()*.9))}
  lb.addEventListener('touchstart',function(e){if(busy||e.touches.length!==1){on=false;return}var t=e.touches[0];x0=t.clientX;y0=t.clientY;t0=Date.now();dx=0;on=true;lock=null},{passive:true});
  lb.addEventListener('touchmove',function(e){
    if(!on||e.touches.length!==1)return;var t=e.touches[0],mx=t.clientX-x0,my=t.clientY-y0;
    if(lock===null&&(Math.abs(mx)>8||Math.abs(my)>8))lock=Math.abs(mx)>Math.abs(my)*1.2?'x':'y';
    if(lock!=='x')return;dx=mx;set(dx,op(dx),0)},{passive:true});
  function end(){
    if(!on)return;on=false;if(lock!=='x'){return}
    var v=Math.abs(dx)/Math.max(1,Date.now()-t0),go=Math.abs(dx)>W()*.18||(v>.45&&Math.abs(dx)>24);
    if(!go){set(0,1,260,'cubic-bezier(.22,.61,.36,1)');return}
    busy=true;var dir=dx<0?-1:1;
    set(dir*W()*.55,0,170,'cubic-bezier(.4,0,.8,.6)');
    setTimeout(function(){
      (dir<0?nx:pv).click();
      function enter(){set(-dir*W()*.35,0,0);void fig.offsetWidth;set(0,1,300,'cubic-bezier(.22,.61,.36,1)');setTimeout(function(){busy=false},300)}
      if(img&&!img.complete){var d=false,f=function(){if(d)return;d=true;enter()};img.onload=f;img.onerror=f;setTimeout(f,500)}else enter()
    },170)}
  lb.addEventListener('touchend',end,{passive:true});lb.addEventListener('touchcancel',end,{passive:true});
})();
