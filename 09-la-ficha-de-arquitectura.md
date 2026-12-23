---
titulo: "La ficha de arquitectura del sistema: doce componentes, trece documentos y ocho etapas"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 09 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# La ficha de arquitectura del sistema: doce componentes, trece documentos y ocho etapas

*El miércoles 6 de enero de 2027, Silvana Ocampo, la arquitecta de sistemas de Fibra Ejemplo, le muestra a Alicia Ferrán una hoja con doce renglones. Alicia coordina la gestión de resultados y tiene que lograr que los dueños de treinta y cinco sistemas los describan de la misma manera, para que cualquiera pueda abrir cualquiera de las treinta y cinco páginas y saber dónde está el contrato, dónde las causas y dónde las decisiones. Este capítulo recorre esa hoja: los doce componentes de la ficha, los trece documentos del expediente, la ficha ejecutiva de una página, las ocho etapas y los identificadores. Harás dos laboratorios y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El miércoles 6 de enero de 2027, **Silvana Ocampo** pone sobre la mesa de **Alicia Ferrán** una hoja con doce renglones. Silvana es la arquitecta de sistemas de **Fibra Ejemplo** (el operador ficticio de fibra óptica de este caso: unos 100.000 clientes en tres ciudades; la historia, como todas las cifras, es **ilustrativa**). Alicia acaba de recibir un rol nuevo, gerente de gestión de resultados, y su primer problema es práctico: la dirección fijó el lunes 4 de enero tres metas y va a haber treinta y cinco sistemas, cada uno con un dueño (una persona puede serlo de más de uno). Si cada uno describe su sistema a su manera, nadie podrá comparar dos sistemas, conectarlos ni saber cuál está más avanzado. La hoja de Silvana es la respuesta: una **ficha** con las mismas doce preguntas para todos.

**Una propuesta, no una norma.** La ficha de doce componentes, los trece documentos del expediente y las ocho etapas son una propuesta de este caso, una forma de ordenar el trabajo que se probó en Fibra Ejemplo; ningún organismo la exige. Tiene antecedentes públicos que se nombran más abajo, y una empresa real la adaptaría. Lo que sí vale en cualquier empresa es la idea de fondo: una estructura común hace comparables a sistemas distintos.

## Una anatomía común para comparar y conectar sistemas

Piensa en la historia clínica de un hospital. Cada médico de guardia abre la ficha de un paciente que nunca vio y sabe dónde están las alergias, los medicamentos, los últimos análisis y quién es el médico responsable. No lee la ficha como una novela: va al renglón que necesita. El contenido cambia de un paciente a otro, pero la **forma** es la misma, y esa forma es lo que permite que un desconocido actúe a las tres de la mañana.

