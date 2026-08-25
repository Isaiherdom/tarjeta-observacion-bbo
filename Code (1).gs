/**
 * PEM Oil & Gas — Tarjeta de Observación al Comportamiento en Seguridad
 * Google Apps Script — recibe el envío del formulario web y lo registra
 * en la hoja de cálculo vinculada. Mismo esquema usado en
 * PEM-FORMA-CAD-01 (encuesta de satisfacción).
 *
 * INSTALACIÓN:
 * 1. Crea un Google Sheet nuevo (o usa uno existente).
 * 2. Extensiones > Apps Script.
 * 3. Borra el contenido de Code.gs y pega este archivo completo.
 * 4. Guarda el proyecto (ícono de disco).
 * 5. Implementar > Nueva implementación > tipo "Aplicación web".
 *    - Ejecutar como: Yo (tu cuenta)
 *    - Quién tiene acceso: Cualquier usuario
 * 6. Copia la URL que termina en /exec y pégala en CONFIG.GOOGLE_SCRIPT_URL
 *    dentro de tarjeta_observacion_pem.html.
 * 7. La primera vez tendrás que autorizar los permisos del script.
 */

var SHEET_NAME = 'Respuestas';

var HEADERS = [
  'Marca temporal',
  'Observadores',
  'Observados',
  'Elaborado Por (Nombre)',
  'Fecha (Calendario) DDMMAA',
  'Operacion',
  'Instalacion / Sitio',
  'Cliente',
  'Ubicacion',
  'Cliente (Otro)',
  'EXPOSICION (EPP)',
  'HERRAMIENTA / EQUIPO',
  'EXPOSICION (manejo de cargas)',
  'RESBALONES / DISTRACCIONES / TRABAJOS EN ALTURA',
  'MANEJANDO / OPERANDO EQUIPO',
  'Que (Comportamiento Observado)',
  'Por que (Retroalimentacion de lo Observado)',
  'Solucion',
  'Cerrada',
  'Total items Con Riesgo (CR)',
  'Total items Seguro (S)',
  'Datos completos (JSON)'
];

function getOrCreateSheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    var body = JSON.parse(e.postData.contents);
    var sheet = getOrCreateSheet_();

    sheet.appendRow([
      body.timestamp || new Date().toISOString(),
      body.observadores || '',
      body.observados || '',
      body.elaboradoPor || '',
      body.fecha || '',
      body.operacion || '',
      body.instalacionSitio || '',
      body.cliente || '',
      body.ubicacion || '',
      body.clienteOtro || '',
      body.resumen_exposicion_epp || '',
      body.resumen_herramienta_equipo || '',
      body.resumen_exposicion_cargas || '',
      body.resumen_resbalones_altura || '',
      body.resumen_manejando_equipo || '',
      body.que || '',
      body.porque || '',
      body.solucion || '',
      body.cerrada || '',
      body.total_con_riesgo || 0,
      body.total_seguro || 0,
      body.datos_completos_json || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', message: 'Tarjeta de Observación PEM — Apps Script activo' }))
    .setMimeType(ContentService.MimeType.JSON);
}
