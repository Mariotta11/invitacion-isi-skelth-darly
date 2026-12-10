# Conectar la invitación a Google Sheets

Esta guía te lleva paso a paso. El formulario de confirmación ya está dentro de la tarjeta de la invitación. **No necesitas crear un Google Form aparte**: al conectarlo, cada persona responde en la invitación y los datos pasan a Google Sheets.

La hoja es privada para ustedes. Los invitados pueden enviar una respuesta, pero no pueden abrir la hoja ni ver las respuestas de otras familias. Los aportes voluntarios no se guardan en esta conexión.

## Qué van a recibir

El script creará un archivo de Google Sheets con dos pestañas:

- **Resumen:** total de respuestas, familias que asistirán, familias que no asistirán, invitaciones pastorales y mensajes.
- **Respuestas:** una fila por familia con fecha y hora, versión general o pastores, nombre de la persona o familia, respuesta, teléfono y palabras para ustedes.

Al llegar una confirmación, ambos recibirán un correo con los datos y el enlace a la hoja. También podrán abrir la hoja cuando quieran desde Google Drive. En Google Sheets pueden descargar una copia de Excel si la necesitan.

## Antes de empezar

- Una cuenta de Google que será propietaria de la hoja y del script.
- El correo de Google de tu esposa, para compartirle la hoja.
- Los dos correos donde desean recibir los avisos.
- La carpeta completa de la invitación. El script que debes copiar está aquí: [Code.gs](../google-sheets/Code.gs).

## Paso 1 · Preparar los correos

Abre `Code.gs` con VS Code o TextEdit. Busca esta parte:

```js
const NOTIFICATION_EMAILS = [
  'PON_AQUI_TU_CORREO',
  'PON_AQUI_EL_CORREO_DE_TU_ESPOSA'
];
```

Reemplaza cada texto entre comillas por el correo real correspondiente. Guarda el archivo.

## Paso 2 · Crear el proyecto de Apps Script

1. Inicia sesión en la cuenta de Google que administrará las confirmaciones.
2. Abre [script.google.com](https://script.google.com/) y pulsa **Proyecto nuevo**.
3. En el editor, abre `Code.gs` de esta carpeta, copia todo el contenido y pégalo en el editor de Google Apps Script.
4. Pulsa **Guardar** y ponle un nombre, por ejemplo: `Confirmaciones matrimonio`.

## Paso 3 · Crear la hoja de respuestas

1. En el menú de funciones del editor, elige `setup`.
2. Pulsa **Ejecutar**.
3. Google pedirá permisos para crear y actualizar una hoja y enviar correos. Autorízalos con la cuenta organizadora.
4. Al terminar, abre el **Registro de ejecución** y busca el enlace llamado **Hoja de respuestas**.
5. Abre ese enlace. Verás las pestañas **Resumen** y **Respuestas**. No hace falta crear las columnas manualmente.

## Paso 4 · Dar acceso a tu esposa

1. Abre la hoja recién creada y pulsa **Compartir**.
2. Escribe el correo de Google de tu esposa.
3. Elige **Editor** para que pueda ordenar o corregir la hoja, o **Lector** si solo la consultará.
4. Pulsa **Enviar**.

Compartir la hoja es independiente de los correos de notificación: para recibir avisos, ambos correos también deben estar escritos en `NOTIFICATION_EMAILS` en el paso 1.

## Paso 5 · Publicar la conexión

1. Vuelve al proyecto de Apps Script.
2. Pulsa **Implementar → Nueva implementación**.
3. En tipo de implementación, elige **Aplicación web**.
4. Selecciona **Ejecutar como: Yo**.
5. En acceso, selecciona **Cualquier persona** para que los invitados puedan enviar la confirmación sin iniciar sesión en Google.
6. Pulsa **Implementar** y acepta cualquier permiso que Google solicite.
7. Copia la URL de la aplicación web. Debe terminar en `/exec`.

## Paso 6 · Conectar la invitación

1. Abre `config.js` en la carpeta principal de la invitación.
2. Busca `rsvpEndpoint: ''`.
3. Pega entre las comillas la URL `/exec`, así:

```js
rsvpEndpoint: 'https://script.google.com/macros/s/ID_DE_TU_IMPLEMENTACION/exec'
```

4. Guarda el archivo y vuelve a publicar la carpeta completa de la invitación en el alojamiento HTTPS que vayan a usar.

## Paso 7 · Hacer una prueba

Abre la invitación publicada, envía una confirmación de prueba y comprueba:

- que apareció una fila nueva en **Respuestas**;
- que los números de **Resumen** se actualizaron;
- que ambos recibieron el correo;
- que el teléfono y el mensaje aparecen en sus columnas.

Después pueden borrar la respuesta de prueba desde la hoja.

## Importante

- La dirección `/exec` permite recibir respuestas; no da acceso a la hoja. Mantengan la hoja compartida solo con ustedes.
- No compartan contraseñas. Los correos se escriben en el script y los permisos se autorizan directamente en la cuenta de Google.
- Si editan el script después de implementarlo, creen una versión nueva desde **Implementar → Administrar implementaciones → Editar**.
- La invitación debe estar publicada en HTTPS para que el formulario pueda enviar las respuestas.

La configuración sigue el flujo oficial de [aplicaciones web de Apps Script](https://developers.google.com/apps-script/guides/web), el envío a varios destinatarios con [MailApp](https://developers.google.com/apps-script/reference/mail/mail-app) y el uso compartido de hojas de [Google Sheets](https://support.google.com/docs/answer/2494822?hl=es).
