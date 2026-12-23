---
titulo: "T02 Desarrollo del Talento"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 39 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/39-t02-desarrollo-del-talento.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# T02 Desarrollo del Talento

*En septiembre de 2027, Julia Herrera hace una pregunta que nadie en Fibra Ejemplo sabía contestar: de las 30 competencias de las que dependen los contratos de resultados, ¿en cuántas hay al menos dos personas capaces y disponibles? Nadie lo había medido. Cuando lo midió, la respuesta fue 12. En el camino apareció una analista asignada al 225 % de su tiempo, y una regla que cambió cómo se piden personas: un nombre en un expediente es una persona, no un número ilimitado de horas. Este capítulo es el expediente completo de T02, el sistema que cuida que la empresa tenga las capacidades que sus resultados exigen y que nadie las sostenga trabajando por encima de lo posible. Harás tres laboratorios (el tercero, la lista de implantación) y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/39-t02-desarrollo-del-talento.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

Este capítulo es un expediente: los documentos que describen un sistema de Fibra Ejemplo de punta a punta. Fibra Ejemplo es un operador ficticio, la historia ocurre entre enero de 2027 y marzo de 2028 (hoy es el 20 de diciembre de 2026) y todas las cifras son ilustrativas. Lo que sigue es una **propuesta**, no una norma: el modelo de 35 sistemas, la ficha de 12 componentes, los 13 documentos y las 8 etapas son una forma de organizar un telco por resultados ([capítulo 9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html) y [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html)). El [capítulo 17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html) explica cómo recorrer un expediente.

## La idea con una analogía, y qué no es este sistema

> **Imagínalo así.** Una orquesta necesita un violín de reserva y un director que sepa quién toca qué. Si un solo músico sabe tocar el oboe, el concierto depende de que no se enferme. Y si el mismo músico toca en tres orquestas esa misma noche, el concierto no sale bien en ninguna. Un buen administrador de la orquesta no vigila a los músicos: sabe qué instrumentos cubre la orquesta, cuáles dependen de una sola persona y a quién le está pidiendo demasiado.

**T02 Desarrollo del Talento** es ese administrador. Un **sistema orientado a resultados** (*outcome-oriented system*) es un conjunto de personas, agentes de inteligencia artificial (IA), reglas, datos y tecnología organizado para producir un **resultado** (*outcome*): un cambio verificable, no una lista de **actividades** (*activities*) ni de **entregables** (*outputs*). El resultado de T02 es que las competencias de las que dependen los contratos tengan al menos dos personas capaces y disponibles, y que nadie trabaje por encima de un tope sostenible. Es un **sistema habilitador**: presta capacidad a otros, y por eso no suma ingresos ni ahorros al puente.

Qué **no** es T02 (el capítulo [6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html) lo explica con más detalle):

- **No es el área de recursos humanos.** Personas sigue haciendo selección, nómina y clima. T02 es el conjunto de reglas, datos y prácticas que conectan lo que piden los contratos con las competencias que existen.
- **No es el software de capacitación.** El HRIS (*Human Resources Information System*, sistema de información de recursos humanos) y su módulo de habilidades son una herramienta.
- **No es un catálogo de cursos.** «Dar 40 cursos» es una actividad. T02 se mide por competencias cubiertas.
- **No vigila.** No usa registros de actividad (correos, calendarios, tiempo en pantalla) para evaluar a nadie. Mide carga planificada y competencias declaradas.
- **No decide quién se promueve ni quién sale.** Eso es de Personas y de cada jefe. T02 decide cuántas personas hacen falta en una competencia y qué se forma, nunca el destino de una persona.

## Ficha ejecutiva

| Elemento | En T02 |
|---|---|
| Propósito | Que la empresa tenga, antes de necesitarlas, las competencias que sus contratos exigen, sin sobrecargar a nadie. |
| Resultado | Competencias críticas con al menos dos personas capaces y disponibles. |
| Línea base | Septiembre de 2027 (en diciembre de 2026 no existía el inventario): 12 de 30 cubiertas (40 %); 9 con una sola persona y 9 con ninguna. |
| Meta | 80 % (24 de 30) en septiembre de 2028. |
| Real en diciembre de 2027 | Sigue en 12 de 30: la primera cohorte de formación empieza en enero de 2028. |
| Decisión pendiente | `DEC-T02-004`: contratar un planificador de capacidad de red (la decide G01). |
| Dueña | Julia Herrera, gerente de personas. |
| Límites | Tope sostenible 85 % de carga y duro 100 %; matriz autodeclarada con validación por pares; ningún registro de actividad; no se publica un dato de grupos de menos de cinco personas. |
| Estado | Etapa 3 cerrada («diseñado»). La etapa 4 (instrumentar) está en curso. |

Esta ficha cuenta algo importante: el sistema no tenía línea base en diciembre de 2026 porque nadie la había medido. Medir fue parte del trabajo, no un requisito previo.

## Identidad y límites

