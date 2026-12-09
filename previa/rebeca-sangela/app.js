{
const WA='5511964477919';
const P=[{u:20,v:375,m:3},{u:30,v:525,m:3},{u:40,v:675,m:4},{u:50,v:750,m:5},{u:60,v:900,m:5},{u:70,v:1050,m:5},{u:80,v:1200,m:5}];
const G=[{n:'Para começar',d:'Para quem mora sozinho ou a dois e quer experimentar a rotina de marmitas.',u:[20,30],i:'3 cardápios diferentes inclusos'},
{n:'Para a quinzena',d:'Abastecimento quinzenal com variedade e comodidade total.',u:[40,50],i:'40 un.: 4 cardápios. 50 un.: 5 cardápios',hl:'Até 5 cardápios'},
{n:'Para a família',d:'A família toda organizada, ou o estoque do mês inteiro no freezer.',u:[60,70,80],i:'Até 5 cardápios diferentes inclusos'}];
const M={carb:['Arroz branco','Arroz integral','Batata-doce assada','Batata inglesa','Aipim no azeite','Macarrão integral','Quinoa'],
prot:['Frango grelhado','Frango desfiado','Patinho moído refogado','Iscas de filé mignon','Peixe assado','Omelete com ervas','Tofu temperado','Lombo suíno magro'],
acomp:['Brócolis no vapor','Cenoura sauté','Abobrinha grelhada','Vagem no azeite','Mix de legumes assados','Couve refogada no alho','Salada verde','Abóbora assada','Purê de abóbora cabotiá']};
/*itens extras*/const XN=[["carb","Arroz","Arroz com amêndoas","arroz-amendoas"],["carb","Arroz","Arroz à grega","arroz-grega"],["carb","Arroz","Arroz com açafrão","arroz-acafrao"],["carb","Arroz","Arroz 7 grãos","arroz-7-graos"],["carb","Arroz","Arroz com brócolis","arroz-brocolis"],["carb","Arroz","Arroz com cenoura","arroz-cenoura"],["carb","Arroz","Arroz com vagem","arroz-vagem"],["acomp","","Purê de batata","pure-batata"],["acomp","","Purê de mandioquinha","pure-mandioquinha"],["carb","Batata e raízes","Mandioquinha assada","mandioquinha-assada"],["acomp","","Batata rústica","batata-rustica"],["acomp","","Polenta cremosa","polenta"],["carb","Massas","Macarrão fusilli","macarrao-simples"],["carb","Massas","Macarrão ao molho branco","macarrao-branco"],["carb","Massas","Macarrão ao pesto","macarrao-pesto"],["acomp","","Farofa de cuscuz","farofa-cuscuz"],["acomp","","Farofa","farofa"],["acomp","","Feijão","feijao"],["acomp","","Couve-flor assada","couve-flor"],["acomp","","Quiabo refogado","quiabo"],["acomp","","Cenoura e ervilha","cenoura-ervilha"],["acomp","","Cenoura assada","cenoura-assada"],["acomp","","Cenoura refogada","cenoura-refogada"],["acomp","","Tomate assado","tomate-assado"],["acomp","","Pimentão refogado","pimentao-refogado"],["acomp","","Salada de beterraba","salada-beterraba"],["acomp","","Vinagrete de abacaxi","vinagrete-abacaxi"],["acomp","","Banana grelhada","banana-grelhada"],["acomp","","Creme de milho","creme-milho"],["prot","Frango","Sobrecoxa assada","sobrecoxa-assada"],["prot","Frango","Sobrecoxa ao molho de laranja","sobrecoxa-laranja"],["prot","Frango","Frango assado com páprica","frango-paprica"],["prot","Frango","Frango cremoso","frango-cremoso"],["prot","Frango","Frango ao curry","frango-curry"],["prot","Frango","Strogonoff de frango","strogonoff-frango"],["prot","Frango","Fricassê de frango","fricasse"],["prot","Frango","Tiras de frango","tiras-frango"],["prot","Frango","Iscas de frango","iscas-frango"],["prot","Frango","Frango ao gorgonzola","frango-gorgonzola"],["prot","Frango","Frango com mostarda e mel","frango-mostarda-mel"],["prot","Frango","Frango oriental","frango-oriental"],["prot","Peixe","Salmão ao maracujá","salmao-maracuja"],["prot","Peixe","Salmão com cebola e páprica","salmao-cebola"],["prot","Peixe","Salmão ao limão siciliano","salmao-limao"],["prot","Peixe","Tilápia grelhada","tilapia"],["prot","Peixe","Merluza empanada","merluza"],["prot","Peixe","Saint Peter com ervas finas","saint-peter"],["prot","Peixe","Peixe ao pesto","peixe-pesto"],["prot","Carne","Bife de alcatra acebolado","alcatra-acebolada"],["prot","Carne","Carne assada","carne-assada"],["prot","Carne","Carne de panela","carne-panela"],["prot","Carne","Hambúrguer caseiro","hamburguer"],["prot","Carne","Ragu de carne","ragu"],["prot","Carne","Baby beef com pimentão","baby-beef"],["prot","Carne","Picadinho","picadinho"],["prot","Carne","Tiras de carne","tiras-carne"],["prot","Carne","Carne oriental com legumes","carne-oriental"],["prot","Carne","Carne desfiada","carne-desfiada"],["prot","Suínos","Filé suíno com ervas finas","file-suino-ervas"],["prot","Suínos","Costelinha assada","costelinha"],["prot","Carne","Strogonoff de mignon","strogonoff-mignon"],["prot","Carne","Filé acebolado com gorgonzola","file-gorgonzola"],["prot","Suínos","Bisteca ao molho de laranja","bisteca-laranja"],["prot","Suínos","Lombo assado","lombo-assado"],["prot","Suínos","Lombo desfiado","lombo-desfiado"],["prot","Suínos","Filé mignon suíno ao barbecue","file-suino-barbecue"]],GR={"Arroz branco":"Arroz","Arroz integral":"Arroz","Batata-doce assada":"Batata e raízes","Batata inglesa":"Batata e raízes","Aipim no azeite":"Batata e raízes","Macarrão integral":"Massas","Quinoa":"Outros","Frango grelhado":"Frango","Frango desfiado":"Frango","Patinho moído refogado":"Carne","Iscas de filé mignon":"Carne","Peixe assado":"Peixe","Omelete com ervas":"Outras","Tofu temperado":"Outras","Lombo suíno magro":"Suínos"};const SLX={};XN.forEach(([c,g,n,sl])=>{M[c].push(n);if(g)GR[n]=g;SLX[n]=sl});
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
// área de atendimento: até 20 km de deslocamento de carro a partir do centro de operações, Rua Conde de Sarzedas, 270
const BASE=[-23.5541619,-46.6305565],RAIO=20;
const hav=(a,b)=>{const R=6371,r=x=>x*Math.PI/180,dl=r(b[0]-a[0]),dn=r(b[1]-a[1]),h=Math.sin(dl/2)**2+Math.cos(r(a[0]))*Math.cos(r(b[0]))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
// distância de rota (de carro), que é o que importa para o deslocamento: acha o endereço no mapa e traça a rota pelo OpenStreetMap
const geo=async j=>{const tries=[];
 if(j.logradouro)tries.push(`street=${encodeURIComponent(j.logradouro)}&city=${encodeURIComponent(j.localidade)}&state=${encodeURIComponent(j.uf)}`);
 tries.push(`postalcode=${j.cep}&country=Brasil`);
 if(j.bairro)tries.push(`q=${encodeURIComponent(j.bairro+', '+j.localidade+', '+j.uf)}`);
 for(const t of tries){try{const r=await (await fetch(`https://nominatim.openstreetmap.org/search?format=json&limit=1&countrycodes=br&${t}`)).json();if(r&&r[0])return[+r[0].lat,+r[0].lon]}catch(_){}}
 try{const b=await (await fetch(`https://brasilapi.com.br/api/cep/v2/${j.cep.replace(/\D/g,'')}`)).json();const c=b.location&&b.location.coordinates;if(c&&c.latitude&&!(c.latitude==='-23.5475'&&c.longitude==='-46.63611'))return[+c.latitude,+c.longitude]}catch(_){}
 return null};
const distKm=async j=>{const p=await geo(j);if(!p)return null;
 try{const o=await (await fetch(`https://router.project-osrm.org/route/v1/driving/${BASE[1]},${BASE[0]};${p[1]},${p[0]}?overview=false&alternatives=true`)).json();if(o.routes&&o.routes.length)return Math.round(Math.min(...o.routes.map(r=>r.distance))/100)/10}catch(_){}
 return null};
const areaMsg=(km,lugar)=>km==null?`${esc(lugar)}: CEP anotado. A Rebeca confirma a distância com você.`:km<=RAIO?`${esc(lugar)}: dentro da área de atendimento.`:`<b>${esc(lugar)} fica a cerca de ${String(km).replace('.',',')} km de carro do centro de operações</b>, acima dos ${RAIO} km de deslocamento incluídos. Poderá haver cobrança extra de deslocamento, a combinar com a chef.`;
const fmtD=s=>{const d=new Date(s+'T12:00');return d.toLocaleDateString('pt-BR',{weekday:'short',day:'numeric',month:'short'}).replace(/\./g,'')};
/* folha (bottom sheet) e confirmação de saída, sem nada com cara de sistema */
document.body.insertAdjacentHTML('beforeend',`<div class="sh" id="sh" aria-hidden="true"><div class="sh-bg" data-x></div><div class="sh-p" role="dialog" aria-modal="true" aria-labelledby="sht"><div class="sh-h"><b id="sht"></b><button type="button" class="sh-x" data-x aria-label="Fechar"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div id="shb"></div></div></div>
<div class="ex" id="ex" aria-hidden="true"><div class="ex-bg"></div><div class="ex-p" role="alertdialog" aria-modal="true" aria-labelledby="ext"><h3 id="ext">Já vai embora?</h3><p id="exd">Fica mais um pouquinho. Dá para montar o seu pacote em dois minutos.</p><div class="ex-b"><button type="button" class="btn ex-stay">Continuar no site</button><button type="button" class="btn ex-go">Sair</button></div></div></div>`);
let shOpen=false,shFn=null,exOpen=false;
function openSheet(title,html,fn){$('#sht').textContent=title;$('#shb').innerHTML=html;shFn=fn;$('#sh').classList.add('o');$('#sh').setAttribute('aria-hidden','false');document.documentElement.classList.add('lock');if(!shOpen){shOpen=true;history.pushState({g:'sheet'},'')}setTimeout(()=>{const f=$('#shb [aria-pressed=true],#shb .day.on,#shb button:not([disabled])');f&&f.focus({preventScroll:true})},60)}
function hideSheet(){shOpen=false;$('#sh').classList.remove('o');$('#sh').setAttribute('aria-hidden','true');document.documentElement.classList.remove('lock')}
function closeSheet(){if(shOpen)history.back()}
$('#sh').addEventListener('click',e=>{if(e.target.closest('[data-x]')){closeSheet();return}shFn&&shFn(e)});
addEventListener('keydown',e=>{if(e.key==='Escape'){if(shOpen)closeSheet();else if(exOpen)hideExit()}});
const inSite=(()=>{try{return document.referrer&&new URL(document.referrer).pathname.includes('/rebeca-sangela/')}catch(_){return false}})();
function showExit(){exOpen=true;const pd=!!$('#qty');$('#exd').textContent=pd?'O seu pedido ainda não foi enviado. Se sair agora, ele não chega até a Rebeca.':'Fica mais um pouquinho. Dá para montar o seu pacote em dois minutos.';$('#ex').classList.add('o');$('#ex').setAttribute('aria-hidden','false');document.documentElement.classList.add('lock');setTimeout(()=>$('.ex-stay').focus(),60)}
function hideExit(){exOpen=false;$('#ex').classList.remove('o');$('#ex').setAttribute('aria-hidden','true');document.documentElement.classList.remove('lock')}
if(!inSite&&!(history.state&&history.state.g)){history.replaceState({g:'base'},'');history.pushState({g:'top'},'')}
addEventListener('popstate',e=>{
 if(shOpen){hideSheet();return}
 if(e.state&&e.state.g==='base'){history.pushState({g:'top'},'');if(exOpen)hideExit();else showExit();window.__wzPop&&__wzPop(null);return}
 if(window.__wzPop)__wzPop(e.state)
});
$('.ex-stay').onclick=hideExit;
$('.ex-bg').onclick=hideExit;
$('.ex-go').onclick=()=>{hideExit();history.go(-2);setTimeout(()=>{try{window.close()}catch(_){}},400)};

if($('#pl')){const ic='<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 16h22a11 11 0 0 1-22 0z"/><path d="M9 16c0-3 2-5 4-5s3 1 4 2c1-2 3-3 5-2 2 1 2 3 2 5"/><path d="M24 9.2c-1-1.6-3.4-1-3.2.8.2 1.5 2.4 2.6 3.2 3.2.8-.6 3-1.7 3.2-3.2.2-1.8-2.2-2.4-3.2-.8z" fill="currentColor" stroke="none"/></svg>';$('#pl').innerHTML=P.map(p=>`<a class="row2${p.u===50?' big':''}" href="pedido.html?u=${p.u}"><span class="tile">${ic}</span><span class="nm"><b>${p.u} refeições</b><span>Escolha até <em>${p.m}</em> pratos</span></span><span class="dots"></span><span class="pr2">${brl(p.v)}</span></a>`).join('')}
if($('#cards'))$('#cards').innerHTML=G.map(g=>`<article class="card rv${g.hl?' hl':''}">${g.hl?`<span class="badge">${g.hl}</span>`:''}<h3>${g.n}</h3><p class="ds">${g.d}</p>${g.u.map(u=>{const p=P.find(x=>x.u===u);return `<div class="row"><span class="u">${u} marmitas</span><span class="pr">${brl(p.v)}</span></div>`}).join('')}<p class="inc">${g.i}</p></article>`).join('');
if($('#more2'))$('#more2').onclick=()=>{$('#grv').classList.add('all');$('#more2').remove()};
if($('#qs')){$('#qs').innerHTML=Q.map((q,i)=>`<blockquote class="q${q.big?' big':''}${i>2?' hide':''}"><p>${esc(q.t)}</p><footer><span class="av">${esc(q.n.replace(/[^A-Za-zÀ-ú ]/g,' ').split(/\s+/).filter(Boolean).map(w=>w[0]).slice(0,2).join('').toUpperCase())}</span><span><b>${esc(q.n)}</b>${esc(q.s)}</span></footer></blockquote>`).join('');$('#more').onclick=()=>{document.querySelectorAll('.q.hide').forEach(x=>x.classList.remove('hide'));$('#more').remove()}}

if($('#qty')){
const SL={'Arroz branco':'arroz-branco','Arroz integral':'arroz-integral','Batata-doce assada':'batata-doce','Batata inglesa':'batata-inglesa','Aipim no azeite':'aipim','Purê de abóbora cabotiá':'pure-abobora','Macarrão integral':'macarrao','Quinoa':'quinoa','Frango grelhado':'frango-grelhado','Frango desfiado':'frango-desfiado','Patinho moído refogado':'patinho','Iscas de filé mignon':'iscas','Peixe assado':'peixe','Omelete com ervas':'omelete','Tofu temperado':'tofu','Lombo suíno magro':'lombo','Brócolis no vapor':'brocolis','Cenoura sauté':'cenoura','Abobrinha grelhada':'abobrinha','Vagem no azeite':'vagem','Mix de legumes assados':'mix-legumes','Couve refogada no alho':'couve','Salada verde':'salada','Abóbora assada':'abobora'};
Object.assign(SL,SLX);window.FOODIMG=n=>`img/pratos/${SL[n]}.webp`;window.FOODCUT=n=>`img/pratos/p/${SL[n]}.webp`;
const S={u:20,ex:0,buy:false,act:0,menus:[],dt:'',tn:'Manhã',po:'Individuais',cat:'carb',sub:{},scr:'q',pc:0};
try{const sv=JSON.parse(localStorage.getItem('rs_pedido')||'null');if(sv&&sv.S)Object.assign(S,sv.S);if(sv&&sv.f)for(const k in sv.f){const el=$('#'+k);if(el)el.value=sv.f[k]}}catch(_){}
S.scr='q';delete S.sent;
try{const qu=+new URLSearchParams(location.search).get('u');if(P.some(p=>p.u===qu))S.u=qu}catch(_){}
const nMenus=()=>P.find(p=>p.u===S.u).m+S.ex;
const syncMenus=()=>{const n=nMenus();while(S.menus.length<n)S.menus.push({carb:'',carb2:'',prot:'',acomp:'',acomp2:'',sug:'',pc:''});S.menus.length=n;S.menus.forEach(m=>{m.carb2=m.carb2||'';m.acomp2=m.acomp2||''});if(S.act>=n)S.act=n-1};
const KEYS5=['carb','carb2','prot','acomp','acomp2'];
const sel=(m,c)=>c==='prot'?[m.prot].filter(Boolean):c==='carb'?[m.carb,m.carb2].filter(Boolean):[m.acomp,m.acomp2].filter(Boolean);
const setSel=(m,c,a)=>{if(c==='prot')m.prot=a[0]||'';else if(c==='carb'){m.carb=a[0]||'';m.carb2=a[1]||''}else{m.acomp=a[0]||'';m.acomp2=a[1]||''}};
const done=m=>!!m.sug||!!m.prot;
const mtxt=m=>m.sug||[m.carb,m.carb2,m.prot,m.acomp,m.acomp2].filter(Boolean).join(', ');
const cnt=m=>m.sug?3:KEYS5.filter(k=>m[k]).length;
const TIT={q:'Quantas marmitas?',c:'Seus cardápios',o:'Escolha como montar',p:'Sugestões da Chef',e:'Entrega e valor',d:'Finalizar pedido',ok:'Pagamento'};
const ORD=['q','c','o','m','p','l','e','d','ok'];
const API='https://fgriygnczmhmomewdihu.supabase.co/functions/v1/rebeca-pedido';
const FIELDS=['nm','tel','em','cep','bai','end','num','comp','ob'];
// cadastro pelo CPF: quem já pediu só informa o CPF; quem é novo preenche os dados uma única vez
const CPFOK=c=>{if(!/^\d{11}$/.test(c)||/^(\d)\1{10}$/.test(c))return false;for(const n of [9,10]){let t=0;for(let i=0;i<n;i++)t+=+c[i]*(n+1-i);if(((t*10)%11)%10!==+c[n])return false}return true};
const setM=m=>{$('#fin').dataset.m=m;$('#me').hidden=m!=='existe';$('#novo').hidden=m!=='novo';$('#pay').textContent=m==='cpf'?'Continuar':'Ir para pagamento'};
setM('cpf');
try{const c=localStorage.getItem('rs_cpf');if(c)$('#cpf').value=c}catch(_){}
$('#cpf').addEventListener('input',e=>{let d=e.target.value.replace(/\D/g,'').slice(0,11);e.target.value=d.replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d)/,'$1.$2').replace(/(\d{3})(\d{1,2})$/,'$1-$2');if($('#fin').dataset.m!=='cpf')setM('cpf')});
document.addEventListener('click',e=>{if(e.target.closest('#mesair')){$('#cpf').value='';try{localStorage.removeItem('rs_cpf')}catch(_){}setM('cpf');$('#cpf').focus()}});
const checkCPF=async()=>{const er=$('#ferr'),c=$('#cpf').value.replace(/\D/g,'');if(!CPFOK(c)){er.textContent='Confira o CPF.';$('#cpf').focus();return}
 const b=$('#pay');b.disabled=true;b.textContent='Procurando seu cadastro...';
 try{const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({acao:'cpf',cpf:c})});const j=await r.json();if(!r.ok)throw new Error(j.erro||'Tente de novo.');
  try{localStorage.setItem('rs_cpf',$('#cpf').value)}catch(_){}
  if(j.existe){$('#men').textContent='Olá, '+j.nome+'!';$('#mec').textContent=['Telefone final '+j.tel_final,j.bairro].filter(Boolean).join(' · ');$('#mefora').hidden=!(j.km>RAIO);if(j.km>RAIO)$('#mefora').innerHTML=areaMsg(j.km,j.bairro||'Seu endereço');setM('existe')}else{setM('novo');$('#nm').focus()}
 }catch(x){er.textContent=x.message||'Sem conexão. Tente de novo.'}finally{b.disabled=false;$('#pay').textContent=$('#fin').dataset.m==='cpf'?'Continuar':'Ir para pagamento'}};

