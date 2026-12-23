---
titulo: "D02 Gestión de Resultados"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 49 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/49-d02-gestion-de-resultados.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# D02 Gestión de Resultados

*El martes 10 de agosto de 2027, a las 9:00, el comité de resultados de Fibra Ejemplo abre el tablero de julio: 613 bajas contra una meta interna de 475, con 138 de exceso y la causa mayor en las fallas recurrentes (180 contra 95). Nadie pregunta de quién es la culpa: la pregunta es qué se decide con cada brecha, quién la lleva y cuándo se vuelve a mirar. El miércoles 11, día 8 hábil, el cierre confirma las 613 y Alicia Ferrán ratifica por escrito lo decidido. Este capítulo es el expediente de D02, el sistema que firma los contratos de resultados, reúne al comité el segundo martes de cada mes y no deja que una brecha salga de la sala sin una decisión: su contrato de diez campos, el modelo causal de una gestión que no se vuelve lista de actividades, la cobertura de contratos, de 14 firmados en marzo a 34 firmados y uno propuesto en diciembre, y la regla de qué decisiones acepta y cuáles rechaza. Harás dos laboratorios, la lista de implantación y una práctica con datos del caso.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/49-d02-gestion-de-resultados.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

## La idea con una analogía, y qué no es este sistema

Piensa en la reunión semanal de una obra. El ingeniero residente recorre el plano: cada atraso se anota con quién lo resuelve y para cuándo, y la semana siguiente se mira si se resolvió. Una obra sin acta se atrasa en silencio: cada contratista cree que el atraso es de otro. Una empresa con 35 sistemas funciona igual: si nadie lleva el acta, las brechas se acumulan sin dueño.

**D02 Gestión de Resultados** es el **sistema orientado a resultados** (*outcome-oriented system*) que lleva esa acta. Un **resultado** (*outcome*) es un cambio verificable en el valor de la empresa; aquí es la disciplina de gestión: que cada sistema tenga un contrato completo y que cada brecha tenga una decisión. Una **actividad** (*activity*) es lo que se hace para lograrlo: escribir contratos, reunir comités. Las actividades son medios; el sistema se gobierna por el resultado, y D02 vigila que los demás también lo hagan.

Tres cosas que D02 **no** es, según el criterio del [capítulo 6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html):

- **No es una oficina de proyectos.** No lleva listas de actividades ni avance de tareas. Lleva resultados, brechas y decisiones; una lista de actividades no entra al tablero.
- **No es el comité.** El comité de resultados es el foro del segundo martes; D02 es el sistema con su contrato, sus agentes y su ciclo cerrado.
- **No es el dueño de los resultados de los demás.** El **churn** (la tasa mensual de bajas) es de I02 y el margen es de S01; D02 cuida que el contrato sea completo y que la brecha tenga decisión, no que el número mejore.

*Una propuesta, no una norma.* El modelo de 35 sistemas, la ficha de 12 componentes y las 8 etapas son una propuesta de este caso. Fibra Ejemplo es ficticia y su historia (enero de 2027 a marzo de 2028) es ficción: las cifras son ilustrativas.

## Ficha ejecutiva

| Campo | D02 en Fibra Ejemplo |
|---|---|
| Propósito | Contratos completos para cada sistema y una decisión para cada brecha |
| Resultado | Brechas con decisión: 100 % de las brechas abiertas en el comité |
| Brecha en diciembre de 2027 | 100 % el 14 de diciembre (13 de 13); contratos con los diez campos: 29 de 34 |
| Dueña | Alicia Ferrán, gerente de gestión de resultados (rol nuevo) |
| Límites | Nunca una lista de actividades; ninguna métrica sin dueño; un contrapeso contra el atajo (ley de Goodhart: cuando un indicador se vuelve meta, deja de medir bien); ningún agente aprueba un contrato |
| Decisión pendiente | Aprobar `CR-S00 v1` (propuesto) con los cinco pisos; completar cinco contratos |
| Próximos criterios | 35 de 35 contratos firmados antes del 31 de marzo de 2028; 34 de 34 con diez campos |

## Identidad y límites

D02 existe para que lo que la dirección quiere se convierta en un contrato verificable con cada sistema y para que toda brecha reciba una decisión. Dentro quedan el **contrato de resultados** de cada sistema (el formato, la revisión y la aprobación), el **comité de resultados** del segundo martes, la **ratificación** del día 8 hábil, el registro de decisiones con su seguimiento y la vigilancia de los atajos. Quedan fuera la medición de cada indicador (T01 y los dueños), el cierre contable (T10), la definición de las metas de la empresa (D01), la asignación de recursos (D03) y los choques entre sistemas (D04).

El caso de frontera: una brecha de churn que pide más técnicos. D02 registra la brecha y la decisión de pedir capacidad; D03 decide si se asigna; D04 coordina los técnicos si choca con otro sistema.

