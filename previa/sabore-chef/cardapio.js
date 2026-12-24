/* Cardápio da SaboRe: 4 semanas, 10 pratos em cada (5 Fit e 5 Padrão).
   A primeira semana é a que está à venda: Individual e Kit mostram só ela.
   O Meu Mês mostra as quatro (40 opções).

   Para virar a semana: apaga o primeiro bloco e acrescenta um novo no fim.
   Cada prato: id (sem repetir), linha ('fit' ou 'normal', que é a Padrão), nome, descrição e foto.
   Sem foto, deixa '' e entra a marca no lugar. Prato esgotado: acrescenta esgotado:true.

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
 ],
 [
  {id:'strogonoff-frango',linha:'fit',nome:'Strogonoff de frango com arroz integral',desc:'Peito de frango, creme leve de tomate e arroz integral.',foto:''},
  {id:'patinho-abobora',linha:'fit',nome:'Patinho moído com abóbora e vagem',desc:'Patinho moído, abóbora assada e vagem.',foto:''},
  {id:'salmao-legumes',linha:'fit',nome:'Salmão com legumes assados',desc:'Salmão assado com cenoura, abobrinha e brócolis.',foto:''},
  {id:'frango-xadrez',linha:'fit',nome:'Frango xadrez com arroz integral',desc:'Frango em cubos, pimentões e arroz integral.',foto:''},
  {id:'abobrinha-recheada',linha:'fit',nome:'Abobrinha recheada com carne',desc:'Abobrinha assada, carne moída e molho de tomate.',foto:''},
  {id:'carne-pure',linha:'normal',nome:'Carne ao molho com purê',desc:'Carne cozida devagar no molho, com purê cremoso.',foto:'carne-pure.webp'},
  {id:'escondidinho-abobora',linha:'normal',nome:'Escondidinho de abóbora com carne seca',desc:'Purê de abóbora gratinado sobre carne seca desfiada.',foto:''},
  {id:'parmegiana',linha:'normal',nome:'Frango à parmegiana com arroz e purê',desc:'Frango, molho de tomate, queijo, arroz e purê.',foto:''},
  {id:'baiao',linha:'normal',nome:'Baião de dois com carne de sol',desc:'Arroz, feijão, queijo e carne de sol.',foto:''},
  {id:'bolonhesa',linha:'normal',nome:'Macarrão à bolonhesa',desc:'Macarrão com molho de carne e tomate.',foto:''}
 ],
 [
  {id:'frango-mandioquinha',linha:'fit',nome:'Frango assado com purê de mandioquinha e brócolis',desc:'Frango assado, purê de mandioquinha e brócolis.',foto:''},
  {id:'berinjela-carne',linha:'fit',nome:'Lasanha de berinjela com carne',desc:'Camadas de berinjela, carne moída e molho de tomate.',foto:''},
  {id:'peixe-couve-flor',linha:'fit',nome:'Peixe grelhado com purê de couve-flor',desc:'Peixe grelhado, purê de couve-flor e vagem.',foto:''},
  {id:'frango-quinoa',linha:'fit',nome:'Frango desfiado com quinoa e legumes',desc:'Frango desfiado, quinoa e legumes.',foto:''},
  {id:'carne-brocolis',linha:'fit',nome:'Carne em tiras com brócolis e arroz integral',desc:'Tiras de carne, brócolis e arroz integral.',foto:''},
  {id:'panela-couve',linha:'normal',nome:'Carne de panela com arroz, feijão e couve',desc:'Carne de panela macia, arroz, feijão e couve refogada.',foto:''},
  {id:'almondegas-penne',linha:'normal',nome:'Almôndegas ao sugo com penne',desc:'Almôndegas de carne, molho de tomate e penne.',foto:''},
  {id:'bife-acebolado',linha:'normal',nome:'Bife acebolado com arroz e feijão',desc:'Bife com cebola, arroz soltinho e feijão.',foto:''},
  {id:'moqueca',linha:'normal',nome:'Moqueca de peixe com arroz e pirão',desc:'Peixe ao leite de coco, arroz e pirão.',foto:''},
  {id:'galinhada',linha:'normal',nome:'Galinhada com feijão',desc:'Arroz com frango bem temperado e feijão.',foto:''}
 ],
 [
  {id:'frango-curry',linha:'fit',nome:'Frango ao curry com arroz e legumes',desc:'Frango em molho de curry, arroz e legumes.',foto:''},
  {id:'batata-doce-frango',linha:'fit',nome:'Escondidinho de batata-doce com frango',desc:'Purê de batata-doce sobre frango desfiado.',foto:''},
  {id:'omelete-forno',linha:'fit',nome:'Omelete de forno com legumes',desc:'Omelete assada com legumes e arroz integral.',foto:''},
  {id:'tilapia-tomate',linha:'fit',nome:'Tilápia ao molho de tomate com arroz integral',desc:'Tilápia, molho de tomate e arroz integral.',foto:''},
  {id:'frango-limao',linha:'fit',nome:'Frango ao limão com mandioquinha e vagem',desc:'Frango ao molho de limão, mandioquinha e vagem.',foto:''},
  {id:'feijoada-couve',linha:'normal',nome:'Feijoada com arroz e couve',desc:'Feijoada, arroz soltinho e couve refogada.',foto:''},
  {id:'panqueca-carne',linha:'normal',nome:'Panqueca de carne com arroz',desc:'Panqueca recheada com carne, molho de tomate e arroz.',foto:''},
  {id:'strogonoff-carne',linha:'normal',nome:'Strogonoff de carne com arroz e batata',desc:'Carne ao molho cremoso, arroz e batata.',foto:''},
  {id:'lombo-farofa',linha:'normal',nome:'Lombo assado com arroz e farofa',desc:'Lombo suíno assado, arroz e farofa.',foto:''},
  {id:'nhoque',linha:'normal',nome:'Nhoque ao sugo com carne desfiada',desc:'Nhoque, molho de tomate e carne desfiada.',foto:''}
 ]
];
