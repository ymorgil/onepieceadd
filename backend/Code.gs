/**
 * Code.gs — Servidor del juego «La Gran Ruta del Scripting» (onepieceadd)
 *
 * Funciona como una aplicación web de Google Apps Script unida a una hoja de cálculo.
 * Guarda usuarios, progreso y puntuaciones en la hoja y comprueba las respuestas
 * (que están en Respuestas.gs, un archivo PRIVADO que NO se sube a GitHub).
 *
 * Instalación: mira docs/guia-despliegue.md
 */

var HOJA_USUARIOS = 'Usuarios';
var HOJA_HISTORIAL = 'Historial';
var COLS = ['usuario', 'nombre', 'rol', 'sal', 'hash', 'intento', 'progreso', 'puntos',
            'completados', 'token', 'caduca', 'actualizado'];
var COLS_HIST = ['usuario', 'nombre', 'intento', 'puntos', 'terminado'];

var ADMIN_INICIAL = { usuario: 'admin', clave: 'onepiece', nombre: 'Capitán (profesor)' };
var PRUEBA_INICIAL = { usuario: 'prueba', clave: 'prueba', nombre: 'Usuario de prueba' };
var TOTAL_RETOS = 100;
var RETOS_POR_ARCO = 10;
var PUNTOS = [30, 20, 10];   // 1.er, 2.º y 3.er intento
var MAX_FALLOS = 3;
var HORAS_SESION = 12;

// ---------------------------------------------------------------------------
// Entrada HTTP
// ---------------------------------------------------------------------------
function doGet() {
  return salida({ ok: true, mensaje: 'API de onepieceadd funcionando' });
}

function doPost(e) {
  var d;
  try {
    d = JSON.parse(e.postData.contents);
  } catch (err) {
    return salida({ ok: false, error: 'Petición no válida' });
  }
  try {
    return salida(despachar(d));
  } catch (err) {
    return salida({ ok: false, error: String(err && err.message ? err.message : err) });
  }
}

