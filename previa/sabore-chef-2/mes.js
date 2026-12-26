/* Meu Mês SaboRe: contrata, paga, desbloqueia os quatro cardápios, distribui as marmitas e só paga de novo se acrescentar algo.
   PRÉVIA: o pagamento é simulado e o bloqueio vale só neste aparelho. No site de verdade, quem libera os cardápios é o servidor, depois do pagamento confirmado. */
{
const {$,$$,brl,esc,pl,WA,PRECO,datas,foto,tag,modal,volta,limpo}=SB;
const KEY='sb2_mes',QT=[20,25,30,40,50,60];
const LI={fit:['Fit','300 g'],normal:['Padrão','370 g'],misto:['Fit e Padrão','você combina']},NL={fit:'linha Fit',normal:'linha Padrão',misto:'Fit e Padrão'};
/* uma sobremesa por semana; preço provisório, a Rebeca ainda vai confirmar */
const SOB=[['pudim','Pudim de leite condensado',20,1],['abacaxi','Torta de abacaxi',20,2],['uva','Delícia de uva',20,3],['pave','Pavê de chocolate',20,4]];
const ZERO=()=>({q:20,l:'misto',pago:false,visto:false,mais:false,nome:'',tel:'',pag:'pix',qtd:{},sob:{},rec:'pessoal'});
const IC={fit:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 41c5-7 11-13 19-18"/><path d="M12 35C8 20 20 9 42 7c0 20-10 32-27 29"/><path d="M21 27v-8M27 22.500l8 .5"/></svg>',normal:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="14" width="32" height="6" rx="3"/><path d="M11 20l1.800 13a3 3 0 0 0 3 2.600h16.400a3 3 0 0 0 3-2.600L37 20"/></svg>',misto:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="7" width="30" height="5" rx="2.500"/><path d="M12 12l1.500 9a2 2 0 0 0 2 1.700h17a2 2 0 0 0 2-1.700L36 12"/><rect x="9" y="26" width="30" height="5" rx="2.500"/><path d="M12 31l1.500 9a2 2 0 0 0 2 1.700h17a2 2 0 0 0 2-1.700L36 31"/></svg>'};
let M=ZERO(),sem=0,scr='';
try{Object.assign(M,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(_){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(M))}catch(_){}};
const un=()=>PRECO.mes[M.l],total=()=>M.q*un();
let P=[];
const libera=()=>new Promise((ok,no)=>{if(P.length)return ok();const s=document.createElement('script');s.src='cardapio-mes.js?v=11';s.onerror=no;s.onload=()=>{P=CARDAPIO.flatMap((x,w)=>x.map(p=>({id:p.id,n:p.nome,d:p.desc,l:p.linha,off:!!p.esgotado,foto:p.foto,w})));ok()};document.body.append(s)});
const meus=()=>P.filter(p=>!p.off&&(M.l==='misto'||p.l===M.l));
const soma=w=>meus().filter(p=>w==null||p.w===w).reduce((a,p)=>a+(M.qtd[p.id]||0),0);
const compl=()=>{const n=Math.max(0,soma()-M.q),s=SOB.reduce((a,x)=>a+(M.sob[x[0]]||0)*x[2],0);return{n,m:n*un(),s,t:n*un()+s}};
const passo=(id,n,q)=>`<div class="step" role="group" aria-label="Quantidade de ${esc(n)}"><button type="button" data-d="-1" data-id="${id}" aria-label="Menos uma"${q?'':' disabled'}>&minus;</button><span>${q}</span><button type="button" data-d="1" data-id="${id}" aria-label="Mais uma">+</button></div>`;
const marca=(s,v)=>$$(s+' button').forEach(b=>b.setAttribute('aria-checked',b.dataset.v===String(v)));

const gbt=()=>$('#gok').textContent=M.pag==='pix'?'Pagar com Pix':'Pagar com crédito';
const T={
p(){
 $('#mq').innerHTML=QT.map(q=>`<button type="button" role="radio" data-v="${q}" aria-checked="${q===M.q}" aria-label="${q} marmitas, ${brl(q*un())}">${q}</button>`).join('');
 $('#mlin').innerHTML=Object.entries(LI).map(([k,[n,d]])=>`<button type="button" role="radio" data-v="${k}" aria-checked="${k===M.l}"><span class="md-i">${IC[k]}</span><b>${n}</b><span class="d">${d}</span><em><small>R$</small> ${PRECO.mes[k]} <i>cada</i></em></button>`).join('');
 $('#mtx').textContent=pl(M.q);$('#mtot').textContent=brl(total());
},
g(){$('#gtx').textContent=`${pl(M.q)}, ${LI[M.l][0]}`;$('#gtot').textContent=brl(total());$('#gnm').value=M.nome;$('#gtel').value=M.tel;marca('#gpag',M.pag);gbt();$('#gerr').textContent=''},
u(){$('#ures').textContent=`Você tem ${pl(M.q)} para distribuir entre as quatro semanas, do jeito que preferir.`},
m(){
 const d=datas();$('#mres').textContent=`${pl(M.q)}, ${NL[M.l]}`;
 $('#msem').innerHTML=[0,1,2,3].map(w=>`<button type="button" role="tab" data-w="${w}" aria-selected="${w===sem}" aria-checked="${w===sem}" aria-label="Semana ${w+1}, ${soma(w)?pl(soma(w)):'nenhuma marmita'}"><span class="lg">Semana </span><span class="ct">Sem. </span>${w+1}<i>${soma(w)||''}</i></button>`).join('');
 $('#mret').innerHTML=`Retirada na segunda, <b>${d.sem[sem]}</b>`;
 $('#mdl').innerHTML=meus().filter(p=>p.w===sem).map((p,i,a)=>{const q=M.qtd[p.id]||0;return `<article class="dish${q?' on':''}${i%2===0&&i===a.length-1?' so':''}">${foto(p,900,1200)}${tag(p)}<b>${p.n}</b><span>${p.d}</span><div class="df">${passo(p.id,p.n,q)}</div></article>`}).join('');
 $('#mprox').textContent=sem<3?`Semana ${sem+2}`:'Semana 1';
 const n=soma(),c=compl(),f=M.q-n;
 $('#mbar').innerHTML=`<span>${Math.min(n,M.q)} de ${M.q} escolhidas</span><b>${c.n?'+ '+brl(c.m):f?(f===1?'falta 1':'faltam '+f):'tudo certo'}</b><i style="width:${Math.min(100,n/M.q*100)}%"></i>`;
 $('#mbarm').textContent=c.n?`${c.n===1?'1 marmita adicional entra':c.n+' marmitas adicionais entram'} no complemento, no fim.`:f?`${f===1?'Falta 1 marmita':'Faltam '+f+' marmitas'} para completar o pacote.`:'Pacote distribuído. Pode continuar.';
},
s(){
 $('#msob').innerHTML=SOB.map(([k,n,v,w])=>`<article><div><b>${n}</b><span>Semana ${w}, ${brl(v)} cada</span></div>${passo(k,n,M.sob[k]||0)}</article>`).join('');
 const s=compl().s;$('#sok').textContent=s?`Adicionar, ${brl(s)}`:'Continuar sem adicionais';
},
r(){
 const d=datas(),c=compl();marca('#mrec',M.rec);
 $('#rlis').innerHTML=[0,1,2,3].map(w=>{const it=meus().filter(p=>p.w===w&&M.qtd[p.id]);return `<div><h2>Semana ${w+1}<span>${d.sem[w]}</span></h2>${it.length?it.map(p=>`<p><b>${M.qtd[p.id]}</b>${p.n}, ${LI[p.l][0]}</p>`).join(''):'<p class="vz">Sem retirada nesta semana.</p>'}</div>`}).join('');
 $('#rtot').innerHTML=`<p><span>Pacote de ${pl(M.q)}</span><b>${brl(total())}, pago</b></p>`+(c.n?`<p><span>${c.n===1?'1 marmita adicional':c.n+' marmitas adicionais'}</span><b>${brl(c.m)}</b></p>`:'')+SOB.filter(x=>M.sob[x[0]]).map(x=>`<p><span>${x[1]}, ${M.sob[x[0]]}</span><b>${brl(M.sob[x[0]]*x[2])}</b></p>`).join('')+`<p class="tt"><span>${c.t?'Complemento, num pagamento só':'Falta pagar'}</span><b>${c.t?brl(c.t):'Nada'}</b></p>`;
 $('#rwa').textContent='Confirmar pelo WhatsApp';
 const B='   |   ',sem4=[0,1,2,3].flatMap(w=>{const it=meus().filter(p=>p.w===w&&M.qtd[p.id]);return it.length?['',`Semana ${w+1}${B}Retirada em *${d.sem[w]}*:`,'',...it.map(p=>`${M.qtd[p.id]}x ${p.n} (${LI[p.l][0]})`)]:[]});
 const mais=c.t?['','*Complemento:*',...(c.n?[`${c.n}x Marmita adicional: ${brl(c.m)}`]:[]),...SOB.filter(x=>M.sob[x[0]]).map(x=>`${M.sob[x[0]]}x ${x[1]}, semana ${x[3]}: ${brl(M.sob[x[0]]*x[2])}`),`Total do complemento: ${brl(c.t)}`]:[];
 $('#rwa').href=WA+'?text='+encodeURIComponent([`Olá, SaboRe! Sou *${limpo(M.nome)}* e montei *Meu Mês SaboRe* no site.`,'',`Pacote: ${pl(M.q)}${B}${LI[M.l][0]}${B}${brl(total())}`,...sem4,...mais,'',`*Retirada:* ${M.rec==='uber'?'Moto Uber por minha conta':'Pessoal'}`,'',`*Telefone:* ${M.tel}`].join('\n'));
}};
const base=()=>M.pago?(M.visto?'m':'u'):'p';
function show(s,push){
 if(M.pago?!'umsr'.includes(s):!'pg'.includes(s))s=base();
 if('sr'.includes(s)&&soma()<M.q)s='m';
 if(push)history.pushState({g:'w',s},'');
 scr=s;$$('#mm .scr').forEach(x=>x.classList.toggle('on',x.dataset.s===s));$('#mz').hidden=!M.pago;T[s]();scrollTo({top:0,behavior:'instant'});
}
volta(e=>show(e&&e.g==='w'?e.s:base()));
document.body.insertAdjacentHTML('beforeend','<div class="rs" id="mais" aria-hidden="true"><div class="rs-bg"></div><div class="rs-p" role="alertdialog" aria-modal="true" aria-labelledby="mst"><h3 id="mst">Seu pacote já está completo.</h3><p id="msp"></p><div class="rs-b"><button type="button" class="rs-go">Acrescentar</button><button type="button" class="rs-new">Agora não</button></div></div></div>');
let pend=null;
const soma1=(id,d)=>{M.qtd[id]=Math.max(0,(M.qtd[id]||0)+d);if(!M.qtd[id])delete M.qtd[id];if(soma()<=M.q)M.mais=false;save();T.m();foca('#mdl',id,d)};
const foca=(s,id,d)=>{const b=$(`${s} [data-id="${id}"][data-d="${d}"]`);(b.disabled?$(`${s} [data-id="${id}"][data-d="1"]`):b).focus({preventScroll:true})};
$('#mais .rs-go').onclick=()=>{modal('#mais',false);M.mais=true;soma1(pend,1)};
$('#mais .rs-new').onclick=$('#mais .rs-bg').onclick=()=>modal('#mais',false);
$('#mm').addEventListener('click',e=>{const f=s=>e.target.closest(s);let b;
 if(b=f('#mq button')){M.q=+b.dataset.v;save();T.p()}
 else if(b=f('#mlin button')){M.l=b.dataset.v;save();T.p()}
 else if(f('#contratar'))show('g',true);
 else if(b=f('#gpag button')){M.pag=b.dataset.v;save();marca('#gpag',M.pag);gbt()}
 else if(b=f('#mrec button')){M.rec=b.dataset.v;save();T.r()}
 else if(b=f('#msem button')){sem=+b.dataset.w;T.m()}
 else if(f('#mprox')){sem=(sem+1)%4;T.m();scrollTo({top:0,behavior:'instant'})}
 else if(b=f('#mdl [data-d]')){const d=+b.dataset.d;if(d>0&&soma()>=M.q&&!M.mais){pend=b.dataset.id;$('#msp').textContent=`As ${M.q} marmitas já foram distribuídas. Quer acrescentar outras por ${brl(un())} cada? Elas entram num complemento, pago no fim.`;modal('#mais',true,'#mais .rs-go')}else soma1(b.dataset.id,d)}
 else if(b=f('#msob [data-d]')){const k=b.dataset.id;M.sob[k]=Math.max(0,(M.sob[k]||0)+ +b.dataset.d);save();T.s();foca('#msob',k,b.dataset.d)}
 else if(f('#mok')){if(soma()>=M.q)show('s',true);else $('#mbar').animate([{translate:'0px'},{translate:'-6px'},{translate:'6px'},{translate:'0px'}],{duration:240})}
 else if(b=f('[data-go]')){if(b.dataset.go==='m'){M.visto=true;save();show('m')}else show(b.dataset.go,true)}
 else if(f('.back'))history.back();
 else if(f('#zerar')){M=ZERO();sem=0;save();history.state&&history.state.g==='w'&&history.replaceState({g:'w',s:'p'},'');show('p')}
});
$('#gtel').addEventListener('input',e=>{const d=e.target.value.replace(/\D/g,'').slice(0,11);e.target.value=d.length>10?`(${d.slice(0,2)}) ${d.slice(2,7)}-${d.slice(7)}`:d.length>6?`(${d.slice(0,2)}) ${d.slice(2,6)}-${d.slice(6)}`:d.length>2?`(${d.slice(0,2)}) ${d.slice(2)}`:d});
$('#gf').addEventListener('input',()=>$('#gerr').textContent='');
$('#gf').addEventListener('submit',e=>{e.preventDefault();const erro=(k,t)=>{$('#gerr').textContent=t;$(k).focus()};
 M.nome=$('#gnm').value.trim();M.tel=$('#gtel').value;
 if(M.nome.length<2)return erro('#gnm','Falta preencher seu nome.');
 if(M.nome.includes('@'))return erro('#gnm','Aqui vai seu nome, não o e-mail.');
 if(M.tel.replace(/\D/g,'').length<10)return erro('#gtel','Confira o telefone, com DDD.');
 libera().then(()=>{M.pago=true;save();history.back()},()=>erro('#gok','Não deu para abrir os cardápios. Tente de novo.'))});
const ini=()=>show(history.state&&history.state.g==='w'?history.state.s:base());
M.pago?libera().then(ini):ini();
}
