---
titulo: "T01 Inteligencia Empresarial"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 38 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/38-t01-inteligencia-empresarial.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# T01 Inteligencia Empresarial

*En la reunión de enero de 2027, tres áreas de Fibra Ejemplo dicen cuántos clientes tienen: 101.300, 98.700 y 100.000. Las tres cuentas están bien hechas y las tres responden preguntas distintas. Lorenzo Gil, el jefe de datos, hace una propuesta modesta: que cada indicador del contrato de resultados tenga una sola definición, un dueño del dato, una hora de publicación y un estado honesto, «desconocido», cuando no se pueda calcular. Este capítulo es el expediente completo de T01, el sistema que convierte datos en evidencia para los demás: su contrato, su modelo causal, el modelo de riesgo de baja que alimenta a I02, el estado en diciembre de 2027 y la lista de implantación. Harás tres laboratorios (el tercero, la lista de implantación) y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/38-t01-inteligencia-empresarial.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

Este capítulo es un expediente: los documentos que describen un sistema de Fibra Ejemplo de punta a punta. Fibra Ejemplo es un operador ficticio, la historia ocurre entre enero de 2027 y marzo de 2028 (hoy es el 20 de diciembre de 2026) y todas las cifras son ilustrativas. Lo que sigue es una **propuesta**, no una norma: el modelo de 35 sistemas, la ficha de 12 componentes, los 13 documentos y las 8 etapas son una forma de organizar un telco por resultados ([capítulo 9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html) y [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html)). El [capítulo 17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html) explica cómo recorrer un expediente.

## La idea con una analogía, y qué no es este sistema

> **Imagínalo así.** Un hospital tiene un laboratorio clínico. No cura a nadie: lo hacen los médicos. Pero si el laboratorio informa tres valores de glucosa distintos para el mismo paciente según el turno, ningún tratamiento es confiable. Un buen laboratorio mide siempre con el mismo método, entrega a la hora acordada y, cuando la muestra no alcanza, escribe «muestra insuficiente» en lugar de inventar un número.

**T01 Inteligencia Empresarial** es el laboratorio de Fibra Ejemplo. Un **sistema orientado a resultados** (*outcome-oriented system*) es un conjunto de personas, agentes de inteligencia artificial (IA), reglas, datos y tecnología organizado para producir un **resultado** (*outcome*): un cambio verificable, no una lista de **actividades** (*activities*) ni de **entregables** (*outputs*). El resultado de T01 es que los indicadores que usan los demás sistemas lleguen a tiempo, conciliados y con la definición oficial, y que las personas decidan con evidencia. T01 es un **sistema habilitador**: presta una capacidad a otros y no produce ingresos ni ahorros propios.

Qué **no** es T01 (el capítulo [6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html) da más detalle):

