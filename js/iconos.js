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

  // Frutas misteriosas inventadas: forma, color, dibujo de la piel y un emblema de su poder.
  var EMBLEMA = [
    '<path d="M50,6 C58,16 62,20 56,28 C64,26 64,16 62,12 C70,20 66,34 50,36 C34,34 32,22 40,14 C40,20 42,24 46,26 C42,18 46,12 50,6Z" fill="#ff7a2a" stroke="#b33a0e" stroke-width="1.4"/>', // fuego
    '<path d="M50,8 v26 M39,14 l22,14 M61,14 l-22,14" stroke="#7fd0ff" stroke-width="3.5" stroke-linecap="round"/><circle cx="50" cy="21" r="3" fill="#fff"/>',             // hielo
    '<path d="M54,4 L40,22 L50,22 L44,36 L62,16 L52,16 L58,4Z" fill="#ffe14d" stroke="#b98a12" stroke-width="1.4"/>',                                             // rayo
    '<circle cx="44" cy="18" r="7" fill="rgba(170,225,255,.7)" stroke="#3f86c9" stroke-width="1.4"/><circle cx="58" cy="12" r="5" fill="rgba(170,225,255,.7)" stroke="#3f86c9" stroke-width="1.4"/><circle cx="60" cy="26" r="4" fill="rgba(170,225,255,.7)" stroke="#3f86c9" stroke-width="1.4"/>', // burbujas
    '<path d="M50,4 l4,10 l11,1 l-8,7 l3,11 l-10,-6 l-10,6 l3,-11 l-8,-7 l11,-1z" fill="#ffd84d" stroke="#b98a12" stroke-width="1.4"/>',                           // estrella
    '<path d="M40,30 q-8,-8 0,-14 q4,-8 12,-4 q8,-6 12,2 q8,4 2,12" fill="#d8d4cf" stroke="#8a8580" stroke-width="1.4"/>',                                       // humo
    '<path d="M36,30 q14,-30 28,0" fill="none" stroke="#e0607e" stroke-width="5" stroke-linecap="round"/><path d="M36,30 q14,-30 28,0" fill="none" stroke="#ffd0dc" stroke-width="1.6" stroke-linecap="round"/>', // goma elástica
    ''
  ];
  var TONO = [['#ff8a3d', '#c4541a'], ['#8a5cd6', '#5a3596'], ['#3fb6a8', '#22796f'], ['#f2c230', '#b98a12'], ['#7fc4ff', '#3f86c9'], ['#6c6f77', '#3d3f45'],
              ['#ff6f91', '#c13d62'], ['#d84a3a', '#8f2a1f'], ['#9b7bd1', '#5d3f93'], ['#ffd84d', '#d19b0f'], ['#64c46a', '#2f7a35'], ['#4a5ad8', '#2a338f']];
  function puntos(c) { return '<circle cx="38" cy="50" r="3.5" fill="' + c + '"/><circle cx="58" cy="46" r="3" fill="' + c + '"/><circle cx="48" cy="64" r="4" fill="' + c + '"/><circle cx="64" cy="66" r="3" fill="' + c + '"/><circle cx="36" cy="70" r="2.5" fill="' + c + '"/>'; }
  function rayas(c) { return '<path d="M30,50 q20,-8 40,0 M28,62 q22,-8 44,0 M32,74 q18,-6 36,0" fill="none" stroke="' + c + '" stroke-width="2.6" stroke-linecap="round"/>'; }
  function zigzag(c) { return '<path d="M30,52 l6,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6 M30,68 l6,-6 l6,6 l6,-6 l6,6 l6,-6 l6,6" fill="none" stroke="' + c + '" stroke-width="2.4" stroke-linejoin="round"/>'; }
  function frutaNueva(h) {
    var c = TONO[h % TONO.length];
    var formas = [
      '<circle cx="50" cy="58" r="25"/>',
      '<path d="M50,30 C68,30 74,46 72,60 C70,78 60,86 50,86 C40,86 30,78 28,60 C26,46 32,30 50,30Z"/>',
      '<path d="M50,32 C64,28 78,40 76,58 C74,78 62,86 50,86 C38,86 26,78 24,58 C22,40 36,28 50,32Z"/>',
      '<path d="M30,44 C40,30 62,28 72,42 C82,56 74,82 52,86 C30,90 20,60 30,44Z"/>',
      '<ellipse cx="50" cy="60" rx="21" ry="27"/>',
      '<path d="M50,30 C60,40 76,44 74,60 C72,80 60,86 50,86 C40,86 28,80 26,60 C24,44 40,40 50,30Z"/>'
    ];
    var dibujos = [function (k) { return espiral(41, 55, 10, k) + espiral(60, 67, 9, k) + espiral(52, 77, 6, k); }, puntos, rayas, zigzag];
    var hh = '<g fill="' + c[0] + '" stroke="' + c[1] + '" stroke-width="2.5">' + formas[(h >> 4) % formas.length] + '</g>';
    hh += dibujos[(h >> 7) % dibujos.length](c[1]);
    hh += '<path d="M50,33 q-2,-8 4,-12" fill="none" stroke="#4d3a20" stroke-width="3" stroke-linecap="round"/>';
    hh += '<path d="M53,23 q12,-6 18,4 q-10,6 -18,-4z" fill="#4f9f45" stroke="#2f6a2d" stroke-width="1.2"/>';
    hh += '<ellipse cx="40" cy="44" rx="5" ry="3" fill="rgba(255,255,255,.55)" transform="rotate(-30 40 44)"/>';
    var em = EMBLEMA[(h >> 10) % EMBLEMA.length];
    if (em) hh = '<g transform="translate(-24,6) scale(.8)">' + em + '</g>' + hh;
    return hh;
  }

  // Estilo chibi de anime de aventuras: trazo negro grueso, colores vivos, mirada decidida y sonrisa enérgica.
  var T = 'stroke="#111" stroke-width="2.2" stroke-linejoin="round"';
  function figura(piel, ropa, extra, opc) {
    opc = opc || {};
    var h = '<ellipse cx="50" cy="94" rx="21" ry="4" fill="rgba(0,0,0,.2)"/>' + (opc.detras || '');
    if (opc.capa) h += '<path d="M30,66 L18,92 L82,92 L70,66Z" fill="' + opc.capa + '" ' + T + '/>';
    h += '<rect x="36" y="65" width="28" height="26" rx="6" fill="' + ropa + '" ' + T + '/>';
    h += '<path d="M44,65 l6,9 l6,-9" fill="' + piel + '" ' + T + '/>';
    h += '<rect x="29" y="67" width="9" height="17" rx="4.5" fill="' + ropa + '" ' + T + '/><rect x="62" y="67" width="9" height="17" rx="4.5" fill="' + ropa + '" ' + T + '/>';
    h += '<circle cx="33.5" cy="86" r="4" fill="' + piel + '" ' + T + '/><circle cx="66.5" cy="86" r="4" fill="' + piel + '" ' + T + '/>';
    h += '<path d="M24,44 C24,24 76,24 76,44 L76,52 C76,66 64,72 50,72 C36,72 24,66 24,52Z" fill="' + piel + '" ' + T + '/>';
    h += opc.cara || '';
    // ojos decididos con cejas inclinadas
    h += opc.cejas === 'suaves' ? '<path d="M33,42 q5,-3 10,0 M57,42 q5,-3 10,0" fill="none" stroke="#111" stroke-width="2.4" stroke-linecap="round"/>'
                                : '<path d="M33,43 l11,3 M67,43 l-11,3" stroke="#111" stroke-width="3" stroke-linecap="round"/>';
    if (opc.pestanas) h += '<path d="M34,47 l-3,-2 M66,47 l3,-2" stroke="#111" stroke-width="1.8" stroke-linecap="round"/>';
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

  // ---------- Avatar fijo de cada usuario ----------
  // Se elige a partir del nombre de usuario, así cada pirata tiene siempre el mismo.
  function hash(t) { var h = 2166136261; for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  var PELO = ['#1b1b1f', '#5a3216', '#c8641e', '#e8c547', '#2c6fb3', '#c0392b', '#7d3c98', '#e6e6e6'];
  var ROPA = ['#c0392b', '#27ae60', '#f39c12', '#2c6fb3', '#8e44ad', '#16a085', '#d35400', '#34495e'];
  var MANCHA = ['#2b2b33', '#c0392b', '#f0b93a', '#2c6fb3'];

  function tocado(n, col) {          // gorro o accesorio de cabeza (o nada)
    switch (n % 5) {
      case 0: return '<path d="M22,38 C22,16 78,16 78,38 C66,30 34,30 22,38Z" fill="' + col + '" ' + T + '/><path d="M76,34 q10,2 12,12 q-8,-3 -13,-6z" fill="' + col + '" ' + T + '/>';   // pañuelo
      case 1: return '<path d="M16,30 C26,8 74,8 84,30 C68,23 32,23 16,30Z" fill="#2b2b33" ' + T + '/><path d="M44,17 l6,-4 l6,4 l-6,4z" fill="#f4ead2"/>';  // tricornio
      case 2: return '<path d="M26,46 h48" stroke="#111" stroke-width="1.6"/><ellipse cx="61" cy="51" rx="7" ry="6.5" fill="#111"/>';                       // parche
      case 3: return '<path d="M20,34 C20,12 80,12 80,34" fill="none" stroke="' + col + '" stroke-width="5"/>';                                               // diadema
      default: return '';
    }
  }
  function pendientes(col) { return '<circle cx="24" cy="60" r="2.8" fill="' + col + '" stroke="#111" stroke-width="1.2"/><circle cx="76" cy="60" r="2.8" fill="' + col + '" stroke="#111" stroke-width="1.2"/>'; }

  var PEINADO_CHICO = [
    function (c) { return '<path d="M22,44 L20,24 L30,30 L34,14 L44,24 L52,10 L58,24 L68,14 L70,30 L80,24 L78,44 C70,30 30,30 22,44Z" fill="' + c + '" ' + T + '/>'; },   // de punta
    function (c) { return '<path d="M22,44 C18,16 82,16 78,44 C70,32 58,30 50,36 C42,30 30,32 22,44Z" fill="' + c + '" ' + T + '/>'; },                                    // corto
    function (c) { return '<circle cx="50" cy="26" r="20" fill="' + c + '" ' + T + '/><circle cx="30" cy="32" r="12" fill="' + c + '" ' + T + '/><circle cx="70" cy="32" r="12" fill="' + c + '" ' + T + '/><path d="M24,42 C30,32 70,32 76,42" fill="' + c + '"/>'; }, // afro
    function (c) { return '<path d="M24,44 C24,30 76,30 76,44 C66,36 34,36 24,44Z" fill="' + c + '" ' + T + '/><path d="M42,32 L46,6 L50,30 L54,6 L58,32Z" fill="' + c + '" ' + T + '/>'; }, // cresta
    function (c) { return '<path d="M22,44 C18,18 82,18 78,44 C72,34 30,34 22,44Z" fill="' + c + '" ' + T + '/><path d="M78,36 q14,10 8,30 q-6,-10 -10,-22z" fill="' + c + '" ' + T + '/>'; } // coleta
  ];
  var PEINADO_CHICA = [
    function (c) { return { detras: '<path d="M20,40 C16,70 22,86 32,84 L68,84 C78,86 84,70 80,40Z" fill="' + c + '" ' + T + '/>' }; },  // melena larga
    function (c) { return { detras: '<circle cx="18" cy="46" r="10" fill="' + c + '" ' + T + '/><path d="M12,52 q-4,18 6,26 q2,-14 6,-22z" fill="' + c + '" ' + T + '/><circle cx="82" cy="46" r="10" fill="' + c + '" ' + T + '/><path d="M88,52 q4,18 -6,26 q-2,-14 -6,-22z" fill="' + c + '" ' + T + '/>' }; }, // coletas
    function (c) { return { detras: '<path d="M20,40 C16,60 22,70 30,68 L70,68 C78,70 84,60 80,40Z" fill="' + c + '" ' + T + '/>' }; },  // media melena
    function (c) { return { detras: '<circle cx="50" cy="12" r="11" fill="' + c + '" ' + T + '/>' }; }                                    // moño
  ];

  function chico(h) {
    var pelo = PELO[h % 8], ropa = ROPA[(h >> 3) % 8];
    var mechones = PEINADO_CHICO[(h >> 17) % PEINADO_CHICO.length](pelo);
    return figura(PIEL[(h >> 6) % PIEL.length], ropa, mechones + tocado(h >> 9, MANCHA[(h >> 12) % 4]), { cicatriz: (h >> 14) % 3 === 0, capa: (h >> 16) % 3 === 0 ? '#1d3f8f' : '' });
  }
  function chica(h) {
    var pelo = PELO[h % 8], ropa = ROPA[(h >> 3) % 8];
    var melena = PEINADO_CHICA[(h >> 17) % PEINADO_CHICA.length](pelo).detras;
    var flequillo = '<path d="M22,46 C20,18 80,18 78,46 C72,34 62,30 54,34 C46,28 34,32 22,46Z" fill="' + pelo + '" ' + T + '/>';
    var extra = flequillo + ((h >> 9) % 2 ? tocado(h >> 10, MANCHA[(h >> 12) % 4]) : '<circle cx="72" cy="30" r="5" fill="#ff7aa8" stroke="#111" stroke-width="1.3"/><circle cx="72" cy="30" r="1.8" fill="#f0b93a"/>');
    return figura(PIEL[(h >> 6) % PIEL.length], ropa, extra + pendientes('#f0b93a'), { detras: melena, cejas: 'suaves', pestanas: true, capa: (h >> 16) % 3 === 0 ? '#8e44ad' : '' });
  }
  // Medio-animales originales: orejas, hocico y algún rasgo propio de cada especie.
  var ANIMALES = [
    { n: 'reno',    piel: '#a0703f', hocico: '#e8cfa6', nariz: '#2b2b33', orejas: '<ellipse cx="22" cy="40" rx="8" ry="4" fill="#a0703f" ' + T + ' transform="rotate(-25 22 40)"/><ellipse cx="78" cy="40" rx="8" ry="4" fill="#a0703f" ' + T + ' transform="rotate(25 78 40)"/>',
      encima: '<path d="M34,30 l-6,-14 M30,22 l-7,-2 M66,30 l6,-14 M70,22 l7,-2" stroke="#d9b98a" stroke-width="4" stroke-linecap="round"/>' },
    { n: 'gato',    piel: '#f0a04b', hocico: '#fff2dc', nariz: '#e07a8a', orejas: '<path d="M24,36 L26,12 L42,26Z M76,36 L74,12 L58,26Z" fill="#f0a04b" ' + T + '/>',
      encima: '<path d="M26,58 l-10,-2 M26,62 l-10,2 M74,58 l10,-2 M74,62 l10,2" stroke="#111" stroke-width="1.3"/>' },
    { n: 'tiburón', piel: '#7fa6c4', hocico: '#e9f1f4', nariz: '#2b2b33', orejas: '',
      encima: '<path d="M44,26 L54,6 L60,28Z" fill="#7fa6c4" ' + T + '/><path d="M70,50 v6 M73,49 v6" stroke="#4f7896" stroke-width="1.5"/>' },
    { n: 'oso',     piel: '#7a5230', hocico: '#d8b88e', nariz: '#2b2b33', orejas: '<circle cx="28" cy="28" r="8" fill="#7a5230" ' + T + '/><circle cx="72" cy="28" r="8" fill="#7a5230" ' + T + '/>', encima: '' },
    { n: 'zorro',   piel: '#d9622b', hocico: '#fff', nariz: '#2b2b33', orejas: '<path d="M22,38 L22,8 L44,26Z M78,38 L78,8 L56,26Z" fill="#d9622b" ' + T + '/><path d="M26,30 L26,16 L36,26Z M74,30 L74,16 L64,26Z" fill="#2b2b33"/>', encima: '' },
    { n: 'mono',    piel: '#8a5a3a', hocico: '#f1d3ae', nariz: '#5a3216', orejas: '<circle cx="18" cy="50" r="8" fill="#8a5a3a" ' + T + '/><circle cx="82" cy="50" r="8" fill="#8a5a3a" ' + T + '/><circle cx="18" cy="50" r="4" fill="#f1d3ae"/><circle cx="82" cy="50" r="4" fill="#f1d3ae"/>', encima: '' },
    { n: 'lobo',    piel: '#8c939c', hocico: '#eceff2', nariz: '#2b2b33', orejas: '<path d="M22,38 L20,6 L44,24Z M78,38 L80,6 L56,24Z" fill="#8c939c" ' + T + '/><path d="M26,30 L25,16 L36,25Z M74,30 L75,16 L64,25Z" fill="#eceff2"/>', encima: '' },
    { n: 'rana',    piel: '#6cbf4a', hocico: '#b6e39a', nariz: '#2f6a2d', orejas: '<circle cx="34" cy="26" r="10" fill="#6cbf4a" ' + T + '/><circle cx="66" cy="26" r="10" fill="#6cbf4a" ' + T + '/>', encima: '' },
    { n: 'panda',   piel: '#f6f6f6', hocico: '#fff', nariz: '#2b2b33', orejas: '<circle cx="27" cy="28" r="9" fill="#2b2b33" ' + T + '/><circle cx="73" cy="28" r="9" fill="#2b2b33" ' + T + '/>',
      mancha: '<ellipse cx="38" cy="51" rx="8" ry="9" fill="#2b2b33" transform="rotate(20 38 51)"/><ellipse cx="62" cy="51" rx="8" ry="9" fill="#2b2b33" transform="rotate(-20 62 51)"/>', encima: '' },
    { n: 'león',    piel: '#e9b44c', hocico: '#f7e2b0', nariz: '#6b3f1d', orejas: '<circle cx="50" cy="48" r="38" fill="#a8551e" ' + T + '/><circle cx="28" cy="24" r="7" fill="#e9b44c" ' + T + '/><circle cx="72" cy="24" r="7" fill="#e9b44c" ' + T + '/>', encima: '' },
    { n: 'pingüino', piel: '#2b3440', hocico: '#ffffff', nariz: '#f0a030', orejas: '',
      mancha: '<path d="M28,54 C28,40 44,40 50,46 C56,40 72,40 72,54 C72,68 60,72 50,72 C40,72 28,68 28,54Z" fill="#fff"/>', encima: '' },
    { n: 'búho',    piel: '#9b7653', hocico: '#e8d4b4', nariz: '#f0a030', orejas: '<path d="M26,34 L22,12 L40,26Z M74,34 L78,12 L60,26Z" fill="#9b7653" ' + T + '/>',
      mancha: '<circle cx="39" cy="51" r="9" fill="#e8d4b4"/><circle cx="61" cy="51" r="9" fill="#e8d4b4"/>', encima: '' },
    { n: 'pulpo',   piel: '#e0607e', hocico: '#f7b2c2', nariz: '#a83250', orejas: '<path d="M30,70 q-14,10 -8,22 M38,72 q-6,12 0,20 M62,72 q6,12 0,20 M70,70 q14,10 8,22" fill="none" stroke="#e0607e" stroke-width="6" stroke-linecap="round"/>',
      encima: '<circle cx="36" cy="32" r="3" fill="#a83250"/><circle cx="60" cy="28" r="4" fill="#a83250"/><circle cx="68" cy="38" r="2.5" fill="#a83250"/>' },
    { n: 'conejo',  piel: '#efe6dc', hocico: '#fff', nariz: '#e07a8a', orejas: '<ellipse cx="38" cy="14" rx="6" ry="16" fill="#efe6dc" ' + T + '/><ellipse cx="62" cy="14" rx="6" ry="16" fill="#efe6dc" ' + T + '/><ellipse cx="38" cy="15" rx="2.5" ry="10" fill="#f4b6c2"/><ellipse cx="62" cy="15" rx="2.5" ry="10" fill="#f4b6c2"/>', encima: '' }
  ];
  function animal(h) {
    var a = ANIMALES[h % ANIMALES.length], ropa = ROPA[(h >> 3) % 8];
    var cara = (a.mancha || '') + '<ellipse cx="50" cy="62" rx="15" ry="10" fill="' + a.hocico + '" stroke="#111" stroke-width="1.5"/>';
    var nariz = '<ellipse cx="50" cy="56.5" rx="3.6" ry="2.6" fill="' + a.nariz + '" stroke="#111" stroke-width="1"/>';
    var gorro = (h >> 6) % 2 ? '<path d="M28,32 h44" stroke="' + MANCHA[(h >> 8) % 4] + '" stroke-width="6" stroke-linecap="round"/>' : '';
    return figura(a.piel, ropa, nariz + a.encima + gorro, { detras: a.orejas, cara: cara, cicatriz: a.n === 'tiburón' });
  }

  // Para que no haya dos piratas iguales en la tripulación: si dos usuarios coinciden en el tipo
  // de muñeco y su rasgo principal, al segundo se le cambia la semilla hasta que sea distinto.
  var SEMILLA = {};
  function firma(h) {
    var tipo = h % 3, r = Math.floor(h / 3);
    var forma = tipo === 2 ? r % ANIMALES.length : (r >> 17) % (tipo === 0 ? PEINADO_CHICO.length : PEINADO_CHICA.length);
    return tipo + '-' + forma + (tipo === 2 ? '' : '-' + r % 8);   // animal: especie; persona: peinado + color de pelo
  }
  window.repartirAvatares = function (usuarios) {
    var usadas = {};
    usuarios.slice().sort().forEach(function (u) {
      u = String(u || '').toLowerCase();
      var h = hash(u), n = 0;
      while (usadas[firma(h)] && n < 500) { n++; h = hash(u + '#' + n); }
      usadas[firma(h)] = 1;
      SEMILLA[u] = h;
    });
    try { localStorage.setItem('granruta_avatares', JSON.stringify(SEMILLA)); } catch (e) {}
  };
  try { SEMILLA = JSON.parse(localStorage.getItem('granruta_avatares') || '{}') || {}; } catch (e) {}

  window.avatarPirata = function (usuario) {
    var u = String(usuario || '').toLowerCase();
    var h = SEMILLA[u] !== undefined ? SEMILLA[u] : hash(u);
    var tipo = h % 3, resto = Math.floor(h / 3);
    var cuerpo = tipo === 0 ? chico(resto) : tipo === 1 ? chica(resto) : animal(resto);
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
      '<rect width="100" height="100" fill="' + FONDO[(h >>> 20) % FONDO.length] + '"/>' +
      '<circle cx="50" cy="50" r="46" fill="rgba(255,255,255,.35)"/>' + cuerpo + '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };

  // Cada reto tiene su dibujo, elegido al azar (pero siempre el mismo para ese reto):
  // frutas inventadas, tripulantes, piratas o piratas medio animales.
  window.iconoReto = function (arco, idx) {
    var h = hash('reto-' + arco + '-' + idx + '-mar'), r = Math.floor(h / 4), cuerpo;
    switch (h % 4) {
      case 0: cuerpo = frutaNueva(r); break;
      case 1: cuerpo = r % 3 ? TRIPULANTES[r % 5](PIEL[(r >> 4) % PIEL.length]) : fruta(arco, r % 5); break;
      case 2: cuerpo = r % 2 ? chico(r >> 1) : chica(r >> 1); break;
      default: cuerpo = animal(r);
    }
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">' +
      '<rect width="100" height="100" fill="' + FONDO[(h >>> 22) % FONDO.length] + '"/>' +
      '<circle cx="50" cy="50" r="46" fill="rgba(255,255,255,.35)"/>' + cuerpo + '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  };
})();
