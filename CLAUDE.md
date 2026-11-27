# App de diagnóstico STPS y Protección Civil — estado e instrucciones

App web de 1 ENTRE 1000 Grupo Consultor para levantar en campo (celular o computadora) el diagnóstico de cumplimiento STPS y Protección Civil de un centro de trabajo, y obtener el diagnóstico preliminar al terminar.

- **Publicada en:** https://unoentremil-grupoconsultor.github.io/diagnostico-stps/ (GitHub Pages, rama `main`, carpeta raíz).
- **Dueño:** Pablo H. Carvajal Saucedo (Director General). No es programador: explícale en lenguaje sencillo, paso a paso, y dile qué cambia para él antes de hacerlo.

## Archivos

| Archivo | Qué es |
|---|---|
| `index.html` | Toda la app en un solo archivo (HTML + CSS + JS, sin dependencias salvo Google Fonts). |
| `sw.js` | Service worker: uso sin internet. Sube `CACHE` (`e1000-diag-vN`) cuando cambie algo que deba refrescarse. |
| `manifest.webmanifest`, `icon-192.png`, `icon-512.png` | Instalar en pantalla de inicio. |
| `google-sheets/Codigo.gs` | Apps Script que recibe el envío a Google Sheets (lo instala Pablo en su cuenta). |
| `README.md` | Instrucciones de uso para Pablo. |

## Cómo funciona

- Datos de cada visita en `localStorage`; fotos en IndexedDB. **Todo vive en el equipo**: no hay servidor.
- Pasos de una visita: Datos → NOMs (Cuestionario 1) → PIPC → Incendio → Extintores → Señalética → Fotos → Diagnóstico. Además: vista **Control** de entregables por NOM.
- Funciones clave en `index.html`: `calc()` (riesgo, NOMs aplicables, extintores NOM-002 y municipio), `faltantes()`, `vDiag()`, `exportBackup()/importBackup()`, `syncSheets()`.
- **Respaldo**: «Exportar respaldo» descarga `respaldo_diagnostico_AAAA-MM-DD.json` (visitas + fotos en base64). «Importar» reemplaza la visita con el mismo `id`. Es el único medio para pasar visitas entre equipos o personas.
- **PDF**: `window.print()`; el usuario elige «Guardar como PDF». No incluye fotos.
- **Google Sheets**: POST `no-cors` con el resumen (16 columnas, sin fotos) a la URL `/exec` que el usuario guarda en la app. Actualiza la fila si el `id` ya existe.

## Estado (noviembre 2026)

Hecho: captura completa, diagnóstico automático, control de entregables, fotos, exportar/importar respaldo, PDF, uso sin internet, envío a Google Sheets (lado app).

Pendiente:
1. **Google Sheets**: falta que Pablo cree la hoja, pegue `Codigo.gs`, implemente como aplicación web y guarde el enlace. Acompañarlo paso a paso.
2. **Revisar captura de ALO Anuncios Luminosos (26-11-2026)**: el campo «colindancias» trae el RFC (¿etiqueta poco clara?); dos alturas distintas (datos 7 m, municipal 9 m); el respaldo no trae fotos. Confirmar con Pablo si son errores de captura o de diseño del formulario.
3. Ideas no aprobadas aún (consultar antes): PDF con fotos; sincronización entre equipos sin respaldo manual.

## Reglas de trabajo con Pablo

1. **Normatividad**: nunca inventar. Todo requisito con su norma y numeral, verificado en el texto oficial. Primero lo que exige la norma; después, separado, «Sugerencia: …».
2. Lo que sea **criterio** (preguntas nuevas, cálculos, umbrales, textos normativos) se le **consulta antes** de meterlo en la app.
3. Explica las decisiones antes de ejecutarlas; respuestas concisas.
4. Prueba cada cambio en navegador (Playwright) antes de subirlo: sin errores de consola, celular a 390 px sin scroll horizontal, y que un respaldo exportado se pueda importar.
5. Nunca borres ni cambies el formato de los datos guardados (`localStorage`, IndexedDB, respaldo `.json`) sin una migración que conserve las visitas existentes.
6. Al terminar: commit en español, push a `main`, y dile a Pablo que recargue con **Ctrl + F5** (o que cierre y abra la app en el celular).