*Diagrama: **Los vecinos de D02.** El sistema al centro. A la izquierda entran cuatro relaciones: R047, restricciones y cumplimiento, de T06 (habilitación); R059, objetivos empresariales, de D01 (gobierno); y R071 y R072, ingresos y gastos con sus brechas, de S02 y S03 (retroalimentación, punteadas). A la derecha salen tres relaciones de gobierno: R062, el contrato de crecimiento a S02; R063, el de eficiencia a S03; y R064, el de rentabilidad a S01. Los contratos de los otros 31 sistemas no tienen una relación propia: D02 los aprueba por su función.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/49-d02-gestion-de-resultados.html#49-diagrama-1))

## Contrato de resultados

El **contrato de resultados** (*outcome contract*, `OUTCOMES.md`) fija qué se logra y dentro de qué límites; la ficha de cada indicador está en «Definir indicadores» ([la ficha técnica](https://aaramirez.github.io/definicion-de-indicadores/03-la-ficha-tecnica.html)) y el contrato mismo, en «Gestión por resultados con IA» ([capítulo 4](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html)). El de D02, `CR-D02 v1`, se firmó el lunes 1 de febrero de 2027, ocho días antes del primer comité con tablero, el del martes 9.

**El indicador principal: una brecha sale con una decisión.** `KPI.D02.BRECHAS_CON_DECISION` = brechas abiertas en el comité con una decisión registrada (dueño, fecha de revisión e indicador) ÷ brechas abiertas en el comité. Una brecha es la diferencia entre el valor del indicador y su meta, en amarillo o rojo. Una decisión es una de cinco: intervenir, pedir recursos a D03, escalar un choque a D04, esperar con fecha de revisión, o proponer un cambio de contrato con evidencia. **Cambiar la meta** no es una decisión aceptable por sí sola: es un cambio de contrato, y pasa por las cuatro preguntas de D01 ([capítulo 48](https://aaramirez.github.io/telco-red-de-sistemas/48-d01-direccion-estrategica.html)).

La **línea base** (*baseline*): antes de febrero de 2027 no había comité ni registro, así que no hay un valor medido. La **meta** (*target*) es 100 %, con alerta bajo 90 %.

| Comité | Brechas abiertas | Con decisión | Indicador |
|---|---|---|---|
| 9 de marzo | 4 | 3 | 75,0 % |
| 8 de junio | 6 | 5 | 83,3 % |
| 10 de agosto | 9 | 8 | 88,9 % |
| 9 de noviembre | 12 | 11 | 91,7 % |
| 14 de diciembre | 13 | 13 | 100,0 % |

De marzo a noviembre quedó una brecha sin decisión en la sala, que se completó antes de la ratificación del día 8: el indicador cuenta lo que había al terminar la sesión. En diciembre no quedó ninguna. Alrededor del principal hay cinco indicadores de apoyo:

| Indicador | Fórmula en palabras | Base | Meta | Alerta | Diciembre de 2027 |
|---|---|---|---|---|---|
| `KPI.D02.COBERTURA_DE_CONTRATOS` | Contratos firmados ÷ 35 sistemas | 0 | 35 de 35 | < 80 % al corte | 34 de 35 (97,1 %) |
| `KPI.D02.CALIDAD_DEL_CONTRATO` | Contratos firmados con los diez campos bien definidos | Sin medir | 100 % | < 80 % | 29 de 34 (85,3 %) |
| `KPI.D02.RATIFICACION_DIA_8` | Meses con el cierre ratificado por escrito el día 8 hábil | Sin medir | 100 % | 1 mes fuera | 11 de 11 desde febrero |
| `KPI.D02.DECISIONES_CON_SEGUIMIENTO` | Decisiones revisadas en la fecha prometida | Sin medir | 100 % | < 85 % | 90 % |
| `KPI.D02.METRICAS_SIN_DUENO` | Indicadores del tablero sin una persona responsable | Sin medir | 0 | 1 | 0 |

**Los diez campos de un contrato.** Indicador y fórmula; universo; fuente; línea base; meta; umbrales (verde, amarillo y rojo); límites; sostenibilidad (cuánto tiempo hay que sostener el resultado); dueño con escalamiento; y versión con fecha de revisión. Un contrato se aprueba solo con los diez bien definidos: ni «falta» ni «mal definido» pasan. El laboratorio 1 lo practica con el contrato de I02.

*Diagrama: **Los diez campos del contrato.** Diez casillas, cada una con la pregunta a la que responde: indicador y fórmula, universo, fuente, línea base, meta, umbrales, límites, sostenibilidad, dueño y escalamiento, y versión con revisión. Un contrato se aprueba solo con las diez bien definidas.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/49-d02-gestion-de-resultados.html#49-diagrama-2))

Los **límites** (*guardrails*) son lo que no se puede degradar para llegar a la meta. Son cuatro: nunca una lista de actividades en el tablero; ninguna métrica sin dueño; todo contrato lleva un contrapeso contra el atajo (si se mide el tiempo de respuesta, también la reapertura); y ningún agente aprueba un contrato, cambia una meta ni cierra una brecha. Que la métrica suba al 100 % **registrando decisiones de relleno** (esperar sin fecha, por ejemplo) no es un éxito: es un fracaso con buen aspecto.

La dirección no fijó una meta de decisiones: el 100 % es la propuesta de Alicia, aprobada por Alberto Lugo.

## Modelo causal

El **modelo causal** (*causal model*) dice qué determina el resultado. Para la gestión hay una identidad simple: **una brecha con decisión es una brecha visible, con un dueño, una acción y una fecha de revisión.** Si falta una de las cuatro, la brecha no sale del comité.

| Factor | Signo sobre contratos completos y brechas con decisión | Rezago | Control | Evidencia |
|---|---|---|---|---|
| Definiciones únicas (churn, **MRR** —*Monthly Recurring Revenue*, ingreso recurrente mensual— y **OPEX** —*operating expenditure*, gasto operativo—) | + | 1 mes | Directo | Con definiciones distintas, dos sistemas reportaban cifras distintas del mismo mes |
| Medición confiable (T09 y T10) | + | 1 a 3 meses | Influenciable | El cierre del día 8 permite ratificar |
| Metas alcanzables con la capacidad | + | 1 a 3 meses | Influenciable | Una meta sin capacidad produce brechas que ninguna decisión cierra |
| Compromisos con contrato de interfaz | + | 2 a 3 meses | Influenciable | Una brecha causada por otro sistema se resuelve en su contrato |
| Escalamiento con plazo y dueño | + | Inmediato | Directo | Un caso escalado se responde en 10 días hábiles |
| Indicadores manipulables (Goodhart) | − | Variable | Riesgo a vigilar | Un indicador solo, sin contrapeso, invita al atajo |

El **rezago** (*lag*) importa: una definición se arregla en un mes, pero un contrato de interfaz tarda un trimestre en dar efecto. Por eso D02 sigue la cobertura de contratos con un indicador **adelantado** (*leading indicator*) y las brechas con decisión como un indicador del ciclo.

*Diagrama: **El modelo causal de D02.** Seis causas alimentan un resultado: contratos completos y brechas con decisión. Cinco empujan a favor (definiciones únicas, medición confiable, metas alcanzables, compromisos con contrato de interfaz y escalamiento con plazo y dueño) y una resta: los indicadores manipulables, un riesgo a vigilar con contrapesos. D02 controla el proceso, no el resultado de cada sistema: ese es de su dueño.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/49-d02-gestion-de-resultados.html#49-diagrama-3))

> **Laboratorio interactivo: El contrato de resultados**
>
> Completa el contrato de I02 y mira qué campos faltan para que se pueda aprobar. Cada uno de los diez campos tiene tres opciones: falta, mal definido o bien definido. Parte de «Un borrador de I02 a medias», pasa a «Borrador vacío» y a «Un borrador con errores», y mira por qué D02 devuelve el contrato aunque la mayoría de los campos estén bien.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/49-d02-gestion-de-resultados.html#49-lab-1

## Intervenciones y modo de operación

Cada causa prioritaria necesita una **intervención** (*intervention*): una acción con disparador, costo, efecto esperado y forma de revertirla (`OPERATING_MODEL.md`). D02 tiene cuatro, con identificadores `INT-D02-NN`.

| ID | Qué hace | Disparador | Costo | Efecto esperado | Reversión |
|---|---|---|---|---|---|
| `INT-D02-01` Contratar resultados | Revisar y aprobar el contrato de diez campos de cada sistema | Una ola nueva; una versión nueva | Parte del tiempo de Alicia y Marcelo | De 14 a 34 contratos firmados | Se devuelve el contrato a su dueño |
| `INT-D02-02` Observar y reunir el comité | Lectura preliminar el día 5 hábil, comité el segundo martes, ratificación el día 8 | Cada mes | Una sesión de dos horas | 12 comités con acta | El comité se sustituye por una revisión escrita |
| `INT-D02-03` Registrar decisiones y seguimiento | Cada decisión con dueño, fecha y indicador; recordatorio de la fecha | Cada decisión del comité | 0,3 persona de T01 | 90 % con seguimiento | Se vuelve a un registro manual |
| `INT-D02-04` Calibrar | Revisar cada trimestre los contratos con D05 y buscar atajos | Fin de trimestre; una señal de Goodhart | Parte del tiempo de Alicia | Cero métricas sin dueño | No aplica |

Un mes de gestión, día por día: el día 1, el **BSS** (*Business Support System*, el sistema que factura) y el **ERP** (*Enterprise Resource Planning*, contabilidad y compras) cortan; el día 3, T10 cierra los libros; el día 5, S02 y S03 entregan ingresos y brechas y D02 publica la **lectura preliminar**; el segundo martes (el 12 de enero, el 9 de febrero, el 9 de marzo, el 13 de abril, el 8 de junio, el 10 de agosto, el 12 de octubre, el 9 de noviembre y el 14 de diciembre de 2027, entre otros) se reúne el comité; el día 8 hábil, con el cierre conciliado de T10 y S01, D02 **ratifica** por escrito. Cuando el segundo martes cae antes del día 8 hábil, el comité trabaja con la lectura preliminar.

*Diagrama: **De la brecha a la decisión, con el caso de julio de 2027.** Cinco pasos: la lectura preliminar del viernes 6 de agosto (día 5 hábil) con 613 bajas contra 475; el comité del martes 10, que ve las fallas en 180 contra 95 (+85) con un exceso total de 138; la decisión `DEC-I02-004`, priorizar el diagnóstico de fallas con G01 y G02; la ratificación del miércoles 11 (día 8), que confirma las 613; y el seguimiento de septiembre. Una brecha sin decisión no sale del comité. Lo que D02 no acepta: cambiar la meta como decisión sin evidencia, un indicador sin dueño o una decisión sin fecha de revisión.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/49-d02-gestion-de-resultados.html#49-diagrama-4))

> **Laboratorio interactivo: Desvío con decisión**
>
> Recorre el tablero de julio de 2027 y asigna una decisión a cada brecha. Hay seis causas de baja y el crecimiento del MRR (+1,72 % contra +5 %); el margen está en verde y no necesita decisión. Parte de «Tablero sin decisiones», prueba «Lo que decidió el comité» y mira por qué «Cambiar todas las metas» no resuelve nada.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/49-d02-gestion-de-resultados.html#49-lab-2

El tablero de julio tiene seis causas de baja: fallas (180 contra 95, +85), precio (127 contra 106, +21), atención (79 contra 63, +16), mora (100 contra 95, +5), mudanza (90 contra 84, +6) y otras (37 contra 32, +5). Suman 613 contra 475: 138 de exceso. En el laboratorio ves siete brechas (las seis causas y el crecimiento); el comité tenía nueve, y las otras dos son de otros sistemas.

**Modo de operación.** En modo normal corren la lectura preliminar, el comité y la ratificación. En modo **alerta** (una brecha en rojo dos meses o un contrato fuera de plazo) decide Alicia. En **contingencia** (un hallazgo grave de T06, `CI-R047`) Alicia convoca un comité extraordinario con Alberto Lugo y Mercedes Lara. Si dos sistemas chocan por una decisión, manda D04 los lunes a las 9:00.

## Capacidades

Una **capacidad** (*capability*) es algo que el sistema sabe o puede hacer, con independencia de quién lo haga. Las de D02:

| Tipo | Capacidad | Existe / falta | Quién la presta |
|---|---|---|---|
| Humana | Gestión de resultados y facilitación del comité | Existe: Alicia Ferrán y Marcelo Arce | D02 |
| Humana | Diseño de indicadores y revisión de contratos | Existe en parte; falta respaldo | D02 con T01 |
| Datos | Lectura preliminar y semáforo por indicador | Se construyó en la etapa 4 | T01 |
| Datos | Registro de contratos y de decisiones | Existe | T09 |
| Tecnología | Registro ESM (*Enterprise System Management*, gestión de sistemas empresariales: la plataforma donde viven los contratos y las decisiones) y tablero del comité | Existe | T09 |
| Agentes de **IA** (inteligencia artificial) | `ag-d02-observador`, `ag-d02-analista` y `ag-d02-evaluador` | Operativos desde abril de 2027 | T03 |

## Roles

La **dueña del resultado** (*outcome owner*) es **Alicia Ferrán**, una persona. Es un rol nuevo: no sustituye a ningún gerente. Dedica el 60 % de su tiempo a D02, el 15 % a S00, el 10 % a D01 y el 5 % a cada uno de D03, D04 y D05 (suman 100 %); coordinar el programa de implantación es parte de su trabajo en D02.

| Rol | Quién | Dedicación a D02 | Decide |
|---|---|---|---|
| Dueña del resultado | Alicia Ferrán | 60 % (incluye coordinar el programa) | Aprobar un contrato, ratificar el día 8, escalar |
| Analista de resultados | Marcelo Arce | 100 % | Devolver un contrato incompleto |
| Analista de datos | Una persona de T01 | 30 % | El cálculo de la lectura preliminar |
| Dueños de cada sistema | Los 35 | Una hora al mes | Qué decisión proponen para su brecha |
| Agentes de IA | `ag-d02-observador`, `ag-d02-analista`, `ag-d02-evaluador` | Continua | Solo el nivel 1 |

Son unas 1,9 personas equivalentes (0,6 de Alicia, 1,0 de Marcelo y 0,3 de T01), a US$6.000 de costo cargado: unos US$11.400 al mes, que ya están en la nómina. **Marcelo Arce** es un analista que se trasladó desde planeación a un rol nuevo. **Alicia** es el caso de la **doble estructura**: reparte su tiempo entre D02, S00, D01, D03, D04 y D05; si chocan, decide D04.

## Interfaces

Una **interfaz** (*interface*) es lo que un sistema le entrega a otro; el **contrato de interfaz** (*interface contract*) escribe cuánto, cuándo, con qué calidad y a quién se escala (el [capítulo 11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html) es el dueño de los tipos). D02 recibe cuatro relaciones y entrega tres:

| ID | Sentido | Tipo | Qué fluye | Contrato |
|---|---|---|---|---|
| R047 | De T06 a D02 | Habilitación | Restricciones y cumplimiento | `CI-R047`: el día 8 hábil, las restricciones vigentes y el estado de cada control; un riesgo grave, en un día hábil |
| R059 | De D01 a D02 | Gobierno | Objetivos empresariales | `CI-R059`: cada meta con definición, dueño y fecha |
| R071 | De S02 a D02 | Retroalimentación | Ingresos y brechas | `CI-R071`: el día 5 (preliminar) y el día 8 (conciliado), mensual |
| R072 | De S03 a D02 | Retroalimentación | Gastos y brechas | `CI-R072`: el día 5 (preliminar) y el día 8 (conciliado), mensual |
| R062 | De D02 a S02 | Gobierno | Contrato de crecimiento | `CI-R062`: contrato firmado y versión vigente en el registro; se revisa cada trimestre |
| R063 | De D02 a S03 | Gobierno | Contrato de eficiencia | `CI-R063`: contrato firmado y versión vigente; se revisa cada trimestre |
| R064 | De D02 a S01 | Gobierno | Contrato de rentabilidad | `CI-R064`: se revisa cada trimestre |

**El contrato `CI-R047`.** Es el que protege al comité de una trampa: perseguir un resultado cruzando una restricción. Cada mes T06 entrega las restricciones vigentes (privacidad, plazos de aviso, topes de seguridad) y el estado de sus controles, y D02 las pone junto a cada brecha: una decisión que mejore el churn con un acuerdo que viole el consentimiento no se registra. Los otros tres contratos de gobierno, `CI-R062`, `CI-R063` y `CI-R064`, son los contratos con S02, S03 y S01 que firma D02; los de los demás 31 sistemas los aprueba por su función, sin una relación propia en el registro.

## Recursos

Los **recursos** son lo que el sistema necesita para operar: demanda, capacidad y costo.

| Recurso | Demanda / capacidad | Costo |
|---|---|---|
| Personas | 1,9 personas equivalentes | US$11.400 al mes, ya en nómina |
| Comité mensual | Una sesión de dos horas de unos 10 dueños en no verde | Tiempo de los dueños, en sus áreas |
| Agentes | Tres agentes sobre la plataforma de agentes de T03 | Unos US$1.500 al mes de cuota de uso de los modelos, cargados a D02 ([capítulo 40](https://aaramirez.github.io/telco-red-de-sistemas/40-t03-ia-y-automatizacion.html)) |
| Registro ESM | Contratos, modelos causales y decisiones | Lo administra T09, dentro de sus US$15.800 al mes del programa |

**Demanda y capacidad.** Con 35 contratos, cada uno se revisa cada trimestre: unos 12 contratos al mes. Marcelo revisa un contrato en unas cuatro horas; con el agente que cuenta los campos, en dos. El cuello de botella aparece en septiembre de 2027, cuando la ola 3 entrega nueve contratos en un mes; se resolvió contratando horas de T01, no personal nuevo.

## Decisiones y autonomía

La **autonomía acotada** (*bounded autonomy*) deja cada decisión en el nivel más bajo que no pone en riesgo el resultado. El [capítulo 12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html) explica los cuatro niveles.

| Nivel | Quién | Qué decide en D02 |
|---|---|---|
| 1. Automático | Los agentes | Calcular los semáforos, publicar la lectura preliminar, listar las brechas sin decisión, recordar la fecha de revisión |
| 2. Operativo | Marcelo Arce | Verificar un contrato contra los diez campos y devolverlo al dueño |
| 3. Dueña | Alicia Ferrán | Aprobar un contrato completo, ratificar el día 8, escalar una brecha |
| 4. Gobierno | D01, D03, D04 | Cambiar una meta de la empresa (D01); recursos (D03); un conflicto entre sistemas (D04) |

Un agente nunca aprueba un contrato, cambia una meta ni cierra una brecha. `ag-d02-analista` compara cada contrato con la lista de diez campos y propone qué devolver; `ag-d02-evaluador` revisa si cada decisión se cumplió en su fecha. El **escalamiento** (*escalation*) sube un nivel si una brecha está en rojo dos meses seguidos, si un contrato lleva más de tres semanas devuelto o si hay una restricción grave de T06.

## Observabilidad

La **observabilidad** (*observability*) es poder ver el estado del sistema y sus causas con datos confiables. Cada alerta debe terminar en una decisión.

| Alerta | Umbral | Responsable | Decisión |
|---|---|---|---|
| Brecha sin decisión | Una al terminar el comité | Alicia | No cerrar el acta; fijar fecha antes del día 8 |
| Decisión vencida | Fecha de revisión pasada sin revisar | Marcelo | Pedir la revisión al dueño |
| Contrato devuelto | Más de tres semanas sin responder | Alicia | Escalar a D01 |
| Métrica sin dueño | Un indicador sin persona responsable | Alicia | Quitarlo del tablero o asignar un dueño |
| Señal de atajo | Un indicador sube y su contrapeso empeora | Marcelo | Revisar el contrato con D05 |

Un dato ausente se muestra como desconocido, nunca como bueno. Las fuentes son el registro de contratos, el de decisiones, la lectura preliminar de T01 y el cierre conciliado de T10; el tablero muestra el semáforo de cada indicador, las brechas con su decisión y las fechas de revisión.

### Práctica (en la terminal): Revisa contratos y brechas antes del comité

Vas a comprobar cuántos borradores de contrato tienen los diez campos, a decidir cuáles se aprueban y a contar las brechas del tablero que quedaron con decisión. Solo necesitas Python 3 (la biblioteca estándar, sin instalar nada). Guarda este programa como `comite.py`:

```
CAMPOS = ["fórmula", "universo", "fuente", "línea base", "meta", "umbrales",
          "límites", "sostenibilidad", "dueño y escalamiento", "versión y revisión"]

# Qué campos tiene bien definidos cada borrador de contrato (1 = bien definido, 0 = falta o es vago)
CONTRATOS = {
    "Borrador de I02": [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    "Borrador de G01": [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    "Borrador de I05": [1, 1, 1, 1, 1, 1, 1, 0, 1, 1],
    "Borrador de S03": [1, 1, 1, 1, 1, 0, 1, 1, 1, 1],
    "Borrador de G04": [1, 0, 1, 1, 1, 1, 1, 1, 1, 0],
    "Borrador de T05": [1, 1, 0, 1, 0, 0, 1, 1, 1, 1],
}

# Brechas del tablero de julio de 2027: (qué brecha, decisión registrada o None)
BRECHAS = [
    ("Bajas por fallas: 180 contra 95", "DEC-I02-004: priorizar el diagnóstico con G01 y G02"),
    ("Bajas por precio: 127 contra 106", "Esperar un mes con fecha de revisión: el 14 de septiembre"),
    ("Bajas por atención: 79 contra 63", None),
    ("Bajas por mora: 100 contra 95", "Intervenir: reforzar los planes de pago antes del corte"),
    ("Crecimiento del MRR: +1,72 % contra +5 %", None),
]

aprobables = 0
for nombre, campos in CONTRATOS.items():
    ok = sum(campos)
    faltan = [CAMPOS[i] for i, v in enumerate(campos) if not v]
    estado = "APRUEBA" if ok == len(CAMPOS) else "DEVUELVE"
    aprobables += ok == len(CAMPOS)
    print(f"{nombre}: {ok}/10 {estado}" + (f"  falta: {', '.join(faltan)}" if faltan else ""))

campos_ok = sum(sum(c) for c in CONTRATOS.values())
print(f"Calidad media de los campos: {100 * campos_ok / (10 * len(CONTRATOS)):.1f} %".replace(".", ","))
print(f"Contratos aprobables: {aprobables} de {len(CONTRATOS)}")

con = sum(1 for _, d in BRECHAS if d)
print()
for b, d in BRECHAS:
    print(("con decisión  " if d else "SIN DECISIÓN  ") + b)
print(f"Brechas con decisión: {con} de {len(BRECHAS)} = {100 * con / len(BRECHAS):.0f} %")
print("El comité no cierra el acta" if con < len(BRECHAS) else "El comité cierra el acta")
```

```
# Windows
python comite.py

# macOS y Linux
python3 comite.py
```

1. Mira qué campos faltan en cada borrador y cuántos se aprueban.
2. Completa el borrador de T05 (pon un 1 en cada campo) y mira cuánto sube la calidad media.
3. A la brecha de atención dale una decisión (por ejemplo, `"Pedir capacidad a D03"`) y mira qué pasa con el porcentaje y con la frase final.
4. Cambia la decisión del precio a `"Cambiar la meta"`: la herramienta la sigue contando como decisión. Piensa por qué D02 no la aceptaría y cómo cambiarías el programa para rechazarla.

**Qué observar:** solo 2 de los 6 borradores se aprueban, aunque la calidad media de los campos sea alta (88,3 %): un contrato con nueve campos buenos y uno malo se devuelve, porque el campo malo es justo por donde se cuela el atajo. Con 3 de 5 brechas con decisión (60 %) el comité no cierra el acta; al dar la decisión que falta pasa a 80 % y luego a 100 %. Un programa que cuenta «cambiar la meta» como decisión infla el indicador y esconde la brecha: por eso la regla va escrita en el contrato y no en la herramienta.

## Evaluación

La **evaluación** (`EVALUATION.md`) responde si una intervención funcionó, no solo si el resultado mejoró. Un resultado que mejora no prueba nada: pudo ser el calendario.

- **Comité con tablero (`INT-D02-02`).** El primer comité, el 12 de enero de 2027, se hizo sin tablero: de seis decisiones, 2 tenían dueño, fecha e indicador (33 %). Con el tablero y la lectura preliminar, desde febrero, 87 % de las decisiones lo tuvieron. Es un antes y después: no hay **grupo de control** (*control group*: sistemas parecidos que no pasan por el comité, para comparar), porque todos los sistemas pasan por el comité, y el mes de enero también era el primero.
- **Contratos (`INT-D02-01`).** De los primeros 14 contratos, 9 se devolvieron al menos una vez por campos faltantes (64 %); de los últimos 7, 2. Aprendieron los dueños y mejoró la plantilla, y el efecto de cada cosa no se puede separar.
- **Cobertura.** De 14 contratos firmados en marzo (los 12 sistemas de la ola 1 y dos de la ola 2, I01 y G03, que se adelantaron porque la meta de altas depende de ellos) a 28 en septiembre y 34 firmados en diciembre (más `CR-S00 v1`, propuesto), según las olas del programa. Es un proceso, no un experimento: el ritmo lo fijó el calendario de las olas.

La figura siguiente muestra el avance en el año: de 14 contratos firmados en marzo a 35 en diciembre (34 firmados y uno propuesto), y las brechas con decisión de 75 % a 100 %.

*Diagrama: **Cobertura de contratos y brechas con decisión en 2027.** Arriba, los contratos de resultados vigentes de los 35 sistemas: 14 en marzo, 19 en junio, 28 en septiembre y 35 en diciembre (34 firmados y `CR-S00 v1` propuesto). Abajo, las brechas con decisión registrada en el comité: 75,0 % (3 de 4) el 9 de marzo, 83,3 % (5 de 6) el 8 de junio, 88,9 % (8 de 9) el 10 de agosto, 91,7 % (11 de 12) el 9 de noviembre y 100,0 % (13 de 13) el 14 de diciembre.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/49-d02-gestion-de-resultados.html#49-diagrama-5))

Se **escala, pivota o detiene** con umbrales fijados antes: el comité mensual pasa a bimensual solo si las brechas con decisión se mantienen en 100 % durante seis comités y no hay alertas de atajo.

## Aprendizaje y gobierno

El **aprendizaje** (`LEARNING.md`) cambia cómo se opera. D02 registra cuatro:

- `APR-D02-001`: un indicador sin contrapeso premia el atajo; cada contrato lleva el contrapeso escrito.
- `APR-D02-002`: una brecha sin dueño no se cierra; una decisión sin fecha de revisión, tampoco.
- `APR-D02-003`: el comité decide con la lectura preliminar del día 5 y ratifica el día 8; esperar el cierre completo retrasa la decisión.
- `APR-D02-004`: cambiar la meta no es una decisión sobre una brecha: es otro contrato.

Cada comité deja una lección que viaja a T08 por R075 en cinco días hábiles. El **gobierno** (`GOVERNANCE.md`) fija cuándo se revisa y cuándo se rediseña: los contratos se revisan cada trimestre con D05, la plantilla de diez campos se versiona cada semestre y, si el comité deja de cambiar decisiones durante un año, D05 revisará si se fusiona con D01.

## Cómo se implementa, paso a paso

**Estado en diciembre de 2027.** D02 cerró la **etapa 7, operar** (bajo control): once ratificaciones a tiempo desde febrero, doce comités con acta y las brechas con decisión en 100 % el 14 de diciembre. Falta la etapa 8, **evolucionar**: versionar la plantilla de contrato con lo aprendido (cinco contratos siguen con campos pendientes) y revisar con D05 la separación de D02 y D01. Falta también aprobar `CR-S00 v1`, el contrato de S00, que sigue en propuesta.

Las **ocho etapas** del método, con lo que se hace en D02 (el [capítulo 10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) es el dueño del método). Los plazos son semanas de esfuerzo de cada etapa y las etapas se solapan: las 32 semanas de las etapas 1 a 4 no caben entre el 4 de enero y el primer comité con tablero del 9 de febrero, y no hace falta. Ese primer tablero fue una versión mínima del registro y de la lectura preliminar; la instrumentación completa (etapa 4) siguió mientras el comité ya sesionaba.

| Etapa | Qué se hace | Quién | Plazo (esfuerzo) | Criterio que la cierra |
|---|---|---|---|---|
| 1. Definir | Línea base, contrato y dueña | Alicia Ferrán, Alberto Lugo | 4 semanas | El contrato firmado (`CR-D02 v1`, 1 de febrero de 2027) |
| 2. Modelar | Definiciones únicas y modelo causal | Alicia, Lorenzo Gil | 8 semanas | Seis causas con signo, rezago y evidencia |
| 3. Diseñar | Plantilla de diez campos, cadencia y contratos R047, R059, R062, R063, R064, R071 y R072 | Alicia, Alberto | 8 semanas | Modelo operativo y contratos aprobados |
| 4. Instrumentar | Registro ESM, lectura preliminar y agentes en sombra | T01, T09, Iván Carrasco | 12 semanas | Indicadores solos, alertas probadas |
| 5. Implementar | Primer comité con tablero (9 de febrero de 2027) | Alicia, los dueños | 1 mes | Corre y se puede revertir |
| 6. Validar | Comparar comités y comprobar límites | Evaluador y el equipo de evaluación de T01 | 3 meses | Efecto probado y límites respetados |
| 7. Operar | Cadencia, ratificación y seguimiento | Alicia y su núcleo | Continuo | Once ratificaciones seguidas |
| 8. Evolucionar | Pasar lecciones, versionar, revisar con D05 | Alicia, Silvana Ocampo | Trimestral | Mejoras verificadas y versionadas |

> **Laboratorio interactivo: La lista de implantación de D02**
>
> Marca los pasos cumplidos de D02 y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Parte de «Diciembre de 2027» (etapa 7 cerrada) y desmarca un paso de la etapa 3: mira cómo el sistema retrocede aunque haya pasos cumplidos más adelante.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/49-d02-gestion-de-resultados.html#49-lab-3

## La tecnología que lo sostiene

Dónde vive cada pieza (las marcas son ejemplos públicos del mercado, a diciembre de 2026, nunca una recomendación):

- **Registro ESM:** guarda los contratos con su versión, las decisiones y las fechas de revisión; el capítulo 55 lo describe.
- **BI y tableros:** el semáforo de cada indicador y la lectura preliminar los calcula T01 sobre la plataforma de datos (dbt, Apache Airflow y PostgreSQL, como ejemplos).
- **Plataforma de agentes:** hospeda a `ag-d02-observador`, `ag-d02-analista` y `ag-d02-evaluador`, sin permiso para aprobar nada.
- **Calendario y actas:** el comité del segundo martes y la ratificación del día 8 quedan en el registro de decisiones, con enlace a la lectura preliminar.
- **ERP y BSS:** las fuentes del cierre conciliado de T10 que D02 usa para ratificar.

## Traspaso

El **traspaso** es lo que queda dicho para quien lea el expediente después.

- **Decisiones tomadas:** `DEC-D02-001` (12 de enero de 2027): comité el segundo martes con la lectura preliminar y ratificación el día 8 hábil. `DEC-D02-002` (9 de marzo): plantilla de contrato de diez campos y lista de aprobación. `DEC-D02-003` (8 de junio): ninguna decisión sin fecha de revisión y «cambiar la meta» no vale como decisión de una brecha sin evidencia. `DEC-D02-004` (12 de octubre): todo contrato nuevo lleva su contrapeso contra el atajo.
- **Pendientes:** aprobar `CR-S00 v1` con los cinco pisos (`DEC-S00-001`, comité de enero de 2028); completar los cinco contratos con campos pendientes; versionar la plantilla.
- **Supuestos:** que el comité de enero fue sin tablero y con seis decisiones, la tasa de devolución de contratos y las dedicaciones son del caso, no medidas.
- **Solicitudes a otros sistemas:** a D01, las metas con los diez campos; a T06, el corte semanal de hallazgos graves; a S02 y S03, la entrega del día 5 y del día 8; a T01, el semáforo automático; a D05, una opinión sobre la plantilla de contrato.
- **El expediente para descargar:** al pie de la página, el enlace «Descargar en Markdown» entrega este expediente completo como plantilla.

La idea clave: **una gestión por resultados se mide por si cada brecha sale del comité con un dueño, una acción y una fecha: D02 no cambia el número, hace que alguien responda por él.**

### Pruébate

- **¿Cuáles son los diez campos de un contrato de resultados?**
  Respuesta: Indicador y fórmula, universo, fuente, línea base, meta, umbrales, límites, sostenibilidad, dueño con escalamiento, y versión con revisión. Con uno solo malo, D02 devuelve el contrato.
- **¿Qué decisiones acepta D02 para una brecha y cuál rechaza?**
  Respuesta: Acepta intervenir, pedir recursos a D03, escalar un choque a D04, esperar con fecha de revisión o proponer un cambio de contrato con evidencia. Rechaza «cambiar la meta» como decisión sin evidencia, porque esconde la brecha.
- **¿Por qué el comité del segundo martes puede ocurrir antes del cierre y quién ratifica después?**
  Respuesta: Porque trabaja con la lectura preliminar del día 5 hábil; el día 8, con el cierre conciliado de T10, D02 ratifica por escrito lo decidido.
- **¿Qué pasa con una brecha sin decisión al terminar el comité?**
  Respuesta: El acta no se cierra: se fija una decisión con dueño y fecha antes de la ratificación del día 8.
- **Un sistema propone medir solo los tickets cerrados. ¿Qué agrega D02 al contrato?**
  Respuesta: Un contrapeso, como la reapertura de tickets, para que cerrar sin resolver no mejore el indicador (ley de Goodhart).

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es la ley de Goodhart y qué ejemplos hay de indicadores que dejaron de servir al volverse meta?
   Pista: busca «Goodhart's law examples».
2. ¿Qué es el sesgo de resultado (*outcome bias*) y cómo evita un registro de decisiones juzgar una decisión solo por cómo salió?
   Pista: busca «outcome bias decision quality».
3. ¿Qué es una matriz **RACI** (*Responsible, Accountable, Consulted, Informed*) y cómo ayuda a dejar un solo responsable por brecha?
   Pista: busca «RACI matrix single point of accountability».
4. ¿Qué son los OKR y en qué se parecen y en qué se diferencian de un contrato de resultados?
   Pista: busca «OKR objectives and key results».
5. ¿Qué es la revisión operativa mensual (*monthly business review*) y qué hace que una funcione?
   Pista: busca «monthly business review structure».

### Para saber más

- [Gestión por resultados con IA: el contrato de resultados](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html) · curso
- [Definir indicadores: la ficha técnica](https://aaramirez.github.io/definicion-de-indicadores/03-la-ficha-tecnica.html) · curso
- [Ley de Goodhart (Wikipedia)](https://en.wikipedia.org/wiki/Goodhart%27s_law) · artículo
- [Dirección por objetivos (Wikipedia)](https://en.wikipedia.org/wiki/Management_by_objectives) · artículo
