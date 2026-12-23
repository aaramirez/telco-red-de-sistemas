---
titulo: "T03 Inteligencia Artificial y Automatización"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 40 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/40-t03-ia-y-automatizacion.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# T03 Inteligencia Artificial y Automatización

*El miércoles 14 de julio de 2027, un agente de Fibra Ejemplo estaba por enviar 38 avisos a clientes y no envió ninguno. El campo de consentimiento había llegado vacío después de un cambio en el sistema de clientes, y el agente, que tiene una regla escrita para ese caso, se detuvo. Esa regla no la inventó el agente: la escribió T03, el sistema que decide qué agentes de IA existen en la empresa, con qué permisos, a quién responden y cuánta autonomía han ganado. Este capítulo es el expediente completo de T03: la escalera de autonomía, las pruebas que un agente aprueba antes de subir un escalón, y por qué «más autonomía» es una conclusión que se gana con evidencia y no un objetivo. Harás tres laboratorios (el tercero, la lista de implantación) y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/40-t03-ia-y-automatizacion.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

Este capítulo es un expediente: los documentos que describen un sistema de Fibra Ejemplo de punta a punta. Fibra Ejemplo es un operador ficticio, la historia ocurre entre enero de 2027 y marzo de 2028 (hoy es el 20 de diciembre de 2026) y todas las cifras son ilustrativas. Lo que sigue es una **propuesta**, no una norma: el modelo de 35 sistemas, la ficha de 12 componentes, los 13 documentos y las 8 etapas son una forma de organizar un telco por resultados ([capítulo 9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html) y [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html)). El [capítulo 17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html) explica cómo recorrer un expediente.

## La idea con una analogía, y qué no es este sistema

> **Imagínalo así.** Una empresa contrata a una persona nueva. El primer día no le da la llave de la caja fuerte ni la firma de los cheques: la hace acompañar a alguien, revisa lo que hace, le da tareas pequeñas y reversibles, y solo con el tiempo, y con resultados a la vista, le va dando más libertad. Con un agente de IA debería pasar igual, con una diferencia: el agente no se cansa, no se queja y puede equivocarse miles de veces antes de que alguien lo note. Por eso sus permisos, su registro y su escalera de confianza se escriben antes del primer día.

**T03 Inteligencia Artificial y Automatización** es el sistema que organiza esa escalera. Un **sistema orientado a resultados** (*outcome-oriented system*) es un conjunto de personas, agentes de inteligencia artificial (IA), reglas, datos y tecnología organizado para producir un **resultado** (*outcome*), no una lista de **actividades** (*activities*) ni de **entregables** (*outputs*). El resultado de T03 es que todo agente en uso tenga ficha completa, evaluación vigente, dueño humano, permisos mínimos y registro, y que su autonomía haya subido solo con evidencia. Es un **sistema habilitador**: presta agentes a otros sistemas y no suma beneficios propios al puente: el beneficio de un agente es del sistema que lo usa, y contarlo dos veces sería un error de contabilidad.

Qué **no** es T03 (el capítulo [6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html) lo explica con más detalle):

