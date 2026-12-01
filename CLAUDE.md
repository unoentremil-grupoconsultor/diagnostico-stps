# App de diagnóstico STPS y Protección Civil — estado e instrucciones

App web de 1 ENTRE 1000 Grupo Consultor para levantar en campo (celular o computadora) el diagnóstico de cumplimiento STPS y Protección Civil de un centro de trabajo, y obtener el diagnóstico preliminar al terminar.

- **Publicada en:** https://unoentremil-grupoconsultor.github.io/diagnostico-stps/ (GitHub Pages, rama `main`, carpeta raíz).
- **Dueño:** Pablo H. Carvajal Saucedo (Director General). No es programador: explícale en lenguaje sencillo, paso a paso, diciendo **dónde está cada botón en pantalla** (qué ventana, qué esquina, qué texto exacto), y dile qué cambia para él antes de hacerlo.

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

## Reglamento municipal según municipio (fase 1, 30-11-2026)

- «Municipio del domicilio» es una lista de los 10 municipios de Colima (`MUNICIPIOS`). Se guarda como texto, igual que antes; `munNombre()` reconoce lo capturado antes (sin acentos, «La Villa», «…, Colima»). Si no lo reconoce, lo muestra «(capturado; elige de la lista)» sin borrarlo.
- Catálogo `REGL` solo con reglamentos verificados en su texto oficial. `calc().munModo`:
  - `tabla` (Colima): Tabla 1 art. 51; extintores arts. 52 a 54 (son obligatorios en Colima: Pablo decidió mostrarlos con su numeral; la tarjeta principal usa la NOM-002); simulacros art. 47; multa art. 82.
  - `referencia` (Villa de Álvarez, P.O. núm. 72, supl. 5, 22-10-2022): no tiene clasificación de riesgo; por decisión de Pablo se muestra la Tabla 1 de Colima como **referencia (criterio del consultor)**, que en documentos para la autoridad va en Anexo. Extintores: art. 60 BIS fr. I dice «20 metros» sin unidad → se aplica la NOM-002, por verificar con la Dirección de PC. Simulacros art. 27 b (2 al año). Multa art. 70 fr. III (20 a 500 UMA).
  - `nocargado` (otros 8 municipios) y `sin` (no elegido): «Por verificar»; nunca se usa la tabla de otro municipio.
- Entregables del PIPC: los renglones 12 (simulacros) y 14 (trámite) cambian de texto según municipio (`entList`); los índices no cambian, así que las marcas guardadas se conservan.
- **Fase 2 (30-11-2026), Villa de Álvarez art. 60 BIS** (aprobada por Pablo): bloque `vVda()` en el paso PIPC, solo si el municipio es Villa de Álvarez. Respuestas en `visita.vda` (campo nuevo, opcional: las visitas antiguas sin él funcionan). `VDA_REQ` = requisitos fr. II a XII; cada uno cuenta en el % solo si su condición se cumple (plaza de más de 10 locales, tuberías a la vista, gas LP de 30 kg, giro hotel/centro comercial/motel/rehabilitación, alberca, alberca para más de 50 personas o de 25 m o más, más de 250 fijos o 500 flotantes o riesgo alto de paro cardiaco). Fr. I se cubre con la NOM-002. Gas LP: por decisión de Pablo siempre se muestra la sugerencia de sujetar todos los cilindros; si no hay de 30 kg y no están sujetos, sale en «Sugerencias (no son obligación)», no en pendientes ni en Sheets. Diagnóstico: tarjeta «Reglamento VdA · 60 BIS» con %, y cada «No» en Pendientes y en Google Sheets.
## Verificación contra la normatividad oficial (inició 30-11-2026)

