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

  // Estilo chibi de anime de aventuras: trazo negro grueso, colores vivos, mirada decidida y sonrisa enérgica.
  var T = 'stroke="#111" stroke-width="2.2" stroke-linejoin="round"';
  function figura(piel, ropa, extra, opc) {
    opc = opc || {};
    var h = '<ellipse cx="50" cy="94" rx="21" ry="4" fill="rgba(0,0,0,.2)"/>';
    if (opc.capa) h += '<path d="M30,66 L18,92 L82,92 L70,66Z" fill="' + opc.capa + '" ' + T + '/>';
    h += '<rect x="36" y="65" width="28" height="26" rx="6" fill="' + ropa + '" ' + T + '/>';
    h += '<path d="M44,65 l6,9 l6,-9" fill="' + piel + '" ' + T + '/>';
    h += '<rect x="29" y="67" width="9" height="17" rx="4.5" fill="' + ropa + '" ' + T + '/><rect x="62" y="67" width="9" height="17" rx="4.5" fill="' + ropa + '" ' + T + '/>';
    h += '<circle cx="33.5" cy="86" r="4" fill="' + piel + '" ' + T + '/><circle cx="66.5" cy="86" r="4" fill="' + piel + '" ' + T + '/>';
    h += '<path d="M24,44 C24,24 76,24 76,44 L76,52 C76,66 64,72 50,72 C36,72 24,66 24,52Z" fill="' + piel + '" ' + T + '/>';
    // ojos decididos con cejas inclinadas
    h += '<path d="M33,43 l11,3 M67,43 l-11,3" stroke="#111" stroke-width="3" stroke-linecap="round"/>';
    h += '<ellipse cx="39" cy="51" rx="4.2" ry="5" fill="#fff" stroke="#111" stroke-width="1.6"/><ellipse cx="61" cy="51" rx="4.2" ry="5" fill="#fff" stroke="#111" stroke-width="1.6"/>';
    h += '<circle cx="40" cy="52" r="2.4" fill="#111"/><circle cx="60" cy="52" r="2.4" fill="#111"/>';
    // sonrisa grande con dientes
    h += '<path d="M38,59 Q50,72 62,59 Z" fill="#7a1f1f" ' + T + '/><path d="M40,60 Q50,63 60,60" fill="none" stroke="#fff" stroke-width="2.4"/>';
    if (opc.cicatriz) h += '<path d="M64,41 l8,14 M65,47 l5,-2 M67,51 l5,-2" stroke="#9b3b32" stroke-width="1.6" stroke-linecap="round"/>';
    return h + (extra || '');
  }

  var TRIPULANTES = [
    function (p) { // capitán: sombrero de tres picos con pluma y barba
      return figura(p, '#c0392b',
        '<path d="M34,62 q16,12 32,0 q-2,8 -16,9 q-14,-1 -16,-9z" fill="#5a3b1e"/>' +
        '<path d="M14,30 C24,6 76,6 86,30 C70,22 30,22 14,30Z" fill="#2b2b33" stroke="#111" stroke-width="1.2"/>' +
        '<path d="M18,28 h64" stroke="#d4a72c" stroke-width="2.5"/>' +
        '<path d="M74,16 q10,-14 20,-8 q-8,4 -16,12z" fill="#f0b93a" stroke="#111" stroke-width="1.5"/><circle cx="50" cy="18" r="4" fill="#f4ead2" stroke="#111" stroke-width="1.2"/>', { capa: '#1d3f8f' });
    },
    function (p) { // espadachín: pañuelo de lunares y alfanje a la espalda
      return '<path d="M74,20 L88,88" stroke="#9aa3ad" stroke-width="4" stroke-linecap="round"/><path d="M70,22 h10" stroke="#6b3f1d" stroke-width="5" stroke-linecap="round"/>' +
        figura(p, '#27ae60',
        '<path d="M22,40 C22,14 78,14 78,40 C66,30 34,30 22,40Z" fill="#2c6fb3"/>' +
        '<circle cx="36" cy="28" r="2.2" fill="#fff"/><circle cx="50" cy="24" r="2.2" fill="#fff"/><circle cx="64" cy="28" r="2.2" fill="#fff"/>' +
        '<path d="M22,38 q-9,6 -7,15 q6,-4 10,-9z" fill="#2c6fb3" stroke="#111" stroke-width="1.5"/>', { cicatriz: true });
    },
    function (p) { // navegante: gorra de marinero y catalejo
      return figura(p, '#f39c12',
        '<path d="M22,36 C22,16 78,16 78,36Z" fill="#f4f4f4" stroke="#1e4f7a" stroke-width="1.5"/>' +
        '<rect x="20" y="32" width="60" height="7" rx="3.5" fill="#1e4f7a"/>' +
        '<path d="M64,80 L90,70" stroke="#b8862c" stroke-width="6" stroke-linecap="round"/><path d="M84,72 L92,69" stroke="#6b4a24" stroke-width="7" stroke-linecap="round"/>');
    },
    function (p) { // cocinero: gorro de chef y bigote
      return figura(p, '#f4f4f4',
        '<path d="M38,60 q6,-4 12,0 q6,-4 12,0" fill="none" stroke="#4a2c14" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="30" y="20" width="40" height="9" fill="#fff" stroke="#bbb"/>' +
        '<circle cx="36" cy="13" r="9" fill="#fff" stroke="#bbb"/><circle cx="50" cy="9" r="11" fill="#fff" stroke="#bbb"/><circle cx="64" cy="13" r="9" fill="#fff" stroke="#bbb"/>' +
        '<path d="M45,70 l5,6 l5,-6" fill="#c0392b"/>');
    },
    function (p) { // médica: gafas redondas, coleta y maletín con cruz
      return figura(p, '#e9f1f4',
        '<path d="M22,40 C20,14 80,14 78,40 C70,28 30,28 22,40Z" fill="#7a4a2a"/><circle cx="80" cy="34" r="7" fill="#7a4a2a"/>' +
        '<circle cx="39" cy="50" r="8" fill="none" stroke="#333" stroke-width="1.8"/><circle cx="61" cy="50" r="8" fill="none" stroke="#333" stroke-width="1.8"/><path d="M47,50 h6" stroke="#333" stroke-width="1.8"/>' +
        '<rect x="64" y="76" width="20" height="14" rx="3" fill="#8a2c22" stroke="#111" stroke-width="1.8"/><path d="M74,79 v8 M70,83 h8" stroke="#fff" stroke-width="2.5"/>', { capa: '#2e8b57' });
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
