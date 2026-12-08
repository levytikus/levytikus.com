/* Prato que se monta: fotos reais de cada alimento, recortadas em montes de borda natural sobre um prato de porcelana */
(()=>{
const rng=s=>{let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return(h>>>0)/4294967296}};
const R={carb:{x:108,y:150,rx:60,ry:90},prot:{x:197,y:105,rx:54,ry:47},acomp:{x:197,y:197,rx:54,ry:47}};
const LBL={carb:'carboidrato',prot:'proteína',acomp:'acompanhamento'};
const f=n=>n.toFixed(1);
function blob(g,seed,amp=.12){const r=rng(seed),n=16,p=[];
 for(let i=0;i<n;i++){const a=i/n*Math.PI*2,k=1+(r()-.5)*amp;p.push([g.x+Math.cos(a)*g.rx*k,g.y+Math.sin(a)*g.ry*k])}
 let d=`M${f((p[0][0]+p[1][0])/2)} ${f((p[0][1]+p[1][1])/2)}`;
 for(let i=1;i<=n;i++){const c=p[i%n],nx=p[(i+1)%n];d+=` Q${f(c[0])} ${f(c[1])} ${f((c[0]+nx[0])/2)} ${f((c[1]+nx[1])/2)}`}
 return d+'Z'}
const last={};let uid=0;
window.drawPlate=(fig,m,idx,mini)=>{
 const id='pl'+(uid++);let defs='',layers='';
 for(const k of ['carb','prot','acomp']){
  const g=R[k],v=m[k],key=(mini?'m':'b')+idx+k,fresh=!mini&&last[key]!==v;last[key]=v;
  const d=blob(g,k+(v||''));
  if(!v){if(!mini)layers+=`<g class="ph"><path d="${blob({...g,rx:g.rx-7,ry:g.ry-7},k,.05)}" fill="rgba(55,16,20,.03)" stroke="#C4AE95" stroke-width="1.5" stroke-dasharray="4 6"/><text x="${g.x}" y="${g.y+4}" text-anchor="middle">${LBL[k]}</text></g>`;continue}
  const img=window.FOODIMG?FOODIMG(v):'';
  defs+=`<mask id="${id}${k}"><path d="${d}" fill="#fff" filter="url(#${id}f)"/></mask>`;
  layers+=`<g class="food${fresh?' new':''}"><path d="${d}" transform="translate(3 6)" fill="#2b1a10" opacity=".32" filter="url(#${id}s)"/><g mask="url(#${id}${k})"><image href="${img}" x="${g.x-g.rx-8}" y="${g.y-g.ry-8}" width="${g.rx*2+16}" height="${g.ry*2+16}" preserveAspectRatio="xMidYMid slice"/><path d="${d}" fill="url(#${id}v)"/></g></g>`;
 }
 const names=['carb','prot','acomp'].map(k=>m[k]).filter(Boolean);
 fig.innerHTML=`<svg viewBox="0 0 300 300" role="img" aria-label="Prato do cardápio ${idx+1}${names.length?': '+names.join(', '):', ainda vazio'}"><defs>
<filter id="${id}f" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="${mini?1.6:2.2}"/></filter>
<filter id="${id}s" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter>
<radialGradient id="${id}v" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1a0d05" stop-opacity=".38"/></radialGradient>${defs}</defs>
<circle cx="153" cy="157" r="146" fill="#3a1a10" opacity=".22" filter="url(#${id}s)"/><image href="img/pratos/prato.webp" x="0" y="0" width="300" height="300"/>${layers}</svg>${mini?'':`<figcaption>${names.length===3?'Cardápio '+(idx+1)+' completo':(3-names.length)+(3-names.length===1?' item':' itens')+' a escolher'}</figcaption>`}`;
};
})();
