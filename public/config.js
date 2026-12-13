// Endereço do servidor multiplayer. Vazio = mesmo endereço do site (servidor Node único, como em quizzble-biblico.onrender.com).
// No site estático (quizzble-biblico-jogo.onrender.com) o servidor fica em outro endereço: a tela de espera em português
// (acordar.js) avisa enquanto o servidor gratuito do Render acorda.
(function () {
  var h = location.hostname;
  var SERVIDORES = { "quizzble-biblico-jogo.onrender.com": "https://quizzble-biblico.onrender.com" };
  var url = SERVIDORES[h] || "";
  // só para testes locais: http://localhost:3000/?servidor=http://localhost:4000
  if ((h === "localhost" || h === "127.0.0.1") && /[?&]servidor=/.test(location.search)) url = new URLSearchParams(location.search).get("servidor") || "";
  window.LAB_SERVIDOR = url;
  window.LAB_JOGO = {
    nome: "Quizzble Bíblico",
    outro: {
      nome: "Quizzble",
      url: "https://quizzble-jogo.onrender.com",
      titulo: "Quizzble original 🎲",
      texto: "Duelos de conhecimento geral em tabuleiro para até 4 jogadores: 2.692 perguntas de História, Geografia, Ciências e mais, e o Modo Bandeira com 196 países.",
      cta: "Jogar o Quizzble original"
    }
  };
})();
