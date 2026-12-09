/* Marmita transparente retangular (16,4 x 12 cm, sem divisões), vista de cima: carboidrato, proteína e legumes ocupando 1/3 cada, encostados um no outro */
(()=>{
const X=10,Y=12,W=266,H=195,RO=20,FL=7,WB=11; // borda externa, aba (flange), parede inclinada vista de cima
const OX=X+FL,OY=Y+FL,OW=W-2*FL,OH=H-2*FL; // abertura
const rnd=(a,b)=>{const x=Math.sin(a*127.1+b*311.7)*43758.5453;return x-Math.floor(x)};
const fit=(w,h,as)=>{let A=w,B=h;if(A/B>as)A=Math.min(w,h*as*1.22);else B=Math.min(h,w/as*1.22);return[A,B]};
const piece=(img,x,y,w,h,r)=>`<image href="${img}" x="${(-w/2).toFixed(1)}" y="${(-h/2).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" preserveAspectRatio="none" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(0)})"/>`;
const ALL=['carb','carb2','prot','acomp','acomp2'],DRAW=['prot','carb','carb2','acomp','acomp2'];let uid=0;const last={};
window.drawMarmita=(fig,m,idx,mini,compact)=>{
 const id='mm'+(uid++);let food='';const oth=['carb','carb2','acomp','acomp2'].filter(k=>m[k]),keys=m.prot?(oth.length>=2?[oth[0],'prot',oth[1]]:oth.length===1?[oth[0],'prot']:['prot']):oth,N=keys.length||3,CW=OW/N;
 DRAW.forEach(k=>{
  const v=m[k],key=(mini?'m':'b')+idx+k,fresh=!mini&&last[key]!==v;last[key]=v;if(!v)return;const n=keys.indexOf(k),c0=OX+n*CW,mx=c0+CW/2,my=OY+OH/2;
  const img=FOODCUT(v),sl=img.split('/').pop().slice(0,-5),as=ASP[sl]||1;let g='';
  // cada terço: pedaços espalhados até a parede e um pouco além da linha do vizinho, para encostarem sem divisória
  const L=n===0?OX-10:c0+(n===N-1?8:-2),R=n===N-1?OX+OW+10:c0+CW-(n===0?8:-2);
  if(/omelete/.test(sl)){
   // omelete fatiada: tiras cortadas da mesma omelete, empilhadas para encher o terço inteiro
   const nS=5,sh=OH/(nS-1.2),sw=CW+24;
   for(let i=0;i<nS;i++){const y=OY-4+i*(OH+8-sh)/(nS-1),r=(rnd(idx+i,n)-.5)*5,cid=`${id}om${i}`;
    const ox=(rnd(i,idx)-.5)*16,oy=(rnd(idx,i)-.5)*14+10,big=sw*3;
    g+=`<clipPath id="${cid}"><rect x="${(-sw/2).toFixed(1)}" y="${(-sh/2).toFixed(1)}" width="${sw.toFixed(1)}" height="${sh.toFixed(1)}" rx="9"/></clipPath><g transform="translate(${mx.toFixed(1)} ${(y+sh/2).toFixed(1)}) rotate(${r.toFixed(1)})" clip-path="url(#${cid})"><image href="${img}" x="${(-big/2+ox).toFixed(1)}" y="${(-big/2+oy).toFixed(1)}" width="${big.toFixed(1)}" height="${(big/as).toFixed(1)}" preserveAspectRatio="none"/><rect x="${(-sw/2).toFixed(1)}" y="${(-sh/2).toFixed(1)}" width="${sw.toFixed(1)}" height="${sh.toFixed(1)}" rx="9" fill="none" stroke="#d9a441" stroke-opacity=".35" stroke-width="2.4"/></g>`}
  }
  else{
   const [fw,fh]=fit(62,62,as);
   for(let y=OY+6;y<=OY+OH-6;y+=19)for(let x=L+16;x<=R-16;x+=19){const r=rnd(x+idx*5,y+n*11)*360;g+=piece(img,x+(rnd(y,x)-.5)*8,y+(rnd(x,y)-.5)*8,fw,fh,r)}
   const [a,b]=fit(CW*1.08,OH*.58,as);
   g+=piece(img,mx,OY+OH*.3,a,b,(rnd(idx,n+3)-.5)*24)+piece(img,mx,OY+OH*.72,a,b,180+(rnd(idx,n+5)-.5)*24);
  }
  food+=`<g class="food${fresh?' new':''}"><g filter="url(#${id}ds)">${g}</g></g>`;
 });
 // terços: cada um recortado na sua faixa (com folga para os vizinhos se tocarem) e na abertura da marmita
 const band=n=>{const l=n===0?OX-20:OX+n*CW-7,r=n===N-1?OX+OW+20:OX+(n+1)*CW+7;return`<clipPath id="${id}cl${n}"><rect x="${l}" y="${OY-20}" width="${r-l}" height="${OH+40}"/></clipPath>`};
 // nervuras da parede, como na marmita real
 let ribs='';const ri=(x1,y1,x2,y2)=>`<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`;
 for(let x=OX+RO;x<=OX+OW-RO;x+=9){ribs+=ri(x,OY,x,OY+WB)+ri(x,OY+OH,x,OY+OH-WB)}
 for(let y=OY+RO;y<=OY+OH-RO;y+=9){ribs+=ri(OX,y,OX+WB,y)+ri(OX+OW,y,OX+OW-WB,y)}
 const names=ALL.map(k=>m[k]).filter(Boolean);
 fig.innerHTML=`<svg viewBox="0 0 300 220" role="img" aria-label="Marmita do cardápio ${idx+1}${names.length?': '+names.join(', '):''}"><defs>${Array.from({length:N},(_,i)=>band(i)).join('')}
<clipPath id="${id}op"><rect x="${OX}" y="${OY}" width="${OW}" height="${OH}" rx="${RO-6}"/></clipPath>
<filter id="${id}ds" x="-15%" y="-15%" width="130%" height="130%"><feDropShadow dx=".6" dy="1.6" stdDeviation="1.6" flood-color="#2b1406" flood-opacity=".4"/></filter>
<filter id="${id}bl"><feGaussianBlur stdDeviation="3"/></filter><filter id="${id}sh" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="7"/></filter>
<linearGradient id="${id}rim" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity=".85"/></linearGradient></defs>
<rect x="${X+8}" y="${Y+12}" width="${W-10}" height="${H-6}" rx="${RO}" fill="#3a1f12" opacity=".26" filter="url(#${id}sh)"/>
<path d="M${X+W-2} ${Y+H*.34}l13 6v${H*.32-12}l-13 6z" fill="rgba(255,255,255,.5)" stroke="rgba(120,96,80,.4)" stroke-width=".8"/>
<rect x="${X}" y="${Y}" width="${W}" height="${H}" rx="${RO}" fill="rgba(255,255,255,.45)" stroke="rgba(120,96,80,.4)" stroke-width="1"/>
<rect x="${OX}" y="${OY}" width="${OW}" height="${OH}" rx="${RO-6}" fill="rgba(248,243,236,.7)"/>
<g clip-path="url(#${id}op)">${food}
<rect x="${OX}" y="${OY}" width="${OW}" height="${OH}" rx="${RO-6}" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="${WB*2}"/>
<rect x="${OX+WB}" y="${OY+WB}" width="${OW-2*WB}" height="${OH-2*WB}" rx="8" fill="none" stroke="#2a160c" stroke-opacity=".22" stroke-width="5" filter="url(#${id}bl)"/>
<g stroke="rgba(255,255,255,.2)" stroke-width=".7">${ribs}</g>
<rect x="${OX+WB}" y="${OY+WB}" width="${OW-2*WB}" height="${OH-2*WB}" rx="8" fill="none" stroke="rgba(255,255,255,.7)" stroke-width=".8"/></g>
<rect x="${X+.5}" y="${Y+.5}" width="${W-1}" height="${H-1}" rx="${RO-.5}" fill="none" stroke="url(#${id}rim)" stroke-width="${FL-1}"/>
<rect x="${OX-.5}" y="${OY-.5}" width="${OW+1}" height="${OH+1}" rx="${RO-5.5}" fill="none" stroke="rgba(110,86,70,.4)" stroke-width="1"/>
<path d="M${X+28} ${Y+3}H${X+W-80}" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".95"/>
</svg>${mini?'':`<figcaption>${!m.prot?'Escolha a proteína':oth.length===1?'Escolha mais 1 item ou retire o escolhido':oth.length===2?'Cardápio '+(idx+1)+' completo':'Cardápio '+(idx+1)+' pronto, só com a proteína'}</figcaption>`}`;
};
})();
