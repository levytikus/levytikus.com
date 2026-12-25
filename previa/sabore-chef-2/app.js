/* SaboRe: mesma estrutura do site da Personal Chef, com as regras de venda da SaboRe.
   Prévia: nada é gravado em banco. O pedido só sai quando a pessoa envia pelo WhatsApp. */
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const WA='https://wa.me/5511968420404';
const brl=v=>'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:v%1?2:0});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
/* tira os sinais que o WhatsApp lê como formatação */
const limpo=s=>String(s||'').replace(/[*_~`]/g,'').trim();
const pl=n=>n+(n===1?' marmita':' marmitas');
/* misto = preço de cada marmita quando o pedido junta Fit e Padrão */
const PRECO={individual:{fit:28,normal:30,misto:30},kit:{fit:25,normal:28,misto:28,min:5},mes:{fit:25,normal:27,misto:27,min:20}};
const PAC={
 individual:{n:'Individual',q:'De 1 a 4 marmitas',d:'Experimenta nossos sabores no seu ritmo.',b:'Escolher minhas marmitas',m:'Pedidos mistos',
  l:['De 1 a 4 marmitas','10 opções por semana: 5 Padrão e 5 Fit','Livre escolha de sabores e quantidades','Possibilidade de misturar Padrão e Fit','Sem compromisso de continuidade']},
 kit:{n:'Kit SaboRe',q:'A partir de 5 marmitas',d:'Sua semana mais prática, saborosa e econômica.',b:'Montar meu kit',m:'Kits mistos',
  l:['A partir de 5 marmitas, sem limite máximo','10 opções por semana: 5 Padrão e 5 Fit','Monte seu kit com os sabores que preferir','Possibilidade de misturar Padrão e Fit','Economia em relação à compra individual','Sem compromisso de continuidade']},
 mes:{n:'Meu Mês SaboRe',q:'A partir de 20, em 4 semanas',d:'Quatro semanas de refeições resolvidas em uma única compra.',b:'Contratar meu mês',m:'Planejamentos mistos',hl:'Mais economia e benefícios',
  l:['A partir de 20 marmitas em quatro semanas','Quatro cardápios exclusivos, com 40 opções','Cardápio exclusivo de sobremesas','Livre escolha de sabores e quantidades','Possibilidade de misturar Padrão e Fit','Flexibilidade de quantidades entre as semanas','Um único pedido e pagamento','Produção e retirada semanal','Sem fidelidade ou renovação automática']}};
/* O que cada plano maior acrescenta. Os planos menores mostram esses itens apagados, com um x. */
const GANHA={kit:['Economia em relação à compra individual'],mes:['Quatro cardápios exclusivos','Cardápio exclusivo de sobremesas','Quantidades flexíveis entre semanas','Um só pedido para quatro semanas']};
const falta=k=>{const o=Object.keys(PAC);return o.slice(o.indexOf(k)+1).flatMap(m=>GANHA[m]||[])};
const misto=k=>`${PAC[k].m}: ${brl(PRECO[k].misto)} por unidade.`;
/* o cardápio fica em cardapio.js, carregado só na página do pedido */
const PRATOS=typeof CARDAPIO==='undefined'?[]:CARDAPIO.flatMap((s,w)=>s.map(p=>({id:p.id,n:p.nome,d:p.desc,l:p.linha,off:!!p.esgotado,foto:p.foto,w})));
const LIN={fit:'Fit',normal:'Padrão'};

/* pedidos até terça, retirada na segunda seguinte */
function datas(h=new Date()){const t=new Date(h.getFullYear(),h.getMonth(),h.getDate()+(2-h.getDay()+7)%7),s=new Date(t.getFullYear(),t.getMonth(),t.getDate()+6),f=d=>d.toLocaleDateString('pt-BR',{day:'numeric',month:'long'});return{t:f(t),s:f(s),sem:[0,7,14,21].map(n=>f(new Date(s.getFullYear(),s.getMonth(),s.getDate()+n)))}}
const foto=(p,w,h)=>p.foto?`<img src="img/${p.foto}" alt="" width="${w}" height="${h}"${p.w?' loading="lazy"':''}>`:`<div class="nf"><img src="img/logo.webp" alt="" width="977" height="766" loading="lazy"></div>`;
const tag=p=>`<em class="dl">${LIN[p.l]}, ${p.l==='fit'?300:370} g</em>`;
const cad='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9.500" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';

/* página do cardápio: a semana aberta e as três bloqueadas, sem revelar os pratos */
if($('#cdl')){const d=datas(),pago=(()=>{try{return JSON.parse(localStorage.getItem('sb2_mes')||'{}').pago}catch(_){}})();
 $('#cdq').textContent=`${PRATOS.length} opções. Peça até terça, ${d.t}, e retire na segunda, ${d.s}.`;
 const lista=l=>{$('#cdl').innerHTML=PRATOS.filter(p=>!l||p.l===l).map((p,i,a)=>`<article class="dish${i%2===0&&i===a.length-1?' so':''}">${foto(p,900,1200)}${tag(p)}<b>${p.n}</b><span>${p.d}</span></article>`).join('')};lista('');
 $('#cdf').onclick=e=>{const b=e.target.closest('button');if(!b)return;$$('#cdf button').forEach(x=>x.setAttribute('aria-checked',x===b));lista(b.dataset.l)};
 $('#lkg').innerHTML=[1,2,3].map(w=>`<div class="lk-c"><span class="cf-i">${cad}</span><b>Semana ${w+1}</b><span>10 pratos, retirada em ${d.sem[w]}</span></div>`).join('');
 if(pago)$('#lka').textContent='Abrir meus cardápios'}

/* página de pacotes */
if($('#cards'))$('#cards').innerHTML=Object.entries(PAC).map(([k,p])=>`<article class="card rv${p.hl?' hl':''}"><h3><button type="button" class="pac-t"><span>${p.n}</span><span class="pac-r">Fit ${brl(PRECO[k].fit)}, Padrão ${brl(PRECO[k].normal)}</span></button></h3><div class="pac-b"><div class="pac-c"><div class="pac-i">${p.hl?`<span class="badge">${p.hl}</span>`:''}<p class="ds">${p.d}</p><div class="pac-p">${[['fit','Fit, 300 g'],['normal','Padrão, 370 g']].map(([l,t])=>`<div><span>${t}</span><b>${brl(PRECO[k][l])} <small>por unidade</small></b></div>`).join('')}</div><ul class="pac-l">${p.l.map(x=>`<li>${x}</li>`).join('')}${falta(k).map(x=>`<li class="pac-n"><span class="pac-s">Não inclui: </span>${x}</li>`).join('')}</ul><div class="pac-f"><p class="pac-m">${misto(k)}</p><a class="btn g pac-a" href="${k==='mes'?'meu-mes.html':'pedido.html?plano='+k}">${p.b}</a></div></div></div></div></article>`).join('');

/* aviso de saída: o voltar volta uma etapa e só sai do site com confirmação */
document.body.insertAdjacentHTML('beforeend',`<div class="ex" id="ex" aria-hidden="true"><div class="ex-bg"></div><div class="ex-p" role="alertdialog" aria-modal="true" aria-labelledby="ext"><h3 id="ext">Já vai embora?</h3><p>${$('#qty')?'Seu pedido ainda não foi enviado. Se sair agora, ele não chega até a SaboRe.':'Fique mais um pouquinho. Dá para montar o pedido em poucos toques.'}</p><div class="ex-b"><button type="button" class="btn ex-stay">Continuar no site</button><button type="button" class="btn ex-go">Sair</button></div></div></div>`);
let exOpen=false,wzPop=null;
const modal=(id,on,f)=>{const m=$(id);m.classList.toggle('o',on);m.setAttribute('aria-hidden',String(!on));document.documentElement.classList.toggle('lock',on);if(on)setTimeout(()=>$(f).focus({preventScroll:true}),60)};
const exit=on=>{exOpen=on;modal('#ex',on,'.ex-stay')};
let dentro=false;try{const r=new URL(document.referrer),d=p=>p.replace(/[^/]*$/,'');dentro=r.origin===location.origin&&d(r.pathname)===d(location.pathname)}catch(_){}
const st=()=>history.state||{};
if(!dentro&&!st().g){history.replaceState({g:'base'},'');history.pushState({g:'top'},'')}
addEventListener('popstate',e=>{
 if(e.state&&e.state.g==='base'){history.pushState({g:'top'},'');exit(!exOpen);wzPop&&wzPop(null);return}
 wzPop&&wzPop(e.state)});
$('.ex-stay').onclick=$('.ex-bg').onclick=()=>exit(false);
$('.ex-go').onclick=()=>{exit(false);history.go(-2)};
addEventListener('keydown',e=>{if(e.key==='Escape'&&exOpen)exit(false)});

/* pedido em telas */
if($('#qty')){
const KEY='sb2_pedido',ZERO=()=>({pac:'individual',qtd:{},rec:'pessoal',pag:'pix',f:{}});
let S=ZERO(),visto=0;
try{const v=JSON.parse(localStorage.getItem(KEY)||'null');if(v&&v.S&&PAC[v.S.pac]&&v.S.pac!=='mes'){S=Object.assign(ZERO(),v.S);visto=+v.ts||0}}catch(_){}
let scr='q';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({S,ts:Date.now()}))}catch(_){}};
const itens=()=>PRATOS.filter(p=>!p.off&&S.qtd[p.id]>0).map(p=>({...p,q:S.qtd[p.id]}));
function conta(){
 const it=itens(),fit=it.filter(p=>p.l==='fit').reduce((a,p)=>a+p.q,0),normal=it.filter(p=>p.l==='normal').reduce((a,p)=>a+p.q,0),n=fit+normal,P=PRECO[S.pac],A=PRECO.individual;
 const mix=fit>0&&normal>0,N='Kit';
 let T=A,ok=false,msg='';
 if(!n)msg=S.pac==='individual'?'Escolha pelo menos 1 marmita.':`Escolha a partir de ${P.min} marmitas.`;
 else if(S.pac==='individual'){ok=n<=4;msg=ok?'Preço avulso por marmita.':'O Individual vai até 4 marmitas. Para 5 ou mais, volte e escolha o Kit ou o Meu Mês.'}
 else if(n<P.min)msg=`${P.min-n===1?"Falta 1":"Faltam "+(P.min-n)} para fechar o ${N}. Até lá, vale o preço avulso.`;
 else{ok=true;T=P;msg='Kit fechado, com preço de kit.'}
 if(mix&&(ok||n<P.min))msg+=` Misturando as linhas, cada uma sai a ${brl(T.misto)}.`;
 const uf=mix?T.misto:T.fit,un=mix?T.misto:T.normal;
 return{it,fit,normal,n,uf,un,ok,msg,total:fit*uf+normal*un};
}
const TIT={q:'Qual pacote?',c:'Suas marmitas',e:'Retirada e valor',d:'Finalizar pedido',ok:'Enviar pedido'},ORD=['q','c','e','d','ok'];
const PIC={individual:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 41c5-7 11-13 19-18"/><path d="M12 35C8 20 20 9 42 7c0 20-10 32-27 29"/><path d="M21 27v-8M27 22.500l8 .5"/></svg>',kit:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="7" width="30" height="5" rx="2.500"/><path d="M12 12l1.500 9a2 2 0 0 0 2 1.700h17a2 2 0 0 0 2-1.700L36 12"/><rect x="9" y="26" width="30" height="5" rx="2.500"/><path d="M12 31l1.500 9a2 2 0 0 0 2 1.700h17a2 2 0 0 0 2-1.700L36 31"/></svg>',mes:'<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="10" width="34" height="31" rx="5"/><path d="M7 19h34M16 6v8M32 6v8M18 30l5 5 9-9"/></svg>'};
function rQ(){$('#qty').innerHTML=Object.entries(PAC).map(([k,p])=>`<button type="button" class="md pq${k==='kit'?' k':''}" role="radio" data-k="${k}" aria-checked="${k===S.pac}"><span class="md-i">${PIC[k]}</span><span class="md-n"><b>${p.n}</b><span>${k==='mes'?'A partir de 20 marmitas':p.q}</span></span><span class="md-v"><span>Padrão<b><small>R$</small> ${PRECO[k].normal}</b></span><span>Fit<b><small>R$</small> ${PRECO[k].fit}</b></span></span></button>`).join('')}
const step=(p,q)=>`<div class="step" role="group" aria-label="Quantidade de ${esc(p.n)}"><button type="button" data-d="-1" data-id="${p.id}" aria-label="Menos uma"${q?'':' disabled'}>&minus;</button><span>${q}</span><button type="button" data-d="1" data-id="${p.id}" aria-label="Mais uma">+</button></div>`;
function rC(){
 const d=datas();
 $('#chint').textContent=`${PAC[S.pac].l[0]}. ${misto(S.pac)}`;
 $('#dishes').innerHTML=`<h3 class="car-t">Cardápio da semana<span>${PRATOS.length} opções, retirada em ${d.s}</span></h3>`+PRATOS.map((p,i,a)=>`<article class="dish${p.off?' off':''}${i%2===0&&i===a.length-1?' so':''}" data-p="${p.id}">${foto(p,900,1200)}${tag(p)}<b>${p.n}</b><span>${p.d}</span><div class="df"></div></article>`).join('');
 rBar();
}
function rBar(){
 const c=conta(),P=PRECO[S.pac],alvo=P.min||4;
 $$('#dishes .dish').forEach(el=>{const p=PRATOS.find(x=>x.id===el.dataset.p),q=S.qtd[p.id]||0;el.classList.toggle('on',q>0&&!p.off);el.querySelector('.df').innerHTML=p.off?'<em>Esgotado nesta semana</em>':`<em>${brl(p.l==='fit'?c.uf:c.un)}</em>${step(p,q)}`});
 $('#bar').classList.toggle('w',c.n>0&&!c.ok);
 $('#bar').innerHTML=`<div><span>${c.n?pl(c.n):'Nenhuma marmita ainda'}</span><b>${brl(c.total)}</b></div><div class="rule"><i style="width:${Math.min(100,c.n/alvo*100)}%"></i></div><p>${c.msg}</p>`;
}
function rE(){
 const c=conta(),d=datas();
 if(S.rec==='uber'&&S.pag==='vr')S.pag='pix';
 $('#when').innerHTML=`<b>Segunda, ${d.s}, das 8h às 13h</b>Rua Conde de Sarzedas, 270, São Paulo. Vale para pedidos confirmados até terça, ${d.t}, às 23h59.`;
 ['rec','pag'].forEach(k=>$$('#'+k+' button').forEach(b=>{b.setAttribute('aria-checked',b.dataset.v===S[k]);if(b.dataset.v==='vr')b.disabled=S.rec==='uber'}));
 $('#rech').textContent=S.rec==='uber'?'Você chama a moto pelo app, por sua conta. O pedido precisa estar pago antes.':'Você vem buscar no endereço acima.';
 $('#pagh').textContent=S.rec==='uber'?'VR e VA só valem na retirada pessoal.':{pix:'A chave é combinada pelo WhatsApp.',credito:'Por link de pagamento on-line, todas as bandeiras.',vr:'Só na retirada pessoal.'}[S.pag];
 $('#lines').innerHTML=[['Pacote',PAC[S.pac].n],c.fit&&[`Fit, ${c.fit} a ${brl(c.uf)}`,brl(c.fit*c.uf)],c.normal&&[`Padrão, ${c.normal} a ${brl(c.un)}`,brl(c.normal*c.un)]].filter(Boolean).map(l=>`<div class="ln"><span>${l[0]}</span><span>${l[1]}</span></div>`).join('');
 $('#tot2').textContent=brl(c.total);$('#per').textContent=pl(c.n)+' no total';
 $('#sig').textContent='O pedido só entra em produção depois da confirmação do pagamento.';
 $('#ml').innerHTML=c.it.map(p=>`<div class="mi">${foto(p,64,64)}<b>${p.n}</b><span>${pl(p.q)}, ${LIN[p.l]}</span></div>`).join('');
}
function rOk(){
 const c=conta(),d=datas(),n=(S.f.nm||'').trim();
 $('#okt').textContent=`Pedido montado${n?', '+n.split(/\s+/)[0]:''}!`;
 $('#okr').textContent=`${PAC[S.pac].n}, ${pl(c.n)}, ${brl(c.total)}. Retirada na segunda, ${d.s}.`;
 const B='   |   ',mix=c.fit&&c.normal,item=p=>`${p.q}x ${p.n}${mix?` (${LIN[p.l]})`:''}`;
 $('#okwa').href=WA+'?text='+encodeURIComponent([`Olá, SaboRe! Sou *${limpo(n)}* e montei ${S.pac==='kit'?'um *Kit SaboRe*':'um pedido *Individual*'} no site.`,'',`Pacote: ${pl(c.n)}${B}${mix?'Fit e Padrão':c.fit?'Fit':'Padrão'}${B}${brl(c.total)}`,'',`Retirada em *${d.s}*:`,'',...c.it.map(item),'',`*Retirada:* ${S.rec==='uber'?'Moto Uber por minha conta':'Pessoal'}`,...(S.rec==='uber'?[`Quem a moto vai identificar: ${limpo(S.f.quem)}`]:[]),'',`*Pagamento:* ${{pix:'Pix',credito:'Cartão de crédito',vr:'VR ou VA'}[S.pag]}`,'',`*Telefone:* ${S.f.tel}`].join('\n'));
}
function show(s,dir,push){
 if(ORD.indexOf(s)>1&&!conta().ok)s='c';
 if(dir==null)dir=ORD.indexOf(s)>=ORD.indexOf(scr)?1:-1;scr=s;
 $$('#stage .scr').forEach(x=>{const on=x.dataset.s===s;x.classList.toggle('on',on);x.classList.remove('fwd','bwd');if(on){void x.offsetWidth;x.classList.add(dir>0?'fwd':'bwd')}});
 $$('#sbar li').forEach(li=>{const i=ORD.indexOf(li.dataset.s),c=ORD.indexOf(s);li.className=i===c?'cur':i<c?'done':''});
 $('#wzt').textContent=TIT[s];
 ({q:rQ,c:rC,e:rE,d:()=>{$('#qbox').hidden=S.rec!=='uber';$('#ferr').textContent=''},ok:rOk})[s]();
 if(push)history.pushState({g:'w',s},'');
 const t=$('#monte').getBoundingClientRect().top;if(t<0)$('#monte').scrollIntoView();
}
wzPop=e=>show(e&&e.g==='w'?e.s:'q',null,false);
document.body.insertAdjacentHTML('beforeend',`<div class="rs" id="rq" aria-hidden="true"><div class="rs-bg"></div><div class="rs-p" role="alertdialog" aria-modal="true" aria-labelledby="rqt"><h3 id="rqt"></h3><p id="rqp"></p><div class="rs-b"><button type="button" class="rs-go">Avançar</button><button type="button" class="rs-new">Mudar pacote</button></div></div></div><div class="rs" id="rs" aria-hidden="true"><div class="rs-bg"></div><div class="rs-p" role="alertdialog" aria-modal="true" aria-labelledby="rst"><h3 id="rst">Seu último pedido ficou pela metade.</h3><p>As marmitas continuam como você deixou. Quer seguir daqui ou começar de novo?</p><div class="rs-b"><button type="button" class="rs-go">Continuar</button><button type="button" class="rs-new">Recomeçar</button></div></div></div>`);
const novo=()=>{S=ZERO();save();['nm','tel','quem'].forEach(k=>$('#'+k).value='')};
$('#rq .rs-go').onclick=()=>{modal('#rq',false);show('c',1,true)};
$('#rq .rs-new').onclick=$('#rq .rs-bg').onclick=()=>modal('#rq',false);
$('#rs .rs-go').onclick=()=>{modal('#rs',false);show('c',1,true)};
$('#rs .rs-new').onclick=()=>{modal('#rs',false);novo();show('q',-1,false)};
document.addEventListener('click',e=>{const f=s=>e.target.closest(s);let b;
 if((b=f('.pq'))&&b.dataset.k==='mes')location.href='meu-mes.html';
 else if(b=f('.pq')){S.pac=b.dataset.k;save();rQ();$('#rqt').textContent=PAC[S.pac].n;$('#rqp').textContent=`${PAC[S.pac].d} ${PAC[S.pac].l[0]}. Quer avançar?`;modal('#rq',true,'#rq .rs-go')}
 else if(b=f('#dishes [data-d]')){const id=b.dataset.id,d=b.dataset.d;S.qtd[id]=Math.max(0,(S.qtd[id]||0)+ +d);if(!S.qtd[id])delete S.qtd[id];save();rBar();const nb=$(`#dishes [data-id="${id}"][data-d="${d}"]`);(nb.disabled?$(`#dishes [data-id="${id}"][data-d="1"]`):nb).focus({preventScroll:true})}
 else if(b=f('#rec button,#pag button')){if(!b.disabled){S[b.parentNode.id]=b.dataset.v;save();rE()}}
 else if(f('#cnext')){if(conta().ok)show('e',1,true);else{const a=$('#bar');a.animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:240})}}
 else if(b=f('#stage .go'))show(b.dataset.go,1,true);
 else if(f('#stage .back'))history.back();
 else if(f('#novo')){novo();show('q',-1,true)}
});
['nm','tel','quem'].forEach(k=>{const el=$('#'+k);el.value=S.f[k]||'';el.addEventListener('input',()=>{
 if(k==='tel'){const d=el.value.replace(/\D/g,'').slice(0,11);el.value=d.length>10?`(${d.slice(0,2)}) ${d.slice(2,7)}-${d.slice(7)}`:d.length>6?`(${d.slice(0,2)}) ${d.slice(2,6)}-${d.slice(6)}`:d.length>2?`(${d.slice(0,2)}) ${d.slice(2)}`:d}
 S.f[k]=el.value;save()})});
