---
titulo: "D01 Dirección Estratégica"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 48 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/48-d01-direccion-estrategica.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# D01 Dirección Estratégica

*El lunes 4 de enero de 2027 el comité de dirección de Fibra Ejemplo fijó tres metas: una tasa mensual de bajas de clientes estrictamente menor a 0,5 %, un ingreso recurrente mensual que crece 5 % cada mes y un resultado operativo sin número. Once meses después, en diciembre, solo una de las tres tiene una definición cerrada: la primera. La segunda no sabe aún si habla del ingreso recurrente mensual o del ingreso reconocido, y la tercera sigue sin cifra. Este capítulo es el expediente de D01, el sistema que decide el rumbo y los límites de la empresa: su contrato con un solo indicador (cuántas metas están definidas), la regla de las cuatro preguntas para cambiar una meta, el modelo causal de un rumbo alcanzable y las decisiones pendientes que el comité del 17 de enero de 2028 tiene que cerrar. Harás dos laboratorios, la lista de implantación y una práctica con datos del caso.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/48-d01-direccion-estrategica.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

## La idea con una analogía, y qué no es este sistema

Piensa en el timón de un velero. Quien lo lleva decide el rumbo y qué puertos están prohibidos; no maneja las velas. Si cada tarde alguien cambia de puerto sin anotarlo en la bitácora, la tripulación no sabe a dónde va y nadie puede decir si el viaje salió bien. Un rumbo vale por tres cosas: que se sepa cuál es, que sea alcanzable con el barco que se tiene y que, si cambia, el cambio quede escrito con la razón y la fecha.

**D01 Dirección Estratégica** es el **sistema orientado a resultados** (*outcome-oriented system*) que fija ese rumbo: las metas de la empresa, sus prioridades y los límites que no se cruzan. Un **resultado** (*outcome*) es un cambio verificable en el valor de la empresa; aquí es tener metas con definición cerrada, dueño y fecha, y sostenerlas. Una **actividad** (*activity*) es lo que se hace para lograrlo: reunir al comité, escribir un plan. Las actividades son medios; el sistema se gobierna por el resultado.

Tres cosas que D01 **no** es, según el criterio del [capítulo 6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html):

- **No es el comité de dirección.** El comité es el foro donde se decide; D01 es el sistema con un resultado, un contrato y un ciclo de medir, decidir y revisar. Alberto Lugo, el director general, preside el comité y es el dueño de D01.
- **No es un plan estratégico en un documento.** Un plan se escribe una vez al año; D01 revisa el rumbo cada trimestre con evidencia.
- **No es S00 ni D02.** S00 da el criterio de valor y sus **cinco pisos** (mínimos que no se bajan: rentabilidad, un margen de 35 % o más; caja, una caja libre de al menos la mitad del EBITDA, lo que queda después de invertir; clientes, bajas bajo el límite; riesgo, cero hallazgos graves; y continuidad, una inversión en planta de al menos US$112.500 al mes); D02 convierte las metas en contratos con cada sistema. D01 **decide** qué metas hay y qué piso se acepta, con lo que S00 y D05 le informan.

*Una propuesta, no una norma.* El modelo de 35 sistemas, la ficha de 12 componentes y las 8 etapas son una propuesta de este caso. Fibra Ejemplo es ficticia y su historia (enero de 2027 a marzo de 2028) es ficción: las cifras son ilustrativas.

## Ficha ejecutiva

| Campo | D01 en Fibra Ejemplo |
|---|---|
| Propósito | Fijar el rumbo de la empresa con metas definidas, alcanzables y con límites |
| Resultado | Metas definidas: de 0 de 3 (diciembre de 2026) a 3 de 3 |
| Brecha en diciembre de 2027 | 1 de 3 definidas (33 %): falta la definición del ingreso y la cifra del **EBITDA** (*Earnings Before Interest, Taxes, Depreciation and Amortization*, resultado antes de intereses, impuestos, depreciación y amortización) |
| Dueño | Alberto Lugo, director general (preside el comité de dirección; también es dueño de S00) |
| Límites | Ningún cambio de meta sin las cuatro preguntas; ningún piso de S00 se baja para cumplir una meta; la meta original queda visible |
| Decisión pendiente | `DEC-D01-001`: si la meta del +5 % es de **MRR** (*Monthly Recurring Revenue*, ingreso recurrente mensual) o de ingreso reconocido; y la meta del EBITDA |
| Próximos criterios | Comité de dirección del lunes 17 de enero de 2028; tres metas definidas antes del 31 de marzo de 2028 |

## Identidad y límites

