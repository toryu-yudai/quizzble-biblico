// Personagens do Quizzble Bíblico: 6 bonequinhos originais em SVG (pastor, profetisa, pescador, ovelhinha, Rael e Lari). A roupa usa a cor do jogador.
(function () {
  var NOMES = ["Pastor", "Profetisa", "Pescador", "Ovelhinha", "Rael", "Lari"];
  function olhos(x1, x2, y, fechado, cor) {
    cor = cor || "#1f2937";
    return fechado
      ? '<path d="M' + (x1 - 1.6) + " " + y + "h3.2M" + (x2 - 1.6) + " " + y + 'h3.2" stroke="' + cor + '" stroke-width="1.2" stroke-linecap="round"/>'
      : '<ellipse cx="' + x1 + '" cy="' + y + '" rx="1.4" ry="1.8" fill="' + cor + '"/><ellipse cx="' + x2 + '" cy="' + y + '" rx="1.4" ry="1.8" fill="' + cor + '"/>' +
        '<circle cx="' + (x1 + 0.5) + '" cy="' + (y - 0.7) + '" r=".45" fill="#fff"/><circle cx="' + (x2 + 0.5) + '" cy="' + (y - 0.7) + '" r=".45" fill="#fff"/>';
  }
  var SOMBRA = '<ellipse cx="20" cy="46" rx="11" ry="2" fill="rgba(0,0,0,.2)"/>';
  var PELE = "#f6c9a4", BOCHECHA = '<circle cx="13.8" cy="21" r="1.6" fill="#ff8fa3" opacity=".55"/><circle cx="26.2" cy="21" r="1.6" fill="#ff8fa3" opacity=".55"/>';
  var SORRISO = '<path d="M18 22.3q2 1.6 4 0" stroke="#7c2d12" stroke-width="1" fill="none" stroke-linecap="round"/>';
  function corpo(cor) {
    return '<rect x="14.5" y="38" width="4.6" height="7" rx="2" fill="#334155"/><rect x="20.9" y="38" width="4.6" height="7" rx="2" fill="#334155"/>' +
      '<path d="M11 40q0-12 9-12t9 12z" fill="' + cor + '" stroke="rgba(0,0,0,.25)" stroke-width=".8"/>';
  }
  var DESENHO = [
    // 0 Pastor: túnica na cor do jogador, lenço na cabeça e cajado
    function (cor, f) {
      return SOMBRA + '<path d="M31 44V12q0-4 3-4t3 3" stroke="#8b5a2b" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
        '<rect x="15" y="40" width="4" height="5" rx="1.5" fill="#7c5a3a"/><rect x="21" y="40" width="4" height="5" rx="1.5" fill="#7c5a3a"/>' +
        '<path d="M11 42q0-14 9-14t9 14z" fill="' + cor + '" stroke="rgba(0,0,0,.25)" stroke-width=".8"/><path d="M19 28h2v14h-2z" fill="rgba(255,255,255,.35)"/>' +
        '<circle cx="11.5" cy="36" r="2" fill="' + PELE + '"/><circle cx="29.5" cy="35" r="2" fill="' + PELE + '"/>' +
        '<circle cx="20" cy="17" r="10" fill="' + PELE + '"/>' +
        '<path d="M8.8 19Q8 5.5 20 5.5T31.2 19L29 17Q27 9.5 20 9.5T11 17z" fill="#f4ead0" stroke="rgba(0,0,0,.2)" stroke-width=".6"/>' +
        '<path d="M10.5 12.5h19" stroke="' + cor + '" stroke-width="1.6"/>' +
        '<path d="M13.5 22q6.5 7 13 0-1 6-6.5 6.2T13.5 22z" fill="#5b3a1e"/>' +
        olhos(16.5, 23.5, 17.5, f) + BOCHECHA;
    },
    // 1 Profetisa: véu longo e manto na cor do jogador
    function (cor, f) {
      return SOMBRA + '<path d="M8.5 20q-2 16 3 24h17q5-8 3-24z" fill="#f4ead0" stroke="rgba(0,0,0,.18)" stroke-width=".6"/>' +
        '<path d="M11 44 15 28h10l4 16z" fill="' + cor + '" stroke="rgba(0,0,0,.25)" stroke-width=".8"/>' +
        '<circle cx="12.6" cy="35" r="1.9" fill="' + PELE + '"/><circle cx="27.4" cy="35" r="1.9" fill="' + PELE + '"/>' +
        '<circle cx="20" cy="17.5" r="9.5" fill="' + PELE + '"/>' +
        '<path d="M8.5 21Q7.5 5 20 5t11.5 16Q30 10 20 10T8.5 21z" fill="#f4ead0" stroke="rgba(0,0,0,.18)" stroke-width=".6"/>' +
        '<path d="M12.5 12.5Q20 9 27.5 12.5" stroke="#3b2314" stroke-width="2.2" fill="none"/><circle cx="20" cy="10.8" r="1.1" fill="#d4ad3c"/>' +
        olhos(16.5, 23.5, 18, f) + '<path d="M14.6 16.3l-1-.9M25.4 16.3l1-.9" stroke="#1f2937" stroke-width=".7" stroke-linecap="round"/>' + BOCHECHA + SORRISO;
    },
    // 2 Pescador: barba, faixa na testa e rede no ombro
    function (cor, f) {
      return SOMBRA + '<rect x="14.5" y="38" width="4.6" height="7" rx="2" fill="#5b4636"/><rect x="20.9" y="38" width="4.6" height="7" rx="2" fill="#5b4636"/>' +
        '<path d="M11 40q0-12 9-12t9 12z" fill="' + cor + '" stroke="rgba(0,0,0,.25)" stroke-width=".8"/>' +
        '<path d="M12 31l10 9M16 29l10 9M12 35l6-6M14 38l8-8" stroke="#c8b07a" stroke-width=".7"/>' +
        '<circle cx="11.5" cy="36" r="2" fill="' + PELE + '"/><circle cx="28.5" cy="36" r="2" fill="' + PELE + '"/>' +
        '<circle cx="20" cy="17" r="10" fill="' + PELE + '"/>' +
        '<path d="M10 16Q9.5 6 20 6.2T30 16Q29 11 20 11.2T10 16z" fill="#3b2a1a"/><path d="M10.2 12.6Q20 9.5 29.8 12.6" stroke="' + cor + '" stroke-width="1.5" fill="none"/>' +
        '<path d="M10.6 19q1 9.5 9.4 9.5T29.4 19q-2 4-4 4.2-2.5-2-5.4-2t-5.4 2q-2-.2-4-4.2z" fill="#3b2a1a"/>' +
        olhos(16.5, 23.5, 17.5, f) + '<path d="M18.2 23.2q1.8 1 3.6 0" stroke="#f6c9a4" stroke-width=".9" fill="none" stroke-linecap="round"/>';
    },
    // 3 Ovelhinha: cordeiro fofinho com lacinho na cor do jogador
    function (cor, f) {
      return SOMBRA + '<rect x="13" y="37" width="3.4" height="8" rx="1.5" fill="#3f3a36"/><rect x="23.6" y="37" width="3.4" height="8" rx="1.5" fill="#3f3a36"/>' +
        '<g fill="#fbf7ee" stroke="rgba(0,0,0,.15)" stroke-width=".6"><circle cx="13" cy="32" r="5"/><circle cx="20" cy="30" r="6"/><circle cx="27" cy="32" r="5"/><circle cx="16" cy="37" r="4.5"/><circle cx="24" cy="37" r="4.5"/></g>' +
        '<ellipse cx="9.8" cy="15.5" rx="4" ry="2" fill="#3f3a36" transform="rotate(-25 9.8 15.5)"/><ellipse cx="30.2" cy="15.5" rx="4" ry="2" fill="#3f3a36" transform="rotate(25 30.2 15.5)"/>' +
        '<ellipse cx="20" cy="18" rx="8" ry="9" fill="#4a4440"/>' +
        '<g fill="#fbf7ee"><circle cx="15.5" cy="10.5" r="3"/><circle cx="20" cy="9" r="3.4"/><circle cx="24.5" cy="10.5" r="3"/></g>' +
        olhos(16.8, 23.2, 18, f, "#ffffff") + '<ellipse cx="20" cy="22.5" rx="1.4" ry="1" fill="#f9a8b8"/>' +
        '<path d="M15 27l5 2 5-2-1.5 3.5L20 29l-3.5 1.5z" fill="' + cor + '"/>';
    },
    // 4 Rael: rei musculoso (ombros largos, braços fortes) com coroa dourada
    function (cor, f) {
      return SOMBRA + '<rect x="14.4" y="39.5" width="5" height="6" rx="2" fill="#5b4636"/><rect x="20.6" y="39.5" width="5" height="6" rx="2" fill="#5b4636"/>' +
        '<path d="M7 41q-1.5-14 13-14t13 14z" fill="' + cor + '" stroke="rgba(0,0,0,.25)" stroke-width=".8"/>' +
        '<path d="M13.5 30.5q6.5 4.5 13 0" stroke="rgba(0,0,0,.18)" stroke-width=".7" fill="none"/>' +
        '<path d="M20 32v8.5M17.2 35.5h5.6M17.6 38.5h4.8" stroke="rgba(0,0,0,.16)" stroke-width=".6" fill="none" stroke-linecap="round"/>' +
        '<path d="M8.6 30.5q-4.6 1.2-4.2 6t4.6 3.2q2-3.8-.4-9.2z" fill="' + PELE + '" stroke="rgba(0,0,0,.15)" stroke-width=".5"/>' +
        '<path d="M31.4 30.5q4.6 1.2 4.2 6t-4.6 3.2q-2-3.8.4-9.2z" fill="' + PELE + '" stroke="rgba(0,0,0,.15)" stroke-width=".5"/>' +
        '<circle cx="6.6" cy="33.8" r="2.3" fill="' + PELE + '"/><circle cx="33.4" cy="33.8" r="2.3" fill="' + PELE + '"/>' +
        '<path d="M6.2 35.6q1.4.6 2.6-.2M31.2 35.4q1.2.8 2.6.2" stroke="rgba(0,0,0,.18)" stroke-width=".5" fill="none"/>' +
        '<circle cx="20" cy="17.8" r="9.2" fill="' + PELE + '"/>' +
        '<path d="M10.9 16.8Q10.4 7.4 20 7.2T29.1 16.8Q27.3 12.4 24 13L22.4 10.8 20 13 17.4 10.8 16 13.2Q12.8 12.6 10.9 16.8z" fill="#2b1d12"/>' +
        '<path d="M12.6 9.2 12 2.8l4 3.4L20 1.4l4 4.8 4-3.4-.6 6.4z" fill="#e0b93a" stroke="#9a7a1a" stroke-width=".6" stroke-linejoin="round"/><rect x="12.4" y="8.2" width="15.2" height="2.2" rx=".8" fill="#c9a227" stroke="#9a7a1a" stroke-width=".4"/><circle cx="20" cy="9.3" r=".9" fill="#b91c1c"/><circle cx="15" cy="9.3" r=".7" fill="#2563eb"/><circle cx="25" cy="9.3" r=".7" fill="#16a34a"/>' +
        olhos(16.6, 23.4, 18.4, f) + '<path d="M14.8 16.2l3-.6M25.2 16.2l-3-.6" stroke="#2b1d12" stroke-width=".9" stroke-linecap="round"/>' + BOCHECHA + SORRISO;
    },
    // 5 Lari: cabelo longo e coroa dourada
    function (cor, f) {
      return SOMBRA + '<path d="M8.5 19q-2.5 15 3.5 20.5h16q6-5.5 3.5-20.5z" fill="#6b3e1e"/>' +
        '<rect x="15" y="39.5" width="4" height="5.5" rx="2" fill="' + PELE + '"/><rect x="21" y="39.5" width="4" height="5.5" rx="2" fill="' + PELE + '"/>' +
        '<path d="M10.5 42 15 28h10l4.5 14z" fill="' + cor + '" stroke="rgba(0,0,0,.25)" stroke-width=".8"/>' +
        '<circle cx="12.3" cy="35" r="1.9" fill="' + PELE + '"/><circle cx="27.7" cy="35" r="1.9" fill="' + PELE + '"/>' +
        '<circle cx="20" cy="17.5" r="9.5" fill="' + PELE + '"/>' +
        '<path d="M10 18Q9.5 7 20 7T30 18Q27.5 11 20 11.8 12.5 11 10 18z" fill="#6b3e1e"/>' +
        '<path d="M9.6 19q-1.2 9 1 15M30.4 19q1.2 9-1 15" stroke="#5a3318" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
        '<path d="M12.6 9.2 12 2.8l4 3.4L20 1.4l4 4.8 4-3.4-.6 6.4z" fill="#e0b93a" stroke="#9a7a1a" stroke-width=".6" stroke-linejoin="round"/><rect x="12.4" y="8.2" width="15.2" height="2.2" rx=".8" fill="#c9a227" stroke="#9a7a1a" stroke-width=".4"/><circle cx="20" cy="9.3" r=".9" fill="#b91c1c"/><circle cx="15" cy="9.3" r=".7" fill="#2563eb"/><circle cx="25" cy="9.3" r=".7" fill="#16a34a"/>' +
        olhos(16.5, 23.5, 18.2, f) + '<path d="M14.6 16.4l-1-.9M25.4 16.4l1-.9" stroke="#1f2937" stroke-width=".7" stroke-linecap="round"/>' + BOCHECHA + SORRISO;
    }
  ];
  function svg(id, cor, fechado) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 48">' + DESENHO[id] (cor, fechado) + "</svg>"; }
  // Para o DOM: piscar e respirar via CSS (duas camadas: olhos abertos/fechados)
  function html(id, cor) {
    id = DESENHO[id] ? id : 0;
    return '<span class="perso perso-' + id + '"><span class="perso-a">' + svg(id, cor, false) + '</span><span class="perso-f">' + svg(id, cor, true) + "</span></span>";
  }
  // Para o canvas: imagens em cache (aberto/fechado)
  var cache = {};
  function imagem(id, cor, fechado) {
    id = DESENHO[id] ? id : 0;
    var k = id + cor + fechado; if (cache[k]) return cache[k];
    var im = new Image(); im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg(id, cor, fechado)); cache[k] = im; return im;
  }
  window.Personagens = { NOMES: NOMES, html: html, imagem: imagem };
})();