- **No es un departamento.** Lorenzo Gil dirige el equipo de datos, pero el sistema incluye a analistas de otros sistemas, a ingeniería de T09 y a los dueños del dato de cada área.
- **No es un software.** La plataforma de datos y el BI (*Business Intelligence*, inteligencia de negocio) son herramientas del sistema. El software de un telco se explica en [«Arquitectura de los sistemas de un telco»](https://aaramirez.github.io/arquitectura-de-sistemas-telco/).
- **No es una lista de tareas.** «Hacer 40 informes» es una actividad; T01 se mide por indicadores confiables.
- **No decide por los dueños.** Informa, pronostica y explica; elegir qué hacer es del dueño. Un modelo que dice quién se irá no decide a quién llamar.
- **No es T09 ni T03.** T09 mantiene las fuentes y la plataforma; T03, la plataforma de agentes. T01 convierte los datos en evidencia y construye los modelos que algunos agentes ejecutan.

## Ficha ejecutiva

La ficha ejecutiva (`FAS_EXEC`) cabe en una página: lo que lee un directivo antes del detalle.

| Elemento | En T01 |
|---|---|
| Propósito | Que una cifra signifique lo mismo para todos: una definición por indicador, datos a tiempo y análisis que separen una causa de una coincidencia. |
| Resultado | Indicadores principales de los contratos publicados a tiempo, conciliados y con la definición oficial. |
| Línea base | Diciembre de 2026: 5 de los 12 indicadores del reporte mensual de la dirección llegaban así (42 %). |
| Meta | Al menos 95 % cada mes. |
| Real en diciembre de 2027 | 23 de 24 indicadores (95,8 %). Septiembre: 19 de 21 (90,5 %). |
| Decisión pendiente | `DEC-T01-005`: separar «precio» y «competencia» en las causas de baja del CRM. |
| Dueño | Lorenzo Gil, jefe de datos y analítica. |
| Límites | Ningún indicador sin dueño del dato; dato faltante es «desconocido», nunca verde; datos personales solo en la capa restringida; ningún modelo como causa sin comparación. |
| Estado | Etapa 7 cerrada («bajo control»). Falta la 8: aprender de lo medido y revisar con D05. |

La brecha de la línea base es de 53 puntos porcentuales (**pp**, *percentage points*: la resta de dos porcentajes; 95 − 42). Se cerró sin comprar nada espectacular: una definición por indicador, cuatro fuentes con pruebas de calidad y una publicación diaria a la misma hora.

## Identidad y límites

T01 existe para que quien calcula una cifra, quien la lee y quien decide con ella le den el mismo significado. Queda **dentro**: el diccionario de indicadores; el cálculo de los indicadores de los contratos; los tableros y las alertas; los pronósticos; los modelos (como el riesgo de baja); y el diagnóstico y los experimentos que separan una causa de una coincidencia. Queda **fuera**: capturar y mover los datos desde el **BSS** (*Business Support Systems*, sistemas de apoyo al negocio: facturación y clientes), el **CRM** (*Customer Relationship Management*, gestión de la relación con clientes), el **OSS** (*Operations Support Systems*, sistemas de apoyo a la operación de la red) y el **ERP** (*Enterprise Resource Planning*, planificación de recursos empresariales: finanzas) (es de [T09](https://aaramirez.github.io/telco-red-de-sistemas/46-t09-tecnologia-y-datos.html)); la plataforma de agentes y su control (es de [T03](https://aaramirez.github.io/telco-red-de-sistemas/40-t03-ia-y-automatizacion.html)); el libro mayor (es de [T10](https://aaramirez.github.io/telco-red-de-sistemas/47-t10-finanzas-y-tesoreria.html)); y toda decisión sobre clientes, precios o red.

Sus **vecinos** son cuatro: recibe **R053** (*datos confiables*) de T09 y entrega **R034** (*analítica y pronósticos*) a [S02](https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html), **R035** (*analítica de costos*) a [S03](https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html) y **R036** (*inteligencia de abandono*) a [I02](https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html). Las cuatro son de habilitación.

*Diagrama: **Los vecinos de T01.** El sistema está al centro. A la izquierda llega R053, datos confiables, de T09 Tecnología y datos. A la derecha salen R034 (analítica y pronósticos) a S02, R035 (analítica de costos) a S03 y R036 (inteligencia de abandono) a I02. Las cuatro flechas son naranjas, el color de la habilitación, y cada una lleva su identificador, que es también el del contrato de interfaz (`CI-R053`, `CI-R034`, `CI-R035` y `CI-R036`).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/38-t01-inteligencia-empresarial.html#38-diagrama-1))

## Contrato de resultados

El **contrato de resultados** (*outcome contract*) dice qué lograr, cómo se mide y dentro de qué **límites** (*guardrails*), con un solo **dueño del resultado** (*outcome owner*). Cada indicador lleva un identificador que empieza por **KPI** (*Key Performance Indicator*, indicador clave de desempeño). Su forma completa está en el curso [«Gestión por resultados con IA»](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html); aquí va el de T01 (`OUTCOMES.md`, `CR-T01 v1`).

| Campo | Contenido |
|---|---|
| Indicador principal | `KPI.T01.INDICADORES_CONFIABLES`: porcentaje de los indicadores principales de los contratos que se publican a tiempo, conciliados con su fuente y con la definición oficial vigente. |
| Fórmula | Indicadores que cumplen las tres condiciones en el mes ÷ indicadores principales de los sistemas con la etapa 4 cerrada o más. |
| Universo | Un indicador principal por contrato de resultados; los límites y los secundarios se miden aparte. En diciembre de 2027, 24 sistemas. |
| Fuente | El registro **ESM** (*Enterprise System Management*, gestión de sistemas empresariales: las prácticas de este caso; su plataforma es el [capítulo 55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html)), que guarda cada contrato, y el registro de publicación de la plataforma de datos. |
| Frecuencia | Mensual, con el cierre del día 8 hábil. |
| **Línea base** (*baseline*) | Diciembre de 2026: 5 de 12 (42 %). |
| **Meta** (*target*) | 95 % o más cada mes. |
| Umbrales | Verde de 95 % en adelante; ámbar de 90 % a menos de 95 %; rojo por debajo de 90 %. |
| Límites | 1) Ningún indicador sin dueño del dato ni fuente. 2) Si falta un dato, el indicador es «desconocido». 3) Datos personales solo en la capa restringida; el tablero del comité no muestra clientes individuales. 4) Ningún resultado de un modelo se presenta como causa sin comparación. |

El indicador es **rezagado** (*lagging indicator*): confirma lo que ya pasó. Sus **adelantados** (*leading indicators*) son la publicación del **churn** diario (*churn*, tasa de abandono: clientes que se dan de baja) antes de las 6:00 y la proporción de fuentes cargadas antes de las 4:00. Los pronósticos tienen el suyo, `KPI.T01.ERROR_PRONOSTICO_BAJAS`: el error medio del pronóstico de bajas hecho el día 10, con meta de 8 % o menos (de abril a diciembre de 2027, 6,2 %).

T01 cuida una distinción: el **MRR** (*Monthly Recurring Revenue*, ingreso recurrente mensual) es el stock al cierre del mes, con impuesto; el **ingreso reconocido** es el contable, sin impuesto. Publica ambos uno al lado del otro hasta que la dirección decida cuál es «el ingreso» de la meta del +5 % (`DEC-D01-001`, de D01).

## Modelo causal