function renderQty(){const p0=P.find(p=>p.u===S.u);$('#qty').innerHTML=P.map(p=>`<button type="button" class="qb" role="radio" data-u="${p.u}" aria-checked="${p.u===S.u}"><b>${p.u}</b><span>marmitas</span><i>${brl(p.v)}</i><small>${p.m} cardápios</small></button>`).join('')}
const CHEFIC='<svg viewBox="0 0 300 220" role="img" aria-label="Sugestão da Chef"><rect x="10" y="12" width="266" height="195" rx="22" fill="#371014"/><g fill="none" stroke="#CCA957" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M62 150h152M76 150a62 62 0 0 1 124 0M138 88V68M122 68h32"/></g></svg>';
function renderGrid(){
 const base=P.find(p=>p.u===S.u).m;
 $('#mgrid').innerHTML=S.menus.map((m,i)=>`<button type="button" class="mc${done(m)?' ok':''}" data-i="${i}"><figure class="plate mini" data-i="${i}"></figure><span><b>Cardápio ${i+1}${i>=base?' <em>extra</em>':''}</b><small>${done(m)?esc(mtxt(m)):!cnt(m)?'Toque para montar':'Falta escolher a proteína'}</small></span></button>`).join('')+
 `<div class="mc add"><span><b>Cardápio extra</b><small>R$ 50 cada, além dos inclusos</small></span><div class="step"><button type="button" id="exm" aria-label="Menos um cardápio extra">&minus;</button><span id="exn">${S.ex}</span><button type="button" id="exp" aria-label="Mais um cardápio extra">+</button></div></div>`;
 document.querySelectorAll('#mgrid .plate.mini').forEach(f=>{const m=S.menus[+f.dataset.i];const sx=m.sug&&findSug(m.sug);if(sx)drawMarmita(f,sugItems(sx.i),+f.dataset.i,true,true);else if(m.sug){f.classList.add('chef');f.innerHTML=CHEFIC}else drawMarmita(f,m,+f.dataset.i,true)});
 $('#exm').disabled=S.ex===0;$('#exp').disabled=S.ex>=5;
}
const MH='Escolha a proteína e até 2 itens entre carboidratos e acompanhamentos.';let mht;
function mhint(t){const p=$('#mhint');if(!p)return;p.textContent=t;p.classList.add('w');clearTimeout(mht);mht=setTimeout(()=>{p.textContent=MH;p.classList.remove('w')},4000)}
function renderMont(){
 const m=S.menus[S.act];
 $('#wzt').textContent=`Cardápio ${S.act+1}`;
 drawMarmita($('#plate'),m,S.act);
 const CT={carb:'Carboidrato',prot:'Proteína',acomp:'Acompanhamentos'};$('#cats').innerHTML=Object.keys(M).map(k=>`<button type="button" role="tab" data-c="${k}" aria-checked="${S.cat===k}"><i class="${sel(m,k).length?'ok':''}"></i>${CT[k]}</button>`).join('');
 const ORDG=['Frango','Peixe','Carne','Suínos','Outras','Arroz','Batata e raízes','Massas','Outros'],gs=[...new Set(M[S.cat].map(o=>GR[o]).filter(Boolean))].sort((x,y)=>ORDG.indexOf(x)-ORDG.indexOf(y)),sv=S.sub[S.cat],cg=sv==='*'?'':(sv&&gs.includes(sv)?sv:(sel(m,S.cat)[0]&&GR[sel(m,S.cat)[0]])||gs[0]||'');
 $('#subs').innerHTML=gs.length>1?[...gs,'Todos'].map(g=>`<button type="button" data-g="${g==='Todos'?'*':esc(g)}" aria-pressed="${(g==='Todos'?'':g)===cg}">${g}</button>`).join(''):'';$('#subs').hidden=gs.length<2;
 $('#tiles').innerHTML=M[S.cat].filter(o=>!cg||GR[o]===cg).map(o=>`<button type="button" class="tile" data-o="${esc(o)}" aria-pressed="${sel(m,S.cat).includes(o)}"><img src="${FOODCUT(o)}" alt="" loading="lazy" width="200" height="200"><span>${esc(o)}</span></button>`).join('')+`<button type="button" class="tile sug" data-o="" aria-pressed="${!sel(m,S.cat).length}"><span class="qm">?</span><span>Deixar a Rebeca sugerir</span></button>`;
 const last=S.act>=S.menus.length-1;$('#mnext').textContent=last?'Pronto, continuar':'Próximo cardápio';
}
function renderP(){$('#prots').innerHTML=SUG.map((g,i)=>`<button type="button" class="prot" data-k="${i}"><img src="img/pratos/p/${g.img}.webp" alt="" loading="lazy" width="200" height="200"><b>${g.k}</b><small>${g.l.length} combinações</small></button>`).join('')}
function sugItems(it){return{carb:it[0]||'',prot:it[1]||'',acomp:it[2]||''}}
function findSug(t){for(const g of SUG){const x=g.l.find(l=>l.t===t);if(x)return x}return null}
function renderL(){const m=S.menus[S.act];$('#dishes').innerHTML=SUG[S.pc].l.map((x,j)=>{const p=x.t.split(' + ');return `<button type="button" class="dish" data-j="${j}" aria-pressed="${m.sug===x.t}"><figure class="plate dpl" data-j="${j}"></figure><b>${esc(p[0])}</b>${p.length>1?`<span>${esc(p.slice(1).join(' + '))}</span>`:''}</button>`}).join('');
 const dr=f=>{if(f.dataset.on)return;f.dataset.on=1;drawMarmita(f,sugItems(SUG[S.pc].l[+f.dataset.j].i),100+(+f.dataset.j),true,true)};
 const fs=document.querySelectorAll('#dishes .dpl');
 if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){dr(e.target);io.unobserve(e.target)}}),{rootMargin:'300px'});fs.forEach(f=>io.observe(f))}else fs.forEach(dr)}
