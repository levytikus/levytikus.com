{
const WA='5511964477919';
const P=[{u:10,v:220,m:2},{u:15,v:310,m:2},{u:20,v:375,m:3},{u:30,v:525,m:3},{u:40,v:675,m:4},{u:50,v:750,m:5},{u:60,v:900,m:5},{u:70,v:1050,m:5},{u:80,v:1200,m:5}];
const G=[{n:'Para começar',d:'Para quem mora sozinho ou a dois e quer experimentar a rotina de marmitas.',u:[10,15,20,30],i:'De 2 a 3 cardápios diferentes inclusos'},
{n:'Para a quinzena',d:'Abastecimento quinzenal com variedade e comodidade total.',u:[40,50],i:'40 un.: 4 cardápios. 50 un.: 5 cardápios',hl:'Até 5 cardápios'},
{n:'Para a família',d:'A família toda organizada, ou o estoque do mês inteiro no freezer.',u:[60,70,80],i:'Até 5 cardápios diferentes inclusos'}];
const M={carb:['Arroz branco','Arroz integral','Batata-doce assada','Batata inglesa','Aipim no azeite','Purê de abóbora cabotiá','Macarrão integral','Quinoa'],
prot:['Frango grelhado','Frango desfiado','Patinho moído refogado','Iscas de filé mignon','Peixe assado','Omelete com ervas','Tofu temperado','Lombo suíno magro'],
acomp:['Brócolis no vapor','Cenoura sauté','Abobrinha grelhada','Vagem no azeite','Mix de legumes assados','Couve refogada no alho','Salada verde','Abóbora assada']};
const CL={carb:'Carboidrato',prot:'Proteína',acomp:'Acompanhamento'};
const B=["Sé", "Liberdade", "Bela Vista", "Cambuci", "Aclimação", "República", "Glicério", "Vila Deodoro", "Brás", "Consolação", "Luz", "Bom Retiro", "Pari", "Santa Cecília", "Campos Elíseos", "Higienópolis", "Vila Buarque", "Santa Efigênia", "Mooca", "Paraíso", "Morro dos Ingleses", "Canindé", "Belém", "Cerqueira César", "Jardim da Glória", "Ana Rosa", "Belenzinho", "Jardim Paulista", "Ipiranga", "Barra Funda", "Vila Mariana", "Jardim América", "Vila Monumento", "Vila Clementino", "Jardins", "Jardim Europa", "Chácara Klabin", "Ibirapuera", "Perdizes", "Pompéia", "Pompeia", "Vila Pompéia", "Vila Pompeia", "Casa Verde", "Bosque da Saúde", "Água Branca", "Parque da Mooca", "Pinheiros", "Santana", "Tatuapé", "Sumaré", "Mirandópolis", "Vila Gumercindo", "Moema", "Vila Madalena", "Ituverava", "Vila da Saúde", "Lapa", "Vila Guilherme", "Limão", "Alto da Lapa", "Vila Prudente", "Chácara Inglesa", "Itaim Bibi", "Vila Maria", "Vila Maria Baixa", "Saúde", "Planalto Paulista", "Vila Formosa", "Vila Ema", "Vila Zelina", "Vila Nova Conceição", "Parque Novo Mundo", "Mandaqui", "Alto de Pinheiros", "Vila Carrão", "Carrão", "Indianópolis", "Vila Congonhas", "Vila Olímpia", "Tucuruvi", "Jardim São Paulo", "Sacomã", "Brooklin Novo", "Vila Aricanduva", "Vila Maria Alta", "Chácara Santo Antônio", "Vila Romano", "Vila Medeiros", "Jardim da Saúde", "Brooklin", "Brooklin Paulista", "Freguesia do Ó", "Jardim Anália Franco", "Penha", "Vila Leopoldina", "Aricanduva", "Lauzane Paulista", "Vila Uberabinha", "Vila Matilde", "Butantã", "Jaçanã", "Campo Belo", "Vila Hamburguesa", "Jabaquara", "Piqueri", "Jardim Japão", "Água Funda", "Vila Nova Cachoeirinha", "Cachoeirinha", "Cidade Monções", "Cidade Jardim", "Jardim Aeroporto", "Itaberaba", "São Judas", "Vila Guarani", "Vila Antonieta", "Vila Sabrina", "Jardim Guedala", "São Lucas", "Vila Vermelha", "Casa Verde Alta", "Parque Bristol", "Artur Alvim", "Jardim Brasil", "Jaguaré", "Parque Jabaquara", "Americanópolis", "Vila Constança", "Jardim Bonfiglioli", "Morumbi", "Vila Bancária", "Cangaíba", "Pirituba", "Jardim Clímax", "Vila Ré", "Santo Amaro", "Parque Imperial", "Jardim Peri", "Vila Bonilha", "Vila Santa Catarina", "Cidade Patriarca", "Cidade São Francisco", "Cupecê", "Jardim Caboré", "Jardim Prudência", "São Domingos", "Parque São Domingos", "Jardim Rizzo", "Vila Sônia", "Jardim Monte Kemel", "Jardim Íris", "Jardim Leonor", "Jardim Nordeste", "Parque do Carmo", "Vila Andrade", "Jardim das Acácias", "Cidade Ademar", "Jardim Ester", "Jardim Peri-Peri", "Ponte Rasa", "Vila Cruzeiro", "Sapopemba", "Vila Morse", "Cidade Líder", "Itaquera", "Rio Pequeno", "Jardim Marajoara", "Jardim Campo Grande", "Vila São Francisco", "Jardim Jussara", "Jardim Miriam", "Tremembé", "Raposo Tavares", "Jardim São Luís", "São Mateus", "Capão Redondo", "Jaraguá", "Cidade Dutra", "Pedreira", "Vila das Belezas", "Interlagos", "Vila Prel"];
const Q=[{t:'Essas marmitas foram feitas aqui em casa pela Rebeca, e são simplesmente um arraso! Feitas especialmente pro cliente, de acordo com os gostos, restrições e medidas de cada um. Rebeca consegue transformar a comida do dia a dia em algo saudável, prazeroso e super prático!',n:'ester.gmartins',s:'pelo Instagram',big:1},
{t:'A Rebeca é uma excelente profissional, me ajudou a montar um cardápio semanal dentro do meu plano alimentar. A comida é bem temperada, diferente dessas marcas famosas de marmitas fitness.',n:'Camila Silva',s:'Plano alimentar semanal'},
{t:'Não aguentava mais parecer que tava comendo comida de mentira KKKKKK Agora o almoço tem OUTRA energia. Feijão com gosto de feijão, tudo bem temperado com gosto de verdade.',n:'Matheus Lima',s:'Almoços práticos em casa'},
{t:'Uma menção honrosa ao peixe com crosta de nozes, que eu quase chorei comendo de tão gostoso. É a minha favorita! Tu foi meu melhor achado de 2025!!',n:'Fernanda Fonseca',s:'Cliente regular',big:1},
{t:'Deliciaaa, tu arrasou demais. Perfeitaaa. Já tô ansiosa pro jantar! E meu namo comeu ontem o pratinho e amoouu ❤️',n:'Juliana Souza',s:'Marmitas sob medida'},
{t:'Honestamente, amando todas as marmitas. Muitas vezes esses congelados que a gente compra não têm gosto de nada, mas as suas são divinas. Tô muito feliz mesmo!',n:'Rodrigo Gomes',s:'Cliente mensal'}];
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const brl=v=>'R$ '+v.toLocaleString('pt-BR',{minimumFractionDigits:v%1?2:0,maximumFractionDigits:2});
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().trim();
const NB=B.map(norm);

if($('#cards'))$('#cards').innerHTML=G.map(g=>`<article class="card rv${g.hl?' hl':''}">${g.hl?`<span class="badge">${g.hl}</span>`:''}<h3>${g.n}</h3><p class="ds">${g.d}</p>${g.u.map(u=>{const p=P.find(x=>x.u===u);return `<div class="row"><span class="u">${u} marmitas</span><span><span class="pr">${brl(p.v)}</span><span class="pu">${brl(p.v/u)} cada</span></span></div>`}).join('')}<p class="inc">${g.i}</p></article>`).join('');
if($('#qs')){$('#qs').innerHTML=Q.map((q,i)=>`<blockquote class="q${q.big?' big':''}${i>2?' hide':''}"><p>${esc(q.t)}</p><footer><span class="av">${esc(q.n.replace(/[^A-Za-zÀ-ú ]/g,' ').split(/\s+/).filter(Boolean).map(w=>w[0]).slice(0,2).join('').toUpperCase())}</span><span><b>${esc(q.n)}</b>${esc(q.s)}</span></footer></blockquote>`).join('');$('#more').onclick=()=>{document.querySelectorAll('.q.hide').forEach(x=>x.classList.remove('hide'));$('#more').remove()}}

if($('#qty')){
const S={u:20,ex:0,buy:false,act:0,menus:[]};
const nMenus=()=>P.find(p=>p.u===S.u).m+S.ex;
const syncMenus=()=>{const n=nMenus();while(S.menus.length<n)S.menus.push({carb:'',prot:'',acomp:''});S.menus.length=n;if(S.act>=n)S.act=n-1};
const done=m=>m.carb&&m.prot&&m.acomp;

function renderQty(){$('#qty').innerHTML=P.map(p=>`<button class="chip" data-u="${p.u}" aria-pressed="${p.u===S.u}">${p.u}</button>`).join('')}
function renderMenus(){
 $('#tabs').innerHTML=S.menus.map((m,i)=>`<button class="tab" role="tab" data-i="${i}" aria-selected="${i===S.act}"><i class="${done(m)?'ok':''}"></i>Cardápio ${i+1}</button>`).join('');
 const m=S.menus[S.act];
 $('#menu').innerHTML=Object.keys(M).map(k=>`<div class="cat"><h4>${CL[k]}</h4><div class="chips dk">${M[k].map(o=>`<button class="chip" data-k="${k}" data-o="${esc(o)}" aria-pressed="${m[k]===o}">${esc(o)}</button>`).join('')}</div><select class="sel" data-k="${k}" aria-label="${CL[k]}"><option value="">Escolher ou deixar que eu sugira</option>${M[k].map(o=>`<option${m[k]===o?' selected':''}>${esc(o)}</option>`).join('')}</select></div>`).join('');
}
function calc(){
 const p=P.find(x=>x.u===S.u);const t=p.v+S.ex*50+(S.buy?200:0);
 $('#lines').innerHTML=`<div class="ln"><span>${S.u} marmitas, ${p.m} cardápios</span><span>${brl(p.v)}</span></div>`+(S.ex?`<div class="ln"><span>${S.ex} cardápio${S.ex>1?'s':''} extra${S.ex>1?'s':''}</span><span>${brl(S.ex*50)}</span></div>`:'')+(S.buy?`<div class="ln"><span>Serviço de compras</span><span>${brl(200)}</span></div>`:'');
 $('#tot').textContent=brl(t);$('#bart').textContent=brl(t);$('#barn').textContent=`${S.u} marmitas, ${S.menus.length} cardápios`;$('#per').textContent=`${brl(p.v/S.u)} por marmita, sem os ingredientes`;
 $('#s2').textContent=brl(t-200);
 $('#ml').innerHTML=S.menus.map((m,i)=>`<div>Cardápio ${i+1}: ${done(m)?esc([m.carb,m.prot,m.acomp].join(', ')):(m.carb||m.prot||m.acomp?esc([m.carb,m.prot,m.acomp].filter(Boolean).join(', '))+', o resto a definir':'a definir com a Rebeca')}</div>`).join('');
 $('#exm').disabled=S.ex===0;$('#exp').disabled=S.ex>=5;$('#exn').textContent=S.ex;
 $('#wa').href=`https://wa.me/${WA}?text=${encodeURIComponent(msg(t,p))}`;
}
function msg(t,p){
 const v=id=>$(id).value.trim();const dt=v('#dt');
 const d=dt?dt.split('-').reverse().join('/'):'a combinar';
 const L=[`Olá, Rebeca! Montei meu pacote pelo site:`,``,`*Pacote:* ${S.u} marmitas (${brl(p.v)})`];
 S.menus.forEach((m,i)=>L.push(`*Cardápio ${i+1}:* ${m.carb||m.prot||m.acomp?[m.carb||'carboidrato a definir',m.prot||'proteína a definir',m.acomp||'acompanhamento a definir'].join(', '):'a definir com você'}`));
 if(S.ex)L.push(`*Cardápios extras:* ${S.ex} (${brl(S.ex*50)})`);
 L.push(`*Serviço de compras:* ${S.buy?'sim (R$ 200)':'não, eu compro pela lista'}`);
 L.push(`*Porções:* ${v('#po')}`,`*Data preferida:* ${d}, ${v('#tn').toLowerCase()}`);
 const c=v('#cep');if(c)L.push(`*CEP:* ${c}${S.bairro?' ('+S.bairro+')':''}`);
 if(v('#ob'))L.push(`*Observações:* ${v('#ob')}`);
 L.push(``,`*Total estimado:* ${brl(t)} (sinal de R$ 200 para reservar a data)`);
 if(v('#nm'))L.push(``,`Meu nome é ${v('#nm')}.`);
 return L.join('\n');
}

document.addEventListener('click',e=>{
 const q=e.target.closest('#qty .chip');if(q){S.u=+q.dataset.u;syncMenus();renderQty();renderMenus();calc();return}
 const tb=e.target.closest('.tab');if(tb){S.act=+tb.dataset.i;renderMenus();return}
 const o=e.target.closest('#menu .chip');if(o){const m=S.menus[S.act],k=o.dataset.k;m[k]=m[k]===o.dataset.o?'':o.dataset.o;renderMenus();calc();
  if(done(m)&&S.act<S.menus.length-1&&!done(S.menus[S.act+1])&&k==='acomp'){S.act++;renderMenus()}return}
});
$('#exp').onclick=()=>{S.ex=Math.min(5,S.ex+1);syncMenus();renderMenus();calc()};
$('#exm').onclick=()=>{S.ex=Math.max(0,S.ex-1);syncMenus();renderMenus();calc()};
$('#buy').onclick=()=>{S.buy=!S.buy;$('#buy').setAttribute('aria-pressed',S.buy);calc()};
['#nm','#dt','#tn','#po','#ob'].forEach(id=>$(id).addEventListener('input',calc));
const td=new Date();td.setDate(td.getDate()+2);$('#dt').min=`${td.getFullYear()}-${String(td.getMonth()+1).padStart(2,'0')}-${String(td.getDate()).padStart(2,'0')}`;
$('#cep').addEventListener('input',async e=>{
 let r=e.target.value.replace(/\D/g,'').slice(0,8);e.target.value=r.length>5?r.slice(0,5)+'-'+r.slice(5):r;S.bairro='';const out=$('#cepmsg');out.className='cepmsg';out.textContent='';calc();
 if(r.length!==8)return;out.textContent='Consultando...';
 try{const j=await (await fetch(`https://viacep.com.br/ws/${r}/json/`)).json();if(j.erro)throw 0;
  S.bairro=j.bairro||j.localidade||'';const nb=norm(j.bairro||'');
  const ok=j.localidade==='São Paulo'&&NB.some(b=>nb===b||(b.length>4&&nb.includes(b)));
  out.className='cepmsg '+(ok?'ok':'no');out.textContent=ok?`${j.bairro}: dentro da área de atendimento.`:`${j.bairro||j.localidade}: fora da área padrão, mas a gente combina no WhatsApp.`;
 }catch(_){out.textContent='CEP anotado. Confirmo a região com você.'}
 calc();
});
$('#cp').onclick=async()=>{const p=P.find(x=>x.u===S.u);try{await navigator.clipboard.writeText(msg(p.v+S.ex*50+(S.buy?200:0),p));$('#cp').textContent='Mensagem copiada'}catch(_){$('#cp').textContent='Não deu para copiar aqui'}setTimeout(()=>$('#cp').textContent='Copiar a mensagem',2200)};

document.addEventListener('change',e=>{const s=e.target.closest('#menu .sel');if(!s)return;const m=S.menus[S.act];m[s.dataset.k]=s.value;renderMenus();calc()});
syncMenus();renderQty();renderMenus();calc();
const vis={mk:false,sum:false};const bar=$('#bar');
const bo=new IntersectionObserver(es=>{es.forEach(x=>vis[x.target.id==='sum'?'sum':'mk']=x.isIntersecting);bar.classList.toggle('on',vis.mk&&!vis.sum)},{threshold:0});
bo.observe($('#monte .bld'));bo.observe($('#sum'));
}
const top=$('#top');const onS=()=>top.classList.toggle('s',scrollY>8);addEventListener('scroll',onS,{passive:true});onS();
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
}