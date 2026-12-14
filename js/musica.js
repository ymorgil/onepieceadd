// Música de fondo bajita con botón de silencio (se recuerda en el navegador).
// Por defecto suena una melodía marinera tradicional de dominio público
// ("What Shall We Do with the Drunken Sailor"), sintetizada aquí mismo con Web Audio.
// Si en js/config.js pones MUSICA: 'img/tu-musica.mp3' (o una URL), se usa ese fichero.
(function () {
  var CLAVE = 'granruta_musica';
  var VOLUMEN = 0.06;                      // bajito
  var silenciada = localStorage.getItem(CLAVE) === 'off';
  var iniciada = false, ctx = null, master = null, audio = null, temporizador = null;

  // Notas (semitonos respecto a La4) y duración en corcheas. Melodía tradicional en re dórico.
  var N = { D4: -7, E4: -5, F4: -4, G4: -2, A4: 0, B4: 2, C5: 3, D5: 5, R: null };
  var FRASE_A = [['A4',2],['A4',1],['A4',1],['A4',2],['A4',1],['A4',1],['A4',2],['D4',2],['F4',2],['A4',2]];
  var FRASE_B = [['G4',2],['G4',1],['G4',1],['G4',2],['G4',1],['G4',1],['G4',2],['C4',2],['E4',2],['G4',2]];
  var FRASE_C = [['A4',2],['B4',1],['C5',1],['D5',2],['C5',1],['B4',1],['A4',2],['F4',2],['G4',2],['E4',2],['D4',4],['R',4]];
  N.C4 = -9;
  var MELODIA = [].concat(FRASE_A, FRASE_B, FRASE_A, FRASE_C);
  var BAJO = ['D3','D3','C3','C3','D3','D3','A2','D3'];
  var BAJO_N = { D3: -19, C3: -21, A2: -24 };
  var CORCHEA = 0.2;                       // segundos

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

  function vuelta() {
    var t = ctx.currentTime + 0.1, total = 0;
    MELODIA.forEach(function (n) {
      var d = n[1] * CORCHEA;
      if (N[n[0]] !== null) { nota(N[n[0]], t + total, d, 'triangle', 0.9); nota(N[n[0]] + 12, t + total, d, 'sine', 0.15); }
      total += d;
    });
    var compas = total / BAJO.length;
    BAJO.forEach(function (b, i) { nota(BAJO_N[b], t + i * compas, compas * 0.9, 'sine', 0.7); });
    temporizador = setTimeout(vuelta, total * 1000 + 1200);   // pausa breve y vuelve a empezar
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