function salida(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function despachar(d) {
  asegurarHojas();
  switch (d.accion) {
    case 'login':         return login(d);
    case 'estado':        return { ok: true, estado: estadoDe(sesion(d)) };
    case 'responder':     return conCandado(function () { return responder(d); });
    case 'guion':         return guion(d);
    case 'ranking':       return ranking(d);
    case 'cambiarClave':  return conCandado(function () { return cambiarClave(d); });
    case 'logout':        return conCandado(function () { return logout(d); });
    case 'adminListar':   return adminListar(d);
    case 'adminCrear':    return conCandado(function () { return adminCrear(d); });
    case 'adminClave':    return conCandado(function () { return adminClave(d); });
    case 'adminIntento':  return conCandado(function () { return adminIntento(d); });
    case 'adminBorrar':   return conCandado(function () { return adminBorrar(d); });
    default: throw new Error('Acción desconocida');
  }
}

function conCandado(fn) {
  var lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try { return fn(); } finally { lock.releaseLock(); }
}

// ---------------------------------------------------------------------------
// Hojas
// ---------------------------------------------------------------------------
/** Ejecuta esta función una vez desde el editor para crear las hojas y el admin. */
function instalar() {
  asegurarHojas();
  Logger.log('Listo. Usuarios: admin / onepiece (cámbiala al entrar) y prueba / prueba.');
}

function libro() { return SpreadsheetApp.getActiveSpreadsheet(); }

function asegurarHojas() {
  var ss = libro();
  var sh = ss.getSheetByName(HOJA_USUARIOS);
  if (!sh) {
    sh = ss.insertSheet(HOJA_USUARIOS);
    sh.getRange(1, 1, 1000, COLS.length).setNumberFormat('@');  // todo como texto
    sh.getRange(1, 1, 1, COLS.length).setValues([COLS]);
    sh.setFrozenRows(1);
  }
  var hist = ss.getSheetByName(HOJA_HISTORIAL);
  if (!hist) {
    hist = ss.insertSheet(HOJA_HISTORIAL);
    hist.getRange(1, 1, 1, COLS_HIST.length).setValues([COLS_HIST]);
    hist.setFrozenRows(1);
  }
  if (sh.getLastRow() < 2) {
    guardar(nuevoUsuario(ADMIN_INICIAL.usuario, ADMIN_INICIAL.nombre, ADMIN_INICIAL.clave, 'admin'));
    guardar(nuevoUsuario(PRUEBA_INICIAL.usuario, PRUEBA_INICIAL.nombre, PRUEBA_INICIAL.clave, 'alumno'));
  }
}

function leerUsuarios() {
  var v = libro().getSheetByName(HOJA_USUARIOS).getDataRange().getValues();
  var lista = [];
  for (var i = 1; i < v.length; i++) {
    if (!v[i][0]) continue;
    var u = { fila: i + 1 };
    for (var j = 0; j < COLS.length; j++) u[COLS[j]] = v[i][j] === undefined ? '' : String(v[i][j]);
    lista.push(u);
  }
  return lista;
}

function buscar(usuario) {
  var n = normUsuario(usuario);
  var lista = leerUsuarios();
  for (var i = 0; i < lista.length; i++) if (lista[i].usuario.toLowerCase() === n) return lista[i];
  return null;
}

function guardar(u) {
  var sh = libro().getSheetByName(HOJA_USUARIOS);
  u.actualizado = new Date().toISOString();
  var fila = COLS.map(function (c) { return u[c] === undefined || u[c] === null ? '' : String(u[c]); });
  if (u.fila) {
    sh.getRange(u.fila, 1, 1, COLS.length).setValues([fila]);
  } else {
    sh.appendRow(fila);
  }
}

function nuevoUsuario(usuario, nombre, clave, rol) {
  var sal = Utilities.getUuid();
  return {
    usuario: normUsuario(usuario), nombre: nombre || usuario, rol: rol || 'alumno',
    sal: sal, hash: resumen(sal + clave), intento: 1, progreso: '{}', puntos: 0,
    completados: 0, token: '', caduca: ''
  };
}

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------
function resumen(texto) {
  var bytes = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, texto, Utilities.Charset.UTF_8);
  return 'h' + bytes.map(function (b) { return ('0' + ((b + 256) % 256).toString(16)).slice(-2); }).join('');
}

function normUsuario(u) { return String(u || '').trim().toLowerCase(); }

function validarUsuario(u) {
  if (!/^[a-z0-9._-]{2,30}$/.test(u)) {
    throw new Error('Usuario no válido: «' + u + '» (usa letras sin tildes, números, punto, guion o guion bajo)');
  }
}

function validarClave(c) {
  if (String(c || '').length < 4) throw new Error('La contraseña debe tener al menos 4 caracteres');
}

function normTexto(t) {
  return String(t === undefined || t === null ? '' : t)
    .replace(/[“”]/g, '"').replace(/[‘’]/g, "'")
    .replace(/\s+/g, ' ').trim();
}

function progresoDe(u) {
  try { return JSON.parse(u.progreso || '{}') || {}; } catch (e) { return {}; }
}

function terminado(p, id) {
  var r = p[id];
  return !!r && (r.ok || r.f >= MAX_FALLOS);
}

function siguienteReto(p) {
  for (var id = 1; id <= TOTAL_RETOS; id++) if (!terminado(p, id)) return id;
  return null;
}

function arcoDe(id) { return Math.ceil(id / RETOS_POR_ARCO); }

function arcoTerminado(p, arco) {
  for (var id = (arco - 1) * RETOS_POR_ARCO + 1; id <= arco * RETOS_POR_ARCO; id++) {
    if (!terminado(p, id)) return false;
  }
  return true;
}

// ---------------------------------------------------------------------------
// Sesión
// ---------------------------------------------------------------------------
function sesion(d, soloAdmin) {
  if (!d.token) throw new Error('SESION');
  var lista = leerUsuarios();
  var u = null;
  for (var i = 0; i < lista.length; i++) if (lista[i].token && lista[i].token === d.token) { u = lista[i]; break; }
  if (!u || Number(u.caduca) < Date.now()) throw new Error('SESION');
  if (soloAdmin && u.rol !== 'admin') throw new Error('Solo el capitán (admin) puede hacer esto');
  return u;
}