function askEdit(j){
 const g=SUG[S.pc],x=g.l[j];let q=document.getElementById('edq');if(q)q.remove();
 q=document.createElement('div');q.id='edq';q.className='edq';q.setAttribute('role','dialog');q.setAttribute('aria-modal','true');q.setAttribute('aria-labelledby','edqt');
 q.innerHTML=`<div class="edb"><figure class="plate"></figure><h3 id="edqt">Deseja editar essa sugestão?</h3><p>${esc(x.t)}</p><div class="eda"><button type="button" class="btn p" data-a="sim">Sim, quero editar</button><button type="button" class="btn g" data-a="nao">Não, ficar com ela assim</button></div><button type="button" class="edx" data-a="x" aria-label="Fechar">Voltar às sugestões</button></div>`;
 document.body.appendChild(q);drawMarmita(q.querySelector('figure'),sugItems(x.i),200,true,true);
 q.querySelector('[data-a=sim]').focus();q.dataset.j=j}
function closeEdit(){const q=document.getElementById('edq');if(q)q.remove()}
function useSug(j,edit){
 const m=S.menus[S.act],g=SUG[S.pc],x=g.l[j];closeEdit();
 if(edit){m.sug='';m.pc='';m.carb=m.carb2=m.prot=m.acomp=m.acomp2='';
  x.i.forEach(n=>{const c=['carb','prot','acomp'].find(k=>M[k].includes(n));if(!c)return;const a=sel(m,c);if(c==='prot'){if(!a.length)m.prot=n}else if(sel(m,'carb').length+sel(m,'acomp').length<2)setSel(m,c,[...a,n])});
  calc();S.cat=['prot','carb','acomp'].find(k=>!sel(m,k).length)||'prot';show('m',1,true);return}
 m.carb=m.carb2=m.prot=m.acomp=m.acomp2='';m.sug=x.t;m.pc=g.k;calc();renderL();
 setTimeout(()=>{if(S.scr!=='l')return;const n=(history.state&&history.state.i||0)-(S.ci||0);if(S.ci&&n>0)history.go(-n);else show('c',-1,false)},350)}
