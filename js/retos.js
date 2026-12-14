// Generado automáticamente por _privado/construir.py. No editar a mano.
// Las soluciones NO están aquí: las comprueba el servidor (Apps Script).
window.ARCOS = [
 {
  "id": 1,
  "isla": "Isla Dawn",
  "lore": "Isla tranquila del East Blue. En su pueblo costero arranca el viaje de un joven que sueña con ser el Rey de los Piratas.",
  "tema": "Variables, parámetros y read",
  "descripcion": "Todo pirata empieza alistándose. Aquí aprenderás a escribir tu primer script: variables, parámetros y lectura del teclado.",
  "fichero": "bienvenida.sh"
 },
 {
  "id": 2,
  "isla": "Loguetown",
  "lore": "La «ciudad del principio y del fin»: aquí nació Gol D. Roger y aquí fue ejecutado. Es la última parada antes de la Grand Line.",
  "tema": "Leer ficheros línea a línea",
  "descripcion": "En esta isla se guardan los registros de la tripulación. Aprenderás a leer un fichero línea a línea y a separar sus campos.",
  "fichero": "lista_tripulantes.sh"
 },
 {
  "id": 3,
  "isla": "Reverse Mountain",
  "lore": "Montaña de la Red Line donde las corrientes de los cuatro mares suben por canales y se juntan en la cima para caer a la Grand Line.",
  "tema": "Condicionales: if, test y case",
  "descripcion": "Los caminos se separan: aquí tu script tendrá que tomar decisiones con if, elif, else, test y case.",
  "fichero": "revisa_barco.sh"
 },
 {
  "id": 4,
  "isla": "Alabasta",
  "lore": "Gran reino del desierto en Paraíso, castigado por una sequía que alguien provocó a escondidas.",
  "tema": "Bucles: for, while y copias de seguridad",
  "descripcion": "Las corrientes dan vueltas y vueltas… como los bucles. Harás copias de seguridad de todas las carpetas de la tripulación.",
  "fichero": "copia_bitacora.sh"
 },
 {
  "id": 5,
  "isla": "Skypiea",
  "lore": "Isla sobre un mar de nubes a 10.000 metros de altura. Para llegar hay que subir con una corriente que lanza los barcos al cielo.",
  "tema": "Alta masiva de usuarios",
  "descripcion": "¡Llegan nuevos reclutas! Cada fichero de la carpeta de fichas es un usuario, y cada línea, una carpeta que hay que crearle en su home.",
  "fichero": "alta_tripulacion.sh"
 },
 {
  "id": 6,
  "isla": "Impel Down",
  "lore": "La gran prisión submarina del Gobierno Mundial: cuanto más abajo, más terribles son sus niveles.",
  "tema": "Permisos, grupos y propietarios",
  "descripcion": "En esta isla todo está bajo llave. Prepararás una carpeta compartida de proyecto con sus grupos y permisos.",
  "fichero": "candados.sh"
 },
 {
  "id": 7,
  "isla": "Isla Gyojin",
  "lore": "Hogar de los hombres-pez, a 10.000 metros bajo el mar y bajo la Red Line. Es la puerta al Nuevo Mundo.",
  "tema": "Tuberías y filtros: grep, cut, sort, uniq, awk",
  "descripcion": "Las corrientes llevan los datos de un comando a otro. Analizarás el registro del puerto con tuberías y filtros.",
  "fichero": "vigia_puerto.sh"
 },
 {
  "id": 8,
  "isla": "Wano",
  "lore": "País cerrado del Nuevo Mundo, rodeado de cascadas gigantes y tierra de samuráis.",
  "tema": "Altas automáticas desde documentos",
  "descripcion": "Nivel de ciclo superior. Wano solo deja entrar a quien está en su lista: automatizarás la creación de usuarios y carpetas a partir de los documentos de /mnt/usuarios.",
  "fichero": "automatizar.sh"
 },
 {
  "id": 9,
  "isla": "Thriller Bark",
  "lore": "Un barco tan grande que parece una isla, siempre envuelto en niebla, lleno de zombis y sombras robadas.",
  "tema": "Bajas de usuarios: IFS, globbing y logs",
  "descripcion": "Nivel de ciclo superior. En esta isla las sombras desaparecen… y los usuarios también. Darás de baja usuarios desde un fichero guardando antes sus archivos, y cazarás los fallos del script original.",
  "fichero": "bajas.sh"
 },
 {
  "id": 10,
  "isla": "Laugh Tale",
  "lore": "La última isla de la Grand Line. Solo una tripulación ha llegado hasta ella: la de Gol D. Roger, que dejó allí su gran tesoro.",
  "tema": "El gran script: file, MIME, awk y logs",
  "descripcion": "Nivel de ciclo superior. ¡La última isla! El tesoro son imágenes: mantendrás los repositorios del servidor, detectando el formato real de cada fichero, y depurarás los fallos del script original.",
  "fichero": "mantenimiento_imagenes.sh"
 }
];
window.RETOS = [
 {
  "id": 1,
  "arco": 1,
  "tipo": "texto",
  "titulo": "La primera línea",
  "enunciado": "Todo script de bash empieza con el «shebang». Escribe la línea completa que va en el hueco.",
  "codigo": "___\n# bienvenida.sh — Da la bienvenida a un nuevo tripulante"
 },
 {
  "id": 2,
  "arco": 1,
  "tipo": "opcion",
  "titulo": "Contar parámetros",
  "enunciado": "¿Qué contiene la variable <code>$#</code>?",
  "codigo": "if [ $# -lt 1 ]; then\n    echo \"Uso: $0 NOMBRE [PUESTO]\"\n    exit 1\nfi",
  "opciones": [
   "El nombre del script",
   "El número de parámetros recibidos",
   "El primer parámetro",
   "El PID del script"
  ]
 },
 {
  "id": 3,
  "arco": 1,
  "tipo": "texto",
  "titulo": "El primer argumento",
  "enunciado": "Queremos guardar en NOMBRE el primer parámetro que recibe el script. Completa el hueco.",
  "codigo": "NOMBRE=\"___\"\nPUESTO=\"${2:-grumete}\""
 },
 {
  "id": 4,
  "arco": 1,
  "tipo": "texto",
  "titulo": "¿Qué puesto me toca?",
  "enunciado": "Ejecutamos <code>./bienvenida.sh Ana</code> (sin segundo parámetro). Escribe exactamente la línea que imprime este echo.",
  "codigo": "PUESTO=\"${2:-grumete}\"\necho \"Tu puesto será: $PUESTO\""
 },
 {
  "id": 5,
  "arco": 1,
  "tipo": "opcion",
  "titulo": "Guardar la fecha",
  "enunciado": "¿Qué hace <code>$( )</code> en esta línea?",
  "codigo": "FECHA=$(date +%d/%m/%Y)",
  "opciones": [
   "Hace un cálculo matemático",
   "Crea una subcarpeta",
   "Ejecuta el comando y guarda lo que imprime en la variable",
   "Lee una variable de entorno"
  ]
 },
 {
  "id": 6,
  "arco": 1,
  "tipo": "opcion",
  "titulo": "Bug a bordo",
  "enunciado": "Un grumete escribió esto y bash da el error <code>BARCO: orden no encontrada</code>. ¿Por qué?",
  "codigo": "BARCO = \"La Gaviota Errante\"",
  "opciones": [
   "Faltan comillas simples",
   "Hay espacios alrededor del =, así que bash cree que BARCO es un comando",
   "Las variables deben ir en minúscula",
   "Hay que poner $BARCO"
  ]
 },
 {
  "id": 7,
  "arco": 1,
  "tipo": "texto",
  "titulo": "Preguntar al tripulante",
  "enunciado": "¿Qué comando lee lo que escribe el usuario por teclado y lo guarda en ISLA?",
  "codigo": "___ -p \"¿Cuál es tu isla de origen? \" ISLA"
 },
 {
  "id": 8,
  "arco": 1,
  "tipo": "opcion",
  "titulo": "Apuntar en la bitácora",
  "enunciado": "¿Qué diferencia hay entre usar <code>&gt;&gt;</code> y <code>&gt;</code>?",
  "codigo": "echo \"$NOMBRE viene de $ISLA\" >> tripulacion.txt",
  "opciones": [
   "Ninguna, son iguales",
   "&gt;&gt; añade al final del fichero; &gt; lo vacía y escribe desde cero",
   "&gt;&gt; escribe en pantalla y en el fichero",
   "&gt; añade y &gt;&gt; sobrescribe"
  ]
 },
 {
  "id": 9,
  "arco": 1,
  "tipo": "opcion",
  "titulo": "Salida con error",
  "enunciado": "¿Qué significa <code>exit 1</code>?",
  "codigo": "    echo \"Uso: $0 NOMBRE [PUESTO]\"\n    exit 1",
  "opciones": [
   "Repite el script una vez",
   "Termina el script indicando que ha habido un error",
   "Termina el script indicando que todo fue bien",
   "Sale solo del if"
  ]
 },
 {
  "id": 10,
  "arco": 1,
  "tipo": "texto",
  "titulo": "¡A zarpar!",
  "enunciado": "Al ejecutar <code>./bienvenida.sh Ana</code> sale «Permiso denegado». Completa el comando que da permiso de ejecución.",
  "codigo": "chmod ___ bienvenida.sh"
 },
 {
  "id": 11,
  "arco": 2,
  "tipo": "texto",
  "titulo": "Alimentar el bucle",
  "enunciado": "Queremos que el <code>while read</code> lea las líneas del fichero. ¿Qué símbolo va en el hueco?",
  "codigo": "while IFS=':' read -r USUARIO NOMBRE ROL; do\n    echo \"$USUARIO\"\ndone ___ \"$FICHERO\""
 },
 {
  "id": 12,
  "arco": 2,
  "tipo": "opcion",
  "titulo": "El separador",
  "enunciado": "¿Para qué sirve <code>IFS=':'</code> delante de <code>read</code>?",
  "codigo": "while IFS=':' read -r USUARIO NOMBRE ROL; do",
  "opciones": [
   "Para ignorar las líneas con dos puntos",
   "Para indicar que los campos de cada línea se separan por dos puntos",
   "Para leer solo hasta los primeros dos puntos",
   "Para escribir dos puntos al final"
  ]
 },
 {
  "id": 13,
  "arco": 2,
  "tipo": "texto",
  "titulo": "¿Qué rol tiene?",
  "enunciado": "El fichero contiene la línea <code>ana:Ana Ruiz:cocinera</code>. ¿Qué valor tendrá la variable <code>$ROL</code>?",
  "codigo": "while IFS=':' read -r USUARIO NOMBRE ROL; do\n    echo \"$ROL\"\ndone < tripulantes.txt"
 },
 {
  "id": 14,
  "arco": 2,
  "tipo": "texto",
  "titulo": "¿Existe el pergamino?",
  "enunciado": "Completa el operador de <code>test</code> que comprueba si existe un fichero normal.",
  "codigo": "if [ ! ___ \"$FICHERO\" ]; then\n    echo \"Error: no existe $FICHERO\" >&2\n    exit 1\nfi"
 },
 {
  "id": 15,
  "arco": 2,
  "tipo": "opcion",
  "titulo": "Mensajes de error",
  "enunciado": "¿Qué hace <code>&gt;&amp;2</code> al final del echo?",
  "codigo": "echo \"Error: no existe $FICHERO\" >&2",
  "opciones": [
   "Lo escribe dos veces",
   "Lo guarda en un fichero llamado 2",
   "Lo envía a la salida de error estándar (stderr)",
   "Lo envía a la segunda terminal"
  ]
 },
 {
  "id": 16,
  "arco": 2,
  "tipo": "texto",
  "titulo": "Contar tripulantes",
  "enunciado": "El fichero tiene 5 líneas: 3 tripulantes, 1 línea vacía y 1 comentario que empieza por #. ¿Qué número muestra la última línea del script?",
  "codigo": "TOTAL=0\nwhile IFS=':' read -r USUARIO NOMBRE ROL; do\n    [ -z \"$USUARIO\" ] && continue\n    [[ \"$USUARIO\" == \\#* ]] && continue\n    TOTAL=$((TOTAL + 1))\ndone < \"$FICHERO\"\necho \"Total de tripulantes: $TOTAL\""
 },
 {
  "id": 17,
  "arco": 2,
  "tipo": "texto",
  "titulo": "Solo los nombres",
  "enunciado": "Sin bucle: queremos mostrar solo el nombre completo (2.º campo) de cada línea. Completa el número de campo.",
  "codigo": "cut -d':' -f___ tripulantes.txt"
 },
 {
  "id": 18,
  "arco": 2,
  "tipo": "opcion",
  "titulo": "Saltar líneas vacías",
  "enunciado": "¿Qué hace esta línea dentro del bucle?",
  "codigo": "[ -z \"$USUARIO\" ] && continue",
  "opciones": [
   "Termina el bucle si la variable está vacía",
   "Si USUARIO está vacío, pasa directamente a la siguiente línea",
   "Borra la variable USUARIO",
   "Muestra un error si la línea está vacía"
  ]
 },
 {
  "id": 19,
  "arco": 2,
  "tipo": "opcion",
  "titulo": "El error del for",
  "enunciado": "¿Por qué este bucle muestra mal a «Ana Ruiz»?",
  "codigo": "for LINEA in $(cat tripulantes.txt); do\n    echo \"Tripulante: $LINEA\"\ndone",
  "opciones": [
   "Porque cat no puede leer ficheros de texto",
   "Porque el for separa por espacios y «Ana Ruiz» se parte en dos vueltas",
   "Porque falta el do",
   "Porque LINEA debe ir en minúscula"
  ]
 },
 {
  "id": 20,
  "arco": 2,
  "tipo": "opcion",
  "titulo": "Leer sin trampas",
  "enunciado": "¿Qué aporta la opción <code>-r</code> de <code>read</code>?",
  "codigo": "while IFS=':' read -r USUARIO NOMBRE ROL; do",
  "opciones": [
   "Lee el fichero al revés",
   "Lee de forma recursiva las subcarpetas",
   "Evita que las barras invertidas (\\) se interpreten como escapes",
   "Solo lee líneas con permisos de lectura"
  ]
 },
 {
  "id": 21,
  "arco": 3,
  "tipo": "opcion",
  "titulo": "Mayor o igual",
  "enunciado": "¿Qué significa <code>-ge</code> en esta comparación?",
  "codigo": "if [ \"$USO\" -ge 90 ]; then",
  "opciones": [
   "Mayor que",
   "Mayor o igual que",
   "Menor o igual que",
   "Distinto de"
  ]
 },
 {
  "id": 22,
  "arco": 3,
  "tipo": "texto",
  "titulo": "¿Es una carpeta?",
  "enunciado": "Completa el operador que comprueba si DIR existe y es un directorio.",
  "codigo": "for DIR in /etc /var/log /home/tripulacion; do\n    if [ ___ \"$DIR\" ]; then\n        echo \"OK: $DIR existe\"\n    fi\ndone"
 },
 {
  "id": 23,
  "arco": 3,
  "tipo": "texto",
  "titulo": "Disco al 85 %",
  "enunciado": "Si USO vale 85 y UMBRAL vale 80, escribe exactamente la línea que se muestra.",
  "codigo": "if [ \"$USO\" -ge 90 ]; then\n    echo \"¡PELIGRO! Disco al ${USO}%\"\nelif [ \"$USO\" -ge \"$UMBRAL\" ]; then\n    echo \"Aviso: disco al ${USO}%\"\nelse\n    echo \"Disco correcto (${USO}%)\"\nfi"
 },
 {
  "id": 24,
  "arco": 3,
  "tipo": "texto",
  "titulo": "Otra condición",
  "enunciado": "¿Qué palabra reservada va en el hueco para añadir otra condición antes del else?",
  "codigo": "if [ \"$USO\" -ge 90 ]; then\n    echo \"¡PELIGRO!\"\n___ [ \"$USO\" -ge \"$UMBRAL\" ]; then\n    echo \"Aviso\"\nelse\n    echo \"Correcto\"\nfi"
 },
 {
  "id": 25,
  "arco": 3,
  "tipo": "opcion",
  "titulo": "¿Eres el capitán?",
  "enunciado": "¿Qué comprueba esta condición?",
  "codigo": "if [ \"$(id -u)\" -ne 0 ]; then\n    echo \"Aviso: no eres root\"\nfi",
  "opciones": [
   "Que el usuario tenga contraseña",
   "Que el script no tenga errores",
   "Que el usuario que ejecuta el script NO es root",
   "Que haya 0 usuarios conectados"
  ]
 },
 {
  "id": 26,
  "arco": 3,
  "tipo": "opcion",
  "titulo": "Las llaves",
  "enunciado": "¿Para qué sirven las llaves en <code>${USO}%</code>?",
  "codigo": "echo \"Aviso: disco al ${USO}%\"",
  "opciones": [
   "Para hacer un cálculo",
   "Para delimitar dónde acaba el nombre de la variable",
   "Para convertir el número a porcentaje",
   "Son obligatorias en todas las variables"
  ]
 },
 {
  "id": 27,
  "arco": 3,
  "tipo": "texto",
  "titulo": "Sábado de guardia",
  "enunciado": "Hoy es sábado, así que <code>date +%u</code> devuelve 6. Escribe la línea que se muestra.",
  "codigo": "case \"$(date +%u)\" in\n    1|2|3|4|5) echo \"Día laborable: hay guardia\" ;;\n    6|7)       echo \"Fin de semana: guardia reducida\" ;;\n    *)         echo \"Día desconocido\" ;;\nesac"
 },
 {
  "id": 28,
  "arco": 3,
  "tipo": "texto",
  "titulo": "Cerrar el case",
  "enunciado": "¿Con qué palabra se cierra un bloque <code>case</code>?",
  "codigo": "case \"$OPCION\" in\n    s) echo \"Sí\" ;;\n    n) echo \"No\" ;;\n___"
 },
 {
  "id": 29,
  "arco": 3,
  "tipo": "texto",
  "titulo": "Comparar textos",
  "enunciado": "Queremos comprobar si la respuesta es el texto «si». ¿Qué operador de comparación de textos va en el hueco?",
  "codigo": "read -p \"¿Zarpamos? (si/no) \" RESP\nif [ \"$RESP\" ___ \"si\" ]; then\n    echo \"¡Leven anclas!\"\nfi"
 },
 {
  "id": 30,
  "arco": 3,
  "tipo": "opcion",
  "titulo": "Bug en el if",
  "enunciado": "Este if da el error <code>[90: orden no encontrada</code>. ¿Qué falla?",
  "codigo": "if [$USO -ge 90]; then\n    echo \"Peligro\"\nfi",
  "opciones": [
   "Falta el then",
   "Faltan los espacios después de [ y antes de ]",
   "Hay que usar -gt",
   "90 debe ir entre comillas"
  ]
 },
 {
  "id": 31,
  "arco": 4,
  "tipo": "texto",
  "titulo": "Empieza la vuelta",
  "enunciado": "¿Qué palabra falta para abrir el cuerpo del bucle for?",
  "codigo": "for CARPETA in \"$ORIGEN\"/*; ___\n    echo \"Copiando $CARPETA\"\ndone"
 },
 {
  "id": 32,
  "arco": 4,
  "tipo": "opcion",
  "titulo": "Crear el almacén",
  "enunciado": "¿Qué hace la opción <code>-p</code> de <code>mkdir</code>?",
  "codigo": "mkdir -p \"$DESTINO\"",
  "opciones": [
   "Pide confirmación",
   "Crea las carpetas padre necesarias y no da error si ya existe",
   "Pone permisos privados",
   "Muestra la ruta creada"
  ]
 },
 {
  "id": 33,
  "arco": 4,
  "tipo": "texto",
  "titulo": "Solo el nombre",
  "enunciado": "¿Qué imprime este comando?",
  "codigo": "basename /home/ana"
 },
 {
  "id": 34,
  "arco": 4,
  "tipo": "opcion",
  "titulo": "Empaquetar el botín",
  "enunciado": "¿Qué significan las opciones <code>-czf</code> de tar?",
  "codigo": "tar -czf \"$DESTINO/${NOMBRE}_${FECHA}.tar.gz\" -C \"$ORIGEN\" \"$NOMBRE\"",
  "opciones": [
   "Copiar, zip y forzar",
   "Crear el archivo, comprimirlo con gzip, y f indica el nombre del fichero",
   "Comprobar, descomprimir y filtrar",
   "Crear, cifrar y firmar"
  ]
 },
 {
  "id": 35,
  "arco": 4,
  "tipo": "opcion",
  "titulo": "Solo carpetas",
  "enunciado": "¿Qué hace esta línea dentro del bucle?",
  "codigo": "for CARPETA in \"$ORIGEN\"/*; do\n    [ -d \"$CARPETA\" ] || continue",
  "opciones": [
   "Termina el bucle si encuentra una carpeta",
   "Si CARPETA no es un directorio, salta a la siguiente vuelta",
   "Crea la carpeta si no existe",
   "Borra los ficheros que no son carpetas"
  ]
 },
 {
  "id": 36,
  "arco": 4,
  "tipo": "texto",
  "titulo": "Cuenta atrás",
  "enunciado": "Escribe exactamente la ÚLTIMA línea que empieza por «Zarpamos» que muestra este bucle.",
  "codigo": "SEGUNDOS=3\nwhile [ \"$SEGUNDOS\" -gt 0 ]; do\n    echo \"Zarpamos en $SEGUNDOS...\"\n    SEGUNDOS=$((SEGUNDOS - 1))\ndone"
 },
 {
  "id": 37,
  "arco": 4,
  "tipo": "opcion",
  "titulo": "Las más recientes primero",
  "enunciado": "¿Por qué se usa <code>ls -t</code> para la rotación de copias?",
  "codigo": "for COPIA in $(ls -t \"$DESTINO/${NOMBRE}_\"*.tar.gz 2>/dev/null); do",
  "opciones": [
   "Para listar solo ficheros de texto",
   "Porque ordena por fecha de modificación, de la más reciente a la más antigua",
   "Porque muestra el tamaño",
   "Para listar también los ocultos"
  ]
 },
 {
  "id": 38,
  "arco": 4,
  "tipo": "opcion",
  "titulo": "Silenciar errores",
  "enunciado": "¿Qué consigue <code>2&gt;/dev/null</code>?",
  "codigo": "ls -t \"$DESTINO/${NOMBRE}_\"*.tar.gz 2>/dev/null",
  "opciones": [
   "Guarda la salida en el fichero 2",
   "Descarta los mensajes de error para que no salgan en pantalla",
   "Borra el fichero /dev/null",
   "Ejecuta el comando dos veces"
  ]
 },
 {
  "id": 39,
  "arco": 4,
  "tipo": "texto",
  "titulo": "Saltos de dos en dos",
  "enunciado": "Queremos que este bucle muestre 1 3 5 7 9. ¿Qué número va en el hueco?",
  "codigo": "for i in $(seq 1 ___ 10); do\n    echo -n \"$i \"\ndone"
 },
 {
  "id": 40,
  "arco": 4,
  "tipo": "texto",
  "titulo": "Rotación",
  "enunciado": "Con MAX_COPIAS=7, un tripulante tiene 10 copias. ¿Cuántas copias borrará la rotación?",
  "codigo": "CONTADOR=0\nfor COPIA in $(ls -t \"$DESTINO/${NOMBRE}_\"*.tar.gz); do\n    CONTADOR=$((CONTADOR + 1))\n    if [ \"$CONTADOR\" -gt \"$MAX_COPIAS\" ]; then\n        rm -f \"$COPIA\"\n    fi\ndone"
 },
 {
  "id": 41,
  "arco": 5,
  "tipo": "opcion",
  "titulo": "Casa para el recluta",
  "enunciado": "¿Qué hace la opción <code>-m</code> de useradd?",
  "codigo": "useradd -m -s /bin/bash \"$USUARIO\"",
  "opciones": [
   "Le pone una contraseña",
   "Le crea su directorio personal (home)",
   "Lo hace administrador",
   "Le envía un mensaje"
  ]
 },
 {
  "id": 42,
  "arco": 5,
  "tipo": "texto",
  "titulo": "Elegir la shell",
  "enunciado": "Completa la opción de useradd que indica la shell del usuario.",
  "codigo": "useradd -m ___ /bin/bash \"$USUARIO\""
 },
 {
  "id": 43,
  "arco": 5,
  "tipo": "opcion",
  "titulo": "¿Ya está alistado?",
  "enunciado": "¿Para qué sirve esta comprobación?",
  "codigo": "if id \"$USUARIO\" &>/dev/null; then\n    echo \"El usuario $USUARIO ya existe, se omite\"\n    continue\nfi",
  "opciones": [
   "Para borrar el usuario si existe",
   "Para saber si el usuario ya existe sin mostrar nada por pantalla",
   "Para mostrar el UID del usuario",
   "Para crear el usuario"
  ]
 },
 {
  "id": 44,
  "arco": 5,
  "tipo": "opcion",
  "titulo": "Repartir claves",
  "enunciado": "¿En qué formato espera <code>chpasswd</code> cada línea?",
  "codigo": "echo \"$USUARIO:$CLAVE_INICIAL\" | chpasswd",
  "opciones": [
   "contraseña usuario",
   "usuario:contraseña",
   "usuario;contraseña;grupo",
   "usuario=contraseña"
  ]
 },
 {
  "id": 45,
  "arco": 5,
  "tipo": "opcion",
  "titulo": "Clave de un solo uso",
  "enunciado": "¿Qué consigue <code>chage -d 0</code>?",
  "codigo": "chage -d 0 \"$USUARIO\"",
  "opciones": [
   "Borra la contraseña",
   "Bloquea la cuenta 0 días",
   "Obliga al usuario a cambiar la contraseña en su primer inicio de sesión",
   "Hace que la cuenta no caduque nunca"
  ]
 },
 {
  "id": 46,
  "arco": 5,
  "tipo": "texto",
  "titulo": "Contar carpetas",
  "enunciado": "La ficha /root/fichas/ana contiene estas 4 líneas. ¿Cuántas carpetas se crean dentro de /home/ana?",
  "codigo": "# contenido de /root/fichas/ana\ndocs\nscripts\n\nfotos\n# ------------------------------\nwhile read -r CARPETA; do\n    [ -z \"$CARPETA\" ] && continue\n    mkdir -p \"/home/$USUARIO/$CARPETA\"\ndone < \"$FICHA\""
 },
 {
  "id": 47,
  "arco": 5,
  "tipo": "texto",
  "titulo": "Entregar las llaves",
  "enunciado": "Root ha creado las carpetas, pero deben ser del usuario, incluido todo su contenido. Completa la opción.",
  "codigo": "chown ___ \"$USUARIO:$USUARIO\" \"/home/$USUARIO\""
 },
 {
  "id": 48,
  "arco": 5,
  "tipo": "texto",
  "titulo": "Rutas dentro de rutas",
  "enunciado": "La ficha <code>/root/fichas/luis</code> tiene la línea <code>proyectos/web</code>. ¿Qué ruta completa crea el mkdir?",
  "codigo": "USUARIO=$(basename \"$FICHA\")\nmkdir -p \"/home/$USUARIO/$CARPETA\""
 },
 {
  "id": 49,
  "arco": 5,
  "tipo": "texto",
  "titulo": "Baja del barco",
  "enunciado": "Completa la opción para borrar al usuario luis Y su directorio personal.",
  "codigo": "userdel ___ luis"
 },
 {
  "id": 50,
  "arco": 5,
  "tipo": "opcion",
  "titulo": "El cofre de las claves",
  "enunciado": "¿En qué fichero se guardan las contraseñas cifradas (hashes) de los usuarios?",
  "codigo": "echo \"$USUARIO:$CLAVE_INICIAL\" | chpasswd",
  "opciones": [
   "/etc/passwd",
   "/etc/group",
   "/etc/shadow",
   "/home/usuario/.password"
  ]
 },
 {
  "id": 51,
  "arco": 6,
  "tipo": "opcion",
  "titulo": "Leer permisos",
  "enunciado": "¿Qué permisos corresponden a <code>chmod 750</code>?",
  "codigo": "chmod 750 informe.sh",
  "opciones": [
   "rwxr-x---",
   "rwxrwx---",
   "rw-r-x---",
   "rwxr-xr--"
  ]
 },
 {
  "id": 52,
  "arco": 6,
  "tipo": "texto",
  "titulo": "De letras a números",
  "enunciado": "Queremos que un fichero quede como <code>rw-r--r--</code>. ¿Qué número en octal va en el hueco?",
  "codigo": "chmod ___ mapa.txt"
 },
 {
  "id": 53,
  "arco": 6,
  "tipo": "opcion",
  "titulo": "Tres carpetas de golpe",
  "enunciado": "¿Qué crea esta línea?",
  "codigo": "mkdir -p \"$BASE\"/{docs,codigo,privado}",
  "opciones": [
   "Una carpeta llamada {docs,codigo,privado}",
   "Tres carpetas: docs, codigo y privado dentro de $BASE",
   "Solo la carpeta docs",
   "Un fichero con tres líneas"
  ]
 },
 {
  "id": 54,
  "arco": 6,
  "tipo": "opcion",
  "titulo": "El 2 misterioso",
  "enunciado": "¿Qué hace el 2 inicial de <code>chmod 2770</code> en una carpeta?",
  "codigo": "chmod 2770 \"$BASE\"",
  "opciones": [
   "Da permisos dobles al dueño",
   "Activa el setgid: lo que se cree dentro hereda el grupo de la carpeta",
   "Impide borrar la carpeta",
   "Hace que caduque en 2 días"
  ]
 },
 {
  "id": 55,
  "arco": 6,
  "tipo": "opcion",
  "titulo": "Unirse a la tripulación",
  "enunciado": "¿Por qué es tan importante la <code>-a</code> en <code>usermod -aG</code>?",
  "codigo": "usermod -aG \"$GRUPO\" \"$MIEMBRO\"",
  "opciones": [
   "Porque activa la cuenta",
   "Porque sin -a el usuario perdería el resto de sus grupos secundarios",
   "Porque añade al usuario a todos los grupos",
   "Porque crea el grupo si no existe"
  ]
 },
 {
  "id": 56,
  "arco": 6,
  "tipo": "texto",
  "titulo": "Permisos simbólicos",
  "enunciado": "El fichero tiene <code>rw-rw-r--</code>. Escribe cómo quedan sus permisos (9 caracteres) tras este comando.",
  "codigo": "chmod u+x,g-w ruta.sh"
 },
 {
  "id": 57,
  "arco": 6,
  "tipo": "texto",
  "titulo": "La máscara",
  "enunciado": "Con <code>umask 022</code>, ¿qué permisos en octal tendrá un fichero nuevo creado con touch?",
  "codigo": "umask 022\ntouch nuevo.txt"
 },
 {
  "id": 58,
  "arco": 6,
  "tipo": "opcion",
  "titulo": "Grupo a demanda",
  "enunciado": "¿Qué hace esta línea?",
  "codigo": "getent group \"$GRUPO\" >/dev/null || groupadd \"$GRUPO\"",
  "opciones": [
   "Borra el grupo si existe",
   "Crea el grupo solo si todavía no existe",
   "Crea siempre el grupo dos veces",
   "Lista los miembros del grupo"
  ]
 },
 {
  "id": 59,
  "arco": 6,
  "tipo": "opcion",
  "titulo": "Ficheros peligrosos",
  "enunciado": "¿Qué ficheros encuentra este find?",
  "codigo": "find \"$BASE\" -type f -perm -o+w -exec chmod o-w {} \\;",
  "opciones": [
   "Los ficheros ejecutables",
   "Los ficheros que cualquiera (otros) puede modificar",
   "Los ficheros vacíos",
   "Los ficheros de root"
  ]
 },
 {
  "id": 60,
  "arco": 6,
  "tipo": "texto",
  "titulo": "Cambiar solo el grupo",
  "enunciado": "¿Qué comando cambia solo el grupo propietario de un fichero (sin tocar el usuario)?",
  "codigo": "___ tesoreros botin.txt"
 },
 {
  "id": 61,
  "arco": 7,
  "tipo": "opcion",
  "titulo": "La tubería",
  "enunciado": "¿Qué hace el símbolo <code>|</code>?",
  "codigo": "cut -d' ' -f1 \"$LOG\" | sort | uniq -c",
  "opciones": [
   "Separa dos comandos que se ejecutan a la vez sin relación",
   "Envía la salida del comando de la izquierda como entrada del de la derecha",
   "Guarda la salida en un fichero",
   "Ejecuta el segundo comando solo si el primero falla"
  ]
 },
 {
  "id": 62,
  "arco": 7,
  "tipo": "opcion",
  "titulo": "Antes de uniq",
  "enunciado": "¿Por qué hay que poner <code>sort</code> antes de <code>uniq -c</code>?",
  "codigo": "cut -d' ' -f1 \"$LOG\" | sort | uniq -c",
  "opciones": [
   "Porque uniq solo funciona con números",
   "Porque uniq solo junta líneas iguales que estén seguidas",
   "Porque sort quita los duplicados",
   "No hace falta, es por estética"
  ]
 },
 {
  "id": 63,
  "arco": 7,
  "tipo": "opcion",
  "titulo": "Los más visitantes",
  "enunciado": "¿Qué hace <code>sort -nr</code>?",
  "codigo": "... | uniq -c | sort -nr | head -5",
  "opciones": [
   "Ordena alfabéticamente sin repetir",
   "Ordena numéricamente de mayor a menor",
   "Ordena por la columna n",
   "Ordena aleatoriamente"
  ]
 },
 {
  "id": 64,
  "arco": 7,
  "tipo": "texto",
  "titulo": "La IP de cada línea",
  "enunciado": "Cada línea del log empieza por la IP. Completa el número de campo para quedarnos con ella.",
  "codigo": "cut -d' ' -f___ \"$LOG\""
 },
 {
  "id": 65,
  "arco": 7,
  "tipo": "opcion",
  "titulo": "Contar errores",
  "enunciado": "¿Qué devuelve <code>grep -c</code>?",
  "codigo": "grep -c '\" 404 ' \"$LOG\"",
  "opciones": [
   "Las líneas que contienen 404",
   "El número de líneas que contienen el patrón",
   "El número de caracteres",
   "Las líneas que NO contienen 404"
  ]
 },
 {
  "id": 66,
  "arco": 7,
  "tipo": "texto",
  "titulo": "El séptimo campo",
  "enunciado": "Con esta línea de log, ¿qué imprime el awk?",
  "codigo": "# línea del log:\n192.168.1.5 - - [14/Dec/2026:10:00:01 +0000] \"GET /mapa.html HTTP/1.1\" 200 512\n\nawk '{print $7}' access.log"
 },
 {
  "id": 67,
  "arco": 7,
  "tipo": "opcion",
  "titulo": "Sin repetidos",
  "enunciado": "¿Qué hace <code>sort -u</code>?",
  "codigo": "grep '/admin' \"$LOG\" | awk '{print $1}' | sort -u > sospechosos.txt",
  "opciones": [
   "Ordena en mayúsculas",
   "Ordena y elimina las líneas duplicadas",
   "Ordena de forma inversa",
   "Ordena por usuario"
  ]
 },
 {
  "id": 68,
  "arco": 7,
  "tipo": "opcion",
  "titulo": "Doble camino",
  "enunciado": "¿Qué hace <code>tee</code> en mitad de la tubería?",
  "codigo": "grep \"Failed password\" /var/log/auth.log | tail -n 20 | tee ultimos_fallos.txt | wc -l",
  "opciones": [
   "Divide el fichero en dos",
   "Guarda los datos en un fichero y además los pasa al siguiente comando",
   "Cuenta las líneas",
   "Muestra solo las 20 primeras líneas"
  ]
 },
 {
  "id": 69,
  "arco": 7,
  "tipo": "texto",
  "titulo": "El más repetido",
  "enunciado": "Escribe lo que muestra este comando (una sola línea).",
  "codigo": "printf \"b\\na\\nb\\nc\\nb\\n\" | sort | uniq -c | sort -nr | head -1"
 },
 {
  "id": 70,
  "arco": 7,
  "tipo": "texto",
  "titulo": "Sin importar mayúsculas",
  "enunciado": "Queremos encontrar «error», «Error» o «ERROR». Completa la opción de grep.",
  "codigo": "grep ___ \"error\" /var/log/syslog"
 },
 {
  "id": 71,
  "arco": 8,
  "tipo": "opcion",
  "titulo": "El listado fantasma",
  "enunciado": "<code>/mnt/usuarios</code> está vacío y <b>no</b> se ha activado <code>nullglob</code>. ¿Qué muestra este código?",
  "codigo": "documentos=(/mnt/usuarios/*)\necho \"${#documentos[@]} -> ${documentos[0]}\"",
  "opciones": [
   "0 -> ",
   "1 -> /mnt/usuarios/*",
   "Un error: no existe el fichero",
   "0 -> /mnt/usuarios"
  ]
 },
 {
  "id": 72,
  "arco": 8,
  "tipo": "texto",
  "titulo": "¿Cuántos documentos?",
  "enunciado": "Completa la condición para que muestre «Listado vacío» cuando el array no tiene elementos.",
  "codigo": "shopt -s nullglob\ndocumentos=(\"$DIR\"/*)\nif [ ___ -eq 0 ]; then\n    echo \"Listado vacío\"\nfi"
 },
 {
  "id": 73,
  "arco": 8,
  "tipo": "texto",
  "titulo": "Punto y aparte",
  "enunciado": "Escribe exactamente lo que muestra este código.",
  "codigo": "f=\"/mnt/usuarios/informe.final.txt\"\nu=$(basename \"$f\")\necho \"${u%.*} ${u%%.*}\""
 },
 {
  "id": 74,
  "arco": 8,
  "tipo": "opcion",
  "titulo": "La última línea",
  "enunciado": "El documento no termina en salto de línea. ¿Para qué sirve <code>|| [ -n \"$carpeta\" ]</code>?",
  "codigo": "while IFS= read -r carpeta || [ -n \"$carpeta\" ]; do\n    mkdir -p \"$home/$carpeta\"\ndone < \"$doc\"",
  "opciones": [
   "Para saltarse las líneas vacías",
   "Para procesar también la última línea: read la lee pero devuelve error al no encontrar el salto de línea",
   "Para repetir la última línea",
   "Para que el bucle no termine nunca"
  ]
 },
 {
  "id": 75,
  "arco": 8,
  "tipo": "texto",
  "titulo": "Carpetas vacías fuera",
  "enunciado": "El documento <code>doc</code> tiene este contenido (la última línea sin salto). ¿Qué número muestra?",
  "codigo": "printf 'fotos\\napuntes\\n\\nproyectos' > doc\nn=0\nwhile IFS= read -r l || [ -n \"$l\" ]; do\n    [ -z \"$l\" ] && continue\n    n=$((n + 1))\ndone < doc\necho $n"
 },
 {
  "id": 76,
  "arco": 8,
  "tipo": "opcion",
  "titulo": "Documentos de Windows",
  "enunciado": "¿Por qué el script hace <code>carpeta=${carpeta%$'\\r'}</code>?",
  "codigo": "while IFS= read -r carpeta || [ -n \"$carpeta\" ]; do\n    carpeta=${carpeta%$'\\r'}\n    mkdir -p \"$home/$carpeta\"\ndone < \"$doc\"",
  "opciones": [
   "Para quitar los espacios del principio",
   "Porque los ficheros de Windows acaban cada línea en \\r\\n y se crearían carpetas con un \\r invisible al final",
   "Para pasar el nombre a minúsculas",
   "Para quitar la extensión .txt"
  ]
 },
 {
  "id": 77,
  "arco": 8,
  "tipo": "texto",
  "titulo": "Su casa de verdad",
  "enunciado": "Completa el número de campo para obtener el directorio personal del usuario.",
  "codigo": "home=$(getent passwd \"$usuario\" | cut -d: -f___)"
 },
 {
  "id": 78,
  "arco": 8,
  "tipo": "opcion",
  "titulo": "Bucle con trampa",
  "enunciado": "Un compañero escribió el bucle así. ¿Qué falla si un documento se llama <code>ana lopez</code>?",
  "codigo": "for doc in $(ls /mnt/usuarios); do\n    useradd -m \"$doc\"\ndone",
  "opciones": [
   "Nada, funciona igual",
   "El nombre se parte por el espacio: se intenta crear «ana» y «lopez» por separado",
   "ls no lista ficheros con espacios",
   "useradd ignora los espacios"
  ]
 },
 {
  "id": 79,
  "arco": 8,
  "tipo": "opcion",
  "titulo": "Dueño y grupo",
  "enunciado": "¿Qué hace exactamente <code>chown -R \"$usuario:\" \"$home\"</code>?",
  "codigo": "useradd -m -s /bin/bash ana\nmkdir -p /home/ana/proyectos      # creada por root\nchown -R \"ana:\" /home/ana",
  "opciones": [
   "Cambia solo el dueño a ana y deja el grupo como estaba",
   "Cambia el dueño a ana y el grupo al grupo principal de ana, en todo el árbol",
   "Da error porque falta el grupo",
   "Cambia los permisos a 755"
  ]
 },
 {
  "id": 80,
  "arco": 8,
  "tipo": "opcion",
  "titulo": "Saltar al siguiente",
  "enunciado": "El usuario ya existe. ¿Qué pasa con su documento?",
  "codigo": "for doc in \"${documentos[@]}\"; do\n    usuario=$(basename \"$doc\")\n    if id \"$usuario\" &>/dev/null; then\n        echo \"$usuario ya existía\" >> \"$LOG\"\n        continue\n    fi\n    # ... crear usuario y carpetas ...\n    rm -f -- \"$doc\"\ndone",
  "opciones": [
   "Se borra igualmente",
   "Se salta el resto de la vuelta: el documento no se borra y se pasa al siguiente",
   "Termina el bucle entero",
   "Se vuelve a intentar crear el usuario"
  ]
 },
 {
  "id": 81,
  "arco": 9,
  "tipo": "texto",
  "titulo": "La redirección escondida",
  "enunciado": "Escribe exactamente la línea que queda escrita en <code>err.log</code> (empieza vacío).",
  "codigo": "fecha=\"2026-12-14\"\necho \"$fecha\" >> err.log \"ana\" \"Ana\" \"Ruiz Gil\" \"No encontrado\""
 },
 {
  "id": 82,
  "arco": 9,
  "tipo": "opcion",
  "titulo": "Un hogar vacío",
  "enunciado": "<code>/home/ana</code> está vacío y no hay <code>nullglob</code>. ¿Qué pasa con este mv del script original?",
  "codigo": "mkdir -p /home/proyecto/ana\nmv /home/ana/* /home/proyecto/ana/",
  "opciones": [
   "No hace nada y no dice nada",
   "Da error: no encuentra un fichero llamado literalmente «/home/ana/*»",
   "Mueve la carpeta /home/ana entera",
   "Borra /home/proyecto/ana"
  ]
 },
 {
  "id": 83,
  "arco": 9,
  "tipo": "opcion",
  "titulo": "Secretos ocultos",
  "enunciado": "¿Qué ficheros de <code>/home/ana</code> NO mueve <code>mv /home/ana/* destino/</code>?",
  "codigo": "$ ls -A /home/ana\n.bashrc  .ssh  apuntes  notas.txt",
  "opciones": [
   "Ninguno, los mueve todos",
   "Los ocultos (.bashrc y .ssh): el * no incluye nombres que empiezan por punto",
   "Solo las carpetas",
   "notas.txt"
  ]
 },
 {
  "id": 84,
  "arco": 9,
  "tipo": "texto",
  "titulo": "Contar la nada",
  "enunciado": "Escribe el número que muestra. (Así contaba los archivos el script original cuando no había ninguno.)",
  "codigo": "archivos_movidos=$(ls /home/proyecto/ana)    # carpeta vacía\necho \"$archivos_movidos\" | wc -l"
 },
 {
  "id": 85,
  "arco": 9,
  "tipo": "opcion",
  "titulo": "Campos de más",
  "enunciado": "Una línea del fichero de bajas tiene un campo de más. ¿Qué vale <code>login</code>?",
  "codigo": "linea=\"Ana:Ruiz:Gil:ana:2DAW\"\nIFS=':' read -r nombre apellido1 apellido2 login <<< \"$linea\"\necho \"$login\"",
  "opciones": [
   "ana",
   "ana:2DAW",
   "2DAW",
   "Vacío"
  ]
 },
 {
  "id": 86,
  "arco": 9,
  "tipo": "opcion",
  "titulo": "El usuario que nunca debe morir",
  "enunciado": "¿Por qué el script corregido comprueba el UID antes de borrar?",
  "codigo": "uid=$(id -u \"$login\" 2>/dev/null)\nif [ \"$uid\" -lt 1000 ]; then\n    echo \"$login es un usuario del sistema: no se borra\" >> \"$LOGERR\"\n    continue\nfi",
  "opciones": [
   "Porque userdel no funciona con UID menores de 1000",
   "Porque si el fichero trae «root» o una cuenta de servicio, el script original la borraría y rompería el sistema",
   "Para que sea más rápido",
   "Porque los UID menores de 1000 son de alumnos"
  ]
 },
 {
  "id": 87,
  "arco": 9,
  "tipo": "texto",
  "titulo": "Desplazar parámetros",
  "enunciado": "Completa el número para que, tras la instrucción, <code>\"$@\"</code> contenga solo los archivos.",
  "codigo": "registrar_baja() {          # $1=login  $2=carpeta  $3...=archivos\n    local login=$1 carpeta=$2\n    shift ___\n    echo \"Total de archivos: $#\"\n}"
 },
 {
  "id": 88,
  "arco": 9,
  "tipo": "texto",
  "titulo": "Solo el nombre",
  "enunciado": "Escribe exactamente lo que muestra este código.",
  "codigo": "archivos=(/home/ana/notas.txt /home/ana/fotos /home/ana/.bashrc)\necho \"${archivos[@]##*/}\""
 },
 {
  "id": 89,
  "arco": 9,
  "tipo": "opcion",
  "titulo": "Un solo bloque",
  "enunciado": "¿Qué ventaja tiene escribir el log así?",
  "codigo": "{\n    echo \"$fecha_hora - Usuario: $login, Carpeta: $carpeta\"\n    echo \"Archivos movidos:\"\n    printf '  %s\\n' \"$@\"\n    echo \"Total de archivos: $#\"\n} >> \"$LOG\"",
  "opciones": [
   "Ninguna, es lo mismo que nada",
   "Agrupa varias órdenes y redirige su salida de una vez: el fichero se abre una sola vez y no se repite >> en cada línea",
   "Ejecuta las órdenes en paralelo",
   "Crea un subshell que borra las variables"
  ]
 },
 {
  "id": 90,
  "arco": 9,
  "tipo": "opcion",
  "titulo": "Usuario conectado",
  "enunciado": "¿Para qué está <code>pkill -KILL -u \"$login\"</code> antes de <code>userdel -r</code>?",
  "codigo": "pkill -KILL -u \"$login\" 2>/dev/null\nuserdel -r \"$login\"",
  "opciones": [
   "Para cerrar la sesión de root",
   "Porque userdel se niega a borrar un usuario que tiene procesos en marcha",
   "Para borrar sus ficheros",
   "Para enviarle un aviso"
  ]
 },
 {
  "id": 91,
  "arco": 10,
  "tipo": "texto",
  "titulo": "Leer a file",
  "enunciado": "Escribe exactamente lo que muestra este código (así sacaba el formato el script original).",
  "codigo": "linea=\"Dibujo/gato.png: image/png; charset=binary\"\nformato=$(echo \"$linea\" | awk -F '/' '{print $3}')\necho \"${formato%%;*}\""
 },
 {
  "id": 92,
  "arco": 10,
  "tipo": "opcion",
  "titulo": "Una carpeta más",
  "enunciado": "Ahora el fichero está en <code>Server/Dibujo/gato.png</code>. ¿Qué muestra el mismo código?",
  "codigo": "linea=\"Server/Dibujo/gato.png: image/png; charset=binary\"\nformato=$(echo \"$linea\" | awk -F '/' '{print $3}')\necho \"${formato%%;*}\"",
  "opciones": [
   "png",
   "gato.png: image",
   "Dibujo",
   "image/png"
  ]
 },
 {
  "id": 93,
  "arco": 10,
  "tipo": "opcion",
  "titulo": "Solo el tipo",
  "enunciado": "¿Qué muestra <code>file -b --mime-type Dibujo/gato.png</code> si es un PNG de verdad?",
  "codigo": "mime=$(file -b --mime-type \"Dibujo/gato.png\")\necho \"$mime\"",
  "opciones": [
   "Dibujo/gato.png: PNG image data",
   "image/png",
   "png",
   "image/png; charset=binary"
  ]
 },
 {
  "id": 94,
  "arco": 10,
  "tipo": "opcion",
  "titulo": "La foto que cambió de nombre",
  "enunciado": "En el script ORIGINAL, ¿qué le pasa a <code>foto.jpg</code>, que es un JPEG correcto?",
  "codigo": "formato=$(file -i \"$archivo\" | awk -F '/' '{print $3}')\nextension=\"${formato%%;*}\"           # file dice: image/jpeg\nif echo \"$extension\" | grep -qE 'gif|png|jpg|jpeg'; then\n    extension_actual=\"${archivo##*.}\"\n    if [ \"$extension_actual\" != \"$extension\" ]; then\n        mv \"$archivo\" \"${archivo%.*}.$extension\"\n    fi\nfi",
  "opciones": [
   "Nada, es válida",
   "Se renombra a foto.jpeg, porque file la llama jpeg y no coincide con jpg",
   "Se borra",
   "Se renombra a foto.jpg.jpeg"
  ]
 },
 {
  "id": 95,
  "arco": 10,
  "tipo": "texto",
  "titulo": "Quitar el prefijo",
  "enunciado": "Completa la expansión para que <code>tipo</code> valga <code>png</code>.",
  "codigo": "mime=\"image/png\"\ntipo=${mime___image/}\necho \"$tipo\""
 },
 {
  "id": 96,
  "arco": 10,
  "tipo": "texto",
  "titulo": "¿Cuántos borró ana?",
  "enunciado": "Escribe el número que muestra el método del script original.",
  "codigo": "$ cat descartados.log\nana;alumnos;14.12.2026;Dibujo;notas.txt\nmariana;alumnos;14.12.2026;Dibujo;cuento.doc\nana;alumnos;15.12.2026;Imágenes;banana.pdf\nluis;alumnos;15.12.2026;Imágenes;ana.odt\n$ grep -c \"ana\" descartados.log"
 },
 {
  "id": 97,
  "arco": 10,
  "tipo": "opcion",
  "titulo": "Contar bien",
  "enunciado": "¿Qué orden cuenta solo los ficheros cuyo PROPIETARIO (campo 1) es exactamente el alumno?",
  "codigo": "# formato: propietario;grupo;dd.mm.aaaa;repositorio;fichero\nalumno=\"ana\"",
  "opciones": [
   "grep -c \"$alumno\" descartados.log",
   "awk -F';' -v a=\"$alumno\" '$1 == a' descartados.log | wc -l",
   "grep -c \";$alumno;\" descartados.log",
   "wc -l descartados.log"
  ]
 },
 {
  "id": 98,
  "arco": 10,
  "tipo": "opcion",
  "titulo": "El cd que falla",
  "enunciado": "En el original, ¿qué pasa si no existe la carpeta Server?",
  "codigo": "cd Server\nfor repo in \"${repositorios[@]}\"; do\n    mantener_repositorio \"$repo\"     # borra lo que no es imagen\ndone",
  "opciones": [
   "El script se detiene",
   "cd da error pero el script sigue en la carpeta actual, y si allí hay carpetas con esos nombres borra ficheros que no tocaba",
   "bash crea la carpeta Server",
   "No pasa nada porque los repositorios no existen"
  ]
 },
 {
  "id": 99,
  "arco": 10,
  "tipo": "texto",
  "titulo": "Mayúsculas fuera",
  "enunciado": "Escribe exactamente lo que muestra este código.",
  "codigo": "archivo=\"Fotografía/PLAYA.PNG\"\next=${archivo##*.}\necho \"${ext,,} ${archivo%.*}.png\""
 },
 {
  "id": 100,
  "arco": 10,
  "tipo": "opcion",
  "titulo": "¡El tesoro final!",
  "enunciado": "Ya existe <code>gato.png</code> y vas a renombrar <code>gato.gif</code> (que en realidad es PNG). ¿Qué hace <code>mv -n</code>?",
  "codigo": "mv -n -- \"Dibujo/gato.gif\" \"Dibujo/gato.png\"",
  "opciones": [
   "Sobrescribe gato.png sin preguntar",
   "No hace nada: -n impide sobrescribir un fichero que ya existe",
   "Pregunta al usuario",
   "Crea gato.png.1"
  ]
 }
];
