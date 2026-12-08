/* Prato que se monta: fotos reais de cada alimento ocupando o prato inteiro, em três montes que se encostam com borda irregular, como comida servida de verdade */
(()=>{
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
const BOX={carb:[26,24,142,252],prot:[136,26,142,138],acomp:[118,140,162,140]};
const CEN={carb:[95,150],prot:[210,92],acomp:[205,212]};
const ORDER=['carb','prot','acomp'];
const last={};let uid=0;
window.drawPlate=(fig,m,idx,mini)=>{
 const id='pl'+(uid++);let defs='',shadows='',layers='',ph='';
 ORDER.forEach((k,n)=>{
  const v=m[k],key=(mini?'m':'b')+idx+k,fresh=!mini&&last[key]!==v;last[key]=v;
  if(!v){if(!mini){const [x,y]=CEN[k];ph+=`<g class="ph"><path d="${SH[k](-5)}" clip-path="url(#${id}ci)" fill="rgba(55,16,20,.035)" stroke="#C4AE95" stroke-width="1.4" stroke-dasharray="4 6"/><text x="${x}" y="${y+4}" text-anchor="middle">${LBL[k]}</text></g>`}return}
  const img=window.FOODIMG?FOODIMG(v):'',[bx,by,bw,bh]=BOX[k],o=n===0?0:7;
  defs+=`<mask id="${id}${k}" maskUnits="userSpaceOnUse" x="0" y="0" width="300" height="300"><g filter="url(#${id}r${n})"><path d="${SH[k](o)}" clip-path="url(#${id}cf)" fill="#fff"/></g></mask>`;
  shadows+=`<g mask="url(#${id}${k})" transform="translate(2.5 5)"><rect x="0" y="0" width="300" height="300" fill="#2b1608" opacity=".5"/></g>`;
  layers+=`<g class="food${fresh?' new':''}"><g mask="url(#${id}${k})"><image href="${img}" x="${bx-6}" y="${by-6}" width="${bw+12}" height="${bh+12}" preserveAspectRatio="xMidYMid slice"/><rect x="${bx-6}" y="${by-6}" width="${bw+12}" height="${bh+12}" fill="url(#${id}v)"/></g></g>`;
 });
 const names=ORDER.map(k=>m[k]).filter(Boolean);
 const rough=n=>`<filter id="${id}r${n}" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="${mini?.5:.7}"/></filter>`;
 fig.innerHTML=`<svg viewBox="0 0 300 300" role="img" aria-label="Prato do cardápio ${idx+1}${names.length?': '+names.join(', '):', ainda vazio'}"><defs>
<clipPath id="${id}cf"><path d="${RIM}"/></clipPath><clipPath id="${id}ci"><circle cx="${C}" cy="${C}" r="108"/></clipPath>
${rough(0)}${rough(1)}${rough(2)}
<filter id="${id}sb" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.2"/></filter>
<filter id="${id}pb" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
<radialGradient id="${id}v" cx="40%" cy="34%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity=".16"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1a0d05" stop-opacity=".26"/></radialGradient>${defs}</defs>
<circle cx="153" cy="157" r="146" fill="#3a1a10" opacity=".22" filter="url(#${id}pb)"/><image href="img/pratos/prato.webp" x="0" y="0" width="300" height="300"/>${ph}<g filter="url(#${id}sb)">${shadows}</g>${layers}</svg>${mini?'':`<figcaption>${names.length===3?'Cardápio '+(idx+1)+' completo':(3-names.length)+(3-names.length===1?' item':' itens')+' a escolher'}</figcaption>`}`;
};
})();