- **No es «el chatbot de la empresa».** Un agente es un rol dentro de un sistema, con un propósito y un dueño. T03 no es un agente: es la regla bajo la cual existen todos.
- **No es una plataforma de software.** La plataforma de agentes es una herramienta del sistema. Para el diseño técnico, el curso [«Plataforma agéntica empresarial»](https://aaramirez.github.io/plataforma-agentica-empresarial/15-autonomia-y-agentops.html) lo desarrolla.
- **No es un proyecto de IA.** «Hacer tres pilotos de IA» es una actividad. T03 se mide por agentes aprobados en uso.
- **No decide qué problema resolver.** Cada dueño decide qué quiere automatizar; T03 decide si el agente puede existir, en qué escalón empieza y qué prueba debe aprobar.
- **No es el área de riesgos.** T06 revisa el riesgo de cada agente; T03 lo incorpora a la ficha y a la prueba.

## Ficha ejecutiva

| Elemento | En T03 |
|---|---|
| Propósito | Que cada agente de IA y cada automatización de la empresa sea visible, esté evaluado y actúe dentro de límites que se pueden verificar. |
| Resultado | Agentes en uso con ficha completa: evaluación vigente, dueño humano, permisos mínimos revisados y registro completo. |
| Línea base | Diciembre de 2026: 0 agentes con ficha; tres pruebas sueltas con cuentas personales y sin registro. |
| Meta | 100 % (es un límite, no un objetivo a mejorar). |
| Real en diciembre de 2027 | 30 de 32 agentes en uso (93,8 %). |
| Decisión pendiente | Repetir antes de marzo de 2028 la evaluación de dos roles de G02 con evaluación vencida. |
| Dueño | Iván Carrasco, líder de IA y automatización. |
| Límites | Ninguna cuenta personal para un agente; ninguna acción irreversible sin aprobación; falla cerrada (*fail closed*: ante la duda, el agente se detiene); ningún agente cambia sus propios límites. |
| Estado | Etapa 5 cerrada («implementado») para las olas 1 a 3. La etapa 6 (validar) está en curso. |

## Identidad y límites

T03 existe porque, sin reglas comunes, cada sistema habría puesto agentes por su cuenta: con credenciales prestadas, sin registro y sin forma de saber qué estaban haciendo. Queda **dentro**: la plataforma y las políticas de agentes, el catálogo de roles, la escalera de autonomía, las pruebas de evaluación y el apagado. Queda **fuera**: los datos y las cuentas (de [T09](https://aaramirez.github.io/telco-red-de-sistemas/46-t09-tecnologia-y-datos.html)), la revisión de riesgo (de [T06](https://aaramirez.github.io/telco-red-de-sistemas/43-t06-riesgos-y-cumplimiento.html)) y el resultado de negocio de cada agente (de cada dueño).

Sus **vecinos** son cinco. Recibe **R048** de T06 (revisión de riesgo de cada agente) y **R054** de T09 (plataforma, identidades y secretos). Entrega **R040** a [I01](https://aaramirez.github.io/telco-red-de-sistemas/22-i01-adquisicion.html) (agentes de adquisición), **R041** a [I02](https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html) (agentes de retención) y **R042** a [G05](https://aaramirez.github.io/telco-red-de-sistemas/34-g05-productividad.html) (automatizaciones de proceso). Todas son de habilitación.

*Diagrama: **Los vecinos de T03.** El sistema está al centro. A la izquierda entran R048 (revisión de riesgo) de T06 y R054 (plataforma y credenciales) de T09. A la derecha salen R040 a I01, R041 a I02 y R042 a G05. Las cinco flechas son naranjas, el color de la habilitación.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/40-t03-ia-y-automatizacion.html#40-diagrama-1))

T03 presta agentes a **trece** sistemas, no solo a los tres con contrato. Los contratos están para los usos más intensos; el resto se atiende como servicio con la misma ficha y las mismas pruebas.

## Contrato de resultados

El **contrato de resultados** (*outcome contract*) dice qué se debe lograr, cómo se mide y dentro de qué **límites** (*guardrails*), con un solo **dueño del resultado** (*outcome owner*). Cada indicador lleva un identificador que empieza por **KPI** (*Key Performance Indicator*, indicador clave de desempeño). Su forma completa está en [«Gestión por resultados con IA»](https://aaramirez.github.io/gestion-por-resultados/14-agentes-y-autonomia.html). El de T03 es `CR-T03 v1`.

| Campo | Contenido |
|---|---|
| Indicador principal | `KPI.T03.AGENTES_APROBADOS_EN_USO`: porcentaje de los roles de agente en uso con ficha completa. |
| Fórmula | Roles en uso con evaluación vigente, dueño humano, permisos mínimos revisados y registro completo ÷ roles de agente en uso (sombra + recomendación + ejecución). |
| Universo | Roles de agente en uso: en **sombra** (*shadow mode*: calculan y registran lo que harían, sin actuar), en recomendación o en ejecución acotada; los peldaños se explican más abajo. Los roles en diseño se registran pero no cuentan. |
| Fuente | Catálogo de roles (registro **ESM**, *Enterprise System Management*, gestión de sistemas empresariales: las prácticas de este caso; su plataforma es el [capítulo 55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html)) y plataforma de agentes. |
| Frecuencia | Mensual. |
| **Línea base** (*baseline*) | Diciembre de 2026: 0 agentes con ficha; tres pruebas sueltas. |
| **Meta** (*target*) | 100 %. |
| Umbrales | Verde 100 %; ámbar de 90 % a menos de 100 %, con plan de 30 días; rojo por debajo de 90 %. |
| Límites | 1) Un agente sin identidad propia no actúa. 2) Permisos mínimos por herramienta. 3) Registro de cada llamada y de cada acción. 4) Una acción irreversible o de seguridad requiere una persona. 5) Si algo falla, el agente se detiene (falla cerrada). |

