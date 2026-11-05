# Diagnóstico STPS y Protección Civil — 1 ENTRE 1000

App para capturar en campo los cuestionarios de diagnóstico (STPS y Protección Civil) y obtener el diagnóstico preliminar.

**Abrir la app:** https://unoentremil-grupoconsultor.github.io/diagnostico-stps/

## Qué hace
- **Visitas y fotos:** se guardan en el equipo donde se capturan.
- **Exportar / Importar respaldo:** pasa visitas y fotos de un equipo a otro.
- **Descargar PDF:** en el diagnóstico, «Descargar PDF» → en «Destino» elegir «Guardar como PDF».
- **Uso sin internet:** después de abrirla una vez con señal, funciona sin internet en ese equipo. En el celular conviene «Agregar a pantalla de inicio».
- **Enviar a Google Sheets:** manda el resumen de cada visita (sin fotos) a una hoja de cálculo.

## Configurar Google Sheets (una sola vez)
1. Crear una hoja nueva en Google Sheets (por ejemplo «Diagnósticos 1 ENTRE 1000»).
2. Menú **Extensiones → Apps Script**. Borrar lo que aparece y pegar el contenido de `google-sheets/Codigo.gs`. Guardar.
3. Botón **Implementar → Nueva implementación** → tipo **Aplicación web**.
   - Ejecutar como: **Yo**.
   - Quién tiene acceso: **Cualquier persona**.
   - **Implementar** y autorizar con la cuenta de Google.
4. Copiar el enlace que termina en `/exec`.
5. En la app: abrir una visita → Diagnóstico → «Configurar Google Sheets» → pegar el enlace → «Guardar enlace».
