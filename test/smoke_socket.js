// Teste de fumaça ao vivo: HTTP 200, criação de sala, tabuleiro com os 6 temas, perguntas de todos os temas e modos rápidos.
const { io } = require("socket.io-client");
const B = require("../public/shared/bank.js");
const URL = process.env.URL || "http://localhost:3130";
let falhas = 0; const ok = (c, m) => { if (!c) { falhas++; console.error("FALHA:", m); } else console.log("ok -", m); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const con = async (nome) => { const s = io(URL, { transports: ["websocket"], forceNew: true }); await new Promise((r) => s.on("connect", r)); const me = await new Promise((r) => s.emit("ola", { nome }, r)); return { s, me }; };
(async () => {
  const r = await fetch(URL + "/"); const html = await r.text();
  ok(r.status === 200 && html.includes("Quizzble <span>Bíblico</span>"), "GET / → 200 com a marca Quizzble Bíblico");
  ok(html.includes("yudaitoryu@gmail.com") && html.includes("wa.me/5544988507754") && html.includes('data-copiar="44988507754"'), "contatos (e-mail, WhatsApp, Pix) na página");
  ok(html.includes("Criado por Daniel Isamu") && !/aizon/i.test(html), "crédito Criado por Daniel Isamu");
  for (const f of ["/shared/bank.js", "/shared/q_the_chosen.js", "/personagens.js", "/manifest.webmanifest", "/img/quizzble-512.png"]) { const x = await fetch(URL + f); ok(x.status === 200, "GET " + f + " → 200"); }
  // Multiplayer: 2 jogadores, sala, tabuleiro e perguntas
  const A = await con("Pedro"), Bb = await con("Marta");
  const c = await new Promise((res) => A.s.emit("criar", "Sala de teste", res)); ok(c && c.id, "sala criada (" + (c && c.id) + ")");
  const e = await new Promise((res) => Bb.s.emit("entrar", c.id, res)); ok(e && e.ok, "segundo jogador entrou");
  const temasTab = new Set(), temasPerg = new Set(); let ultimo = null; const textos = new Set();
  A.s.on("sala", (st) => { ultimo = st; const g = st.jogo; if (!g) return; g.tabuleiro.forEach((x) => x.tipo === "tema" && temasTab.add(x.tema)); if (g.pergunta && g.pergunta.tema) { temasPerg.add(g.pergunta.tema); textos.add(g.pergunta.texto); } });
  const ini = await new Promise((res) => A.s.emit("iniciar", res)); ok(ini && ini.ok, "partida iniciada");
  await sleep(300);
  ok(["velho_testamento", "profetas", "versiculos", "novo_testamento", "the_chosen", "lugares"].every((t) => temasTab.has(t)), "tabuleiro contém os 6 temas: " + [...temasTab].join(", "));
  const porTok = { [A.me.curto]: A, [Bb.me.curto]: Bb };
  const t0 = Date.now(); let rodadas = 0;
  while (Date.now() - t0 < 60000 && temasPerg.size < 6) {
    await sleep(20); const st = ultimo; if (!st || !st.jogo) continue; const g = st.jogo; if (g.fase === "fim") { await new Promise((res) => A.s.emit("iniciar", res)); continue; }
    const vez = porTok[st.jogadores[g.vez].token];
    if (g.fase === "rolar") { const alvo = g.tabuleiro.map((x, i) => ({ x, i })).filter(({ x }) => x.tipo === "tema" && !temasPerg.has(x.tema)).map(({ i }) => i); const p = st.jogadores[g.vez].pos, n = g.tabuleiro.length; const d = alvo.map((i) => (i - p + n) % n).filter((d) => d >= 1 && d <= 6)[0] || 1 + Math.floor(Math.random() * 6); vez.s.emit("teste:dados", [d]); vez.s.emit("rolar"); rodadas++; }
    if (g.fase === "direcao") vez.s.emit("direcao", 1);
    if (g.fase === "pergunta" && !g.pergunta.encerrada) for (const k of g.pergunta.quem) { const b = porTok[k]; if (g.pergunta.respostas[k] === undefined) b.s.emit("responder", g.pergunta.digitam.includes(k) ? g.pergunta._resposta : g.pergunta._correta); }
    if (g.fase === "escolhaDesafio" && g.escolhaDesafio) porTok[g.escolhaDesafio.quem].s.emit("desafio", "vida");
    if (g.fase === "sorte" && g.sorte) porTok[g.sorte.quem].s.emit("sorte", 0);
    if (g.fase === "sorteAlvo" && g.sorte) { const o = st.jogadores.find((p) => p.vivo && p.token !== g.sorte.quem); o && porTok[g.sorte.quem].s.emit("sorteAlvo", o.token); }
    if (g.fase === "cartas" && g.cartas) porTok[g.cartas.alvo].s.emit("carta", 0);
  }
  ok(temasPerg.size === 6, "perguntas sorteadas no tabuleiro de todos os 6 temas: " + [...temasPerg].join(", ") + " (" + textos.size + " perguntas, " + rodadas + " jogadas)");
  ok([...textos].every((t) => B.perguntas.some((q) => q.pergunta === t)), "todas as perguntas vistas existem no banco");
  // Sorteio por tema e dificuldade (mesmo filtro do servidor)
  const comb = []; for (const t of Object.keys(B.TEMAS)) for (const d of [1, 2, 3]) comb.push(B.perguntas.filter((q) => q.tema === t && q.dif === d).length > 0);
  ok(comb.every(Boolean), "há pergunta para cada combinação tema × dificuldade (18 casas possíveis)");
  // Modos rápidos solo
  for (const tipo of ["bandeira", "artes"]) {
    const C = await con("Solo " + tipo); let st = null; C.s.on("sala", (x) => (st = x));
    const cr = await new Promise((res) => C.s.emit("criarRapido", { tipo, nome: "r", solo: true }, res)); await sleep(300);
    ok(cr && !cr.erro && st && st.rapido && st.rapido.pergunta && st.rapido.pergunta.opcoes.length === 4, (tipo === "artes" ? "Modo Versículos" : "Modo Relâmpago") + " gera pergunta com 4 opções: " + (st && st.rapido && st.rapido.pergunta && st.rapido.pergunta.texto.slice(0, 60)));
    C.s.close();
  }
  A.s.close(); Bb.s.close();
  console.log(falhas ? "RESULTADO: FALHOU (" + falhas + ")" : "RESULTADO: OK");
  process.exit(falhas ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