D01 existe para que la dirección sepa a dónde va y pueda decir sí o no a un cambio de rumbo con evidencia. Dentro quedan las **metas de la empresa** (el **churn**, la tasa mensual de bajas: bajas del mes ÷ clientes al inicio del mes; el crecimiento de ingresos; y el EBITDA), las **prioridades estratégicas** (en qué se invierte primero), los **límites** que custodia (los cinco pisos que propone S00), la decisión de los **intercambios** (*trade-offs*: lo que se cede de una cosa para ganar otra) entre crecer y rentabilidad, y la respuesta a lo que los otros sistemas le escalan. Quedan fuera la medición del valor (S00), el contrato con cada sistema (D02), la asignación del presupuesto (D03), la coordinación de choques entre sistemas (D04) y la evaluación de si la organización sirve para su estrategia (D05).

El caso de frontera: la dirección quiere crecer más rápido, pero G03 solo puede instalar 1.800 altas al mes. Decidir que se priorice la instalación es de D01; decidir cuánto presupuesto recibe, de D03; coordinar los técnicos con las campañas, de D04.

*Diagrama: **Los vecinos de D01.** El sistema al centro. A la izquierda entra una relación: R076, recomendaciones de adaptación, de D05 (punteada: retroalimentación). A la derecha salen tres relaciones de gobierno, en negro: R059, objetivos empresariales a D02; R060, prioridades estratégicas a D03; y R061, dirección del valor a S00. Solo D01 cambia una meta de la empresa o un piso de S00.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/48-d01-direccion-estrategica.html#48-diagrama-1))

## Contrato de resultados

