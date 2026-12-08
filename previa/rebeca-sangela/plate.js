/* Prato que se monta: porções inteiras de verdade (recortadas, com borda natural) servidas lado a lado, como comida de verdade no prato */
(()=>{
window.ASP={"abobora":1.01,"abobrinha":1.0,"aipim":0.91,"arroz-branco":0.72,"arroz-integral":0.73,"batata-doce":0.91,"batata-inglesa":0.87,"brocolis":1.05,"cenoura":1.14,"couve":1.06,"frango-desfiado":1.02,"frango-grelhado":0.85,"iscas":1.07,"lombo":0.88,"macarrao":0.79,"mix-legumes":1.05,"omelete":0.96,"patinho":1.09,"peixe":0.91,"pure-abobora":0.91,"quinoa":0.83,"salada":1.03,"tofu":1.05,"vagem":1.06};
const C=150;
const LBL={carb:'carboidrato',prot:'proteína',acomp:'legumes'};
// divisões do prato com costuras irregulares (como montes de comida que se encostam); o = sobreposição em px
const nz=(s,a,b)=>{let x=Math.sin(s*12.9898+a*78.233)*43758.5453;return(x-Math.floor(x))*2-1};
const lerp=(P,t)=>{for(let i=1;i<P.length;i++){if(t<=P[i][0]){const a=P[i-1],b=P[i],u=(t-a[0])/(b[0]-a[0]);const w=u*u*(3-2*u);return a[1]+(b[1]-a[1])*w}}return P[P.length-1][1]};
const A=[[-20,160],[60,156],[140,151],[196,145],[260,134],[330,126]];      // x em função de y
const B=[[140,150],[180,160],[220,157],[260,150],[330,136]];               // y em função de x
const wig=(v,i,s)=>v+3.2*Math.sin(i*.21+s)+1.8*Math.sin(i*.57+s*2)+1.3*nz(i,s);
const seamA=(o,rev)=>{const p=[];for(let y=-20;y<=330;y+=5)p.push([wig(lerp(A,y),y,1)+o,y]);return rev?p.reverse():p};
const seamB=(o,rev)=>{const p=[];for(let x=140;x<=330;x+=5)p.push([x,wig(lerp(B,x),x,4)+o]);return rev?p.reverse():p};
const poly=p=>'M'+p.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L')+'Z';
const SH={
 carb:o=>poly([[-20,-20],...seamA(o),[-20,330]]),
 prot:o=>{const a=seamA(-o).filter(q=>q[1]<=lerp(B,q[0])+o+2);const bb=seamB(o).filter(q=>q[0]>=a[a.length-1][0]-2);return poly([[330,-20],[a[0][0],-20],...a,...bb])},
 acomp:o=>{const b=seamB(-o);const a=seamA(-o,true).filter(q=>q[1]>=lerp(B,q[0])-o-2);return poly([...b,[330,330],[a[0][0],330],...a])},
};
const RIM=(()=>{const p=[];for(let i=0;i<120;i++){const an=i/120*Math.PI*2,r=118+2.4*Math.sin(an*7)+1.6*Math.sin(an*19)+1.2*nz(i,9);p.push([150+Math.cos(an)*r,150+Math.sin(an)*r])}return poly(p)})();
const CEN={carb:[95,150],prot:[210,92],acomp:[205,212]};
const ORDER=['carb','acomp','prot'];
// porções inteiras (recortes) em cada região: [cx, cy, largura, altura, giro]; as menores ficam por baixo e só aparecem nas pontas
const LAY={
 carb:[[84,92,76,76,70],[86,210,76,76,-110],[98,150,124,214,0]],
 prot:[[244,138,66,66,60],[206,94,134,128,0]],
 acomp:[[246,178,62,62,-60],[204,208,134,128,0]],
};
const last={};let uid=0;
window.drawPlate=(fig,m,idx,mini)=>{
 const id='pl'+(uid++);let defs='',shadows='',layers='',ph='';
 ORDER.forEach((k,n)=>{
  const v=m[k],key=(mini?'m':'b')+idx+k,fresh=!mini&&last[key]!==v;last[key]=v;
  if(!v){if(!mini){const [x,y]=CEN[k];ph+=`<g class="ph"><path d="${SH[k](-5)}" clip-path="url(#${id}ci)" fill="rgba(55,16,20,.035)" stroke="#C4AE95" stroke-width="1.4" stroke-dasharray="4 6"/><text x="${x}" y="${y+4}" text-anchor="middle">${LBL[k]}</text></g>`}return}
  const img=window.FOODCUT?FOODCUT(v):'';let g='';
  const sl=img.split('/').pop().slice(0,-5),as=(window.ASP||{})[sl]||1;
  const solo=/omelete|peixe|pure/.test(sl);LAY[k].forEach(([x,y,w,h,r],j,L)=>{if(solo&&j<L.length-1)return;let W=w,H=h;if(W/H>as){W=Math.min(w,h*as*1.22)}else{H=Math.min(h,w/as*1.22)}const rr=r+((idx*37+j*53)%13)-6;
   g+=`<image href="${img}" x="${-W/2}" y="${-H/2}" width="${W}" height="${H}" preserveAspectRatio="none" transform="translate(${x} ${y}) rotate(${rr})"/>`});
  layers+=`<g class="food${fresh?' new':''}"><g filter="url(#${id}ds)">${g}</g></g>`;
 });
 const names=ORDER.map(k=>m[k]).filter(Boolean);
 const rough=n=>`<filter id="${id}r${n}" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="${mini?.5:.7}"/></filter>`;
 fig.innerHTML=`<svg viewBox="0 0 300 300" role="img" aria-label="Prato do cardápio ${idx+1}${names.length?': '+names.join(', '):', ainda vazio'}"><defs>
<clipPath id="${id}cf"><path d="${RIM}"/></clipPath><clipPath id="${id}cw"><circle cx="150" cy="150" r="140"/></clipPath><clipPath id="${id}ci"><circle cx="${C}" cy="${C}" r="108"/></clipPath>
<filter id="${id}ds" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="1.2" dy="2.6" stdDeviation="${mini?1.6:2.4}" flood-color="#2b1406" flood-opacity=".5"/></filter>
<filter id="${id}sb" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.2"/></filter>
<filter id="${id}pb" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
<radialGradient id="${id}v" cx="40%" cy="34%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1a0d05" stop-opacity=".26"/></radialGradient>${defs}</defs>
<circle cx="153" cy="157" r="146" fill="#3a1a10" opacity=".22" filter="url(#${id}pb)"/><image href="img/pratos/prato.webp" x="0" y="0" width="300" height="300"/>${ph}<g clip-path="url(#${id}cw)">${layers}</g></svg>${mini?'':`<figcaption>${names.length===3?'Cardápio '+(idx+1)+' completo':(3-names.length)+(3-names.length===1?' item':' itens')+' a escolher'}</figcaption>`}`;
};
})();