function calc(){
 const p=P.find(x=>x.u===S.u);const t=p.v+S.ex*50+(S.buy?200:0);
 $('#lines').innerHTML=`<div class="ln"><span>${S.u} marmitas, ${p.m} cardápios</span><span>${brl(p.v)}</span></div>`+(S.ex?`<div class="ln"><span>${S.ex} cardápio${S.ex>1?'s':''} extra${S.ex>1?'s':''}</span><span>${brl(S.ex*50)}</span></div>`:'')+(S.buy?`<div class="ln"><span>Serviço de compras</span><span>${brl(200)}</span></div>`:'')+`<div class="ln"><span>Data preferida</span><span>${S.dt?fmtD(S.dt)+', '+S.tn.toLowerCase():'a combinar'}</span></div><div class="ln"><span>Porções</span><span>${S.po}</span></div>`;
 $('#tot').textContent=brl(t);$('#tot2').textContent=brl(t);$('#per').textContent='Valor do serviço, sem os ingredientes';
 $('#s2').textContent=brl(t-200);
 const msig=JSON.stringify(S.menus);if(msig!==calc.ms){calc.ms=msig;
  $('#ml').innerHTML=S.menus.map((m,i)=>`<div class="mi"><b>Cardápio ${i+1}</b><span>${done(m)?esc(mtxt(m)):(cnt(m)?esc(mtxt(m))+', o resto a definir':'a definir com a Rebeca')}</span>${m.sug||cnt(m)?`<figure class="plate mn" data-i="${i}"></figure>`:''}</div>`).join('');
  document.querySelectorAll('#ml .plate.mn').forEach(f=>{const m=S.menus[+f.dataset.i],sx=m.sug&&findSug(m.sug);try{if(sx)drawMarmita(f,sugItems(sx.i),300+(+f.dataset.i),true,true);else if(m.sug){f.classList.add('chef');f.innerHTML=CHEFIC}else drawMarmita(f,m,300+(+f.dataset.i),true,true)}catch(_){}})}
 try{const f={};FIELDS.forEach(k=>f[k]=$('#'+k).value);localStorage.setItem('rs_pedido',JSON.stringify({S,f}))}catch(_){}
 $('#dtl').textContent=S.dt?fmtD(S.dt):'Escolher data';$('#dtb').classList.toggle('has',!!S.dt);
 // até 49 marmitas: só manhã ou tarde; a partir de 50: só o dia todo
 let lost=false;if(S.dt&&cheio(S.dt)){S.dt='';lost=true;$('#dtl').textContent='Escolher data';$('#dtb').classList.remove('has')}
 const big=S.u>=50,okT=t=>big?t==='Dia inteiro':t!=='Dia inteiro';if(!okT(S.tn))S.tn=big?'Dia inteiro':'Manhã';
 const tOk=t=>okT(t)&&(!S.dt||livre(S.dt,t));if(!tOk(S.tn)){const f=['Manhã','Tarde','Dia inteiro'].find(tOk);if(f)S.tn=f}
 document.querySelectorAll('#tn button').forEach(b=>{const v=b.dataset.v,oc=S.dt&&!livre(S.dt,v);b.hidden=!okT(v);b.setAttribute('aria-checked',v===S.tn);b.disabled=!!oc;b.title=oc?'Já reservado nessa data':''});
 $('#tnh').textContent=lost?'A data escolhida não está livre para esse tamanho de pedido. Escolha outra.':big?'Pedidos a partir de 50 marmitas ocupam o dia todo.':(S.dt&&ocup(S.dt).length?'Turno já reservado nessa data aparece apagado.':'');
 document.querySelectorAll('#po button').forEach(b=>b.setAttribute('aria-checked',b.dataset.v===S.po));$('#buy').setAttribute('aria-pressed',S.buy);
}
/* telas: cada passo vira uma tela, e o voltar do celular volta um passo */
function show(s,dir,push){
 if(S.sent&&s!=='ok'&&s!=='q'&&s!=='c'&&s!=='m')s='ok';
 const prev=S.scr;S.scr=s;
 if(dir==null)dir=ORD.indexOf(s)>=ORD.indexOf(prev)?1:-1;
 document.querySelectorAll('#stage .scr').forEach(x=>{const on=x.dataset.s===s;x.classList.toggle('on',on);x.classList.remove('fwd','bwd');if(on){void x.offsetWidth;x.classList.add(dir>0?'fwd':'bwd')}});
 const st=['m','o','p','l'].includes(s)?'c':s;document.querySelectorAll('#sbar li').forEach(li=>{const i=ORD.indexOf(li.dataset.s),c=ORD.indexOf(st);li.className=li.dataset.s===st?'cur':i<c?'done':''});
 if(s==='m')renderMont();else if(s==='o'){$('#wzt').textContent=`Cardápio ${S.act+1}`}else if(s==='l'){$('#wzt').textContent=SUG[S.pc].k;renderL()}else $('#wzt').textContent=TIT[s];
 if(s==='p')renderP();
 if(s==='c')renderGrid();
 if(s==='e')calc();
 const ix=push?((history.state&&history.state.i)||0)+1:((history.state&&history.state.i)||0);if(push)history.pushState({g:'w',s,a:S.act,c:S.pc,i:ix},'');if(s==='c')S.ci=ix;
 const top=$('#monte').getBoundingClientRect().top;if(top<0||top>innerHeight*.4)$('#monte').scrollIntoView({behavior:'smooth'});
}
window.__wzPop=st=>{if(st&&st.g==='w'){if(st.a!=null)S.act=st.a;if(st.c!=null)S.pc=st.c;show(st.s,null,false)}else show('q',-1,false)};
document.addEventListener('click',e=>{
 const qb=e.target.closest('.qb');if(qb){S.u=+qb.dataset.u;syncMenus();renderQty();calc();return}
 const go=e.target.closest('#stage .go');if(go){show(go.dataset.go,1,true);return}
 const bk=e.target.closest('#stage .back');if(bk){history.back();return}
 const mc=e.target.closest('.mc[data-i]');if(mc){S.act=+mc.dataset.i;show('o',1,true);return}
 const op=e.target.closest('#stage .opt');if(op){if(op.dataset.opt==='m'){const m=S.menus[S.act];S.cat=['carb','prot','acomp'].find(k=>!sel(m,k).length)||'carb';show('m',1,true)}else show('p',1,true);return}
 const pr=e.target.closest('#prots .prot');if(pr){S.pc=+pr.dataset.k;show('l',1,true);return}
 const ds=e.target.closest('#dishes .dish');if(ds){askEdit(+ds.dataset.j);return}
 const eq=e.target.closest('#edq');if(eq){const bt=e.target.closest('[data-a]');if(bt){const j=+eq.dataset.j,ac=bt.dataset.a;if(ac==='sim')useSug(j,true);else if(ac==='nao')useSug(j,false);else closeEdit()}else if(e.target===eq)closeEdit();return}
 if(e.target.closest('#exp')){S.ex=Math.min(5,S.ex+1);syncMenus();renderGrid();calc();return}
 if(e.target.closest('#exm')){S.ex=Math.max(0,S.ex-1);syncMenus();renderGrid();calc();return}
 const sb=e.target.closest('#subs button');if(sb){S.sub[S.cat]=sb.dataset.g;renderMont();return}
 const ct=e.target.closest('#cats button');if(ct){S.cat=ct.dataset.c;renderMont();return}
 const tl=e.target.closest('#tiles .tile');if(tl){const m=S.menus[S.act],o=tl.dataset.o,c=S.cat;m.sug='';m.pc='';let a=sel(m,c);
  if(!o)a=[];
  else if(c==='prot')a=a[0]===o?[]:[o];
  else if(a.includes(o))a=a.filter(x=>x!==o);
  else{const out=sel(m,c==='carb'?'acomp':'carb');
   if(a.length+out.length<2)a=[...a,o];
   else if(a.length)a=a.length===2?[a[1],o]:[o];
   else{mhint('A marmita leva a proteína e até 2 itens entre carboidrato e acompanhamento. Toque em um já escolhido para trocar.');return}}
  setSel(m,c,a);calc();
  const nx=['carb','prot','acomp'].find(k=>!sel(m,k).length);renderMont();if(nx&&o&&a.includes(o)&&c!=='prot'||nx&&o&&c==='prot'&&a.length){setTimeout(()=>{if(S.scr==='m'){S.cat=nx;renderMont()}},650)}return}
});
$('#mnext').onclick=()=>{if(S.act<S.menus.length-1){S.act++;show('o',1,true)}else{show('e',1,true)}};
$('#buy').onclick=()=>{S.buy=!S.buy;calc()};
$('#fin').addEventListener('submit',async e=>{e.preventDefault();const er=$('#ferr');er.textContent='';
 const v=k=>$('#'+k).value.trim(),M=$('#fin').dataset.m;
 if(M==='cpf'){checkCPF();return}
 if(M==='novo'){const need=[['nm','seu nome completo'],['tel','seu telefone com DDD'],['em','seu e-mail'],['end','o endereço'],['num','o número']].find(([k])=>!v(k));
 if(need){er.textContent='Falta preencher '+need[1]+'.';$('#'+need[0]).focus();return}
 if(v('tel').replace(/\D/g,'').length<10){er.textContent='Confira o telefone, com DDD.';$('#tel').focus();return}
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('em'))){er.textContent='Confira o e-mail.';$('#em').focus();return}}
 const b=$('#pay');b.disabled=true;b.textContent='Registrando seu pedido...';
 try{
  const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({cpf:v('cpf').replace(/\D/g,''),distancia_km:S.km??null,nome:v('nm'),telefone:v('tel'),email:v('em'),cep:v('cep'),bairro:v('bai'),endereco:v('end'),numero:v('num'),complemento:v('comp'),cidade:S.cidade||'',uf:S.uf||'',observacoes:v('ob'),pacote:S.u,cardapios:S.menus,cardapios_extras:S.ex,servico_compras:S.buy,porcoes:S.po,data_preferida:S.dt||null,turno:S.tn})});
  const j=await r.json().catch(()=>({}));
  if(j.ocupado){loadAgenda()}
  if(!r.ok||!j.ok)throw new Error(j.erro||'Não foi possível registrar o pedido. Tente de novo.');
  S.sent=j.numero;try{localStorage.removeItem('rs_pedido');}catch(_){}
  $('#okt').textContent=`Pedido nº ${j.numero} recebido!`;
  if(j.link_pagamento){$('#okd').textContent='Estamos te levando para a página segura do PagBank para pagar o sinal de R$ 200. A data fica reservada assim que o pagamento for confirmado.';$('#okpay').href=j.link_pagamento;$('#okpay').style.display='';show('ok',1,true);setTimeout(()=>{location.href=j.link_pagamento},1800)}
  else{$('#okd').textContent='Seu pedido já chegou para a Rebeca. Para reservar a data, pague o sinal pelo PIX abaixo.';
   const code=pixCode('PEDIDO'+j.numero);pixQR($('#pixqr'),code);$('#pix').hidden=false;$('#okwa').style.display='none';
   $('#pixcp').onclick=async()=>{try{await navigator.clipboard.writeText(code)}catch(_){const t=document.createElement('textarea');t.value=code;document.body.appendChild(t);t.select();document.execCommand('copy');t.remove()}$('#pixcp').textContent='Código copiado!';setTimeout(()=>$('#pixcp').textContent='Copiar código PIX',2200)};
   $('#pixwa').href='https://wa.me/5511964477919?text='+encodeURIComponent(`Olá, Rebeca! Segue o comprovante do sinal do pedido nº ${j.numero}.`);
   show('ok',1,true)}
 }catch(x){er.textContent=x.message||'Sem conexão. Tente de novo.'}
 finally{b.disabled=false;b.textContent=$('#fin').dataset.m==='cpf'?'Continuar':'Ir para pagamento'}
});
FIELDS.filter(k=>k!=='cep').forEach(k=>$('#'+k).addEventListener('input',calc));
$('#tel').addEventListener('input',e=>{let d=e.target.value.replace(/\D/g,'').slice(0,11);e.target.value=d.length>10?`(${d.slice(0,2)}) ${d.slice(2,7)}-${d.slice(7)}`:d.length>6?`(${d.slice(0,2)}) ${d.slice(2,6)}-${d.slice(6)}`:d.length>2?`(${d.slice(0,2)}) ${d.slice(2)}`:d});
document.querySelectorAll('.seg[id="tn"],.seg[id="po"]').forEach(g=>g.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;S[g.id]=b.dataset.v;calc()}));
const MES=['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const minD=new Date();minD.setHours(0,0,0,0);minD.setDate(minD.getDate()+2);
let cal=null;
// agenda: datas e turnos já escolhidos por outros clientes ficam bloqueados (a chef pode liberar no painel)
let OC={};const ocup=d=>OC[d]||[];const livre=(d,t)=>{const k=ocup(d);return!(k.includes('Dia inteiro')||(t==='Dia inteiro'&&k.length)||k.includes(t))};const cheio=d=>S.u>=50?!livre(d,'Dia inteiro'):!['Manhã','Tarde'].some(t=>livre(d,t));
const loadAgenda=()=>fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({acao:'agenda'})}).then(r=>r.json()).then(j=>{OC={};(j.ocupados||[]).forEach(([d,t])=>(OC[d]=OC[d]||[]).push(t));if(S.dt&&cheio(S.dt))S.dt='';calc()}).catch(()=>{});
loadAgenda();
function calHTML(){const y=cal.getFullYear(),mo=cal.getMonth(),first=new Date(y,mo,1).getDay(),n=new Date(y,mo+1,0).getDate();
 const canPrev=new Date(y,mo,1)>new Date(minD.getFullYear(),minD.getMonth(),1);let c='';
 for(let i=0;i<first;i++)c+='<span></span>';
 for(let d=1;d<=n;d++){const dd=new Date(y,mo,d),id=ymd(dd),full=dd>=minD&&cheio(id),off=dd<minD||full;c+=`<button type="button" class="day${id===S.dt?' on':''}${full?' full':''}" data-d="${id}"${off?' disabled':''}${full?' title="Data já reservada"':''}>${d}</button>`}
 return `<div class="cal"><div class="calh"><button type="button" class="cn" data-m="-1" aria-label="Mês anterior"${canPrev?'':' disabled'}>‹</button><b>${MES[mo]} de ${y}</b><button type="button" class="cn" data-m="1" aria-label="Próximo mês">›</button></div><div class="wk"><span>D</span><span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span></div><div class="grid">${c}</div><p class="calnote">Datas riscadas já estão reservadas. A data só fica garantida depois do sinal.</p></div>`}