El **contrato de resultados** (*outcome contract*, `OUTCOMES.md`) fija qué se logra y dentro de qué límites; la ficha de cada indicador está en «Definir indicadores» ([la ficha técnica](https://aaramirez.github.io/definicion-de-indicadores/03-la-ficha-tecnica.html)) y el contrato mismo, en «Gestión por resultados con IA» ([capítulo 4](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html)). D01 está en la ola 4, que empezó el lunes 1 de noviembre de 2027, y su `CR-D01 v1` se firmó el lunes 29 de noviembre.

**El indicador principal: una meta cuenta si está definida.** `KPI.D01.METAS_DEFINIDAS` = metas de la empresa con definición cerrada, dueño y fecha ÷ metas de la empresa. «Definición cerrada» quiere decir que dos personas calcularían el mismo número: indicador y fórmula, universo, fuente, línea base, umbrales y límites (los diez campos del [capítulo 49](https://aaramirez.github.io/telco-red-de-sistemas/49-d02-gestion-de-resultados.html)). La fuente es el registro de contratos de D02.

La **línea base** (*baseline*) de diciembre de 2026 es 0 de 3: las metas se fijan el 4 de enero. La **meta** (*target*) es 3 de 3 antes del 31 de marzo de 2028. En diciembre de 2027 son 1 de 3: el churn está definido (límite entero de 499 bajas con 100.000 clientes, meta interna de 0,45 %, dueña I02). El crecimiento tiene dos definiciones posibles y el EBITDA no tiene número.

| Indicador | Fórmula en palabras | Base | Meta | Alerta | Diciembre de 2027 |
|---|---|---|---|---|---|
| `KPI.D01.METAS_DEFINIDAS` | Metas con definición cerrada ÷ metas | 0 de 3 | 3 de 3 | Una meta sin definir más de 6 meses | 1 de 3 (33 %) |
| `KPI.D01.CAMBIOS_DE_META_CON_BRECHA` | Cambios de meta sin pasar las cuatro preguntas | 0 | 0 | 1 | 0 |
| `KPI.D01.PISOS_APROBADOS` | Pisos de S00 aprobados ÷ pisos propuestos | 0 de 5 | 5 de 5 | Sin decisión en un trimestre | 0 de 5 |
| `KPI.D01.RESPUESTA_A_ESCALAMIENTOS` | Casos escalados respondidos en 10 días hábiles | Sin medir | 100 % | < 90 % | 5 de 6 |
| `KPI.D01.PENDIENTES_VENCIDOS` | Decisiones estratégicas con fecha vencida | Sin medir | 0 | 1 | 1 (la definición del ingreso) |

*Diagrama: **Las tres metas de la dirección en diciembre de 2027.** Tres tarjetas: el churn menor a 0,5 %, definido (límite de 499 bajas con 100.000 clientes, meta interna de 0,45 %, dueña I02); el ingreso +5 % al mes, con la definición pendiente entre MRR e ingreso reconocido (`DEC-D01-001`); y el EBITDA, sin meta numérica. Debajo, una línea de tiempo: el 4 de enero de 2027 las tres metas; el 29 de noviembre, `CR-D01 v1`; el 14 de diciembre, el último comité de resultados del año; el 12 de enero de 2028, el doceavo cierre conciliado; y el 17 de enero, la decisión del comité de dirección.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/48-d01-direccion-estrategica.html#48-diagrama-2))

Los **límites** (*guardrails*) son lo que no se puede degradar para llegar a la meta. Son cuatro: ninguna meta se cambia sin evidencia y sin las cuatro preguntas; la meta original sigue visible junto a la nueva; ningún piso de S00 se baja para que otra meta se cumpla; y una decisión estratégica sin fecha de revisión no se registra. Que el indicador suba a 3 de 3 **cerrando** las definiciones a la fuerza, sin evidencia, no es un éxito: es un fracaso con buen aspecto.

La dirección no fijó una meta de «metas definidas»: 3 de 3 antes del 31 de marzo de 2028 es una propuesta de Alicia Ferrán, aceptada por Alberto Lugo.

## Modelo causal

El **modelo causal** (*causal model*) dice qué determina el resultado. Para un rumbo hay una condición: **una meta es alcanzable cuando la capacidad de la empresa cubre lo que la meta exige y los pisos de rentabilidad y de caja se respetan.** Un ejemplo con la meta de +5 %: el embudo de adquisición, con 15.000 prospectos calificados, 25 % de ventas y 80 % de activación, da 3.000 altas al mes. G03 puede instalar 1.800: faltan 1.200 altas, US$50.400 de MRR (1.200 × US$42), y la restricción es la instalación, no las ventas. La meta pide alrededor de 6.000 altas al mes, más de tres veces lo que hay.

| Factor | Signo sobre metas alcanzables | Rezago | Control | Evidencia |
|---|---|---|---|---|
| Entorno: competencia, regulación, precios | ± | 6 a 12 meses | Externo | La subida de precio de abril dio US$60.000 brutos de MRR y US$55.680 netos de 135 bajas extra |
| Oportunidades: barrios, productos, alianzas | + | 6 a 18 meses | Influenciable | Las propone S00, I06 e I07 |
| Riesgos | − | 3 a 12 meses | Influenciable | Un hallazgo grave de T06 es un piso de S00 |
| Capacidades: instalación y personas | + | 3 a 6 meses | Influenciable | Las altas pasaron de 1.800 a 2.800 en 2027 |
| Rentabilidad y caja (pisos de S00) | + | 1 a 3 meses | Directo | Margen de 36,7 % en enero a 41,2 % en diciembre |
| Prioridades claras y sin choques | + | 1 a 3 meses | Directo | D04 resuelve los choques los lunes |

El **rezago** (*lag*) importa: una decisión de capacidad tarda de tres a seis meses en verse y una de entorno, un año. Por eso D01 usa indicadores **adelantados** (*leading indicators*: la capacidad de instalación y el avance de los contratos) para anticipar, y no solo **rezagados** (*lagging indicators*: el MRR de cierre).

*Diagrama: **El modelo causal de D01.** Seis causas a la izquierda alimentan un resultado: metas aprobadas y resultados sostenibles. El entorno es externo y puede empujar en cualquier sentido; las oportunidades y las capacidades empujan a favor con rezago largo; los riesgos restan; los pisos de rentabilidad y caja y las prioridades claras son de control directo. D01 controla qué metas fija y qué límites custodia; no controla el entorno.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/48-d01-direccion-estrategica.html#48-diagrama-3))

> **Laboratorio interactivo: El trade-off mayor**
>
> Reparte la meta entre crecer y rentabilidad. Mueve las altas al mes que pide la dirección (entre 1.800 y 3.000) y el ahorro recurrente que se le exige a S03, y mira el margen y la caja libre durante doce meses contra los pisos de 35 % y 50 %. Mira también qué sistemas cambian de prioridad: parte de «Línea base: 1.800 altas», pasa a «Meta de 3.000 altas» y a «3.000 altas con 72 mil de ahorro».
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/48-d01-direccion-estrategica.html#48-lab-1

## Intervenciones y modo de operación

Cada causa prioritaria necesita una **intervención** (*intervention*): una acción con disparador, costo, efecto esperado y forma de revertirla (`OPERATING_MODEL.md`). D01 tiene cuatro, con identificadores `INT-D01-NN`.

| ID | Qué hace | Disparador | Costo | Efecto esperado | Reversión |
|---|---|---|---|---|---|
| `INT-D01-01` Fijar y revisar metas | Cada meta con definición, dueño, fecha y las cuatro preguntas para cambiarla | Comité trimestral; una brecha abierta dos meses | Tres horas del comité por trimestre | 3 de 3 definidas | Se vuelve a la meta anterior, que sigue visible |
| `INT-D01-02` Decidir prioridades y trade-offs | Ordenar los sistemas por lo que aportan, con simulaciones de S00 | Un pedido de D03 o un conflicto de recursos | Tiempo del comité | Prioridades claras cada trimestre | Se reordena en el comité siguiente |
| `INT-D01-03` Custodiar los pisos | Aprobar o rechazar los pisos de S00 y revisarlos | Un piso amarillo dos meses | Tiempo del comité | 5 de 5 aprobados | Un piso se vuelve a abrir con evidencia |
| `INT-D01-04` Responder escalamientos | Decidir los casos de gobierno que otro sistema sube | Un caso escalado | Tiempo de Alberto | Respuesta en 10 días hábiles | No aplica |

**Cuatro preguntas para cambiar una meta.** Cuando una meta no se cumple, la tentación es bajarla. D01 solo la cambia si responde cuatro preguntas: ¿hay **evidencia** (una brecha sola no basta: capacidad, entorno o una definición errónea)?, ¿queda **visible** la meta original junto a la nueva, con la brecha de cada una?, ¿está **versionada** (razón, fecha, aprobador, impacto)? y ¿hay **decisión** para cada brecha abierta, confirmada por D02 antes del comité? Un ejemplo: en septiembre, con el crecimiento en +1,97 % contra +5 %, bajar la meta a +2 % no pasa la segunda pregunta si se borra el 5 %: la brecha de −3,03 puntos porcentuales (pp) desaparecería de la vista. Se aprueba solo como **trayectoria con piso**, con ambas metas en el tablero.

*Diagrama: **Cuatro preguntas para cambiar una meta.** Una cadena de cuatro puertas: ¿hay evidencia?, ¿queda visible la meta original?, ¿está versionado?, ¿hay decisión para cada brecha abierta? Cada «no» rechaza el cambio. El ejemplo de la figura: en septiembre, con el crecimiento en +1,97 % contra +5 %, bajar la meta a +2 % no pasa la segunda pregunta si se borra el 5 %.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/48-d01-direccion-estrategica.html#48-diagrama-4))

> **Laboratorio interactivo: ¿Meta o deseo?**
>
> Compara la meta del 5 % mensual con la capacidad y mira cuándo deja de ser alcanzable. Mueve las altas que G03 puede instalar, el churn y las subidas de plan, y mira cuántas altas pide la meta cada mes contra la capacidad. Parte de «Con la capacidad de enero de 2027», pasa a «Con la de septiembre» y a «Todo lo posible», y activa la trayectoria con piso de +2 %.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/48-d01-direccion-estrategica.html#48-lab-2

**Modo de operación.** En modo normal corre el comité trimestral y el tablero de metas. En modo **alerta** (una brecha abierta dos meses, un piso amarillo) decide Alberto con Alicia Ferrán. En **contingencia** (un hallazgo grave de T06 o una caída de caja) Alberto convoca un comité extraordinario. Si dos sistemas chocan por recursos, el caso pasa por D04 y D03 antes de llegar a D01.

## Capacidades

Una **capacidad** (*capability*) es algo que el sistema sabe o puede hacer, con independencia de quién lo haga. Las de D01:

| Tipo | Capacidad | Existe / falta | Quién la presta |
|---|---|---|---|
| Humana | Dirección y decisión estratégica | Existe: Alberto Lugo y el comité de dirección | D01 |
| Humana | Coordinación del tablero y de los pendientes | Existe: Alicia Ferrán | D02 |
| Datos | Tablero trimestral de metas, pisos y pendientes | Falta: se construye en la etapa 4 | T01 |
| Datos | Escenarios del valor y de los pisos | Existe en S00 | S00 |
| Tecnología | Registro de decisiones y de contratos | Existe | T09 |
| Agentes de **IA** (inteligencia artificial) | `ag-d01-observador` y `ag-d01-evaluador`; las simulaciones las corre `ag-s00-analista` | Arrancan en la etapa 4 | T03 |

## Roles

El **dueño del resultado** (*outcome owner*) es **Alberto Lugo**, una persona. No sustituye a los directores: el caso no borra el organigrama, le agrega los sistemas. Alberto también es el dueño de S00, una **doble estructura** que D05 revisará, porque quien fija las metas y quien mide el valor no debería ser el mismo sin un contrapeso.

| Rol | Quién | Dedicación a D01 | Decide |
|---|---|---|---|
| Dueño del resultado | Alberto Lugo | 20 % (el resto, dirección general y S00) | Convocar el comité, ordenar prioridades |
| Coordinadora del tablero | Alicia Ferrán | 10 % (el resto, de D02, S00, D03, D04 y D05) | La agenda y los pendientes |
| Directora financiera | Amalia Cortés | 10 % | La parte financiera de un trade-off |
| Directores miembros | El comité de dirección | Una sesión trimestral | Cambiar una meta o un piso |
| Agentes de IA | `ag-d01-observador`, `ag-d01-evaluador` | Continua | Solo el nivel 1 |

D01 no tiene personal propio: son horas del comité y dos agentes. El comité se reúne cada trimestre, el primer lunes después de publicado el cierre del trimestre anterior: el 4 de enero de 2027 (que fijó las metas con el cierre preliminar), el 5 de abril, el 5 de julio y el 18 de octubre, y el 17 de enero de 2028. Las reuniones de abril y de julio se hicieron con lo que ya había; la de octubre esperó al cierre de septiembre, publicado el martes 12, y por eso se movió del primer lunes al 18.

## Interfaces

Una **interfaz** (*interface*) es lo que un sistema le entrega a otro; el **contrato de interfaz** (*interface contract*) escribe cuánto, cuándo, con qué calidad y a quién se escala (el [capítulo 11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html) es el dueño de los tipos). D01 recibe una relación y entrega tres:

| ID | Sentido | Tipo | Qué fluye | Contrato |
|---|---|---|---|---|
| R076 | De D05 a D01 | Retroalimentación | Recomendaciones de adaptación | `CI-R076`: una recomendación por trimestre, con evidencia; D01 responde en el comité siguiente |
| R059 | De D01 a D02 | Gobierno | Objetivos empresariales | `CI-R059`: cada meta con su definición, dueño y fecha; un cambio se avisa a D02 antes del comité |
| R060 | De D01 a D03 | Gobierno | Prioridades estratégicas | `CI-R060`: la lista ordenada cada trimestre |
| R061 | De D01 a S00 | Gobierno | Dirección del valor | `CI-R061`: revisión trimestral; respuesta a un caso escalado en 10 días hábiles |

**El contrato `CI-R059`.** Es el que da sentido al sistema ante D02: sin metas definidas, D02 no puede escribir contratos. Dice qué entrega D01 (las metas de la empresa con los diez campos del contrato), cuándo (el primer lunes después de publicado el cierre del trimestre anterior) y qué pasa si falla: una meta sin definición más de seis meses es una alerta que D02 sube al comité. La definición de ingreso, `DEC-D01-001`, lleva once meses sin cerrarse: es el caso que este contrato debería haber prevenido, y el capítulo 53 lo revisa.

## Recursos

Los **recursos** son lo que el sistema necesita para operar: demanda, capacidad y costo.

| Recurso | Demanda / capacidad | Costo |
|---|---|---|
| Tiempo del comité | Cuatro sesiones al año de tres horas, más las extraordinarias | Sin costo nuevo: es el tiempo de los directores |
| Tiempo de Alberto, Alicia y Amalia | 20 %, 10 % y 10 % | En la nómina de sus áreas |
| Agentes | `ag-d01-observador` y `ag-d01-evaluador` | Unos US$800 al mes de cuota de uso de los modelos, cargados a D01 ([capítulo 40](https://aaramirez.github.io/telco-red-de-sistemas/40-t03-ia-y-automatizacion.html)) |
| Información | Tablero trimestral, simulaciones de S00 | Ya existe en T01 y S00 |

D01 es el sistema más barato del caso en dinero y el más caro en atención: cada hora del comité cuesta el tiempo de seis o siete directores. Por eso el orden del día se limita a lo que solo el comité puede decidir.

## Decisiones y autonomía

La **autonomía acotada** (*bounded autonomy*) deja cada decisión en el nivel más bajo que no pone en riesgo el resultado. El [capítulo 12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html) explica los cuatro niveles.

| Nivel | Quién | Qué decide en D01 |
|---|---|---|
| 1. Automático | Los agentes | Actualizar el tablero de metas, avisar una brecha abierta dos meses, correr una simulación de S00 |
| 2. Operativo | Alicia Ferrán | La agenda del comité, qué pendientes vencen, los paquetes de información |
| 3. Dueño | Alberto Lugo | El orden de las prioridades dentro de los pisos, la respuesta a un escalamiento |
| 4. Gobierno | El comité de dirección | Cambiar una meta, aprobar un piso, cerrar o crear un sistema |

Un agente nunca cambia una meta, no aprueba un piso ni responde por el comité. `ag-d01-observador` calcula y avisa; `ag-d01-evaluador` compara las previsiones con los resultados. El **escalamiento** (*escalation*) sube de nivel si una meta lleva seis meses sin definición, si dos pisos quedan amarillos o si hay un hallazgo grave.

## Observabilidad

La **observabilidad** (*observability*) es poder ver el estado del sistema y sus causas con datos confiables. Cada alerta debe terminar en una decisión.

| Alerta | Umbral | Responsable | Decisión |
|---|---|---|---|
| Meta sin definición | Más de 6 meses | Alicia | Poner la meta en el orden del día |
| Brecha abierta | Dos meses seguidos en amarillo o rojo | Alicia | Pedir la decisión a D02 y al dueño |
| Piso amarillo | Un piso bajo su umbral dos meses | Alberto | Convocar un comité y revisar el rumbo (`CI-R061`) |
| Cambio de meta sin versión | Una meta cambia sin acta | Alicia | Revertir y avisar a D05 |

Un dato ausente se muestra como desconocido, nunca como bueno. Las fuentes son el registro de contratos, el tablero de S00 y el registro de decisiones; el tablero del sistema muestra las tres metas con su estado, los pisos y los pendientes con su fecha.

### Práctica (en la terminal): Compara la meta del 5 % con lo que pasó

Vas a calcular cuántas altas pedía la meta de +5 % cada mes de 2027 y compararla con la trayectoria real y con una trayectoria con piso de +2 %. Solo necesitas Python 3 (la biblioteca estándar, sin instalar nada). Guarda este programa como `meta_5.py`:

```
# MRR de cierre de cada mes de 2027 (miles de US$) y altas (nuevas + reactivaciones)
MRR = [4212.1, 4235.3, 4270.4, 4379.3, 4439.1, 4508.6, 4586.0, 4671.0, 4763.1, 4861.4, 4964.7, 5072.4]
ALTAS = [1800, 1850, 1900, 2000, 2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800]
MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"]
BASE = 4200.0       # MRR de diciembre de 2026
ARPU_ALTA = 42.0    # US$ de MRR por alta

def num(n):
    return f"{n:,.0f}".replace(",", ".")

def dec(x, d=1):
    return f"{x:,.{d}f}".replace(",", "X").replace(".", ",").replace("X", ".")

def meta(tasa):
    """Devuelve el MRR objetivo de cada mes si se crece 'tasa' cada mes, compuesto."""
    return [BASE * (1 + tasa) ** (i + 1) for i in range(12)]

m5, m2 = meta(0.05), meta(0.02)
print("mes     MRR real   crec. real   altas reales   altas que pedía +5 % ese mes   veces las altas reales")
anterior = BASE
for i, mes in enumerate(MESES):
    # lo que el MRR cambió por todo lo demás (bajas, subidas de plan, contracción) con las altas reales
    resto = MRR[i] - anterior - ARPU_ALTA * ALTAS[i] / 1000
    pide = (0.05 * anterior - resto) / (ARPU_ALTA / 1000)
    print(f"{mes}  {dec(MRR[i]):>9}  {dec(100 * (MRR[i] / anterior - 1), 2):>9} %  {num(ALTAS[i]):>12}  {num(pide):>27}  {dec(pide / ALTAS[i]):>18}")
    anterior = MRR[i]

print()
crec = (MRR[-1] / BASE) ** (1 / 12) - 1
print(f"Crecimiento real compuesto: {dec(100 * crec, 2)} % al mes; la meta pedía 5 %")
print(f"MRR de diciembre: real {dec(MRR[-1])}, meta 5 % {dec(m5[-1])}, trayectoria de 2 % {dec(m2[-1])}")
print(f"El real alcanza {dec(100 * MRR[-1] / m5[-1])} % de la meta de 5 % y {dec(100 * MRR[-1] / m2[-1])} % de la trayectoria de 2 %")
```

```
# Windows
python meta_5.py

# macOS y Linux
python3 meta_5.py
```

1. Mira cuántas altas habría pedido la meta de +5 % en enero y compáralas con las 1.800 reales.
2. Cambia `0.05` por `0.03` en `pide` (la línea con `0.05 * anterior`) y en `meta(0.05)`, y mira desde qué mes las altas reales alcanzarían para un 3 %.
3. Cambia `0.02` por `0.025` en la trayectoria con piso y mira cuántos puntos porcentuales de diferencia hay en diciembre contra el MRR real.
4. Mira qué mes tuvo el crecimiento real más alto y por qué (pista: abril, la subida de precio de US$60.000).

**Qué observar:** la meta pedía entre 4.500 y 6.500 altas al mes, entre 2,2 y 3,6 veces las altas reales: aun el mejor mes, abril, con la subida de precio, quedó a más del doble. El crecimiento real compuesto fue de 1,59 % al mes, y el MRR de diciembre quedó en el 67,3 % de la meta de 5 % pero en el 95,2 % de una trayectoria de 2 %. Una meta que ninguna capacidad razonable puede cumplir no motiva: es un **deseo** (*wish*), y el sistema debería decirlo antes de que pasen los doce meses.

## Evaluación

La **evaluación** (`EVALUATION.md`) responde si una intervención funcionó, no solo si el resultado mejoró. Una decisión estratégica no puede probarse con un **grupo de control** (*control group*: un grupo parecido que no recibe la intervención, para comparar): no se puede dirigir una empresa dos veces. Por eso D01 usa la evidencia más débil, pero la usa con orden: **escribir la previsión antes y compararla con el resultado seis meses después**.

- **Previsión del churn (4 de enero de 2027).** Renata Silva dijo que, sin hacer nada nuevo, el churn se quedaba en 1,5 %; para llegar a 0,5 % había que ver quién se iba antes de que se fuera. Resultado: 1,50 % en enero y 0,49 % en septiembre, y 0,46 % en diciembre. La previsión de ocho a doce meses se cumplió en ocho. Es un antes y después, sin control: parte de la mejora puede ser de la subida de precio y del crecimiento de la base.
- **Previsión del crecimiento.** La capacidad decía que +5 % pedía más de tres veces las altas posibles. El resultado, +20,8 % en doce meses contra los +79,6 % de la meta compuesta, lo confirmó: no había que esperar a diciembre para saberlo.
- **`DEC-D01-003` (lunes 18 de octubre de 2027).** Con el churn bajo 0,5 % en septiembre (el cierre se publicó el 12 de octubre), el comité decidió mantener la meta en 0,5 % con la brecha de sostenimiento abierta (seis meses seguidos) y no declarar victoria con un mes. El churn siguió bajo el límite en octubre, noviembre y diciembre: cuatro meses, de seis.

Se **escala, pivota o detiene** con umbrales fijados antes: una meta se revisa si la brecha lleva tres meses y la capacidad no la explica.

## Aprendizaje y gobierno

El **aprendizaje** (`LEARNING.md`) cambia cómo se opera. D01 registra cuatro:

- `APR-D01-001`: una meta sin definición no es una meta, es un deseo con nombre; la definición va antes que la cifra.
- `APR-D01-002`: cambiar una meta con una brecha abierta esconde la brecha; la meta original queda visible.
- `APR-D01-003`: la pregunta de capacidad va antes de fijar la meta, no después de fallarla.
- `APR-D01-004`: crecer y rentabilidad compiten por la misma caja; se decide con pisos y no con deseos.

Cada decisión estratégica deja una lección que viaja a T08 por R075 en cinco días hábiles. El **gobierno** (`GOVERNANCE.md`) fija cuándo se revisa y cuándo se rediseña: el comité se reúne cada trimestre, D05 entrega una recomendación (R076) y D01 responde en la sesión siguiente. La doble función de Alberto, dueño de S00 y de D01, es una observación abierta para D05.

## Cómo se implementa, paso a paso

**Estado en diciembre de 2027.** D01 cerró la **etapa 2, modelar** (resultado comprendido): el contrato se firmó el 29 de noviembre y el modelo causal v0.1 se aprobó el lunes 20 de diciembre. Falta la etapa 3, **diseñar**: acordar las dedicaciones, firmar los contratos de interfaz R059, R060 y R061, y aprobar la matriz de decisiones. D01 es el sistema más joven: está en la ola 4, que empezó el 1 de noviembre de 2027 y termina en marzo de 2028.

Las **ocho etapas** del método, con lo que se hace en D01 (el [capítulo 10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) es el dueño del método). Los plazos son semanas de esfuerzo de cada etapa y las etapas se solapan: el inventario de pendientes empezó en noviembre, antes de firmar el contrato el día 29, y por eso la etapa 2 cabe entre esa firma y el modelo causal aprobado el 20 de diciembre (tres semanas de calendario).

| Etapa | Qué se hace | Quién | Plazo (esfuerzo) | Criterio que la cierra |
|---|---|---|---|---|
| 1. Definir | Línea base, contrato y dueño | Alberto Lugo, Alicia Ferrán | 4 semanas | El contrato firmado (`CR-D01 v1`, 29 de noviembre de 2027) |
| 2. Modelar | Inventariar pendientes y escribir el modelo causal | Alberto, Silvana Ocampo | 4 semanas | Seis causas con signo, rezago y evidencia |
| 3. Diseñar | Cuatro intervenciones, roles y contratos R059 a R061 | Alberto, Alicia | 9 semanas | Modelo operativo y contratos aprobados |
| 4. Instrumentar | Tablero trimestral, agente observador en **modo sombra** (*shadow mode*: observa y no actúa) | T01, Iván Carrasco | 8 semanas | Indicadores solos, alertas probadas |
| 5. Implementar | Primer comité trimestral con tablero | Alberto, el comité | 1 trimestre | Corre y se puede revertir |
| 6. Validar | Previsión contra resultado a seis meses y límites | Evaluador y T01 | 4 semanas | Efecto probado y límites respetados |
| 7. Operar | Cadencia, excepciones y seis trimestres con metas definidas | Alberto | Continuo | Metas definidas durante seis trimestres |
| 8. Evolucionar | Pasar lecciones, versionar, revisar con D05 | Alberto, Silvana Ocampo | Trimestral | Mejoras verificadas y versionadas |

> **Laboratorio interactivo: La lista de implantación de D01**
>
> Marca los pasos cumplidos de D01 y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Parte de «Diciembre de 2027» (etapa 2 cerrada) y desmarca un paso de la etapa 1: mira cómo el sistema retrocede aunque haya pasos cumplidos más adelante.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/48-d01-direccion-estrategica.html#48-lab-3

## La tecnología que lo sostiene

Dónde vive cada pieza (las marcas son ejemplos públicos del mercado, a diciembre de 2026, nunca una recomendación):

- **Registro ESM** (*Enterprise System Management*, gestión de sistemas empresariales): guarda las metas, los contratos, el modelo causal y las decisiones; el capítulo 55 lo describe.
- **BI** (*Business Intelligence*, tableros y análisis): muestran las tres metas con su definición y su estado; los alimenta T01 desde la plataforma de datos (dbt, Apache Airflow y PostgreSQL, como ejemplos).
- **Simulaciones:** las corre `ag-s00-analista` sobre el modelo de valor de S00.
- **Plataforma de agentes:** hospeda a `ag-d01-observador` y `ag-d01-evaluador`; sin permiso para cambiar una meta.
- **Calendario y actas:** las del comité, en el registro de decisiones.

## Traspaso

El **traspaso** es lo que queda dicho para quien lea el expediente después.

- **Decisiones tomadas:** `DEC-D01-002` (4 de enero de 2027): las tres metas de la dirección. `DEC-D01-003` (18 de octubre): mantener la meta de churn en 0,5 % con la brecha de sostenimiento abierta y no cambiar ninguna meta sin evidencia.
- **Pendientes:** `DEC-D01-001`: si la meta del +5 % es de MRR o de ingreso reconocido. D02 y T10 recomiendan una meta primaria en MRR neto de impuesto (el MRR dividido entre 1,15), con el ingreso reconocido como contrapeso. El EBITDA, sin meta: el método de `DEC-S01-004` (doce cierres, escenarios y una meta de margen como trayectoria con piso), `DEC-S02-003` (reformular el 5 % como trayectoria con piso), `DEC-S03-001` (referencia de US$22,00 por cliente sin programa) y `DEC-S00-001` (los cinco pisos). El comité decide el lunes 17 de enero de 2028, cinco días después del doceavo cierre conciliado (miércoles 12).
- **Supuestos:** que una trayectoria de 2 % al mes con piso sea alcanzable (el crecimiento real compuesto fue de 1,59 %), la fecha de las decisiones y las dedicaciones del comité son del caso, no medidas.
- **Solicitudes a otros sistemas:** a S00, los cinco pisos con su escenario, antes del 10 de enero de 2028; a D02, la brecha de cada meta con su decisión; a D05, una opinión sobre la doble función de Alberto; a T10, el piso de liquidez; a T01, el tablero trimestral.
- **El expediente para descargar:** al pie de la página, el enlace «Descargar en Markdown» entrega este expediente completo como plantilla.

La idea clave: **una meta es una promesa con definición, dueño y fecha: D01 no la baja cuando falla, la mantiene visible, pregunta si la capacidad alcanza y solo la cambia si la evidencia lo justifica.**

### Pruébate

- **¿Cuántas de las tres metas de enero de 2027 están definidas en diciembre y por qué las otras dos no?**
  Respuesta: Una de tres: el churn. El crecimiento no sabe si habla de MRR o de ingreso reconocido (`DEC-D01-001`) y el EBITDA no tiene número porque se esperan doce cierres conciliados.
- **¿Cuáles son las cuatro preguntas para cambiar una meta?**
  Respuesta: ¿Hay evidencia?, ¿queda visible la meta original?, ¿está versionado el cambio?, ¿hay decisión para cada brecha abierta, confirmada por D02? Con un «no» se rechaza.
- **¿Por qué la meta de +5 % mensual es más un deseo que una meta?**
  Respuesta: Pide unas 6.000 altas al mes y la capacidad de instalación es de 1.800: más de tres veces. Sin capacidad que la sostenga, no organiza el trabajo de nadie.
- **¿Qué dice `CI-R061` y quién responde?**
  Respuesta: Revisión trimestral del rumbo y respuesta a un caso escalado en 10 días hábiles. Responde Alberto Lugo como dueño de D01.
- **Un director propone borrar la meta de +5 % y poner +2 % para «cerrar el año en verde». ¿Qué responde D01?**
  Respuesta: Que la meta original se queda visible junto a la nueva con la brecha de cada una; +2 % puede aprobarse solo como trayectoria con piso, no como reemplazo.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es un mapa estratégico (*strategy map*) y en qué se parece a un árbol de valor?
   Pista: busca «Kaplan Norton strategy map».
2. ¿Qué es la dirección por objetivos (*management by objectives*) y qué le critican?
   Pista: busca «management by objectives Drucker».
3. ¿Qué es la ley de Goodhart y por qué una meta mal diseñada la activa?
   Pista: busca «Goodhart's law».
4. ¿Qué es el método Hoshin Kanri y cómo despliega las metas hacia abajo en una empresa?
   Pista: busca «Hoshin Kanri».
5. ¿Qué es la previsión por clase de referencia (*reference class forecasting*) y cómo ayudaría a fijar una meta de crecimiento?
   Pista: busca «reference class forecasting Flyvbjerg».

### Para saber más

- [Árboles de valor](https://aaramirez.github.io/arboles-de-valor/) · curso
- [Mapa estratégico (Wikipedia)](https://en.wikipedia.org/wiki/Strategy_map) · artículo
- [Ley de Goodhart (Wikipedia)](https://en.wikipedia.org/wiki/Goodhart%27s_law) · artículo
- [Hoshin Kanri (Wikipedia)](https://en.wikipedia.org/wiki/Hoshin_Kanri) · artículo