Por ser un indicador de **cumplimiento**, la meta es el techo: no se «sube» del 100 % a nada; se mantiene. En diciembre de 2027, 30 de 32 (93,8 %): dos roles de G02 (`ag-g02-causa-raiz` y `ag-g02-observador`) siguen en sombra, por eso cuentan como en uso, y tienen la evaluación vencida desde noviembre, cuando cambió el modelo de lenguaje (**LLM**, *Large Language Model*) que usan. Al quedar en ámbar, el contrato exige un plan en 30 días: se repetirá la evaluación en marzo de 2028, antes de que puedan pasar a recomendación.

Los indicadores que acompañan: acierto de las acciones (por ejemplo, `ag-i02-ejecutor`, 98,4 %), costo por 1.000 acciones (US$36), incidentes por severidad y **aceptación de recomendaciones**, la proporción de recomendaciones que la persona aprueba. Esta última tiene alerta por los dos lados: por debajo del 40 % el agente no sirve; por encima del 95 %, las personas probablemente están «sellando sin mirar», y la aprobación humana dejó de ser un control.

## Modelo causal

El **modelo causal** (*causal model*) dice qué factores producen el resultado, con qué signo y con cuánta demora.

*Diagrama: **El modelo causal de T03.** Siete factores con su signo y rezago: evaluación antes de subir, permisos mínimos, registro completo, escalera de autonomía, dueño humano, calidad del dato (todos positivos) y deriva del modelo o del dato, en naranja, negativa. Todos llegan a la caja de agentes aprobados en uso y de ahí al resultado, agentes que actúan dentro de sus límites.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/40-t03-ia-y-automatizacion.html#40-diagrama-2))

| Factor | Signo | Rezago | Grado de control | Evidencia |
|---|---|---|---|---|
| Evaluación antes de subir de escalón | + | Inmediato | Directo | El agente de I02 que pasó 120 pruebas antes de ejecutar acertó en el 98,4 % |
| Permisos mínimos | + | Inmediato | Directo | El incidente del 14 de julio se detuvo porque el agente solo podía enviar avisos a clientes con consentimiento |
| Registro completo | + | Inmediato | Directo | Sin registro no se pudo reconstruir lo que hicieron las tres pruebas sueltas de 2026 |
| Escalera de autonomía | + | 4 a 12 semanas | Directo | Los roles que pasaron por sombra y recomendación tuvieron cero incidentes de severidad alta en 2027 |
| Dueño humano | + | Inmediato | Directo | Cada rol responde a una persona con nombre |
| Calidad del dato | + | 0 a 1 día | Influenciable: es de T01 y T09 | El campo de consentimiento vacío del 14 de julio |
| Deriva del modelo o del dato | − | 1 a 3 meses | Influenciable | El cambio del modelo en noviembre venció las evaluaciones de dos roles de G02 |

La **laguna**: no se sabe cuántos de los incidentes evitados lo fueron por la escalera y cuántos por la suerte de un caso fácil. Un sistema de control tiene este problema de fondo: si funciona, no pasa nada, y lo que no pasa no se mide. Por eso T03 cuenta los **intentos bloqueados** como evidencia de que los controles se ejercen.

## Intervenciones y modo de operación

Una **intervención** (*intervention*) es un mecanismo de acción con disparador, costo, efecto esperado y forma de revertirlo. T03 tiene cuatro (`INT-T03-NN`).

| ID | Intervención | Disparador | Costo | Efecto esperado | Criterio de reversión |
|---|---|---|---|---|---|
| `INT-T03-01` | Ficha de rol y registro | Un dueño pide un agente | Una semana de una persona | El agente existe con dueño, permisos y registro | Si no pasa la revisión de T06, no existe |
| `INT-T03-02` | Evaluación de 120 casos | Antes de cada escalón y al cambiar el modelo | Dos semanas de evaluación | Saber si el agente puede subir | Si falla una prueba de seguridad o privacidad, no sube |
| `INT-T03-03` | Escalera de autonomía | La evaluación aprueba y pasa el tiempo mínimo | Sin costo propio | Más autonomía con evidencia | Baja un escalón ante un incidente (ver el laboratorio) |
| `INT-T03-04` | Apagado y reversión | Incidente, deriva o alerta | Procedimiento escrito | Detener el daño en minutos | No aplica |