T02 existe porque los contratos de resultados prometen cosas que dependen de personas concretas: una correlación de eventos que solo hacen dos ingenieros, una venta a edificios que solo sabe hacer una ejecutiva. Queda **dentro**: el inventario de competencias críticas, la medición de cobertura y de carga, la formación dirigida, las comunidades de práctica y la movilidad temporal entre sistemas. Queda **fuera**: la selección, la nómina, la evaluación del desempeño individual y el clima laboral (de Personas); y la formación técnica de cada oficio, que organiza cada comunidad con el presupuesto de T02.

Sus **vecinos** son tres, y las tres relaciones son de habilitación: **R037** entrega a [G05](https://aaramirez.github.io/telco-red-de-sistemas/34-g05-productividad.html) el inventario de competencias; **R038**, a [I01](https://aaramirez.github.io/telco-red-de-sistemas/22-i01-adquisicion.html), la capacitación comercial y el guion de ventas cada trimestre; **R039**, a [G01](https://aaramirez.github.io/telco-red-de-sistemas/30-g01-operacion-de-red.html), la formación en correlación de eventos y en el procedimiento de incidente mayor. T02 **no recibe** relaciones: es un sistema que sirve y no depende de ningún otro para operar.

*Diagrama: **Los vecinos de T02.** El sistema está a la izquierda; no entra ninguna flecha. A la derecha salen tres, todas naranjas por ser habilitación: R037 a G05 (inventario de competencias), R038 a I01 (capacitación comercial) y R039 a G01 (formación en correlación e incidente mayor).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/39-t02-desarrollo-del-talento.html#39-diagrama-1))

Que no reciba relaciones se ve raro: ¿cómo sabe qué competencias importan? Lee los contratos de todos los sistemas, que están en el registro **ESM** (*Enterprise System Management*, gestión de sistemas empresariales: el conjunto de prácticas de este caso; su plataforma es el [capítulo 55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html)), y de ahí saca lo que piden. Leer un registro común no es una dependencia operativa: si el registro no está, T02 sigue con la última versión. El mapa de los 35 sistemas ([capítulo 16](https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html)) lo muestra con tres relaciones de salida.

## Contrato de resultados

El **contrato de resultados** (*outcome contract*) dice qué se debe lograr, cómo se mide y dentro de qué **límites** (*guardrails*), con un solo **dueño del resultado** (*outcome owner*). Cada indicador lleva un identificador que empieza por **KPI** (*Key Performance Indicator*, indicador clave de desempeño). La forma completa está en [«Gestión por resultados con IA»](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html). El de T02 es `CR-T02 v1`.

| Campo | Contenido |
|---|---|
| Indicador principal | `KPI.T02.COBERTURA_CRITICA`: porcentaje de las competencias críticas con al menos dos personas capaces y disponibles. |
| Fórmula | Competencias críticas con dos o más personas ÷ competencias críticas. Una persona es «capaz» si lo declara y un par la valida; «disponible» si tiene al menos 10 % de su carga libre para esa competencia. |
| Universo | 30 competencias críticas: las que piden los contratos y cuya falta detiene un resultado. |
| Fuente | Matriz de competencias (autodeclarada, validada por pares) y registro de asignaciones. |
| Frecuencia | Trimestral. |
| **Línea base** (*baseline*) | Septiembre de 2027: 12 de 30 (40 %). |
| **Meta** (*target*) | 80 % (24 de 30) en septiembre de 2028. |
| Umbrales | Verde 80 % o más; ámbar de 60 % a menos de 80 %; rojo por debajo de 60 %. |
| Límites | 1) Nadie sobre el tope duro de 100 % de carga ni, si trabaja en dos o más sistemas, de forma sostenida sobre el 85 %. 2) Ningún dato de actividad individual. 3) No se publica un dato de grupos de menos de cinco personas. 4) Las salidas voluntarias de las personas críticas no suben. |

Dos indicadores acompañan a la cobertura. `KPI.T02.PERSONAS_SOBRE_TOPE` cuenta las personas con asignaciones en dos o más sistemas que pasan del 85 %: en la primera medición, 14 de 64, y 5 de ellas pasaban del 100 %. `KPI.T02.RETENCION_CRITICOS` mide la rotación voluntaria de las 55 personas en competencias críticas: 5 salidas en el año (9,0 %), con una meta de 6 % o menos. Es un indicador de **límite**: si la cobertura sube a costa de que se vayan los mejores, el resultado es falso.

La cobertura es **rezagada** (*lagging*): la formación tarda meses en notarse. Su **adelantado** (*leading*) es el avance de la cohorte: horas de formación completadas contra las comprometidas.

## Modelo causal

El **modelo causal** (*causal model*) dice qué factores producen el resultado, con qué signo y con cuánta demora.

*Diagrama: **El modelo causal de T02.** Cinco factores a la izquierda, cada uno con su signo y rezago: inventario confiable de competencias, formación dirigida, comunidades de práctica, movilidad temporal y sobrecarga. Los cuatro primeros son positivos; la sobrecarga, en naranja, es negativa. Todos llegan a la caja de cobertura crítica y de ahí al resultado, continuidad de los contratos.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/39-t02-desarrollo-del-talento.html#39-diagrama-2))

