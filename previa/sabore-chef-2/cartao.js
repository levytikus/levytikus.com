/* Cartão do pedido: a imagem que o cliente manda no WhatsApp, desenhada no próprio aparelho. */
window.CARTAO=(()=>{
const W=1080,L=76,R=W-76,INK='#2C2A1C',MUT='#5A5A48',OL='#384722',BOR='#5A1E20',CR='#FBF1E6',ROS='#E6CDBD';
const SE='Newsreader,Georgia,serif',SA='Commissioner,system-ui,sans-serif';
const logo=new Image();logo.src='img/logo.webp';
const pronto=()=>Promise.all([logo.decode().catch(()=>{}),...['500 60px Newsreader','400 34px Commissioner','500 34px Commissioner'].map(f=>document.fonts.load(f,'Ação nº').catch(()=>{}))]);
const quebra=(x,t,max)=>{const l=[];let c='';for(const p of String(t).split(' ')){const n=c?c+' '+p:p;if(x.measureText(n).width>max&&c){l.push(c);c=p}else c=n}if(c)l.push(c);return l};
/* d: {titulo, nome, chapa, grupos:[{t,it:[{q,n,s}]}], pe:[[rotulo,valor]x4]} */
async function faz(d){
 await pronto();
 const c=document.createElement('canvas'),x=c.getContext('2d');let y;
 /* mesma rotina para medir e para desenhar: a imagem cresce com o pedido, nada fica de fora */
 const passa=v=>{
  const T=(t,px,py,f,cor,al)=>{x.font=f;if(v){x.fillStyle=cor;x.textAlign=al||'left';x.fillText(t,px,py)}};
  if(v&&logo.naturalWidth)x.drawImage(logo,(W-300)/2,44,300,300*logo.naturalHeight/logo.naturalWidth);
  y=372;
  let cw=0;if(d.chapa){x.font='500 32px '+SA;cw=x.measureText(d.chapa).width+44;if(v){x.fillStyle='#D5D9C6';x.beginPath();x.roundRect(R-cw,y-40,cw,58,29);x.fill()}T(d.chapa,R-cw+22,y,'500 32px '+SA,OL)}
  T(quebra((x.font='400 34px '+SA,x),d.nome,R-L-cw-20)[0],L,y,'400 34px '+SA,MUT);
  if(d.fone){y+=46;T(d.fone,L,y,'400 34px '+SA,MUT)}
  y+=18;x.font='500 66px '+SE;for(const t of quebra(x,d.titulo,R-L)){y+=70;T(t,L,y,'500 66px '+SE,INK)}
  y+=24;
  for(const g of d.grupos){
   if(g.t){y+=62;T(g.t,L,y,'500 44px '+SE,OL);if(g.d)T(g.d,R,y,'400 31px '+SA,MUT,'right');y+=6}
   g.it.forEach((i,k)=>{
    x.font='500 40px '+SE;const ln=quebra(x,i.n,R-L-104),h=Math.max(96,ln.length*44+(i.s?40:0)+34),t0=y+(h-ln.length*44-(i.s?40:0))/2;
    if(v&&(k||g.t)){x.fillStyle='#E4D9C8';x.fillRect(L,y,R-L,2)}
    if(v){x.fillStyle='#E6EADB';x.beginPath();x.arc(L+36,y+h/2,36,0,7);x.fill()}
    T(String(i.q),L+36,y+h/2+12,'500 34px '+SA,OL,'center');
    ln.forEach((t,j)=>T(t,L+104,t0+34+j*44,'500 40px '+SE,INK));
    if(i.s)T(i.s,L+104,t0+ln.length*44+28,'400 30px '+SA,MUT);
    y+=h});
  }
  if(!d.grupos.length&&d.nota){y+=20;x.font='400 36px '+SA;for(const t of quebra(x,d.nota,R-L)){y+=50;T(t,L,y,'400 36px '+SA,MUT)}y+=20}
  y=Math.max(y+44,v?c.height-FE:0);
  if(v){x.fillStyle=BOR;x.beginPath();x.moveTo(0,y+34);x.bezierCurveTo(W*.28,y-26,W*.6,y+84,W,y+16);x.lineTo(W,c.height);x.lineTo(0,c.height);x.fill()}
  y+=126;
  for(let i=0;i<d.pe.length;i+=2){let m=y;d.pe.slice(i,i+2).forEach(([r,t],j)=>{const px=j?590:L,mx=j?R-590:470;T(r,px,y,'400 29px '+SA,ROS);
   const f=(r==='Total'||r==='Complemento'?'500 58px ':'500 38px ')+SE;x.font=f;quebra(x,t,mx).forEach((l,k)=>{const py=y+(f.includes('58')?60:48)+k*44;T(l,px,py,f,CR);m=Math.max(m,py)})});y=m+66}
  y-=4;
 };
 let FE=0;const mede=()=>{passa(false);return y};
 c.width=W;c.height=10;const h=mede();{const a=d.grupos,b=d.nota;const y1=h;/* altura do rodapé */let z=126;for(let i=0;i<d.pe.length;i+=2){let m=0;d.pe.slice(i,i+2).forEach(([r,t],j)=>{const g=r==='Total'||r==='Complemento';x.font=(g?'500 58px ':'500 38px ')+SE;m=Math.max(m,(g?60:48)+(quebra(x,t,j?R-590:470).length-1)*44)});z+=m+66}FE=z-4}
 c.height=Math.max(1080,Math.ceil(h));x.fillStyle='#F9F1E9';x.fillRect(0,0,W,c.height);passa(true);
 const blob=await new Promise(r=>c.toBlob(r,'image/png'));return{blob,url:URL.createObjectURL(blob)};
}
/* copia a imagem e abre a conversa com a SaboRe; se o aparelho não deixar copiar, compartilha ou baixa */
async function envia(a,wa){
 const abre=()=>{if(matchMedia('(pointer:coarse)').matches)location.href=wa;else if(!window.open(wa,'_blank'))location.href=wa};
 try{await navigator.clipboard.write([new ClipboardItem({'image/png':a.blob})]);abre();return'copiou'}catch(_){}
 return partilha(a,wa);
}
async function partilha(a,wa){
 const f=new File([a.blob],'pedido-sabore.png',{type:'image/png'});
 if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f]});return'partilhou'}catch(e){if(e.name==='AbortError')return'desistiu'}}
 const l=document.createElement('a');l.href=a.url;l.download='pedido-sabore.png';l.click();return'baixou';
}
/* liga o cartão a uma tela: mostra a imagem e prepara os dois botões */
const vez={},feito={};
async function liga(sel,d,wa){
 const cx=document.querySelector(sel),im=cx.querySelector('.ct-i'),b=cx.querySelector('.ct-b'),o=cx.querySelector('.ct-o'),m=cx.querySelector('.ct-m'),k=JSON.stringify([d,wa]);
 if(feito[sel]===k)return;feito[sel]=k;const n=vez[sel]=(vez[sel]||0)+1;
 const dica='A imagem vai copiada. Na conversa, segure o campo de mensagem, toque em Colar e envie.';
 b.href=wa;b.onclick=o.onclick=null;m.textContent=dica;
 let a;try{a=await faz(d)}catch(e){console.error(e);feito[sel]='';return}
 if(n!==vez[sel])return URL.revokeObjectURL(a.url);
 if(im.src.startsWith('blob:'))URL.revokeObjectURL(im.src);im.src=a.url;im.hidden=false;
 const diz=r=>{m.textContent={copiou:dica,baixou:'A imagem foi baixada no seu aparelho. Anexe na conversa com a SaboRe.',partilhou:'Pronto! Se faltou enviar, é só tocar de novo.',desistiu:dica}[r]};
 im.onclick=()=>window.open(a.url,'_blank');b.onclick=e=>{e.preventDefault();envia(a,wa).then(diz)};o.onclick=()=>partilha(a,wa).then(diz);
}
return{faz,liga};
})();