- **Bloque 1 hecho: NOM-002** (texto DOF 09-12-2010). 47 de 52 puntos coincidían. Corregido: 7.15 d) (40 m o evacuación en 3 min), 7.16 c) (puertas en el sentido del flujo; «hacia afuera» es del Reglamento de Colima art. 67), Tabla 1 con clase K 10 m. Agregado (aprobado por Pablo): 7.9 elevadores con N/A (guardado en `n002[27]`, mostrado después de 7.8 con `N002_ORDEN`); A.1.3 c) campo `datos.trabFuera` (se restan del mobiliario) y `inc.mobReal` opcional (cantidad real), con tabla de desglose; 7.17 e) pregunta `inc.supresion`: solo **nota** de que se permite la mitad, la cifra mostrada sigue completa (decisión de Pablo).
- **Nota de Ferretería Lugo, verificada y programada**: NOM-022 (2.1) se activa con la pregunta 7 y con gases o líquidos inflamables > 0 o pirofóricos = Sí; los combustibles no la activan. NOM-035 (numeral 2 a/b/c) y NOM-030 (4.4 / 4.4.1) muestran su alcance según `datos.trab` (`alcance()`); los entregables que no aplican salen como «No aplica» y no cuentan (tercer elemento `"na"` en `entList`).
- Diagnóstico: las secciones debajo de «Avance por NOM» (multas, extintores, datos por completar, pendientes, sugerencias) son plegables (`details.fold`, cerradas por defecto, estado en `FOLD`); al imprimir/PDF se abren todas y luego vuelven a su estado (petición de Pablo).
- **Bloque 2 hecho: NOM-026 y NOM-003-SSPC** (36 de 38 coincidían; obligaciones 4 = 5.1-5.4; «programa» de mantenimiento confirmado por 11.2.1.2). Cambios aprobados: «Botiquín» → «Primeros auxilios (botiquín)» (NOM-003); «Prohibido el uso de celular (sugerencia)» (ninguna norma la establece); `SEN_FUND` = fundamento de cada señal en un plegable bajo la tabla; NOM-026 8.2.2 agregado (guardado en `n026[13]`, mostrado antes de 8.2.3 con `N026_ORDEN`); señal «No utilizar el elevador en caso de sismo o incendio» (`SEN[21]`) solo visible y contada si `datos.elevador === "si"` (pregunta en Señalética, `senVis`). Regla de Pablo: agregar solo lo que la ley exige y tiene especificación; si no hay especificación, va como nota de sugerencia. Pendiente a vigilar: PROY-NOM-003-SSPC-2026 en consulta (DOF 25-09-2026).
- **Bloque 3 hecho: detección de NOMs** (numeral 2 de cada NOM). 24 de 30 coincidían (las 7 base aplican a todo centro de trabajo). Cambios aprobados en `Q1` (solo texto y nota; índices iguales): P2 racks solo con maquinaria (NOM-006 1, 2 y 4.17; a mano no aplica, caso Ferretería Lugo); P3 patín manual «por verificar»; P4 ≥ 3 kg y más de una vez al día (NOM-036-1 2 y 2.1); P11 sin cilindros portátiles ni gas LP (NOM-020 2.2 g/j); P14 solo mantenimiento eléctrico por personal propio (NOM-029 2); P19 «¿requiere EPP?» con nota «Cuándo aplica» (NOM-017 5.1, 5.2, 5.5); P21 exclusiones NOM-028 2.3; P23 cita LFT 330-A. NOM de sector (003, 007, 008, 012, 013, 016, 023, 031, 032) fuera por ahora (decisión de Pablo); futuro apartado minero, revisar también 012 y 013.
- **Bloque 4 hecho: obligaciones y multas.** 25 de 26 NOM coincidían con su capítulo «Obligaciones del patrón» (010 y 018 cap. 6; 030 cap. 4). NOM-028: 19 obligaciones (5.1-5.19; antes `null`). Multas verificadas: LFT art. 994 fr. V (250-5,000 UMA), art. 992 (por trabajador afectado, doble en reincidencia en 2 años), Colima art. 82 fr. I y IV, VdA art. 70 fr. III. Tabla de multas con columnas Mínimo (×250 UMA) y Máximo (×5,000 UMA) por obligación y nota de que no se multiplica por trabajador (`calc().min`/`max`; se quitó `base`, que no se usaba).
- **UMA:** `UMA = 117.31` (DOF 09-01-2026, vigente desde 01-02-2026). Cambia cada 1 de febrero: actualizarla en enero de 2027 cuando el INEGI la publique (y el texto «vigente desde…» de la nota de multas).
- **Bloque 5 hecho: PIPC** (Ley PC Colima reforma 15-11-2025, Regl. Colima, Regl. VdA, LGPC). 22 de 34 coincidían. **Simulacros:** Ley PC Col. art. 106 = 4 al año para centros laborales; art. 106 Bis = fechas e hipótesis (21 ene sismo, 6 may inundación/tsunami/huracán, 12 jul erupción volcánica o incendio, 19 sep sismo); aplica en todo el estado (VdA 27 b pide 2, se muestra que la ley pide 4). `pcCfg(i, pcCtx(c))` da la nota de cada pregunta y si **cuenta** en el % según riesgo municipal (Colima arts. 52-54) y riesgo de incendio NOM-002 (5.6 brigadas, 5.10 detección, alarma y sistemas fijos en alto, 7.15 c lámparas). `PC` creció a 22: [20] lámparas, [21] alarma (separadas de la antigua [17], que ahora es solo detectores); `PC_ORDEN` las muestra después de detectores. `PC_AVISO` [10] dictamen de gas, [11] licencia, [12] permisos, [13] póliza = «posible solicitud», no cuentan, salen en «Sugerencias y posibles solicitudes» (decisión de Pablo). Dictámenes estructural y eléctrico sí cuentan (Ley 95 IV; la autoridad los pidió verbalmente). VdA: botiquín y sistema hidráulico se evalúan en el bloque 60 BIS (no cuentan en el PIPC). Pendiente 4 resuelto.
- **Bloque 6, parte 1 hecha (01-12-2026): entregables existentes** (`ENT`, 13 NOM sin PIPC). 53 de 56 coincidían. Ajustados: 018 → 6.3 (HDS), 025 → 5.4/5.7 (informe y reporte), 026 5.4 = ubicación de señales (plano = herramienta del consultor, sugerencia). Agregados al final de cada lista (índices intactos) 21 documentos que la norma exige: 001 5.3; 002 5.9; 005 5.3, 5.6, 5.8, 5.11-5.15; 018 6.1, 6.8; 019 5.4-5.6, 5.12 a; 022 5.5; 025 5.9; 030 4.6, 4.7; 035 5.8 (no aplica con 15 o menos, `entList`). Total 77. Solo documentos; «informar» o «supervisar» no se listan.
- **Bloque 6, parte 2 hecha (01-12-2026):** listas nuevas en `ENT` para 004 (4), 009 (9), 010 (6), 011 (3), 015 (4), 020 (11), 024 (3), 027 (10), 028 (12), 029 (11), 033 (9), 034 (4), 037 (7) = 93, solo documentos que exige cada NOM con su numeral. Total 26 NOM = 170 entregables + 14 del PIPC. **Verificación contra la normatividad terminada (bloques 1 a 6).**
- **Formatos sugeridos (criterio del consultor, aprobado por Pablo):** `FMT` (18 formatos con nombre genérico) y `FMT_NOM` (formato → numeral que respalda, por NOM y PIPC). `fmtFold(k)` = plegable «Formatos sugeridos» al final de cada tarjeta de entregables; en `vControl()` plegable «Formatos a preparar para este cliente» con cada formato una sola vez y las normas que lo usan. No cuentan en ningún %, no van en el diagnóstico ni en Sheets. DC-3: fundamento fuera de estas NOM, por verificar.
- Siguiente: fase B, cuestionarios de las NOM «En desarrollo», NOM por NOM con Pablo.

