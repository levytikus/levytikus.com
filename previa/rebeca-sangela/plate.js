/* Prato que se monta: porções inteiras de verdade (recortadas, com borda natural) que enchem o prato todo, encostadas umas nas outras */
(()=>{
window.ASP={"abobora":1.01,"abobrinha":1.0,"aipim":0.91,"arroz-branco":0.72,"arroz-integral":0.73,"batata-doce":0.91,"batata-inglesa":0.87,"brocolis":1.05,"cenoura":1.14,"couve":1.06,"frango-desfiado":1.02,"frango-grelhado":0.85,"iscas":1.07,"lombo":0.88,"macarrao":0.79,"mix-legumes":1.05,"omelete":0.96,"patinho":1.09,"peixe":0.91,"pure-abobora":0.91,"quinoa":0.83,"salada":1.03,"tofu":1.05,"vagem":1.06};
const R=121; // raio útil do prato (até a borda da aba)
// pseudoaleatório fixo, para cada prato sair sempre igual
const rnd=(a,b)=>{const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
// cada região: porção principal por cima [cx,cy,larg,alt] e uma área a cobrir por baixo com pedaços menores
const REG={
 carb:{main:[98,150,132,226],in:(x,y,r)=>x<=150-r*.2},
 acomp:{main:[206,208,138,128],in:(x,y,r)=>x>=150+r*.6&&y>=150+r*.45},
 prot:{main:[206,94,138,128],in:(x,y,r)=>x>=150+r*.6&&y<=150-r*.45},
};
const ORDER=['carb','acomp','prot'];
const last={};let uid=0;
const fit=(w,h,as)=>{let W=w,H=h;if(W/H>as)W=Math.min(w,h*as*1.22);else H=Math.min(h,w/as*1.22);return[W,H]};
const piece=(img,x,y,W,H,r)=>`<image href="${img}" x="${(-W/2).toFixed(1)}" y="${(-H/2).toFixed(1)}" width="${W.toFixed(1)}" height="${H.toFixed(1)}" preserveAspectRatio="none" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(0)})"/>`;
window.drawPlate=(fig,m,idx,mini)=>{
 const id='pl'+(uid++);let layers='';
 ORDER.forEach((k,n)=>{
  const v=m[k],key=(mini?'m':'b')+idx+k,fresh=!mini&&last[key]!==v;last[key]=v;if(!v)return;
  const img=FOODCUT(v),sl=img.split('/').pop().slice(0,-5),as=ASP[sl]||1,G=REG[k];let g='';
  // pedaços de preenchimento: grade densa dentro da região, sem passar da borda do prato
  const z=94;
  for(let y=150-R+24;y<=150+R-24;y+=26)for(let x=150-R+24;x<=150+R-24;x+=26){
   const j=rnd(x+idx*7,y+n*13),jx=x+(j-.5)*12,jy=y+(rnd(y,x+n)-.5)*12;
   const [W,H]=fit(z,z,as),rad=Math.max(W,H)/2*.8;
   if(Math.hypot(jx-150,jy-150)+rad>R||!G.in(jx,jy,rad))continue;
   g+=piece(img,jx,jy,W,H,j*360);
  }
  const [cx,cy,w,h]=G.main,[W,H]=fit(w,h,as);
  g+=piece(img,cx,cy,W,H,(rnd(idx,n)-.5)*14);
  layers+=`<g class="food${fresh?' new':''}"><g filter="url(#${id}ds)">${g}</g></g>`;
 });
 const names=ORDER.map(k=>m[k]).filter(Boolean);
 fig.innerHTML=`<svg viewBox="0 0 300 300" role="img" aria-label="Prato do cardápio ${idx+1}${names.length?': '+names.join(', '):', ainda vazio'}"><defs>
<filter id="${id}ds" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx="1" dy="2.2" stdDeviation="${mini?1.4:2}" flood-color="#2b1406" flood-opacity=".42"/></filter>
<filter id="${id}pb" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter></defs>
<circle cx="153" cy="157" r="146" fill="#3a1a10" opacity=".22" filter="url(#${id}pb)"/><image href="img/pratos/prato.webp" x="0" y="0" width="300" height="300"/>${layers}</svg>${mini?'':`<figcaption>${names.length===3?'Cardápio '+(idx+1)+' completo':(3-names.length)+(3-names.length===1?' item':' itens')+' a escolher'}</figcaption>`}`;
};
})();
