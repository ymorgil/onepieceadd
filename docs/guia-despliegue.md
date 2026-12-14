# Guía de despliegue: La Gran Ruta del Scripting

El juego tiene dos partes:

| Parte | Dónde vive | Qué hace |
|---|---|---|
| **Web** (`index.html`, `css/`, `js/`) | GitHub Pages (repo público `onepieceadd`) | Lo que ve el alumnado: mapa, retos, ranking, cofre y panel del capitán |
| **Servidor** (`backend/Code.gs` + `Respuestas.gs`) | Google Apps Script, unido a una hoja de cálculo de tu Drive | Usuarios, contraseñas, puntuaciones, ranking y **comprobación de las respuestas** |

Las soluciones **no** están en la web pública: solo están en `Respuestas.gs`, que pegas en Apps Script y que nunca se sube a GitHub (la carpeta `_privado/` está en `.gitignore`). Así nadie puede mirar el código fuente para hacer trampas.

---

## 1. Crear la hoja de cálculo y el Apps Script (10 minutos, solo una vez)

1. Entra en <https://sheets.new> con tu cuenta de Google y llama a la hoja, por ejemplo, **onepieceadd · puntuaciones**.
2. Menú **Extensiones → Apps Script**. Se abre el editor con un archivo `Código.gs`.
3. Borra todo lo que hay en `Código.gs` y pega el contenido de **`backend/Code.gs`**.
4. Pulsa **＋ (Añadir un archivo) → Secuencia de comandos**, llámalo **`Respuestas`** y pega dentro el contenido de **`_privado/Respuestas.gs`** (está en tu carpeta local `Repositorios/onepieceadd/_privado/`, no en GitHub).
5. Pulsa **Guardar** (icono del disquete).
6. Arriba, en el desplegable de funciones, elige **`instalar`** y pulsa **Ejecutar**.
   - Google pedirá permisos: **Revisar permisos → tu cuenta → Configuración avanzada → Ir a … (no seguro) → Permitir**. Es normal: el script es tuyo y solo accede a esta hoja.
   - Al terminar verás en la hoja dos pestañas nuevas: **Usuarios** (con los usuarios `admin` y `prueba`) e **Historial**.
   - El usuario **`prueba`** (contraseña **`prueba`**) es un alumno de prueba para que juegues tú. Con 🔄 Nuevo intento lo reinicias tantas veces como quieras.

## 2. Publicar el servidor como aplicación web

1. En el editor de Apps Script: **Implementar → Nueva implementación**.
2. En «Seleccionar tipo» (rueda dentada) elige **Aplicación web**.
3. Configura:
   - **Descripción:** `v1`
   - **Ejecutar como:** **Yo** (tu cuenta)
   - **Quién tiene acceso:** **Cualquier usuario** (el alumnado no necesita cuenta de Google; el juego tiene su propio usuario y contraseña)
4. Pulsa **Implementar** y copia la **URL de la aplicación web** (termina en `/exec`).

## 3. Conectar la web con el servidor

Abre `js/config.js` y pega la URL:

```js
window.CONFIG = {
  API_URL: 'https://script.google.com/macros/s/XXXXXXXXXXXX/exec'
};
```

Sube el cambio a GitHub (o pídeselo a Claude):

```powershell
cd "C:\Users\XCY\Google Drive\Repositorios\onepieceadd"
git add js/config.js
git commit -m "Conecta la web con Apps Script"
git push
```

En uno o dos minutos la web estará lista en **<https://ymorgil.github.io/onepieceadd/>**.

## 4. Primer uso como capitán (admin)