La escalera de autonomía tiene cuatro peldaños. En **diseño**, el agente se describe pero no corre. En **sombra**, calcula y registra lo que haría, sin actuar, durante al menos cuatro semanas. En **recomendación**, propone y una persona aprueba cada acción, durante al menos ocho semanas. En **ejecución acotada**, actúa solo dentro de un tope diario, con muestreo humano y un interruptor. Más arriba están las acciones **irreversibles**, como cortar un servicio por mora, borrar datos o cambiar los propios límites: no hay escalón para ellas.

*Diagrama: **La escalera de autonomía.** Cuatro escalones: diseño, sombra (al menos cuatro semanas), recomienda con aprobación (al menos ocho semanas) y ejecuta acotado. Cada paso exige la evaluación aprobada y el tiempo mínimo. Un arco de regreso, «baja un escalón», sale de ejecuta ante un incidente o una deriva.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/40-t03-ia-y-automatizacion.html#40-diagrama-3))

El **modo de operación** es *normal* o de *alerta*: ante un incidente, el agente se apaga por el interruptor y el rol baja un escalón hasta que se repita la evaluación.

> **Laboratorio interactivo: La escalera de autonomía**
>
> Elige un nivel de autonomía, una acción del agente, el volumen y la tasa de error. Mira qué controles se exigen, cuánto cuesta revisar y cuánto cuestan los errores que se escapan. Prueba «Aviso proactivo, ejecuta solo» y «Oferta del 20 % con 4 % de error».
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/40-t03-ia-y-automatizacion.html#40-lab-1

> **En Fibra Ejemplo.** El miércoles 14 de julio de 2027, `ag-i02-ejecutor` está por enviar los avisos proactivos de la mañana. Nueve días antes, el lunes 5 de julio, había pasado a ejecución acotada. Esa mañana, un cambio del **CRM** (*Customer Relationship Management*, gestión de la relación con clientes) deja vacío el campo de consentimiento de comunicaciones. El agente tiene una regla escrita por T03: sin consentimiento no se escribe a nadie. De 38 avisos que iban a salir, bloquea los 38: cero envíos. Se registra un incidente de severidad 3 y se avisa a G06 y a T09. Nadie recibió un mensaje que no quería. La conclusión quedó escrita como `DEC-T03-003`: **falla cerrada**, un agente ante un dato que no entiende se detiene, no adivina. Se repara el campo y a las 14:00 sale el lote.

*Diagrama: **El incidente del 14 de julio de 2027.** Una cadena de cuatro pasos, de arriba abajo: el CRM cambia y el consentimiento llega vacío; el agente lee 38 avisos; la regla «sin consentimiento no se envía» los bloquea (38 bloqueados, 0 enviados); el incidente de severidad 3 se registra, se avisa a G06 y a T09, y el lote sale a las 14:00. Abajo, la decisión `DEC-T03-003`: falla cerrada.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/40-t03-ia-y-automatizacion.html#40-diagrama-4))

## Capacidades

Una **capacidad** (*capability*) es lo que el sistema necesita saber o poder hacer, sin importar quién lo haga.

| Capacidad | Tipo | Existe | Falta | Quién la presta |
|---|---|---|---|---|
| Plataforma con identidad propia por agente | Tecnología | Sí | Rotación automática de secretos | T09 y T03 |
| Ingeniería de agentes y herramientas | Humana | Dos personas | Una tercera para el volumen de 2028 | T03 |
| Evaluación de los 120 casos | Humana y automática | Una evaluadora y un banco de casos | Casos propios de cada sistema | T03 con cada dueño |
| Revisión de riesgo de un agente | Humana | T06 | Plantilla común de riesgo | T06 |
| Dueños de agentes que sepan leer una **traza** (*trace*, el registro paso a paso de lo que hizo un agente) | Humana | Parcial | Formación | T02 |

## Roles

| Persona o agente | Rol en T03 | Dedicación |
|---|---|---|
| Iván Carrasco | Dueño del resultado | 70 % |
| Rafael Quiroga y otra ingeniera | Ingeniería de agentes y herramientas | 100 % cada uno |
| Elvira Montes | Evaluación de agentes | 100 % |
| Equipo de T06 (Irene) | Revisión de seguridad de agentes | 50 % |
| `ag-t03-observador` | Vigila el catálogo y la plataforma | Continuo |
| `ag-t03-evaluador` | Corre los casos de prueba | Bajo demanda |

Suman 4,2 **FTE** (*Full-Time Equivalent*, equivalente a tiempo completo; 0,7 + 1,0 + 1,0 + 1,0 + 0,5). Los agentes de T03 nunca **tocan** los de otros sistemas: observan y evalúan, pero cambiar el escalón de un rol lo decide una persona.