El **modelo causal** (*causal model*) dice qué factores producen el resultado, con qué signo y con cuánta demora. Cada factor es una **palanca** (*lever*) si T01 puede moverlo, o un dato del entorno.

*Diagrama: **El modelo causal de T01.** Seis factores a la izquierda con su signo y su rezago: datos a tiempo (positivo, de 0 a 1 día), semántica de métricas (positivo, inmediato), cobertura con dueño (positivo, de 1 a 3 meses), analítica y modelos (positivo, de 2 a 6 semanas), adopción en decisiones (positivo, de 1 a 3 meses) y sesgos y falsas causas (negativo, variable, en naranja). Todos llegan a la caja central, indicadores confiables, de donde sale el resultado, decisiones con evidencia.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/38-t01-inteligencia-empresarial.html#38-diagrama-2))

| Factor | Signo | Rezago | Grado de control | Evidencia |
|---|---|---|---|---|
| Datos a tiempo (las cuatro fuentes cargadas antes de las 4:00) | + | 0 a 1 día | Influenciable: depende de T09 | 11 días con carga tardía en 2027; ese día el churn salió «desconocido» |
| Semántica de métricas (una definición por indicador) | + | Inmediato | Directo | Tres cifras de clientes en diciembre de 2026 y una reunión mensual que se iba en conciliar |
| Cobertura (indicadores con dueño de dato, fuente y fórmula) | + | 1 a 3 meses | Directo | De 5 de 12 (42 %) a 23 de 24 (95,8 %) |
| Analítica y modelos | + | 2 a 6 semanas | Directo | La lista del 24 % captura el 51 % de las bajas a 90 días, contra el 24 % que capturaría el azar |
| Adopción (se usan para decidir) | + | 1 a 3 meses | Influenciable | Los comités citan un indicador de T01 en casi todas las decisiones; falta medirlo con rigor |
| Sesgos y falsas causas | − | Variable | Influenciable: se vigilan | El modelo subestimaba a los clientes con menos de 90 días (11 % de la base) |

Hay una **laguna** declarada: la adopción se observa pero no se compara. Sin saber qué habría decidido un comité sin el tablero, T01 afirma que sus indicadores se usan, no que las decisiones mejoraron. La **correlación** (dos cosas que se mueven juntas) no es **causalidad** (una produce la otra): es un límite del contrato.

## Intervenciones y modo de operación

Una **intervención** (*intervention*) es un mecanismo de acción con disparador, costo, efecto esperado y forma de revertirlo. T01 tiene cuatro.

| ID | Intervención | Disparador | Costo | Efecto esperado | Criterio de reversión |
|---|---|---|---|---|---|
| `INT-T01-01` | Construir modelos y pronósticos (riesgo de baja, bajas del mes) | Un sistema necesita predecir y hay historia con resultado conocido | US$11.000 una vez por modelo y US$1.500 al mes de mantenimiento | Lista que captura el 51 % de las bajas en el 24 % de los clientes | Captura bajo 45 % dos semanas seguidas: versión anterior |
| `INT-T01-02` | Tableros por sistema con una plantilla común | El contrato llega a la etapa 4 | US$1.400 cada uno (una semana de una persona) | El dueño ve la brecha sin armar un informe (de 120 a 30 horas al mes) | Un tablero que nadie abre en 60 días se retira |
| `INT-T01-03` | Alertas con su decisión | Un indicador con umbral y una persona que decide | US$700 cada una | Aviso antes del cierre | Más del 30 % de falsas: se rediseña |
| `INT-T01-04` | Diagnóstico y experimentos | Un dueño pregunta «¿por qué?» o «¿funcionó?» | US$4.200 (tres semanas de un analista) | Separar una causa de una coincidencia | No aplica: solo evalúa |

El **modo de operación** es *normal* (carga, pruebas y publicación diarias) o de *alerta*: si una fuente falla, el indicador sale «desconocido» y se avisa a T09; si un modelo se desvía, se congela.

> **Laboratorio interactivo: El modelo de riesgo de baja**
>
> Mueve el tamaño de la lista de riesgo alto y cuántos de la lista se tratan. Mira cuántas bajas captura el modelo, cuántas son falsas alarmas y cuánto cuesta cada baja evitada contra el límite de US$252 de I02. Prueba «El piloto de 2027», «Solo los más seguros» y «Llamar a muchos».
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/38-t01-inteligencia-empresarial.html#38-lab-1

*Diagrama: **El camino diario del dato.** Arriba, de izquierda a derecha: las fuentes (BSS, CRM, OSS y ERP), la carga antes de las 4:00 (T09, R053), las pruebas de calidad y el diccionario de definiciones. Abajo, de derecha a izquierda: el churn diario antes de las 6:00 (R036), los tableros y alertas, y las personas y agentes que deciden. Si una prueba falla, el indicador sale «desconocido» y se avisa a T09; el tablero no se pinta de verde.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/38-t01-inteligencia-empresarial.html#38-diagrama-3))

