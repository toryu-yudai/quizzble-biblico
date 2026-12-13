// npm test: valida o banco, sobe o servidor em modo teste e roda os testes de socket.
const { spawn, spawnSync } = require("child_process");
const path = require("path");
const raiz = path.join(__dirname, "..");
const PORT = process.env.TEST_PORT || "3137";
const URL = "http://localhost:" + PORT;
function roda(arq) { console.log("\n▶ " + arq); const r = spawnSync(process.execPath, [path.join(__dirname, arq)], { stdio: "inherit", env: { ...process.env, URL }, timeout: 300000 }); return r.status === 0; }
(async () => {
  let ok = roda("bank.js");
  const srv = spawn(process.execPath, ["server.js"], { cwd: raiz, env: { ...process.env, PORT, LAB_TEST: "1", TIME_SCALE: "0.05" }, stdio: ["ignore", "pipe", "pipe"] });
  let erros = ""; srv.stderr.on("data", (d) => (erros += d));
  await new Promise((r) => srv.stdout.once("data", r));
  for (const t of ["smoke_socket.js", "linkin_personagens.js", "quick_t149.js", "multi_bots.js"]) ok = roda(t) && ok;
  srv.kill(); await new Promise((r) => srv.once("exit", r));
  if (erros.trim()) { console.error("Erros do servidor:\n" + erros); ok = false; }
  console.log(ok ? "\nTODOS OS TESTES: OK" : "\nTODOS OS TESTES: FALHOU");
  process.exit(ok ? 0 : 1);
})();
