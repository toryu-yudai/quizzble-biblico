// Banco de perguntas do Quizzble Bíblico (navegador e servidor). 6 temas, dificuldades 1 a 3.
(function (root) {
  var isNode = typeof module !== "undefined" && module.exports;
  var ARQUIVOS = ["q_velho_testamento.js", "q_profetas.js", "q_versiculos.js", "q_novo_testamento.js", "q_the_chosen.js", "q_lugares.js"];
  var src = root;
  if (isNode) {
    var vm = require("vm"), fs = require("fs"), path = require("path"), ctx = {};
    ARQUIVOS.forEach(function (f) { vm.runInNewContext(fs.readFileSync(path.join(__dirname, f), "utf8"), ctx); });
    src = ctx;
  }

  var TEMAS = {
    velho_testamento: { nome: "Velho Testamento",        curto: "Velho Test.", cor: "#f3dfb0", escuro: "#9a6b1f" },
    profetas:         { nome: "Profetas e Personagens",  curto: "Profetas",    cor: "#e9c9b5", escuro: "#9c4a2a" },
    versiculos:       { nome: "Versículos",              curto: "Versículos",  cor: "#d7e6c4", escuro: "#4f7a2b" },
    novo_testamento:  { nome: "Novo Testamento",         curto: "Novo Test.",  cor: "#c9d8f0", escuro: "#2f5aa0" },
    the_chosen:       { nome: "The Chosen (série de TV)", curto: "The Chosen", cor: "#e5cdea", escuro: "#7a3d8f" },
    lugares:          { nome: "Lugares Bíblicos",        curto: "Lugares",     cor: "#bfe1e0", escuro: "#1f7a78" }
  };
  var SIMBOLOS = { velho_testamento: "📜", profetas: "🧔", versiculos: "📖", novo_testamento: "✝️", the_chosen: "🎬", lugares: "⛰️" };
  Object.keys(SIMBOLOS).forEach(function (k) { TEMAS[k].simbolo = SIMBOLOS[k]; });
  var DIFS = { 1: { nome: "Fácil", cor: "#4f9d69" }, 2: { nome: "Médio", cor: "#e0a030" }, 3: { nome: "Difícil", cor: "#b8402f" } };
  var FONTES = { velho_testamento: "VT_TXT", profetas: "PROFETAS_TXT", versiculos: "VERSICULOS_TXT", novo_testamento: "NOVO_TESTAMENTO_TXT", the_chosen: "THE_CHOSEN_TXT", lugares: "LUGARES_TXT" };

  function norm(s) {
    return String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
      .replace(/ł/g, "l").replace(/[^a-z0-9]+/g, " ").trim();
  }
  var TITULOS = /^(o |a |os |as |dom |dona |d |rei |rainha |imperador |imperatriz |principe |princesa |czar |sultao |presidente |general |marechal |faraó |farao |aiatola |kaiser |sir )+/;
  var ROM = ["", "i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x", "xi", "xii", "xiii", "xiv", "xv", "xvi", "xvii", "xviii", "xix", "xx"];
  function romaniza(s) { return s.replace(/\b(\d{1,2})$/, function (m, n) { return ROM[+n] || n; }); }
  function normSemTitulo(s) { return romaniza(normSemTitulo0(s)); }
  function normSemTitulo0(s) { return norm(s).replace(TITULOS, "").replace(/ (o|a) (grande|terrivel|conquistador|magnifico|catolica)$/, " $2"); }

  function lev(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    var prev = [], cur, i, j;
    for (j = 0; j <= b.length; j++) prev[j] = j;
    for (i = 1; i <= a.length; i++) {
      cur = [i];
      for (j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = cur;
    }
    return prev[b.length];
  }


  var Q = [], id = 0;
  function add(q) { q.id = id++; q.aceitas = [q.resposta].concat(q.variantes || []).filter(Boolean); Q.push(q); }
  function parse(txt, fn) { String(txt || "").split("\n").map(function (l) { return l.trim(); }).filter(function (l) { return /^[123]\|/.test(l); }).forEach(function (l) { fn(l.split("|")); }); }
  // Formato: dif|grupo|pergunta|resposta|variantes(;)|erradas(;) — grupo começando com * = sem alternativas (digitar)
  Object.keys(FONTES).forEach(function (tema) {
    parse(src[FONTES[tema]], function (p) {
      var grupo = p[1], dig = grupo.charAt(0) === "*"; if (dig) grupo = grupo.slice(1);
      var q = { tema: tema, dif: +p[0], grupo: grupo, pergunta: p[2], resposta: p[3], variantes: (p[4] || "").split(";").filter(Boolean), erradas: (p[5] || "").split(";").filter(Boolean) };
      if (dig) q.digitar = true;
      add(q);
    });
  });

  // Índice de todas as respostas aceitas: um palpite que é exatamente outra resposta do banco não ganha tolerância a erro de digitação.
  var INDICE = {};
  Q.forEach(function (q) { q.aceitas.forEach(function (a) { INDICE[normSemTitulo(a)] = q.id; }); });
  function confere(q, digitado) {
    if (q.exato) return norm(digitado) === norm(q.resposta);
    var d = norm(digitado), d2 = normSemTitulo(digitado);
    if (!d) return false;
    var dono = INDICE[d2];
    for (var i = 0; i < q.aceitas.length; i++) {
      var a = norm(q.aceitas[i]), a2 = normSemTitulo(q.aceitas[i]);
      if (d === a || d2 === a2 || d === a2 || d2 === a) return true;
      var tol = a2.length >= 14 ? 2 : a2.length >= 6 ? 1 : 0;
      // Números romanos e algarismos precisam bater exatamente (Luís XIV ≠ Luís XV)
      var num = /\b([ivxlc]+|\d+)$/;
      var na = a2.match(num), nd = d2.match(num);
      if ((na ? na[0] : "") !== (nd ? nd[0] : "")) continue;
      if (tol && dono === undefined && lev(d2, a2) <= tol) return true;
    }
    return false;
  }

  function rand(rng) { return rng ? rng() : Math.random(); }
  function shuffle(a, rng) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rand(rng) * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }


  function rand(rng) { return rng ? rng() : Math.random(); }
  function shuffle(a, rng) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rand(rng) * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  // Alternativas: 1 correta + (n-1) erradas — primeiro as escritas à mão, depois respostas do mesmo grupo e do mesmo tema.
  function alternativas(q, n, rng) {
    var bloqueadas = {}; q.aceitas.forEach(function (a) { bloqueadas[norm(a)] = 1; bloqueadas[normSemTitulo(a)] = 1; });
    var escolhidas = [], vistos = {};
    function pega(txt) {
      if (escolhidas.length >= n - 1) return;
      var k = norm(txt), k2 = normSemTitulo(txt);
      if (!k || vistos[k] || bloqueadas[k] || bloqueadas[k2]) return;
      vistos[k] = 1; escolhidas.push(txt);
    }
    var mesmo = Q.filter(function (o) { return o.tema === q.tema && o.id !== q.id; });
    // Pegadinhas: "Linkin Park" entre as erradas aparece sempre, mesmo nas rodadas de 4 opções.
    if (q.erradas && q.erradas.length) { q.erradas.filter(function (x) { return norm(x) === "linkin park"; }).forEach(pega); shuffle(q.erradas.slice(), rng).forEach(pega); }
    // "Linkin Park" só entra como alternativa quando a pergunta o lista nas erradas (pegadinhas aprovadas).
    var podeLP = !!(q.erradas && q.erradas.some(function (x) { return norm(x) === "linkin park"; }));
    function pegaResp(o) { if (!podeLP && norm(o.resposta) === "linkin park") return; pega(o.resposta); }
    shuffle(mesmo.filter(function (o) { return o.grupo === q.grupo; }), rng).forEach(pegaResp);
    shuffle(mesmo.slice(), rng).forEach(pegaResp);
    var ops = shuffle(escolhidas.concat([q.resposta]), rng);
    return { opcoes: ops, correta: ops.indexOf(q.resposta) };
  }

  function filtra(temas, dif) {
    return Q.filter(function (q) { return (!temas || temas.indexOf(q.tema) >= 0) && (!dif || q.dif === dif); });
  }

  var VERSAO = "b2"; // subir a cada publicação: cliente com versão diferente recarrega sozinho
  var Rapidos = isNode ? require("./modos_rapidos.js") : root.ModosRapidos;
  // Modos rápidos (os tipos internos "bandeira" e "artes" foram mantidos para não mexer no motor de salas):
  // bandeira = Modo Relâmpago (todos os temas, fácil/médio) · artes = Modo Versículos (tema Versículos)
  function geraRapido(filtro, usados, rng) {
    rng = rng || Math.random;
    var pool = Q.filter(function (q) { return !q.digitar && filtro(q); });
    var livres = pool.filter(function (q) { return usados.indexOf("q:" + q.id) < 0; });
    if (!livres.length) livres = pool;
    var q = livres[Math.floor(rng() * livres.length)];
    var alt = alternativas(q, 4, rng);
    return { texto: q.pergunta, img: null, bandeira: false, opcoes: alt.opcoes, correta: alt.correta, chave: "q:" + q.id, resposta: q.resposta, tema: q.tema };
  }
  function geraBandeira(usados, rng) { return geraRapido(function (q) { return q.dif <= 2; }, usados, rng); }
  function geraArte(usados, rng) { return geraRapido(function (q) { return q.tema === "versiculos"; }, usados, rng); }
  var API = { VERSAO: VERSAO, TEMAS: TEMAS, DIFS: DIFS, perguntas: Q, confere: confere, alternativas: alternativas, filtra: filtra, norm: norm, shuffle: shuffle, geraBandeira: geraBandeira, geraArte: geraArte, RAPIDOS: Rapidos || null };
  if (isNode) module.exports = API; else root.Banco = API;
})(this);
