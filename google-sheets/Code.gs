/**
 * Recibe las confirmaciones del formulario de la invitación, las guarda en
 * Google Sheets y envía un aviso por correo a ambos novios.
 *
 * Configuración:
 * 1. Reemplaza los dos correos de NOTIFICATION_EMAILS.
 * 2. Ejecuta setup() una vez y autoriza Sheets y Mail.
 * 3. Implementa como Aplicación web: ejecutar como tú; acceso para cualquiera.
 * 4. Pega la URL terminada en /exec en config.js, campo rsvpEndpoint.
 */
const NOTIFICATION_EMAILS = [
  'PON_AQUI_TU_CORREO',
  'PON_AQUI_EL_CORREO_DE_TU_ESPOSA'
];
const SPREADSHEET_TITLE = 'Confirmaciones matrimonio Isi-Skelth y Darly';
const TAB_NAME = 'Respuestas';
const SUMMARY_TAB = 'Resumen';
const HEADERS = [
  'Fecha y hora', 'Versión', 'Persona o familia', 'Asistencia',
  'Teléfono', 'Palabras para la pareja', 'Fecha del evento'
];

function setup() {
  const sheet = getOrCreateSheet_();
  setupSummary_(sheet.getParent());
  MailApp.getRemainingDailyQuota(); // Solicita de una vez el permiso para avisar por correo.
  Logger.log('Hoja de respuestas: ' + sheet.getParent().getUrl());
  return sheet.getParent().getUrl();
}

function doPost(e) {
  const p = (e && e.parameter) || {};
  const sheet = getOrCreateSheet_();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  let row;
  try {
    sheet.appendRow([
      new Date(), clean_(p.version), clean_(p.familia), clean_(p.asistencia),
      clean_(p.telefono), clean_(p.mensaje), clean_(p.fechaEvento)
    ]);
    row = sheet.getLastRow();
    sheet.getRange(row, 1).setNumberFormat('dd/mm/yyyy hh:mm');
    sheet.getRange(row, 6).setWrap(true);
  } finally {
    lock.releaseLock();
  }

  const family = clean_(p.familia) || 'Invitado/a';
  const attendance = clean_(p.asistencia) || 'Sin respuesta';
  const spreadsheetUrl = sheet.getParent().getUrl();
  const recipients = NOTIFICATION_EMAILS
    .map(email => String(email || '').trim())
    .filter(email => email && !email.startsWith('PON_AQUI_'));
  if (recipients.length) {
    const body = 'Nueva respuesta de asistencia.\n\n' +
      'Persona o familia: ' + family + '\n' +
      'Respuesta: ' + attendance + '\n' +
      'Teléfono: ' + (clean_(p.telefono) || 'No indicado') + '\n' +
      'Palabras para la pareja: ' + (clean_(p.mensaje) || '—') + '\n' +
      'Invitación: ' + (clean_(p.version) || 'general') + '\n\n' +
      'Ver todas las respuestas: ' + spreadsheetUrl;
    try {
      MailApp.sendEmail(recipients.join(','), 'RSVP matrimonio · ' + family, body);
    } catch (err) {
      console.error('La respuesta quedó guardada, pero falló el aviso por correo: ' + err);
    }
  }
  return ContentService.createTextOutput(JSON.stringify({ ok: true }))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet_() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty('RSVP_SHEET_ID');
  let ss;
  if (id) {
    try { ss = SpreadsheetApp.openById(id); } catch (err) { id = ''; }
  }
  if (!id) {
    ss = SpreadsheetApp.create(SPREADSHEET_TITLE);
    props.setProperty('RSVP_SHEET_ID', ss.getId());
  }
  let sheet = ss.getSheetByName(TAB_NAME);
  if (!sheet) {
    const first = ss.getSheets()[0];
    if (first && first.getLastRow() === 0 && first.getName() === 'Sheet1') {
      first.setName(TAB_NAME);
      sheet = first;
    } else {
      sheet = ss.insertSheet(TAB_NAME);
    }
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, HEADERS.length)
      .setFontWeight('bold').setBackground('#e9ddd0').setWrap(true);
    sheet.setColumnWidth(1, 145);
    sheet.setColumnWidth(2, 100);
    sheet.setColumnWidth(3, 220);
    sheet.setColumnWidth(4, 185);
    sheet.setColumnWidth(5, 135);
    sheet.setColumnWidth(6, 360);
    sheet.setColumnWidth(7, 125);
    sheet.getRange('F:F').setWrap(true);
  }
  if (!sheet.getFilter()) sheet.getRange(1, 1, sheet.getMaxRows(), HEADERS.length).createFilter();
  return sheet;
}

function setupSummary_(ss) {
  let sheet = ss.getSheetByName(SUMMARY_TAB);
  if (!sheet) sheet = ss.insertSheet(SUMMARY_TAB);
  sheet.clear();
  sheet.getRange('A1:B1').merge().setValue('Resumen de confirmaciones');
  sheet.getRange('A3:A7').setValues([
    ['Respuestas recibidas'],
    ['Familias que asistirán'],
    ['Familias que no asistirán'],
    ['Invitaciones pastorales recibidas'],
    ['Mensajes recibidos']
  ]);
  sheet.getRange('B3:B7').setFormulas([
    ["=COUNTA(Respuestas!A2:A)"],
    ["=COUNTIF(Respuestas!D2:D,\"Sí, allí estaremos\")"],
    ["=COUNTIF(Respuestas!D2:D,\"No podremos asistir\")"],
    ["=COUNTIF(Respuestas!B2:B,\"pastores\")"],
    ["=COUNTIF(Respuestas!F2:F,\"<>\")"]
  ]);
  sheet.getRange('A1:B1').setFontSize(16).setFontWeight('bold').setBackground('#e9ddd0');
  sheet.getRange('A3:A7').setFontWeight('bold');
  sheet.setColumnWidth(1, 245);
  sheet.setColumnWidth(2, 115);
  sheet.setFrozenRows(1);
}

function clean_(value) {
  const text = String(value || '').trim().slice(0, 1200);
  // Evita que un mensaje se interprete como fórmula al guardarlo.
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}
