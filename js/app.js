/* La Gran Ruta del Scripting — cliente web
 * Toda la lógica de puntos y soluciones vive en el servidor (Apps Script).
 */
(function () {
  'use strict';

  var TOTAL = 100, POR_ARCO = 10, MAX_PUNTOS = 3000, PUNTOS = [30, 20, 10];
  var CLAVE_TOKEN = 'granruta_token';

  var S = {
    token: localStorage.getItem(CLAVE_TOKEN) || '',
    estado: null,
    arcoVisto: 1,
    retoVisto: 1,
    fallosOpcion: {},    // id -> [índices fallados en esta sesión]
    ultimo: null,        // último resultado de responder (para el panel)
    ocupado: false
  };

  var $ = function (sel) { return document.querySelector(sel); };
  var RETO = {};
  window.RETOS.forEach(function (r) { RETO[r.id] = r; });

  // -------------------------------------------------------------------------
  // Utilidades
  // -------------------------------------------------------------------------
  function esc(t) {
    return String(t === undefined || t === null ? '' : t)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function resaltar(codigo) {
    return codigo.split('\n').map(function (l) {
      var t = l.trim();
      if (t.indexOf('#') === 0 && t.indexOf('#!') !== 0) return '<span class="com">' + esc(l) + '</span>';
      return esc(l).replace(/___/g, '<span class="hueco">___</span>');
    }).join('\n');
  }

  function aviso(texto, esError) {
    var a = $('#aviso');
    a.textContent = texto;
    a.className = 'aviso' + (esError ? ' error' : '');
    clearTimeout(aviso._t);
    aviso._t = setTimeout(function () { a.className = 'aviso oculto'; }, 3500);
  }

  function arcoDe(id) { return Math.ceil(id / POR_ARCO); }
  function retosDeArco(a) { var l = []; for (var i = (a - 1) * POR_ARCO + 1; i <= a * POR_ARCO; i++) l.push(i); return l; }
  function prog(id) { return (S.estado && S.estado.progreso[id]) || null; }
  function fin(id) { var p = prog(id); return !!(p && p.fin); }
  function arcoTerminado(a) { return retosDeArco(a).every(fin); }
  function arcoActual() { return S.estado.siguiente ? arcoDe(S.estado.siguiente) : 10; }
  function puntosArco(a) { return retosDeArco(a).reduce(function (s, id) { var p = prog(id); return s + (p ? p.p : 0); }, 0); }
  function nombreCorto(isla) { return isla.replace(/^Isla (del |de los |de las |de la |de )/, ''); }

  // -------------------------------------------------------------------------
  // API
  // -------------------------------------------------------------------------
  function api(accion, datos) {
    var cuerpo = Object.assign({ accion: accion, token: S.token }, datos || {});
    var p;
    if (window.MOCK_API) {
      p = Promise.resolve(window.MOCK_API(cuerpo));
    } else {
      p = fetch(window.CONFIG.API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(cuerpo)
      }).then(function (r) { return r.json(); });
    }
    return p.then(function (res) {
      if (!res.ok) {
        if (res.error === 'SESION') { cerrarSesionLocal(); throw new Error('Tu sesión ha caducado. Vuelve a entrar.'); }
        throw new Error(res.error || 'Error desconocido');
      }
      return res;
    }, function () {
      throw new Error('No se pudo conectar con el servidor. Revisa tu conexión.');
    });
  }

  // -------------------------------------------------------------------------
  // Login
  // -------------------------------------------------------------------------
  function mostrarLogin() {
    $('#pantalla-juego').classList.add('oculto');
    $('#pantalla-login').classList.remove('oculto');
    $('#login-usuario').focus();
  }

  function cerrarSesionLocal() {
    S.token = '';
    S.estado = null;
    localStorage.removeItem(CLAVE_TOKEN);
    cerrarModal();
    mostrarLogin();
  }

  $('#form-login').addEventListener('submit', function (e) {
    e.preventDefault();
    var boton = e.target.querySelector('button');
    $('#login-error').textContent = '';
    boton.disabled = true;
    boton.textContent = 'Izando velas…';
    api('login', { usuario: $('#login-usuario').value, clave: $('#login-clave').value })
      .then(function (res) {
        S.token = res.token;
        localStorage.setItem(CLAVE_TOKEN, res.token);
        $('#login-clave').value = '';
        entrar(res.estado);
      })
      .catch(function (err) { $('#login-error').textContent = err.message; })
      .then(function () { boton.disabled = false; boton.textContent = '⚓ Embarcar'; });
  });

  function entrar(estado) {
    S.estado = estado;
    S.fallosOpcion = {};
    S.ultimo = null;
    S.arcoVisto = arcoActual();
    S.retoVisto = estado.siguiente || TOTAL;
    $('#pantalla-login').classList.add('oculto');
    $('#pantalla-juego').classList.remove('oculto');
    $('#btn-admin').classList.toggle('oculto', estado.rol !== 'admin');
    render();
    if (estado.terminado) setTimeout(mostrarTesoro, 400);
    // Reparte muñecos distintos entre toda la tripulación (en segundo plano)
    api('ranking').then(function (res) { repartirDe(res); renderArco(); }).catch(function () {});
  }
  function repartirDe(res) {
    S.piratas = (res.ranking || []).map(function (u) { return { usuario: u.usuario, puntos: u.puntos }; });
    if (!window.repartirAvatares) return;
    var lista = {};
    (res.ranking || []).concat(res.historial || []).forEach(function (u) { lista[u.usuario] = 1; });
    window.repartirAvatares(Object.keys(lista));
  }

  $('#btn-salir').addEventListener('click', function () {
    api('logout').catch(function () {}).then(cerrarSesionLocal);
  });

  // -------------------------------------------------------------------------
  // Render general
  // -------------------------------------------------------------------------
  function render() {
    var e = S.estado;
    $('#st-puntos').textContent = e.puntos;
    $('#st-retos').textContent = e.completados;
    $('#st-usuario').textContent = '🏴‍☠️ ' + e.nombre + ' · ' + tituloPirata(e.puntos) + (e.intento > 1 ? ' · intento ' + e.intento : '');
    renderMapa();
    renderArco();
    renderReto();
  }

  // ---------- Mapa ----------
  // Fotos libres de Unsplash (licencia Unsplash), una por isla, relacionadas con su tema.
  var UNS = 'https://images.unsplash.com/photo-';
  function foto(id, w, h) { return UNS + id + '?auto=format&fit=crop&w=' + w + '&h=' + h + '&q=70'; }
  var FONDO_MAPA = '1476897017502-219c9169bd6f';
  var FOTOS = [
    '1599600197870-4bfaf17d5f42', // 1 Amanecer: amanecer en el mar
    '1697224687433-de3d2a618872', // 2 Pergaminos: papel antiguo
    '1762920738995-f393efe82205', // 3 Bifurcaciones: poste de caminos
    '1522151501326-e0dc6eb350e1', // 4 Remolino: ola en espiral
    '1580668304124-945a763a7442', // 5 Reclutas: velero escuela
    '1614797091730-e2a6121aaa60', // 6 Candados: candado de latón
    '1565214975484-3cfa9e56f914', // 7 Corrientes: oleaje
    '1470645792662-dd18394f8c97', // 8 Timonel: timón de barco
    '1572583949319-3d1ea748e486', // 9 Espíritus: faro de noche
    '1602503875398-23215561eabc'  // 10 Tesoro: monedas de oro
  ];
  // Imágenes propias opcionales (js/config.js → IMAGENES_ARCO y FONDO_MAPA): sustituyen a las de Unsplash.
  function propia(k) { var c = window.CONFIG || {}; return k === 0 ? c.FONDO_MAPA : (c.IMAGENES_ARCO || [])[k - 1]; }
  // Imagen propia del reto (js/config.js → IMAGENES_RETOS), repartida en orden por los 100 retos.
  // En el móvil los paneles van uno debajo de otro: tras tocar algo, se baja hasta lo que interesa.
  function enMovilIrA(sel) {
    if (!window.matchMedia || !window.matchMedia('(max-width: 700px)').matches) return;
    var el = document.querySelector(sel);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function imagenReto(id) { var l = (window.CONFIG || {}).IMAGENES_RETOS || []; return l.length ? l[(id - 1) % l.length] : ''; }
  function fotoArco(a, w) { return propia(a) || foto(FOTOS[a - 1], w || 240, w || 240); }

  var POS = [[62, 72], [165, 85], [230, 140], [330, 140], [420, 62], [505, 205], [605, 140], [705, 62], [800, 205], [895, 140]];
  var COFRE = [965, 205];
  var R_ISLA = 30;

  function caminoSuave(pts) {
    if (pts.length < 2) return '';
    var d = 'M' + pts[0][0] + ',' + pts[0][1];
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      var c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      var c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ' C' + c1.join(',') + ' ' + c2.join(',') + ' ' + p2.join(',');
    }
    return d;
  }

  function rosaVientos(x, y, r) {
    var h = '<g class="rosa" transform="translate(' + x + ',' + y + ')">';
    h += '<circle r="' + r + '" fill="none" stroke="rgba(255,240,200,.55)" stroke-width="1.2"/>';
    h += '<circle r="' + (r * .78) + '" fill="none" stroke="rgba(255,240,200,.35)" stroke-width="1" stroke-dasharray="2 3"/>';
    for (var k = 0; k < 8; k++) {
      var largo = k % 2 ? r * .55 : r * .95, ancho = k % 2 ? 3 : 5;
      h += '<path transform="rotate(' + (k * 45) + ')" d="M0,' + (-largo) + ' L' + ancho + ',0 L0,' + (ancho * .6) + ' L' + (-ancho) + ',0z" fill="' + (k % 2 ? 'rgba(255,240,200,.45)' : 'rgba(255,240,200,.8)') + '"/>';
    }
    h += '<text y="' + (-r - 4) + '" text-anchor="middle" font-size="11" fill="rgba(255,240,200,.9)" font-family="Pirata One, serif">N</text>';
    return h + '</g>';
  }


  // ---------- Dibujo de islas (original, SVG) ----------
  function contorno(seed, rx, ry) {
    var n = 11, pts = [];
    for (var k = 0; k < n; k++) {
      var ang = k / n * 2 * Math.PI;
      var ruido = 0.78 + 0.32 * Math.abs(Math.sin(seed * 12.9898 + k * 78.233) * 43758.5453 % 1);
      pts.push([Math.cos(ang) * rx * ruido, Math.sin(ang) * ry * ruido]);
    }
    var d = '';
    for (var i = 0; i < n; i++) {
      var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      if (i === 0) d = 'M' + p1[0].toFixed(1) + ',' + p1[1].toFixed(1);
      var c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
      var c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
      d += ' C' + c1[0].toFixed(1) + ',' + c1[1].toFixed(1) + ' ' + c2[0].toFixed(1) + ',' + c2[1].toFixed(1) + ' ' + p2[0].toFixed(1) + ',' + p2[1].toFixed(1);
    }
    return d + 'Z';
  }
  function palmera(x, y, e) {
    e = e || 1;
    return '<g transform="translate(' + x + ',' + y + ') scale(' + e + ')"><path d="M0,0 q2,-8 1,-15" stroke="#6b4a24" stroke-width="2" fill="none"/>' +
      '<path d="M1,-15 q-8,-3 -11,3 M1,-15 q8,-3 11,3 M1,-15 q-5,-7 -10,-5 M1,-15 q6,-7 10,-5" stroke="#2f7d3a" stroke-width="2.4" fill="none" stroke-linecap="round"/></g>';
  }
  function monte(x, y, w, hgt, color, nieve) {
    var h = '<path d="M' + (x - w) + ',' + y + ' L' + x + ',' + (y - hgt) + ' L' + (x + w) + ',' + y + 'Z" fill="' + color + '" stroke="rgba(0,0,0,.35)" stroke-width=".8"/>';
    if (nieve) h += '<path d="M' + (x - w * .3) + ',' + (y - hgt * .7) + ' L' + x + ',' + (y - hgt) + ' L' + (x + w * .3) + ',' + (y - hgt * .7) + ' l-3,3 l-3,-2 l-3,2z" fill="#fff"/>';
    return h;
  }
  // Paleta por isla: [arena, vegetación, sombra de vegetación]
  var PALETA = {
    1: ['#e9d18f', '#4a9a4f', '#33763a'], 2: ['#e2cc92', '#5aa05a', '#3d7d41'], 3: ['#cdbb94', '#7e7a72', '#5e5a53'],
    4: ['#f0d27a', '#e3b45a', '#c99640'], 5: ['#f4f7fb', '#ffffff', '#d7e3ef'], 6: ['#a9a39a', '#5d5a57', '#3e3c3a'],
    7: ['#f3c9d4', '#e98fa6', '#c86a85'], 8: ['#e5cf95', '#4f8f45', '#2f6a2d'], 9: ['#8f8a99', '#4b3f5c', '#2f2740'],
    10: ['#f2d98a', '#5aa55a', '#3c8040']
  };
  function dibujoIsla(n) {
    var c = PALETA[n], h = '';
    var costa = contorno(n * 3.1, 34, 22), interior = contorno(n * 5.7, 24, 14);
    h += '<path d="' + contorno(n * 3.1, 46, 32) + '" fill="url(#bajio)"/>';
    h += '<path class="isla-costa" d="' + costa + '" fill="' + c[0] + '" stroke="#9c7f48" stroke-width="1.5" filter="url(#sombra-isla)"/>';
    h += '<path d="' + interior + '" fill="' + c[1] + '" transform="translate(0,-2)"/>';
    h += '<path d="' + contorno(n * 9.3, 14, 7) + '" fill="' + c[2] + '" transform="translate(4,-3)" opacity=".7"/>';
    switch (n) {
      case 1: h += palmera(-8, -2) + palmera(10, 4, .8); break;                                                   // Isla Dawn
      case 2: [[-10, 0], [-2, -4], [7, 1]].forEach(function (q) {                                               // Loguetown: casitas
        h += '<rect x="' + q[0] + '" y="' + (q[1] - 6) + '" width="7" height="6" fill="#f3ead6" stroke="#5a3b1e" stroke-width=".6"/>' +
             '<path d="M' + (q[0] - 1) + ',' + (q[1] - 6) + ' l4.5,-4 l4.5,4z" fill="#b5452c"/>'; }); break;
      case 3: h += monte(0, 4, 16, 26, '#8b8580', true) + monte(-12, 6, 9, 14, '#76716b'); break;               // Reverse Mountain
      case 4: h += '<path d="M-4,4 L6,-12 L16,4Z" fill="#d9a441" stroke="#9b7025" stroke-width=".8"/><path d="M6,-12 L16,4 L10,4Z" fill="#b98a33"/>' +
                   '<path d="M-20,6 q8,-6 16,0" stroke="#c99640" stroke-width="1.5" fill="none"/>' + palmera(-12, 2, .7); break; // Alabasta
      case 5: h += '<g opacity=".95"><circle cx="-10" cy="-4" r="8" fill="#fff"/><circle cx="2" cy="-8" r="10" fill="#fff"/><circle cx="13" cy="-3" r="7" fill="#fff"/></g>' +
                   '<path d="M-5,-8 l3,-9 l3,9" fill="#f0b93a"/>'; break;                                              // Skypiea
      case 6: h += '<rect x="-9" y="-20" width="18" height="24" fill="#4a4744" stroke="#222" stroke-width=".8"/>' +
                   '<path d="M-9,-20 l3,-4 l3,4 l3,-4 l3,4 l3,-4 l3,4" fill="#4a4744" stroke="#222" stroke-width=".8"/>' +
                   '<path d="M-5,-14 v6 M0,-14 v6 M5,-14 v6" stroke="#111" stroke-width="1.5"/>'; break;           // Impel Down
      case 7: h += '<circle cx="0" cy="-6" r="20" fill="rgba(160,230,255,.25)" stroke="rgba(220,250,255,.8)" stroke-width="1.2"/>' +
                   '<path d="M-6,4 v-8 M-6,-2 l-4,-4 M-6,-1 l4,-5 M6,4 v-10 M6,-3 l4,-4" stroke="#ff7a8a" stroke-width="2" stroke-linecap="round" fill="none"/>'; break; // Isla Gyojin
      case 8: h += monte(6, 2, 14, 22, '#5f6b74', true) + '<circle cx="-12" cy="-2" r="5" fill="#f2a7c3"/><circle cx="-6" cy="2" r="4" fill="#ee93b5"/>' +
                   '<path d="M-20,6 h10 M-18,6 v-7 M-12,6 v-7 M-20,-1 h10" stroke="#c0392b" stroke-width="1.6"/>'; break; // Wano
      case 9: h += '<path d="M0,4 v-16 M0,-6 l-7,-6 M0,-9 l6,-7 M-7,-12 l-3,-2 M6,-16 l3,-1" stroke="#2a2233" stroke-width="2" fill="none" stroke-linecap="round"/>' +
                   '<path d="M8,-2 q3,-8 6,0 v4 l-1.5,-1.5 l-1.5,1.5 l-1.5,-1.5 l-1.5,1.5z" fill="rgba(240,240,255,.85)"/>'; break; // Thriller Bark
      case 10: h += palmera(-10, 0) + '<path d="M5,-6 l8,8 M13,-6 l-8,8" stroke="#c0392b" stroke-width="2.6" stroke-linecap="round"/>'; break; // Laugh Tale
    }
    return h;
  }

  function renderMapa() {
    var actual = arcoActual();
    var todos = POS.concat([COFRE]);
    var recorridos = S.estado.terminado ? todos : POS.slice(0, actual);
    var h = '<defs>';
    h += '<radialGradient id="vineta" cx="50%" cy="50%" r="75%"><stop offset="55%" stop-color="#000" stop-opacity="0"/><stop offset="100%" stop-color="#021018" stop-opacity=".75"/></radialGradient>';
    h += '<radialGradient id="bajio" cx="50%" cy="50%" r="50%"><stop offset="55%" stop-color="#7fe0d6" stop-opacity=".75"/><stop offset="100%" stop-color="#7fe0d6" stop-opacity="0"/></radialGradient>';
    h += '<clipPath id="clip-isla"><circle r="' + R_ISLA + '"/></clipPath>';
    h += '<filter id="sombra-isla" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000" flood-opacity=".55"/></filter>';
    h += '<pattern id="calma" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="8" height="8" fill="rgba(10,40,60,.35)"/><line x1="0" y1="0" x2="0" y2="8" stroke="rgba(255,240,200,.12)" stroke-width="2"/></pattern>';
    h += '<linearGradient id="roca" x1="0" x2="1"><stop offset="0" stop-color="#7a2a1a"/><stop offset=".5" stop-color="#b5452c"/><stop offset="1" stop-color="#6a2416"/></linearGradient>';
    h += '</defs>';
    // Mar realista (foto) + viñeta + retícula de carta náutica
    h += '<image href="' + (propia(0) || foto(FONDO_MAPA, 2000, 560)) + '" x="0" y="0" width="1000" height="280" preserveAspectRatio="xMidYMid slice"/>';
    h += '<rect width="1000" height="280" fill="#0b3550" opacity=".28"/>';
    h += '<rect width="1000" height="280" fill="url(#vineta)"/>';
    // Carta del mundo (dibujo propio): Grand Line horizontal, Calm Belts, dos Red Line y los cuatro mares
    var GL = [115, 165], CB = 20;
    h += '<rect x="0" y="' + (GL[0] - CB) + '" width="1000" height="' + CB + '" fill="url(#calma)"/>';
    h += '<rect x="0" y="' + GL[1] + '" width="1000" height="' + CB + '" fill="url(#calma)"/>';
    h += '<rect x="0" y="' + GL[0] + '" width="1000" height="' + (GL[1] - GL[0]) + '" fill="rgba(120,210,230,.16)"/>';
    h += '<line x1="0" y1="' + GL[0] + '" x2="1000" y2="' + GL[0] + '" stroke="rgba(255,240,200,.35)" stroke-dasharray="3 5"/>';
    h += '<line x1="0" y1="' + GL[1] + '" x2="1000" y2="' + GL[1] + '" stroke="rgba(255,240,200,.35)" stroke-dasharray="3 5"/>';
    // La Red Line es UN solo continente que rodea el mundo; la Grand Line lo cruza dos veces
    // (Reverse Mountain y Mary Geoise, con Isla Gyojin debajo). En el mapa plano aparece dos veces.
    [[230, 'REVERSE MOUNTAIN'], [605, 'MARY GEOISE']].forEach(function (rl) {
      var rx = rl[0];
      var d = 'M' + (rx - 13) + ',0';
      for (var yy = 0; yy <= 280; yy += 20) d += ' L' + (rx - 13 + ((yy / 20) % 2 ? -4 : 3)) + ',' + yy;
      d += ' L' + (rx + 13) + ',280';
      for (var yy2 = 280; yy2 >= 0; yy2 -= 20) d += ' L' + (rx + 13 + ((yy2 / 20) % 2 ? 4 : -3)) + ',' + yy2;
      h += '<g><title>Red Line: un único continente que da la vuelta al mundo. La Grand Line lo cruza dos veces: en Reverse Mountain y en Mary Geoise (con Isla Gyojin debajo).</title>';
      h += '<path d="' + d + 'Z" fill="url(#roca)" stroke="#5a1a10" stroke-width="1.2" opacity=".92"/>';
      h += '<text class="rotulo-red" transform="translate(' + (rx + 4) + ',268) rotate(-90)">RED LINE</text>';
      h += '<text class="rotulo-red" transform="translate(' + (rx + 4) + ',112) rotate(-90)">' + rl[1] + '</text></g>';
    });
    h += '<text class="rotulo-mar" x="110" y="215">WEST BLUE</text>';
    h += '<text class="rotulo-mar" x="115" y="26">EAST BLUE</text>';
    h += '<text class="rotulo-mar" x="830" y="26">NORTH BLUE</text>';
    h += '<text class="rotulo-mar" x="900" y="262">SOUTH BLUE</text>';
    h += '<text class="rotulo-gl" x="415" y="157">PARAÍSO</text>';
    h += '<text class="rotulo-gl" x="760" y="157">NUEVO MUNDO</text>';
    h += '<text class="rotulo-calma" x="300" y="' + (GL[0] - 6) + '">CALM BELT</text>';
    h += '<text class="rotulo-calma" x="690" y="' + (GL[1] + 14) + '">CALM BELT</text>';
    h += '<text class="rotulo-gl" x="500" y="128">GRAND LINE</text>';
    h += rosaVientos(955, 62, 20);
    h += '<text x="16" y="270" class="titulo-mapa">La Gran Ruta</text>';
    h += '<path d="' + caminoSuave(todos) + '" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="2.5" stroke-dasharray="7 7"/>';
    if (recorridos.length > 1) h += '<path d="' + caminoSuave(recorridos) + '" fill="none" stroke="#f0b93a" stroke-width="4" stroke-linecap="round"/>';

    window.ARCOS.forEach(function (a, i) {
      var x = POS[i][0], y = POS[i][1];
      var bloq = a.id > actual;
      var hecho = arcoTerminado(a.id);
      var cls = 'isla' + (bloq ? ' bloqueada' : '') + (hecho ? ' hecha' : '') + (a.id === S.arcoVisto ? ' seleccionada' : '') + (a.id === actual && !S.estado.terminado ? ' en-curso' : '');
      h += '<g class="' + cls + '" data-arco="' + a.id + '" transform="translate(' + x + ',' + y + ')" tabindex="0" role="button" aria-label="' + esc(a.isla) + '">';
      h += '<title>' + esc(a.isla + ' — ' + a.tema) + '</title>';
      h += '<g transform="scale(1.25)">' + dibujoIsla(a.id) + '</g>';
      h += '<circle cx="-30" cy="-22" r="10" class="isla-num-fondo"/>';
      h += '<text class="num-isla" x="-30" y="-17">' + a.id + '</text>';
      h += '<text class="nombre-isla" x="0" y="' + (R_ISLA + 16) + '">' + esc(nombreCorto(a.isla)) + '</text>';
      if (hecho) h += '<text x="16" y="-18" font-size="18">🚩</text>';
      if (bloq) h += '<text x="0" y="8" font-size="18" text-anchor="middle">🔒</text>';
      h += '</g>';
    });

    // Cofre final
    var abierto = S.estado.terminado;
    h += '<g class="isla cofre' + (abierto ? ' hecha' : ' bloqueada') + '" data-cofre="1" transform="translate(' + COFRE[0] + ',' + COFRE[1] + ')" tabindex="0" role="button" aria-label="Cofre del gran tesoro">';
    h += '<title>El gran tesoro de Gol D. Roger</title>';
    h += '<circle r="26" fill="url(#bajio)"/>';
    h += '<ellipse cx="0" cy="14" rx="24" ry="8" fill="#e8cf8f" stroke="#b8975a"/>';
    h += '<rect x="-15" y="-4" width="30" height="17" rx="3" fill="#7a4a1e" stroke="#3b2a1a" stroke-width="1.5"/>';
    h += '<path d="M-15,-4 q15,-15 30,0z" fill="#9a5f28" stroke="#3b2a1a" stroke-width="1.5"/>';
    h += '<rect x="-3" y="-3" width="6" height="8" fill="#e0a526"/>';
    h += '<text class="nombre-isla" x="0" y="36">Cofre</text>';
    h += '</g>';

    // Barco
    var pb = S.estado.terminado ? COFRE : POS[actual - 1];
    var bx = S.estado.terminado ? pb[0] - 42 : pb[0] + 28, by = pb[1] - 14, cfg = window.CONFIG || {};
    h += '<g transform="translate(' + bx + ',' + by + ') scale(1.1)"><g class="barco">';
    if (cfg.IMAGEN_BARCO) {
      h += '<image href="' + cfg.IMAGEN_BARCO + '" x="-22" y="-30" width="44" height="44" preserveAspectRatio="xMidYMid meet"/>';
    } else {
      // Barco pirata original: casco de madera, vela y bandera negra con calavera
      h += '<path d="M-20,2 L20,2 L14,12 L-15,12 Z" fill="#6b3f1d" stroke="#2b1a0c" stroke-width="1.2"/>';
      h += '<path d="M-17,6 L17,6" stroke="#c9a86a" stroke-width="1"/>';
      h += '<path d="M20,2 q6,-3 7,-8" fill="none" stroke="#2b1a0c" stroke-width="1.6"/>';
      h += '<line x1="0" y1="2" x2="0" y2="-30" stroke="#2b1a0c" stroke-width="1.8"/>';
      h += '<path d="M-14,-24 q14,4 28,0 l-2,20 q-12,3 -24,0 z" fill="#f4ead2" stroke="#8a7350" stroke-width="1"/>';
      h += '<path d="M0,-30 L13,-30 L13,-22 L0,-22 Z" fill="#111"/>';
      h += '<circle cx="6.5" cy="-27.2" r="2" fill="#fff"/><path d="M4,-24 L9,-23.4 M9,-24 L4,-23.4" stroke="#fff" stroke-width=".9"/>';
    }
    h += '</g></g>';

    var svg = $('#mapa');
    svg.innerHTML = h;
    svg.querySelectorAll('[data-arco]').forEach(function (g) {
      var ir = function () {
        var a = Number(g.getAttribute('data-arco'));
        if (a > arcoActual()) { aviso('Esa isla aún está en la niebla. ¡Termina antes la anterior!'); return; }
        S.arcoVisto = a;
        var ids = retosDeArco(a);
        S.retoVisto = (S.estado.siguiente && arcoDe(S.estado.siguiente) === a) ? S.estado.siguiente : ids[0];
        S.ultimo = null;
        render();
        enMovilIrA('#panel-arco');
      };
      g.addEventListener('click', ir);
      g.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') ir(); });
    });
    svg.querySelector('[data-cofre]').addEventListener('click', function () {
      if (S.estado.terminado) mostrarTesoro();
      else aviso('El cofre solo se abre al completar las 10 islas.');
    });
    // En el móvil el mapa se desliza en horizontal: lo centramos en la isla que se está viendo.
    var cont = svg.parentNode;
    if (cont.scrollWidth > cont.clientWidth + 4) {
      var px = (POS[(S.arcoVisto || actual) - 1] || COFRE)[0] / 1000 * svg.clientWidth;
      cont.scrollLeft = Math.max(0, px - cont.clientWidth / 2);
    }
  }

  // ---------- Panel de arco ----------
  function renderArco() {
    var a = window.ARCOS[S.arcoVisto - 1];
    var sig = S.estado.siguiente;
    // El cartel de «Se busca» muestra cada vez a un pirata del ranking elegido al azar
    var buscado = (S.piratas && S.piratas.length) ? S.piratas[Math.floor(Math.random() * S.piratas.length)] : { usuario: S.estado.usuario, puntos: S.estado.puntos };
    var h = window.cartelSeBusca ? window.cartelSeBusca(buscado.usuario, buscado.puntos, buscado.usuario) : '';
    h += '<div class="arco-etiqueta">Arco ' + a.id + ' de 10</div>';
    h += '<h2>' + esc(a.isla) + '</h2>';
    h += '<p class="arco-tema">' + esc(a.tema) + '</p>';
    if (a.lore) h += '<p class="arco-lore">🗺️ ' + esc(a.lore) + '</p>';
    h += '<p class="arco-desc">' + esc(a.descripcion) + '</p>';
    h += '<div class="etapas">';
    retosDeArco(a.id).forEach(function (id, i) {
      var p = prog(id);
      var cls = 'etapa';
      var mini = '';
      var estilo = '';
      if (p && p.fin) { cls += ' hecha p' + p.p; mini = p.p + ' pts'; estilo = ' style="background-image:' + (imagenReto(id) ? 'url(\'' + imagenReto(id) + '\'), ' : '') + 'url(\'' + window.iconoReto(a.id, i) + '\')"'; }
      else if (id === sig) cls += ' actual';
      else cls += ' bloq';
      if (id === S.retoVisto) cls += ' vista';
      h += '<button class="' + cls + '"' + estilo + ' data-reto="' + id + '" title="Reto ' + id + (mini ? ' · ' + mini : '') + '"><span class="n">' + (i + 1) + '</span>' + (mini ? '<small>' + mini + '</small>' : '') + '</button>';
    });
    h += '</div>';
    h += '<div class="leyenda">Aro del reto superado: <span><i style="border-color:#e0a526"></i>30</span><span><i style="border-color:#a9b4bf"></i>20</span><span><i style="border-color:#c0793d"></i>10</span><span><i style="border-color:#c0392b"></i>0</span></div>';
    h += '<p class="puntos-arco">Botín de la isla: ' + puntosArco(a.id) + ' / 300 pts</p>';
    if (arcoTerminado(a.id)) h += '<button class="btn btn-oro" id="btn-guion">📜 Ver el gran script de la isla</button>';
    var panel = $('#panel-arco');
    panel.innerHTML = h;
    panel.querySelectorAll('[data-reto]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = Number(b.getAttribute('data-reto'));
        if (!fin(id) && id !== sig) { aviso('Primero tienes que superar los retos anteriores.'); return; }
        S.retoVisto = id;
        if (!S.ultimo || S.ultimo.id !== id) S.ultimo = null;
        renderArco();
        renderReto();
        enMovilIrA('#panel-reto');
      });
    });
    var bg = $('#btn-guion');
    if (bg) bg.addEventListener('click', function () { verGuion(a.id, false); });
  }

  // ---------- Panel de reto ----------
  function cabeceraReto(r, p, interactivo) {
    var h = '<div class="reto-cab"><div><div class="reto-num">Reto ' + r.id + ' de 100 · Isla ' + r.arco + ' · ' + (((r.id - 1) % POR_ARCO) + 1) + '/10</div>';
    h += '<h3>' + esc(r.titulo) + '</h3></div>';
    if (interactivo) {
      var f = p ? p.f : 0;
      h += '<div class="intentos" title="Intentos">';
      for (var i = 0; i < 3; i++) h += '<span class="vida' + (i < f ? ' perdida' : '') + '">❤️</span>';
      h += '<span>&nbsp;vale ' + PUNTOS[f] + ' pts</span></div>';
    }
    h += '</div>';
    h += '<div class="enunciado">' + r.enunciado + '</div>';
    if (r.codigo) h += '<pre class="codigo"><code>' + resaltar(r.codigo) + '</code></pre>';
    if (window.curiosidad) h += '<p class="curiosidad">🧭 <b>Curiosidad del mundo:</b> ' + esc(window.curiosidad(r.id)) + '</p>';
    return h;
  }

  function renderReto() {
    var panel = $('#panel-reto');
    var e = S.estado;
    if (e.terminado && !S.retoVisto) S.retoVisto = TOTAL;
    var id = S.retoVisto;
    var r = RETO[id];
    var p = prog(id);
    var h;

    if (p && p.fin) {
      // Reto ya terminado: revisión
      h = cabeceraReto(r, p, false);
      if (r.tipo === 'opcion') {
        h += '<div class="opciones">';
        r.opciones.forEach(function (o, i) {
          var bien = o === p.sol;
          h += '<button class="opcion' + (bien ? ' bien' : '') + '" disabled><span class="letra">' + 'ABCD'[i] + '</span><span>' + o + '</span></button>';
        });
        h += '</div>';
      }
      h += bloqueResultado(id, p);
      h += '<div class="botones-fin">';
      if (e.siguiente) h += '<button class="btn btn-oro" id="btn-siguiente">Ir al reto ' + e.siguiente + ' ➜</button>';
      else h += '<button class="btn btn-oro" id="btn-tesoro">🧰 Abrir el cofre del tesoro</button>';
      h += '</div>';
      panel.innerHTML = h;
      var bs = $('#btn-siguiente');
      if (bs) bs.addEventListener('click', irSiguiente);
      var bt = $('#btn-tesoro');
      if (bt) bt.addEventListener('click', mostrarTesoro);
      return;
    }

    if (id !== e.siguiente) {
      panel.innerHTML = '<h3>🔒 Reto bloqueado</h3><p>Supera los retos anteriores para llegar hasta aquí.</p>';
      return;
    }

    // Reto actual: interactivo
    h = cabeceraReto(r, p, true);
    if (r.tipo === 'opcion') {
      var malas = S.fallosOpcion[id] || [];
      h += '<div class="opciones">';
      r.opciones.forEach(function (o, i) {
        var mal = malas.indexOf(i) >= 0;
        h += '<button class="opcion' + (mal ? ' mal' : '') + '" data-op="' + i + '"' + (mal ? ' disabled' : '') + '><span class="letra">' + 'ABCD'[i] + '</span><span>' + o + '</span></button>';
      });
      h += '</div>';
    } else {
      h += '<form class="respuesta-texto" id="form-texto" autocomplete="off">';
      h += '<input id="resp-texto" placeholder="Escribe tu respuesta…" spellcheck="false" autocapitalize="off" aria-label="Respuesta">';
      h += '<button class="btn btn-oro" type="submit">Comprobar</button></form>';
    }
    if (S.ultimo && S.ultimo.id === id && !S.ultimo.res.correcto) {
      var q = S.ultimo.res.intentosRestantes;
      h += '<div class="resultado mal"><h4>✗ ¡Agua en la bodega! Respuesta incorrecta.</h4>Te ' + (q === 1 ? 'queda 1 intento' : 'quedan ' + q + ' intentos') + '. Ahora el reto vale ' + PUNTOS[3 - q] + ' puntos.</div>';
    }
    panel.innerHTML = h;

    if (r.tipo === 'opcion') {
      panel.querySelectorAll('[data-op]').forEach(function (b) {
        b.addEventListener('click', function () { enviar(id, Number(b.getAttribute('data-op'))); });
      });
    } else {
      var inp = $('#resp-texto');
      inp.focus();
      $('#form-texto').addEventListener('submit', function (ev) {
        ev.preventDefault();
        if (!inp.value.trim()) { aviso('Escribe una respuesta antes de comprobar.'); return; }
        enviar(id, inp.value);
      });
    }
  }

  function bloqueResultado(id, p) {
    var h;
    if (p.ok) {
      var intento = p.f + 1;
      h = '<div class="resultado bien"><h4>✓ ¡Correcto! +' + p.p + ' puntos</h4>';
      h += 'Lo resolviste ' + (intento === 1 ? 'a la primera' : 'en el intento ' + intento) + '.';
    } else {
      h = '<div class="resultado mal"><h4>✗ Sin intentos: 0 puntos</h4>';
      h += 'La respuesta correcta era: <span class="solucion">' + (RETO[id].tipo === 'opcion' ? p.sol : esc(p.sol)) + '</span>';
    }
    if (p.exp) h += '<p class="explicacion">💡 ' + p.exp + '</p>';
    return h + '</div>';
  }

  function irSiguiente() {
    var sig = S.estado.siguiente;
    if (!sig) return;
    S.retoVisto = sig;
    S.arcoVisto = arcoDe(sig);
    S.ultimo = null;
    render();
    $('#panel-reto').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function enviar(id, respuesta) {
    if (S.ocupado) return;
    S.ocupado = true;
    var panel = $('#panel-reto');
    panel.classList.add('cargando');
    api('responder', { id: id, respuesta: respuesta })
      .then(function (res) {
        var e = S.estado;
        var p = e.progreso[id] || { f: 0, ok: false, p: 0 };
        p.f = res.fallos;
        p.ok = res.correcto;
        p.p = res.ganados;
        p.fin = res.fin;
        if (res.fin) { p.sol = res.solucion; p.exp = res.explicacion; }
        e.progreso[id] = p;
        e.puntos = res.puntos;
        e.completados = res.completados;
        e.siguiente = res.siguiente;
        e.terminado = res.siguiente === null;
        S.ultimo = { id: id, res: res };
        if (!res.correcto && RETO[id].tipo === 'opcion') {
          (S.fallosOpcion[id] = S.fallosOpcion[id] || []).push(respuesta);
        }
        render();
        if (!res.correcto && !res.fin) {
          panel.classList.add('temblor');
          setTimeout(function () { panel.classList.remove('temblor'); }, 400);
        }
        if (res.arcoCompletado) {
          setTimeout(function () { mostrarGuion(res.arcoCompletado, res.guion, true, !!res.juegoCompletado); }, 700);
        } else if (res.juegoCompletado) {
          setTimeout(mostrarTesoro, 700);
        }
      })
      .catch(function (err) { aviso(err.message, true); })
      .then(function () { S.ocupado = false; panel.classList.remove('cargando'); });
  }

  // -------------------------------------------------------------------------
  // Modales
  // -------------------------------------------------------------------------
  var alCerrar = null;
  function abrirModal(html, cb) {
    $('#modal-cuerpo').innerHTML = html;
    $('#modal').classList.remove('oculto');
    alCerrar = cb || null;
    $('#modal .modal-caja').scrollTop = 0;
  }
  function cerrarModal() {
    $('#modal').classList.add('oculto');
    var cb = alCerrar;
    alCerrar = null;
    if (cb) cb();
  }
  $('#modal-cerrar').addEventListener('click', cerrarModal);
  $('#modal').addEventListener('click', function (e) { if (e.target.id === 'modal') cerrarModal(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !$('#modal').classList.contains('oculto')) cerrarModal(); });

  function verGuion(arco) {
    api('guion', { arco: arco })
      .then(function (res) { mostrarGuion(arco, res.guion, false, false); })
      .catch(function (err) { aviso(err.message, true); });
  }

  function mostrarGuion(arco, g, celebrar, luegoTesoro) {
    var a = window.ARCOS[arco - 1];
    var h = '';
    if (celebrar) {
      var pts = puntosArco(arco);
      h += '<div class="felicitacion"><p class="grande">🏝️🚩</p>';
      h += '<h2>¡Enhorabuena! Has conquistado ' + esc(a.isla) + '</h2>';
      if (a.lore) h += '<p class="arco-lore">🗺️ ' + esc(a.lore) + '</p>';
      h += '<p>Has conseguido <b>' + pts + ' de 300 puntos</b> en esta isla. ';
      h += arco < 10
        ? 'Sigue navegando por la Gran Ruta: <b>pronto conseguirás el gran tesoro de Gol D. Roger</b>. ⚓</p>'
        : '¡Has llegado al final de la Gran Ruta! <b>El gran tesoro de Gol D. Roger te espera.</b> 🧰</p>';
      h += '</div>';
    } else {
      h += '<h2>📜 ' + esc(a.isla) + '</h2>';
    }
    h += '<h3>El gran script de la isla: <code>' + esc(g.fichero) + '</code></h3>';
    h += '<p>Este es el script completo sobre el que has trabajado en los 10 retos del arco:</p>';
    h += '<pre class="codigo"><code>' + resaltar(g.script) + '</code></pre>';
    h += '<h3>Cómo funciona</h3><ul class="lista-exp">';
    g.explicaciones.forEach(function (x) { h += '<li>' + x + '</li>'; });
    h += '</ul>';
    h += '<div class="botones-fin"><button class="btn btn-oro" id="btn-seguir">' + (luegoTesoro ? '🧰 Abrir el cofre del tesoro' : '⛵ Seguir navegando') + '</button></div>';
    abrirModal(h, luegoTesoro ? function () { setTimeout(mostrarTesoro, 200); } : function () { if (celebrar) irSiguiente(); });
    $('#btn-seguir').addEventListener('click', cerrarModal);
  }

  function mostrarTesoro() {
    var e = S.estado;
    var extra = (Math.floor(e.puntos / MAX_PUNTOS * 100) / 100).toFixed(2).replace('.', ',');
    var h = '<div class="felicitacion">';
    h += '<svg class="cofre" viewBox="0 0 220 170" aria-hidden="true">' +
      '<g class="brillos" fill="#ffd77a"><circle cx="70" cy="60" r="5"/><circle cx="110" cy="40" r="7"/><circle cx="150" cy="58" r="5"/><circle cx="95" cy="70" r="4"/><circle cx="128" cy="72" r="4"/>' +
      '<path d="M110 5 l4 14 14 4 -14 4 -4 14 -4 -14 -14 -4 14 -4z"/></g>' +
      '<rect x="40" y="85" width="140" height="70" rx="8" fill="#7a4a1e" stroke="#3b2a1a" stroke-width="4"/>' +
      '<rect x="40" y="85" width="140" height="14" fill="#e0a526" stroke="#3b2a1a" stroke-width="3"/>' +
      '<rect x="100" y="95" width="20" height="26" rx="3" fill="#e0a526" stroke="#3b2a1a" stroke-width="3"/>' +
      '<g class="tapa"><path d="M36 88 q74 -60 148 0z" fill="#9a5f28" stroke="#3b2a1a" stroke-width="4"/>' +
      '<path d="M60 72 q50 -36 100 0" fill="none" stroke="#e0a526" stroke-width="5"/></g></svg>';
    h += '<h2>¡Has encontrado el gran tesoro de Gol D. Roger!</h2>';
    h += '<p>Has completado las 10 islas y los 100 retos de la Gran Ruta del Scripting.</p>';
    h += '<p class="marcador-final">' + e.puntos + ' / ' + MAX_PUNTOS + ' pts</p>';
    h += '<p>Tu botín equivale a <b>' + extra + ' puntos extra</b> (puntos ÷ 3000).</p>';
    h += '<div class="tesoro-msg">🏴‍☠️ ¿Quieres volver a zarpar desde la primera isla? <b>Avisa a tu profesor</b>: él te habilitará un nuevo intento desde el panel del capitán.</div>';
    h += '<div class="botones-fin" style="justify-content:center"><button class="btn" id="btn-ver-ranking">🏆 Ver el ranking</button></div>';
    h += '</div>';
    abrirModal(h);
    $('#btn-ver-ranking').addEventListener('click', function () { cerrarModal(); abrirRanking(); });
  }

  // ---------- Ranking ----------
  $('#btn-ranking').addEventListener('click', abrirRanking);
  function abrirRanking() {
    abrirModal('<h2>🏆 Ranking de piratas</h2><p>Cargando…</p>');
    api('ranking').then(function (res) {
      repartirDe(res);
      var medalla = function (i) { return ['🥇', '🥈', '🥉'][i] || (i + 1); };
      var tabla1 = '<table><thead><tr><th>#</th><th>Pirata</th><th>Título</th><th class="m-oculta">Recompensa</th><th>Puntos</th><th class="m-oculta">Retos</th><th class="m-oculta">Intento</th></tr></thead><tbody>';
      res.ranking.forEach(function (u, i) {
        tabla1 += '<tr' + (u.usuario === S.estado.usuario ? ' class="yo"' : '') + '><td>' + medalla(i) + '</td><td class="pirata-celda"><img class="avatar-mini" alt="" src="' + avatarPirata(u.usuario) + '">' + esc(u.usuario) + '</td><td>' + esc(tituloPirata(u.puntos)) + '</td><td class="m-oculta">฿ ' + recompensa(u.puntos) + '</td><td>' + u.puntos + '</td><td class="m-oculta">' + u.completados + '/100</td><td class="m-oculta">' + u.intento + '</td></tr>';
      });
      if (!res.ranking.length) tabla1 += '<tr><td colspan="7">Todavía no hay tripulantes.</td></tr>';
      tabla1 += '</tbody></table>';
      var tabla2 = '<table><thead><tr><th>#</th><th>Pirata</th><th>Título</th><th>Puntos</th><th class="m-oculta">Intento</th><th class="m-oculta">Terminado</th></tr></thead><tbody>';
      res.historial.forEach(function (u, i) {
        tabla2 += '<tr' + (u.usuario === S.estado.usuario ? ' class="yo"' : '') + '><td>' + medalla(i) + '</td><td class="pirata-celda"><img class="avatar-mini" alt="" src="' + avatarPirata(u.usuario) + '">' + esc(u.usuario) + '</td><td>' + esc(tituloPirata(u.puntos)) + '</td><td>' + u.puntos + '</td><td class="m-oculta">' + u.intento + '</td><td class="m-oculta">' + esc(String(u.terminado).slice(0, 10)) + '</td></tr>';
      });
      if (!res.historial.length) tabla2 += '<tr><td colspan="6">Nadie ha encontrado el tesoro… todavía.</td></tr>';
      tabla2 += '</tbody></table>';
      var h = '<h2>🏆 Ranking de piratas</h2>';
      h += '<div class="pestanas"><button class="btn btn-peq activa" data-tab="1">Travesía actual</button><button class="btn btn-peq" data-tab="2">Tesoros encontrados</button></div>';
      h += '<div id="tab1">' + tabla1 + '</div><div id="tab2" class="oculto">' + tabla2 + '</div>';
      $('#modal-cuerpo').innerHTML = h;
      $('#modal-cuerpo').querySelectorAll('[data-tab]').forEach(function (b) {
        b.addEventListener('click', function () {
          var t = b.getAttribute('data-tab');
          $('#modal-cuerpo').querySelectorAll('[data-tab]').forEach(function (x) { x.classList.toggle('activa', x === b); });
          $('#tab1').classList.toggle('oculto', t !== '1');
          $('#tab2').classList.toggle('oculto', t !== '2');
        });
      });
    }).catch(function (err) { $('#modal-cuerpo').innerHTML = '<h2>Ranking</h2><p class="error">' + esc(err.message) + '</p>'; });
  }

  // ---------- Cambiar contraseña ----------
  $('#btn-clave').addEventListener('click', function () {
    var h = '<h2>🔑 Cambiar contraseña</h2><form id="form-clave" class="admin-form" style="max-width:360px">';
    h += '<label>Contraseña actual <input type="password" id="cl-actual" autocomplete="current-password" required></label>';
    h += '<label>Nueva contraseña <input type="password" id="cl-nueva" autocomplete="new-password" minlength="4" required></label>';
    h += '<label>Repite la nueva <input type="password" id="cl-nueva2" autocomplete="new-password" minlength="4" required></label>';
    h += '<button class="btn btn-oro" type="submit">Guardar</button><p class="error" id="cl-error"></p></form>';
    abrirModal(h);
    $('#form-clave').addEventListener('submit', function (e) {
      e.preventDefault();
      if ($('#cl-nueva').value !== $('#cl-nueva2').value) { $('#cl-error').textContent = 'Las contraseñas nuevas no coinciden'; return; }
      api('cambiarClave', { actual: $('#cl-actual').value, nueva: $('#cl-nueva').value })
        .then(function () { cerrarModal(); aviso('Contraseña cambiada. ¡Guárdala bien!'); })
        .catch(function (err) { $('#cl-error').textContent = err.message; });
    });
  });

  // ---------- Panel del capitán (admin) ----------
  $('#btn-admin').addEventListener('click', abrirAdmin);

  function claveAleatoria() {
    var c = 'abcdefghjkmnpqrstuvwxyz23456789', s = '';
    for (var i = 0; i < 6; i++) s += c[Math.floor(Math.random() * c.length)];
    return s;
  }

  function abrirAdmin() {
    abrirModal('<h2>🧭 Panel del capitán</h2><p>Cargando tripulación…</p>');
    api('adminListar').then(function (res) {
      var h = '<h2>🧭 Panel del capitán</h2>';
      h += '<h3>Añadir tripulantes</h3>';
      h += '<form id="form-alta" class="admin-form">';
      h += '<p style="margin:0">Un tripulante por línea con el formato <code>usuario;Nombre y apellidos;contraseña</code>. Si dejas la contraseña vacía, se genera una.</p>';
      h += '<textarea id="alta-lista" aria-label="Lista de tripulantes" placeholder="ana.ruiz;Ana Ruiz;\nluis.perez;Luis Pérez;Mar2026"></textarea>';
      h += '<div><button class="btn btn-oro" type="submit">➕ Crear usuarios</button></div>';
      h += '<div id="alta-res"></div></form>';
      h += '<h3>Tripulación (' + res.usuarios.length + ')</h3>';
      h += '<div class="borrar-varios"><label><input type="checkbox" id="sel-todos"> Seleccionar todos los alumnos</label>';
      h += '<button class="btn btn-peq btn-rojo" id="btn-borrar-sel" disabled>🗑️ Eliminar seleccionados</button></div>';
      h += '<table class="tabla-admin"><thead><tr><th></th><th>Usuario</th><th>Nombre</th><th>Puntos</th><th>Retos</th><th>Intento</th><th>Acciones</th></tr></thead><tbody>';
      res.usuarios.forEach(function (u) {
        var alumno = u.rol !== 'admin';
        h += '<tr><td class="td-sel">' + (alumno ? '<input type="checkbox" class="sel-u" value="' + esc(u.usuario) + '" aria-label="Seleccionar ' + esc(u.usuario) + '">' : '') + '</td>';
        h += '<td class="td-usuario"><b>' + esc(u.usuario) + '</b>' + (alumno ? '' : ' ⭐') + '</td><td class="td-nombre">' + esc(u.nombre) + '</td>';
        h += '<td data-et="Puntos">' + u.puntos + '</td><td data-et="Retos">' + u.completados + '/100</td><td data-et="Intento">' + u.intento + '</td><td class="td-acciones">';
        h += '<button class="btn btn-peq" data-acc="clave" data-u="' + esc(u.usuario) + '">🔑 Clave</button>';
        if (alumno) {
          h += '<button class="btn btn-peq" data-acc="intento" data-u="' + esc(u.usuario) + '">🔄 Nuevo intento</button>';
          h += '<button class="btn btn-peq btn-rojo" data-acc="borrar" data-u="' + esc(u.usuario) + '">🗑️ Eliminar</button>';
        }
        h += '</td></tr>';
      });
      h += '</tbody></table>';
      $('#modal-cuerpo').innerHTML = h;

      $('#form-alta').addEventListener('submit', function (e) {
        e.preventDefault();
        var lineas = $('#alta-lista').value.split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
        if (!lineas.length) { aviso('Escribe al menos un tripulante'); return; }
        var lista = lineas.map(function (l) {
          var t = l.split(';');
          return { usuario: (t[0] || '').trim(), nombre: (t[1] || t[0] || '').trim(), clave: (t[2] || '').trim() || claveAleatoria() };
        });
        api('adminCrear', { usuarios: lista }).then(function (r) {
          var creados = lista.filter(function (x) { return r.creados.indexOf(x.usuario.toLowerCase()) >= 0; });
          var txt = creados.length ? 'Creados (cópialo y repártelo; las contraseñas no se vuelven a mostrar):\n\n' + creados.map(function (x) { return x.usuario.toLowerCase() + '\t' + x.clave + '\t' + x.nombre; }).join('\n') : '';
          if (r.errores.length) txt += (txt ? '\n\n' : '') + 'Errores:\n' + r.errores.join('\n');
          var cont = '<pre class="creados">' + esc(txt) + '</pre><button class="btn" id="btn-recargar">Actualizar lista</button>';
          $('#alta-res').innerHTML = cont;
          $('#btn-recargar').addEventListener('click', abrirAdmin);
        }).catch(function (err) { aviso(err.message, true); });
      });

      // Eliminar varias cuentas a la vez
      var casillas = $('#modal-cuerpo').querySelectorAll('.sel-u');
      var btnSel = $('#btn-borrar-sel');
      function marcados() { return Array.prototype.filter.call(casillas, function (c) { return c.checked; }).map(function (c) { return c.value; }); }
      function contar() { var n = marcados().length; btnSel.disabled = !n; btnSel.textContent = '🗑️ Eliminar seleccionados' + (n ? ' (' + n + ')' : ''); }
      casillas.forEach(function (c) { c.addEventListener('change', contar); });
      $('#sel-todos').addEventListener('change', function () { var v = this.checked; casillas.forEach(function (c) { c.checked = v; }); contar(); });
      btnSel.addEventListener('click', function () {
        var lista = marcados();
        if (!lista.length) return;
        if (!confirm('¿Eliminar definitivamente ' + lista.length + ' cuenta(s)?\n\n' + lista.join(', ') + '\n\nSe borran su progreso y sus puntos. No se puede deshacer.')) return;
        btnSel.disabled = true;
        var hechos = 0, fallos = [];
        (function siguiente(i) {
          if (i >= lista.length) {
            aviso(hechos + ' cuenta(s) eliminada(s)' + (fallos.length ? '. Fallaron: ' + fallos.join(', ') : ''), !!fallos.length);
            abrirAdmin();
            return;
          }
          btnSel.textContent = 'Eliminando ' + (i + 1) + ' de ' + lista.length + '…';
          api('adminBorrar', { usuario: lista[i] })
            .then(function () { hechos++; }, function () { fallos.push(lista[i]); })
            .then(function () { siguiente(i + 1); });
        })(0);
      });

      $('#modal-cuerpo').querySelectorAll('[data-acc]').forEach(function (b) {
        b.addEventListener('click', function () {
          var u = b.getAttribute('data-u'), acc = b.getAttribute('data-acc');
          if (acc === 'clave') {
            var nueva = prompt('Nueva contraseña para ' + u + ' (mínimo 4 caracteres):', claveAleatoria());
            if (!nueva) return;
            api('adminClave', { usuario: u, clave: nueva }).then(function () { aviso('Contraseña de ' + u + ' cambiada a: ' + nueva); }).catch(function (err) { aviso(err.message, true); });
          } else if (acc === 'intento') {
            if (!confirm('¿Habilitar un nuevo intento para ' + u + '? Su progreso actual se borrará (las partidas terminadas quedan en el historial).')) return;
            api('adminIntento', { usuario: u }).then(function (r) { aviso(u + ' empieza el intento ' + r.intento); abrirAdmin(); }).catch(function (err) { aviso(err.message, true); });
          } else if (acc === 'borrar') {
            if (!confirm('¿Eliminar definitivamente la cuenta de ' + u + '? Se borran su progreso y sus puntos. No se puede deshacer.')) return;
            api('adminBorrar', { usuario: u }).then(function () { aviso(u + ' borrado'); abrirAdmin(); }).catch(function (err) { aviso(err.message, true); });
          }
        });
      });
    }).catch(function (err) { $('#modal-cuerpo').innerHTML = '<h2>Panel del capitán</h2><p class="error">' + esc(err.message) + '</p>'; });
  }

  // -------------------------------------------------------------------------
  // Arranque
  // -------------------------------------------------------------------------
  function arrancar() {
    if (!window.MOCK_API && !(window.CONFIG && window.CONFIG.API_URL)) {
      mostrarLogin();
      $('#login-error').textContent = 'El juego aún no está conectado al servidor. Profe: pega la URL de Apps Script en js/config.js.';
      return;
    }
    if (!S.token) { mostrarLogin(); return; }
    api('estado').then(function (res) { entrar(res.estado); }).catch(function () { cerrarSesionLocal(); });
  }
  arrancar();
})();
