/* Botão voltar do celular: não sai do site num toque só.
   Menu ou foto ampliada abertos: o voltar fecha. Na página inicial: 1º toque avisa, 2º toque sai. */
(function(){
  if(!(window.matchMedia&&matchMedia('(pointer:coarse)').matches))return;
  var H=history,lb=document.getElementById('lb'),nav=document.getElementById('mnav'),ov=false,ignore=false,armed=false,tm,toast;
  var home=/\/previa\/edu-neves\/(index\.html)?$/.test(location.pathname);
  var internal=false;try{internal=document.referrer&&new URL(document.referrer).origin===location.origin&&/\/previa\/edu-neves\//.test(document.referrer)}catch(e){}
  function isOpen(){return (lb&&lb.classList.contains('open'))||(nav&&nav.classList.contains('open'))}
  function say(){
    if(!toast){toast=document.createElement('div');toast.setAttribute('role','status');toast.textContent='Toque em voltar de novo para sair';
      toast.style.cssText='position:fixed;left:50%;bottom:64px;transform:translateX(-50%);z-index:120;background:#1a1a1a;border:1px solid #2b2b2b;color:#d6d6d6;font:500 12.5px/1 "DM Sans",system-ui,sans-serif;padding:11px 16px;opacity:0;transition:opacity .25s;pointer-events:none;white-space:nowrap';
      document.body.appendChild(toast)}
    toast.style.opacity='1';clearTimeout(tm);tm=setTimeout(function(){toast.style.opacity='0';armed=false},2200)}
  if(home&&!internal&&!(H.state&&H.state.edu)){H.replaceState({edu:'home'},'');H.pushState({edu:'guard'},'')}
  var mo=new MutationObserver(function(){
    if(isOpen()&&!ov){ov=true;H.pushState({edu:'ov'},'')}
    else if(!isOpen()&&ov){ov=false;if(H.state&&H.state.edu==='ov'){ignore=true;H.back()}}});
  [lb,nav].forEach(function(el){if(el)mo.observe(el,{attributes:true,attributeFilter:['class']})});
  window.addEventListener('popstate',function(e){
    if(ignore){ignore=false;return}
    if(ov){ov=false;
      if(lb&&lb.classList.contains('open')){var x=document.getElementById('lbx');x&&x.click()}
      if(nav&&nav.classList.contains('open')){var m=document.getElementById('mt');m&&m.click()}
      return}
    if(e.state&&e.state.edu==='home'){
      if(armed){armed=false;H.back();return}
      armed=true;say();H.pushState({edu:'guard'},'')}
  });
})();
