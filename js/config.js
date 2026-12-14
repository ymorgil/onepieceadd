// Configuración del juego.
// Pega aquí la URL de la aplicación web de Apps Script (termina en /exec).
// Ver docs/guia-despliegue.md
window.CONFIG = {
  API_URL: 'https://script.google.com/macros/s/AKfycbwpvvgVbXPlbgoDa63iRZHkxYme1oxU1eWqloJYTI1YkXieHCX89iQP9txlhbi6iZwHpw/exec',

  // OPCIONAL: tus propias imágenes. Sube los ficheros a la carpeta img/ y escribe aquí su ruta.
  // Si dejas una posición vacía ('') se usa la foto libre que viene por defecto.
  // Usa solo imágenes que tengas derecho a publicar (la web es pública).
  FONDO_MAPA: '',          // ej.: 'img/mapa.jpg'
  MUSICA: 'img/fondo.mp3',              // ej.: 'img/musica.mp3' (si está vacío suena la melodía de aventura del juego)
  IMAGEN_BARCO: 'img/barco.png',        // ej.: 'img/barco.png' (mejor PNG con fondo transparente)
  IMAGENES_ARCO: [         // una por isla, en orden (1 Isla Dawn ... 10 Laugh Tale)
    '', '', '', '', '', '', '', '', '', ''
  ],
  // Imágenes de los círculos de los retos superados. Se reparten en orden por los 100 retos
  // (reto 1 → primera, reto 2 → segunda… y al acabar la lista vuelve a empezar).
  // Si la lista está vacía o una imagen no carga, se ven las frutas y tripulantes dibujados.
  IMAGENES_RETOS: []
};
