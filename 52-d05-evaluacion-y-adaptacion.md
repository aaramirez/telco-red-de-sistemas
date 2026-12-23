---
titulo: "D05 Evaluación y Adaptación Organizacional"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 52 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/52-d05-evaluacion-y-adaptacion.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# D05 Evaluación y Adaptación Organizacional

*En diciembre de 2027, Silvana Ocampo tiene en una hoja cuatro casos para la primera revisión trimestral del mapa de Fibra Ejemplo: dos sistemas que quizá deban fusionarse, otros dos que quizá sean uno, dos que comparten técnicos y una dueña que ocupa dos sillas. Ningún caso tiene aún decisión. Este expediente cuenta cómo se decide si un sistema se fusiona, se divide o se retira, qué evidencia se pide, qué se le pregunta a las personas afectadas y por qué D05 es el sistema más joven del mapa. Harás dos laboratorios, una lista de implantación y una práctica con el índice de salud del mapa.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/52-d05-evaluacion-y-adaptacion.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

Todo este expediente describe a **Fibra Ejemplo**, un operador ficticio de fibra al hogar (FTTH, *Fiber To The Home*): sus cifras son ilustrativas y la historia ocurre entre enero de 2027 y marzo de 2028. Este capítulo es un expediente que se descarga en Markdown. El modelo de 35 sistemas, la ficha de 12 componentes, los 13 documentos y las 8 etapas son una propuesta de este caso, no una norma; las explican los capítulos [9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html), [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) y [11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html), y cómo leer un expediente, el [17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html).

D05 está en la **ola 4**, la última. Es lo esperable: antes de revisar un mapa hace falta que exista, que tenga dueños, contratos y alguna medición. Hasta diciembre de 2027 los otros 34 sistemas se fueron poniendo en marcha, y D05 ya hizo lo que no necesitaba esperar: leyó los criterios de rediseño que los expedientes de otros sistemas ya traían escritos y eligió los cuatro casos para marzo.

## La idea con una analogía, y qué no es este sistema

> **Imagínalo así.** Una ciudad tiene un mapa de rutas de autobús que nació hace años. Cada ruta se trazó por una buena razón, pero la ciudad cambió: hay barrios nuevos, dos rutas que van casi por la misma avenida y una que casi nadie toma. Una vez al trimestre, la oficina de transporte mira los datos de pasajeros, las rutas que se pisan y las quejas, y propone un cambio. Pero no corta una ruta de un día para otro: avisa a los conductores con tiempo, pregunta a los pasajeros habituales y, seis meses después, vuelve a medir si el cambio mejoró algo o solo movió el problema.

D05 es esa oficina de transporte para el mapa de sistemas. Es un **sistema orientado a resultados** (*outcome-oriented system*): tiene un **resultado** (*outcome*) propio, una dueña y un **ciclo cerrado** (*closed loop*: se mide, se decide, se actúa y se vuelve a medir); el capítulo [6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html) da la prueba completa. Su resultado es que cada rediseño del mapa mejore algo medible, con las personas afectadas avisadas y escuchadas. Por eso D05 **no es**:

- **el departamento de organización y métodos**: Silvana Ocampo es la arquitecta de sistemas (T09), y D05 es una función a tiempo parcial (Silvana le dedica el 30 %, unas 12 horas a la semana), no una oficina;
- **quien decide los cambios**: D05 recomienda y D01 aprueba; solo manda sobre las reglas de coordinación de D04;
- **un auditor**: no revisa si cada sistema cumple, eso lo hace D02; revisa si el mapa tiene la forma correcta;
- **una reorganización permanente**: con cada cambio se paga un costo de transición, y la mayoría de las revisiones debe terminar en «mantener».

