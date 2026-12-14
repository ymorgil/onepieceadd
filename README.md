# 🏴‍☠️ La Gran Ruta del Scripting

Juego web para practicar **scripting en Bash** navegando por 10 islas con 100 retos.

- Cada isla es un arco de 10 retos construido en torno a un gran script de administración de sistemas (variables, ficheros, condicionales, bucles, alta masiva de usuarios, permisos, tuberías, funciones, procesos y cron, getopts y arrays).
- 3 intentos por reto: **30 / 20 / 10** puntos. Si fallas los tres, ves la solución y la explicación.
- Al conquistar cada isla se muestra el script completo explicado.
- Al final espera el cofre del **gran tesoro de Gol D. Roger**: puntuación sobre **3000**.
- Ranking compartido para picarse entre compañeros y panel del capitán (profesor) para gestionar la tripulación.

**Jugar:** <https://ymorgil.github.io/onepieceadd/>

## Estructura

```text
index.html, css/, js/     Web estática (GitHub Pages)
js/retos.js               Enunciados de los 100 retos (sin soluciones)
backend/Code.gs           Servidor en Google Apps Script + Google Sheets
docs/guia-despliegue.md   Cómo ponerlo en marcha
```

Las soluciones no están en este repositorio: las comprueba el servidor.

Instalación y uso: [docs/guia-despliegue.md](docs/guia-despliegue.md).