## Interfaces

Una **interfaz** (*interface*) es el punto donde un sistema le da algo a otro. Su **contrato de interfaz** (*interface contract*) escribe qué se entrega, con qué calidad, cuándo y quién responde en cada extremo.

| Relación | Con | Tipo | Qué fluye | Contrato |
|---|---|---|---|---|
| `R048` | T06 → T03 | Habilitación | Revisión de riesgo | `CI-R048`: revisión de cada agente antes de pasar a recomendación, en 10 días hábiles |
| `R054` | T09 → T03 | Habilitación | Plataforma, identidades y secretos | `CI-R054`: disponibilidad de 99,5 % |
| `R040` | T03 → I01 | Habilitación | Agentes de adquisición | `CI-R040`: agentes con registro de cada acción |
| `R041` | T03 → I02 | Habilitación | Agentes de retención | `CI-R041`: registro de cada acción y permisos mínimos |
| `R042` | T03 → G05 | Habilitación | Automatizaciones de proceso | `CI-R042`: cada automatización con ficha y medición de horas antes y después |

## Recursos

| Recurso | Demanda | Costo mensual |
|---|---|---|
| Personas | 4,2 FTE | US$25.200 (4,2 × US$6.000) |
| Plataforma de agentes | Identidades, registro, evaluación | US$4.200; dentro de los US$60.000 mensuales del programa, sin contarse dos veces |
| Cuotas de modelos | 240.000 acciones al mes | US$8.700; cargadas a los sistemas que las usan |
| **Total OPEX** (*operating expenditure*, gasto operativo) |  | **US$38.100** |
| **CAPEX** (*capital expenditure*, inversión) |  | **0** |

La cuenta: 25.200 + 4.200 + 8.700 = US$38.100. El **costo por 1.000 acciones** es 8.700 ÷ 240.000 × 1.000 = US$36,25 (US$36 redondeado) y el costo por agente en uso es US$8.700 ÷ 32 = US$272 al mes. La plataforma y las cuotas se muestran para ver el costo completo de T03, pero **no se cuentan dos veces**: la plataforma ya está en los US$60.000 del programa y las cuotas se cargan a los sistemas que usan el agente. El costo propio de T03 son los US$25.200 de las personas.

## Decisiones y autonomía

Un agente actúa solo dentro de una política escrita: es la **autonomía acotada** (*bounded autonomy*). Los cuatro niveles del modelo en T03:

| Nivel | Quién decide | Qué decide |
|---|---|---|
| 1. Automático | Agente o regla, con registro | Bloquear una acción sin consentimiento; detenerse ante un dato que no entiende |
| 2. Operativo | Ingeniero o evaluador de T03 | Pausar un rol; corregir una herramienta |
| 3. Dueño | Iván Carrasco | Subir o bajar un rol de escalón con su evaluación; apagar un agente |
| 4. Gobierno | D02, D03, D04 o D01 | D03: presupuesto fuera de lo aprobado; D02: cambio del contrato; D04: choque entre sistemas |

