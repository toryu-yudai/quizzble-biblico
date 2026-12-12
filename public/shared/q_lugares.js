// formato: dif|grupo|pergunta|resposta|variantes(;)|erradas(;)
var LUGARES_TXT = String.raw`
1|cidades|Em que cidade Jesus nasceu?|Belém|Belem;Belém da Judeia|Nazaré;Jerusalém;Cafarnaum;Jericó
1|cidades|Em que cidade Jesus cresceu?|Nazaré|Nazare|Belém;Caná;Betânia;Cafarnaum
1|aguas|Em que rio Jesus foi batizado?|Jordão|Jordao;Rio Jordão|Nilo;Eufrates;Tigre;Quisom
2|cidades|Em que cidade aconteceu o casamento onde a água virou vinho?|Caná|Cana;Caná da Galileia|Naim;Betânia;Nazaré;Betsaida
1|aguas|Em que mar ou lago Pedro e André pescavam?|Mar da Galileia|Lago de Genesaré;Mar de Tiberíades;Galileia;Lago da Galileia|Mar Morto;Mar Vermelho;Mar Mediterrâneo;Lago de Merom
2|cidades|Qual cidade à beira do mar da Galileia foi a base do ministério de Jesus?|Cafarnaum||Nazaré;Jericó;Samaria;Cesareia
1|jerusalem|Em que lugar Jesus foi crucificado?|Gólgota|Golgota;Calvário;Calvario|Getsêmani;Monte das Oliveiras;Sião;Betfagé
2|cidades|Em que aldeia moravam Lázaro, Marta e Maria?|Betânia|Betania|Betsaida;Betel;Belém;Betfagé
2|cidades|A caminho de que aldeia Jesus ressuscitado apareceu a dois discípulos?|Emaús|Emaus|Jericó;Betânia;Jope;Caná
1|cidades|Para que grande cidade Deus enviou Jonas?|Nínive|Ninive|Babilônia;Tiro;Damasco;Sodoma
2|montes|Em que montes a arca de Noé repousou?|Ararate|Ararat;Montes de Ararate|Sinai;Carmelo;Hermom;Tabor
2|montes|Em que monte Elias desafiou os profetas de Baal?|Carmelo|Monte Carmelo|Sinai;Horebe;Nebo;Gilboa
3|montes|De que monte Moisés avistou a terra prometida antes de morrer?|Nebo|Monte Nebo|Sinai;Horebe;Ararate;Hermom
3|montes|Para que região Deus mandou Abraão levar Isaque para o sacrifício?|Moriá|Moria;Monte Moriá|Gerar;Hebrom;Sinai;Betel
2|montes|De qual monte perto de Jerusalém Jesus subiu ao céu?|Monte das Oliveiras|Oliveiras;Olivete|Monte Sião;Monte Carmelo;Monte Tabor;Monte Hermom
2|aguas|Dois dos rios do Éden são conhecidos até hoje: o Tigre e qual outro?|Eufrates||Jordão;Nilo;Quebar;Jaboque
2|cidades|De que cidade Abraão saiu por chamado de Deus?|Ur dos Caldeus|Ur|Harã;Babel;Nínive;Damasco
3|cidades|Em que cidade Abraão morou com seu pai Terá antes de ir para Canaã?|Harã|Hara;Harã|Ur;Betel;Siquém;Gerar
1|regioes|Como era chamada a terra prometida a Abraão e seus descendentes?|Canaã|Canaa|Gósen;Moabe;Edom;Mesopotâmia
1|regioes|Em que país os israelitas foram escravos antes do Êxodo?|Egito||Babilônia;Assíria;Pérsia;Moabe
3|regioes|Em que região do Egito a família de Jacó se estabeleceu?|Gósen|Gosen;Gessen|Mênfis;Tebas;Sinai;Pitom
1|jerusalem|Qual cidade Davi conquistou e tornou capital de Israel?|Jerusalém|Jerusalem|Hebrom;Belém;Samaria;Siló
3|cidades|Qual cidade foi a capital do reino do norte, Israel, a partir do rei Onri?|Samaria||Siquém;Betel;Jerusalém;Tirza
2|aguas|Qual mar muito salgado fica no ponto mais baixo da região, perto de onde ficavam Sodoma e Gomorra?|Mar Morto|Mar Salgado|Mar da Galileia;Mar Vermelho;Mar Mediterrâneo;Mar Cáspio
2|cidades|Qual era a cidade natal do apóstolo Paulo?|Tarso|Tarso da Cilícia|Antioquia;Damasco;Éfeso;Jerusalém
2|ilhas|Em que ilha João recebeu as visões do Apocalipse?|Patmos||Malta;Chipre;Creta;Rodes
1|cidades|A caminho de que cidade Saulo teve o encontro com Jesus e se converteu?|Damasco||Antioquia;Jerusalém;Tarso;Roma
2|cidades|Em que cidade Paulo pregou no Areópago sobre o “Deus desconhecido”?|Atenas||Corinto;Roma;Éfeso;Filipos
1|cidades|Para qual capital do império Paulo foi levado preso para ser julgado por César?|Roma||Atenas;Alexandria;Cesareia;Antioquia
3|cidades|De que cidade filisteia era o gigante Golias?|Gate|Gat|Gaza;Asdode;Ecrom;Ascalom
3|regioes|Em que vale Davi enfrentou Golias?|Vale de Elá|Ela;Elá;Vale de Ela|Vale de Josafá;Vale de Hinom;Vale de Acor;Vale de Jezreel
3|cidades|Perto de que cidade samaritana ficava o poço de Jacó, onde Jesus falou com a samaritana?|Sicar||Siquém;Samaria;Siló;Betel
2|jerusalem|Em que tanque de Jerusalém Jesus curou um homem paralítico havia 38 anos?|Betesda|Betezata|Siloé;Gion;Ezequias;Hebrom
3|jerusalem|Em que tanque Jesus mandou o cego de nascença lavar os olhos?|Siloé|Siloe|Betesda;Gion;Salomão;Jordão
2|regioes|De que região vinham os cedros usados na construção do Templo de Salomão?|Líbano|Libano|Egito;Moabe;Edom;Babilônia
3|cidades|Em que cidade filisteia Sansão derrubou o templo do deus Dagom?|Gaza||Gate;Asdode;Ecrom;Timna
3|cidades|De que porto Jonas embarcou num navio para fugir de Deus?|Jope|Jafa;Jaffa|Tiro;Sidom;Cesareia;Társis
3|cidades|Para onde Jonas tentava fugir quando embarcou?|Társis|Tarsis|Nínive;Tarso;Tiro;Egito
2|regioes|De que terra era Rute, a moabita?|Moabe|Moab|Edom;Amom;Canaã;Midiã
3|cidades|Em que lugar o rei Saul consultou uma médium antes da batalha final?|En-Dor|Endor;En Dor|Gilboa;Gibeá;Ramá;Siló
2|cidades|Junto aos rios de qual cidade os exilados choraram, segundo o Salmo 137?|Babilônia|Babilonia|Nínive;Susã;Damasco;Ur
2|cidades|Qual igreja do Apocalipse foi repreendida por ser morna, nem fria nem quente?|Laodiceia|Laodicéia|Éfeso;Esmirna;Sardes;Filadélfia
2|cidades|A igreja de qual cidade grega recebeu duas cartas de Paulo, no Novo Testamento?|Corinto||Atenas;Esparta;Filipos;Bereia
1|aguas|Em que rio o bebê Moisés foi colocado num cesto?|Nilo|Rio Nilo|Jordão;Eufrates;Tigre;Quisom
2|cidades|Em que lugar Jacó sonhou com uma escada que chegava ao céu?|Betel||Berseba;Peniel;Siquém;Hebrom
3|cidades|Como Jacó chamou o lugar onde lutou com Deus até o amanhecer?|Peniel|Penuel|Betel;Maanaim;Mispá;Gileade
2|regioes|Em que deserto Jesus foi tentado pelo diabo, segundo a tradição?|Deserto da Judeia|Judeia|Deserto do Sinai;Deserto de Parã;Deserto de Sur;Deserto da Arábia
2|cidades|De que cidade era Maria Madalena, como o nome indica?|Magdala|Magdala da Galileia|Betânia;Naim;Caná;Nazaré
3|montes|Qual monte da Galileia é tradicionalmente apontado como o da transfiguração?|Tabor|Monte Tabor|Hermom;Carmelo;Gilboa;Sião
1|regioes|Em qual região do norte de Israel Jesus realizou a maior parte do seu ministério?|Galileia|Galiléia|Judeia;Samaria;Pereia;Decápolis
2|montes|Qual monte dá nome poético à cidade de Jerusalém nos Salmos?|Sião|Siao;Monte Sião|Moriá;Carmelo;Hermom;Tabor
3|cidades|Em que cidade Paulo e Barnabé foram confundidos com os deuses Zeus e Hermes?|Listra||Derbe;Icônio;Antioquia;Perge
`;