| Factor | Signo | Rezago | Grado de control | Evidencia |
|---|---|---|---|---|
| Inventario confiable de competencias | + | 1 a 2 meses | Directo | Sin él no se sabía ni que existía el 40 %; con la validación por pares, las diferencias entre lo declarado y lo validado fueron menores al 8 % |
| Formación dirigida a las brechas | + | 3 a 6 meses | Directo | Una formación de 24 horas pasa a una persona de «conoce» a «hace con supervisión»; falta medir cuántas llegan a «autónoma» |
| Comunidades de práctica | + | 2 a 4 meses | Influenciable | Las seis comunidades piloto (red, datos, campo, atención, comercial y finanzas) mantuvieron reuniones de dos horas al mes |
| Movilidad temporal | + | 1 a 3 meses | Influenciable | Todavía no hay pruebas; se hará en 2028 con tres meses de duración |
| Sobrecarga | − | 1 a 3 meses | Influenciable | Una persona sobre el 100 % deja de hacer algo sin decirlo; es lo que se ve en las salidas y en los retrasos |

La **laguna** declarada es la última de las positivas: no se sabe todavía si la movilidad produce competencias más rápido que la formación. Hasta no probarlo, se declara como **hipótesis**. La demora entre una formación y una persona que opera sola es larga: un indicador mensual de cobertura sería ruido, y por eso es trimestral.

## Intervenciones y modo de operación

Una **intervención** (*intervention*) es un mecanismo de acción con disparador, costo, efecto esperado y forma de revertirlo. T02 tiene cinco (`INT-T02-NN`).

| ID | Intervención | Disparador | Costo | Efecto esperado | Criterio de reversión |
|---|---|---|---|---|---|
| `INT-T02-01` | Inventario de competencias por equipo | Cada trimestre | US$1.400 al mes (módulo de habilidades) | Saber dónde hay una sola persona | Si la autodeclaración y la validación por pares difieren más del 15 %, se rediseña |
| `INT-T02-02` | Formación dirigida a brechas | Competencia con menos de dos personas | US$2.400 por persona y competencia (curso US$1.500 y 24 horas de tiempo a US$37,5) | Una persona más capaz en la competencia | Si menos del 70 % termina, se cambia el curso |
| `INT-T02-03` | Comunidades de práctica | Un oficio con más de seis personas | US$1.800 al mes entre las seis | Que las personas se cubran entre sí | Se cierran las que no se reúnen dos meses seguidos |
| `INT-T02-04` | Movilidad temporal de tres meses | Competencia sin nadie y un sistema con holgura | Tiempo de la persona, sin costo adicional | Aprender haciendo | La persona regresa si su sistema lo pide |
| `INT-T02-05` | Alerta de sobrecarga | Persona sobre el tope | Sin costo | Una decisión de D03 o D04 antes de que ocurra una falla | Si la alerta no lleva a una decisión en 15 días, se escala |

El **modo de operación** es *normal* (inventario trimestral, formación según el plan) o de *alerta* (una persona de una competencia con una sola persona pide licencia o renuncia: se activa la movilidad temporal).

> **Laboratorio interactivo: La cobertura de competencias críticas**
>
> Diez de las 30 competencias, con las personas capaces hoy. Elige una competencia y forma a una persona más; mira cuánta cobertura gana y cuánto cuesta. Prueba «Plan de 2028» y «Cubrir las diez».
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/39-t02-desarrollo-del-talento.html#39-lab-1

*Diagrama: **De 12 a 24 competencias cubiertas.** A la izquierda, la situación de septiembre de 2027: 12 competencias con dos personas o más, 9 con una y 9 con ninguna. A la derecha, la meta de septiembre de 2028: 24 cubiertas y 6 sin cubrir. El plan: 9 formaciones donde hay una sola persona (9 × US$2.400 = US$21.600) y 6 donde no hay nadie, para cubrir tres competencias con dos personas cada una (3 × US$4.800 = US$14.400). Total, US$36.000.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/39-t02-desarrollo-del-talento.html#39-diagrama-3))

> **En Fibra Ejemplo.** En septiembre de 2027, la ejecutiva que vende edificios completos, Gloria Ledesma, avisa que pasará dos meses en un curso largo. En la matriz de T02, «venta consultiva a edificios» aparece con una sola persona: ella. Sin ella, I06 no puede iniciar las pruebas del plan para edificios en el trimestre. En lugar de improvisar, T02 aplica `INT-T02-04`: Wilmer Acosta presta a un técnico de campo con experiencia en instalaciones en edificios, y Gloria deja sus guiones y contactos por escrito. La competencia queda con dos personas el resto del año, aunque sea en un nivel básico. Cuesta tres semanas de tiempo del técnico, y la competencia no queda sin nadie esos dos meses. Fue un caso aislado, sin comparación: no prueba que la movilidad forme competencias más rápido que la formación, y por eso el modelo causal la sigue tratando como hipótesis.