function login(d) {
  var u = buscar(d.usuario);
  if (!u || resumen(u.sal + String(d.clave || '')) !== u.hash) {
    Utilities.sleep(800);
    throw new Error('Usuario o contraseña incorrectos');
  }
  return conCandado(function () {
    var fresco = buscar(d.usuario);
    // Si ya tenía una sesión válida (otro ordenador), se reutiliza el token
    if (!fresco.token || Number(fresco.caduca) < Date.now()) fresco.token = 't' + Utilities.getUuid();
    fresco.caduca = Date.now() + HORAS_SESION * 3600 * 1000;
    guardar(fresco);
    return { ok: true, token: fresco.token, estado: estadoDe(fresco) };
  });
}

function logout(d) {
  var u = sesion(d);
  u.token = '';
  u.caduca = '';
  guardar(u);
  return { ok: true };
}

function cambiarClave(d) {
  var u = sesion(d);
  if (resumen(u.sal + String(d.actual || '')) !== u.hash) throw new Error('La contraseña actual no es correcta');
  validarClave(d.nueva);
  u.sal = Utilities.getUuid();
  u.hash = resumen(u.sal + String(d.nueva));
  guardar(u);
  return { ok: true };
}

function estadoDe(u) {
  var p = progresoDe(u);
  var prog = {};
  for (var id in p) {
    var r = p[id];
    var item = { f: r.f || 0, ok: !!r.ok, p: r.p || 0, fin: terminado(p, id) };
    if (item.fin && RESPUESTAS[id]) {
      item.sol = RESPUESTAS[id].solucion;
      item.exp = RESPUESTAS[id].explicacion;
    }
    prog[id] = item;
  }
  return {
    usuario: u.usuario, nombre: u.nombre, rol: u.rol, intento: Number(u.intento) || 1,
    puntos: Number(u.puntos) || 0, completados: Number(u.completados) || 0,
    siguiente: siguienteReto(p), progreso: prog, terminado: siguienteReto(p) === null
  };
}

// ---------------------------------------------------------------------------
// Juego
// ---------------------------------------------------------------------------
function responder(d) {
  var u = sesion(d);
  var p = progresoDe(u);
  var id = Number(d.id);
  var sig = siguienteReto(p);
  if (sig === null) throw new Error('Ya has completado la Gran Ruta. Pide al capitán un nuevo intento.');
  if (id !== sig) throw new Error('Ese reto no está disponible ahora (te toca el reto ' + sig + ')');

  var R = RESPUESTAS[id];
  var correcto;
  if (R.tipo === 'opcion') {
    correcto = Number(d.respuesta) === Number(R.ok);
  } else {
    var dada = normTexto(d.respuesta);
    correcto = R.ok.some(function (x) { return normTexto(x) === dada; });
  }

  var r = p[id] || { f: 0, ok: false, p: 0 };
  var ganados = 0;
  if (correcto) {
    ganados = PUNTOS[r.f] || 0;
    r.ok = true;
    r.p = ganados;
  } else {
    r.f += 1;
  }
  p[id] = r;

  var puntos = 0, completados = 0;
  for (var k = 1; k <= TOTAL_RETOS; k++) {
    if (p[k]) puntos += p[k].p || 0;
    if (terminado(p, k)) completados++;
  }
  u.progreso = JSON.stringify(p);
  u.puntos = puntos;
  u.completados = completados;
  guardar(u);

  var fin = terminado(p, id);
  var res = {
    ok: true, correcto: correcto, ganados: ganados, fallos: r.f,
    intentosRestantes: fin ? 0 : MAX_FALLOS - r.f, fin: fin,
    puntos: puntos, completados: completados, siguiente: siguienteReto(p)
  };
  if (fin) {
    res.solucion = R.solucion;
    res.explicacion = R.explicacion;
    var arco = arcoDe(id);
    if (id % RETOS_POR_ARCO === 0 && arcoTerminado(p, arco)) {
      res.arcoCompletado = arco;
      res.guion = GUIONES[arco];
    }
    if (res.siguiente === null) {
      res.juegoCompletado = true;
      libro().getSheetByName(HOJA_HISTORIAL)
        .appendRow([u.usuario, u.nombre, u.intento, puntos, new Date().toISOString()]);
    }
  }
  return res;
}