La **ficha de arquitectura del sistema** (*FAS, System Architecture Sheet*; la sigla se usa como nombre propio del modelo) es esa forma para un sistema de Fibra Ejemplo. Un **sistema orientado a resultados** (*outcome-oriented system*) es un conjunto de personas, agentes, datos, reglas y recursos que produce un **resultado** (*outcome*) propio, con un dueño y un ciclo cerrado de medir, decidir, intervenir y aprender; lo trata a fondo el [capítulo 7](https://aaramirez.github.io/telco-red-de-sistemas/07-el-sistema-orientado-a-resultados.html) y lo distingue de un departamento o un software el [capítulo 6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html). La ficha responde, para cada uno de los 35 sistemas, doce preguntas.

Dos razones para exigirla igual a todos. La primera es **comparar**: con la misma forma, la dueña de retención y el dueño de abastecimiento pueden mirar cómo definió cada uno su meta y ver quién dejó un hueco. La segunda es **conectar**: el [mapa de 35 sistemas](https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html) tiene 77 relaciones, y cada relación se firma entre dos fichas. Si las fichas tuvieran formas distintas, ese contrato sería una negociación de idiomas.

El enfoque no sale de la nada. La norma **ISO/IEC/IEEE 42010** (*Architecture description*, la descripción de arquitecturas de sistemas y de software) pide describir cada arquitectura desde el punto de vista de quienes tienen interés en ella, con vistas definidas de antemano ([resumen en Wikipedia](https://en.wikipedia.org/wiki/ISO/IEC_42010)). La plantilla **arc42** ofrece una estructura fija de doce secciones para documentar arquitecturas de software ([arc42.org](https://arc42.org/)). Y los **registros de decisiones de arquitectura** (*ADR, Architecture Decision Records*, que propuso Michael Nygard en 2011) enseñan a dejar cada decisión escrita junto a su razón ([adr.github.io](https://adr.github.io/)). La FAS toma de las tres la misma idea (una estructura fija y una decisión que deja huella) y la aplica a algo distinto: no un programa, sino una parte de la empresa que produce un resultado.

*Diagrama: **Los doce componentes de la FAS y los trece documentos.** Tres bandas de arriba abajo. «Qué se busca» reúne identidad y propósito (`SYSTEM.md`), contrato de resultados (`OUTCOMES.md`) y modelo causal (`CAUSAL_MODEL.md`). «Cómo se actúa» reúne intervenciones y modo de operación (`OPERATING_MODEL.md`), capacidades (`CAPABILITIES.md`), roles (`ROLES.md`), interfaces (`INTERFACES.md`) y recursos (`RESOURCES.md`). «Cómo se decide, se mide y se aprende» reúne decisiones y autonomía (`DECISIONS.md`), observabilidad y control (`OBSERVABILITY.md`), evaluación y aprendizaje (`EVALUATION.md` y `LEARNING.md`, dos documentos para un componente) y gobierno (`GOVERNANCE.md`). Doce componentes, trece documentos.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html#09-diagrama-1))

## Los componentes, uno por uno, con el ejemplo de retención

Un componente es una pregunta que el sistema tiene que saber contestar. La tabla los recorre con el sistema que usa todo el caso como ejemplo, **I02 Retención de Clientes**, cuya dueña es **Renata Silva**. Cada fila trae el documento donde vive la respuesta. Los términos se explican la primera vez que aparecen; los capítulos de la parte 2 los desarrollan.

| N.º | Componente | La pregunta que contesta | Documento | En I02 |
|---|---|---|---|---|
| 1 | Identidad y propósito | ¿Para qué existe, quién responde y qué queda dentro y fuera? | `SYSTEM.md` | Reducir y sostener las bajas; no arregla la red ni fija precios |
| 2 | Contrato de resultados | ¿Qué resultado se compromete, con qué línea base, meta y límites? | `OUTCOMES.md` | `CR-I02`: churn de 1,5 % a menos de 0,5 % |
| 3 | Modelo causal | ¿Qué causas mueven el resultado, con qué signo y rezago? | `CAUSAL_MODEL.md` | Seis causas de baja, cada una con su meta |
| 4 | Intervenciones y modo de operación | ¿Qué se hace cuando aparece cada causa? | `OPERATING_MODEL.md` | Cinco intervenciones, de `INT-I02-01` a `INT-I02-05` |
| 5 | Capacidades (*capabilities*) | ¿Qué hay que saber y poder hacer, y quién lo presta? | `CAPABILITIES.md` | Predecir riesgo, diagnosticar fallas por cliente, ofrecer en el contacto |
| 6 | Roles | ¿Quién hace qué, con qué autoridad y qué dedicación? | `ROLES.md` | Núcleo de cinco roles y seis aportes de otros equipos |
| 7 | Interfaces (*interfaces*) | ¿Qué recibe de otros sistemas y qué les entrega? | `INTERFACES.md` | Siete contratos de entrada y dos de salida |
| 8 | Recursos | ¿Cuánta demanda y cuánta capacidad hay, y a qué costo? | `RESOURCES.md` | Horas protegidas, presupuesto de intervenciones |
| 9 | Decisiones y autonomía acotada (*bounded autonomy*) | ¿Qué decide un agente, un operador, la dueña y el gobierno? | `DECISIONS.md` | La matriz de decisiones y el registro `DEC-I02-NNN` |
| 10 | Observabilidad y control (*observability*) | ¿Cómo se sabe qué pasa y cuándo suena una alarma? | `OBSERVABILITY.md` | Churn diario y por causa, alertas que terminan en una decisión |
| 11 | Evaluación y aprendizaje | ¿Cómo se prueba que algo funcionó y qué se cambia al aprender? | `EVALUATION.md` y `LEARNING.md` | El piloto con grupo de control (*control group*, clientes parecidos a los que no se les hace nada); `APR-I02-NNN` |
| 12 | Gobierno | ¿Quién aprueba cambios, cómo evoluciona y cuándo se rediseña? | `GOVERNANCE.md` | Revisión mensual de D02 y trimestral de D05 |

Tres detalles de la tabla merecen una mirada.

**El contrato de resultados** (*outcome contract*) es el componente 2 y el eje del expediente: nombra al **dueño del resultado** (*outcome owner*), fija la **línea base** (*baseline*, el punto de partida con su fecha), la **meta** (*target*) y los **límites** (*guardrails*, lo que no se puede degradar para lograr la meta). El [capítulo 4 de «Gestión por resultados con IA»](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html) lo explica campo por campo; aquí se usa como ficha. El de I02 es `CR-I02`, y su versión vigente a fines de 2027 es la 2.

**El modelo causal** (*causal model*) es el componente 3: las causas del resultado con su signo (si una sube, el resultado sube o baja), su rezago (cuánto tarda en notarse) y su evidencia. Dice cuáles causas se pueden mover: cada una de esas es una **palanca** (*lever*), y cada acción sobre una palanca es una **intervención** (*intervention*), componente 4. La secuencia es siempre la misma: resultado, causas, palancas, intervenciones.

**Evaluación y aprendizaje** son un solo componente con dos documentos. Evaluar es contestar si una intervención produjo el efecto, con una comparación honesta; aprender es cambiar algo (una regla, un modelo, una oferta) por lo que se supo. Se separan en dos archivos porque los escriben en momentos distintos y los lee gente distinta: de ahí que los **doce** componentes sean **trece** documentos.

> **Imagínalo así.** Una receta de cocina tiene siempre las mismas partes: nombre del plato, para cuántos, ingredientes, pasos, tiempos y cómo saber que está lista. Con esa forma, dos cocineros que nunca se vieron pueden hacer el mismo plato. La ficha de arquitectura es la forma de la receta; el sistema de retención y el de abastecimiento son platos distintos con la misma hoja.

## Resultado, entregable, insumo, proceso, límite y salud: lo que mide cada indicador

Un expediente suele llenarse de indicadores, y la mayoría no son lo mismo. La confusión entre ellos es una de las causas más comunes de metas que hacen daño: cuando se premia el número equivocado, el número mejora y el resultado no. La FAS distingue seis tipos, y el componente 10 (observabilidad) los separa en su diccionario.

- **Resultado** (*outcome*): el cambio verificable de valor. Es lo que le importa a la empresa. En I02, el churn mensual.
- **Entregable** (*output*): lo que el sistema produce de inmediato, como un contacto o un diagnóstico. Prueba que se hizo algo, no que sirvió.
- **Insumo** (*input*): lo que se pone para producir, como horas protegidas, presupuesto o herramientas.
- **Proceso** (*process*): el tiempo o el flujo de una secuencia de pasos, útil para diagnosticar dónde se atasca algo.
- **Límite** (*guardrail*): lo que no puede empeorar mientras se persigue la meta, como el margen o la experiencia del cliente.
- **Salud** (*health*): la calidad del propio sistema de medición, como si el dato llega completo y a tiempo.

Con I02 se ve la diferencia. El **churn** (tasa de bajas) mensual es el resultado: bajas del mes ÷ clientes activos al inicio del mes. En diciembre de 2026 son 1.500 bajas ÷ 100.000 clientes = 1,5 %. El porcentaje de clientes de riesgo alto contactados en 48 horas es un entregable. Las horas de ingeniería de red protegidas son un insumo. El tiempo de diagnóstico de una falla es un proceso (el contrato con G01 pide 4 horas hábiles). El margen por cliente retenido y las quejas por contacto son límites. Y el porcentaje de bajas con una causa registrada es salud: si falta, el churn sigue calculándose, pero ya no se puede explicar.

También se distinguen por su momento. Un **indicador adelantado** (*leading indicator*) se mueve antes del resultado y avisa (las fallas repetidas de un cliente anteceden a su baja); un **indicador rezagado** (*lagging indicator*) llega después y confirma (la baja misma). Los entregables y los procesos suelen ser adelantados; el resultado, rezagado. Cuando falta un dato, el expediente no lo cuenta como éxito: lo marca **desconocido**.

Sobre las metas que hacen daño se escribió mucho. La **ley de Goodhart** (Charles Goodhart, 1975; con la formulación de Marilyn Strathern en 1997: «cuando una medida se convierte en objetivo, deja de ser una buena medida») advierte que premiar un entregable (cuántas llamadas de retención se hicieron) invita a hacer llamadas inútiles. Por eso el contrato premia el resultado y vigila los límites. Cómo se escribe la ficha de cada indicador está en [«Definir indicadores»](https://aaramirez.github.io/definicion-de-indicadores/03-la-ficha-tecnica.html); aquí basta con el nombre estable: `KPI.<ID>.<NOMBRE>` (KPI, *Key Performance Indicator*, indicador clave de desempeño), como `KPI.I02.CHURN_MENSUAL`.

*Diagrama: **Los seis tipos de indicador en I02.** Una cadena de izquierda a derecha: el insumo (horas de red protegidas, 30 % de Carlos Medina) alimenta el proceso (diagnóstico de una falla en 4 horas hábiles), que produce el entregable (clientes de riesgo alto contactados en 48 horas), que debería mover el resultado (churn mensual de 1,5 % a menos de 0,5 %). Debajo, dos franjas: los límites (margen por cliente retenido, quejas por contacto) vigilan que el resultado no se logre dañando otra cosa, y la salud (bajas con causa registrada) vigila que se pueda medir.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html#09-diagrama-2))

## Las ocho etapas: definición, modelado, diseño, instrumentación, implementación, validación, operación y evolución

Un sistema no nace completo. La FAS marca ocho etapas con un nombre de verbo, un estado que se alcanza al cerrarlas y un criterio que dice cuándo se cierra. El [capítulo 10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) es el dueño del método y los recorre paso a paso; aquí interesa la escalera, porque es la que cada expediente cuenta en su sección de implantación y la que usa el laboratorio de todos los capítulos de sistema.

| N.º | Etapa | Estado al cerrarla | Se cierra cuando |
|---|---|---|---|
| 1 | Definir | constituido | el contrato de resultados tiene línea base, fuente, meta, límites y dueño aceptado |
| 2 | Modelar | resultado comprendido | las causas principales tienen signo, rezago, evidencia y lo que no se sabe |
| 3 | Diseñar | modelo operativo aprobado | intervenciones, roles, decisiones y contratos con los vecinos aprobados |
| 4 | Instrumentar | observable | los indicadores se calculan solos, con fuente y calidad, y las alertas llevan a una decisión |
| 5 | Implementar | operativo | el piloto corre con procedimientos, capacitación y forma de revertirlo |
| 6 | Validar | efectivo | el efecto se probó contra una comparación y los límites se respetaron |
| 7 | Operar | bajo control | la cadencia funciona y cada excepción termina en una decisión registrada |
| 8 | Evolucionar | adaptativo | lo aprendido cambió procesos, políticas, modelos o el propio sistema |

Dos reglas hacen que la escalera sea útil. La primera: **las etapas se cierran en orden**. Un paso suelto de una etapa posterior (por ejemplo, un agente ya programado) no adelanta al sistema si la etapa anterior sigue abierta. La segunda: **son iterativas**. Un sistema en operación vuelve a modelar cuando su entorno cambia; por eso la etapa 8 no es un final, sino el regreso al principio con más información.

A diciembre de 2027, la escalera de Fibra Ejemplo se ve así: S01, T01, T10 y D02 cerraron la etapa 7; I02, S02, S03, I01, I05, G01, G04 y otros cerraron la 6; S00, D01 y D05 cerraron la 2, porque su ola empezó en noviembre; I06, I07 y T04 también la 2, porque empezaron en agosto. Cada capítulo de sistema dice en qué etapa está y qué le falta.

*Diagrama: **Las ocho etapas del método.** Ocho escalones en dos filas de cuatro, numerados del 1 al 8. En cada uno, el verbo (definir, modelar, diseñar, instrumentar, implementar, validar, operar, evolucionar) y el estado que se alcanza al cerrarlo (constituido, resultado comprendido, modelo operativo aprobado, observable, operativo, efectivo, bajo control, adaptativo). Una flecha de regreso va de la etapa 8 a la 2: lo aprendido vuelve a modelar el sistema.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html#09-diagrama-3))

## Criterios de salida verificables: un documento no prueba que el sistema funcione

Aquí está el punto más fácil de olvidar. Un expediente de trece documentos completos no es un sistema que funciona: es un expediente. La FAS lo dice con una regla: **cada etapa cierra con evidencia, no con un archivo**. Los criterios de aceptación se agrupan en cuatro revisiones, una por bloque de etapas, y cada control tiene un estado, que no puede ser «cumplido» por mera existencia de un documento.

| Revisión | Etapas | Qué se comprueba | Evidencia que cuenta | Evidencia que no cuenta |
|---|---|---|---|---|
| Definición y modelado | 1 y 2 | Identidad, resultado, límites, causalidad, factibilidad | Contrato firmado por el dueño y por D02; causas con datos | Un modelo causal sin evidencia ni incertidumbre |
| Diseño y recursos | 3 | Intervenciones, capacidades, roles, interfaces, recursos, decisiones | Contratos aprobados por **ambos** extremos; dedicación acordada con el jefe funcional | Una lista de roles sin nombres ni porcentajes |
| Instrumentación e implementación | 4 y 5 | Datos, conciliación, alertas, pruebas, operación, despliegue de agentes | Un indicador que se calcula solo y cuadra con contabilidad; un piloto con forma de revertirlo | Un tablero armado a mano una vez |
| Validación y evolución | 6, 7 y 8 | Impacto, sostenibilidad, aprendizaje, gobierno, traspaso | Un efecto medido contra un grupo de comparación; lecciones que cambiaron algo | «Mejoró» sin comparación |

> **Laboratorio interactivo: La etapa real**
>
> Cada etapa tiene un renglón de «documento» (lo que dice el expediente) y uno de «prueba» (lo que demuestra que funciona). Marca lo que tiene un sistema y mira dos etapas: la que dice su documento y la real, que solo avanza con pruebas. Empieza con «Papel completo» y después compara con I02 y con S00 en diciembre de 2027.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html#09-lab-1

Cada control de estas revisiones termina en uno de cinco estados: **pasa** (evidencia verificable), **no pasa**, **pendiente** (falta un dato o una decisión), **no aplica** (con una justificación aprobada) y **no ejecutado** (la prueba existe en papel y todavía no se corrió). Un mal hábito es marcar «pasa» porque el documento existe; la regla manda lo contrario: sin evidencia, el control queda pendiente o no ejecutado, y se escribe así.

El ejemplo clásico de I02: el modo sombra de un agente. Un **agente de IA** (*AI agent*, de inteligencia artificial) es un rol digital dentro de un sistema, nunca un sistema. El **modo sombra** (*shadow mode*) es probarlo calculando sus recomendaciones sin ejecutar nada, para compararlas con lo que luego hacen las personas. Si el expediente dice «el predictor está en producción», pero nadie midió cuántas de sus alertas acertaron, el control de despliegue está **no ejecutado**, aunque el agente corra todos los días.

Para una prueba de que el criterio es de verdad, el equipo de Silvana usa una pregunta: **¿qué evidencia mostraría un auditor que nunca vio la empresa?** Si la respuesta es «el documento», no pasa. Si es «el cálculo del indicador con su fuente, la comparación con el grupo de control y el registro de la decisión que se tomó», pasa.

*Diagrama: **Lo que cuenta y lo que no cuenta como evidencia.** Cuatro filas, una por revisión (definición y modelado, diseño y recursos, instrumentación e implementación, validación y evolución). A la izquierda, en verde, la evidencia que cierra la etapa: contrato firmado, contratos aprobados por ambos extremos, indicador que cuadra con contabilidad, efecto medido contra un grupo de comparación. A la derecha, en naranja, lo que se confunde con ella: un documento sin evidencia, una lista de roles sin nombres, un tablero armado a mano, un «mejoró» sin comparación.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html#09-diagrama-4))

## La ficha ejecutiva de una página y los documentos de detalle

Los trece documentos son para quien opera el sistema. La directora general no tiene tiempo de leerlos, y no debería. Para eso existe la **ficha ejecutiva** (`FAS_EXEC.md`), una o dos páginas que resumen el sistema con los mismos campos en todos los expedientes. Es el único documento que lee la dirección; los demás se abren solo cuando una pregunta de la ficha lo pide.

La ficha ejecutiva tiene siete bloques: el **resultado y la situación** (fórmula, línea base, meta, valor real, brecha y límite, con su fuente), el **propósito, alcance y dueño**, **qué está causando la brecha** (como máximo tres factores, con evidencia y duda), la **decisión requerida** (alternativas, recomendación, quién decide y para cuándo), las **dependencias y capacidades críticas**, la **evidencia y el criterio de éxito** y los **pendientes que bloquean**. Cada campo vacío tiene una consecuencia: por ejemplo, sin «quién decide» la decisión no se toma.

La de I02 tras el cierre de noviembre de 2027, con cifras ilustrativas, diría así: el churn de noviembre fue **0,46 %** (521 bajas con 113.197 clientes al inicio del mes); el límite estricto era de 565 bajas y la meta interna, de 0,45 %, es de 510. La brecha frente a la meta interna es de **11 bajas**: no incumple el límite, pero deja poco colchón. Van tres meses seguidos por debajo del 0,5 % (septiembre, octubre y noviembre), y el criterio de éxito pide seis, que se cumplirían en febrero de 2028 si se sostiene. La decisión requerida: mantener la meta interna en 0,45 % hasta cumplir los seis meses o bajarla a 0,40 % para ganar colchón; decide D02 a propuesta de Renata Silva, que recomienda mantenerla.

*Diagrama: **La ficha ejecutiva de I02 en una página.** Cuatro bloques. Arriba a la izquierda, el resultado: churn de noviembre de 2027 de 0,46 % (521 bajas), contra una línea base del 1,5 %, un límite de 565 y una meta interna de 510. Arriba a la derecha, el propósito y la dueña (Renata Silva). Abajo a la izquierda, la decisión requerida, con dos alternativas, una recomendación y quién decide (D02, a propuesta de Renata Silva). Abajo a la derecha, las dependencias críticas (G01, G04, I05, T01 y T03) y el criterio de éxito de seis meses seguidos.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html#09-diagrama-5))

> **Laboratorio interactivo: La ficha ejecutiva**
>
> Completa la ficha ejecutiva de I02 campo por campo. Cada campo tiene tres opciones: vacío, vago (el que suele salir en un primer borrador) o preciso. Algunos campos bloquean la aprobación y otros solo la mejoran. Parte del borrador y mira qué campos impiden aprobarla.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html#09-lab-2

Los documentos de detalle completan la ficha. Los trece, con su nombre de archivo, son: la identidad y el propósito (`SYSTEM.md`), el contrato de resultados (`OUTCOMES.md`), el modelo causal (`CAUSAL_MODEL.md`), el modelo de operación (`OPERATING_MODEL.md`), las capacidades (`CAPABILITIES.md`), los roles (`ROLES.md`), las interfaces (`INTERFACES.md`), los recursos (`RESOURCES.md`), las decisiones (`DECISIONS.md`), la observabilidad (`OBSERVABILITY.md`), la evaluación (`EVALUATION.md`), el aprendizaje (`LEARNING.md`) y el gobierno (`GOVERNANCE.md`). A ellos se suma el **traspaso** (`HANDOFF.md`): la nota de cierre de cada versión del expediente, con las decisiones tomadas (con su `DEC-`), los pendientes, los supuestos, lo que se le pide a otros sistemas y lo que se necesita para que otra persona retome el trabajo sin preguntarle a nadie.

La regla de diseño es que cada documento sea **corto, accionable y enlazado**: no repite lo que otro ya dice, apunta a él. El expediente es modular para que lo lean tanto personas como programas: las tablas se pueden extraer y cargar en el registro.

## Identificadores estables: sistema, relación, indicador, intervención, capacidad, rol, decisión, evidencia y experimento

Si el expediente es una colección de documentos, lo que lo une son los identificadores. Cada cosa que se puede citar tiene un nombre que no cambia, porque lo cita otra ficha, un tablero o un agente. La convención de este caso es esta:

| Qué identifica | Forma | Ejemplo |
|---|---|---|
| Sistema | letra y dos dígitos (S, I, G, T, D) | `I02` |
| Relación entre dos sistemas | `R` y tres dígitos | `R014` (de G01 a I02) |
| Contrato de resultados | `CR-<ID>` y versión | `CR-I02 v2` |
| Indicador | `KPI.<ID>.<NOMBRE>` | `KPI.I02.CHURN_MENSUAL` |
| Contrato de interfaz (*interface contract*) | `CI-<R…>` | `CI-R014` |
| Intervención | `INT-<ID>-NN` | `INT-I02-02` |
| Capacidad | `CAP-<ID>-NN` | `CAP-I02-01` |
| Rol | `ROL-<ID>-NN` | `ROL-I02-01` |
| Decisión | `DEC-<ID>-NNN` | `DEC-I02-002` |
| Evidencia | `EVD-<ID>-NNN` | `EVD-I02-001` |
| Experimento | `EXP-<ID>-NN` | `EXP-I02-01` |
| Aprendizaje | `APR-<ID>-NNN` | `APR-I02-001` |

Los identificadores cumplen una promesa: **nunca se reutilizan y nunca se renumeran**. Una decisión revocada sigue en el registro, con su estado. Una versión nueva del contrato (`CR-I02 v3`) no borra la v2. Así, cuando en febrero de 2028 alguien pregunte por qué la meta interna bajó a 0,40 %, el rastro está en la `DEC-` correspondiente, con su fecha, su evidencia y su dueña.

*Diagrama: **Cómo se lee un identificador.** Tres identificadores desarmados en sus partes: `KPI.I02.CHURN_MENSUAL` (el tipo, el sistema dueño y el nombre del indicador), `CI-R014` (el contrato de interfaz de la relación R014, entre G01 y I02) y `DEC-I02-002` (la decisión número 2 de I02, la de ampliar el piloto a las ocho centrales). Debajo, la promesa: no se reutilizan ni se renumeran.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html#09-diagrama-6))

### Práctica (en la terminal): Validar los identificadores de un expediente con Python

Vas a escribir un script con la biblioteca estándar de Python (sin instalar nada) que clasifica una lista de identificadores del expediente de I02 y marca los que no cumplen la convención. Necesitas Python 3. Guarda el script como `validar_ids.py` y ejecútalo:

```
import re

SISTEMA = r"(?:S0[0-3]|I0[1-8]|G0[1-8]|T(?:0[1-9]|10)|D0[1-5])"
PATRONES = {
    "sistema": rf"^{SISTEMA}$",
    "relación": r"^R\d{3}$",
    "contrato de resultados": rf"^CR-{SISTEMA}(?: v\d+)?$",
    "indicador": rf"^KPI\.{SISTEMA}\.[A-Z0-9_]+$",
    "contrato de interfaz": r"^CI-R\d{3}$",
    "intervención": rf"^INT-{SISTEMA}-\d{{2}}$",
    "capacidad": rf"^CAP-{SISTEMA}-\d{{2}}$",
    "rol": rf"^ROL-{SISTEMA}-\d{{2}}$",
    "decisión": rf"^DEC-{SISTEMA}-\d{{3}}$",
    "evidencia": rf"^EVD-{SISTEMA}-\d{{3}}$",
    "experimento": rf"^EXP-{SISTEMA}-\d{{2}}$",
    "aprendizaje": rf"^APR-{SISTEMA}-\d{{3}}$",
}

IDS = ["I02", "R014", "CR-I02 v2", "KPI.I02.CHURN_MENSUAL", "CI-R014",
       "INT-I02-02", "DEC-I02-002", "APR-I02-001",
       "KPI.I02.churn mensual", "CI-014", "DEC-I02-2", "R078", "I09", "INT-I02-2"]

def clasificar(texto):
    for tipo, patron in PATRONES.items():
        if re.match(patron, texto):
            if tipo in ("relación", "contrato de interfaz"):
                numero = int(re.search(r"R(\d{3})", texto).group(1))
                if not 1 <= numero <= 77:
                    return None
            return tipo
    return None

for texto in IDS:
    tipo = clasificar(texto)
    print(f"{texto:26} {'OK  ' + tipo if tipo else 'NO PASA'}")
```

```
# Windows
python validar_ids.py

# macOS y Linux
python3 validar_ids.py
```

1. Ejecútalo y mira cuáles pasan y cuáles no. Los primeros ocho son del expediente de I02 y deben pasar todos.
2. Mira por qué falla cada uno de los seis últimos: minúsculas y un espacio en el nombre del indicador, un contrato sin la `R`, una decisión con un dígito, una relación fuera del rango R001 a R077, un sistema que no existe (hay 35, y el último de gobierno es `D05`) y una intervención con un dígito.
3. Agrega a la lista un identificador nuevo que se te ocurra para otro sistema, por ejemplo `INT-G03-01`, y comprueba que pasa.

**Qué observar:** el script no sabe nada de telecomunicaciones: solo aplica la convención. Eso es lo que hace un registro cuando recibe un expediente nuevo: rechaza un identificador mal formado antes de que otra ficha lo cite. Un identificador roto no falla en voz alta; falla meses después, cuando un tablero no encuentra la decisión que busca.

## Cómo están hechos los 35 expedientes de este caso y cómo descargarlos

Los capítulos 18 a 52 de este caso son los 35 expedientes. No hay un expediente aparte y un capítulo que lo cuenta: **el capítulo es el expediente**. Cada uno sigue las mismas diecisiete secciones, y cada sección corresponde a uno o más de los trece documentos: la idea con una analogía y la ficha ejecutiva (`FAS_EXEC.md`); identidad y límites (`SYSTEM.md`); contrato de resultados (`OUTCOMES.md`); modelo causal (`CAUSAL_MODEL.md`); intervenciones y modo de operación (`OPERATING_MODEL.md`); capacidades (`CAPABILITIES.md`); roles (`ROLES.md`); interfaces (`INTERFACES.md`); recursos (`RESOURCES.md`); decisiones y autonomía (`DECISIONS.md`); observabilidad (`OBSERVABILITY.md`); evaluación (`EVALUATION.md`); aprendizaje y gobierno (`LEARNING.md` y `GOVERNANCE.md`); cómo se implementa, paso a paso; la tecnología que lo sostiene; y el traspaso (`HANDOFF.md`).

Cada página se puede **descargar en Markdown** (el enlace «Descargar en Markdown» de la página) para usarla como plantilla de un sistema propio. Para un lector de otra empresa, eso es lo más útil: copiar la estructura, vaciar los datos de Fibra Ejemplo y llenar los suyos. El [capítulo 17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html) enseña el orden de lectura y cómo se marcan los supuestos y los pendientes.

> **En la práctica.** Un expediente en Markdown, versionado en un repositorio de **Git** (el sistema de control de versiones), da historial, revisión y autoría sin comprar nada. Las tablas se cargan en el **registro ESM** (de *Enterprise System Management*, gestión de sistemas empresariales), la plataforma que describe el [capítulo 55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html): un registro de sistemas, resultados, relaciones, contratos, decisiones y evaluaciones, que no reemplaza al **CRM** (*Customer Relationship Management*, gestión de la relación con clientes), al **BSS** (*Business Support Systems*, sistemas de soporte al negocio: pedidos, productos y facturación), al **OSS** (*Operations Support Systems*, sistemas de soporte a la operación de la red) ni al **ERP** (*Enterprise Resource Planning*, planificación de recursos: contabilidad, compras y nómina). Como ejemplos públicos del mercado, a diciembre de 2026: un catálogo de software como **Backstage** puede alojar la ficha de cada sistema; **PostgreSQL** y **dbt** calculan los indicadores del contrato; **Metabase**, **Power BI** o **Apache Superset** (herramientas de **BI**, *Business Intelligence*, inteligencia de negocios) los dibujan en el tablero; y una plataforma de agentes como **LangGraph** o **Strands Agents** ejecuta los roles digitales. Ninguna es una recomendación: lo que importa es que el indicador tenga una fuente y una fórmula, y que la decisión tenga un registro.

> **En Fibra Ejemplo.** En diciembre de 2026, antes de la ficha, Fibra Ejemplo tenía cuatro documentos distintos que decían «meta de retención»: una presentación de la dirección con 0,5 %, un informe de atención con 1,2 %, una hoja del equipo de datos con 0,45 % y un acta de pricing con «bajar el churn». Ninguno decía qué bajas se contaban ni sobre qué base. En el primer expediente, el de I02, la ficha obligó a escribir una sola fórmula y una sola fuente, y las otras tres versiones pasaron a ser, respectivamente, el límite estricto, la meta interna y una intervención.

La idea clave: **Todos los sistemas tienen la misma anatomía y distinto contenido; por eso se pueden comparar y conectar.**

### Pruébate

- **¿Por qué hay doce componentes y trece documentos?**
  Respuesta: Porque el componente «evaluación y aprendizaje» se separa en dos archivos, `EVALUATION.md` y `LEARNING.md`: los escriben en momentos distintos y los leen personas distintas.
- **¿Qué tipo de indicador es «clientes de riesgo alto contactados en 48 horas»: resultado, entregable o límite?**
  Respuesta: Es un entregable: dice que el sistema produjo algo, no que el resultado cambió. El resultado es el churn mensual.
- **Un sistema tiene los trece documentos completos pero ningún indicador se calcula solo. ¿Qué etapas cerró?**
  Respuesta: Como máximo las tres primeras, y solo si el contrato, las causas y el diseño tienen evidencia. La etapa 4 exige indicadores que se calculan solos; los documentos no la cierran.
- **¿Qué estado le corresponde a un control cuya prueba está escrita pero nunca se corrió?**
  Respuesta: «No ejecutado», no «pasa». «Pendiente» es otra cosa: falta un dato o una decisión para poder evaluarlo.
- **¿Por qué `DEC-I02-002` nunca se reutiliza aunque la decisión se revoque?**
  Respuesta: Porque otras fichas, tableros y agentes la citan; reutilizarla rompería el rastro. Se registra la revocación en una decisión nueva.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es una historia clínica estructurada (por ejemplo, el formato SOAP, de *Subjective, Objective, Assessment, Plan*) y por qué los hospitales exigen una forma fija?
   Pista: busca «SOAP notes estructura».
2. ¿Qué es el control de versiones semántico (*semantic versioning*) y cómo se parece a versionar un contrato de resultados?
   Pista: busca «semver».
3. ¿Qué es una base de datos de gestión de la configuración (CMDB, *Configuration Management Database*), el registro de activos de tecnología, y por qué es tan difícil mantenerla al día?
   Pista: busca «CMDB qué es problemas».
4. ¿Qué es un esquema de datos (*schema*, como el de JSON, *JavaScript Object Notation*) y por qué sirve para validar un archivo antes de cargarlo?
   Pista: busca «JSON Schema validation».

### Para saber más

- [ISO/IEC/IEEE 42010: descripción de arquitecturas](https://en.wikipedia.org/wiki/ISO/IEC_42010) · norma
- [arc42: plantilla de documentación de arquitectura](https://arc42.org/) · plantilla
- [Architecture Decision Records](https://adr.github.io/) · método
- [Gestión por resultados con IA: el contrato de resultados](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html) · curso