## Capacidades

Una **capacidad** (*capability*) es lo que el sistema necesita saber o poder hacer, sin importar quién lo haga.

| Capacidad | Tipo | Existe | Falta | Quién la presta |
|---|---|---|---|---|
| Mantener la matriz de competencias | Humana y tecnológica | Analista de talento y el módulo de habilidades | Carga automática desde los expedientes | T02 con T09 |
| Calcular cobertura y carga | Datos | Cálculo manual trimestral | Cálculo automático diario | T01 |
| Diseñar y dar formación dirigida | Humana | Seis comunidades con líderes | Presupuesto aprobado para 2028 | T02 y las comunidades |
| Planificar la capacidad de la red | Humana | Muy poca: una persona en G01 | Un planificador | G01 (decisión pendiente) |
| Explicar el porqué de una carga a una persona | Humana | Julia Herrera | Ninguna: se hace por conversación, no por tablero | T02 |

La penúltima fila se volvió la competencia más crítica de todo el caso: «planificación de capacidad de red» tiene **cero** personas capaces y disponibles. Que lo diga un inventario es lo que permite proponer la `DEC-T02-004`.

## Roles

| Persona | Rol en T02 | Dedicación |
|---|---|---|
| Julia Herrera | Dueña del resultado | 30 % |
| Noé Salcedo | Analista de talento: matriz, cobertura y carga | 100 % |
| Víctor Montoya | Líder de la comunidad de red | 10 % |
| Lorenzo Gil | Líder de la comunidad de datos | 10 % |
| Wilmer Acosta | Líder de la comunidad de campo | 10 % |
| Lidia Paz | Líder de la comunidad de atención | 10 % |
| Ciro Bermúdez | Líder de la comunidad comercial | 10 % |
| Emilio Duarte | Líder de la comunidad de finanzas | 10 % |
| `ag-t02-observador` | Agente observador: calcula cobertura y carga y avisa | Diario |
| `ag-t02-analista` | Agente analista: propone qué formar primero | Bajo demanda |