$('#fin').addEventListener('submit',e=>{e.preventDefault();const erro=(k,t)=>{$('#ferr').textContent=t;$('#'+k).focus()};
 if($('#nm').value.trim().length<2)return erro('nm','Falta preencher seu nome.');
 if($('#nm').value.includes('@'))return erro('nm','Aqui vai seu nome, não o e-mail.');
 if($('#tel').value.replace(/\D/g,'').length<10)return erro('tel','Confira o telefone, com DDD.');
 if(S.rec==='uber'&&$('#quem').value.trim().length<2)return erro('quem','Falta o nome de quem a moto vai identificar.');
 show('ok',1,true)});
show(st().g==='w'?st().s:'q',1,false);
/* veio de um plano da página Pacotes: já abre nas marmitas dele */
const plano=new URLSearchParams(location.search).get('plano');
if(plano==='mes')location.replace('meu-mes.html');
else if(plano){history.replaceState(history.state,'',location.pathname);if(Object.hasOwn(PAC,plano)){S.pac=plano;save();show('c',1,true)}}
if(scr==='q'&&itens().length&&Date.now()-visto>180000)modal('#rs',true,'#rs .rs-go');
}
/* entrada suave das seções e carrossel */
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});
$$('.rv').forEach(el=>io.observe(el));
$$('[data-car]').forEach(c=>{const t=c.querySelector('.trk'),s=[...t.children],d=c.querySelector('.cdots');let cur=0,tm;
 const passo=()=>s[1].offsetLeft-s[0].offsetLeft,pages=()=>Math.max(1,s.length-Math.max(1,Math.round(t.clientWidth/passo()))+1);
 const draw=()=>{const n=pages();if(d.children.length!==n)d.innerHTML='<i></i>'.repeat(n);[...d.children].forEach((x,i)=>x.classList.toggle('on',i===Math.min(cur,n-1)))};
 const go=i=>{const n=pages();cur=(i+n)%n;t.scrollTo({left:cur*passo(),behavior:'smooth'});draw()};
 const stop=()=>clearInterval(tm),play=()=>{stop();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)tm=setInterval(()=>go(cur+1),4500)};
 t.addEventListener('scroll',()=>{cur=Math.round(t.scrollLeft/passo());draw()},{passive:true});
 c.querySelector('[data-p]').onclick=()=>{go(cur-1);stop()};c.querySelector('[data-n]').onclick=()=>{go(cur+1);stop()};
 t.addEventListener('keydown',e=>{const k={ArrowLeft:-1,ArrowRight:1}[e.key];if(k){e.preventDefault();stop();go(cur+k)}});
 ['pointerdown','touchstart','focusin'].forEach(e=>t.addEventListener(e,stop,{passive:true}));c.addEventListener('mouseenter',stop);c.addEventListener('mouseleave',play);
 addEventListener('resize',draw);draw();new IntersectionObserver(e=>e[0].isIntersecting?play():stop()).observe(c)});