Tres antecedentes públicos. El **Modelo de Sistema Viable** de Stafford Beer le pide a todo sistema una función que se revise a sí misma ([Viable system model](https://en.wikipedia.org/wiki/Viable_system_model)). La **ley de Conway** (1968) dice que los diseños copian la estructura de comunicación de quien los hace, y por eso rediseñar el mapa es rediseñar la conversación ([Ley de Conway](https://en.wikipedia.org/wiki/Conway%27s_law)). Y la **ley de la variedad requerida** de Ross Ashby: un sistema que regula a otro necesita al menos tanta variedad como él ([Requisite variety](https://en.wikipedia.org/wiki/Variety_%28cybernetics%29)).

## Ficha ejecutiva: lo esencial en una página

| Campo | Contenido |
|---|---|
| Propósito | Revisar cada trimestre si la forma del mapa de sistemas sigue sirviendo y proponer cambios con evidencia |
| Dueña del resultado | Silvana Ocampo, arquitecta de sistemas; dedica el 30 % a D05 (T09 60 %, D05 30 %, S00 10 %) |
| Resultado | Rediseños que mejoran algo medible, con las personas escuchadas |
| Línea base | Primera lectura de salud del mapa en diciembre de 2027: 91,8 |
| Brecha | No hay meta aprobada; se propone método (abajo) |
| Meta | Sin meta aprobada; primera lectura trimestral en marzo de 2028 |
| Decisión pendiente | `DEC-D05-003` (G05 y G08) y `DEC-D05-004` (la doble función de Amalia Cortés); revisión del lunes 20 de marzo de 2028 |
| Límites | Aviso de 30 días a las personas; la persona saliente sigue como «dueña de la transición» 90 días; cinco preguntas sobre las personas con cada propuesta |
| Estado en dic. 2027 | Etapa 2 cerrada; la 3 (diseñar) está a medias |

## Identidad y límites: lo que se revisa y lo que no

D05 existe para que el mapa siga la forma del valor y no la del organigrama. Lo que queda **dentro**:

- la revisión trimestral del mapa, el tercer lunes de marzo, junio, septiembre y diciembre;
- las señales de rediseño: sistemas con dueños que se pisan, dueños de tres sistemas, relaciones sin contrato, sistemas sin cambios de decisión en un año;
- la evidencia antes de cada propuesta y la verificación después de dos trimestres;
- las cinco preguntas sobre las personas.

Queda **fuera** ejecutar el rediseño (lo hacen los dueños y T02), aprobarlo (D01) y evaluar el desempeño de cada sistema (D02).

*Diagrama: **Los vecinos de D05.** El sistema está al centro. A la izquierda, lo que recibe: lecciones y evidencia de T08 (R051, habilitación, naranja) y el desempeño económico observado de S01 (R070, retroalimentación, punteada). A la derecha, lo que entrega: recomendaciones de adaptación a D01 (R076, retroalimentación, punteada) y cambios de coordinación a D04 (R077, gobierno, negro). La etiqueta de cada flecha es el identificador de la relación en el registro.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/52-d05-evaluacion-y-adaptacion.html#52-diagrama-1))

## Contrato de resultados: el indicador principal

El **contrato de resultados** (*outcome contract*) de D05 es el más honesto del caso: dice qué se mide y reconoce que aún no hay meta. Su indicador principal es un **KPI** (*Key Performance Indicator*, indicador clave de desempeño).

| Campo | `KPI.D05.REDISENOS_VERIFICADOS` |
|---|---|
| Fórmula | Rediseños con mejora verificada a dos trimestres, dividido entre rediseños implantados |
| Universo | Fusiones, divisiones, retiros y cambios de dueño aprobados por D01 |
| Fuente | Registro de decisiones y el indicador del sistema rediseñado, con sistema de comparación cuando existe |
| **Línea base** (*baseline*) | No existe: aún no se implantó ningún rediseño |
| **Meta** (*target*) | Sin aprobar. Método propuesto: cuatro trimestres de lectura y umbral por el componente más débil |
| Umbral de alerta | Se fija con la meta |
| **Límites** (*guardrails*) | Aviso de 30 días a las personas afectadas; ningún rediseño sin las cinco preguntas respondidas; ninguna fusión que deje un sistema sin dueño |

En diciembre de 2027 el indicador principal da **n/d (0 de 0)**, y así debe decirse: no se inventa un número. Lo que sí hay es un indicador secundario, la **salud del mapa**, que sirve de termómetro mientras no haya rediseños.

| Campo | `KPI.D05.SALUD_DEL_MAPA` |
|---|---|
| Fórmula | Promedio de tres porcentajes: sistemas con dueño nombrado, relaciones con contrato vigente y personas sin sobrecarga |
| Fuente | Registro **ESM** (*Enterprise System Management*, gestión de sistemas empresariales: relaciones, contratos, dueños) y mapa de carga de D03 |
| Diciembre de 2027 | (35/35 = 100 % de dueños; 58/77 = 75,3 % de contratos vigentes; 124/124 = 100 % de personas sin sobrecarga) ÷ 3 = **91,8** |
| Meta | No aprobada; primera lectura trimestral en marzo de 2028 |

El 91,8 se lee con cuidado. Alto no es lo mismo que bueno: el 75,3 % de contratos es el componente débil, y un promedio esconde lo que el componente más bajo pide. Por eso el método propuesto fija el umbral por el más débil.

## Modelo causal: qué hace que un rediseño mejore algo

El **modelo causal** (*causal model*) dice qué factores hacen que un rediseño mejore algo; cada uno es una **palanca** (*lever*) o una condición del entorno. Uno es el **contrato de interfaz** (*interface contract*): lo que un sistema se compromete a entregar a otro, con plazo y medición.

*Diagrama: **El modelo causal de D05.** A la izquierda, cinco factores; a la derecha, los rediseños verificados. Verde (+): la evidencia de los sistemas, la claridad de dueños y contratos y el aviso a las personas. Naranja (−): los cambios del entorno, que confunden la medición, y la carga de cambio sobre las personas. Cada caja trae signo, rezago y grado de control.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/52-d05-evaluacion-y-adaptacion.html#52-diagrama-2))

| Factor | Signo sobre los rediseños verificados | Rezago | Control | Evidencia |
|---|---|---|---|---|
| Evidencia de resultados y de carga | + | 1 a 2 trimestres | Influenciable | Cinco expedientes (S00, S01, S02, G03 e I02) ya traen criterios de rediseño |
| Claridad de dueños y contratos | + | 1 a 3 meses | Directo | 35 sistemas con dueño (30 personas, porque cinco son dueñas de dos sistemas) y 58 de 77 relaciones con contrato vigente |
| Aviso y preguntas a las personas | + | Inmediato | Directo | Regla de 30 días de `DEC-D05-001`; sin casos aplicados aún |
| Cambios del entorno | − | Variable | Externo | Hipótesis: la estacionalidad confunde la lectura de dos trimestres |
| Carga de cambio sobre las personas | − | 1 a 2 meses | Influenciable | Hipótesis: tres rediseños a la vez saturan a un dueño; por eso la regla es uno por dueño por trimestre |

Dos hipótesis sin probar, dichas como tales: que dos trimestres bastan para ver el efecto de un rediseño, y que la carga de cambio se mueve igual en todos los equipos.

## Intervenciones y modo de operación: cuatro palancas

Una **intervención** (*intervention*) es una acción deliberada, con disparador, costo, efecto esperado y forma de revertirla.

| ID | Intervención | Disparador | Costo | Efecto esperado | Criterio de reversión |
|---|---|---|---|---|---|
| `INT-D05-01` | **Revisar la arquitectura** cada trimestre con las señales de rediseño | Tercer lunes de marzo, junio, septiembre y diciembre | 0,6 **FTE** (*full-time equivalent*, equivalente de tiempo completo) del sistema | Detectar el rediseño necesario a tiempo | Si tres revisiones seguidas terminan en «mantener», pasar a semestral |
| `INT-D05-02` | **Validar el impacto** de un rediseño a dos trimestres | Dos trimestres después de implantar | 20 horas de analista | Saber si mejoró | Si la comparación no es posible, decirlo y mantener la decisión |
| `INT-D05-03` | **Fusionar o dividir** sistemas con la puntuación de solapamiento | Dos señales o una señal grave | Costo de transición (13 documentos del sistema fusionado) | Un mapa más simple | Volver a la versión anterior si a dos trimestres no mejoró |
| `INT-D05-04` | **Retirar** un sistema que ya no produce resultado propio | Sin cambios de decisión en un año | Costo de transición y aviso de 30 días | Menos relaciones que mantener | Se reabre con evidencia nueva |

*Diagrama: **El árbol de decisión.** Cuatro preguntas en orden. (1) ¿Dos sistemas tienen dueños que se pisan, o el mismo dueño en varios? Si no, mantener. (2) ¿Lo que se pisan es resultado o solo coordinación? Si es coordinación, una regla de D04 basta. (3) ¿El costo de transición (13 documentos del sistema fusionado, 12 horas cada uno, a US$37,5 la hora) se recupera en menos de 24 meses? Si no, mantener y revisar en un trimestre. (4) ¿Las cinco preguntas sobre las personas están respondidas? Si lo están, recomendar a D01 la fusión, la división o el retiro, con el plan de 30 días. Una nota da los umbrales del puntaje de solapamiento del laboratorio 1: menos de 40, mantener; de 40 a 60, volver a mirar en dos trimestres; más de 60, estudiar la fusión.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/52-d05-evaluacion-y-adaptacion.html#52-diagrama-3))

Un caso real de las señales. G05 (Productividad) tiene **6 relaciones** (R037, R042 y R052 de entrada; R024, R032 y R033 de salida) y **ninguna línea propia en el OPEX** (*operating expenditure*, gasto operativo); G08 (Eficiencia Administrativa) tiene **1 relación** (R027) y una línea de US$297.000 del OPEX de diciembre de 2027. Ambas piden mejorar el uso de los recursos y sus dueñas se reúnen cada mes por el mismo tablero. La señal es que tienen objetivos que se solapan; no es una conclusión.

*Diagrama: **G05 y G08 en el mapa.** Arriba, G05 Productividad recibe tres relaciones de habilitación (R037 de T02, R042 de T03 y R052 de T08) y entrega tres: R032 a G03 y R033 a G04 (habilitación, naranja) y R024 a S03 (contribución operativa, verde); no tiene línea propia de OPEX. Abajo, G08 Eficiencia Administrativa no recibe ninguna y entrega una, R027 a S03, con una línea de US$297.000 en el OPEX de diciembre de 2027. Las dos llegan a S03 y se reúnen por el mismo tablero: de ahí la señal de solapamiento.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/52-d05-evaluacion-y-adaptacion.html#52-diagrama-4))

> **Laboratorio interactivo: ¿Fusionar G05 y G08?**
>
> Mueve tres deslizadores (solapamiento, horas de coordinación al mes y confusión de dueños) y mira la puntuación y qué recomienda D05: mantener, revisar o estudiar la fusión. El costo de transición es de US$5.850 (13 documentos por 12 horas a US$37,5) y el ahorro, lo que se deja de gastar en coordinación. Prueba los tres escenarios de la botonera.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/52-d05-evaluacion-y-adaptacion.html#52-lab-1

**Los modos de operación.** En modo normal, la revisión del tercer lunes de cada trimestre. En alerta (un sistema sin dueño, de pronto, o un contrato clave que se rompe), Silvana convoca una sesión extra con D01 dentro de 10 días. En contingencia, D05 no actúa: un rediseño en medio de una crisis cambia al mismo tiempo la crisis y la estructura.

## Capacidades: lo que D05 sabe hacer y lo que le falta

Una **capacidad** (*capability*) es algo que el sistema sabe hacer; no es la capacidad como cantidad disponible de horas o de personas.

| Capacidad | Tipo | Brecha | Quién la presta |
|---|---|---|---|
| Leer el estado del mapa (dueños, contratos, carga) | Datos | Hoy se arma a mano cada mes; falta que el registro lo calcule | T01 |
| Evaluar el impacto de un cambio con un sistema comparable | Humana y de datos | Solo hay un caso retroactivo, el de Carlos Medina | T01 (Rocío Mena) |
| Preguntar a las personas qué pasaría con ellas | Humana | Faltan las preguntas en un formato estable | T02 (Julia Herrera) |
| Estimar el costo de transición | Humana | 13 documentos del sistema fusionado, 12 horas cada uno; sin datos de un caso real | Silvana Ocampo |
| Identificar riesgos de un rediseño | Humana | No hay lista de riesgos propia | T06 (Mercedes Lara) |

## Roles: una dueña, un núcleo de cinco y tres agentes

La **dueña del resultado** (*outcome owner*) es una persona: **Silvana Ocampo**. Los FTE del sistema suman 0,60, unos US$3.600 al mes de personas que ya están en la nómina. No se usa a Victoria Solís: está al 100 % en I02 (capítulo [50](https://aaramirez.github.io/telco-red-de-sistemas/50-d03-asignacion-de-recursos.html)); la evaluación la hace el equipo de evaluación de T01.

| Rol | Persona o agente | Dedicación a D05 | Nota |
|---|---|---|---|
| Dueña del resultado | Silvana Ocampo, T09 | 30 % | Prepara las recomendaciones |
| Consecuencias humanas | Julia Herrera, T02 | 10 % | Las cinco preguntas sobre las personas |
| Lecciones | Elisa Navarro, T08 | 10 % | Entrega evidencia de aprendizaje (R051) |
| Contratos de resultados | Alicia Ferrán, D02 | 5 % | Cruza las recomendaciones con las metas |
| Riesgos | Mercedes Lara, T06 | 5 % | Riesgos del cambio |
| Agente observador | `ag-d05-observador` | Continuo | Calcula la salud del mapa y marca las señales; solo lee |
| Agente analista | `ag-d05-analista` | Por caso | Calcula puntuación y costo de transición; propone |
| Agente de aprendizaje | `ag-d05-aprendizaje` | Trimestral | Extrae lo aprendido de cada rediseño y lo pasa a T08 |

Un riesgo de los roles, que figura entre los casos: Elisa Navarro es dueña de G05 y de T08. Si se va, quedan dos sistemas sin dueño de una vez (el laboratorio 2 lo muestra).

## Interfaces: lo que recibe y lo que entrega

Las **interfaces** (*interfaces*) son las relaciones del registro; cada una lleva su contrato de interfaz.

| Relación | Con | Tipo | Qué fluye | Contrato |
|---|---|---|---|---|
| R051 | T08 → D05 | Habilitación | Lecciones y evidencia | `CI-R051`: trimestral, 10 días antes de la revisión |
| R070 | S01 → D05 | Retroalimentación | Desempeño económico observado | `CI-R070`: trimestral |
| R076 | D05 → D01 | Retroalimentación | Recomendaciones de adaptación | `CI-R076`: informe trimestral de una página |
| R077 | D05 → D04 | Gobierno | Cambios de coordinación | `CI-R077`: D05 recomienda y D04 aplica en 30 días |

`CI-R077` es la **única relación del registro donde D05 manda**, y solo sobre las reglas de coordinación de D04. Todo lo demás (fusionar, dividir, retirar) se recomienda y lo decide D01.

El contrato `CI-R070` es un caso especial: S01 entrega a D05 el desempeño económico, y Amalia Cortés, que es dueña de S01 y también de D03, aparece en dos lugares de las relaciones de D05. El traspaso de S01 pidió a D05 revisar ese doble papel (capítulo [19](https://aaramirez.github.io/telco-red-de-sistemas/19-s01-rentabilidad-operativa.html)).

## Recursos: demanda, capacidad y presupuesto

D05 no tiene presupuesto propio: cuesta 0,6 FTE (US$3.600 al mes) y herramientas dentro del Programa. Lo que cuesta un rediseño se mide en **horas de transición**: el expediente de un sistema tiene 13 documentos (la ficha del sistema, el contrato de resultados y los demás), y una fusión reescribe los 13 del sistema que queda. Con unas 12 horas por documento y US$37,50 la hora, cuesta 13 × 12 × 37,5 = **US$5.850**, que no es mucho. El costo que de verdad pesa es el de las personas: cada rediseño cambia el trabajo de gente real, y por eso hay cinco preguntas antes de proponerlo.

**Las cinco preguntas sobre las personas** (`DEC-D05-001`):

1. ¿Quién cambia de dueño, de jefe o de dedicación?
2. ¿Qué compromisos con clientes u otros sistemas dependen de esa persona?
3. ¿Cuánto se mueve su carga? ¿Pasa del 100 %? (con el mapa de D03)
4. ¿Qué sabe que no está escrito y se podría perder?
5. ¿Se enteró por su jefe, con 30 días de aviso?

Y una regla: la persona saliente sigue como **dueña de la transición** 90 días.

## Decisiones y autonomía: quién decide qué

La **autonomía acotada** (*bounded autonomy*) reparte las decisiones en cuatro niveles. Un agente nunca cambia sus propios límites ni decide algo irreversible sin aprobación humana.

| Nivel | Quién | Decide |
|---|---|---|
| 1 Automático | `ag-d05-observador` | Calcular la salud del mapa, marcar señales, avisar a la dueña |
| 2 Operativo | Equipo de D05 | Preparar el informe, pedir evidencia a un dueño, proponer comparaciones |
| 3 Dueña | Silvana Ocampo | Recomendar un rediseño a D01; cambiar el calendario de la revisión |
| 4 Gobierno | D01 (rediseños) y D04 (reglas de coordinación) | D01 aprueba, rechaza o devuelve; D04 aplica los cambios de coordinación |

Un agente **no** propone un rediseño sin las cinco preguntas, no avisa a las personas afectadas ni decide entre dos opciones.

| ID | Fecha | Decisión |
|---|---|---|
| `DEC-D05-001` | Noviembre de 2027 | Regla: D05 recomienda y D01 aprueba; 30 días de aviso; cinco preguntas sobre las personas con cada propuesta |
| `DEC-D05-002` | Diciembre de 2027 | Los cuatro casos de la agenda de marzo de 2028 (G05 y G08, S00 y D01, G03 y G02, y la doble función de Amalia) |
| `DEC-D05-003` | Pendiente | Fusión de G05 y G08 |
| `DEC-D05-004` | Pendiente | La doble función de Amalia Cortés en S01 y D03 |

## Observabilidad: lo que se mide y qué alerta lleva a qué decisión

La **observabilidad** (*observability*) de D05 es poder ver cómo está el mapa. Hay dos indicadores propios más uno heredado. Ninguno tiene meta aprobada.

| Indicador | Tipo | Fórmula | Fuente | Frecuencia | Base | Dic. 2027 |
|---|---|---|---|---|---|---|
| `KPI.D05.REDISENOS_VERIFICADOS` | Rezagado | Rediseños con mejora a dos trimestres ÷ implantados | Registro de decisiones | Trimestral | s/d | n/d (0 de 0) |
| `KPI.D05.SALUD_DEL_MAPA` | Adelantado | Promedio de % de dueños, % de contratos vigentes y % de personas sin sobrecarga | Registro ESM y mapa de carga | Mensual | s/d | 91,8 |
| `KPI.D05.RELACIONES_VENCIDAS` | Adelantado | Relaciones con revisión semestral vencida | Registro ESM | Mensual | s/d | 6 |

Las alertas terminan en una decisión:

| Alerta | Umbral | Responsable | Decisión |
|---|---|---|---|
| Sistema sin dueño | Cualquiera | Silvana Ocampo | Pedir a D01 que nombre uno en 10 días |
| Relación con la revisión vencida | 6 meses | Dueños de los dos extremos | Revisar el contrato o dar de baja la relación |
| Una persona dueña de tres sistemas | Tres | Silvana Ocampo | Proponer una revisión de carga con D03 |
| Cambios de decisión de un sistema | Cero en un año | Silvana Ocampo | Proponer retiro o fusión |
| Ocho o más conflictos por trimestre en un mismo par | Ocho | Osvaldo Reyes | Proponer rediseño de la relación |

**64 de las 77 relaciones** tienen contrato firmado; las 13 sin contrato tocan sistemas aún en proceso (S00, I06, I07, T04, D01 y D05). Las **seis** con revisión vencida son R006, R007, R012, R017, R019 y R056; afectan a I03, S02, I04, I08, G03, G04 y T10. 64 − 6 = **58** vigentes.

### Práctica (en la terminal): Calcula la salud del mapa y el puntaje de fusión

Vas a escribir un script de Python (solo la biblioteca estándar, sin `pip`) con dos cuentas: el índice de salud del mapa de diciembre de 2027 y el puntaje de fusión de G05 y G08. Guarda el script como `salud.py`.

```
# Parte 1: la salud del mapa en diciembre de 2027
sistemas, con_dueno = 35, 35
relaciones, firmadas, vencidas = 77, 64, 6
personas, sobre_100 = 124, 0

vigentes = firmadas - vencidas
partes = {
    "dueños": con_dueno / sistemas * 100,
    "contratos vigentes": vigentes / relaciones * 100,
    "personas sin sobrecarga": (personas - sobre_100) / personas * 100,
}
for nombre, valor in partes.items():
    print(f"{nombre:26} {valor:6.1f} %")
print(f"{'indice de salud':26} {sum(partes.values()) / len(partes):6.1f}")
print(f"componente mas debil: {min(partes, key=partes.get)}")

# Parte 2: ¿conviene fusionar G05 y G08?
HORA = 37.5
transicion = 13 * 12 * HORA         # 13 documentos del sistema fusionado, 12 horas cada uno

def puntaje(solape, horas, confusion):
    return 0.5 * solape + 0.3 * min(horas, 40) / 40 * 100 + 0.2 * confusion

def veredicto(p):
    return "mantener" if p < 40 else ("revisar" if p <= 60 else "estudiar fusion")

print()
print(f"costo de transicion: US${transicion:,.0f}")
for nombre, solape, horas, conf in [("hoy", 20, 14, 30), ("adm", 70, 30, 60), ("gem", 90, 36, 80)]:
    p = puntaje(solape, horas, conf)
    ahorro = max(0, horas - 4) * HORA
    meses = transicion / ahorro if ahorro else float("inf")
    print(f"{nombre:4} puntaje {p:5.1f} -> {veredicto(p):16} ahorro US${ahorro:6,.0f} al mes, se recupera en {meses:4.1f} meses")
```

```
# Windows
python salud.py

# macOS y Linux
python3 salud.py
```

1. Mira la primera parte: el índice es 91,8 y el componente más débil son los contratos vigentes, con 75,3 %.
2. Cambia `firmadas` a `77` y `vencidas` a `0`: sube el índice, pero ¿cuánto pesa cada componente?
3. En la parte 2 cambia el escenario «hoy» a `(50, 30, 50)` y mira si el veredicto cambia.

**Qué observar:** un promedio de 91,8 esconde que una de las tres partes está en 75,3 %. Por eso el método propone fijar el umbral por el componente más débil. En la fusión, el escenario «hoy» da 26,5 puntos («mantener»): el ahorro de US$375 al mes recupera los US$5.850 en 15,6 meses, y aun así la puntuación dice que no hace falta, porque la coordinación entre G05 y G08 todavía es razonable.

## Evaluación: cómo se prueba que un rediseño funcionó

La evaluación de D05 tiene un problema de método: casi no hay rediseños todavía. Lo que se puede decir con honestidad es:

- **Un caso retroactivo**: la doble estructura de Carlos Medina (10 % comunidad, 60 % G01, 30 % I02, con una ventana protegida los martes y jueves de 8:00 a 14:00). Se respetó la ventana en 38 de 40 semanas, pero no hay línea base de «antes», así que la evidencia es débil: sabemos que funciona, no cuánto mejoró algo por el cambio.
- **El método para los siguientes**: medir el indicador que justificó el rediseño, dos trimestres antes y dos después, con un sistema parecido como comparación. Si el sistema comparable no existe, se declara.
- **La lectura de D04**: si D04 registra más de dos conflictos por semana entre un mismo par de sistemas, es una señal de rediseño, no de arbitraje. En 2027 fueron 63, a razón de 1,3 por semana, por debajo del umbral de 2 que fijó el capítulo [18](https://aaramirez.github.io/telco-red-de-sistemas/18-s00-generacion-de-valor.html).

**Limitaciones.** Con dos trimestres, la estacionalidad puede confundir la lectura; la comparación con un sistema parecido es la mitad de la prueba; y el índice de salud del mapa pesa igual el dueño que el contrato, aunque no valen lo mismo. Todo eso se dice en cada informe.

> **Laboratorio interactivo: La salud del mapa**
>
> Un mapa de 35 casillas, una por sistema, con tres capas (dueño, contratos y capacidad) y cuatro fechas: diciembre de 2026, julio de 2027, diciembre de 2027 y «si Elisa Navarro se va». Toca una casilla para ver su detalle, mira cómo sube el índice de salud y compara con los 91,8 de diciembre de 2027.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/52-d05-evaluacion-y-adaptacion.html#52-lab-2

## Aprendizaje y gobierno: qué cambia cuando se aprende

`APR-D05-001`: las señales de rediseño no son iguales en cada sistema; S00 pone el umbral en dos arbitrajes por semana, S01 en una diferencia de más de US$10.000 durante dos cierres, S02 en una brecha de más de 1 punto por tres meses, G03 en técnicos compartidos. Por eso D05 no impone una lista única: las junta. `APR-D05-002`: un rediseño que solo se cuenta como ahorro de horas se olvida de lo que pasa con las personas. `APR-D05-003`: un mapa saludable no es uno sin cambios, es uno donde los cambios se registran con evidencia. La evidencia pasa a T08 ([capítulo 45](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html)).

El **gobierno** es de Silvana: revisión trimestral, informe de una página a D01 y cambio de contrato con versión. La primera revisión completa es el **lunes 20 de marzo de 2028**, con los cuatro casos:

1. **G05 y G08.** El laboratorio 1 muestra por qué hoy sale «mantener»: 26,5 puntos sobre 100.
2. **S00 y D01.** Alberto Lugo es dueño de los dos y la frontera entre ambos es fina. ¿Es un sistema o dos?
3. **G03 y G02.** Comparten técnicos (Camila, 80 % y 20 %); si la carga sigue creciendo, el rediseño sería una cuadrilla común.
4. **La doble función de Amalia Cortés** (S01 y D03). La regla de abstención de `DEC-D03-006` la limita, pero no la resuelve.

## Cómo se implementa, paso a paso

D05 está en la **ola 4**, la última, y a diciembre de 2027 cerró la etapa 2 y avanzó en la 3.

| Etapa | Qué se hace | Quién | Plazo | Criterio de cierre |
|---|---|---|---|---|
| 1 Definir | Dueña, línea base (salud del mapa 91,8) y contrato sin meta | Alberto Lugo, Silvana Ocampo, Alicia Ferrán | 4 semanas | Contrato firmado con método de meta |
| 2 Modelar | Modelo causal, criterios de otros expedientes y cuatro casos | Silvana Ocampo y Alberto Lugo | 6 semanas | Cinco factores con evidencia; casos elegidos |
| 3 Diseñar | Cinco preguntas, cuatro intervenciones, contratos de interfaz | Silvana, Julia Herrera, cada dueño vecino | 8 semanas | Modelo operativo y contratos aprobados |
| 4 Instrumentar | Salud del mapa mensual, agente en **modo sombra** (*shadow mode*: calcula y avisa, pero no actúa), alertas | T01, Iván Carrasco | 6 a 8 semanas | Alertas conciliadas con decisión |
| 5 Implementar | Primera revisión completa (marzo de 2028), guía a los dueños | Silvana, Alberto Lugo | 6 semanas | Operativo, con reversión escrita |
| 6 Validar | Comparar el indicador antes y después de dos trimestres | Silvana, Rocío Mena | 2 trimestres | Efecto probado y límites respetados |
| 7 Operar | Cadencia trimestral; todas las recomendaciones respondidas por D01 | Silvana | Continuo | Cadencia estable |
| 8 Evolucionar | Evidencia a T08, señales nuevas, ¿sigue D05 como sistema? | Silvana, Alberto Lugo | Anual | Mejoras versionadas |

**Estado en diciembre de 2027.** La etapa 1 y la 2 están cerradas. En la 3 se escribieron las cinco preguntas (`DEC-D05-001`) y las cuatro intervenciones, pero faltan los contratos de interfaz con T08, S01, D01 y D04 y la matriz de decisiones. La etapa 4 espera a que el registro calcule la salud del mapa sin trabajo manual.

> **Laboratorio interactivo: La lista de implantación de D05**
>
> Marca los pasos cumplidos de las ocho etapas y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Carga «Diciembre de 2027» para ver el estado del caso: dos etapas cerradas y la tercera a medias.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/52-d05-evaluacion-y-adaptacion.html#52-lab-3

## La tecnología que lo sostiene

Dónde vive cada pieza de D05 (marcas solo como ejemplos públicos del mercado, a diciembre de 2026):

- **Registro ESM**: sistemas, relaciones, contratos y decisiones de rediseño. El capítulo [55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html) es el dueño de la plataforma.
- **Catálogo de servicios y dueños** (Backstage u hoja compartida): el mapa como lista viva de qué es de quién.
- **Plataforma de datos** (PostgreSQL, dbt, Apache Airflow) y **BI** (*Business Intelligence*, tableros de análisis; Metabase, Power BI): la salud del mapa y la comparación antes y después.
- **Datos de personas** (la hoja de cargos de T02 o el sistema de personas de la empresa): los cargos y las líneas de reporte para las cinco preguntas.
- **Plataforma de agentes** (LangGraph o Strands Agents, con registro de cada llamada): `ag-d05-observador`, `ag-d05-analista` y `ag-d05-aprendizaje`.

## Traspaso: decisiones, pendientes y solicitudes

El expediente completo se descarga en Markdown con el enlace de la página.

**Decisiones tomadas:** `DEC-D05-001` y `DEC-D05-002` (sección de decisiones).

**Pendientes:**

- `DEC-D05-003`: fusión de G05 y G08.
- `DEC-D05-004`: la doble función de Amalia Cortés en S01 y D03.
- Revisión completa del lunes 20 de marzo de 2028 con los cuatro casos.
- Una meta para `KPI.D05.SALUD_DEL_MAPA`: cuatro trimestres de lectura y umbral por el componente más débil.

**Supuestos a revisar:** 12 horas por documento; 13 documentos por sistema; que dos trimestres bastan para ver un efecto; que el 91,8 del índice no esconde un componente en rojo.

**Solicitudes a otros sistemas:** a T01, que el registro calcule la salud del mapa cada mes; a T08, las lecciones antes de cada revisión (`CI-R051`); a los dueños de las seis relaciones vencidas (R006, R007, R012, R017, R019 y R056), que las revisen o las den de baja; a D01, qué hace con una recomendación en la misma sesión.

La idea clave: **un mapa sano no es uno sin cambios, es uno que cambia con evidencia, con aviso a las personas y con la medición de si el cambio mejoró algo.**

### Pruébate

- **¿Por qué D05 recomienda y D01 aprueba?**
  Respuesta: Porque un rediseño cambia el trabajo de personas y el rumbo de la empresa; esas decisiones son de quien responde por la estrategia. D05 solo manda sobre las reglas de coordinación de D04.
- **El indicador principal de D05 da «n/d (0 de 0)». ¿Por qué no se pone 0 %?**
  Respuesta: Porque no hay rediseños implantados que evaluar; poner 0 % diría que fallaron todos. Un número inventado es peor que decir que aún no se puede medir.
- **¿Qué componente del índice de salud (91,8) es el más débil y qué dice eso?**
  Respuesta: Los contratos vigentes, con 75,3 % (58 de 77). Un promedio alto puede esconder un componente flojo, por eso se propone fijar el umbral por el más débil.
- **¿Cuáles son las cinco preguntas sobre las personas?**
  Respuesta: Quién cambia de dueño, jefe o dedicación; qué compromisos dependen de la persona; cuánto se mueve su carga; qué sabe que no está escrito; y si se enteró por su jefe con 30 días de aviso.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué dice la **ley de Goodhart** sobre un índice de salud del mapa que se convierte en meta?
   Pista: busca «Goodhart's law».
2. ¿Qué supuesto necesita la diferencia en diferencias (*tendencias paralelas*) y cómo se comprueba con los trimestres anteriores?
   Pista: busca «parallel trends assumption».
3. ¿Qué es el **costo de transición** de una fusión de equipos y qué lo hace crecer?
   Pista: busca «merger integration costs».
4. ¿Cómo evita un catálogo de servicios que los datos de dueño se queden viejos?
   Pista: busca «Backstage software catalog».

### Para saber más

- [Viable system model](https://en.wikipedia.org/wiki/Viable_system_model) · artículo
- [Variety (cybernetics)](https://en.wikipedia.org/wiki/Variety_%28cybernetics%29) · artículo
- [Conway's law](https://en.wikipedia.org/wiki/Conway%27s_law) · artículo
- [Goodhart's law](https://en.wikipedia.org/wiki/Goodhart%27s_law) · artículo
- [Gestión por resultados con IA](https://aaramirez.github.io/gestion-por-resultados/) · curso
