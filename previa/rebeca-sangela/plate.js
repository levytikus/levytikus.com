/* Prato que se monta: ilustração gerada em SVG para cada escolha */
(()=>{
const rng=s=>{let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return(h>>>0)/4294967296}};
const R={carb:{x:98,y:150,rx:54,ry:84},prot:{x:197,y:104,rx:46,ry:42},acomp:{x:197,y:198,rx:46,ry:42}};
const f=n=>n.toFixed(1);
function pts(reg,n,r,pad=0){const o=[];let g=0;while(o.length<n&&g<n*40){g++;const a=r()*2-1,b=r()*2-1;if(a*a+b*b>1-pad)continue;o.push([reg.x+a*reg.rx,reg.y+b*reg.ry])}return o.sort((p,q)=>p[1]-q[1])}
const pick=(r,a)=>a[Math.floor(r()*a.length)];
const P=(x,y,inner,rot=0,i=0)=>`<g class="pc" style="--d:${(i*14)%700}ms" transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})">${inner}</g>`;
const mound=(reg,fill,op=1)=>`<ellipse cx="${reg.x}" cy="${reg.y+3}" rx="${reg.rx-3}" ry="${reg.ry-3}" fill="${fill}" opacity="${op}" class="pc" style="--d:0ms"/>`;
const shade=(reg)=>`<ellipse cx="${reg.x+3}" cy="${reg.y+6}" rx="${reg.rx}" ry="${reg.ry}" fill="#000" opacity=".045" filter="url(#bl)"/>`;
function grains(reg,r,c1,c2,n,w=2.7,h=1.25){return mound(reg,c2,.9)+pts(reg,n,r).map(([x,y],i)=>P(x,y,`<ellipse rx="${w}" ry="${h}" fill="${r()<.5?c1:c2}" stroke="rgba(120,90,50,.18)" stroke-width=".35"/>`,r()*180,i)).join('')}
function cubes(reg,r,cs,n,s=11,spot){return pts(reg,n,r,.12).map(([x,y],i)=>{const c=pick(r,cs),z=s*(.8+r()*.4);return P(x,y,`<rect x="${-z/2}" y="${-z/2}" width="${z}" height="${z}" rx="${z*.28}" fill="${c[0]}"/><rect x="${-z/2}" y="${-z/2}" width="${z}" height="${z*.45}" rx="${z*.28}" fill="${c[1]}" opacity=".55"/>${spot?`<circle cx="${f((r()-.5)*z*.5)}" cy="${f((r()-.5)*z*.5)}" r="${f(z*.13)}" fill="${spot}" opacity=".55"/>`:''}`,r()*90,i)}).join('')}
const F={
'Arroz branco':(g,r)=>grains(g,r,'#FFFDF7','#F1EAD9',300),
'Arroz integral':(g,r)=>grains(g,r,'#D2B285','#B48C5A',300),
'Quinoa':(g,r)=>mound(g,'#E6D3A0',.95)+pts(g,r==null?0:340,r).map(([x,y],i)=>P(x,y,`<circle r="1.7" fill="${r()<.5?'#EAD9A6':'#D7BE84'}" stroke="#F7EFD8" stroke-width=".5"/>`,0,i)).join(''),
'Batata-doce assada':(g,r)=>cubes(g,r,[['#E07C2E','#F6A45A'],['#D46A22','#F19445'],['#E88B3C','#FBB46E']],50,13,'#8A3B12'),
'Batata inglesa':(g,r)=>cubes(g,r,[['#EFD486','#FBEAB0'],['#E6C66F','#F7E3A2']],52,13,'#B07A2E'),
'Aipim no azeite':(g,r)=>pts(g,26,r,.2).map(([x,y],i)=>P(x,y,`<rect x="-16" y="-5" width="32" height="10" rx="5" fill="#F3E4B0"/><rect x="-14" y="-4" width="26" height="3" rx="1.5" fill="#FFF8DC" opacity=".8"/><rect x="-16" y="2" width="32" height="3" rx="1.5" fill="#D9C27E" opacity=".6"/>`,r()*180,i)).join('')+P(g.x,g.y,`<path d="M-30 20c12-6 26 4 44-4" stroke="#C9B13A" stroke-width="2" fill="none" opacity=".45" stroke-linecap="round"/>`,0,20),
'Purê de abóbora cabotiá':(g,r)=>`<path class="pc" style="--d:0ms" d="M${g.x-g.rx+4} ${g.y}c0-${g.ry*.9} ${g.rx*2-8}-${g.ry*.9} ${g.rx*2-8} 0s-${g.rx*2-8} ${g.ry*.95}-${g.rx*2-8} 0z" fill="#F0A048"/>`+[0,1,2,3].map(i=>P(g.x,g.y-g.ry*.45+i*g.ry*.3,`<path d="M-${30-i*3} 0c10-9 22-9 ${60-i*6} 0" stroke="#FFC77D" stroke-width="3.2" fill="none" stroke-linecap="round" opacity=".8"/><path d="M-${28-i*3} 4c10-7 22-7 ${56-i*6} 0" stroke="#D9822D" stroke-width="2" fill="none" stroke-linecap="round" opacity=".5"/>`,0,i+1)).join('')+P(g.x+8,g.y-8,'<circle r="3" fill="#6E8B2C"/><circle cx="5" cy="2" r="2.2" fill="#87A63A"/>',0,6),
'Macarrão integral':(g,r)=>pts(g,58,r,.15).map(([x,y],i)=>P(x,y,`<path d="M-11 -4l20 -2 3 8-20 2z" fill="#C79A5E" stroke="#A97B42" stroke-width=".8" stroke-linejoin="round"/><path d="M-7 -4l3 8M-2 -5l3 8M3 -5l3 8" stroke="#A97B42" stroke-width=".7" opacity=".7"/>`,r()*180,i)).join(''),
'Frango grelhado':(g,r)=>[0,1,2,3].map(i=>P(g.x-6+i*5,g.y-24+i*15,`<rect x="-34" y="-10" width="68" height="20" rx="9" fill="#E5B97C"/><rect x="-34" y="-10" width="68" height="8" rx="6" fill="#F4D4A0" opacity=".7"/>${[-18,-6,6,18].map(t=>`<path d="M${t-4} -8l8 16" stroke="#7A4A1F" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>`).join('')}`,-28+i*2,i)).join(''),
'Frango desfiado':(g,r)=>mound(g,'#E8CC98',.9)+pts(g,70,r).map(([x,y],i)=>P(x,y,`<path d="M-7 0c3-3 8 1 13-2" stroke="${r()<.5?'#F2DDB0':'#CFA567'}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`,r()*180,i)).join(''),
'Patinho moído refogado':(g,r)=>mound(g,'#6B3E27',.95)+pts(g,120,r).map(([x,y],i)=>P(x,y,`<path d="M-3 -2l3-1 3 2-1 3-4 0z" fill="${pick(r,['#7D4A2F','#5E331F','#8F5A38'])}"/>`,r()*360,i)).join('')+pts(g,10,r,.3).map(([x,y],i)=>P(x,y,'<rect x="-2" y="-1.5" width="4" height="3" rx="1" fill="#C8352A"/>',0,i+120)).join(''),
'Iscas de filé mignon':(g,r)=>pts(g,24,r,.25).map(([x,y],i)=>P(x,y,`<rect x="-15" y="-5" width="30" height="10" rx="5" fill="#6A3624"/><rect x="-13" y="-4" width="24" height="3" rx="1.5" fill="#9A5A3E" opacity=".8"/>`,r()*180,i)).join('')+pts(g,8,r,.3).map(([x,y],i)=>P(x,y,'<path d="M-4 0c2-3 6-3 8 0" stroke="#E9D9A8" stroke-width="2" fill="none" stroke-linecap="round"/>',r()*180,i+14)).join(''),
'Peixe assado':(g,r)=>P(g.x,g.y,`<g transform="scale(1.3)"><path d="M-40 4c6-26 54-32 78-8 4 6 0 14-6 16-26 10-66 12-72-8z" fill="#F3E4C6"/><path d="M-40 4c6-26 54-32 78-8" stroke="#D9A85A" stroke-width="5" fill="none" stroke-linecap="round" opacity=".7"/><path d="M-22 -6c4 6 4 14 0 20M-6 -10c4 7 4 17 0 24M10 -10c4 7 4 16 0 22" stroke="#E2CDA2" stroke-width="1.6" fill="none"/></g>`,-12,0)+pts({x:g.x,y:g.y-2,rx:40,ry:15},22,r).map(([x,y],i)=>P(x,y,'<rect x="-1.8" y="-1" width="3.6" height="2" rx="1" fill="#4F7A2A"/>',r()*180,i+2)).join('')+P(g.x+34,g.y+20,'<path d="M0 -6a6 6 0 1 1 0 12z" fill="#F5E56B"/><path d="M0 -6a6 6 0 0 0 0 12" fill="#FAF3B4"/>',30,20),
'Omelete com ervas':(g,r)=>P(g.x,g.y+4,`<g transform="scale(1.3)"><path d="M-40 8a40 30 0 0 1 80 0z" fill="#F4CF55"/><path d="M-40 8h80" stroke="#E2B23A" stroke-width="4" stroke-linecap="round"/><path d="M-30 -2a30 18 0 0 1 60 0" stroke="#FBE38F" stroke-width="4" fill="none" opacity=".7"/></g>`,-8,0)+pts({x:g.x,y:g.y-4,rx:36,ry:14},26,r).map(([x,y],i)=>P(x,y,'<rect x="-1.6" y="-.9" width="3.2" height="1.8" rx=".9" fill="#3F7A2A"/>',r()*180,i+1)).join(''),
'Tofu temperado':(g,r)=>cubes(g,r,[['#F2E6C8','#FFF7E2'],['#E9D7AE','#FBF0D2']],28,16,'#B98A42'),
'Lombo suíno magro':(g,r)=>[0,1,2].map(i=>P(g.x-14+i*14,g.y-14+i*12,`<ellipse rx="22" ry="17" fill="#B9764E"/><ellipse rx="18" ry="13.5" fill="#EFC6A6"/><ellipse cx="-4" cy="-4" rx="8" ry="4" fill="#F8DCC5" opacity=".8"/>`,-15,i)).join(''),
'Brócolis no vapor':(g,r)=>pts(g,15,r,.25).map(([x,y],i)=>P(x,y,`<path d="M-2 4l-2 10h8l-2-10z" fill="#8DBF5A"/>${[[-7,-2,7],[0,-7,8],[7,-2,7],[-3,3,6],[4,3,6]].map(([a,b,c])=>`<circle cx="${a}" cy="${b}" r="${c}" fill="#3E7A29"/><circle cx="${a-1.5}" cy="${b-1.5}" r="${c*.55}" fill="#5C9A3A"/>`).join('')}`,r()*40-20,i)).join(''),
'Cenoura sauté':(g,r)=>pts(g,36,r,.15).map(([x,y],i)=>P(x,y,'<circle r="8" fill="#EE7F1F"/><circle r="5.2" fill="#F7A345"/><circle r="2" fill="#F9B964"/>',0,i)).join('')+pts(g,8,r).map(([x,y],i)=>P(x,y,'<rect x="-1.6" y="-.9" width="3.2" height="1.8" fill="#3F7A2A"/>',r()*180,i+22)).join(''),
'Abobrinha grelhada':(g,r)=>pts(g,17,r,.2).map(([x,y],i)=>P(x,y,`<circle r="13" fill="#3F6E26"/><circle r="11" fill="#E3E8B0"/><circle r="6" fill="#EEF0C8"/><path d="M-9 -5l18 0M-10 2l20 0" stroke="#7A5A2A" stroke-width="2.4" stroke-linecap="round" opacity=".6"/>`,r()*60,i)).join(''),
'Vagem no azeite':(g,r)=>pts(g,32,r,.2).map(([x,y],i)=>P(x,y,'<rect x="-20" y="-3" width="40" height="6" rx="3" fill="#4F8E2F"/><rect x="-18" y="-2.4" width="34" height="1.6" rx=".8" fill="#86C055" opacity=".8"/>',r()*60-30,i)).join(''),
'Mix de legumes assados':(g,r)=>pts(g,44,r,.15).map(([x,y],i)=>{const t=i%4;return P(x,y,t===0?'<circle r="7" fill="#EE7F1F"/><circle r="4.4" fill="#F7A345"/>':t===1?'<rect x="-6" y="-6" width="12" height="12" rx="3" fill="#C8352A"/><rect x="-6" y="-6" width="12" height="5" rx="3" fill="#E35D4A"/>':t===2?'<circle r="9" fill="#3F6E26"/><circle r="7.5" fill="#E3E8B0"/>':'<circle cx="-3" r="5" fill="#3E7A29"/><circle cx="3" cy="-2" r="5" fill="#5C9A3A"/>',r()*90,i)}).join(''),
'Couve refogada no alho':(g,r)=>mound(g,'#2F5E25',.9)+pts(g,60,r).map(([x,y],i)=>P(x,y,`<path d="M-10 0c4-4 10 2 20-2" stroke="${pick(r,['#2F6B2E','#3F7D35','#24572A'])}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`,r()*180,i)).join('')+pts(g,10,r,.3).map(([x,y],i)=>P(x,y,'<rect x="-2.4" y="-1.6" width="4.8" height="3.2" rx="1.2" fill="#F1E6C4"/>',r()*90,i+60)).join(''),
'Salada verde':(g,r)=>pts(g,26,r,.15).map(([x,y],i)=>P(x,y,`<path d="M0 -14c10 4 12 16 0 22-12-6-10-18 0-22z" fill="${pick(r,['#7DB346','#5E9B37','#9CC85E'])}"/><path d="M0 -12v18" stroke="#C9E39A" stroke-width="1.2"/>`,r()*360,i)).join('')+pts(g,4,r,.3).map(([x,y],i)=>P(x,y,'<circle r="7" fill="#D63B2C"/><circle r="4.6" fill="#EE6A55"/><circle cx="-1.5" cy="-1" r="1" fill="#F7D36A"/><circle cx="1.8" cy="1" r="1" fill="#F7D36A"/>',0,i+14)).join(''),
'Abóbora assada':(g,r)=>cubes(g,r,[['#E5822A','#F6A64D'],['#D9711F','#F09640']],42,15,'#7A3510'),
};
const LBL={carb:'carboidrato',prot:'proteína',acomp:'acompanhamento'};
const last={};
window.drawPlate=(fig,m,idx)=>{
 const key=idx+'|';
 let layers='';
 for(const k of ['carb','prot','acomp']){
  const g=R[k],v=m[k];const id=key+k;const fresh=last[id]!==v;last[id]=v;
  if(!v||!F[v]){layers+=`<g class="ph"><ellipse cx="${g.x}" cy="${g.y}" rx="${g.rx-6}" ry="${g.ry-6}" fill="none" stroke="#CDB79A" stroke-width="1.6" stroke-dasharray="4 6"/><text x="${g.x}" y="${g.y+4}" text-anchor="middle">${LBL[k]}</text></g>`;continue}
  layers+=`<g class="food${fresh?' new':''}">${shade(g)}${F[v](g,rng(v))}</g>`;
 }
 const names=['carb','prot','acomp'].map(k=>m[k]).filter(Boolean);
 fig.innerHTML=`<svg viewBox="0 0 300 300" role="img" aria-label="Prato do cardápio ${idx+1}${names.length?': '+names.join(', '):', ainda vazio'}">
<defs><radialGradient id="rim" cx="45%" cy="40%" r="62%"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".8" stop-color="#F4EEE4"/><stop offset="1" stop-color="#E2D7C6"/></radialGradient>
<radialGradient id="well" cx="45%" cy="40%" r="65%"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#F1EAE0"/></radialGradient>
<filter id="bl" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="4"/></filter></defs>
<ellipse cx="156" cy="160" rx="140" ry="138" fill="#371014" opacity=".16" filter="url(#bl)"/>
<circle cx="150" cy="150" r="142" fill="url(#rim)"/>
<circle cx="150" cy="150" r="141" fill="none" stroke="#CCA957" stroke-width="1.4" opacity=".7"/>
<circle cx="150" cy="150" r="118" fill="url(#well)" stroke="#E6DDCF" stroke-width="2"/>
<circle cx="150" cy="150" r="128" fill="none" stroke="#CCA957" stroke-width=".8" opacity=".5"/>
${layers}</svg><figcaption>${names.length===3?'Cardápio '+(idx+1)+' completo':'Cardápio '+(idx+1)+': '+(3-names.length)+(3-names.length===1?' item':' itens')+' a escolher'}</figcaption>`;
};
})();
