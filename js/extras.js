// Extras de ambientación: títulos piratas, cartel de «Se busca» y curiosidades del mundo.
// Textos redactados para este juego; el cartel es un diseño propio en SVG.
(function () {
  var TITULOS = [
    [0, 'Grumete'], [300, 'Marinero'], [600, 'Contramaestre'], [900, 'Primer oficial'],
    [1200, 'Capitán'], [1600, 'Supernova'], [2000, 'Señor de la Guerra del Mar'],
    [2400, 'Emperador del Mar'], [2800, 'Rey de los Piratas']
  ];
  window.tituloPirata = function (puntos) {
    var t = TITULOS[0][1];
    TITULOS.forEach(function (x) { if (puntos >= x[0]) t = x[1]; });
    return t;
  };

  // 1 punto = 1.000.000 de berries
  window.recompensa = function (puntos) {
    return (puntos * 1000000).toLocaleString('es-ES');
  };

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  window.cartelSeBusca = function (nombre, puntos) {
    var retrato = window.iconoReto ? window.iconoReto(1 + (nombre.length % 10), 1 + 2 * (nombre.length % 5)) : '';
    return '<div class="se-busca" title="Tu cartel de recompensa">' +
      '<div class="sb-titulo">SE BUSCA</div>' +
      '<div class="sb-sub">VIVO O MUERTO</div>' +
      (retrato ? '<img class="sb-retrato" alt="" src="' + retrato + '">' : '') +
      '<div class="sb-nombre">' + esc(nombre) + '</div>' +
      '<div class="sb-cifra">฿ ' + window.recompensa(puntos) + '</div>' +
      '<div class="sb-titulo-pirata">' + esc(window.tituloPirata(puntos)) + '</div>' +
      '</div>';
  };

  var CURIOSIDADES = [
    'La Grand Line da la vuelta al mundo cortando la Red Line en dos puntos.',
    'Las Calm Belts son mares sin viento ni corrientes, llenos de enormes reyes marinos.',
    'En la Grand Line las brújulas normales no sirven: se navega con un Log Pose, que apunta a la siguiente isla.',
    'El Log Pose tarda un tiempo en «cargar» el magnetismo de cada isla antes de poder zarpar.',
    'Un Eternal Pose apunta siempre a la misma isla, sin importar dónde estés.',
    'La moneda del mundo es el berry (฿).',
    'Las frutas del diablo dan poderes a quien las come, pero le impiden nadar.',
    'Se dice que nadie puede comer dos frutas del diablo distintas.',
    'Hay tres tipos de frutas del diablo: Paramecia, Zoan y Logia.',
    'El kairoseki es una piedra marina que anula los poderes de las frutas del diablo.',
    'La Marina usa kairoseki en el casco de sus barcos para cruzar las Calm Belts sin ser atacados.',
    'Los Den Den Mushi son caracoles que se usan como teléfonos.',
    'Las corrientes de los cuatro mares suben por Reverse Mountain y se juntan en su cima.',
    'Para llegar a Isla Gyojin hay que bajar 10.000 metros con el barco recubierto por una burbuja.',
    'Skypiea flota sobre un mar de nubes a 10.000 metros de altura.',
    'En Skypiea existen «diales», conchas que guardan sonido, luz, aire o impactos.',
    'Mary Geoise, en lo alto de la Red Line, es la sede del Gobierno Mundial.',
    'Impel Down tiene varios niveles y cada uno es peor que el anterior.',
    'Los Siete Señores de la Guerra del Mar eran piratas aliados con el Gobierno Mundial.',
    'Los cuatro Emperadores del Mar dominan el Nuevo Mundo.',
    'Los carteles de recompensa muestran cuánto ofrece el Gobierno Mundial por cada pirata.',
    'El Haki es una fuerza interior que todo el mundo tiene, aunque pocos la despiertan.',
    'Existen tres tipos de Haki: observación, armadura y el del rey conquistador.',
    'Los Poneglyphs son bloques de piedra indestructibles con textos en una escritura antigua.',
    'Los Road Poneglyphs marcan el camino hasta Laugh Tale.',
    'Ohara era una isla de sabios dedicados a estudiar la historia antigua.',
    'El «Siglo Vacío» es un periodo de cien años del que no queda historia escrita.',
    'Wano no acepta visitantes extranjeros y protege sus costas con cascadas enormes.',
    'Thriller Bark es en realidad un barco gigantesco del tamaño de una isla.',
    'Water 7 es una ciudad de canales famosa por sus carpinteros de barcos.',
    'Enies Lobby es una isla judicial con un enorme agujero en el mar a su alrededor.',
    'En Alabasta se viaja por el desierto a lomos de patos gigantes.',
    'Laugh Tale es la última isla de la Grand Line.',
    'Gol D. Roger fue el primero en recorrer toda la Grand Line.',
    'La era de los piratas empezó con las últimas palabras de Gol D. Roger.',
    'La Red Line es un continente que rodea el mundo de norte a sur.',
    'Para cruzar al Nuevo Mundo hay dos caminos: por Mary Geoise o por debajo de la Red Line.',
    'Los barcos del Nuevo Mundo necesitan un Log Pose de tres agujas.',
    'El East Blue tiene fama de ser el mar más tranquilo de los cuatro.',
    'Hay islas en la Grand Line con climas imposibles: verano e invierno a pocas millas.'
  ];
  window.curiosidad = function (id) { return CURIOSIDADES[(id * 7) % CURIOSIDADES.length]; };
})();
