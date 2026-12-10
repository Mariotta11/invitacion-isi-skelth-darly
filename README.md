# Invitación digital · Isi-Skelth & Darly Dayana

Página web estática, pensada para abrirse y compartirse desde celulares. La portada tiene un fondo azul floral y un sobre en relieve con sello dorado interactivo. Las secciones, fotos y videos están incluidos en esta carpeta.

## Abrir y editar

1. En VS Code, usa **Archivo → Abrir carpeta…** y selecciona esta carpeta.
2. Abre `index.html` en un navegador para ver la invitación. Si tienes la extensión Live Server, puedes iniciar la vista previa desde VS Code.
3. Conserva la carpeta `assets/` junto a `index.html`; allí están las fotos, los videos y los motivos florales del sobre.

## Archivos principales

- `index.html`: contenido, estructura de las tarjetas y enlaces.
- `styles.css`: diseño, animaciones y adaptación a pantallas móviles.
- `app.js`: apertura del sobre, reproducción de video y música, historia, Maps y confirmación.
- `config.js`: video principal, Instagram, destino de Maps, conexión de respuestas y llave Nequi.
- `assets/`: fotos prematrimoniales, videos y recursos gráficos.
- `Conexion Google Sheets/`: guía paso a paso e infografía para conectar las respuestas, compartir la hoja con tu esposa y configurar los avisos. El código de Apps Script está en `google-sheets/Code.gs`.

## Personalización

- Cambia nombres, reseña, fecha, itinerario y textos en `index.html`.
- Reemplaza imágenes y videos dentro de `assets/` y conserva sus nombres, o actualiza sus rutas en `index.html` y `config.js`.
- La ruta del botón **Ver mi ruta aquí** abre Google Maps con el punto exacto de la finca y permite que Maps use la ubicación actual del invitado como origen. No requiere clave de API. La navegación paso a paso depende de que Google Maps esté disponible en el dispositivo y tenga permiso de ubicación.
- El formulario de confirmación todavía es una muestra hasta conectar `rsvpEndpoint` en `config.js`; sigue `Conexion Google Sheets/README.md`.
- La invitación para pastores se abre con `?tipo=pastores` al final de la dirección. La general no lleva ese parámetro.

Antes de compartir el enlace, publica la carpeta completa en un alojamiento web HTTPS y revisa allí los enlaces, la ubicación, los videos y el formulario.