1. Entra en la web con **usuario `admin`** y **contraseña `onepiece`**.
2. **Cambia la contraseña ya** con el botón 🔑 (la contraseña inicial está escrita en esta guía, que es pública).
3. Pulsa **🧭 Capitán** y en «Añadir tripulantes» pega un alumno por línea:

   ```text
   ana.ruiz;Ana Ruiz;
   luis.perez;Luis Pérez;Mar2026
   ```

   - Formato: `usuario;Nombre y apellidos;contraseña`.
   - Si dejas la contraseña vacía, se genera una de 6 caracteres. **Copia la lista que aparece** y repártela: las contraseñas se guardan cifradas y no se pueden volver a ver (sí se pueden cambiar con 🔑 Clave).
   - Usuarios: minúsculas sin tildes, números, punto, guion o guion bajo.

## 5. Reglas del juego (cómo está programado)

- 10 islas (arcos) × 10 retos = **100 retos**. Cada isla gira en torno a un gran script de administración de sistemas.
- Cada reto tiene **3 intentos**: 30 puntos a la primera, 20 a la segunda, 10 a la tercera. Si falla los tres, se muestra la solución con su explicación y obtiene 0 puntos.
- Los retos se hacen **en orden**: el servidor no deja saltarse ninguno ni repetir uno ya terminado (recargar la página no da intentos extra).
- Al terminar cada isla aparece el **script completo con sus explicaciones**, la enhorabuena y el aviso de que pronto conseguirá el gran tesoro de Gol D. Roger. Los scripts de islas ya conquistadas se pueden volver a consultar.
- Al acabar las 100 aparece el **cofre del tesoro** con la puntuación sobre **3000** y su equivalente en punto extra (puntos ÷ 3000, por ejemplo 2450 → 0,81).
- **Ranking** compartido: «Travesía actual» (puntos del intento en curso) y «Tesoros encontrados» (todas las partidas terminadas).

### Nuevo intento

Cuando un alumno termine y quiera repetir, debe avisarte. En **🧭 Capitán** tienes dos opciones:

- **🔄 Nuevo intento** en su fila: borra su progreso y empieza de cero con el mismo usuario (su partida terminada queda guardada en la pestaña *Historial* y en el ranking de «Tesoros encontrados»).
- O crear **otro usuario** para él.

## 6. Cambiar o añadir retos

1. Edita `_privado/retos_src.py` (cada reto es un bloque `O(...)` de opción múltiple o `T(...)` de respuesta escrita).
2. Ejecuta `python _privado/construir.py`. Genera `js/retos.js` (público) y `_privado/Respuestas.gs` (privado).
3. Pega el nuevo `Respuestas.gs` en Apps Script y crea una versión nueva: **Implementar → Gestionar implementaciones → ✏️ → Versión: Nueva versión → Implementar** (la URL no cambia).
4. Sube `js/retos.js` a GitHub.

> Si cambias `Code.gs`, haz lo mismo del paso 3: sin «Nueva versión», la aplicación web sigue usando el código anterior.

## 7. Datos y seguridad

- Todo se guarda en tu hoja de cálculo: pestaña **Usuarios** (contraseñas con hash SHA-256 y sal; nunca en claro) e **Historial**. Puedes consultarla, pero no edites a mano las columnas `sal`, `hash`, `progreso` ni `token`.
- Las sesiones duran 12 horas.
- Para hacer una copia de seguridad, basta con **Archivo → Hacer una copia** de la hoja.

## 8. Probar en local sin Apps Script

En `_privado/prueba.html` hay una versión que simula el servidor en el navegador (guarda los datos en el propio navegador). Para usarla:

```powershell
cd "C:\Users\XCY\Google Drive\Repositorios\onepieceadd"
python -m http.server 8765
```

y abre <http://127.0.0.1:8765/_privado/prueba.html> (usuario `admin`, contraseña `onepiece`). Si cambias `backend/Code.gs` o `Respuestas.gs`, copia antes los archivos a `_privado/Code.js` y `_privado/Respuestas.js`.

## Publicar cambios sin problemas de caché

Al cambiar CSS o JS, sube el número en `version.txt` y en `index.html` (`VERSION_WEB` y los `?v=`). Los navegadores con una versión antigua guardada se recargan solos con la nueva.
