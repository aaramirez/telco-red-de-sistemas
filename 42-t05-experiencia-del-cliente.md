---
titulo: "T05 Experiencia del Cliente"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 42 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/42-t05-experiencia-del-cliente.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# T05 Experiencia del Cliente

*Carmen Díaz contrata el miércoles 3 de diciembre de 2025 una promoción de US$39 y su primera factura llega por US$42,90; la segunda, por US$40,55. Cada diferencia tiene su explicación contable, pero ninguna llegó con ella. Instalación, facturación y atención cumplieron su parte y el cliente igual lo recuerda como un recorrido torpe. Este capítulo es el expediente de T05, el sistema que mira ese recorrido completo: su indicador de clientes nuevos con una fricción grave, las pocas fricciones que de verdad predicen una baja, los cinco estándares que le fija a Atención y la razón por la que el NPS no se usa como meta. Harás dos laboratorios, la lista de implantación y una práctica con datos del caso.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/42-t05-experiencia-del-cliente.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

## La idea con una analogía, y qué no es este sistema

Piensa en una cena en un restaurante. La cocina mide cuánto tarda en sacar cada plato; el salón, cuántas mesas atiende por hora; la caja, cuántas cuentas cobra por minuto. Los tres tableros están en verde. Pero el comensal no recuerda los tres tableros: recuerda que esperó veinticinco minutos por la cuenta y que el postre que le prometieron no había. La cena es una sola, y la mide quien la sigue de principio a fin y no cada puesto por su lado.

**T05 Experiencia del Cliente** es ese seguimiento. Es un **sistema orientado a resultados** (*outcome-oriented system*): personas, agentes de **IA** (*Artificial Intelligence*, inteligencia artificial: programas que leen datos y proponen o hacen tareas acotadas), reglas e interfaces con un **resultado** (*outcome*) propio, una dueña y un ciclo cerrado de medir, decidir, intervenir y aprender. Su resultado es que menos clientes nuevos pasen por una **fricción** grave, es decir, un momento del recorrido que los deja peor de lo que esperaban y que se asocia con una baja. Una **actividad** (*activity*), en cambio, es lo que se hace para lograrlo: encuestar, dibujar mapas, hacer talleres. Las actividades son medios; el sistema se gobierna por el resultado.

Tres cosas que T05 **no** es, según el [capítulo 6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html):

- **No es un departamento ni una encuesta.** Paloma Ríos tiene un equipo pequeño, pero el sistema también depende de Atención, Instalaciones, Facturación y Datos.
- **No es un software.** El **CRM** (*Customer Relationship Management*, el sistema donde viven los contactos y los casos) y las herramientas de encuestas son plataformas que T05 usa. Aquí «sistema» es un resultado con dueña y ciclo cerrado; el software se cuenta en «Arquitectura de los sistemas de un telco» ([curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/)).
- **No es una lista de iniciativas de «cliente primero».** Mapear, identificar fricciones, definir estándares y probar mejoras son sus intervenciones, no su resultado. Y tampoco es G04: Atención atiende cada contacto; T05 fija el estándar que ese contacto debe cumplir.

*Una propuesta, no una norma.* El modelo de 35 sistemas, la ficha de 12 componentes y las 8 etapas son una propuesta de este caso. Fibra Ejemplo es ficticia y su historia (enero de 2027 a marzo de 2028) es ficción: las cifras son ilustrativas.

## Ficha ejecutiva

La ficha ejecutiva (`FAS_EXEC`) es lo primero que lee quien llega al expediente.

| Campo | T05 en Fibra Ejemplo |
|---|---|
| Propósito | Que el recorrido del cliente, de la contratación a la baja, se vea completo, se mida por lo que le pasa y se corrija donde duele |
| Resultado | Clientes nuevos con una fricción grave: de 40 % (diciembre de 2026) a 20 % o menos |
| Brecha en diciembre de 2027 | 27 %: faltan 7 puntos porcentuales (pp); casi toda la mejora vino de G03 y de G01, no de T05 |
| Dueña | Paloma Ríos, jefa de experiencia del cliente |
| Límites | Ninguna encuesta sin consentimiento ni más de una por cliente cada 30 días; el NPS no es meta ni evalúa a personas; el CSAT de G04 no baja de 4,0; todo canal tiene una alternativa accesible |
| Decisión pendiente | `DEC-T05-004`: lanzar el lunes 10 de enero de 2028 la primera prueba propia, el aviso explicado de la primera factura, con 1.000 clientes nuevos y 1.000 de comparación |
| Próximos criterios | Cerrar la etapa 5 (estándares aplicados y colas capacitadas) y la prueba del aviso |

Tres siglas de encuestas aparecen en esta ficha y en el contrato: el **NPS** (*Net Promoter Score*, qué tan dispuesto está el cliente a recomendar la empresa), el **CSAT** (*Customer Satisfaction Score*, qué tan satisfecho quedó tras un contacto) y el **CES** (*Customer Effort Score*, cuánto esfuerzo le costó resolver algo). Los tres miden percepción; por eso el principal cuenta hechos del recorrido.

## Identidad y límites

