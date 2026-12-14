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
  "tema": "Funciones y menús",
  "descripcion": "Quien lleva el timón necesita un buen panel de mando. Construirás un menú de administración con funciones.",
  "fichero": "timonel.sh"
 },
 {
  "id": 9,
  "isla": "Thriller Bark",
  "lore": "Un barco tan grande que parece una isla, siempre envuelto en niebla, lleno de zombis y sombras robadas.",
  "tema": "Procesos, señales y cron",
  "descripcion": "De noche aparecen los espíritus… y los procesos que se cuelgan. Montarás una guardia nocturna que vigila un servicio.",
  "fichero": "guardia_nocturna.sh"
 },
 {
  "id": 10,
  "isla": "Laugh Tale",
  "lore": "La última isla de la Grand Line. Solo una tripulación ha llegado hasta ella: la de Gol D. Roger, que dejó allí su gran tesoro.",
  "tema": "El gran script: getopts, arrays y CSV",
  "descripcion": "¡La última isla! Aquí se esconde el tesoro. Usarás todo lo aprendido en un gestor de altas y bajas masivas desde un CSV.",
  "fichero": "gestor_tripulacion.sh"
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
  "titulo": "Llamar a una función",
  "enunciado": "¿Cuál es la forma correcta de llamar a la función <code>registrar</code> con un mensaje?",
  "codigo": "registrar() {\n    local MENSAJE=\"$1\"\n    echo \"$(date '+%F %T') $MENSAJE\" >> \"$LOG\"\n}",
  "opciones": [
   "registrar(\"Inicio\")",
   "registrar \"Inicio\"",
   "call registrar \"Inicio\"",
   "$registrar \"Inicio\""
  ]
 },
 {
  "id": 72,
  "arco": 8,
  "tipo": "opcion",
  "titulo": "Variables locales",
  "enunciado": "¿Qué significa <code>local</code>?",
  "codigo": "registrar() {\n    local MENSAJE=\"$1\"\n}",
  "opciones": [
   "Que la variable es de solo lectura",
   "Que la variable solo existe dentro de la función",
   "Que se guarda en un fichero local",
   "Que es una variable de entorno"
  ]
 },
 {
  "id": 73,
  "arco": 8,
  "tipo": "opcion",
  "titulo": "Código de salida",
  "enunciado": "¿Qué contiene <code>$?</code>?",
  "codigo": "usuario_existe() {\n    id \"$1\" &>/dev/null\n    return $?\n}",
  "opciones": [
   "El número de argumentos",
   "El código de salida del último comando ejecutado",
   "El PID del último proceso",
   "La última línea leída"
  ]
 },
 {
  "id": 74,
  "arco": 8,
  "tipo": "texto",
  "titulo": "Parámetros de la función",
  "enunciado": "Dentro de la función, ¿cómo se accede al primer argumento que recibe?",
  "codigo": "usuario_existe() {\n    id \"___\" &>/dev/null\n}\nusuario_existe \"ana\""
 },
 {
  "id": 75,
  "arco": 8,
  "tipo": "opcion",
  "titulo": "Salir del bucle infinito",
  "enunciado": "El menú está dentro de <code>while true</code>. ¿Cómo termina el script?",
  "codigo": "while true; do\n    mostrar_menu\n    read -p \"Elige una opción: \" OPCION\n    case $OPCION in\n        4) registrar \"Fin de sesión\"; exit 0 ;;\n    esac\ndone",
  "opciones": [
   "Nunca termina",
   "Cuando el usuario elige 4, exit 0 termina el script",
   "Tras 4 vueltas",
   "Cuando la función registrar falla"
  ]
 },
 {
  "id": 76,
  "arco": 8,
  "tipo": "opcion",
  "titulo": "Opción comodín",
  "enunciado": "¿Cuándo se ejecuta la rama <code>*)</code>?",
  "codigo": "case $OPCION in\n    1) who ;;\n    2) df -h / ;;\n    *) echo \"Opción no válida\" ;;\nesac",
  "opciones": [
   "Siempre",
   "Cuando OPCION vale un asterisco",
   "Cuando OPCION no coincide con ninguna rama anterior",
   "Nunca"
  ]
 },
 {
  "id": 77,
  "arco": 8,
  "tipo": "opcion",
  "titulo": "Formato de fecha",
  "enunciado": "¿Qué formato produce <code>date '+%F'</code>?",
  "codigo": "echo \"$(date '+%F %T') [$USER] $MENSAJE\" >> \"$LOG\"",
  "opciones": [
   "14/12/2026",
   "2026-12-14",
   "Dec 14 2026",
   "14-Dic"
  ]
 },
 {
  "id": 78,
  "arco": 8,
  "tipo": "texto",
  "titulo": "Saludo pirata",
  "enunciado": "Escribe exactamente lo que muestra este código.",
  "codigo": "saludar() {\n    echo \"Hola, $1 y $2\"\n}\nsaludar Ana Luis Pepe"
 },
 {
  "id": 79,
  "arco": 8,
  "tipo": "texto",
  "titulo": "Devolver un valor",
  "enunciado": "¿Qué número muestra el último echo?",
  "codigo": "doble() {\n    echo $(( $1 * 2 ))\n}\nR=$(doble 21)\necho \"$R\""
 },
 {
  "id": 80,
  "arco": 8,
  "tipo": "texto",
  "titulo": "Fin de rama",
  "enunciado": "¿Qué se escribe al final de cada rama de un case?",
  "codigo": "case $OPCION in\n    1) who ___\n    2) df -h / ;;\nesac"
 },
 {
  "id": 81,
  "arco": 9,
  "tipo": "opcion",
  "titulo": "Mi propio número",
  "enunciado": "¿Qué valor guarda <code>$$</code>?",
  "codigo": "echo $$ > \"$PIDFILE\"",
  "opciones": [
   "El número de parámetros",
   "El PID (identificador de proceso) del propio script",
   "El código de salida",
   "El UID del usuario"
  ]
 },
 {
  "id": 82,
  "arco": 9,
  "tipo": "opcion",
  "titulo": "Capturar señales",
  "enunciado": "¿Qué hace <code>trap</code> en este script?",
  "codigo": "trap limpiar SIGINT SIGTERM",
  "opciones": [
   "Bloquea el teclado",
   "Ejecuta la función limpiar cuando el script recibe SIGINT (Ctrl+C) o SIGTERM",
   "Envía una señal a otro proceso",
   "Reinicia el script"
  ]
 },
 {
  "id": 83,
  "arco": 9,
  "tipo": "opcion",
  "titulo": "El golpe definitivo",
  "enunciado": "¿Qué diferencia hay entre <code>kill PID</code> y <code>kill -9 PID</code>?",
  "codigo": "kill 4321\nkill -9 4321",
  "opciones": [
   "Ninguna",
   "kill envía SIGTERM (se puede capturar); kill -9 envía SIGKILL, que no se puede capturar ni ignorar",
   "kill -9 mata 9 procesos",
   "kill -9 solo pausa el proceso"
  ]
 },
 {
  "id": 84,
  "arco": 9,
  "tipo": "opcion",
  "titulo": "Guardia programada",
  "enunciado": "¿Cuándo se ejecuta esta línea de crontab?",
  "codigo": "0 22 * * * /usr/local/bin/guardia_nocturna.sh",
  "opciones": [
   "Cada 22 minutos",
   "Todos los días a las 22:00",
   "El día 22 de cada mes",
   "A las 00:22 todos los días"
  ]
 },
 {
  "id": 85,
  "arco": 9,
  "tipo": "texto",
  "titulo": "Cada cuarto de hora",
  "enunciado": "Completa el primer campo para que la tarea se ejecute cada 15 minutos.",
  "codigo": "___ * * * * /usr/local/bin/revisa_barco.sh"
 },
 {
  "id": 86,
  "arco": 9,
  "tipo": "opcion",
  "titulo": "En segundo plano",
  "enunciado": "¿Qué consigue el <code>&amp;</code> al final de un comando?",
  "codigo": "./guardia_nocturna.sh &",
  "opciones": [
   "Lo ejecuta como root",
   "Lo lanza en segundo plano y devuelve la terminal al usuario",
   "Lo ejecuta dos veces",
   "Lo programa para mañana"
  ]
 },
 {
  "id": 87,
  "arco": 9,
  "tipo": "opcion",
  "titulo": "Buscar al faro",
  "enunciado": "¿Qué hace <code>pgrep -x faro</code>?",
  "codigo": "if ! pgrep -x \"$SERVICIO\" >/dev/null; then\n    systemctl restart \"$SERVICIO\"\nfi",
  "opciones": [
   "Mata el proceso faro",
   "Busca procesos cuyo nombre sea exactamente «faro» y devuelve éxito si hay alguno",
   "Instala el servicio faro",
   "Muestra el log de faro"
  ]
 },
 {
  "id": 88,
  "arco": 9,
  "tipo": "texto",
  "titulo": "Vigía en tiempo real",
  "enunciado": "¿Qué comando muestra los procesos y el consumo de CPU y memoria actualizándose en tiempo real?",
  "codigo": "$ ___"
 },
 {
  "id": 89,
  "arco": 9,
  "tipo": "opcion",
  "titulo": "¿Sigue vivo?",
  "enunciado": "¿Qué hace <code>kill -0 PID</code>?",
  "codigo": "if [ -f \"$PIDFILE\" ] && kill -0 \"$(cat \"$PIDFILE\")\" 2>/dev/null; then\n    echo \"Ya hay una guardia en marcha\"\nfi",
  "opciones": [
   "Mata el proceso sin avisar",
   "Comprueba si el proceso existe sin enviarle ninguna señal real",
   "Pausa el proceso",
   "Reinicia el proceso"
  ]
 },
 {
  "id": 90,
  "arco": 9,
  "tipo": "opcion",
  "titulo": "Que no se apague",
  "enunciado": "¿Para qué sirve <code>nohup</code>?",
  "codigo": "nohup ./guardia_nocturna.sh &",
  "opciones": [
   "Para que el proceso use menos CPU",
   "Para que el proceso siga ejecutándose aunque se cierre la sesión",
   "Para que no escriba en el log",
   "Para ejecutarlo sin permisos"
  ]
 },
 {
  "id": 91,
  "arco": 10,
  "tipo": "opcion",
  "titulo": "Saltar la cabecera",
  "enunciado": "¿Qué hace <code>tail -n +2</code>?",
  "codigo": "done < <(tail -n +2 \"$CSV\")",
  "opciones": [
   "Muestra las 2 últimas líneas",
   "Muestra el fichero desde la línea 2, saltándose la cabecera",
   "Muestra 2 líneas sí y una no",
   "Añade 2 líneas al final"
  ]
 },
 {
  "id": 92,
  "arco": 10,
  "tipo": "opcion",
  "titulo": "Opciones con valor",
  "enunciado": "En <code>getopts \"f:sh\"</code>, ¿qué indican los dos puntos después de la f?",
  "codigo": "while getopts \"f:sh\" OPT; do",
  "opciones": [
   "Que -f es obligatoria",
   "Que la opción -f necesita un valor (el nombre del fichero)",
   "Que -f y -s van juntas",
   "Que es la última opción"
  ]
 },
 {
  "id": 93,
  "arco": 10,
  "tipo": "texto",
  "titulo": "El valor de la opción",
  "enunciado": "¿En qué variable deja getopts el valor que acompaña a la opción -f?",
  "codigo": "case $OPT in\n    f) CSV=\"$___\" ;;\nesac"
 },
 {
  "id": 94,
  "arco": 10,
  "tipo": "opcion",
  "titulo": "Contar el botín",
  "enunciado": "¿Qué devuelve <code>${#ALTAS[@]}</code>?",
  "codigo": "echo \"Altas (${#ALTAS[@]}): ${ALTAS[*]:-ninguna}\"",
  "opciones": [
   "El primer elemento del array",
   "El número de elementos del array",
   "La longitud del primer elemento",
   "El último índice"
  ]
 },
 {
  "id": 95,
  "arco": 10,
  "tipo": "texto",
  "titulo": "Añadir al array",
  "enunciado": "Completa el operador que añade un elemento al final del array ALTAS.",
  "codigo": "declare -a ALTAS=()\nALTAS___(\"$LOGIN\")"
 },
 {
  "id": 96,
  "arco": 10,
  "tipo": "opcion",
  "titulo": "Modo estricto",
  "enunciado": "¿Qué hace <code>set -e</code>?",
  "codigo": "set -euo pipefail",
  "opciones": [
   "Muestra cada comando antes de ejecutarlo",
   "Hace que el script termine en cuanto un comando falle",
   "Exporta todas las variables",
   "Activa el modo edición"
  ]
 },
 {
  "id": 97,
  "arco": 10,
  "tipo": "texto",
  "titulo": "Limpiar el login",
  "enunciado": "Escribe exactamente lo que muestra este comando.",
  "codigo": "echo \"Mar Lopez\" | tr 'A-Z' 'a-z' | sed 's/ //g'"
 },
 {
  "id": 98,
  "arco": 10,
  "tipo": "opcion",
  "titulo": "La g de sed",
  "enunciado": "¿Qué significa la <code>g</code> final en <code>sed 's/ //g'</code>?",
  "codigo": "sed 's/ //g'",
  "opciones": [
   "Que no distinga mayúsculas",
   "Que sustituya todas las apariciones de cada línea, no solo la primera",
   "Que guarde el resultado en el fichero",
   "Que use expresiones regulares extendidas"
  ]
 },
 {
  "id": 99,
  "arco": 10,
  "tipo": "opcion",
  "titulo": "Todos los argumentos",
  "enunciado": "En la función ejecutar, ¿qué es <code>\"$@\"</code>?",
  "codigo": "ejecutar() {\n    if [ \"$SIMULAR\" -eq 1 ]; then\n        echo \"[SIMULACIÓN] $*\"\n    else\n        \"$@\"\n    fi\n}\nejecutar useradd -m -c \"Ana Ruiz\" ana",
  "opciones": [
   "Solo el primer argumento",
   "Todos los argumentos, cada uno respetado por separado (aunque tenga espacios)",
   "El número de argumentos",
   "El nombre de la función"
  ]
 },
 {
  "id": 100,
  "arco": 10,
  "tipo": "texto",
  "titulo": "¡El tesoro final!",
  "enunciado": "SIMULAR vale 1. Escribe exactamente la línea que muestra esta llamada.",
  "codigo": "ejecutar() {\n    if [ \"$SIMULAR\" -eq 1 ]; then\n        echo \"[SIMULACIÓN] $*\"\n    else\n        \"$@\"\n    fi\n}\nejecutar useradd -m ana"
 }
];
