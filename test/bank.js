// Valida o banco de perguntas do Quizzble Bíblico (sem servidor).
const B = require("../public/shared/bank.js");
let falhas = 0;
const ok = (c, m) => { if (!c) { falhas++; console.error("FALHA:", m); } };
const TEMAS = ["velho_testamento", "profetas", "versiculos", "novo_testamento", "the_chosen", "lugares"];
ok(JSON.stringify(Object.keys(B.TEMAS)) === JSON.stringify(TEMAS), "6 temas na ordem certa");
const cont = {};
for (const t of TEMAS) {
  cont[t] = { 1: 0, 2: 0, 3: 0, total: 0 };
  for (const q of B.perguntas.filter((x) => x.tema === t)) { cont[t][q.dif]++; cont[t].total++; }
  ok(cont[t].total >= 45, t + " tem pelo menos 45 perguntas");
  ok(cont[t][1] && cont[t][2] && cont[t][3], t + " tem as 3 dificuldades");
  ok(B.TEMAS[t].simbolo && B.TEMAS[t].cor && B.TEMAS[t].escuro, t + " tem símbolo e cores");
}
const vistos = new Set();
for (const q of B.perguntas) {
  const k = q.tema + "|" + q.pergunta;
  ok(!vistos.has(k), "pergunta repetida: " + q.pergunta); vistos.add(k);
  ok(q.pergunta && q.resposta && [1, 2, 3].includes(q.dif), "campos: " + q.pergunta);
  ok(q.erradas.length >= 3, "pelo menos 3 erradas: " + q.pergunta);
  for (const n of [4, 6]) {
    const a = B.alternativas(q, n);
    ok(a.opcoes.length === n && a.opcoes[a.correta] === q.resposta, "alternativas (" + n + "): " + q.pergunta);
    ok(new Set(a.opcoes.map(B.norm)).size === n, "alternativas sem repetição: " + q.pergunta);
  }
  ok(q.aceitas.every((v) => B.confere(q, v)), "aceita resposta e variantes: " + q.pergunta);
  ok(!B.confere(q, "resposta totalmente errada xyz"), "recusa resposta errada: " + q.pergunta);
}
for (const tipo of ["bandeira", "artes"]) {
  const usados = [];
  for (let i = 0; i < 30; i++) { const r = tipo === "artes" ? B.geraArte(usados) : B.geraBandeira(usados); ok(r.opcoes.length === 4 && r.opcoes[r.correta] === r.resposta, "modo rápido " + tipo); if (tipo === "artes") ok(r.tema === "versiculos", "Modo Versículos só usa o tema Versículos"); usados.push(r.chave); }
}
// O navegador precisa carregar os 6 bancos de perguntas antes do bank.js (senão o Modo solo fica com 0 cartas).
const html = require("fs").readFileSync(require("path").join(__dirname, "..", "public", "index.html"), "utf8");
const posBank = html.indexOf("shared/bank.js");
for (const f of ["q_velho_testamento", "q_profetas", "q_versiculos", "q_novo_testamento", "q_the_chosen", "q_lugares"]) {
  const i = html.indexOf("shared/" + f + ".js");
  ok(i > 0 && i < posBank, "index.html carrega " + f + ".js antes de bank.js");
}
console.log("Perguntas por tema:", JSON.stringify(cont), "| total:", B.perguntas.length);
console.log(falhas ? "RESULTADO: FALHOU (" + falhas + ")" : "RESULTADO: OK");
process.exit(falhas ? 1 : 0);