T05 existe para que el recorrido completo del cliente, desde que contrata hasta que se va o se queda, se diseñe y se mida como una sola experiencia. Dentro quedan los **recorridos** (*journeys*) críticos, la **voz del cliente** (*VoC, Voice of the Customer*: encuestas, entrevistas y lo que dicen los casos), el catálogo de fricciones con su dueño, los cinco estándares de experiencia y las pruebas de mejora. Quedan fuera atender cada contacto (G04), instalar (G03), operar la red (G01), cobrar y asegurar la facturación (T10 e I08) y decidir precios (I05).

Caso de frontera: el cliente que llama por una factura que no entiende. Resolver el contacto es de G04; notar que le pasa al 14 % de los clientes nuevos y exigir que la factura traiga su explicación, es de T05.

El mapa de la figura 1 muestra que T05 no recibe ninguna relación en el registro: sus datos vienen de T01 y de T09 como servicio, no como un contrato del mapa. Entrega dos habilitaciones: conocimiento de la experiencia a Retención (R045) y estándares de experiencia a Atención (R046).

*Diagrama: **Los vecinos de T05.** El sistema al centro. A la izquierda, en un recuadro punteado, lo que no tiene: el registro no le asigna ninguna relación de entrada. A la derecha lo que entrega, las dos de habilitación (naranja): R045, conocimiento de la experiencia, a Retención (I02), y R046, estándares de experiencia, a Atención al cliente (G04).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/42-t05-experiencia-del-cliente.html#42-diagrama-1))

## Contrato de resultados