function guion(d) {
  var u = sesion(d);
  var arco = Number(d.arco);
  if (!(arco >= 1 && arco <= 10)) throw new Error('Arco no válido');
  if (!arcoTerminado(progresoDe(u), arco)) throw new Error('Aún no has terminado esa isla');
  return { ok: true, arco: arco, guion: GUIONES[arco] };
}

function ranking(d) {
  sesion(d);
  var alumnos = leerUsuarios().filter(function (u) { return u.rol !== 'admin'; })
    .map(function (u) {
      return { usuario: u.usuario, nombre: u.nombre, puntos: Number(u.puntos) || 0,
               completados: Number(u.completados) || 0, intento: Number(u.intento) || 1,
               actualizado: u.actualizado };
    });
  alumnos.sort(function (a, b) {
    return b.puntos - a.puntos || b.completados - a.completados ||
      String(a.actualizado).localeCompare(String(b.actualizado));
  });
  var v = libro().getSheetByName(HOJA_HISTORIAL).getDataRange().getValues();
  var hist = [];
  for (var i = 1; i < v.length; i++) {
    if (!v[i][0]) continue;
    hist.push({ usuario: String(v[i][0]), nombre: String(v[i][1]), intento: Number(v[i][2]),
                puntos: Number(v[i][3]), terminado: String(v[i][4]) });
  }
  hist.sort(function (a, b) { return b.puntos - a.puntos; });
  return { ok: true, ranking: alumnos, historial: hist };
}

// ---------------------------------------------------------------------------
// Administración (solo rol admin)
// ---------------------------------------------------------------------------
function adminListar(d) {
  sesion(d, true);
  return {
    ok: true,
    usuarios: leerUsuarios().map(function (u) {
      return { usuario: u.usuario, nombre: u.nombre, rol: u.rol, intento: Number(u.intento) || 1,
               puntos: Number(u.puntos) || 0, completados: Number(u.completados) || 0,
               actualizado: u.actualizado };
    })
  };
}

/** d.usuarios = [{usuario, nombre, clave}] */
function adminCrear(d) {
  sesion(d, true);
  var lista = d.usuarios || [];
  var creados = [], errores = [];
  lista.forEach(function (x) {
    try {
      var login = normUsuario(x.usuario);
      validarUsuario(login);
      validarClave(x.clave);
      if (buscar(login)) throw new Error('El usuario «' + login + '» ya existe');
      guardar(nuevoUsuario(login, String(x.nombre || login).trim(), String(x.clave), 'alumno'));
      creados.push(login);
    } catch (e) {
      errores.push(String(e.message || e));
    }
  });
  return { ok: true, creados: creados, errores: errores };
}

function adminClave(d) {
  sesion(d, true);
  var u = buscar(d.usuario);
  if (!u) throw new Error('No existe ese usuario');
  validarClave(d.clave);
  u.sal = Utilities.getUuid();
  u.hash = resumen(u.sal + String(d.clave));
  u.token = '';
  guardar(u);
  return { ok: true };
}

/** Habilita un nuevo intento: borra el progreso (la partida terminada queda en Historial). */
function adminIntento(d) {
  sesion(d, true);
  var u = buscar(d.usuario);
  if (!u) throw new Error('No existe ese usuario');
  u.intento = (Number(u.intento) || 1) + 1;
  u.progreso = '{}';
  u.puntos = 0;
  u.completados = 0;
  guardar(u);
  return { ok: true, intento: u.intento };
}

function adminBorrar(d) {
  var yo = sesion(d, true);
  var u = buscar(d.usuario);
  if (!u) throw new Error('No existe ese usuario');
  if (u.usuario === yo.usuario) throw new Error('No puedes borrarte a ti mismo');
  libro().getSheetByName(HOJA_USUARIOS).deleteRow(u.fila);
  return { ok: true };
}
