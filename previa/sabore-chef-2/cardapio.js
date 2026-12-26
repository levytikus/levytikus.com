/* Cardápio aberto da SaboRe: só a semana que está à venda (5 Padrão e 5 Fit, em pares).
   As outras três semanas são exclusivas do Meu Mês e ficam em cardapio-mes.js.
   Cada prato: id (sem repetir), linha ('fit' ou 'normal', que é a Padrão), nome, acompanhamentos e foto.
   Foto só entra quando for daquele prato. Prato esgotado: acrescente esgotado:true.
   Lista real enviada pela Rebeca em 25/12/2026. */
const CARDAPIO=[
 [
  {id:'s1p-carne-de-panela-com-cenoura-e-chuchu',linha:'normal',nome:'Carne de panela com cenoura e chuchu',desc:'Arroz e feijão.',foto:''},
  {id:'s1f-carne-de-panela-com-cenoura-e-chuchu',linha:'fit',nome:'Carne de panela com cenoura e chuchu',desc:'Arroz e feijão.',foto:''},
  {id:'s1p-tiras-de-frango',linha:'normal',nome:'Tiras de frango',desc:'Arroz e purê.',foto:''},
  {id:'s1f-tiras-de-frango',linha:'fit',nome:'Tiras de frango',desc:'Purê e legumes.',foto:''},
  {id:'s1p-frango-ao-curry',linha:'normal',nome:'Frango ao curry',desc:'Arroz e legumes cozidos.',foto:''},
  {id:'s1f-frango-ao-curry',linha:'fit',nome:'Frango ao curry',desc:'Arroz e legumes cozidos.',foto:''},
  {id:'s1p-tilapia-assada-com-shimeji',linha:'normal',nome:'Tilápia assada com shimeji',desc:'Arroz colorido.',foto:''},
  {id:'s1f-tilapia-assada-com-shimeji',linha:'fit',nome:'Tilápia assada com shimeji',desc:'Arroz e legumes.',foto:''},
  {id:'s1p-file-suino-ao-molho-de-mostarda',linha:'normal',nome:'Filé suíno ao molho de mostarda',desc:'Arroz e batata.',foto:''},
  {id:'s1f-file-suino-ao-molho-de-mostarda',linha:'fit',nome:'Filé suíno ao molho de mostarda',desc:'Batata e legumes.',foto:''}
 ]
];
