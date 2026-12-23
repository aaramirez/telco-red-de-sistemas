---
titulo: "I05 Monetización"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 26 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/26-i05-monetizacion.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# I05 Monetización

*El martes 9 de febrero de 2027, el comité de resultados de Fibra Ejemplo aprueba subir el Hogar 200 de US$30 a US$32 para 30.000 cuentas. Fabián Mora, el dueño de I05, no defiende la subida con la cifra que más luce (US$60.000 más de MRR al mes) sino con otra: cuántas cuentas pueden irse antes de que la subida deje de valer la pena y cuántas se van de verdad. Este capítulo es el expediente completo de I05, el sistema que decide cuánto cuesta cada plan, qué descuentos existen y cuándo vencen. Verás su contrato, su modelo causal, sus intervenciones, su evaluación y la lista de implantación, y harás dos laboratorios y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/26-i05-monetizacion.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

Este capítulo es un expediente: los documentos que describen un sistema de punta a punta. Fibra Ejemplo es un operador ficticio, la historia ocurre entre enero de 2027 y marzo de 2028 (hoy es el 20 de diciembre de 2026) y todas las cifras son ilustrativas. Lo que sigue es una **propuesta**, no una norma: el modelo de 35 sistemas, la ficha de 12 componentes y las 8 etapas son una forma de organizar un telco por resultados ([capítulo 9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html) y [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html)). El [capítulo 17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html) explica cómo recorrerlo.

## La idea con una analogía, y qué no es este sistema

> **Imagínalo así.** Una panadería de barrio sube el pan 5 centavos. Casi todos se quedan, unos pocos se van a la panadería de la esquina y el dueño gana más por cada pan. Su pregunta no es «¿cuánto subo?», sino «¿cuánto me queda después de los que se van?». Y hay otra, menos vistosa: ¿cuántos clientes siguen pagando el precio de una oferta que debió terminar hace meses?

**I05 Monetización** es el sistema que responde esas dos preguntas en Fibra Ejemplo. Un **sistema orientado a resultados** (*outcome-oriented system*) es un conjunto de personas, agentes de IA (inteligencia artificial), reglas, datos y tecnología organizado para producir un **resultado** (*outcome*): un cambio verificable en la empresa, no una lista de **actividades** (*activities*) ni de **entregables** (*outputs*). El resultado de I05 es el ingreso recurrente que sale de cambiar precios y planes, contado después de las bajas que provoca. Ese ingreso mensual recurrente es el **MRR** (*Monthly Recurring Revenue*): lo que los clientes activos pagan cada mes por sus planes, con el impuesto incluido. Fibra Ejemplo tiene 100.000 clientes, un **ARPU** (*Average Revenue Per User*, ingreso promedio por cliente) de US$42 y un MRR de US$4,20 millones.

Qué **no** es I05, y el capítulo [6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html) lo explica con más detalle:

