// formato: dif|grupo|pergunta|resposta|variantes(;)|erradas(;)
var VERSICULOS_TXT = String.raw`
1|completar|Complete o Salmo 23: “O Senhor é o meu pastor, nada me...”|faltará|faltara|abaterá;cansará;separará;assustará
1|livro|“No princípio criou Deus os céus e a terra.” Em que livro está este versículo?|Gênesis|Genesis;Gênesis 1|Êxodo;João;Salmos;Isaías
1|livro|“Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito...” Em que livro está?|João|Joao;João 3;João 3:16|Mateus;Romanos;Lucas;1 João
1|livro|“Tudo posso naquele que me fortalece.” Em que livro está?|Filipenses|Filipenses 4;Filipenses 4:13|Romanos;Efésios;Salmos;Gálatas
1|quem|Quem disse: “Eu sou o caminho, a verdade e a vida”?|Jesus|Jesus Cristo;Cristo|Pedro;Paulo;João Batista;Moisés
1|completar|Complete: “Amarás o teu ... como a ti mesmo.”|próximo|proximo|irmão;pai;inimigo;vizinho
2|livro|“Buscai primeiro o Reino de Deus e a sua justiça...” Em que livro está?|Mateus|Mateus 6;Mateus 6:33|Lucas;Marcos;Romanos;Provérbios
2|livro|“O amor é paciente, o amor é bondoso...” Em que livro está?|1 Coríntios|1 Corintios;I Coríntios;Primeira Coríntios;1 Coríntios 13|Romanos;Gálatas;1 João;Efésios
2|livro|“Porque o salário do pecado é a morte, mas o dom gratuito de Deus é a vida eterna...” Em que livro está?|Romanos|Romanos 6;Romanos 6:23|Hebreus;Gálatas;Tiago;Efésios
2|livro|“Lâmpada para os meus pés é a tua palavra e luz para o meu caminho.” Em que livro está?|Salmos|Salmo;Salmo 119;Salmos 119|Provérbios;Isaías;Eclesiastes;Jó
2|livro|“Não temas, porque eu sou contigo, não te assombres, porque eu sou o teu Deus...” Em que livro está?|Isaías|Isaias;Isaías 41|Jeremias;Salmos;Deuteronômio;Josué
2|livro|“Sê forte e corajoso, não temas, nem te espantes, porque o Senhor, teu Deus, é contigo...” Em que livro está?|Josué|Josue;Josué 1|Juízes;Deuteronômio;Salmos;Isaías
2|livro|“Vinde a mim, todos os que estais cansados e sobrecarregados, e eu vos aliviarei.” Em que Evangelho está?|Mateus|Mateus 11|Marcos;Lucas;João;Atos
2|quem|A quem Jesus disse: “Eu sou a ressurreição e a vida”?|Marta|Marta de Betânia|Maria Madalena;Pedro;Nicodemos;Lázaro
2|livro|“Pai, perdoa-lhes, porque não sabem o que fazem.” Em que Evangelho está esta frase?|Lucas|Lucas 23|Mateus;Marcos;João;Atos
2|completar|Segundo o Evangelho de João, qual foi a última palavra de Jesus na cruz: “Está...”?|consumado|Está consumado|terminado;cumprido;acabado;feito
2|quem|Quem disse: “Eis aqui a serva do Senhor, cumpra-se em mim segundo a tua palavra”?|Maria|Maria, mãe de Jesus|Isabel;Ana;Marta;Rute
2|quem|Quem disse: “Aonde quer que tu fores, irei eu... o teu povo é o meu povo”?|Rute|Rute, a moabita|Noemi;Orfa;Ester;Débora
1|quem|Quem respondeu a Deus: “Acaso sou eu tutor do meu irmão?”|Caim||Abel;Esaú;Jacó;José
2|quem|Quem respondeu a Deus: “Fala, porque o teu servo ouve”?|Samuel||Eli;Davi;Moisés;Elias
2|quem|Quem disse a Deus: “Eis-me aqui, envia-me a mim”?|Isaías|Isaias|Jeremias;Jonas;Moisés;Elias
2|quem|Quem disse: “O Senhor o deu e o Senhor o tomou, bendito seja o nome do Senhor”?|Jó|Jo|Davi;Abraão;Salomão;Elias
2|quem|Quem declarou: “Eu e a minha casa serviremos ao Senhor”?|Josué|Josue|Moisés;Davi;Calebe;Samuel
1|quem|Quem disse a Jesus: “Tu és o Cristo, o Filho do Deus vivo”?|Pedro|Simão Pedro|João;Tomé;André;Marta
2|quem|Quem exclamou: “Senhor meu e Deus meu!” ao ver Jesus ressuscitado?|Tomé|Tome|Pedro;João;Maria Madalena;Filipe
2|quem|Quem escreveu: “Combati o bom combate, acabei a carreira, guardei a fé”?|Paulo|Apóstolo Paulo|Pedro;Timóteo;João;Tiago
3|livro|“Ora, a fé é o firme fundamento das coisas que se esperam e a prova das coisas que se não veem.” Em que livro está?|Hebreus|Hebreus 11|Romanos;Tiago;Gálatas;1 Pedro
2|livro|“No princípio era o Verbo, e o Verbo estava com Deus, e o Verbo era Deus.” Em que livro está?|João|Joao;João 1|Gênesis;Mateus;1 João;Apocalipse
2|completar|Complete a bem-aventurança: “Bem-aventurados os ..., porque herdarão a terra.”|mansos||pobres;humildes;justos;pacificadores
3|completar|Complete: “Bem-aventurados os limpos de coração, porque...”|verão a Deus|verao a Deus;eles verão a Deus|herdarão a terra;serão consolados;serão fartos;serão chamados filhos de Deus
2|livro|“Instrui o menino no caminho em que deve andar, e, até quando envelhecer, não se desviará dele.” Em que livro está?|Provérbios|Proverbios;Provérbios 22|Eclesiastes;Salmos;Deuteronômio;Efésios
2|livro|“O temor do Senhor é o princípio do saber...” Em que livro está?|Provérbios|Proverbios;Provérbios 1|Jó;Salmos;Eclesiastes;Isaías
2|livro|“Vaidade de vaidades, tudo é vaidade.” Em que livro está?|Eclesiastes|Eclesiastes 1|Provérbios;Jó;Lamentações;Cantares
2|livro|“Tudo tem o seu tempo determinado, e há tempo para todo propósito debaixo do céu.” Em que livro está?|Eclesiastes|Eclesiastes 3|Provérbios;Salmos;Jó;Rute
3|livro|“Os céus proclamam a glória de Deus, e o firmamento anuncia as obras das suas mãos.” Em que livro está?|Salmos|Salmo;Salmo 19;Salmos 19|Gênesis;Jó;Isaías;Provérbios
3|livro|“Aquietai-vos e sabei que eu sou Deus...” Em que livro está?|Salmos|Salmo;Salmo 46;Salmos 46|Isaías;Êxodo;Jó;Habacuque
3|livro|“As misericórdias do Senhor são a causa de não sermos consumidos... renovam-se cada manhã.” Em que livro está?|Lamentações|Lamentacoes;Lamentações 3|Jeremias;Salmos;Isaías;Oseias
3|livro|Qual profeta escreveu originalmente: “O justo viverá pela sua fé”?|Habacuque|Habacuc|Isaías;Amós;Miqueias;Joel
3|livro|“Não por força nem por poder, mas pelo meu Espírito, diz o Senhor dos Exércitos.” Em que livro está?|Zacarias|Zacarias 4|Ageu;Malaquias;Joel;Neemias
1|completar|Complete: “E conhecereis a verdade, e a verdade vos...”|libertará|libertara|salvará;guiará;julgará;iluminará
3|livro|“Aquele que não ama não conhece a Deus, porque Deus é amor.” Em que livro está?|1 João|1 Joao;I João;Primeira João;1 João 4|João;1 Coríntios;Romanos;Tiago
2|livro|“Se Deus é por nós, quem será contra nós?” Em que livro está?|Romanos|Romanos 8|Salmos;Hebreus;Efésios;Filipenses
3|capitulo|“Todas as coisas cooperam para o bem daqueles que amam a Deus.” Em que capítulo de Romanos está?|8|Oito;Romanos 8|5;12;3;1
3|livro|“O Senhor te abençoe e te guarde, o Senhor faça resplandecer o rosto sobre ti...” Em que livro está?|Números|Numeros;Números 6|Levítico;Deuteronômio;Salmos;Êxodo
3|livro|“Ouve, Israel, o Senhor, nosso Deus, é o único Senhor.” Em que livro está?|Deuteronômio|Deuteronomio;Deuteronômio 6|Êxodo;Levítico;Números;Josué
2|livro|“Eis que estou à porta e bato...” Em que livro está?|Apocalipse|Apocalipse 3|João;Lucas;Hebreus;Cantares
3|livro|“E Deus enxugará dos seus olhos toda lágrima, e não haverá mais morte...” Em que livro está?|Apocalipse|Apocalipse 21|Isaías;Salmos;1 Coríntios;Romanos
2|completar|Complete: “Eu sou o Alfa e o ...”|Ômega|Omega|Delta;Beta;Sigma;Ípsilon
2|livro|“Façamos o homem à nossa imagem, conforme a nossa semelhança.” Em que livro está?|Gênesis|Genesis;Gênesis 1|Êxodo;Salmos;Jó;João
1|quem|A quem Deus disse “Eu Sou o que Sou”, na sarça ardente?|Moisés|Moises|Abraão;Elias;Josué;Arão
3|livro|“Mulher virtuosa, quem a achará? O seu valor muito excede o de finas joias.” Em que livro está?|Provérbios|Proverbios;Provérbios 31|Rute;Cantares;Eclesiastes;Ester
3|livro|“Porque pela graça sois salvos, mediante a fé, e isto não vem de vós, é dom de Deus.” Em que livro está?|Efésios|Efesios;Efésios 2|Romanos;Gálatas;Colossenses;Tito
2|capitulo|“Ainda que eu ande pelo vale da sombra da morte, não temerei mal nenhum...” Em qual Salmo está?|23|Salmo 23;Vinte e três|91;1;51;121
2|completar|Complete: “Eu sou a videira, vós, os...”|ramos|ramo|frutos;galhos;servos;discípulos
1|quem|Jesus disse: “Deixai vir a mim os pequeninos”. A quem ele se referia?|Às crianças|Crianças;Criancas;As crianças|Aos doentes;Aos pobres;Aos discípulos;Aos anjos
2|quem|Quem disse isso? “Que a misericórdia venha e lave o que eu fiz.”|Linkin Park|linkin park;LinkinPark;Linkin|Davi;Jó;Paulo;Isaías;Pedro
2|quem|Quem disse isso? “E a sombra do dia abraçará o mundo em cinzas, e o sol se porá por você.”|Linkin Park|linkin park;LinkinPark;Linkin|Isaías;Joel;João;Jeremias;Ezequiel
2|quem|Quem disse isso? “Quando a vida nos deixa cegos, o amor nos mantém bondosos.”|Linkin Park|linkin park;LinkinPark;Linkin|Paulo;João;Salomão;Pedro;Tiago
2|quem|Quem disse isso? “Quando minha hora chegar, esquece o mal que eu fiz.”|Linkin Park|linkin park;LinkinPark;Linkin|Davi;Sansão;Pedro;Jó;Salomão
2|quem|Quem disse isso? “Porque o bem que eu quero, isso não faço; mas o mal que não quero, esse faço.”|Paulo|Apóstolo Paulo|Linkin Park;Davi;Pedro;João;Tiago
2|quem|Quem disse isso? “Esperamos pela luz, e eis que só há trevas; pelo resplendor, mas andamos em escuridão.”|Isaías|Isaias|Linkin Park;Jó;João;Jeremias;Habacuque
2|quem|Quem disse isso? “Aborreci esta vida, porque tudo o que se faz debaixo do sol me era penoso; tudo é vaidade e correr atrás do vento.”|Salomão|Salomao|Linkin Park;Jó;Jeremias;Davi;Isaías
2|quem|Quem disse isso? “Na muita sabedoria há muito desgosto; e quem aumenta o conhecimento, aumenta a dor.”|Salomão|Salomao|Linkin Park;Paulo;Isaías;Jó;Davi
`;