$('#dtb').onclick=()=>{const b=S.dt?new Date(S.dt+'T12:00'):minD;cal=new Date(b.getFullYear(),b.getMonth(),1);
 openSheet('Data preferida',calHTML(),e=>{const n=e.target.closest('.cn');if(n&&!n.disabled){cal.setMonth(cal.getMonth()+(+n.dataset.m));$('#shb').innerHTML=calHTML();return}
  const d=e.target.closest('.day');if(d&&!d.disabled){S.dt=d.dataset.d;calc();closeSheet()}})};
$('#cep').addEventListener('input',async e=>{
 let r=e.target.value.replace(/\D/g,'').slice(0,8);e.target.value=r.length>5?r.slice(0,5)+'-'+r.slice(5):r;S.bairro='';const out=$('#cepmsg');out.className='cepmsg';out.textContent='';calc();
 if(r.length!==8)return;out.textContent='Consultando...';
 try{const j=await (await fetch(`https://viacep.com.br/ws/${r}/json/`)).json();if(j.erro)throw 0;
  S.bairro=j.bairro||j.localidade||'';S.cidade=j.localidade||'';S.uf=j.uf||'';if(j.logradouro&&!$('#end').value)$('#end').value=j.logradouro;if(j.bairro)$('#bai').value=j.bairro;const nb=norm(j.bairro||'');if(j.logradouro)setTimeout(()=>$('#num').focus(),50);
  out.className='cepmsg';out.textContent='Calculando a distância...';
  const km=await distKm(j);S.km=km;out.className='cepmsg '+(km==null||km<=RAIO?'ok':'no');out.innerHTML=areaMsg(km,j.bairro?(j.localidade!=='São Paulo'?j.bairro+', '+j.localidade:j.bairro):j.localidade);
 }catch(_){out.textContent='CEP anotado. Confirmo a região com você.'}
 calc();
});

