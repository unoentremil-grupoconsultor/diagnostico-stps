// Recibe las visitas que manda la app de diagnóstico y las guarda en la hoja "Visitas".
// Si la misma visita se envía otra vez, se actualiza su fila (se busca por "id").
const HOJA = "Visitas";
const COLUMNAS = ["enviado","id","empresa","centro","fecha","riesgo","noms","obligaciones",
  "extintores_nom","extintores_municipio","extintores_existentes","extintores_faltan",
  "pendientes","detalle_pendientes","datos_por_completar","detalle_datos"];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const datos = JSON.parse(e.postData.contents);
    const libro = SpreadsheetApp.getActiveSpreadsheet();
    const hoja = libro.getSheetByName(HOJA) || libro.insertSheet(HOJA);
    if (hoja.getLastRow() === 0) {
      hoja.appendRow(COLUMNAS);
      hoja.setFrozenRows(1);
      hoja.getRange(1, 1, 1, COLUMNAS.length).setFontWeight("bold");
    }
    const fila = COLUMNAS.map(c => datos[c] === undefined ? "" : datos[c]);
    const ids = hoja.getLastRow() > 1 ? hoja.getRange(2, 2, hoja.getLastRow() - 1, 1).getValues().map(r => r[0]) : [];
    const i = ids.indexOf(datos.id);
    if (i >= 0) hoja.getRange(i + 2, 1, 1, fila.length).setValues([fila]);
    else hoja.appendRow(fila);
    return ContentService.createTextOutput(JSON.stringify({ok: true})).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