> **En Fibra Ejemplo.** En la semana 2 de enero de 2027, I02 necesita saber cuántas bajas hubo, por qué y cuántos clientes tienen riesgo alto. El BSS dice 100.000 clientes; el CRM, 101.300. T01 no elige la más conveniente: el martes 12 de enero, con Alicia Ferrán, escribe la definición («cliente activo es el que tiene servicio activo a las 0:00 del primer día del mes») y la deja en el diccionario (`DEC-T01-001`). Desde el lunes 25, el churn de ayer está en el tablero antes de las 6:00, y nadie vuelve a empezar una reunión discutiendo qué cifra es la buena.

*Diagrama: **Tres cifras de clientes, una definición.** A la izquierda, tres filas: el CRM cuenta 101.300 (cuentas con contrato vigente, con 1.300 suspendidas por mora), la red cuenta 98.700 (equipos de cliente con tráfico en los últimos 30 días) y el BSS cuenta 100.000 (servicio activo y facturable). Con 1.500 bajas, el churn sería 1,48 %, 1,52 % o 1,50 % según la cifra. A la derecha, en naranja las dos que se reconcilian y en verde la oficial: cliente activo es el que tiene servicio activo a las 0:00 del primer día del mes (`DEC-T01-001`), 100.000.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/38-t01-inteligencia-empresarial.html#38-diagrama-4))

## Capacidades

Una **capacidad** (*capability*) es lo que el sistema necesita saber o poder hacer, sin importar quién lo haga; se parte de las intervenciones, no de los cargos.

| Capacidad | Tipo | Existe | Falta | Quién la presta |
|---|---|---|---|---|
| Mantener las definiciones únicas | Humana | Lorenzo Gil y la analista de calidad | Un segundo suplente | T01 |
| Cargar y probar las cuatro fuentes | Datos y tecnología | Plataforma de datos desde febrero | Carga antes de las 4:00 el 99 % de los días (hoy 97 %) | T09 (R053) |
| Modelos de riesgo y de pronóstico | Datos y agentes | Versión 2 del modelo de riesgo | Modelo de pronóstico de MRR | T01 y T03 |
| Evaluar un efecto con una comparación | Humana | Victoria y la célula | Plantilla de evaluación reutilizable | T01 con T08 |
| Tableros con plantilla | Tecnología | BI con la plantilla común | Control de acceso por rol afinado | T01 y G06 |
| Explicar un resultado a un no técnico | Humana | Poca: dos personas | Formación | T02 |

## Roles

El **dueño del resultado** es una persona; los demás participan con una dedicación acordada.

| Persona o agente | Rol en T01 | Dedicación |
|---|---|---|
| Lorenzo Gil | Dueño del resultado | 50 % (el resto es la jefatura del área) |
| Bruno Cárdenas y otro ingeniero | Ingeniería de datos: carga, diccionario y churn diario | 100 % cada uno |
| Lucrecia Ibarra y media persona más | Ciencia de datos: modelos y pronósticos | 150 % en total |
| Hernán Páez | Calidad de datos y pruebas | 100 % |
| Victoria Solís | Líder de la célula de evaluación; analista del núcleo de I02 | 100 % a I02 |
| Teodoro Bravo, Rocío Mena y un tercer analista | Evaluación y análisis para los otros ocho sistemas, y los tableros de T01 | 42 % a otros sistemas y 43 % a T01 (85 %, el tope), cada uno |
| `ag-t01-observador` | Agente observador: carga y calidad de las fuentes | Continuo |
| `ag-t01-analista` | Agente analista: explica por qué difieren dos cifras | Bajo demanda |
| `ag-t01-evaluador` | Agente evaluador: deriva y captura del modelo | Semanal |

