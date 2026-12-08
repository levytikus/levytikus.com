/* PIX do sinal (provisório, enquanto o PagBank não libera o checkout): QR Code e copia e cola com o valor fixo de R$ 200 */
(()=>{
const CHAVE='43102173000123',NOME='REBECA SANGELA',CIDADE='SAO PAULO',VALOR='200.00';
const f=(id,v)=>id+String(v.length).padStart(2,'0')+v;
const crc=s=>{let c=0xFFFF;for(let i=0;i<s.length;i++){c^=s.charCodeAt(i)<<8;for(let j=0;j<8;j++)c=c&0x8000?((c<<1)^0x1021)&0xFFFF:(c<<1)&0xFFFF}return c.toString(16).toUpperCase().padStart(4,'0')};
window.pixCode=txid=>{const id=String(txid||'***').replace(/[^A-Za-z0-9]/g,'').slice(0,25)||'***';
 const p=f('00','01')+f('26',f('00','br.gov.bcb.pix')+f('01',CHAVE))+f('52','0000')+f('53','986')+f('54',VALOR)+f('58','BR')+f('59',NOME)+f('60',CIDADE)+f('62',f('05',id))+'6304';return p+crc(p)};
window.pixQR=(el,code)=>{const q=qrcode(0,'M');q.addData(code);q.make();el.innerHTML=q.createSvgTag({cellSize:6,margin:2,scalable:true})};
})();
