// Confere as 15 pegadinhas "Quem disse isso?" (Linkin Park x Bíblia) e os 6 personagens jogáveis.
const fs = require("fs"), path = require("path");
const B = require("../public/shared/bank.js");
let falhas = 0; const ok = (c, m) => { if (!c) { falhas++; console.error("FALHA:", m); } };
const novas = B.perguntas.filter((q) => q.pergunta.startsWith("Quem disse isso?"));
ok(novas.length === 15, "15 perguntas novas (veio " + novas.length + ")");
const textos = novas.map((q) => q.pergunta); ok(new Set(textos).size === 15, "sem perguntas repetidas entre os temas");
for (const [tema, total, lp] of [["versiculos", 8, 4], ["profetas", 7, 3]]) {
  const s = novas.filter((q) => q.tema === tema);
  ok(s.length === total, tema + ": " + total + " perguntas novas (veio " + s.length + ")");
  ok(s.filter((q) => q.resposta === "Linkin Park").length === lp, tema + ": " + lp + " com resposta Linkin Park");
  ok(s.filter((q) => q.resposta !== "Linkin Park").length === total - lp, tema + ": " + (total - lp) + " com resposta bíblica");
}
for (const q of novas) {
  ok(q.erradas.length >= 5, "pelo menos 5 erradas: " + q.pergunta);
  for (let i = 0; i < 100; i++) for (const n of [4, 6]) {
    const a = B.alternativas(q, n);
    ok(a.opcoes.length === n && new Set(a.opcoes.map(B.norm)).size === n && a.opcoes[a.correta] === q.resposta, "alternativas válidas (" + n + "): " + q.pergunta);
    if (q.resposta !== "Linkin Park") ok(a.opcoes.includes("Linkin Park"), "Linkin Park sempre nas opções (" + n + "): " + q.pergunta);
    else ok(a.opcoes.filter((o) => o !== "Linkin Park").every((o) => o !== "Linkin Park"), "distratores bíblicos");
  }
  if (q.resposta === "Linkin Park") ok(B.confere(q, "linkin park") && B.confere(q, "LinkinPark"), "variantes de Linkin Park aceitas");
}
// Linkin Park não vaza como alternativa de outras perguntas
let leak = 0;
for (const q of B.perguntas.filter((x) => !novas.includes(x))) for (let i = 0; i < 30; i++) for (const n of [4, 6]) if (B.alternativas(q, n).opcoes.includes("Linkin Park")) leak++;
ok(leak === 0, "Linkin Park não aparece em perguntas fora das pegadinhas (vazou " + leak + ")");
// Personagens
global.window = {};
require("../public/personagens.js");
const P = global.window.Personagens;
ok(P.NOMES.length === 6 && P.NOMES.includes("Rael") && P.NOMES.includes("Lari"), "6 personagens, com Rael e Lari: " + P.NOMES.join(", "));
for (let i = 0; i < 6; i++) ok(/<svg/.test(P.html(i, "#c9a227")), "desenho do personagem " + i);
const srv = fs.readFileSync(path.join(__dirname, "..", "server.js"), "utf8");
ok(/v >= 0 && v < 6 \? v : 0/.test(srv), "servidor aceita personagens 0 a 5");
const app = fs.readFileSync(path.join(__dirname, "..", "public", "app.js"), "utf8");
ok(/v < Personagens\.NOMES\.length/.test(app), "cliente aceita todos os personagens da lista");
// Socket: escolher Rael (4) e Lari (5)
const { io } = require("socket.io-client");
const URL = process.env.URL || "http://localhost:3130";
(async () => {
  for (const [nome, id] of [["Rael", 4], ["Lari", 5]]) {
    const s = io(URL, { transports: ["websocket"], forceNew: true });
    await new Promise((r) => s.on("connect", r));
    await new Promise((r) => s.emit("ola", { nome, perso: id }, r));
    let st = null; s.on("sala", (x) => (st = x));
    const c = await new Promise((r) => s.emit("criar", "Sala " + nome, r));
    await new Promise((r) => setTimeout(r, 300));
    const eu = st && st.jogadores.find((p) => p.nome === nome);
    ok(c && c.id && eu && eu.perso === id, nome + " entra na sala com o personagem " + id + " (veio " + (eu && eu.perso) + ")");
    s.close();
  }
  const c = B.perguntas.reduce((a, q) => ((a[q.tema] = (a[q.tema] || 0) + 1), a), {});
  console.log("Perguntas por tema:", JSON.stringify(c), "| total:", B.perguntas.length);
  console.log(falhas ? "RESULTADO: FALHOU (" + falhas + ")" : "RESULTADO: OK");
  process.exit(falhas ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
