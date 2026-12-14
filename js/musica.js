// Música de fondo bajita con botón de silencio (se recuerda en el navegador).
// Por defecto suena una melodía original de aventura, sintetizada aquí mismo con Web Audio.
// Si en js/config.js pones MUSICA: 'img/tu-musica.mp3' (o una URL), se usa ese fichero.
(function () {
  var CLAVE = 'granruta_musica';
  var VOLUMEN = 0.06;                      // bajito
  var silenciada = localStorage.getItem(CLAVE) === 'off';
  var iniciada = false, ctx = null, master = null, audio = null, temporizador = null;

  // Melodía original de aventura en Re mayor (compuesta para este juego), 8 compases de corcheas.
  // Valores: semitonos respecto a La4; null = silencio.
  var R = null;
  var MELODIA = [
    [5, 0, -3, 0, 5, 7, 9, 5], [10, 9, 7, 5, 2, 5, 10, 9], [7, 4, 0, 4, 7, 9, 12, 7], [9, 7, 5, 4, 5, R, 5, R],
    [9, 12, 9, 5, 9, 12, 14, 12], [10, 14, 10, 7, 10, 9, 7, 5], [4, 7, 9, 7, 4, 0, 2, 4], [5, R, 0, R, 5, R, R, R]
  ];
  var RAIZ = [-19, -14, -12, -19, -19, -14, -12, -19];   // Re, Sol, La, Re…
  var CORCHEA = 0.16;                                   // segundos (tempo animado)

  function frec(semi) { return 440 * Math.pow(2, semi / 12); }

  function nota(semi, t, dur, tipo, vol) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = tipo; o.frequency.value = frec(semi);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur * 0.95);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur);
  }

  function golpe(t, grave) {
    if (grave) {                                           // bombo
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.12);
      g.gain.setValueAtTime(0.9, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + 0.16);
    } else {                                               // charles (ruido corto)
      var len = Math.floor(ctx.sampleRate * 0.04), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
      var src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g2 = ctx.createGain();
      f.type = 'highpass'; f.frequency.value = 6000; g2.gain.value = 0.25;
      src.buffer = buf; src.connect(f); f.connect(g2); g2.connect(master); src.start(t);
    }
  }

  function vuelta() {
    var t0 = ctx.currentTime + 0.1, k = 0;
    MELODIA.forEach(function (compas, c) {
      compas.forEach(function (semi, i) {
        var t = t0 + k * CORCHEA;
        if (semi !== null) { nota(semi, t, CORCHEA * 1.6, 'triangle', 0.8); nota(semi + 12, t, CORCHEA, 'square', 0.06); }
        if (i % 2 === 0) nota(RAIZ[c] + (i % 4 === 2 ? 7 : 0), t, CORCHEA * 1.8, 'sawtooth', 0.12);   // bajo raíz-quinta
        if (i % 4 === 0) nota(RAIZ[c] + 24 + 4, t, CORCHEA * 3.5, 'sine', 0.12);                     // acorde suave (3ª)
        golpe(t, i % 4 === 0);
        if (i % 2 === 1) golpe(t, false);
        k++;
      });
    });
    temporizador = setTimeout(vuelta, k * CORCHEA * 1000);
  }

  function arrancar() {
    if (iniciada || silenciada) return;
    iniciada = true;
    var propia = (window.CONFIG || {}).MUSICA;
    if (propia) {
      audio = new Audio(propia); audio.loop = true; audio.volume = 0.15;
      audio.play().catch(function () { iniciada = false; });
      return;
    }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC(); master = ctx.createGain(); master.gain.value = VOLUMEN; master.connect(ctx.destination);
    vuelta();
  }

  function parar() {
    if (audio) audio.pause();
    if (temporizador) clearTimeout(temporizador);
    if (ctx) ctx.close();
    ctx = null; audio = null; temporizador = null; iniciada = false;
  }

  function pintarBoton() {
    var b = document.getElementById('btn-musica');
    if (!b) return;
    b.textContent = silenciada ? '🔇' : '🔊';
    b.title = silenciada ? 'Activar música' : 'Silenciar música';
  }

  document.addEventListener('DOMContentLoaded', pintarBoton);
  pintarBoton();
  document.addEventListener('click', function (ev) {
    if (ev.target && ev.target.closest && ev.target.closest('#btn-musica')) {
      silenciada = !silenciada;
      localStorage.setItem(CLAVE, silenciada ? 'off' : 'on');
      if (silenciada) parar(); else arrancar();
      pintarBoton();
      return;
    }
    arrancar();   // los navegadores solo dejan sonar audio tras un clic del usuario
  }, true);
})();
