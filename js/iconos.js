// Ilustraciones originales (SVG) para los círculos de los retos superados:
// frutas misteriosas inventadas y tripulantes pirata genéricos. No copian ningún diseño existente.
(function () {
  // Colores de fondo y de fruta por isla
  var FONDO = ['#ffe9b8', '#e7dcc4', '#d9e6ef', '#ffe2a6', '#e8f1fb', '#d8d4cf', '#ffd9e2', '#f7e0e8', '#ddd6e8', '#fff0b3'];
  var FRUTA = [
    ['#ff8a3d', '#c4541a'], ['#8a5cd6', '#5a3596'], ['#3fb6a8', '#22796f'], ['#f2c230', '#b98a12'], ['#7fc4ff', '#3f86c9'],
    ['#6c6f77', '#3d3f45'], ['#ff6f91', '#c13d62'], ['#d84a3a', '#8f2a1f'], ['#9b7bd1', '#5d3f93'], ['#ffd84d', '#d19b0f']
  ];
  var PIEL = ['#f6d2b0', '#e2b48c', '#c98e62', '#a36b45', '#f1c7a1'];

  function espiral(cx, cy, r, color) {
    // espiral de Arquímedes aproximada
    var d = 'M' + cx + ',' + cy, t;
    for (t = 0; t <= 4 * Math.PI; t += 0.35) {
      var rr = r * t / (4 * Math.PI);
      d += ' L' + (cx + rr * Math.cos(t)).toFixed(1) + ',' + (cy + rr * Math.sin(t)).toFixed(1);
    }
    return '<path d="' + d + '" fill="none" stroke="' + color + '" stroke-width="2.4" stroke-linecap="round"/>';
  }

  function fruta(arco, var_) {
    var c = FRUTA[(arco - 1 + var_ * 3) % FRUTA.length], h = '';
    var formas = [
      '<circle cx="50" cy="56" r="26"/>',                                                      // redonda
      '<path d="M50,26 C68,26 74,44 72,58 C70,76 60,84 50,84 C40,84 30,76 28,58 C26,44 32,26 50,26Z"/>', // pera
      '<path d="M50,28 C64,24 78,36 76,54 C74,74 62,84 50,84 C38,84 26,74 24,54 C22,36 36,24 50,28Z"/>', // manzana
      '<path d="M30,40 C40,26 62,24 72,38 C82,52 74,78 52,82 C30,86 20,56 30,40Z"/>',            // irregular
      '<ellipse cx="50" cy="57" rx="22" ry="28"/>'                                              // alargada
    ];
    var forma = formas[(var_ + arco) % formas.length];
    h += '<g fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.5">' + forma + '</g>';
    h += espiral(41, 52, 10, c[1]) + espiral(60, 64, 9, c[1]) + espiral(52, 74, 6, c[1]);
    h += '<path d="M50,30 q-2,-10 4,-14" fill="none" stroke="#4d3a20" stroke-width="3" stroke-linecap="round"/>';
    h += '<path d="M53,18 q12,-6 18,4 q-10,6 -18,-4z" fill="#4f9f45" stroke="#2f6a2d" stroke-width="1.2"/>';
    h += '<ellipse cx="40" cy="40" rx="5" ry="3" fill="rgba(255,255,255,.55)" transform="rotate(-30 40 40)"/>';
    return h;
  }

  function cara(piel) {
    return '<circle cx="50" cy="56" r="22" fill="' + piel + '" stroke="#5a3b1e" stroke-width="1.5"/>' +
      '<circle cx="42" cy="55" r="2.6" fill="#2b1a0c"/><circle cx="58" cy="55" r="2.6" fill="#2b1a0c"/>' +
      '<path d="M43,66 q7,5 14,0" fill="none" stroke="#5a3b1e" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="37" cy="62" r="3" fill="rgba(230,110,90,.35)"/><circle cx="63" cy="62" r="3" fill="rgba(230,110,90,.35)"/>';
  }

  var TRIPULANTES = [
    function (p) { // capitana/capitán: sombrero de tres picos con pluma y barba corta
      return '<path d="M30,74 q20,14 40,0 q-2,10 -20,12 q-18,-2 -20,-12z" fill="#6b3f1d"/>' + cara(p) +
        '<path d="M24,42 C30,24 70,24 76,42 C66,36 34,36 24,42Z" fill="#2b2b33" stroke="#111" stroke-width="1.2"/>' +
        '<path d="M28,40 h44" stroke="#d4a72c" stroke-width="2.5"/>' +
        '<path d="M66,30 q10,-14 20,-10 q-8,4 -16,14z" fill="#c0392b"/>' +
        '<circle cx="50" cy="33" r="4" fill="#f4ead2"/>';
    },
    function (p) { // espadachín: pañuelo con lunares y alfanje
      return '<path d="M70,30 L84,80" stroke="#9aa3ad" stroke-width="4" stroke-linecap="round"/><path d="M66,30 h10" stroke="#6b3f1d" stroke-width="5" stroke-linecap="round"/>' +
        cara(p) + '<path d="M27,50 C28,30 72,30 73,50 C62,42 38,42 27,50Z" fill="#2c6fb3"/>' +
        '<circle cx="40" cy="40" r="2" fill="#fff"/><circle cx="52" cy="37" r="2" fill="#fff"/><circle cx="63" cy="41" r="2" fill="#fff"/>' +
        '<path d="M27,48 q-8,6 -6,14 q6,-4 10,-8z" fill="#2c6fb3"/>' +
        '<path d="M38,52 h8" stroke="#2b1a0c" stroke-width="2"/>';
    },
    function (p) { // navegante: gorra de marinero y catalejo
      return cara(p) + '<path d="M28,46 C30,30 70,30 72,46Z" fill="#f4f4f4" stroke="#1e4f7a" stroke-width="1.5"/>' +
        '<rect x="28" y="43" width="44" height="6" rx="3" fill="#1e4f7a"/>' +
        '<path d="M60,74 L86,64" stroke="#b8862c" stroke-width="7" stroke-linecap="round"/><path d="M80,66 L88,63" stroke="#6b4a24" stroke-width="8" stroke-linecap="round"/>';
    },
    function (p) { // cocinero: gorro de chef y bigote
      return cara(p) + '<path d="M36,64 q7,-4 14,0 q7,-4 14,0" fill="none" stroke="#4a2c14" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="33" y="34" width="34" height="9" fill="#fff" stroke="#bbb"/>' +
        '<circle cx="38" cy="28" r="9" fill="#fff" stroke="#bbb"/><circle cx="50" cy="24" r="11" fill="#fff" stroke="#bbb"/><circle cx="62" cy="28" r="9" fill="#fff" stroke="#bbb"/>';
    },
    function (p) { // médica/médico: gafas redondas, cinta y maletín con cruz
      return cara(p) + '<circle cx="42" cy="55" r="6" fill="none" stroke="#333" stroke-width="1.8"/><circle cx="58" cy="55" r="6" fill="none" stroke="#333" stroke-width="1.8"/><path d="M48,55 h4" stroke="#333" stroke-width="1.8"/>' +
        '<path d="M28,46 C30,32 70,32 72,46 C62,40 38,40 28,46Z" fill="#7a4a2a"/>' +
        '<rect x="62" y="70" width="22" height="16" rx="3" fill="#8a2c22"/><path d="M73,73 v10 M68,78 h10" stroke="#fff" stroke-width="3"/>';
    }
  ];

  // idx: posición del reto en la isla (0..9). Pares → fruta; impares → tripulante.
  window.iconoReto = function (arco, idx) {
    var cuerpo = idx % 2 === 0
      ? fruta(arco, idx / 2)
      : TRIPULANTES[((idx - 1) / 2) % 5](PIEL[(arco + idx) % PIEL.length]);
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
      '<rect width="100" height="100" fill="' + FONDO[arco - 1] + '"/>' +
      '<circle cx="50" cy="50" r="46" fill="rgba(255,255,255,.35)"/>' + cuerpo + '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };
})();
