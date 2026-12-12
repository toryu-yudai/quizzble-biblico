// Modos rápidos do Quizzble Bíblico. Usado no navegador e no servidor.
// Os tipos internos "bandeira" e "artes" foram mantidos para não mexer no motor de salas.
(function (root) {
  var isNode = typeof module !== "undefined" && module.exports;
  var MODOS = {
    bandeira: { nome: "Modo Relâmpago", descricao: "Perguntas fáceis e médias de todos os temas, 10 segundos cada.", tempo: 10000 },
    artes:    { nome: "Modo Versículos", descricao: "Complete versículos e descubra o livro ou quem disse, 15 segundos cada.", tempo: 15000 }
  };
  function nome(tipo) { return (MODOS[tipo] || MODOS.bandeira).nome; }
  function tempo(tipo) { return (MODOS[tipo] || MODOS.bandeira).tempo; }
  var API = { MODOS: MODOS, nome: nome, tempo: tempo };
  if (isNode) module.exports = API; else root.ModosRapidos = API;
})(this);