El **contrato de resultados** (*outcome contract*, `OUTCOMES.md`) fija qué se logra y dentro de qué límites; la ficha de cada indicador está en «Definir indicadores» ([la ficha técnica](https://aaramirez.github.io/definicion-de-indicadores/03-la-ficha-tecnica.html)) y el contrato mismo, en «Gestión por resultados con IA» ([capítulo 4](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html)). El de T05, `CR-T05 v1`, tiene un indicador principal y cuatro de apoyo.

**El indicador principal: fricciones graves por cliente nuevo.** El indicador cuenta clientes y no encuestas, para que el resultado no dependa de quién responde. Una fricción es **grave** si quienes la sufren se dan de baja al menos el doble de rápido que la cartera. Son cuatro: la visita de instalación repetida, la primera factura distinta de lo prometido, el contacto repetido por el mismo motivo y la falla recurrente (tres o más en 30 días).

`KPI.T05.CLIENTES_CON_FRICCION_GRAVE` = clientes con alta en los últimos 90 días que sufrieron al menos una fricción grave ÷ clientes con alta en los últimos 90 días. La fuente es el CRM, los tickets, el **OSS** (*Operations Support System*, el sistema que apoya la operación de la red) y la facturación, cruzados por cliente y conciliados cada mes (cierre el día 8 hábil).

Con la **línea base** (*baseline*, el punto de partida con su periodo) de diciembre de 2026: 1.800 altas al mes × 3 meses = 5.400 clientes nuevos, de los cuales 2.160 (40 %) tuvieron una fricción grave. La **meta** (*target*) de 20 % o menos es 1.080 de esos 5.400. A diciembre de 2027 el universo es de 8.100 clientes (2.600 + 2.700 + 2.800 altas de octubre, noviembre y diciembre): 27 % son 2.187. Faltan 567 clientes para la meta.

| Indicador | Fórmula en palabras | Base (dic. 2026) | Meta | Alerta |
|---|---|---|---|---|
| `KPI.T05.CLIENTES_CON_FRICCION_GRAVE` | Clientes nuevos de 90 días con fricción grave ÷ clientes nuevos de 90 días | 40 % | ≤ 20 % | > 40 % |
| `KPI.T05.CES` | Esfuerzo percibido tras resolver un asunto, de 1 (muy difícil) a 7 (muy fácil) | 4,8 | ≥ 5,5 | < 4,5 |
| `KPI.T05.CSAT_TRAS_EL_CASO` | Satisfacción tras el contacto, de 1 a 5 (la mide G04 y T05 la lee) | 3,9 | estándar de 4,2 | < 4,0 |
| `KPI.T05.NPS_RELACIONAL` | Promotores menos detractores, encuesta trimestral a 3.000 clientes | +33 | sin meta: contexto | cambio de más de 6 puntos |
| `KPI.T05.FRICCIONES_CERRADAS` | Fricciones del catálogo con dueño, fecha y verificación de cierre, por semestre | 0 | ≥ 12 por semestre | menos de 6 |

Los **límites** (*guardrails*) son lo que no se puede degradar para llegar a la meta. Son cinco: ninguna encuesta sin consentimiento ni más de una por cliente cada 30 días; ningún dato personal sale del CRM hacia la plataforma de encuestas, solo un identificador; el NPS no es meta de nadie ni mide a personas; todo canal tiene una alternativa para quien no usa la aplicación (voz, mensaje y tienda); y el CSAT no baja de 4,0 por mejorar otra cosa. El tercer límite es la lección de la **ley de Goodhart** ([enunciada por Charles Goodhart en 1975](https://en.wikipedia.org/wiki/Goodhart%27s_law) y generalizada por Marilyn Strathern en 1997): cuando una medida se vuelve meta, deja de medir bien.

La meta de 20 % es propuesta de Paloma, aprobada por D02 el martes 17 de agosto de 2027, al cerrar la etapa 1 (`CR-T05 v1`).

## Modelo causal

El **modelo causal** (*causal model*) dice qué determina el resultado. Cada **palanca** (*lever*) empuja un factor de la tabla.

| Factor | Signo sobre las fricciones graves | Rezago | Control | Evidencia |
|---|---|---|---|---|
| Eventos de servicio defectuosos | + | 0 a 1 mes | Externo (G03, G01) | El 25 % de las visitas de instalación no termina en alta; 4.000 clientes con tres o más fallas en 30 días |
| Tiempos de espera | + | Inmediato | Influenciable | El 22 % esperó más de 5 días entre el pedido y la instalación |
| Información clara al cliente | − | 1 ciclo de facturación | Directo | El 14 % recibe una primera factura distinta de la promoción |
| Canales donde el cliente resuelve | − | 1 a 2 meses | Influenciable | El 12 % contacta dos o más veces por el mismo motivo |
| Voz del cliente que detecta | − | 1 mes | Directo | La fricción de la primera factura se supo seis semanas tarde, por los casos del CRM |
| Causa raíz corregida en el origen | − | 1 a 3 meses | Influenciable | Una fricción sin dueño ni fecha reaparece en el siguiente trimestre |

Las fricciones graves son un **indicador adelantado** (*leading indicator*): se ven en los primeros 90 días. Las bajas son un **indicador rezagado** (*lagging indicator*): llegan meses después.

*Diagrama: **El modelo causal de T05.** Seis factores a la izquierda empujan o frenan el porcentaje de clientes nuevos con una fricción grave. En naranja los que lo aumentan (eventos de servicio defectuosos y tiempos de espera, casi todos de G03 y G01) y en verde los que lo reducen (información clara, canales para resolver, voz del cliente y causa raíz corregida). Cada caja dice su signo, rezago y grado de control. A la derecha, las bajas evitables que cuenta I02; la flecha punteada devuelve lo medido a la causa.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/42-t05-experiencia-del-cliente.html#42-diagrama-2))

**El recorrido de Carmen.** Carmen Díaz, de la casa 214 de Las Acacias, contrata el miércoles 3 de diciembre de 2025 la promoción de US$39 y Jorge instala el viernes 5. Llegan la primera factura (US$42,90) y la segunda (US$40,55); la TV llega un mes después y en octubre de 2026 una luz roja la lleva a escribir (caso `CS-20465`, resuelto en cinco horas). De siete fricciones posibles pasó por tres, y solo una predice bajas. Sigue siendo clienta.

*Diagrama: **El recorrido de Carmen y sus fricciones.** Seis momentos en dos filas: contrata (mié 3 dic, 20:04), confirma la visita (jue 4), la instalación (vie 5, activa a las 11:05), la primera factura (US$42,90 y luego US$40,55), la TV que llega un mes después y la luz roja de octubre de 2026. La primera factura está en naranja porque es la fricción que predice bajas; la llamada para confirmar la visita es una molestia sin efecto medido. Abajo, lo que T05 hace con un recorrido como este.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/42-t05-experiencia-del-cliente.html#42-diagrama-3))

> **Laboratorio interactivo: El recorrido de Carmen**
>
> Marca las fricciones del recorrido de Carmen y mira cuáles predicen una baja: el gráfico compara las bajas por cada 100 clientes al mes entre quienes las sufrieron y la base de 1,5 de toda la cartera. Parte de «Un cliente con falla recurrente», marca la llamada para confirmar la visita y desmárcala: ¿cambia algo? ¿Por qué una sola falla no es una falla recurrente?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/42-t05-experiencia-del-cliente.html#42-lab-1

## Intervenciones y modo de operación

Cada causa prioritaria necesita una **intervención** (*intervention*): una acción con disparador, costo, efecto esperado y forma de revertirla (`OPERATING_MODEL.md`). T05 tiene cuatro, con identificadores `INT-T05-NN`.

| ID | Qué hace | Disparador | Costo | Efecto esperado | Reversión |
|---|---|---|---|---|---|
| `INT-T05-01` Mapear recorridos | Un mapa por recorrido crítico (alta, falla y cobro), con los eventos y los responsables de cada paso | Recorrido que concentra más de 100 fricciones graves por trimestre | 1,0 **FTE** (*Full-Time Equivalent*, equivalente a tiempo completo: una persona con todo su tiempo; aquí, dos analistas de experiencia y diseño de servicio a medio tiempo): US$6.000 al mes | Un mapa por semestre con dueño en cada paso | Se retira un mapa que nadie usó en dos trimestres |
| `INT-T05-02` Identificar fricciones | Cruzar eventos del recorrido con las bajas de I02; una fricción es grave si sus bajas son el doble de la base | Cada mes, con el cierre del día 8 hábil | 10 % del analista de evaluación que T01 asigna: US$600 al mes | Un catálogo de 24 fricciones, cada una con razón de bajas y dueño | Se desactiva una fricción cuya razón cae bajo 1,5 dos trimestres |
| `INT-T05-03` Definir estándares | Cinco estándares de experiencia con versión y dueño (abajo) | Una fricción grave con dueño asignado | Sin costo incremental: tiempo de Paloma | Bajar 2 pp por trimestre la fricción que toca | Se revisa si el CSAT baja de 4,0 o la fricción sube un trimestre |
| `INT-T05-04` Probar mejoras | Una prueba con grupo de comparación por cada estándar nuevo | Un estándar nuevo antes de extenderlo | US$1.500 por prueba | Detectar una baja de al menos 4 pp en la fricción | Se detiene si las quejas por contacto superan 5 por 1.000 |

**Los cinco estándares** que fijó `DEC-T05-003` el martes 19 de octubre de 2027:

1. La primera factura llega con su explicación (prorrateo y promoción) en 24 horas.
2. Toda visita se confirma el día anterior con una ventana de tres horas.
3. Quien contacta por un motivo no tiene que repetirlo: el agente ve el historial y el diagnóstico de red.
4. Toda promoción dice, en dólares, cuánto pagará el cliente cada uno de los primeros tres meses.
5. Siempre hay un canal por voz y uno por mensaje disponibles.

*Diagrama: **El ciclo cerrado de T05.** Cinco pasos: escuchar (encuestas y entrevistas; un agente observador junta lo que dicen), mapear un recorrido crítico, detectar la fricción que predice bajas cruzando con I02, fijar el estándar (Paloma lo escribe y G04 o G03 lo aplican por R046) y probar con un grupo de comparación. La flecha punteada devuelve lo medido a la escucha: es la **retroalimentación** (*feedback*) que cierra el ciclo.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/42-t05-experiencia-del-cliente.html#42-diagrama-4))

**Modo de operación.** En modo normal corre el cierre mensual del catálogo y la lectura trimestral de la encuesta; en modo **alerta** (el indicador sube dos meses seguidos) decide Paloma; si dos intervenciones chocan, manda D04 los lunes a las 9:00.

> **Laboratorio interactivo: NPS no es resultado**
>
> Compara el NPS de las ocho centrales con sus bajas y mira dónde no coinciden. Elige una regla (atender las centrales con NPS más bajo o las que más superan la meta de bajas) y cuántas se atienden, y mira qué parte del exceso de 1.050 bajas cubres. ¿Por qué Puerto, con el mejor NPS, tiene la tasa de bajas más alta?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/42-t05-experiencia-del-cliente.html#42-lab-2

## Capacidades

Una **capacidad** (*capability*) es algo que el sistema sabe o puede hacer, sin importar quién lo haga. Las de T05:

| Tipo | Capacidad | Existe / falta | Quién la presta |
|---|---|---|---|
| Humana | Entrevistar clientes y sintetizar lo aprendido | Existe | Paloma Ríos y una analista de experiencia |
| Humana | Diseño de servicio: convertir una fricción en un estándar aplicable | Falta: media persona | T05 contrata; T02 forma |
| Datos | Cruce por cliente de eventos del recorrido, tickets y bajas | Se construyó en la etapa 4 | T01 |
| Datos | Voz del cliente con consentimiento y sin datos personales en la herramienta | Existe | T05 con T06 |
| Tecnología | CRM con casos y contactos; plataforma de encuestas y mensajería | Existe | G06 y T09 |
| Agentes de IA | `ag-t05-observador` (resume lo que dicen los casos y las encuestas) y `ag-t05-evaluador` | En **modo sombra** (*shadow mode*: el agente calcula y propone, pero no actúa) desde octubre de 2027 | T03 |

## Roles

El **dueño del resultado** (*outcome owner*) es una persona: **Paloma Ríos**. No sustituye a los gerentes funcionales. Paloma conserva la **comunidad profesional** (*chapter*) de experiencia, que cuida el oficio.

| Rol | Quién | Dedicación a T05 | Decide |
|---|---|---|---|
| Dueña del resultado | Paloma Ríos | 50 % (15 % de I07, 10 % de G04, 10 % de T04, 5 % de I05 y 10 % de la comunidad) | Prioridades, estándares, qué recorrido se mapea |
| Analista de experiencia | Una persona del equipo de Paloma | 50 % a T05 y 50 % a I02 (el especialista en experiencia de Retención) | Qué fricción se propone al catálogo |
| Analista de la voz del cliente | Una persona del equipo | 100 % | Qué se pregunta y a quién |
| Analista de evaluación | El analista de evaluación que T01 asigna (equipo de evaluación de T01) | 10 % | Si una fricción es grave |
| Calidad de la cola | Paula (Contacto Uno) | 10 % | Auditoría de los estándares en la cola |
| Agentes de IA | `ag-t05-observador`, `ag-t05-evaluador` | Continua | Solo el nivel 1 |

El tiempo de Paloma suma 100 %: 50 % a T05, 15 % a I07, 10 % a G04, 10 % a T04, 5 % a I05 y 10 % a la comunidad. Si esas demandas chocan, D03 decide capacidad y D04 prioridad.

## Interfaces

Una **interfaz** (*interface*) es lo que un sistema le entrega a otro; el **contrato de interfaz** (*interface contract*) escribe cuánto, cuándo, con qué calidad y a quién se escala (el [capítulo 11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html) es el dueño de los tipos). Las de T05 son exactamente las del registro: ninguna de entrada y dos de salida.

| ID | Sentido | Tipo | Qué fluye | Contrato |
|---|---|---|---|---|
| R045 | De T05 a I02 | Habilitación | Conocimiento de la experiencia | `CI-R045`: cada trimestre, las fricciones graves con su razón de bajas y el guion de qué decirle al cliente que las sufrió |
| R046 | De T05 a G04 | Habilitación | Estándares de experiencia | `CI-R046`: los cinco estándares, con versión y estándar de CSAT de 4,2 |

**El contrato `CI-R046`.** Es el que le da sentido al sistema ante Atención: T05 define el estándar y G04 lo aplica. G04 audita una muestra de 40 contactos al mes (con Paula, la analista de calidad de Contacto Uno) y reporta el cumplimiento de cada estándar. Si el cumplimiento baja de 90 % dos meses seguidos, sube a D04 los lunes a las 9:00. El 4,2 es un estándar, no una meta de personas: hoy el CSAT es 3,9 y su límite, 4,0.

**El contrato `CI-R045`.** Retención usa ese conocimiento para decidir cuándo llamar y qué decir. Cada trimestre T05 le entrega las fricciones graves y las que más se repiten en los clientes en riesgo; I02 decide qué hace con ellas.

## Recursos

Los **recursos** son lo que el sistema necesita para operar: demanda, capacidad y costo.

| Recurso | Demanda / capacidad | Costo |
|---|---|---|
| Personas | 2,5 FTE: Paloma 0,5, analista de experiencia 0,5, analista de voz del cliente 1,0, diseño de servicio 0,5 | US$15.000 al mes (2,5 × US$6.000 de costo cargado), ya en las líneas de sus áreas |
| Plataforma de encuestas | 3.000 clientes por trimestre más una encuesta tras el caso | US$2.200 al mes, en la línea de tecnología (G06) |
| Entrevistas | 20 al trimestre, con US$60 de compensación | US$400 al mes |
| Una prueba de mejora | 2.000 clientes nuevos, una analista y mensajes | US$1.500 por prueba |
| Agentes | Dos agentes | US$900 al mes de plataforma y modelo |

**Demanda y capacidad.** Un recorrido se mapea con unas doce semanas de una persona: con 1,0 FTE, T05 hace dos por semestre. La demanda son tres críticos (alta, falla y cobro) y un cuarto en espera, el de la mudanza; por eso `DEC-T05-002` fijó los tres y dejó el cuarto para 2028. Las personas ya están en otras líneas. Los costos propios suman US$3.500 al mes, más US$1.500 por prueba. T05 no declara ahorros: su beneficio, menos bajas, se registra una sola vez en I02 (para evitar el **doble conteo**, *double counting*).

El **CAPEX** (*capital expenditure*, inversión) de T05 es cero.

## Decisiones y autonomía

La **autonomía acotada** (*bounded autonomy*) deja cada decisión en el nivel más bajo que no pone en riesgo el resultado. El [capítulo 12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html) explica los cuatro niveles.

| Nivel | Quién | Qué decide en T05 |
|---|---|---|
| 1. Automático | Los agentes | Agrupar casos y respuestas por tema, resumir una semana de voz del cliente, calcular las fricciones de cada cliente nuevo |
| 2. Operativo | Las analistas | Qué se pregunta en una encuesta, qué fricción se propone al catálogo, a quién se invita a una entrevista |
| 3. Dueña | Paloma Ríos | Un estándar nuevo o una versión nueva, qué recorrido se mapea, cuándo se retira una pregunta de la encuesta |
| 4. Gobierno | D02, D04, D03 | Cambiar la meta (D02); un estándar que choca con otro sistema (D04); más personas o presupuesto (D03) |

Las **acciones prohibidas** para un agente: enviar una encuesta, escribirle al cliente o cambiar un estándar sin una persona que apruebe, leer datos personales fuera de los campos autorizados y modificar sus propios umbrales. El **escalamiento** (*escalation*) sube un nivel si una fricción nueva supera los 100 clientes en un mes, o si una pregunta de la encuesta produce quejas.

## Observabilidad

La **observabilidad** (*observability*) es poder ver el estado del sistema y sus causas con datos confiables. Cada alerta debe terminar en una decisión.

| Alerta | Umbral | Responsable | Decisión |
|---|---|---|---|
| Fricciones graves | Más de 40 % del cierre mensual, o dos meses seguidos de aumento | Paloma | Revisar el catálogo y proponer un estándar |
| Una fricción nueva | Más de 100 clientes en un mes con razón de bajas de 2 o más | Analista de experiencia | Asignarle dueño y fecha |
| Estándar sin cumplir | Menos de 90 % de la muestra de 40 contactos, dos meses | Lidia Paz (G04) | Corregir la cola o subir a D04 |
| Datos faltantes | Menos del 95 % de los clientes nuevos con todos los eventos | Analista de evaluación de T01 | Mostrar el indicador como desconocido, no como bueno |

Un dato ausente se muestra como desconocido, nunca como bueno ([calidad del dato](https://aaramirez.github.io/definicion-de-indicadores/10-calidad-del-dato.html)).

## Evaluación

La **evaluación** (`EVALUATION.md`) responde si una intervención funcionó, no solo si el resultado mejoró. En diciembre de 2027 T05 **no tiene una evaluación propia** (etapa 4): solo evidencia observacional.

- **La caída del indicador, de 40 % a 27 %,** es real pero no es de T05. Las fricciones que bajaron fueron la visita repetida (de 25 % a 12,5 %, el trabajo de G03) y la falla recurrente (de 4.000 a 1.500 clientes, de G01). Las dos que T05 podría mover, la primera factura (de 14 % a 12 %) y el recontacto (de 12 % a 10 %), cayeron 2 pp por mejoras de otros sistemas. Cobrarse el resultado sería un error de **atribución** (*attribution*).
- **El NPS** cambió +4 puntos en el año, dentro del margen de ±5,9. No se atribuye nada.

**El plan de la primera prueba (`INT-T05-04`).** El aviso explicado de la primera factura: 1.000 clientes nuevos reciben el mensaje que explica el prorrateo y la promoción dentro de las 24 horas; otros 1.000 reciben lo de siempre. Se asignan al azar con un **grupo de control** (*control group*). Con la fricción en 12 %, 1.000 por grupo detectan (con potencia del 80 %) una baja de 4 pp o más; con 600, solo de 5,25 pp, y por eso `DEC-T05-004` fija 1.000. La regla se fija antes: **escalar** a todos los clientes nuevos si la fricción baja 4 pp o más y las quejas por contacto no suben de 5 por 1.000; **detener** si suben. Los experimentos se estudian en [«Analítica de datos para el negocio»](https://aaramirez.github.io/analitica-de-negocio/12-experimentos-ab.html) y los beneficios comprobados, en [«Gestión por resultados con IA»](https://aaramirez.github.io/gestion-por-resultados/12-beneficios-comprobados.html).

### Práctica (en la terminal): Mide qué fricciones predicen una baja y cuánto se mueve el NPS

Vas a calcular, con los datos de los 5.400 clientes nuevos del último trimestre de 2026, qué fricciones se asocian con bajas, y a comprobar si un cambio de NPS de +33 a +37 distingue algo del azar. Solo necesitas Python 3 (la biblioteca estándar, sin instalar nada). Guarda este programa como `friccion.py`:

```
from math import sqrt

NUEVOS = 5400
BASE_MES = 1.5  # bajas por cada 100 clientes al mes en toda la cartera

# (fricción, clientes nuevos que la sufrieron, bajas a 90 días entre ellos)
FRICCIONES = [
    ("Llamó para confirmar la visita", 1890, 85),
    ("Instalación de más de 5 días", 1188, 68),
    ("Un servicio adicional llegó tarde", 432, 26),
    ("Visita de instalación repetida", 1350, 134),
    ("Primera factura distinta de lo prometido", 756, 82),
    ("Dos o más contactos por lo mismo", 648, 82),
    ("Falla recurrente (3 o más en 30 días)", 216, 73),
]

def coma(x, d=1):
    return f"{x:.{d}f}".replace(".", ",")

def margen_nps(promotores, pasivos, detractores):
    n = promotores + pasivos + detractores
    p, d = promotores / n, detractores / n
    nps = 100 * (p - d)
    error = sqrt((p + d - (p - d) ** 2) / n)
    return nps, 100 * 1.96 * error, error, n

print("FRICCIONES Y BAJAS (90 días)")
sin_ninguna = 1.0
for nombre, n, bajas in FRICCIONES:
    tasa_mes = 100 * bajas / n / 3
    razon = tasa_mes / BASE_MES
    grave = razon >= 2
    if grave:
        sin_ninguna *= 1 - n / NUEVOS
    print(f"  {nombre}: {coma(tasa_mes)} bajas por 100 al mes, {coma(razon)} veces la base -> {'GRAVE' if grave else 'ruido'}")

independiente = 100 * (1 - sin_ninguna)
print(f"  Si las cuatro graves fueran independientes: {coma(independiente)} % de clientes con alguna")
print("  El indicador real de diciembre de 2026 es 40 %: las fricciones se juntan en los mismos clientes")

print()
print("NPS: ¿+33 a +37 es un cambio?")
nps0, m0, e0, n0 = margen_nps(600, 396, 204)
nps1, m1, e1, n1 = margen_nps(624, 396, 180)
dif = nps1 - nps0
margen_dif = 100 * 1.96 * sqrt(e0 ** 2 + e1 ** 2)
print(f"  Diciembre de 2026: NPS {coma(nps0, 0)} +/- {coma(m0)} ({n0} respuestas)")
print(f"  Diciembre de 2027: NPS {coma(nps1, 0)} +/- {coma(m1)} ({n1} respuestas)")
print(f"  Diferencia: {coma(dif, 0)} puntos, margen de la diferencia +/- {coma(margen_dif)}")
print("  ¿Se distingue del azar? " + ("sí" if abs(dif) > margen_dif else "no"))
```

```
# Windows
python friccion.py

# macOS y Linux
python3 friccion.py
```

1. Mira cuáles cuatro fricciones superan el doble de la base y cuántas veces la superan.
2. Cambia las bajas de «Llamó para confirmar la visita» de 85 a 171: ¿pasa a ser grave? Busca el umbral.
3. Sube las respuestas de la encuesta de 1.200 a 4.800 (multiplica por cuatro los promotores, pasivos y detractores, en las dos líneas) y mira cómo cambia el margen y la conclusión.
4. Cambia `if grave:` por `if True:` (suma todas las fricciones como si fueran graves) y mira cómo sube el porcentaje de clientes con alguna.

**Qué observar:** cuatro fricciones superan el doble de la base (la visita repetida, la primera factura, el recontacto y la falla recurrente) y las otras tres son ruido: llamar para confirmar la visita tiene exactamente la tasa de la cartera. Si las cuatro graves fueran independientes, 45,5 % de los clientes tendrían alguna; el real es 40 %, porque se juntan en los mismos clientes: por eso se cuentan clientes y no eventos. El NPS pasa de +33 a +37, pero cada medición tiene unos ±4 puntos y la diferencia, ±5,9: cuatro puntos no se distinguen del azar. Con 4.800 respuestas el margen baja a la mitad y esa diferencia sí contaría.

## Aprendizaje y gobierno

El **aprendizaje** (`LEARNING.md`) cambia cómo se opera. T05 registra tres, que viajan a T08 ([capítulo 45](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html)):

- `APR-T05-001`: el NPS casi no dice dónde se van los clientes (correlación de 0,05 entre las ocho centrales), así que quedó como contexto. Cambió el contrato: no tiene meta.
- `APR-T05-002`: predicen bajas las fricciones que se repiten (visita, contacto, falla) o cuestan dinero inesperado (la primera factura); las demoras y las llamadas de confirmación no. Solo cuatro son graves.
- `APR-T05-003`: una encuesta tras el caso mide al agente y no el recorrido. Por eso el principal cuenta hechos del recorrido.

El **gobierno** (`GOVERNANCE.md`) fija cuándo se revisa y cuándo se rediseña: `CR-T05 v1` es del 17 de agosto de 2027; el contrato se revisa cada trimestre con D05 y se versiona (la v2 incorporará el CES cuando tenga tres trimestres). ¿Deben fusionarse T05 y G04? Hoy no: sus resultados se miden por separado.

## Cómo se implementa, paso a paso

**Estado en diciembre de 2027.** T05 cerró la **etapa 4, instrumentar** (observable): el indicador se calcula solo cada día desde el 13 de diciembre y las alertas llevan a una decisión. Falta la etapa 5, **implementar**: los cinco estándares están publicados, pero no se capacitó todavía a las colas de Contacto Uno ni se lanzó la prueba. T05 está en la ola 3 (agosto a octubre de 2027) y empezó el lunes 2 de agosto.

Las **ocho etapas** del método, con lo que se hace en T05 (el [capítulo 10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) es el dueño del método):

| Etapa | Qué se hace | Quién | Plazo | Criterio que la cierra |
|---|---|---|---|---|
| 1. Definir | Línea base de 40 %, contrato y dueña | Paloma Ríos, Alicia Ferrán | 2 semanas | `CR-T05 v1` firmado |
| 2. Modelar | Catálogo de 24 fricciones y modelo causal | Paloma, analista de evaluación que T01 asigna | 5 semanas | Seis factores con signo, rezago y evidencia |
| 3. Diseñar | Cuatro intervenciones, roles y contratos CI-R045 y CI-R046 | Paloma, Renata Silva, Lidia Paz | 5 semanas | Modelo operativo y contratos aprobados |
| 4. Instrumentar | Indicador diario, encuesta con consentimiento, agente en modo sombra | T01, Iván Carrasco | 7 semanas | Indicadores solos y alertas probadas |
| 5. Implementar | Estándares aplicados, colas capacitadas y primera prueba | Paloma, Lidia, Mónica | 12 semanas | El piloto corre y se puede revertir |
| 6. Validar | Comparar el grupo con aviso y el grupo de control | Evaluador, analista de evaluación que T01 asigna | 6 semanas | Efecto probado y límites respetados |
| 7. Operar | Cadencia, excepciones y el indicador en meta | Paloma | Continuo | 20 % o menos tres meses seguidos |
| 8. Evolucionar | Pasar lecciones, versionar, revisar con D05 | Paloma, Silvana Ocampo | Trimestral | Mejoras verificadas y versionadas |

> **Laboratorio interactivo: La lista de implantación de T05**
>
> Marca los pasos cumplidos de T05 y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Parte de «Diciembre de 2027» (etapa 4 cerrada) y desmarca un paso de la etapa 3: mira cómo el sistema retrocede aunque haya pasos cumplidos más adelante.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/42-t05-experiencia-del-cliente.html#42-lab-3

## La tecnología que lo sostiene

Dónde vive cada pieza (las marcas son ejemplos públicos del mercado, a diciembre de 2026, nunca una recomendación):

- **CRM y tickets:** los contactos, los casos (`CS-20465`) y las visitas de cada cliente. Un CRM como Salesforce, Microsoft Dynamics 365 o HubSpot, y un gestor de servicios como Jira Service Management o ServiceNow.
- **Encuestas y mensajería:** el CSAT, el CES y la encuesta trimestral, con una herramienta como LimeSurvey (código abierto), consentimiento y solo el identificador del cliente.
- **Plataforma de datos y BI** (*Business Intelligence*, inteligencia de negocio: tableros e informes): cruza los eventos por cliente (dbt, Apache Airflow o PostgreSQL como ejemplos) y muestra el tablero (Metabase o Power BI).
- **Registro ESM** (*Enterprise System Management*, gestión de sistemas empresariales): guarda el contrato, el catálogo de fricciones y las decisiones; el capítulo 55 lo describe.

## Traspaso

El **traspaso** es lo que queda dicho para quien lea el expediente después.

- **Decisiones tomadas:** `DEC-T05-001` (martes 17 de agosto de 2027): el NPS no es meta ni mide personas. `DEC-T05-002` (martes 14 de septiembre): los tres primeros recorridos son alta, falla y cobro. `DEC-T05-003` (martes 19 de octubre): los cinco estándares y el estándar de CSAT de 4,2.
- **Pendientes:** `DEC-T05-004` (lanzar la prueba del aviso el 10 de enero de 2028, 1.000 y 1.000); capacitar a las colas de Contacto Uno; la meta de CES; no se propone ninguna meta de NPS.
- **Supuestos:** las bajas por fricción de los laboratorios y de la práctica son del caso, no medidas; el 40 % y el 27 % se calculan con el catálogo de cuatro fricciones graves; un cliente cuenta una vez aunque tenga varias.
- **Solicitudes a otros sistemas:** a G04, auditar 40 contactos al mes por estándar (`CI-R046`); a G03, la confirmación de visita con ventana de tres horas; a I05, la primera factura con su explicación; a T01, la tabla de eventos por cliente nuevo; a T06, revisar la encuesta y el consentimiento; a T08, registrar `APR-T05-001` a `003`.
- **El expediente para descargar:** el enlace «Descargar en Markdown» al pie de la página.

La idea clave: **la experiencia del cliente se mide por lo que le pasa en el recorrido y no por lo que dice una encuesta: se cuentan las fricciones que predicen una baja, se fija un estándar para cada una y se prueba antes de extenderlo.**

### Pruébate

- **¿Por qué el indicador principal de T05 cuenta clientes con una fricción grave y no un NPS o un CSAT?**
  Respuesta: Porque cuenta hechos del recorrido, no la percepción de quien responde, y el NPS casi no se relaciona con dónde se van los clientes (correlación de 0,05 entre las ocho centrales).
- **¿Qué hace grave a una fricción y cuáles son las cuatro del caso?**
  Respuesta: Una fricción es grave si sus bajas son el doble de la base o más: la visita de instalación repetida, la primera factura distinta de lo prometido, el contacto repetido por el mismo motivo y la falla recurrente.
- **El indicador bajó de 40 % a 27 %. ¿Es un logro de T05?**
  Respuesta: No: bajó sobre todo por G03 (visitas repetidas de 25 % a 12,5 %) y G01 (fallas recurrentes de 4.000 a 1.500 clientes). Cobrárselo sería un error de atribución; T05 aún no tiene prueba propia.
- **¿Por qué `DEC-T05-004` fija 1.000 clientes por grupo y no 600?**
  Respuesta: Porque con una fricción del 12 %, 600 por grupo solo detectan 5,25 pp y el efecto esperado es 4; con 1.000 se detectan 4 pp.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es un mapa de recorrido o de servicio (*service blueprint*) y en qué se diferencia de un diagrama de proceso?
   Pista: busca «service blueprint Shostack 1984».
2. ¿Qué es el CES y por qué se recomendó medir el esfuerzo en lugar de la satisfacción «deleite»?
   Pista: busca «Stop Trying to Delight Your Customers».
3. ¿Cómo se prueba si la diferencia entre dos proporciones (por ejemplo, la fricción de dos grupos) es real o azar?
   Pista: busca «two-proportion z-test».
4. ¿Qué es el sesgo de supervivencia y cómo distorsionaría un indicador que solo mira a quienes siguen siendo clientes?
   Pista: busca «survivorship bias».
5. ¿Qué pautas de accesibilidad web existen y qué canal alternativo exige una encuesta?
   Pista: busca «WCAG 2.2».

### Para saber más

- [The One Number You Need to Grow (Frederick Reichheld, HBR 2003)](https://hbr.org/2003/12/the-one-number-you-need-to-grow) · artículo original del NPS
- [Stop Trying to Delight Your Customers (Dixon, Freeman y Toman, HBR 2010)](https://hbr.org/2010/07/stop-trying-to-delight-your-customers) · artículo sobre el esfuerzo del cliente
- [Customer journey (Wikipedia)](https://en.wikipedia.org/wiki/Customer_journey) · el recorrido del cliente
- [Ley de Goodhart (Wikipedia)](https://en.wikipedia.org/wiki/Goodhart%27s_law) · cuando la medida se vuelve meta