syncMenus();renderQty();calc();show('q',1,false);
}
const top=$('#top');const onS=()=>top&&top.classList.toggle('s',scrollY>8);addEventListener('scroll',onS,{passive:true});onS();
const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
}document.querySelectorAll('[data-car]').forEach(c=>{const t=c.querySelector('.trk'),s=[...t.children],d=c.querySelector('.cdots');
const per=()=>Math.max(1,Math.round(t.clientWidth/(s[0].getBoundingClientRect().width+12)));const pages=()=>Math.max(1,s.length-per()+1);
let cur=0,tm;const draw=()=>{const n=pages();if(d.children.length!==n)d.innerHTML='<i></i>'.repeat(n);[...d.children].forEach((x,i)=>x.classList.toggle('on',i===Math.min(cur,n-1)))};
const go=i=>{const n=pages();cur=(i+n)%n;t.scrollTo({left:s[cur].offsetLeft-s[0].offsetLeft,behavior:'smooth'});draw()};
t.addEventListener('scroll',()=>{const w=s[1].offsetLeft-s[0].offsetLeft;cur=Math.round(t.scrollLeft/w);draw()},{passive:true});
c.querySelector('[data-p]').onclick=()=>{go(cur-1);stop()};c.querySelector('[data-n]').onclick=()=>{go(cur+1);stop()};
const stop=()=>clearInterval(tm);const play=()=>{stop();if(!matchMedia('(prefers-reduced-motion: reduce)').matches)tm=setInterval(()=>go(cur+1),4500)};
['pointerdown','touchstart','focusin'].forEach(e=>t.addEventListener(e,stop,{passive:true}));c.addEventListener('mouseenter',stop);c.addEventListener('mouseleave',play);
addEventListener('resize',draw);draw();new IntersectionObserver(e=>e[0].isIntersecting?play():stop()).observe(c)});
// logo sobre a foto do topo: acompanha o enquadramento da foto (object-fit: cover) em qualquer tela
(()=>{const l=document.querySelector('.hc-l'),im=document.querySelector('.hc-p img');if(!l||!im)return;
const pos=()=>{const W=im.clientWidth,H=im.clientHeight;if(!W)return;const s=Math.max(W/941,H/1672),py=parseFloat(getComputedStyle(im).objectPosition.split(' ')[1])/100||.2;
const ox=(W-941*s)/2,oy=(H-1672*s)*py;const mb=matchMedia('(max-width:760px)').matches;l.style.width=(mb?290:330)*s+'px';l.style.left=ox+(mb?14:20)*s+'px';l.style.top=oy+415*s+'px'};
pos();addEventListener('resize',pos);im.complete||im.addEventListener('load',pos)})();
try{const fm=document.getElementById('oim');if(fm&&window.drawMarmita)drawMarmita(fm,{carb:'Arroz branco',prot:'Frango grelhado',acomp:'Brócolis no vapor'},301,true,true)}catch(_){}