/* Pacotes: pilha vertical retrátil. CORTES diz em que fração do percurso cada troca acontece: o da zona abre, os outros ficam recolhidos em barras.
   Sem espaço na altura ou com movimento reduzido, os pacotes ficam todos abertos, em lista. */
if($('#trilho')){const t=$('#trilho'),pa=t.firstElementChild,cs=$$('#cards .card'),bs=$$('#cards .pac-t'),calmo=matchMedia('(prefers-reduced-motion: reduce)');let at=-1,w=0,h=0;
 const CORTES=[0,.2,.6,1],curso=()=>t.offsetHeight-pa.offsetHeight;let topo=0;
 const ver=()=>{if(!t.classList.contains('um'))return;const f=(topo-t.getBoundingClientRect().top)/curso(),n=f>=CORTES[2]?2:f>=CORTES[1]?1:0;if(n===at)return;at=n;
  cs.forEach((c,i)=>{c.classList.toggle('pac-on',i===n);bs[i].setAttribute('aria-expanded',i===n)})};
 const medir=()=>{if(innerWidth===w&&Math.abs(innerHeight-h)<120)return;w=innerWidth;h=innerHeight;at=-1;t.style.removeProperty('--corpo');t.style.removeProperty('--pilha');t.classList.add('um','mede');
  t.style.setProperty('--corpo',Math.ceil(Math.max(...$$('#cards .pac-i').map(x=>x.getBoundingClientRect().height)))+'px');ver();t.style.setProperty('--pilha',$('#cards').offsetHeight+'px');
  /* livre: o que sobra da tela tirando o menu; a pilha para centralizada nele */
  const cel=innerWidth<=760,cima=cel?10:78,baixo=cel?78:14,sobra=innerHeight-cima-baixo-$('#cards').offsetHeight;topo=cima+Math.max(0,Math.round(sobra/2));t.style.setProperty('--topo',topo+'px');
  /* a primeira troca vem logo que a pilha prende, nunca antes de 180 px de rolagem */
  const k=curso(),y=t.getBoundingClientRect().top+scrollY-topo;CORTES[1]=Math.min(.4,Math.max(.05,(180-y)/k));CORTES[2]=(1+CORTES[1])/2;at=-1;ver();
  if(calmo.matches||sobra<-1){t.classList.remove('um');bs.forEach(b=>b.removeAttribute('aria-expanded'))}
  void t.offsetHeight;t.classList.remove('mede')};
 bs.forEach((b,i)=>b.onclick=()=>{if(t.classList.contains('um'))scrollTo({top:t.getBoundingClientRect().top+scrollY-topo+curso()*(CORTES[i]+CORTES[i+1])/2,behavior:'smooth'})});
 const refaz=()=>{w=0;medir()};calmo.addEventListener('change',refaz);addEventListener('scroll',ver,{passive:true});addEventListener('resize',medir);medir();if(document.fonts)document.fonts.ready.then(refaz)}
/* o Meu Mês fica em mes.js e usa estas peças */
window.SB={$,$$,brl,esc,pl,WA,PRECO,LIN,datas,foto,tag,modal,volta:f=>wzPop=f,limpo};
}