Las dedicaciones suman 1,9 **FTE** (*Full-Time Equivalent*, equivalente a tiempo completo; 0,3 + 1,0 + 6 × 0,1). El **caso Victoria Solís** apareció en la primera corrida del cálculo de carga, en agosto de 2027: 225 %, que son 90 horas semanales de 40, repartidas en nueve sistemas (I02, I05, I07, I08, G04, I06, S00, G02 y G03). No era descuido de nadie. Cada dueño pedía un analista y todos pedían a la misma persona: Victoria. Ninguna asignación era absurda, y la suma era imposible. Este es el problema que T02 existe para ver: las asignaciones se deciden una por una y el límite es de la persona, no del sistema. T01 lo resolvió con una célula de evaluación de cuatro analistas ([capítulo 38](https://aaramirez.github.io/telco-red-de-sistemas/38-t01-inteligencia-empresarial.html)): Victoria sigue al 100 % en I02, su único sistema, y otros tres toman el resto.

El segundo caso es **Fabián Mora**, dueño de dos sistemas (I05 e I07): 35 % en I05, 25 % en I07, 5 % en S02 y 40 % de su función, 105 %. Aquí es menos grave, pero está sobre el tope de 100 %.

Los agentes de IA **no son sistemas**: son roles. Los dos de T02 empezaron en **modo sombra** (*shadow mode*: calculan sin actuar). `ag-t02-observador` avisa por cuenta propia; `ag-t02-analista` solo recomienda.

> **Laboratorio interactivo: La carga de una persona**
>
> Elige a Victoria Solís, Carlos Medina o Fabián Mora y mueve sus asignaciones. Mira cuándo pasa del tope sostenible y del 100 %, y qué pasa si el trabajo de Victoria se reparte entre más analistas.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/39-t02-desarrollo-del-talento.html#39-lab-2

*Diagrama: **Las nueve asignaciones de Victoria Solís, medidas en agosto de 2027.** Barras de I02 (100 %), I05, I07, I08 y G04 (20 % cada una), I06 (15 %), S00, G02 y G03 (10 % cada una), que suman 225 %. Las líneas marcan el tope sostenible (85 %, propuesto entonces por T02) y el tope duro (100 %). Abajo, la solución: Victoria sigue al 100 % en I02 y otros tres analistas toman los 125 puntos restantes, 42 % cada uno; con 43 % de trabajo de T01, cada uno queda en 85 %. El 56 % es la demanda media de evaluación (225 ÷ 4), no la carga de nadie.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/39-t02-desarrollo-del-talento.html#39-diagrama-4))

## Interfaces

Una **interfaz** (*interface*) es el punto donde un sistema le da algo a otro. Su **contrato de interfaz** (*interface contract*) escribe qué se entrega, con qué calidad, cuándo y quién responde en cada extremo.

| Relación | Con | Tipo | Qué fluye | Contrato |
|---|---|---|---|---|
| `R037` | T02 → G05 | Habilitación | Inventario de competencias | `CI-R037`: inventario por equipo, no por persona, cada trimestre; la lista de las competencias con una sola persona viaja con el inventario |
| `R038` | T02 → I01 | Habilitación | Capacitación comercial y guion de ventas | `CI-R038`: plan trimestral de formación comercial, publicado el primer lunes del trimestre |
| `R039` | T02 → G01 | Habilitación | Formación en correlación de eventos y en el procedimiento de incidente mayor | `CI-R039`: cohorte de seis personas (Rodrigo, Daniela y cuatro más) hasta junio de 2028, con tres horas semanales protegidas |

El detalle de `CI-R037` es una regla de privacidad, no un capricho: el inventario sale por equipo para que ningún tablero muestre a una persona. G05 usa los datos para mejorar procesos; no para evaluar individuos. La interfaz entre T02 y los demás es la más sensible del caso: un contrato puede pedir muchas horas de una persona, y no es T02 quien las aprueba sino D03, que arbitra la capacidad, y D04, que arbitra las prioridades entre sistemas. Para el modelo de interfaces vea el capítulo [11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html).

## Recursos

| Recurso | Demanda | Costo mensual |
|---|---|---|
| Personas | 1,9 FTE | US$11.400 (1,9 × US$6.000 de costo cargado) |
| Módulo de habilidades del HRIS | Una licencia de equipo | US$1.400 |
| Formación dirigida | Plan de 15 formaciones en 12 meses | US$3.000 (US$36.000 ÷ 12) |
| Comunidades de práctica | Seis, de dos horas al mes | US$1.800 |
| **Total OPEX** (*operating expenditure*, gasto operativo) |  | **US$17.600** |
| **CAPEX** (*capital expenditure*, inversión) |  | **0** |

La cuenta: 11.400 + 1.400 + 3.000 + 1.800 = US$17.600 al mes. Del total, el costo más grande es el tiempo de las personas, no los cursos. En el plan de formación, 15 formaciones × US$2.400 = US$36.000 al año, que cubren 12 competencias sin cobertura y suben el indicador de 40 % a 80 %: US$36.000 para subir 40 puntos, o US$900 por punto. El plan de formación no suma beneficios propios al puente: son habilitación para los sistemas que dependen de las competencias.

Una **hipótesis a probar**: que el costo de una persona de reserva en una competencia crítica es menor que el costo de la falla que evita. No se pudo valorar todavía: ninguna competencia crítica ha fallado en 2027 por falta de personas. El costo de que ocurra es, hoy, una pregunta de [T06](https://aaramirez.github.io/telco-red-de-sistemas/43-t06-riesgos-y-cumplimiento.html), el sistema que gestiona los riesgos de la empresa.

## Decisiones y autonomía

Los cuatro niveles del modelo en T02:

| Nivel | Quién decide | Qué decide |
|---|---|---|
| 1. Automático | Regla o agente, con registro | Calcular cobertura y carga; avisar de una persona sobre el tope o de una competencia con una persona |
| 2. Operativo | Analista de talento | Validar un cambio en la matriz; asignar un cupo a un curso |
| 3. Dueña | Julia Herrera | Priorizar qué competencia se forma primero; ofrecer una movilidad temporal de tres meses |
| 4. Gobierno | D03, D04 o D02 | D03: presupuesto de formación y capacidad total; D04: choque entre dos sistemas que piden a la misma persona; D02: cambio del contrato |

Un agente de T02 **nunca** decide sobre una persona: no la asigna, no la evalúa, no pide su salida ni su traslado. Propone, y quien decide es una persona. Tampoco cambia sus propios límites. Las decisiones de 2027 están al final del capítulo; la regla general, en el capítulo [12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html).

## Observabilidad

La **observabilidad** (*observability*) es saber, con datos confiables, cómo va el sistema.

| Indicador | Qué mide | Fuente | Frecuencia | Tipo |
|---|---|---|---|---|
| `KPI.T02.COBERTURA_CRITICA` | Competencias críticas con dos o más personas | Matriz y asignaciones | Trimestral | Rezagado |
| `KPI.T02.AVANCE_COHORTE` | Horas de formación completadas ÷ comprometidas | HRIS | Mensual | Adelantado |
| `KPI.T02.PERSONAS_SOBRE_TOPE` | Personas sobre el 85 % de carga | Registro de asignaciones | Semanal | Límite |
| `KPI.T02.RETENCION_CRITICOS` | Salidas voluntarias de personas en competencias críticas | HRIS | Trimestral | Límite |
| `KPI.T02.COMPETENCIAS_CON_UNA_PERSONA` | Competencias con una sola persona | Matriz | Trimestral | Alerta |

| Alerta | Dispara | Decisión |
|---|---|---|
| Persona sobre el tope sostenible | Registro de asignaciones | D03 o D04 reasignan; si pasa del 100 %, se resuelve en 15 días |
| Competencia con una sola persona que pide licencia | Matriz y HRIS | Movilidad temporal (Julia, nivel 3) |
| Cohorte con menos del 70 % de avance a mitad | Avance de horas | Cambiar el formato del curso (nivel 3) |
| Retención de críticos sobre 6 % | Trimestral | Revisar las condiciones de las personas críticas con Personas |

*Diagrama: **La alerta de sobrecarga, de la medición a la decisión.** Arriba, cuatro participantes con su línea de vida: el registro de asignaciones, el agente observador, D03 o D04 y el dueño del sistema. A la derecha, las fases: medir, avisar, decidir y cerrar. ① Cada semana el registro suma la dedicación de cada persona en todos los sistemas. ② El agente observador detecta a quien pasa del 85 % y envía la alerta. ③ D03 revisa la capacidad total y D04 el choque entre prioridades. ④ Se decide: reasignar horas, repartir el trabajo o aceptar una excepción con fecha. ⑤ La decisión queda en el registro; si la persona pasa del 100 % y no hay decisión en 15 días, se escala.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/39-t02-desarrollo-del-talento.html#39-diagrama-5))

Una **regla** que vale como límite: la matriz de competencias no se llena con el registro de actividad de nadie. Se llena a mano (autodeclarada) y la valida un par. Es más lento y menos exacto que mirar calendarios, y es la condición para que las personas la llenen con honestidad. El curso [«Equipos de alto desempeño»](https://aaramirez.github.io/equipos-de-alto-desempeno/temario.html) trata esta tensión entre medir y confiar.

## Evaluación

Una intervención funcionó si el resultado cambió **por ella**. Para T02 hay una evaluación fuerte, una débil y una pendiente.

**La más fuerte: la carga.** Después de la `DEC-T02-002` (tope de 85 %), D03 y D04 revisaron las 14 personas que pasaban del tope. En seis semanas bajaron a cuatro. No hubo grupo de comparación, pero el criterio fue una regla y se pudo observar caso por caso, de modo que se declara como **evidencia observacional** (*observational evidence*): se ve el cambio pero no se descarta otra causa, como que bajó el volumen de trabajo.

**La débil: la formación.** Es temprano: la primera cohorte empieza en enero de 2028. Para evaluarla, T02 propone que las comunidades que forman primero se comparen con las que forman después (un diseño de «cohortes escalonadas», *stepped design*). Es el único modo de saber si la cobertura sube por la formación o por otra cosa.

**La pendiente: la movilidad.** Una hipótesis sin datos. La evaluación diría: tres meses en otro sistema, ¿la persona queda en nivel «hace con supervisión» o «autónoma»? Sin una medida de nivel no hay forma de contestarlo.

Hay también una advertencia sobre el indicador. La cobertura podría mejorar solo «declarando» más competencias. Por eso la validación por pares es obligatoria, y la medición de diferencias entre lo declarado y lo validado se vigila como una alerta: si pasa del 15 %, el inventario se rediseña. La **ley de Goodhart** también se aplica aquí: cuando una medida se vuelve meta, la gente aprende a cumplirla sin cumplir su propósito.

### Práctica (en la terminal): Calcula la cobertura y el costo del plan

Vas a escribir un script de Python (solo la biblioteca estándar) que calcula cuántas competencias están cubiertas, cuánto cuesta el plan de formación y cuántos analistas hacen falta para repartir una demanda de 225 %. Necesitas Python 3.

Guarda este código como `cobertura.py`:

```
import math

# Cuántas personas capaces y disponibles hay en cada una de las 30 competencias críticas
personas = [2] * 12 + [1] * 9 + [0] * 9
costo_formar = 1500 + 24 * 37.5   # curso + 24 horas de tiempo

def fmt(v):
    """Formato con punto de miles."""
    return f"{v:,.0f}".replace(",", ".")

def cobertura(lista):
    return sum(1 for p in lista if p >= 2)

print(f"Costo de formar a una persona en una competencia: US${fmt(costo_formar)}")
print(f"Cobertura hoy: {cobertura(personas)} de 30 ({cobertura(personas) / 30 * 100:.0f} %)")

# Plan: una persona más donde hay una sola; dos personas donde no hay nadie (hasta 3 competencias)
plan = list(personas)
formaciones = 0
for i, p in enumerate(plan):
    if p == 1:
        plan[i] = 2
        formaciones += 1
vacias = [i for i, p in enumerate(plan) if p == 0][:3]
for i in vacias:
    plan[i] = 2
    formaciones += 2

print(f"Formaciones del plan: {formaciones}  costo US${fmt(formaciones * costo_formar)}")
print(f"Cobertura con el plan: {cobertura(plan)} de 30 ({cobertura(plan) / 30 * 100:.0f} %)")

# La demanda de una persona con 225 % de asignaciones
demanda = 225
tope = 85
print(f"Analistas necesarios para quedar bajo el {tope} %: {math.ceil(demanda / tope)}")
print(f"Con 4 analistas, la demanda media por analista queda en {demanda / 4:.0f} %")
```

Ejecútalo:

```
# Windows
python cobertura.py

# macOS y Linux
python3 cobertura.py
```

1. Cambia `[0] * 9` por `[0] * 3` y `[1] * 9` por `[1] * 15` (menos competencias sin nadie, más con una) y vuelve a correr.
2. Cambia `demanda = 225` por `demanda = 160`.

**Qué observar:** con los datos del caso, la cobertura hoy es de 12 de 30 (40 %), el plan cuesta US$36.000 con 15 formaciones y llega a 24 de 30 (80 %). Se necesitan 3 analistas como mínimo (225 ÷ 85 = 2,6, redondeado hacia arriba); T01 puso 4 porque Victoria queda al 100 % en I02, su único sistema, y con 4 la demanda media de evaluación es de 56 % por analista (los otros tres, con su trabajo propio de T01, quedan en el tope del 85 %). En el paso 1 hay 15 competencias con una sola persona y 3 con ninguna: el plan necesita 21 formaciones (15 + 3 × 2), cuesta US$50.400 y llega a 30 de 30 (100 %). Es más caro porque hay más brechas, pero cada dólar rinde más donde ya hay una persona: pasar de una a dos cuesta la mitad que de cero a dos. En el paso 2, una demanda de 160 % requiere 2 analistas como mínimo (160 ÷ 85 = 1,9, redondeado hacia arriba) y con 4 la demanda media baja a 40 %: la regla de redondear hacia arriba es lo que evita dejar a una persona sobre el tope.

## Aprendizaje y gobierno

| ID | Qué se aprendió | Qué cambió |
|---|---|---|
| `APR-T02-001` | Las asignaciones se decidían una por una y nadie sumaba por persona | Alerta de sobrecarga automática y regla de que un nombre en un expediente es una persona con horas, no un rol ilimitado |
| `APR-T02-002` | Los registros de actividad habrían sido más exactos pero habrían roto la confianza | Matriz autodeclarada con validación por pares (`DEC-T02-001`) |
| `APR-T02-003` | La competencia más crítica no era una de las que todos pensaban, sino la de planificación de capacidad de red, con cero personas | El plan de formación empieza por las competencias con una o cero personas, no por las que más piden |

El contrato se **versiona**; la evidencia pasa a [T08](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html). El **gobierno** dice cuándo se rediseña: si la cobertura no sube tras dos cohortes, si la retención de críticos pasa de 6 % dos trimestres o si el inventario se desvía más del 15 % de la validación. La revisión es trimestral con [D05](https://aaramirez.github.io/telco-red-de-sistemas/52-d05-evaluacion-y-adaptacion.html).

## Cómo se implementa, paso a paso

El método de **ocho etapas** (capítulo [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html)) lleva un sistema de una idea a una operación bajo control. T02 pertenece a la **ola 3** (agosto a octubre de 2027), no a la primera: sus clientes pueden esperar y el esfuerzo de las primeras olas se fue a los sistemas que mueven ingresos.

| Etapa | Qué se hace | Quién | Cuánto | Criterio que la cierra |
|---|---|---|---|---|
| 1 Definir | Nombrar a la dueña, línea base, firmar `CR-T02` | Alberto Lugo, Julia Herrera, Alicia Ferrán | 2 semanas | Contrato con línea base, meta, límites y dueña aceptada |
| 2 Modelar | Listar las 30 competencias, modelo causal, medir la carga | Julia Herrera, Noé Salcedo | 4 semanas | Los factores tienen signo, rezago y evidencia |
| 3 Diseñar | Cinco intervenciones, contratos `CI-R037`, `CI-R038` y `CI-R039`, tope sostenible, plan de formación | Julia Herrera, Amalia Cortés y los dueños vecinos | 6 semanas | Modelo operativo y contratos aprobados |
| 4 Instrumentar | Matriz en el HRIS, cálculo de cobertura y carga, alertas | Noé Salcedo con Lorenzo Gil | 6 a 8 semanas | Los indicadores se calculan solos y las alertas llevan a una decisión |
| 5 Implementar | Primera cohorte (15 personas, enero a junio de 2028), comunidades, movilidad | Julia Herrera y las comunidades | 6 meses | Piloto con procedimientos y forma de revertirlo |
| 6 Validar | Cohortes escalonadas, límites, ampliación | Noé Salcedo y el analista de evaluación que T01 asigna | 3 meses | Efecto probado y límites respetados |
| 7 Operar | Cadencia diaria, semanal y mensual | Julia Herrera | 6 meses | Seis cierres sin excepciones sin registrar |
| 8 Evolucionar | Aprender, versionar, revisar con D05 | Julia Herrera, D05 | Trimestral | Lo aprendido cambia el sistema |

**Estado en diciembre de 2027.** T02 cerró la **etapa 3, «diseñado»**; la 4 está en curso (en el mapa del capítulo [16](https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html) aparece con 3). El tope de 85 % está aprobado y los tres contratos de interfaz están firmados. Las alertas ya están definidas; falta cargar la matriz en el HRIS, automatizar el cálculo y publicar la carga solo en grupos de cinco personas o más. La primera cohorte empieza el lunes 10 de enero de 2028.

> **Laboratorio interactivo: La lista de implantación de T02**
>
> Marca los pasos que ya están cumplidos y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Parte de «Diciembre de 2027» o de «Empezar de cero».
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/39-t02-desarrollo-del-talento.html#39-lab-3

## La tecnología que lo sostiene

| Pieza | Dónde vive |
|---|---|
| Matriz de competencias y módulo de habilidades | HRIS |
| Registro de asignaciones por persona y sistema | Registro ESM (los contratos) y HRIS |
| Cálculo de cobertura y carga | Plataforma de datos y BI (de T01) |
| Cursos | Plataforma de aprendizaje |
| Alertas | Plataforma de datos con avisos a personas |
| Agentes del sistema | Plataforma de agentes (de T03) |
| Contrato, decisiones y aprendizaje | Registro ESM |

> **En la práctica.** A diciembre de 2026, algunos ejemplos públicos del mercado: para el HRIS, Workday, SAP SuccessFactors u Odoo; para la plataforma de aprendizaje, Moodle o Coursera for Business; para los marcos de competencias, el marco SFIA (*Skills Framework for the Information Age*). Lo importante no es el producto: es que la matriz distinga «declara» de «validado», que la carga se pueda sumar por persona entre sistemas, y que el tablero nunca muestre a una persona suelta.

## Traspaso

**Decisiones tomadas:**

- `DEC-T02-001` (lunes 6 de septiembre de 2027): la matriz de competencias es autodeclarada con validación por pares; no se usan registros de actividad.
- `DEC-T02-002` (martes 12 de octubre): tope sostenible de 85 % de carga y tope duro de 100 %; T02 lo había propuesto desde septiembre y D03 lo aprueba el martes 19 de octubre.
- `DEC-T02-003` (martes 9 de noviembre): primera cohorte de 15 personas, de enero a junio de 2028.

**Pendientes:**

- `DEC-T02-004` (propuesta): contratar un planificador de capacidad de red. Decide G01.
- Cargar la matriz en el HRIS y automatizar el cálculo de cobertura y carga.
- Medir el nivel de las personas formadas («conoce», «hace con supervisión», «autónoma») para poder evaluar la formación.

**Supuestos:** el costo de formar a una persona es US$2.400 (curso US$1.500 y 24 horas a US$37,5); el costo cargado es US$6.000 al mes por persona; las 30 competencias críticas son las correctas, algo que se revisa cada trimestre.

**Solicitudes a otros sistemas:** a T01, el cálculo automático de cobertura y carga; a D03, el arbitraje de capacidad cuando dos sistemas piden a la misma persona; a G01, la decisión sobre el planificador de capacidad; a T09, el módulo de habilidades del HRIS.

La idea clave: **T02 no vigila a las personas: se asegura de que ninguna competencia crítica dependa de una sola, y de que ninguna persona dependa de que todo salga bien.**

### Pruébate

- **Una persona figura en nueve expedientes con 225 % de dedicación. ¿Qué significa?**
  Respuesta: Que los dueños piden 2,25 personas de tiempo completo con un solo nombre. Se resuelve con más personas, no pidiendo más horas a una.
- **¿Por qué la matriz de competencias es autodeclarada y no sale de los calendarios y correos?**
  Respuesta: Porque medir la actividad individual rompe la confianza y la gente deja de declarar con honestidad; la validación por pares compensa la pérdida de exactitud.
- **¿Por qué pasar de una a dos personas en una competencia cuesta US$2.400 y de cero a dos, US$4.800?**
  Respuesta: Cada persona formada cuesta una formación; llegar a dos desde cero exige dos.
- **¿Qué diferencia hay entre el tope sostenible de 85 % y el duro de 100 %?**
  Respuesta: El duro es el límite físico del tiempo; el sostenible deja holgura para imprevistos y aprender, y pasarlo de forma sostenida rompe el trabajo.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es el «factor de autobús» (*bus factor*) y cómo se calcula en un equipo?
   Pista: busca «bus factor» en el contexto de equipos de software y operación.
2. ¿Qué es el burnout y cómo lo describe la Organización Mundial de la Salud?
   Pista: busca «burn-out síndrome ocupacional OMS».
3. ¿Qué es el k-anonimato y por qué no se publica un dato de grupos de menos de cinco personas?
   Pista: busca «k-anonymity small groups».
4. ¿Qué es la ley de Little y por qué ayuda a pensar en carga de trabajo?
   Pista: busca «Little's law work in progress».

### Para saber más

- [Equipos de alto desempeño](https://aaramirez.github.io/equipos-de-alto-desempeno/temario.html) · curso
- [Gestión por resultados con IA: el contrato de resultados](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html) · curso
- [Ley de Goodhart (Wikipedia)](https://es.wikipedia.org/wiki/Ley_de_Goodhart) · artículo