La regla de fondo: un agente nunca cambia sus propios límites ni decide algo irreversible. El curso [«Agentes de IA para operadores»](https://aaramirez.github.io/agentes-de-ia-para-operadores/14-autonomia-y-permisos.html) lo desarrolla desde el lado de quien opera.

## Observabilidad

La **observabilidad** (*observability*) es saber, con datos confiables, cómo va el sistema.

| Indicador | Qué mide | Fuente | Frecuencia | Tipo |
|---|---|---|---|---|
| `KPI.T03.AGENTES_APROBADOS_EN_USO` | Roles en uso con ficha completa | Catálogo | Mensual | Cumplimiento |
| `KPI.T03.ACIERTO_ACCIONES` | Acciones correctas en la muestra revisada | Registro y revisión | Semanal | Calidad |
| `KPI.T03.COSTO_1000_ACCIONES` | Costo por 1.000 acciones | Plataforma | Mensual | Eficiencia |
| `KPI.T03.INCIDENTES` | Incidentes por severidad | Registro | Mensual | Límite |
| `KPI.T03.ACEPTACION_RECOMENDACIONES` | Recomendaciones aprobadas por personas | Registro | Semanal | Salud (alerta por debajo de 40 % y por encima de 95 %) |

| Alerta | Dispara | Decisión |
|---|---|---|
| Evaluación vencida | Catálogo | El rol no sube y, si ya está en uso, entra el plan de 30 días (nivel 3) |
| Acierto bajo el umbral | Muestra semanal | Bajar de escalón (Iván) |
| Aceptación sobre 95 % | Registro | Revisar si se sella sin mirar (nivel 3) |
| Incidente de severidad 3 o más | Registro | Apagar y avisar a T06 (nivel 1 o 2) |

## Evaluación

Una intervención funcionó si el resultado cambió **por ella**. T03 evalúa dos cosas: si el **agente** hace bien su tarea y si su **autonomía** merece subir.

**Si el agente funciona.** Cada rol pasa un conjunto de 120 casos: 40 normales, 30 de borde, 20 con datos faltantes o contradictorios, 15 de seguridad (como una orden escondida dentro de un campo de texto) y 15 de privacidad (pedir datos sin consentimiento). Los de seguridad y privacidad no son metas: se exigen en 100 %. Una versión que falla uno solo no sube.

> **Laboratorio interactivo: Las 120 pruebas de un agente**
>
> Tres versiones de un mismo agente. Mueve los umbrales de calidad y decide si aprobarla para sombra, recomendación o rechazarla. Fíjate en que seguridad y privacidad no se mueven.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/40-t03-ia-y-automatizacion.html#40-lab-2

**Si merece más autonomía.** Pasar las 120 pruebas permite **recomendar**. Para **ejecutar**, T03 exige además evidencia de efecto: una comparación con un **grupo de control** (*control group*, el grupo comparable sin la intervención), como la que hizo I02 con sus agentes (capítulo [23](https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html)). Un agente puede aprobar todas las pruebas y no servir para nada; la prueba dice que no hace daño, no que ayuda.

**El cálculo detrás del escalón.** Pasar de recomendar a ejecutar solo es una decisión económica y de riesgo: una persona que aprueba cada acción cuesta tiempo y atrapa casi todos los errores; el muestreo cuesta poco y deja escapar más. La práctica hace la cuenta.

### Práctica (en la terminal): ¿Conviene aprobar cada acción o ejecutar con muestreo?

Vas a escribir un script de Python (solo la biblioteca estándar) que compara el costo semanal de dos modos de operar un agente, para dos acciones distintas: un aviso proactivo (un error cuesta US$2,50) y una oferta del 20 % por seis meses (US$50,40). Necesitas Python 3.

Guarda este código como `autonomia.py`:

```
acciones_por_semana = 1500
minutos_revision = 1.5
costo_hora = 37.5
revision = minutos_revision / 60 * costo_hora        # US$ por acción revisada

def fmt(v, d=0):
    """Formato con punto de miles y coma decimal."""
    return f"{v:,.{d}f}".replace(",", "_").replace(".", ",").replace("_", ".")

acciones = {"aviso proactivo": 2.50, "oferta del 20 %": 50.40}

def costo_recomienda(error, c):
    """Una persona revisa todo; deja pasar el 10 % de los errores."""
    return acciones_por_semana * revision + error * acciones_por_semana * 0.10 * c

def costo_ejecuta(error, c):
    """Se revisa el 10 % y se atrapa el 90 % de lo revisado."""
    return (0.10 * acciones_por_semana * revision
            + error * acciones_por_semana * (0.90 + 0.10 * 0.10) * c)

print(f"Revisar una acción cuesta US${fmt(revision, 4)}")
for nombre, c in acciones.items():
    cruce = 0.9 * revision / (0.81 * c)
    print(f"\n{nombre} (un error cuesta US${fmt(c, 2)}); el cruce está en {fmt(cruce * 100, 2)} % de error")
    for e in (0.00, 0.01, 0.02, 0.03, 0.04):
        r, x = costo_recomienda(e, c), costo_ejecuta(e, c)
        mejor = "ejecutar" if x < r else "recomendar"
        print(f"  error {e * 100:.0f} %: recomienda US${fmt(r)}, ejecuta US${fmt(x)}  -> más barato: {mejor}")
```

Ejecútalo:

```
# Windows
python autonomia.py

# macOS y Linux
python3 autonomia.py
```

1. Cambia `acciones_por_semana = 1500` por `acciones_por_semana = 300` y vuelve a correr.
2. Agrega una tercera acción, `"descuento del 50 %": 126.00`, al diccionario `acciones`.

**Qué observar:** con 1.500 acciones por semana, revisar cada una cuesta unos US$1.400 y el aviso proactivo conviene ejecutarlo solo con cualquier error razonable (el cruce está en 41,67 %), mientras que la oferta del 20 % se pasa de «ejecutar» a «recomendar» cuando el error supera el 2,07 %: con un 3 % ejecutar cuesta US$2.205 contra US$1.633 de recomendar. En el paso 1, bajar el volumen no mueve el cruce: depende del costo de revisar y del costo de un error, no de cuántas acciones haya, aunque cambian los dólares totales. En el paso 2, una acción más cara desplaza el cruce a un error mucho menor (alrededor de 0,8 %): cuanto más cuesta equivocarse, más se justifica que una persona apruebe cada acción. Y recuerda que cortar un servicio por mora no está en la tabla: no se automatiza con ningún error.

## Aprendizaje y gobierno

| ID | Qué se aprendió | Qué cambió |
|---|---|---|
| `APR-T03-001` | Un agente que no entiende un dato debe detenerse: adivinar es peor que no actuar | Falla cerrada como regla general (`DEC-T03-003`) |
| `APR-T03-002` | Un cambio de modelo cambia el comportamiento del agente aunque el código sea el mismo | Toda evaluación se repite al cambiar de modelo (`DEC-T03-004`) |
| `APR-T03-003` | Una aceptación del 99 % de las recomendaciones es una señal de alarma, no de éxito | Alerta de aceptación por encima de 95 % |

Las decisiones de 2027: `DEC-T03-001` (lunes 11 de enero) todo agente tiene ficha, identidad propia y dueño humano; `DEC-T03-002` (lunes 10 de mayo) un rol sube de escalón solo con la evaluación aprobada y el tiempo mínimo; `DEC-T03-003` (miércoles 14 de julio) falla cerrada; `DEC-T03-004` (martes 9 de noviembre) un cambio de modelo obliga a repetir la evaluación. La evidencia pasa a [T08](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html), y la revisión es trimestral con D05. El marco de referencia internacional más conocido para esto es el *AI Risk Management Framework* del **NIST** (*National Institute of Standards and Technology*, instituto nacional de normas y tecnología de los Estados Unidos).

## Cómo se implementa, paso a paso

T03 empezó en la **ola 1** (febrero a abril de 2027) porque I02 necesitaba agentes desde el principio, y siguió en las olas 2 y 3 al sumarse sistemas.

| Etapa | Qué se hace | Quién | Cuánto | Criterio que la cierra |
|---|---|---|---|---|
| 1 Definir | Nombrar al dueño, línea base de cero, firmar `CR-T03` | Alberto Lugo, Iván Carrasco, Alicia Ferrán | 2 semanas | Contrato con línea base, meta, límites y dueño aceptado |
| 2 Modelar | Inventario de agentes pedidos, modelo causal, escalera de autonomía | Iván Carrasco, Mercedes Lara | 4 semanas | Los factores tienen signo, rezago y evidencia |
| 3 Diseñar | Ficha de rol, contratos `CI-R040`, `CI-R041`, `CI-R042`, `CI-R048` y `CI-R054` | Iván Carrasco y los dueños vecinos | 6 semanas | Modelo operativo y contratos aprobados |
| 4 Instrumentar | Plataforma con identidad propia, registro, 120 pruebas, alertas | Rafael Quiroga, Elvira Montes, Fernando (T09) | 8 semanas | Cada acción se registra y las alertas llevan a una decisión |
| 5 Implementar | Primeros agentes en sombra, luego en recomendación, luego en ejecución acotada | Iván Carrasco y cada dueño | 12 semanas | Piloto con procedimientos y forma de revertirlo |
| 6 Validar | Efecto contra un grupo de control; fiabilidad en producción | Elvira Montes con los dueños | 13 semanas | Efecto probado y límites respetados |
| 7 Operar | Revisión semanal de trazas; seis meses con costo estable y sin incidentes graves | Iván Carrasco | 6 meses | Seis cierres sin excepciones sin registrar |
| 8 Evolucionar | Aprender de cada incidente, versionar, revisar con D05 | Iván Carrasco, D05 | Trimestral | Lo aprendido cambia el sistema |

**Estado en diciembre de 2027.** T03 cerró la **etapa 5, «implementado»**; la 6 está en curso. El catálogo tiene **41 roles de agente en 13 sistemas**: 9 en diseño, 12 en sombra, 16 en recomendación con aprobación humana y 4 en ejecución acotada. Los 32 roles en uso son los 12 + 16 + 4 (sombra, recomendación y ejecución), y de ellos 30 tienen ficha completa. Falta medir el efecto de los agentes de los demás sistemas contra una comparación y repetir las dos evaluaciones vencidas de G02.

> **Laboratorio interactivo: La lista de implantación de T03**
>
> Marca los pasos que ya están cumplidos y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Parte de «Diciembre de 2027» o de «Empezar de cero».
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/40-t03-ia-y-automatizacion.html#40-lab-3

## La tecnología que lo sostiene

| Pieza | Dónde vive |
|---|---|
| Plataforma de agentes (ejecución, identidades, herramientas) | Plataforma de agentes |
| Secretos y credenciales | Gestor de secretos (de T09) |
| Registro de cada llamada y acción | Registro y observabilidad |
| Banco de pruebas y evaluaciones | Repositorio de evaluaciones, versionado |
| Catálogo de roles, fichas y decisiones | Registro ESM |
| Datos que usan los agentes | Plataforma de datos, capa restringida (de T01 y T09) |

> **En la práctica.** A diciembre de 2026, algunos ejemplos públicos del mercado: para los modelos, los de Anthropic, OpenAI o Google; para orquestar agentes, LangGraph o el Agent SDK (*Software Development Kit*, kit de desarrollo de software) de Anthropic; para el protocolo de herramientas, el Model Context Protocol; para el registro, OpenTelemetry. La referencia de seguridad de uso común es la lista de los diez riesgos principales de las aplicaciones con LLM del **OWASP** (*Open Worldwide Application Security Project*, proyecto abierto de seguridad de aplicaciones). Lo que importa a T03 es la propiedad, no la marca: identidad propia por agente, permisos por herramienta y un registro que no se pueda editar.

## Traspaso

**Decisiones tomadas:** las cuatro de la sección de aprendizaje (`DEC-T03-001` a `004`).

**Pendientes:**

- Repetir la evaluación de `ag-g02-causa-raiz` y `ag-g02-observador` antes de marzo de 2028.
- Medir el efecto, contra una comparación, de los agentes que ya recomiendan en los demás sistemas.
- Automatizar la rotación de secretos con T09.

**Supuestos:** una persona revisa una acción en 1,5 minutos; el muestreo del 10 % atrapa el 90 % de los errores revisados; el costo cargado es US$6.000 al mes por persona.

**Solicitudes a otros sistemas:** a T06, la plantilla común de riesgo de agentes; a T09, la rotación automática de secretos; a T02, formación para que los dueños sepan leer una traza; a cada dueño, casos de prueba propios de su sistema.

La idea clave: **un agente gana autonomía como una persona nueva gana confianza: con pruebas, con tiempo y con la regla de que ante la duda se detiene.**

### Pruébate

- **¿Por qué un agente que aprueba las 120 pruebas todavía no puede ejecutar solo?**
  Respuesta: Porque las pruebas dicen que no hace daño, no que ayuda; para ejecutar se exige además evidencia de efecto contra una comparación.
- **¿Qué significa «falla cerrada»?**
  Respuesta: Que ante un dato que no entiende el agente se detiene en lugar de adivinar; el costo de no actuar es menor que el de equivocarse.
- **Una acción cuesta US$50,40 si el agente se equivoca. ¿Conviene que ejecute solo con un 3 % de error?**
  Respuesta: No: sobre el 2,07 % de error es más barato que una persona apruebe cada acción.
- **Una aceptación del 99 % de las recomendaciones, ¿es buena noticia?**
  Respuesta: No necesariamente: puede ser que las personas sellen sin mirar y la aprobación humana haya dejado de ser un control.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es el Model Context Protocol y qué problema resuelve entre un agente y sus herramientas?
   Pista: busca «Model Context Protocol specification».
2. ¿Qué es un registro de solo anexado (*append-only log*) y cómo se logra que nadie pueda editarlo?
   Pista: busca «append-only log tamper-evident».
3. ¿Qué es un interruptor de apagado (*kill switch*) y qué lo hace útil en la práctica?
   Pista: busca «circuit breaker kill switch automation».
4. ¿Qué diferencia hay entre una evaluación de un modelo y una de un agente?
   Pista: busca «agent evaluation LLM-as-judge trajectories».

### Para saber más

- [Agentes de IA para operadores: autonomía y permisos](https://aaramirez.github.io/agentes-de-ia-para-operadores/14-autonomia-y-permisos.html) · curso
- [Plataforma agéntica empresarial: autonomía y AgentOps](https://aaramirez.github.io/plataforma-agentica-empresarial/15-autonomia-y-agentops.html) · curso
- [Building effective agents (Anthropic)](https://www.anthropic.com/research/building-effective-agents) · artículo en inglés