Un hallazgo se vuelve decisión. Los expedientes piden «un analista de T01» y casi todos escribieron el mismo nombre. En agosto de 2027, al cruzar las asignaciones, T02 vio que las dedicaciones de Victoria Solís sumaban **225 %**: 100 % en I02 y entre 10 % y 20 % en otros ocho sistemas (el detalle está en el capítulo [39](https://aaramirez.github.io/telco-red-de-sistemas/39-t02-desarrollo-del-talento.html)). Son 90 horas semanales de 40: una demanda de **2,25 personas de tiempo completo** escrita con un solo nombre. La decisión `DEC-T01-003` (lunes 13 de septiembre de 2027) crea la **célula de evaluación**: cuatro analistas (Victoria, Teodoro Bravo y Rocío Mena, reasignados de la producción manual de informes, y un tercero contratado en noviembre por US$6.000 al mes). Victoria sigue al 100 % en I02, su lugar en el núcleo; los otros 125 puntos los toman los otros tres con 42 % cada uno, y a cada uno le quedan 43 % para T01: 85 % en total. Ese 85 % es el tope sostenible que T02 propuso en esos días y aprobó después (`DEC-T02-002`, 12 de octubre; D03 lo ratificó el 19). El 56 % que se menciona en otros capítulos es otra cosa: la demanda media de evaluación, 225 ÷ 4. El tope se aplica a quien trabaja en dos o más sistemas; Victoria, al 100 % en un solo sistema, no lo rompe. Un nombre en un expediente es una persona, no un número ilimitado de horas: cada tabla de roles se lee como «el analista que T01 asigna».

Los agentes de IA **no son sistemas**: son roles de T01. Pasaron por **modo sombra** (*shadow mode*: calculan y muestran, pero no actúan): `ag-t01-observador` marca «desconocido» solo (nivel automático), `ag-t01-analista` recomienda y `ag-t01-evaluador` sigue en sombra.

## Interfaces

Una **interfaz** (*interface*) es el punto donde un sistema le da algo a otro. Su **contrato de interfaz** (*interface contract*) escribe qué se entrega, con qué calidad, cuándo y quién responde en cada extremo, a veces con un **acuerdo de nivel de servicio** (*SLA, Service Level Agreement*). Las de T01 son las del registro:

| Relación | Con | Tipo | Qué fluye | Contrato |
|---|---|---|---|---|
| `R053` | T09 → T01 | Habilitación | Datos confiables | `CI-R053`: las cuatro fuentes cargadas antes de las 4:00, con prueba de frescura; disponibilidad de 99,5 % |
| `R034` | T01 → S02 | Habilitación | Analítica y pronósticos | `CI-R034`: cierre de datos el día 3 hábil y pronóstico de MRR y de bajas el día 10; error informado cada mes |
| `R035` | T01 → S03 | Habilitación | Analítica de costos | `CI-R035`: costo por línea de cuentas el día 6 hábil (preliminar) y conciliado el día 8, sin doble conteo con S01 |
| `R036` | T01 → I02 | Habilitación | Inteligencia de abandono | `CI-R036`: riesgo por cliente cada día antes de las 6:00, con la explicación de las tres causas probables |

El contrato más exigente es `CI-R036`: la lista de I02 se arma el lunes, y un día sin dato rompe la cadena. `CI-R053` dice cuándo debe llegar el dato; `CI-R036`, qué hace T01 si no llega: publica «desconocido» y la última lista buena con su fecha. Un desacuerdo sobre una cifra sube a [D04](https://aaramirez.github.io/telco-red-de-sistemas/51-d04-coordinacion-y-conflictos.html) los lunes a las 9:00.

## Recursos

| Recurso | Demanda | Capacidad | Costo mensual |
|---|---|---|---|
| Personas | 9,0 **FTE** (*Full-Time Equivalent*, equivalente a tiempo completo; 0,5 + 2,0 + 1,5 + 1,0 + 4,0) | Equipo de datos y la célula | US$54.000 (9,0 × US$6.000 de costo cargado); ya está en la nómina, salvo una persona contratada en noviembre (US$6.000) |
| Agentes | Tres roles, uso diario | Cuota de la plataforma de agentes | US$900 |
| Plataforma de datos y BI | Cuatro fuentes y 24 tableros | Nube y licencias | US$8.400; está dentro de los US$60.000 mensuales del programa de implantación y no se cuenta dos veces |
| **Total OPEX** (*operating expenditure*, gasto operativo) |  |  | **US$63.300** |
| **CAPEX** (*capital expenditure*, inversión) |  |  | **0** |

La cuenta: 54.000 + 900 + 8.400 = US$63.300 al mes. La plataforma se muestra para ver el costo completo de T01, pero la empresa la cuenta una vez, en el programa. Y 2,25 FTE (US$13.500: Victoria en I02 y el 42 % de cada uno de los otros tres) trabajan en otros sistemas y **no se cuentan dos veces**: su costo está aquí y los otros sistemas solo los mencionan. Los tres analistas cobran el 100 % aunque se planifiquen al 85 %: el resto es holgura.

## Decisiones y autonomía

Un agente actúa solo dentro de una política escrita: es la **autonomía acotada** (*bounded autonomy*). Los cuatro niveles del modelo en T01:

| Nivel | Quién decide | Qué decide |
|---|---|---|
| 1. Automático | Regla o agente, con registro | Publicar un indicador que pasó las pruebas; marcar «desconocido» si falla una; avisar a T09 |
| 2. Operativo | Analista o ingeniero de datos | Corregir el mapeo de una fuente; reprocesar un día; publicar un tablero con la plantilla |
| 3. Dueño | Lorenzo Gil | Cambiar la versión de un modelo con su prueba aprobada; priorizar los pedidos de análisis; congelar o liberar un indicador |
| 4. Gobierno | D02, D03, D04 o D01 | D02: cambiar la definición oficial de un indicador; D03: presupuesto fuera de lo aprobado; D04: choque entre dos pedidos; D01: la definición de ingreso |

Un agente de T01 **nunca** cambia una definición, rellena un dato faltante con un valor supuesto, publica sin pasar las pruebas ni cambia sus propios límites. Cuando una decisión sube de nivel (**escalamiento**, *escalation*), queda en el registro con su motivo. El capítulo [12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html) trae la regla general.

## Observabilidad

La **observabilidad** (*observability*) es poder saber, con datos confiables, cómo va el sistema. Su núcleo es el diccionario de indicadores.

| Indicador | Qué mide | Fuente | Frecuencia | Tipo |
|---|---|---|---|---|
| `KPI.T01.INDICADORES_CONFIABLES` | Indicadores principales a tiempo, conciliados y oficiales | Registro ESM y de publicación | Mensual | Rezagado |
| `KPI.T01.CHURN_DIARIO_A_LAS_6` | Días con el churn diario publicado antes de las 6:00 | Plataforma de datos | Diaria | Adelantado |
| `KPI.T01.ERROR_PRONOSTICO_BAJAS` | Error del pronóstico de bajas del día 10 | Plataforma de datos | Mensual | Calidad |
| `KPI.T01.CAPTURA_LISTA_24` | Bajas capturadas por el 24 % de mayor riesgo | Modelo y BSS | Semanal | Calidad del modelo |
| `KPI.T01.DEFINICIONES_UNICAS` | Indicadores con una sola definición vigente | Diccionario | Mensual | Salud |
| `KPI.T01.INDICADORES_SIN_DUENO_DATO` | Indicadores sin dueño de dato | Diccionario | Diaria | Límite (debe ser 0) |

Cada alerta termina en una decisión:

| Alerta | Dispara | Decisión |
|---|---|---|
| Una fuente no llegó antes de las 4:00 | Prueba de frescura | Marcar «desconocido» y avisar a T09 (nivel 1) |
| Diferencia BSS contra libro mayor mayor de US$10.000 | Conciliación del cierre | Pedir a T10 la conciliación (analista, nivel 2) |
| Captura de la lista bajo 45 % dos semanas | Agente evaluador | Volver a la versión anterior y reentrenar (Lorenzo, nivel 3) |

> **Laboratorio interactivo: Una definición de churn**
>
> Elige uno de tres meses de 2027 y una de cinco definiciones de churn, y mueve el número de bajas. Mira cómo el mismo mes cumple o no cumple la meta de menos del 0,5 % según la definición. Prueba julio con «Solo voluntarias» y septiembre con «Por solicitud».
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/38-t01-inteligencia-empresarial.html#38-lab-2

El laboratorio muestra lo que `DEC-T01-001` evita: elegir la definición después de ver el dato. Es la **ley de Goodhart** (Strathern, 1997): cuando una medida se vuelve objetivo, deja de ser buena medida. Sobre calidad del dato y diccionarios, véase [«Definir indicadores»](https://aaramirez.github.io/definicion-de-indicadores/10-calidad-del-dato.html).

## Evaluación

Una intervención funcionó si el resultado cambió **por ella**. T01 evalúa dos: si sus modelos aciertan (pruebas con datos que no vieron) y si sus entregas cambian lo que se decide (comparación entre quien las usa y quien no).

**Del modelo de riesgo.** Con los clientes de las centrales Norte y Sur (25.000), la lista del 24 % de mayor riesgo (6.000) contiene 570 de las 1.110 bajas a 90 días: captura el 51 % de las bajas. Son cifras sin intervención, estimadas con el grupo de control del piloto de I02, que no recibió tratamiento: dentro de la lista se iría el 9,5 %; fuera de ella, el 2,8 % (540 de 19.000). La lista es 3,3 veces más riesgosa que el resto. Eso mide la **predicción**, no si ayudar a esos clientes sirve: eso lo midió el piloto de I02 (6,0 % contra 9,5 % entre tratados y control).

**De la explicación.** R036 entrega, junto con el riesgo, las tres causas más probables. ¿Sirve? De abril a junio de 2027, las 40 personas de la cola de retención de Contacto Uno se repartieron al azar en dos grupos: 20 veían la explicación y 20 no. Mónica, la supervisora, revisó cada semana si la intervención elegida correspondía a la causa verificada.

| Grupo | Contactos | Intervención correcta | Proporción |
|---|---|---|---|
| Con explicación | 900 | 522 | 58,0 % |
| Sin explicación | 900 | 396 | 44,0 % |
| **Diferencia** |  |  | **+14,0 pp** |

La diferencia es de 14 pp con un **intervalo de confianza del 95 %** de 9,4 a 18,6 pp: el rango que, con los supuestos del método, contiene el efecto verdadero el 95 % de las veces. No incluye el cero: es evidencia, no ruido. Aquí sí se puede afirmar causalidad, porque el reparto fue al azar y el **grupo de control** (*control group*, el grupo comparable sin la intervención) existía.

### Práctica (en la terminal): Mide si la explicación del riesgo mejoró la elección de la intervención

Vas a escribir un script de Python (solo la biblioteca estándar) que compara dos proporciones y calcula su diferencia con el intervalo de confianza del 95 %. Necesitas Python 3.

Guarda este código como `explicacion.py`:

```
from math import sqrt

n1, k1 = 900, 522   # con explicación: contactos y aciertos
n2, k2 = 900, 396   # sin explicación

p1, p2 = k1 / n1, k2 / n2
dif = p1 - p2
ee = sqrt(p1 * (1 - p1) / n1 + p2 * (1 - p2) / n2)
bajo, alto = dif - 1.96 * ee, dif + 1.96 * ee

print(f"Con explicación: {p1*100:.1f} %   sin explicación: {p2*100:.1f} %")
print(f"Diferencia: {dif*100:.1f} pp (IC 95 %: {bajo*100:.1f} a {alto*100:.1f} pp)")
print("El intervalo incluye el cero:", "sí, puede ser ruido" if bajo <= 0 <= alto else "no, es evidencia")
```

Ejecútalo:

```
# Windows
python explicacion.py

# macOS y Linux
python3 explicacion.py
```

1. Cambia los contactos a `n1, k1 = 300, 174` y `n2, k2 = 300, 132` (las mismas proporciones, menos contactos) y vuelve a correr.
2. Cambia los aciertos de «sin explicación» a `k2 = 490`.

**Qué observar:** con los datos del caso la diferencia es de 14,0 pp, con un intervalo de 9,4 a 18,6: no incluye el cero. En el paso 1 la diferencia es la misma, pero el intervalo se ensancha (de 6,1 a 21,9 pp): menos contactos, más incertidumbre. En el paso 2 la diferencia baja a 3,6 pp, con un intervalo de -1,0 a 8,1 pp: incluye el cero y ya no se puede afirmar que la explicación sirva. La cantidad de datos decide cuánto se puede afirmar.

La evaluación de un tablero es más débil: el informe mensual pasó de 120 a 30 horas, pero cambió el volumen y la gente, así que el resultado se declara **estimado**. Los experimentos con control están en [«Analítica de datos para el negocio»](https://aaramirez.github.io/analitica-de-negocio/12-experimentos-ab.html).

## Aprendizaje y gobierno

El **aprendizaje** es lo que cambia en el sistema por lo que se aprendió (`APR-T01-NNN`). En 2027 T01 aprendió tres cosas:

| ID | Qué se aprendió | Qué cambió |
|---|---|---|
| `APR-T01-001` | Las tres cifras de clientes eran correctas y respondían preguntas distintas | El diccionario nombra la cifra de cada pregunta (`DEC-T01-001`) |
| `APR-T01-002` | El modelo subestimaba a los clientes con menos de 90 días | Versión 2 del modelo (julio): regla propia para altas recientes |
| `APR-T01-003` | Tres de cuatro incidentes de calidad del segundo semestre vinieron de fuentes sin dueño de dato | Ningún indicador se publica sin dueño del dato |

El contrato se **versiona** (`CR-T01 v1`, enero de 2027) y cada versión conserva fecha, razón, impacto y aprobador. La evidencia pasa a [T08](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html). El **gobierno** (`GOVERNANCE.md`) dice cuándo se rediseña el sistema: si la célula supera el 85 % de carga dos trimestres, si los indicadores confiables caen bajo el 90 % dos meses seguidos o si el diccionario crece más de lo que se puede mantener. La revisión es trimestral con [D05](https://aaramirez.github.io/telco-red-de-sistemas/52-d05-evaluacion-y-adaptacion.html), que decidirá si evaluación debe ser un sistema propio.

## Cómo se implementa, paso a paso

El método de **ocho etapas** del capítulo [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) lleva un sistema de una idea a una operación bajo control. T01 empezó en enero de 2027 porque I02 lo necesitaba desde la primera semana:

| Etapa | Qué se hace | Quién | Cuánto | Criterio que la cierra |
|---|---|---|---|---|
| 1 Definir | Nombrar al dueño, línea base de 5 de 12, firmar `CR-T01` | Alberto Lugo, Lorenzo Gil, Alicia Ferrán | 2 semanas | Contrato con línea base, meta, límites y dueño |
| 2 Modelar | Inventario de definiciones, modelo causal, calidad de las fuentes | Lorenzo Gil, Victoria Solís, Hernán Páez | 3 semanas | Los factores tienen signo, rezago y evidencia |
| 3 Diseñar | Cuatro intervenciones, cuatro contratos de interfaz, matriz de decisiones | Lorenzo Gil y los dueños vecinos | 4 semanas | Modelo operativo y contratos aprobados |
| 4 Instrumentar | Diccionario único, churn diario, pruebas de calidad, alertas | Bruno Cárdenas, Hernán Páez | 6 semanas | Indicadores calculados solos; alertas con decisión |
| 5 Implementar | Tableros de S01, S02, S03 e I02; modelo de riesgo v1 en sombra; **runbooks** (*runbooks*, guías paso a paso para operar y reaccionar) | Célula, Lucrecia Ibarra, Iván Carrasco | 8 semanas | Piloto con procedimientos y reversión |
| 6 Validar | Cierres automáticos contra manuales; prueba del modelo; experimento de la explicación | Hernán Páez, Lucrecia Ibarra, Victoria Solís | 12 semanas | Efecto probado y límites respetados |
| 7 Operar | Cadencia diaria, semanal y mensual; excepciones registradas | Lorenzo Gil y su núcleo | 6 meses | Seis cierres con la cadencia entera |
| 8 Evolucionar | Reentrenar, versionar, separar precio de competencia, revisar con D05 | Lorenzo Gil, D05 | Trimestral | Lo aprendido cambió el sistema |

**Estado en diciembre de 2027.** T01 cerró la **etapa 7, «bajo control»** (el mapa del capítulo [16](https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html) la marca así), junto con D02, T10 y S01. En la etapa 8 están cumplidos el versionado y el reentrenamiento trimestral. Falta `DEC-T01-005` (en el traspaso) y revisar con D05 la forma del sistema.

> **Laboratorio interactivo: La lista de implantación de T01**
>
> Marca los pasos que ya están cumplidos y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Parte de «Diciembre de 2027» (el estado del caso) o de «Empezar de cero», y prueba qué pasa si marcas un paso de una etapa sin haber cerrado la anterior.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/38-t01-inteligencia-empresarial.html#38-lab-3

## La tecnología que lo sostiene

Dónde vive cada pieza de T01:

| Pieza | Dónde vive |
|---|---|
| Fuentes de los datos | BSS, CRM, OSS y ERP |
| Carga y orquestación | Plataforma de datos |
| Diccionario y capa semántica | Plataforma de datos, con repositorio versionado |
| Tableros | BI |
| Modelos | Plataforma de datos y registro de modelos |
| Agentes del sistema | Plataforma de agentes (de T03) |
| Contrato, decisiones y aprendizaje | Registro ESM (el repositorio del expediente) |

> **En la práctica.** A diciembre de 2026, algunos ejemplos públicos del mercado: dbt y Apache Airflow para transformar y orquestar datos; PostgreSQL o Snowflake para la base; Metabase, Apache Superset, Power BI o Tableau para el BI; Grafana para observar los flujos. Lo que importa son tres propiedades: cada indicador con su definición en un repositorio versionado, cada carga con registro de hora y resultado, y un tablero que muestre «desconocido» sin esfuerzo.

## Traspaso

El traspaso (`FAS_EXEC` más los 13 documentos) dice qué recibe quien herede el sistema.

**Decisiones tomadas:**

- `DEC-T01-001` (martes 12 de enero de 2027): una definición oficial por indicador; T01 mantiene el diccionario y D02 aprueba los cambios.
- `DEC-T01-002` (miércoles 10 de febrero): si falta un dato, el indicador sale «desconocido»; nunca se imputa ni se pinta verde.
- `DEC-T01-003` (lunes 13 de septiembre): célula de evaluación de tres analistas, con un tope sostenible de 85 % (propuesta de T02, aprobada después con `DEC-T02-002`).
- `DEC-T01-004` (martes 9 de noviembre): MRR e ingreso reconocido se publican uno al lado del otro hasta que D01 decida.

**Pendientes:**

- `DEC-T01-005` (propuesta a D02, lunes 6 de diciembre): separar «precio» y «competencia» en las causas de baja del CRM, pedido por I05.
- La definición del «ingreso» de la meta del +5 % (`DEC-D01-001`, de D01) y un modelo de pronóstico de MRR; hoy solo hay pronóstico de bajas.

**Supuestos:** el 24 % de la lista captura el 51 % (se mide cada semana); las solicitudes y los retornos a 30 días del laboratorio 2 son estimaciones; el costo cargado es US$6.000 al mes por persona.

**Solicitudes a otros sistemas:** a T09, la carga antes de las 4:00 el 99 % de los días (hoy 97 %); a G06, el cambio del CRM para `DEC-T01-005`; a T02, formación para explicar un tablero; a T10, la conciliación diaria con el libro mayor.

La idea clave: **T01 no decide: hace que todos decidan con la misma cifra, a la misma hora y con la honestidad de decir «desconocido».**

### Pruébate

- **¿Por qué un indicador «desconocido» es mejor que uno en verde con un dato supuesto?**
  Respuesta: Porque el verde supuesto engaña: quien decide cree saber. «Desconocido» dice la verdad y obliga a mirar la fuente.
- **Un mes cumple la meta con una definición de churn y no con otra. ¿Qué se hizo mal?**
  Respuesta: Se eligió la definición después de ver el dato. Se fija antes, en el contrato, y solo cambia con una decisión registrada.
- **La lista del 24 % captura el 51 % de las bajas, ¿eso prueba que el tratamiento funciona?**
  Respuesta: No: mide la predicción. Que el tratamiento funcione lo prueba una comparación entre tratados y control, como el piloto de I02.
- **¿Cómo se explica que Victoria Solís sumara 225 % en los expedientes?**
  Respuesta: Era una demanda de 2,25 personas escrita con un solo nombre; la célula de evaluación de cuatro la reparte: Victoria queda al 100 % en I02 y los otros tres, en el tope del 85 %.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es una capa semántica y en qué se diferencia de un tablero?
   Pista: busca «semantic layer metrics».
2. ¿Qué significa que un modelo esté «calibrado» y por qué importa para una lista de riesgo?
   Pista: busca «probability calibration».
3. ¿Qué es la deriva de un modelo (*model drift*) y cómo se detecta?
   Pista: busca «concept drift data drift».
4. ¿Qué es la paradoja de Simpson y cómo puede cambiar la lectura de un indicador agregado?
   Pista: busca «Simpson's paradox».

### Para saber más

- [Ley de Goodhart (Wikipedia)](https://es.wikipedia.org/wiki/Ley_de_Goodhart) · artículo
- [Definir indicadores: la ficha técnica](https://aaramirez.github.io/definicion-de-indicadores/03-la-ficha-tecnica.html) · curso
- [Analítica de datos para el negocio: correlación, causalidad y Simpson](https://aaramirez.github.io/analitica-de-negocio/07-correlacion-causalidad-simpson.html) · curso
