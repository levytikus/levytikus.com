/* Cardápio aberto da SaboRe: só a semana que está à venda (5 Fit e 5 Padrão).
   As outras três semanas são exclusivas do Meu Mês e ficam em cardapio-mes.js.
   Cada prato: id (sem repetir), linha ('fit' ou 'normal', que é a Padrão), nome, descrição e foto.
   Sem foto, deixe '' e entra a marca no lugar. Prato esgotado: acrescente esgotado:true.

   CARDÁPIO DE EXEMPLO: falta a lista real da Rebeca. */
const CARDAPIO=[
 [
  {id:'frango-legumes',linha:'fit',nome:'Frango com legumes e arroz',desc:'Frango temperado, legumes no vapor e arroz soltinho.',foto:'frango-legumes.webp'},
  {id:'peixe-pesto',linha:'fit',nome:'Peixe ao pesto com penne',desc:'Peixe ao molho pesto com penne.',foto:'peixe-pesto.webp'},
  {id:'carne-desfiada',linha:'fit',nome:'Carne desfiada com legumes e purê',desc:'Carne desfiada, legumes e purê leve.',foto:'carne-desfiada.webp'},
  {id:'salmao-maracuja',linha:'fit',nome:'Salmão ao maracujá com arroz e purê',desc:'Salmão ao molho de maracujá, arroz e purê.',foto:'salmao-maracuja.webp'},
  {id:'tilapia-quinoa',linha:'fit',nome:'Tilápia ao forno com legumes e quinoa',desc:'Filé de tilápia com abobrinha, cenoura e quinoa.',foto:''},
  {id:'carne-moida',linha:'normal',nome:'Carne moída com arroz e feijão',desc:'Carne moída bem temperada, arroz soltinho e feijão carioca.',foto:'carne-moida.webp'},
  {id:'frango-batata',linha:'normal',nome:'Frango ao molho com batata rústica',desc:'Frango ao molho com batata rústica dourada.',foto:'frango-batata.webp'},
  {id:'fricasse',linha:'normal',nome:'Fricassé de frango com arroz, feijão e farofa',desc:'Fricassé cremoso de frango, arroz, feijão e farofa crocante.',foto:'fricasse.webp'},
  {id:'carne-banana',linha:'normal',nome:'Carne acebolada com banana-da-terra e arroz',desc:'Carne acebolada, banana-da-terra dourada e arroz soltinho.',foto:'carne-banana.webp'},
  {id:'quibe-lentilha',linha:'normal',nome:'Quibe com arroz e lentilha',desc:'Quibe assado, arroz e lentilha temperada.',foto:'quibe-lentilha.webp'}
 ]
];
