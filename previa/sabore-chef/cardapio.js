/* Cardápio da SaboRe: 4 semanas, 5 pratos em cada.
   A primeira semana é a que está à venda: Individual e Kit mostram só ela.
   O Meu Mês mostra as quatro (20 opções).

   Para virar a semana: apaga o primeiro bloco e acrescenta um novo no fim.
   Cada prato: id (sem repetir), linha ('fit' ou 'normal', que é a Padrão), nome, descrição e foto.
   Sem foto, deixa '' e entra a marca no lugar. Prato esgotado: acrescenta esgotado:true.

   CARDÁPIO DE EXEMPLO: falta a lista real da Rebeca. */
const CARDAPIO=[
 [
  {id:'frango-legumes',linha:'fit',nome:'Frango com legumes e arroz',desc:'Frango temperado, legumes no vapor e arroz soltinho.',foto:'frango-legumes.webp'},
  {id:'peixe-pesto',linha:'fit',nome:'Peixe ao pesto com penne',desc:'Peixe ao molho pesto com penne.',foto:'peixe-pesto.webp'},
  {id:'carne-moida',linha:'normal',nome:'Carne moída com arroz e feijão',desc:'Carne moída bem temperada, arroz soltinho e feijão carioca.',foto:'carne-moida.webp'},
  {id:'frango-batata',linha:'normal',nome:'Frango ao molho com batata rústica',desc:'Frango ao molho com batata rústica dourada.',foto:'frango-batata.webp'},
  {id:'fricasse',linha:'normal',nome:'Fricassé de frango com arroz, feijão e farofa',desc:'Fricassé cremoso de frango, arroz, feijão e farofa crocante.',foto:'fricasse.webp'}
 ],
 [
  {id:'carne-desfiada',linha:'fit',nome:'Carne desfiada com legumes e purê',desc:'Carne desfiada, legumes e purê leve.',foto:'carne-desfiada.webp'},
  {id:'carne-banana',linha:'normal',nome:'Carne acebolada com banana-da-terra e arroz',desc:'Carne acebolada, banana-da-terra dourada e arroz soltinho.',foto:'carne-banana.webp'},
  {id:'quibe-lentilha',linha:'normal',nome:'Quibe com arroz e lentilha',desc:'Quibe assado, arroz e lentilha temperada.',foto:'quibe-lentilha.webp'},
  {id:'tilapia-quinoa',linha:'fit',nome:'Tilápia ao forno com legumes e quinoa',desc:'Filé de tilápia com abobrinha, cenoura e quinoa.',foto:''},
  {id:'escondidinho-abobora',linha:'normal',nome:'Escondidinho de abóbora com carne seca',desc:'Purê de abóbora gratinado sobre carne seca desfiada.',foto:''}
 ],
 [
  {id:'salmao-maracuja',linha:'fit',nome:'Salmão ao maracujá com arroz e purê',desc:'Salmão ao molho de maracujá, arroz e purê.',foto:'salmao-maracuja.webp'},
  {id:'carne-pure',linha:'normal',nome:'Carne ao molho com purê',desc:'Carne cozida devagar no molho, com purê cremoso.',foto:'carne-pure.webp'},
  {id:'strogonoff-frango',linha:'fit',nome:'Strogonoff de frango com arroz integral',desc:'Peito de frango, creme leve de tomate e arroz integral.',foto:''},
  {id:'panela-couve',linha:'normal',nome:'Carne de panela com arroz, feijão e couve',desc:'Carne de panela macia, arroz, feijão e couve refogada.',foto:''},
  {id:'almondegas-penne',linha:'normal',nome:'Almôndegas ao sugo com penne',desc:'Almôndegas de carne, molho de tomate e penne.',foto:''}
 ],
 [
  {id:'frango-mandioquinha',linha:'fit',nome:'Frango assado com purê de mandioquinha e brócolis',desc:'Frango assado, purê de mandioquinha e brócolis.',foto:''},
  {id:'berinjela-carne',linha:'fit',nome:'Lasanha de berinjela com carne',desc:'Camadas de berinjela, carne moída e molho de tomate.',foto:''},
  {id:'frango-curry',linha:'fit',nome:'Frango ao curry com arroz e legumes',desc:'Frango em molho de curry, arroz e legumes.',foto:''},
  {id:'feijoada-couve',linha:'normal',nome:'Feijoada com arroz e couve',desc:'Feijoada, arroz soltinho e couve refogada.',foto:''},
  {id:'panqueca-carne',linha:'normal',nome:'Panqueca de carne com arroz',desc:'Panqueca recheada com carne, molho de tomate e arroz.',foto:''}
 ]
];