- Sólidos combustibles se capturan sin mobiliario; el mobiliario se suma aparte a 60 kg por trabajador (NOM-002, A.1.3 c) con desglose visible.

## Estado (noviembre 2026)

Hecho: captura completa, diagnóstico automático, control de entregables, fotos, exportar/importar respaldo, PDF, uso sin internet, envío a Google Sheets (configurado y probado el 30-11-2026: hoja «Diagnóstico 1 ENTRE 1000», pestaña «Visitas», cuenta unoentremil.grupoconsultor@gmail.com; el enlace `/exec` no se guarda en el repositorio).

Pendiente:
1. **Revisar captura de ALO Anuncios Luminosos (26-11-2026)**: el campo «colindancias» trae el RFC (¿etiqueta poco clara?); dos alturas distintas (datos 7 m, municipal 9 m); el respaldo no trae fotos; en Sheets salió extintores NOM = 3 contra municipio = 65 y 222 obligaciones (revisar superficie capturada). Confirmar con Pablo si son errores de captura o de diseño del formulario.
2. **Otros municipios**: cargar su reglamento cuando haya clientes ahí, verificado en el texto oficial.
3. **Verificar la app contra la normatividad oficial** (siguiente paso). Los textos oficiales ya están en la computadora de Pablo (30-11-2026, 41 PDF con texto, revisados): `PIPC Y NORMATIVIDAD\01. DOCUMENTOS\Normatividad\` con subcarpetas `STPS` (26 NOM + modificaciones de NOM-025 y NOM-028), `PC Y EXTINTORES` (NOM-003-SSPC, NOM-008-SSPC, NOM-154-SCFI), `LEYES Y REGLAMENTOS FEDERALES` (LFT reforma DOF 14-05-2026, RFSST, LGPC, Reglamento LGPC) y `ESTATAL` (Ley PC Colima reforma 15-11-2025; reglamentos de Colima —usar «texto actualizado», 26-05-2018—, Villa de Álvarez, Tecomán y Armería). Pedir acceso a la carpeta con device_request_folder_access. Ya verificado: Colima arts. 52, 53 y 54 coinciden con el cálculo de extintores de la app.
4. ~~Preguntas generales del PIPC con requisitos de Colima~~: resuelto en el bloque 5.
5. Ideas no aprobadas aún (consultar antes): PDF con fotos; sincronización entre equipos sin respaldo manual.

## Reglas de trabajo con Pablo

1. **Normatividad**: nunca inventar. Todo requisito con su norma y numeral, verificado en el texto oficial. Primero lo que exige la norma; después, separado, «Sugerencia: …».
2. Lo que sea **criterio** (preguntas nuevas, cálculos, umbrales, textos normativos) se le **consulta antes** de meterlo en la app.
3. Explica las decisiones antes de ejecutarlas; respuestas concisas.
4. Prueba cada cambio en navegador (Playwright) antes de subirlo: sin errores de consola, celular a 390 px sin scroll horizontal, y que un respaldo exportado se pueda importar.
5. Nunca borres ni cambies el formato de los datos guardados (`localStorage`, IndexedDB, respaldo `.json`) sin una migración que conserve las visitas existentes.
6. Al terminar: commit en español, push a `main`, y dile a Pablo que recargue con **Ctrl + F5** (o que cierre y abra la app en el celular).