- **No es un departamento.** Fabián Mora es jefe de precios y producto, pero el sistema incluye a analistas de datos, finanzas, atención y cumplimiento que no le reportan. El organigrama sigue igual.
- **No es un software.** El catálogo de precios vive en el **BSS** (*Business Support Systems*, los sistemas de facturación y productos del operador) y es una herramienta del sistema. El software de un telco se explica en [«Arquitectura de los sistemas de un telco»](https://aaramirez.github.io/arquitectura-de-sistemas-telco/).
- **No es una lista de tareas.** «Subir el precio» es una actividad. El sistema se mide por lo que queda: el MRR neto.
- **No es expansión.** Cuando un cliente pasa de Hogar 200 a Hogar 500 por su cuenta, el ingreso es de [I03](https://aaramirez.github.io/telco-red-de-sistemas/24-i03-expansion.html). La regla que traza esa frontera está en este capítulo.

## Ficha ejecutiva

La ficha ejecutiva (`FAS_EXEC`) cabe en una página: es lo que lee un directivo antes de entrar al detalle.

| Elemento | En I05 |
|---|---|
| Propósito | Fijar el precio de cada plan según lo que vale para el cliente y lo que ofrece la competencia, cuidando que cada cambio deje más ingreso del que cuestan las bajas que provoca. |
| Resultado | Efecto neto de precio y planes sobre el MRR, sin doble atribución con expansión ni retención. |
| Meta de diseño | +US$33.600 al mes (0,8 % del MRR de US$4,20 millones), US$403.200 en el año. |
| Real en 2027 | +US$60.000 una sola vez, en abril. Los demás meses, 0. Brecha del año: −US$343.200. |
| Decisión pendiente | `DEC-I05-004`: cambiar la meta mensual por una meta anual con un límite de bajas atribuibles al precio. |
| Dueño | Fabián Mora, jefe de precios y producto. |
| Límites | Bajas atribuibles al precio hasta el 0,5 % de las cuentas expuestas; aviso de 30 días; nada de subir a cuentas con permanencia, con descuento vigente o con una falla abierta. |
| Próximos criterios de aceptación | Doce meses con las bajas por precio dentro del límite y descuentos sin excepciones sin registrar. |

La brecha de −US$343.200 avisa sobre la meta, no sobre un fracaso: nadie sube el precio de lista cada mes. La meta de +US$33.600 salió del **puente de diseño**, que reparte entre los sistemas los +US$210.000 mensuales que pidió la dirección ([capítulo 20](https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html)); `DEC-I05-004` propone corregirla.

## Identidad y límites

I05 existe para que el precio sea una decisión con dueño y con evidencia. Lo que queda **dentro**: la lista de precios y los planes; las promociones y los descuentos (cuánto, a quién y hasta cuándo); las subidas y bajadas de lista; y la medición de cómo reaccionan los clientes. Lo que queda **fuera**: cobrar (es de [T10](https://aaramirez.github.io/telco-red-de-sistemas/47-t10-finanzas-y-tesoreria.html)); retener a quien ya decidió irse (es de [I02](https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html)); vender más planes a clientes que ya tienen servicio (I03); diseñar productos nuevos (es de [I07](https://aaramirez.github.io/telco-red-de-sistemas/28-i07-desarrollo-de-productos.html)); y detectar los descuentos mal cargados en facturación (es de [I08](https://aaramirez.github.io/telco-red-de-sistemas/29-i08-aseguramiento-de-ingresos.html)).

Sus **vecinos** son pocos. I05 no recibe ninguna relación en el registro y entrega dos: **R008** (*efecto precio y planes*) a [S02](https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html), que consolida el crecimiento de ingresos, y **R013** (*efecto del precio sobre el abandono*) a I02. Ambas, contribución operativa.

*Diagrama: **Los vecinos de I05.** El sistema está al centro. A la izquierda, una caja punteada recuerda que no hay relaciones de entrada en el registro. A la derecha salen R008 (efecto precio y planes) hacia S02 y R013 (efecto del precio sobre el abandono) hacia I02, ambas en verde, el color de la contribución operativa. Cada flecha lleva su identificador, que es también el del contrato de interfaz (`CI-R008` y `CI-R013`).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/26-i05-monetizacion.html#26-diagrama-1))

Usa datos de T01 y de T09 como servicio; la revisión transversal ([capítulo 53](https://aaramirez.github.io/telco-red-de-sistemas/53-la-revision-transversal.html)) decide si merecen un contrato. La tensión entre sus dos salidas es el corazón del sistema: R008 pide más precio y R013 avisa a I02 que ese precio puede costar bajas.

## Contrato de resultados

El **contrato de resultados** (*outcome contract*) es el documento que dice qué se debe lograr, cómo se mide y dentro de qué **límites** (*guardrails*), con un solo **dueño del resultado** (*outcome owner*). Cada indicador lleva un nombre `KPI.<sistema>.<NOMBRE>`; un **KPI** (*Key Performance Indicator*) es un indicador clave de desempeño. La forma completa del contrato está en el curso [«Gestión por resultados con IA»](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html); aquí va el de I05 (`OUTCOMES.md`, versión `CR-I05 v1`).

| Campo | Contenido |
|---|---|
| Indicador principal | `KPI.I05.EFECTO_PRECIO_PLANES`: MRR neto de precio y planes del mes, en US$, con impuesto, antes de las bajas. |
| Fórmula | Suma de (precio nuevo − precio anterior) × cuentas que lo pagan al cierre, sobre los cambios de lista decididos por I05 en el mes. No incluye las cuentas que cambian de plan ese mes (van a I03). |
| Universo | Cuentas activas de postpago, salvo permanencia vigente, falla o queja abierta en 60 días y descuento vigente. |
| Fuente | Catálogo y facturas del BSS, conciliados con el **CRM** (*Customer Relationship Management*, gestión de la relación con el cliente). T01 calcula el indicador. |
| Frecuencia | Mensual, con el cierre del día 8 hábil. Las bajas por precio, a diario. |
| **Línea base** (*baseline*) | Diciembre de 2026: 0. No hubo cambios de precio de lista; Hogar 200 cuesta US$30. |
| **Meta** (*target*) | De diseño: +US$33.600 al mes. Real de 2027: +US$60.000 en abril. La meta definitiva está pendiente (`DEC-I05-004`). |
| Umbrales | Alerta temprana: bajas por precio a 30 días de un cambio, verde hasta 0,5 %, ámbar de 0,5 % a 0,8 %, rojo desde 0,8 % (se revierte). El límite 1 de abajo se mide a 60 días; la lectura a 30 anticipa ese límite. |
| Límites | 1) Bajas atribuibles al precio, hasta 0,5 % de las expuestas a 60 días. 2) Aviso por escrito de 30 días o más. 3) No subir cuentas con permanencia, descuento vigente o falla abierta. 4) Ninguna promoción con contribución negativa: el precio sin impuesto no baja de US$14,52 (costo variable por cliente). 5) Precios publicados con impuesto incluido. |

De las 51.000 cuentas de Hogar 200, 30.000 eran elegibles; 12.000 tenían permanencia, 6.000 una falla o queja abierta y 3.000 un descuento vigente.

Hay una distinción que ordena la discusión: el **MRR** es el stock de valor recurrente al cierre del mes, con impuesto; el **ingreso reconocido** es el contable, sin impuesto. La subida de abril aporta US$60.000 de MRR y unos US$52.200 de ingreso reconocido al mes (60.000 ÷ 1,15). Cuál es «el ingreso» de la meta del +5 % lo decide `DEC-D01-001`, no I05; mientras tanto el sistema trabaja con MRR.

Este indicador es **rezagado** (*lagging indicator*): confirma lo que ya pasó. Su pareja es **adelantada** (*leading indicator*): los descuentos sin fecha de fin de hoy anticipan el MRR que se dejará de cobrar.

## Modelo causal

El **modelo causal** (*causal model*) dice qué factores producen el resultado, con qué signo y con cuánta demora. No dice cuánto pesa cada uno sin evidencia: eso se mide. Cada factor es una **palanca** (*lever*) si I05 puede moverlo, o un dato del entorno si no.

*Diagrama: **El modelo causal de I05.** Seis factores a la izquierda, cada uno con su signo sobre el MRR neto y su rezago. Todos llegan a una caja central, las cuentas que se quedan con el precio nuevo (y, por diferencia, las bajas atribuibles al precio), de donde sale el MRR neto de precio y planes. La flecha punteada es la **retroalimentación** (*feedback*): las bajas por precio vuelven, por R013, a la próxima decisión. Abajo, el grado de control de cada factor.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/26-i05-monetizacion.html#26-diagrama-2))

| Factor | Signo | Rezago | Grado de control | Evidencia |
|---|---|---|---|---|
| Elasticidad (qué tanto reaccionan los clientes al precio) | − | 0 a 2 meses | Influenciable: se estima, no se controla | Abril: +0,45 **pp** (puntos porcentuales) de bajas con una subida del 6,7 %; parece crecer con el tamaño de la subida (hipótesis) |
| Mezcla de planes (*mix*) | + | 1 a 3 meses | Parcial | De 500 a 1.400 cuentas suben cada mes de Hogar 200 a 500 en 2027; son de I03 |
| Disposición a pagar | + | Sin rezago | Externo | Sin evidencia propia; depende de un estudio de mercado trimestral (pendiente) |
| Promociones y descuentos | − | 0 a 6 meses (lo que dura la oferta) | Directo | 5.200 cuentas con descuento; 1.250 con uno que debió vencer, US$10.000 de MRR al mes |
| Competencia | − | 1 a 3 meses | Externo | «Precio y competencia» causa 330 de las 1.500 bajas de diciembre de 2026; el dato no separa las dos |
| Reacción del cliente al aviso | − | 0 a 2 meses | Influenciable | Bajas por precio de 0,3 % a los 12 días de abril; el aviso de 31 días las amortigua |

El grafo de relaciones entre sistemas no es un grafo causal: R013 dice que fluye información entre I05 e I02; el modelo dice por qué cambian las bajas. Hay una **laguna** declarada: precio y competencia se mezclan en una misma causa de baja (330 de 1.500), y mientras el CRM no las separe, I05 no puede atribuir bajas a un competidor (solicitud a T01, en el traspaso). La teoría de la sensibilidad está en [«Árboles de valor»](https://aaramirez.github.io/arboles-de-valor/10-sensibilidad-y-elasticidad.html).

## Intervenciones y modo de operación

Una **intervención** (*intervention*) es un mecanismo de acción con disparador, costo, efecto esperado y forma de revertirla, no una tarea de una lista. I05 tiene cuatro (`INT-I05-NN`).

| ID | Intervención | Disparador | Costo | Efecto esperado | Criterio de reversión |
|---|---|---|---|---|---|
| `INT-I05-01` | Simular precios | Antes de proponer un cambio de lista | Sin costo incremental | Rango de MRR neto y de bajas | Si la simulación se aleja del efecto medido más de un factor de dos, se recalibra |
| `INT-I05-02` | Experimentar con segmentos | Subida de lista aprobada; o promoción nueva en la web | US$1.500 (aviso y guion de atención) | En abril, +US$55.680 netos con 135 bajas adicionales | Bajas por precio de 0,8 % o más a 30 días |
| `INT-I05-03` | Controlar descuentos | Toda promoción nueva y cada vencimiento | US$6.000, una vez (catálogo en G06) | Cortar los descuentos sin fecha de fin (unos 100 nuevos al mes) | Se van más del 20 % de las cuentas que vuelven a precio de lista |
| `INT-I05-04` | Monitorear el **churn** (la tasa de bajas) por precio | Cada cambio de precio y cada alerta | Sin costo incremental | Detectar en días una reacción de los clientes | No aplica: solo observa |

Cuando se puede aleatorizar (las altas de la web), I05 hace una prueba A/B (a cada persona se le muestra una de dos ofertas, elegida al azar). Cuando no (30.000 cuentas que ya existen), compara contra un grupo parecido que no recibió el cambio, un método con más supuestos que detalla la sección de evaluación. El **modo de operación** es *normal* (los descuentos se cierran solos y se revisa cada semana) o de *alerta*: con bajas por precio sobre 0,5 % se detiene todo cambio y se reúne el núcleo del sistema.

*Diagrama: **La subida de abril, de arriba abajo.** Siete pasos con su fecha: simular (enero y febrero), decidir en el comité (martes 9 de febrero), avisar (lunes 1 de marzo), entrar en vigencia (jueves 1 de abril), mantener o revertir (martes 13 de abril), medir (abril y mayo) y aprender (martes 8 de junio). El color de cada fecha dice qué tipo de paso es: decisión (azul), aviso (cálido), efecto (verde).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/26-i05-monetizacion.html#26-diagrama-3))

> **Laboratorio interactivo: Subir el precio**
>
> Mueve el aumento del Hogar 200, la sensibilidad de los clientes (cuántas bajas extra provocaría una subida del 10 %) y las cuentas expuestas. Mira el MRR neto, que casi siempre sube, y las bajas extra contra el límite del 0,5 %, que es lo que de verdad frena la subida. Prueba «Una subida de US$4» y «US$2 con clientes más sensibles».
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/26-i05-monetizacion.html#26-lab-1

> **En Fibra Ejemplo.** El jueves 1 de abril de 2027 sale a las cuentas elegibles de Hogar 200 la primera factura con US$32. Fabián Mora no mira el MRR esa mañana: mira el panel de bajas por precio. A los 12 días van en 0,3 % y el criterio de reversión queda lejos; el martes 13 de abril el comité decide mantener la subida (`DEC-I05-002`). El MRR de abril cierra en US$4.379,3 mil, +2,55 % contra marzo: sin los US$60.000 habría crecido 1,1 %. Lo que más celebra el equipo ese día es que Renata Silva, de I02, tenía la lista de cuentas en riesgo desde el 15 de febrero y ya había hablado con las de mayor riesgo.

## Capacidades

Una **capacidad** (*capability*) es lo que el sistema necesita saber o poder hacer, sin importar quién. Se parte de las intervenciones, no de los cargos.

| Capacidad | Tipo | Existe | Falta | Quién la presta |
|---|---|---|---|---|
| Estimar la elasticidad por plan y segmento | Datos | Historial de cambios y promociones de 2026 | Separar precio y competencia en las causas de baja | T01 (el analista de evaluación que T01 asigna) |
| Simular precios y escenarios | Agente | Hoja de cálculo; modo sombra desde marzo de 2027 | Agente diseñador con registro de cada corrida | T03 (Iván Carrasco) |
| Cargar y vencer precios y descuentos en el catálogo | Tecnología | Catálogo en el BSS | Fecha de fin obligatoria por regla | G06 (Lisandro Neira) |
| Redactar y enviar el aviso de cambio de precio | Humana y tecnología | Plantillas de aviso, campañas del CRM | Revisión de cumplimiento por texto | T06 y T05 |
| Medir un efecto contra un grupo de comparación | Datos | Método de diferencias en diferencias | Plantilla de evaluación reutilizable | T01 y T08 |
| Conocer el precio y la oferta de la competencia | Datos | Revisión manual de sitios públicos | Estudio de mercado trimestral | Por contratar (comercial) |

## Roles

El **dueño del resultado** es una persona; los demás participan con una dedicación acordada.

| Persona o agente | Rol en I05 | Dedicación |
|---|---|---|
| Fabián Mora | Dueño del resultado | 35 % (y 25 % en I07 desde agosto: 60 % de su tiempo en sistemas) |
| Analista de evaluación que T01 asigna | Elasticidad y evaluación | 20 % |
| Amalia Cortés (S01) | Revisa el efecto en margen | 5 % |
| Mercedes Lara (T06) | Revisa el aviso al cliente | 5 % |
| Paloma Ríos (T05) | Comunicación y experiencia | 5 % |
| Lidia Paz (G04) | Guion de atención del aviso | 5 % |
| `ag-i05-predictor` | Agente predictor: elasticidad por segmento | Cuota diaria |
| `ag-i05-disenador` | Agente diseñador: simula escenarios de precio | Bajo demanda |
| `ag-i05-observador` | Agente observador: descuentos que vencen y bajas por precio | Continuo |

Fabián ilustra la **doble estructura**: sigue siendo jefe de precios y producto y es dueño de dos sistemas; si dos prioridades chocan, las lleva a D04 (lunes, 9:00). Los agentes de IA **no son sistemas**: son roles dentro de I05 que pasaron por **modo sombra** (*shadow mode*: calculan y muestran, pero no actúan) antes de recomendar.

## Interfaces

Una **interfaz** (*interface*) es el punto donde un sistema le da algo a otro. Su **contrato de interfaz** (*interface contract*) escribe qué se entrega, con qué calidad, cuándo y quién responde en cada extremo, a veces con un **acuerdo de nivel de servicio** (*SLA, Service Level Agreement*). Los dos de I05 son salidas.

| Relación | Con | Tipo | Qué entrega | Contrato |
|---|---|---|---|---|
| `R008` | S02 Crecimiento de ingresos | Contribución operativa | El efecto precio y planes del mes, con su regla de atribución | `CI-R008`: cifra al cierre del día 8 hábil, conciliada con el BSS; lo que cambia de plan en el mes no se incluye; I05 avisa a S02 con 30 días de anticipación de todo cambio de precio de lista |
| `R013` | I02 Retención de clientes | Contribución operativa | El efecto del precio sobre el abandono | `CI-R013`: aviso a I02 con 45 días de anticipación de todo cambio de precio de lista, con la lista de cuentas expuestas y la ventana de riesgo; I02 prepara sus ofertas; no se sube el precio a cuentas con oferta de retención ni con falla abierta |

El contrato `CI-R013` protegió la subida de abril: I02 recibió la lista el lunes 15 de febrero (45 días antes del 1 de abril) y tuvo semanas para preparar sus llamadas. Sin contrato, I02 se habría enterado por el aviso, como los clientes.

## Recursos

I05 es un sistema barato:

| Recurso | Demanda | Capacidad | Costo mensual |
|---|---|---|---|
| Personas | 0,75 **FTE** (*Full-Time Equivalent*, equivalente a tiempo completo; 35 + 20 + 4 × 5 %) | Fabián Mora, T01, S01, T06, T05, G04 | US$4.500 (0,75 × US$6.000 de costo cargado); ya está en las líneas de sus áreas |
| Agentes | Tres roles, uso diario | Cuota de la plataforma de agentes | US$600 |
| Herramientas | Catálogo, CRM, plataforma de datos, **BI** (*Business Intelligence*, inteligencia de negocio) | Ya existen | US$0 incremental |
| Estudio de mercado trimestral | Lectura de la competencia | Por contratar | US$2.000 (propuesta) |
| **Total OPEX** (*operating expenditure*, gasto operativo) |  |  | **US$5.100 (con el estudio, US$7.100)** |
| **CAPEX** (*capital expenditure*, inversión) |  |  | **0** |

La subida de abril aporta US$55.680 de MRR neto al mes, unos US$50.400 de **EBITDA** (*Earnings Before Interest, Taxes, Depreciation and Amortization*, resultado antes de intereses, impuestos, depreciación y amortización; US$52.174 de ingreso sin impuesto − 135 × US$27,83 + 135 × US$14,52 de costo variable evitado = US$50.377), y el sistema cuesta US$5.100 al mes. El programa de implantación se evalúa en el capítulo [56](https://aaramirez.github.io/telco-red-de-sistemas/56-un-ano-de-operacion.html).

## Decisiones y autonomía

Un agente actúa solo dentro de una política escrita: es la **autonomía acotada** (*bounded autonomy*). Los cuatro niveles del modelo en I05:

| Nivel | Quién decide | Qué decide |
|---|---|---|
| 1. Automático | Regla o agente, con registro | Cerrar un descuento que llegó a su fecha de fin; alertar bajas por precio; simular |
| 2. Operativo | Analista de precios | Un descuento individual de hasta 10 % por tres meses con motivo registrado; corregir un error del catálogo |
| 3. Dueño | Fabián Mora | Subir el precio de lista de un plan hasta un 8 % con bajas proyectadas dentro del límite; lanzar una promoción con fecha de fin; extender un descuento una vez |
| 4. Gobierno | D02, y D01 si es estratégico | Subir más del 8 %, subir dos planes a la vez, o subir cuando el churn del mes ya superó el límite; cambiar la estructura de planes; resolver un conflicto con I02 (lo ve D04) |

Un agente de I05 **nunca** cambia un precio de lista, aprueba un descuento ni envía un aviso: propone, y una persona decide. Cuando una decisión sube de nivel (**escalamiento**, *escalation*), queda en el registro con su motivo. La subida de abril fue una decisión de nivel 4 aunque el 6,7 % queda por debajo del 8 %: en febrero el churn (1,30 %) superaba el límite, y subir un precio en ese momento, según la tabla, lo decide el comité, no el dueño. El capítulo [12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html) trae la regla general.

## Observabilidad

La **observabilidad** (*observability*) es poder saber, con datos confiables, cómo va el sistema. Su núcleo es el diccionario de indicadores.

| Indicador | Qué mide | Fuente | Frecuencia | Tipo |
|---|---|---|---|---|
| `KPI.I05.EFECTO_PRECIO_PLANES` | MRR neto de precio y planes del mes | BSS y CRM, conciliado | Mensual | Rezagado |
| `KPI.I05.BAJAS_ATRIBUIBLES_PRECIO` | Bajas adicionales por un cambio de precio, % de las expuestas | T01, diferencias en diferencias | Diaria y a 60 días | Límite |
| `KPI.I05.DESCUENTOS_SIN_FIN` | Cuentas con descuento sin fecha de fin o vencido | Catálogo del BSS | Diaria | Adelantado |
| `KPI.I05.ELASTICIDAD_ESTIMADA` | Bajas extra por plan para una subida de 10 % | T01 | Con cada cambio | Causal |

Toda alerta de I05 termina en una decisión:

| Alerta | Dispara | Decisión |
|---|---|---|
| Bajas por precio ≥ 0,8 % a 30 días | Panel diario | Revertir el cambio (el dueño, mismo día) |
| Descuento vence sin cambio de estado | Catálogo | Cerrarlo, o prorrogarlo una vez con motivo |
| Un competidor cambia su lista | Estudio de mercado | Revisar la elasticidad del plan afectado |
| Dato faltante del BSS en el cierre | Calidad de datos | El indicador queda en «desconocido», nunca en verde |

La última fila importa: si un dato falta, el tablero muestra **desconocido**, no verde. El tablero (`OBSERVABILITY.md`) tiene un resumen ejecutivo (resultado contra meta, brecha, decisiones que se piden) y un detalle operativo con la lista de descuentos.

> **Laboratorio interactivo: Descuentos que se quedan**
>
> Mueve el número de cuentas con descuento que no vence, el descuento medio y cuántas entran cada mes sin fecha de fin. Elige si hay regla de fecha de fin y si se corrigen las existentes (de una vez o en tres tramos) y mira el costo mensual a lo largo de 2027. Fíjate cuántas cuentas se van al volver al precio de lista: corregir solo conviene mientras sean menos del 20 %.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/26-i05-monetizacion.html#26-lab-2

## Evaluación

Una **intervención** funcionó si el resultado cambió **por ella**; eso exige una comparación. Con la subida de abril el método es el de **diferencias en diferencias** (*difference-in-differences*): se mira cuánto cambió el grupo expuesto y cuánto cambió un grupo parecido que no recibió el cambio, y la diferencia entre ambos cambios es el efecto. El grupo de comparación (*control group*, un grupo similar sin la intervención) son las cuentas de Hogar 500 de las mismas centrales.

| Grupo | Bajas por precio a 60 días, antes (feb a mar) | Después (abr a may) | Cambio |
|---|---|---|---|
| Hogar 200 expuesto (30.000 cuentas) | 0,70 % | 1,15 % | +0,45 pp |
| Hogar 500, comparación (34.000 cuentas) | 0,55 % | 0,55 % | 0,00 pp |
| **Efecto del precio** |  |  | **+0,45 pp** |

El efecto es de +0,45 pp: 135 bajas adicionales sobre 30.000 cuentas, con un **intervalo de confianza del 95 %** de 0,26 a 0,64 pp (de 78 a 192 bajas), el rango que, con los supuestos del método, contiene el efecto verdadero el 95 % de las veces. Tres lecturas:

1. **Es evidencia, no ruido:** el intervalo no incluye el cero.
2. **El límite se cumple con la estimación central (0,45 % ≤ 0,5 %), pero el extremo alto del intervalo (0,64 %) lo supera.** Por eso el sistema lo sigue vigilando.
3. **La cuenta neta no depende de ese extremo.** Cada baja cuesta US$32 al mes; 135 bajas cuestan US$4.320; el neto es US$60.000 − US$4.320 = **+US$55.680**. El punto de equilibrio está en 1.875 bajas (60.000 ÷ 32), el 6,25 % de las cuentas: unas 14 veces lo medido.

El supuesto frágil es que, sin la subida, Hogar 200 y Hogar 500 habrían evolucionado en paralelo: se comprobó con los dos meses previos, pero no se puede probar; por eso el resultado es **estimado**. Los experimentos A/B, el método cuando se puede aleatorizar, están en [«Analítica de datos para el negocio»](https://aaramirez.github.io/analitica-de-negocio/12-experimentos-ab.html). La atribución del efecto precio, sin pisar a expansión ni a retención, sigue esta regla:

*Diagrama: **A quién cuenta cada movimiento de una cuenta.** Cinco filas: un cambio de precio de lista cuenta a I05 (+2); un cambio de plan del cliente cuenta a I03 por la diferencia de precio de lista del plan de origen (+15); un descuento o una bajada de plan es contracción y la gobierna S02 (−9 en el ejemplo de la oferta de retención); una baja cuenta a I02 al ARPU (−42); y una reactivación cuenta a I04 (+42). La nota de abajo da la regla de precedencia: lo que sube de plan en el mes sale de la base de la subida.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/26-i05-monetizacion.html#26-diagrama-4))

La regla evita el **doble conteo** (*double counting*, contar el mismo dinero en dos sistemas) con una **atribución** (*attribution*) explícita: de quién es cada dólar ([«Árboles de valor»](https://aaramirez.github.io/arboles-de-valor/11-escenarios-y-atribucion.html) la explica con otros ejemplos). Las bajas se valoran a US$32 en la cuenta de I05 y a US$42 de ARPU en el puente de S02: las dos cifras son correctas, cada una en su cuenta.

### Práctica (en la terminal): Mide el efecto de una subida de precio con diferencias en diferencias

Vas a escribir un script de Python (solo la biblioteca estándar) que calcula el efecto de la subida de abril sobre las bajas, su intervalo de confianza y el resultado neto en MRR. Necesitas Python 3.

Guarda este código como `precio.py`:

```
from math import sqrt

expuestas = 30_000      # Hogar 200 con la subida de US$2
comparacion = 34_000    # Hogar 500 de las mismas centrales, sin cambio
tasas = {
    "expuestas_antes": 0.0070, "expuestas_despues": 0.0115,
    "comparacion_antes": 0.0055, "comparacion_despues": 0.0055,
}

cambio_exp = tasas["expuestas_despues"] - tasas["expuestas_antes"]
cambio_cmp = tasas["comparacion_despues"] - tasas["comparacion_antes"]
efecto = cambio_exp - cambio_cmp

def var(p, n):
    return p * (1 - p) / n

ee = sqrt(var(tasas["expuestas_antes"], expuestas) + var(tasas["expuestas_despues"], expuestas)
          + var(tasas["comparacion_antes"], comparacion) + var(tasas["comparacion_despues"], comparacion))
bajo, alto = efecto - 1.96 * ee, efecto + 1.96 * ee

print(f"Efecto sobre las bajas: {efecto*100:.2f} pp (IC 95 %: {bajo*100:.2f} a {alto*100:.2f} pp)")
print(f"Bajas adicionales: {efecto*expuestas:.0f} (entre {bajo*expuestas:.0f} y {alto*expuestas:.0f})")

aumento, precio_viejo = 2, 30
bajas = efecto * expuestas
ganancia = expuestas * aumento
perdida = bajas * (precio_viejo + aumento)
print(f"Ganancia bruta: US${ganancia:,.0f}  pérdida por bajas: US${perdida:,.0f}  neto: US${ganancia - perdida:,.0f}")
equilibrio = ganancia / (precio_viejo + aumento)
print(f"Punto de equilibrio: {equilibrio:,.0f} bajas ({equilibrio/expuestas*100:.2f} % de las expuestas)")
print("Estimación central contra el límite del 0,5 %:", "cumple" if efecto <= 0.005 else "no cumple")
print("Extremo alto del intervalo contra el límite:", "cumple" if alto <= 0.005 else "no cumple")
```

Ejecútalo:

```
# Windows
python precio.py

# macOS y Linux
python3 precio.py
```

1. Cambia `expuestas_despues` a `0.0130` y vuelve a correr el script.
2. Cambia `aumento` a `4` y `expuestas_despues` a `0.0200`.

**Qué observar:** con los datos del caso el efecto es de 0,45 pp y el neto, de US$55.680; el equilibrio está en 1.875 bajas, unas 14 veces lo medido. La estimación central cumple el límite del 0,5 %, pero el extremo alto del intervalo no. En los pasos 1 y 2 el neto sigue siendo positivo aunque el límite se rompa: el MRR neto casi nunca frena una subida, el límite sí.

## Aprendizaje y gobierno

El **aprendizaje** es lo que cambia en el sistema por lo que se aprendió (`APR-I05-NNN`). En 2027, I05 aprendió tres cosas:

| ID | Qué se aprendió | Qué cambió |
|---|---|---|
| `APR-I05-001` | La subida de US$2 quedó dentro del límite (0,45 %); el efecto parece crecer más que proporcionalmente con la subida | El modelo causal pasa a la versión 2 con esa hipótesis |
| `APR-I05-002` | Hay US$120.000 al año en descuentos que no vencen (1.250 cuentas × US$8 × 12) | `DEC-I05-003`: todo descuento nace con fecha de fin en el catálogo |
| `APR-I05-003` | Una meta mensual de precio no tiene sentido: el precio se cambia unas pocas veces al año | Se propone `DEC-I05-004` |

El contrato se **versiona**: `CR-I05 v1` se firmó en enero de 2027 y `CR-I05 v2`, con la meta anual, espera la decisión; cada versión conserva fecha, razón, impacto y aprobador. La evidencia pasa a [T08](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html).

El **gobierno** (`GOVERNANCE.md`) dice cuándo se rediseña el sistema: si dos años seguidos las bajas atribuibles superan el límite, si el estudio de mercado muestra que manda la competencia y no la elasticidad propia, o si los choques entre I05 e I07 por la carga de Fabián Mora se vuelven frecuentes. La revisión es trimestral con [D05](https://aaramirez.github.io/telco-red-de-sistemas/52-d05-evaluacion-y-adaptacion.html). Un sistema que alcanza su meta pasa a mantenimiento.

## Cómo se implementa, paso a paso

El método de **ocho etapas** del capítulo [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) lleva un sistema de una idea a una operación bajo control. Así lo recorrió I05:

| Etapa | Qué se hace | Quién | Cuánto | Criterio que la cierra |
|---|---|---|---|---|
| 1 Definir | Nombrar al dueño, medir la línea base, firmar el contrato | Alberto Lugo, Fabián Mora, Alicia Ferrán | 4 semanas | El contrato tiene línea base, fuente, meta, límites y dueño aceptado |
| 2 Modelar | Modelo causal, elasticidad por plan, regla de atribución | Fabián Mora y el analista de evaluación que T01 asigna | 6 semanas | Las causas principales tienen signo, rezago y evidencia |
| 3 Diseñar | Cuatro intervenciones, dedicaciones, contratos `CI-R008` y `CI-R013`, matriz de decisiones | Fabián Mora, D03, Renata Silva | 7 semanas | Modelo operativo y contratos aprobados |
| 4 Instrumentar | Efecto mensual y bajas por precio calculados solos; fechas de fin en el catálogo; agentes en modo sombra | T01, G06, T03 | 10 semanas | Los indicadores se calculan solos y las alertas llevan a una decisión |
| 5 Implementar | Procedimiento del aviso; subida de abril; reversión escrita | T06, T05, G04, I02 | 12 semanas | El piloto corre con procedimientos y forma de revertirlo |
| 6 Validar | Diferencias en diferencias, límites, decidir mantener | T01, S01, Fabián Mora | 5 semanas | El efecto se probó contra una comparación y los límites se respetaron |
| 7 Operar | Cadencia diaria, semanal y mensual; excepciones registradas | Fabián Mora y su núcleo | 12 meses | Doce meses dentro del límite |
| 8 Evolucionar | Pasar evidencia a T08, reemplazar la meta, revisar con D05 | Fabián Mora, D05 | Trimestral | Lo aprendido cambió políticas, modelos o el sistema |

**Estado en diciembre de 2027.** I05 cerró la **etapa 6, «efectivo»** (el mapa del capítulo [16](https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html) la marca así). Le falta la 7: sostener doce meses dentro del límite, que aún no pasaron. En la 8 solo está la evidencia de abril en el registro; la meta anual y la revisión con D05 siguen pendientes.

> **Laboratorio interactivo: La lista de implantación de I05**
>
> Marca los pasos que ya están cumplidos y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Parte de «Diciembre de 2027» (el estado del caso) o de «Empezar de cero», y prueba qué pasa si marcas un paso de una etapa sin haber cerrado la anterior.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/26-i05-monetizacion.html#26-lab-3

## La tecnología que lo sostiene

Dónde vive cada pieza de I05, sin que sea una recomendación de ninguna marca:

| Pieza | Dónde vive |
|---|---|
| Catálogo y lista de precios, fechas de fin | BSS (el catálogo de productos del sistema de facturación) |
| Avisos al cliente, campañas y ofertas | CRM |
| Elasticidad, diferencias en diferencias | Plataforma de datos |
| Tablero del sistema | BI |
| Simulador y vigilante de descuentos | Plataforma de agentes |
| Contrato, decisiones y aprendizaje | Registro ESM (*Enterprise System Management*, gestión de sistemas empresariales; el repositorio del expediente) |

La ESM es el conjunto de prácticas de este caso; su registro es la plataforma del capítulo [55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html).

> **En la práctica.** A diciembre de 2026, algunos ejemplos públicos del mercado: para el catálogo, la interfaz estándar de gestión de catálogos de productos de TM Forum (TMF620), que implementan varios fabricantes de BSS; para el CRM, Salesforce, Microsoft Dynamics 365 y HubSpot; para el BI, Metabase y Power BI; para los datos, dbt y PostgreSQL. Lo que importa a I05 no es la marca sino tres propiedades: fecha de fin obligatoria en el catálogo, registro en el CRM de quién recibió el aviso y cuándo, y datos que separen al grupo expuesto del de comparación.

## Traspaso

El traspaso (`FAS_EXEC` más los 13 documentos) dice qué hereda quien reciba el sistema.

**Decisiones tomadas:**

- `DEC-I05-001` (martes 9 de febrero de 2027): subir Hogar 200 de US$30 a US$32 para 30.000 cuentas, con aviso el lunes 1 de marzo y vigencia el jueves 1 de abril.
- `DEC-I05-002` (martes 13 de abril): mantener la subida; no se activa la reversión.
- `DEC-I05-003` (martes 8 de junio): todo descuento nace con fecha de fin en el catálogo.

**Pendientes:**

- `DEC-I05-004` (propuesta a D02, martes 14 de septiembre, sin resolver): reemplazar la meta mensual por una meta anual con límite de bajas.
- Meta anual de 2028: se fija con el método «elasticidad medida por plan × límite de bajas × cuentas elegibles». Una subida de US$3 (6,7 %) en Hogar 500 daría hasta US$102.000 antes de bajas (34.000 × 3): una hipótesis para un piloto, no una meta.
- La definición del «ingreso» de la meta del +5 %: `DEC-D01-001`, de D01.

**Supuestos:** Hogar 500 sigue una tendencia paralela a la de Hogar 200; la sensibilidad crece con el cuadrado de la subida; el costo variable por cliente es US$14,52.

**Solicitudes a otros sistemas:** a T01, separar «precio» y «competencia» en las causas de baja; a G06, la fecha de fin obligatoria; a I08, la lista mensual de descuentos vencidos que siguen cobrándose (hoy 1.250).

**El expediente** completo está en este capítulo: «Descargar en Markdown» lo entrega como plantilla.

La idea clave: **el precio es una palanca de doble filo: I05 no mide cuánto sube, mide cuánto queda después de los clientes que se van, y cada dólar lo cuenta un solo sistema.**

### Pruébate

- **¿Por qué I05 cuenta US$60.000 sin restar las bajas?**
  Respuesta: Porque mide el efecto de precio antes de bajas; las bajas las cuenta I02, a ARPU. Así no se cuenta el mismo dinero dos veces; I05 muestra el neto como información.
- **¿Cuál es el neto de la subida y cuándo dejaría de valer la pena?**
  Respuesta: US$60.000 − 135 × US$32 = +US$55.680; dejaría de valer la pena con 1.875 bajas (60.000 ÷ 32), el 6,25 % de las cuentas.
- **¿Por qué importa el intervalo de 0,26 a 0,64 pp si el efecto central cumple el límite?**
  Respuesta: Porque su extremo alto (0,64 %) supera el límite del 0,5 %: con esa incertidumbre el sistema sigue vigilando.
- **¿A qué sistema cuenta una cuenta que sube de Hogar 200 a 500 en abril?**
  Respuesta: A I03, por US$15; sale de la base de la subida para no contarse dos veces.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es la elasticidad precio de la demanda y cómo se interpreta un valor de −0,5 o de −2?
   Pista: busca «price elasticity of demand».
2. ¿Cómo cambia el ancho de un intervalo al aumentar el tamaño de la muestra?
   Pista: busca «sample size and confidence interval width».
3. ¿Qué es la regresión a la media y cómo puede hacer creer que una subida o una oferta funcionó?
   Pista: busca «regression to the mean».

### Para saber más

- [Elasticidad precio de la demanda (Wikipedia)](https://es.wikipedia.org/wiki/Elasticidad_precio_de_la_demanda) · artículo
- [Diferencias en diferencias (Wikipedia)](https://es.wikipedia.org/wiki/Diferencias_en_diferencias) · artículo
- [Analítica de datos para el negocio: precio, volumen, mezcla y varianza](https://aaramirez.github.io/analitica-de-negocio/11-precio-volumen-mezcla-y-varianza.html) · curso
- [Gestión por resultados con IA: beneficios comprobados](https://aaramirez.github.io/gestion-por-resultados/12-beneficios-comprobados.html) · curso
