---
titulo: "I02 Retención de Clientes"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 23 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# I02 Retención de Clientes

*El lunes 1 de febrero de 2027, Renata Silva congela una lista de 6.000 clientes de las centrales Norte y Sur que el agente predictor marcó con riesgo alto de irse. Al azar, 4.800 recibirán el protocolo de retención y 1.200 seguirán como siempre. Trece semanas después, el domingo 2 de mayo, 6,0 % de los primeros y 9,5 % de los segundos se habrán dado de baja. Este capítulo es el expediente completo del sistema piloto de Fibra Ejemplo: cómo se baja el churn de 1,5 % a menos de 0,5 % y se sostiene, con su contrato, su modelo causal, sus intervenciones, su gente y sus agentes, su piloto con grupo de control (*control group*: clientes parecidos que no reciben la intervención) y el estado en diciembre de 2027. Harás tres laboratorios y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El lunes 1 de febrero de 2027 es el primer día del piloto de retención de **Fibra Ejemplo**, el operador ficticio de fibra óptica de los cursos de Telco (todo lo que sigue, cifras y personas, es **ilustrativo**: la historia ocurre entre enero de 2027 y marzo de 2028 y está inventada para enseñar). **Renata Silva**, líder de retención, un rol que no existía en diciembre, congela una lista de 6.000 clientes. Un agente de inteligencia artificial (IA) calculó quién tiene más riesgo de irse; la lista se reparte al azar; unos reciben un protocolo y otros no; trece semanas después se compara.

Este capítulo es el **expediente de I02**, escrito completo para el primer sistema que se probó. Se explica en los capítulos [9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html), [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) y [17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html); aquí se aplica.

## La idea con una analogía, y qué no es este sistema

Piensa en un médico de cabecera con una lista de pacientes. No espera a que lleguen a urgencias: mira las señales, decide a quién llamar, deriva al especialista cuando el problema no es suyo y se pregunta si su tratamiento sirvió, comparando con pacientes parecidos que no lo recibieron. Un **sistema orientado a resultados** (*outcome-oriented system*) hace eso con un resultado de la empresa: no una lista de tareas, sino un resultado con dueña, con límites y con una forma de comprobarlo. **I02 Retención de Clientes** tiene uno: que cada mes se vayan menos de cinco de cada mil clientes, y que siga así.

Qué **no** es I02 (y recuerda: los 35 sistemas, la ficha de 12 componentes, los 13 documentos y las 8 etapas son **una propuesta de este caso**, no una norma):

- **No es un departamento.** Reparar la red, ajustar precios, resolver reclamos y cobrar siguen en sus áreas; I02 las coordina hacia un resultado.
- **No es un software.** El agente predictor, el CRM (*Customer Relationship Management*, la base de clientes y contactos) y el tablero son piezas. Los «sistemas» de software, como el BSS (*Business Support System*, que factura y cobra) y el OSS (*Operations Support System*, que activa y vigila la red), se explican en [«Arquitectura de los sistemas de un telco»](https://aaramirez.github.io/arquitectura-de-sistemas-telco/).
- **No es una lista de tareas.** «Llamar a 500 clientes» es una actividad; I02 responde por las bajas.
- **No reemplaza a nadie.** No repara la red (G01), no atiende reclamos (G04) ni fija precios (I05): se lo pide con contratos ([capítulo 6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html)).

## Ficha ejecutiva: lo que hay que saber en una página

| Campo | Contenido |
|---|---|
| Propósito | Reducir y sostener la pérdida de clientes mediante la prevención y la resolución de sus causas |
| Resultado | Churn mensual (*churn*, la tasa de bajas) estrictamente menor que 0,5 %; meta (*target*) interna 0,45 % |
| Línea base (*baseline*) | 1,5 % en diciembre de 2026: 1.500 bajas sobre 100.000 clientes |
| Brecha | Evitar al menos 1.001 bajas al mes para quedar bajo el límite (499); 1.050 para la meta interna (450) |
| Dueña del resultado | Renata Silva, líder de retención (rol nuevo) |
| Estado en diciembre de 2027 | Etapa 6 cerrada («efectivo»); churn de 0,46 %, cuatro meses bajo el límite |
| Decisión pendiente | `DEC-I02-005`: confirmar con D02 que el éxito se mide contra el límite estricto y que la meta interna de 0,45 % es un colchón, no un segundo criterio |
| Límites | Costo por retenido, baja fácil, privacidad, quejas y margen |
| Próximo criterio de aceptación | Seis cierres seguidos por debajo de 0,5 % sin deteriorar el margen; de sostenerse el ritmo, febrero de 2028 |

## Identidad y límites: quién es I02 y qué le toca a cada vecino

La **identidad** de I02 cabe en una frase: *preservar la base de clientes*. Su **resultado** (*outcome*) es el churn mensual y su universo son todos los clientes activos de Fibra Ejemplo: los 100.000 de la línea base.

Queda **dentro**: detectar el riesgo, decidir la intervención de cada causa, coordinar a quienes la ejecutan, medir el efecto y aprender. Queda **fuera**: reparar la red, resolver cada reclamo, fijar precios, cobrar, reinstalar a quien ya se fue (I04) y vender (I01). Lo que pertenece a otro sistema se pide con un **contrato de interfaz** (*interface contract*): un acuerdo sobre qué se entrega, cuándo y con qué calidad.

*Diagrama: **Los vecinos de I02.** En el centro, I02 Retención de Clientes (dueña: Renata Silva). A la izquierda, lo que recibe, con el identificador de cada relación y el color de su tipo: R013 de I05 (efecto del precio sobre abandono), R014 de G01 (calidad y disponibilidad) y R018 de G04 (resolución de problemas), de contribución operativa (verde); R036 de T01, R041 de T03 y R045 de T05, de habilitación (naranja); y R068 de D04, de gobierno (oscuro). A la derecha, lo que entrega: R005 a S02 (preservación de ingresos, verde) y R073 a T08 (evidencia de intervenciones, retroalimentación (*feedback*) en línea punteada).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html#23-diagrama-1))

Nueve relaciones, cada una con un identificador que no cambia. Si una causa necesita algo que no está aquí (por ejemplo, datos de cobranza de T10), I02 **propone** una relación nueva al registro; no la inventa.

## Contrato de resultados: el indicador principal y sus límites

El **contrato de resultados** (*outcome contract*: el acuerdo que fija qué se logra, hasta dónde y con qué límites; vive en `OUTCOMES.md` y se identifica como `CR-I02`) tiene un indicador principal. La ficha completa de un indicador está en [«Definir indicadores»](https://aaramirez.github.io/definicion-de-indicadores/03-la-ficha-tecnica.html).

| Campo | `KPI.I02.CHURN_MENSUAL` |
|---|---|
| Fórmula | Bajas del mes ÷ clientes activos al inicio del mes (B), en porcentaje |
| Universo | Clientes activos a las 0:00 del primer día del mes; cohorte congelada |
| Baja | Fin efectivo del servicio. El corte total por mora (día +60) cuenta; un cliente que vuelve antes de cerrar el mes anula su baja |
| Fuente | BSS (*Business Support System*, el sistema que factura y cobra) para las bajas y CRM para la causa, conciliados en el cierre del día 8 hábil |
| Línea base | 1,50 % en diciembre de 2026 (1.500 de 100.000) |
| Meta | Menor que 0,5 % cada mes (límite estricto); meta interna 0,45 % |
| Sostenibilidad | Seis meses seguidos bajo el límite sin deteriorar el margen |

**El límite es estricto y entero.** «Menos de 0,5 %» no incluye 0,5 %. Con 100.000 clientes, 500 bajas son exactamente 0,5 % y **no cumplen**: el máximo es `⌈0,005 × B⌉ − 1` = 499 (⌈ ⌉ significa «redondear hacia arriba»). Con 105.636 clientes (julio de 2027), 0,005 × 105.636 = 528,18, se redondea a 529 y el máximo es 528: el límite cambia cada mes con la base. Para quedar bajo él desde la línea base hay que evitar al menos 1.500 − 499 = **1.001** bajas; para llegar a la meta interna, 1.500 − 450 = **1.050**. Los 49 de diferencia son un colchón, no una cuota: nadie deja de atender un caso porque «ya cumplimos».

La **meta por causa** (con 100.000 clientes) reparte las 450 bajas: fallas 90, precio 100, atención 60, mora 90, mudanza 80, otras 30.

Los **límites** (*guardrails*) no se pueden degradar para lograr la meta; si se cruza uno, el resultado está mal aunque el churn baje:

| ID | Límite | Valor |
|---|---|---|
| L1 | Costo por cliente retenido incremental | Hasta US$252 (seis meses del ingreso medio por cliente) |
| L2 | Baja fácil: toda solicitud de baja se procesa en un día hábil, aunque haya una oferta en curso | 100 % |
| L3 | Privacidad: solo se contacta con consentimiento vigente | 100 % |
| L4 | Quejas por contacto de retención | Hasta 5 por cada 1.000 |
| L5 | Margen: ninguna oferta deja un cliente con margen negativo | 0 casos |

Dos cuidados. Primero, **churn de clientes no es pérdida de ingresos**: quienes se van no pagan todos el mismo ARPU (*Average Revenue Per User*, ingreso promedio por cliente: US$42 al mes con impuesto). Segundo, la **ley de Goodhart** (1975; en la formulación de Marilyn Strathern, 1997: cuando una medida se vuelve objetivo, deja de ser buena medida) avisa que se puede mejorar el indicador sin mejorar el resultado: cambiar la base, demorar bajas o dificultar irse. Por eso el contrato congela la cohorte y L2 prohíbe demorar una baja.

## Modelo causal: qué explica las bajas

El **modelo causal** (*causal model*: el mapa de qué factores mueven el resultado, con qué signo y con qué demora; `CAUSAL_MODEL.md`) parte de una descomposición contable: cada baja se asigna a **una causa principal**, para que las seis sumen 1.500. Sobre eso se montan hipótesis causales, que son otra cosa: una baja asignada a «precio» pudo tener una falla detrás. Para diagnóstico se permiten varias etiquetas; para el reporte, una.

*Diagrama: **Modelo causal de I02.** Seis causas a la izquierda, con las bajas de diciembre de 2026 de cada una, empujan el churn mensual a la derecha. En el centro, el signo del efecto (todas suman bajas) y su rezago. El color del recuadro dice cuánto control tiene I02: azul, directo (atención); naranja, influenciable (fallas, precio, mora); punteado, externo (mudanzas, otras causas).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html#23-diagrama-2))

| Causa | Bajas dic. 2026 | Meta interna | Evitables | Rezago | Control | Evidencia |
|---|---|---|---|---|---|---|
| Fallas recurrentes | 450 | 90 | 360 | 2 a 8 semanas | Influenciable (G01, G02) | Tres fallas en 30 días elevan mucho la probabilidad de baja; causal solo en parte |
| Precio y competencia | 330 | 100 | 230 | 1 a 3 meses | Influenciable (I05) | Bajas tras alzas y ofertas rivales |
| Atención | 255 | 60 | 195 | 1 a 4 semanas | Directo | Reclamos reabiertos antes de la baja |
| Mora y desconexión | 225 | 90 | 135 | 60 días | Influenciable (T10) | Corte total del día +60 |
| Mudanza | 150 | 80 | 70 | 0 a 4 semanas | Externo | Traslados sin cobertura nueva |
| Otras | 90 | 30 | 60 | variable | Externo | Sin patrón estable |
| **Total** | **1.500** | **450** | **1.050** |  |  |  |

Las bajas **evitables** suman 1.050. Un tercio de las de diciembre (unas 500) era evitable con lo que ya existía; las otras 550 piden capacidades nuevas. Las causas no se suman limpiamente: arreglar fallas baja también las bajas por atención.

## Intervenciones y modo de operación: cinco palancas con disparador, costo y reversión

Una **palanca** (*lever*) es un factor que el sistema puede mover; una **intervención** (*intervention*) es la acción concreta que lo mueve. Cada una lleva un identificador, un disparador, un costo, un efecto esperado y un **criterio de reversión**: la condición que obliga a pararla.

| ID | Intervención | Disparador | Costo en el piloto | Criterio de reversión |
|---|---|---|---|---|
| `INT-I02-01` | Detectar riesgo: lista semanal del agente predictor | Cada lunes, clientes con riesgo alto | Horas de datos, registro y evaluación: US$3.120 | La lista deja de predecir mejor que el azar |
| `INT-I02-02` | Corregir el servicio: diagnóstico en 4 horas hábiles y visita | Tres o más fallas en 30 días | 320 visitas × US$40 = US$12.800 | Si la falla reincide en más de 20 % de las visitas, pasa a mantenimiento (G02) |
| `INT-I02-03` | Oferta delimitada: 20 % de descuento por seis meses | Riesgo alto con causa de precio | 150 aceptadas × US$50,40 = US$7.560 | Reincidencia al vencer el descuento mayor que 30 % |
| `INT-I02-04` | Facilidades de pago: hasta tres cuotas antes del corte total | Mora desde el día +15 | 210 acuerdos × US$12 = US$2.520 | Más de 40 % de acuerdos incumplidos |
| `INT-I02-05` | Contacto proactivo y seguimiento a 30 y 90 días | Cliente en la lista | 4.800 contactos × US$2,50 = US$12.000 | Quejas por contacto sobre 5 por 1.000 |

La suma es 3.120 + 12.800 + 7.560 + 2.520 + 12.000 = **US$38.000**. El descuento (20 % de US$42 durante seis meses = US$50,40) se cuenta completo aunque se pague en seis meses. El efecto esperado de cada una es bajar las bajas de su causa; el piloto mide el conjunto.

**Un lunes de falla.** En marzo de 2027 el agente observador detecta 140 clientes de dos puertos con tres o más fallas en 30 días; cruzando OSS, CRM y los tickets (registros de cada reclamo), la hipótesis es un tramo degradado. Renata y Víctor Montoya (G01) priorizan; operaciones corrige; atención avisa a los 140 antes de que llamen. A los tres meses se mira si bajaron las bajas frente a zonas parecidas. En el modelo tradicional el ticket se cierra al arreglar el cable; aquí, cuando el cliente deja de estar en riesgo. Si dos intervenciones coinciden en un cliente, primero se corrige el servicio, después la oferta, y nunca dos descuentos.

*Diagrama: **El piloto con grupo de control.** Del lunes 1 de febrero al domingo 2 de mayo de 2027, 6.000 clientes de las centrales Norte y Sur con riesgo alto se reparten al azar con la lista congelada: 4.800 tratados (protocolo completo durante 90 días) y 1.200 de control (atención habitual). A la derecha, las bajas a 90 días: 6,0 % de los tratados y 9,5 % del control, una diferencia de 3,5 puntos porcentuales con intervalo de confianza del 95 % de 1,7 a 5,3: evidencia, no ruido. El lunes 10 de mayo se decide ampliar a las ocho centrales.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html#23-diagrama-3))

## Capacidades: lo que I02 necesita y quién se la presta

Una **capacidad** (*capability*) es algo que el sistema necesita saber o poder hacer.

| Capacidad | Tipo | Estado | Quién la presta |
|---|---|---|---|
| Diagnóstico de fallas por cliente y por zona | Humana y datos | Existe, sin plazo comprometido | G01 (`CI-R014`) |
| Ofertas con tope y reversión | Humana y reglas | Falta; se construyó en el piloto | I05 y Renata |
| Calcular churn diario y por causa | Datos | Falta; se construyó en enero | T01 |
| Predecir el riesgo y explicarlo | Agentes | Falta; modo sombra desde enero | T03 |

## Roles: una dueña, un núcleo de cinco y capacidades prestadas

Un **dueño del resultado** (*outcome owner*) es una persona, no un área. **Renata Silva** responde por el churn; su autoridad cubre los recursos comprometidos al sistema, no a todo el personal de las áreas que participan.

El **núcleo** son cinco roles de tiempo completo: la dueña, un analista (Victoria Solís, de T01), un diseñador de intervenciones, un coordinador y un evaluador. Se suman personas **prestadas**, con una dedicación acordada con D03:

| Rol | Procedencia | Dedicación |
|---|---|---|
| Responsable de confiabilidad | Operaciones de red (G01) | 30 % |
| Ingeniero de automatización | Tecnología (T09) | 30 % |
| Especialista en precios | Precios y producto (I05) | 25 % |
| Especialista en experiencia | Atención (G04 y T05) | 50 % |
| Especialista en cobranza | Finanzas (T10) | 25 % |
| Ingeniero de datos e IA | Datos e IA (T01 y T03) | 50 % |

La cuenta: 5 + 0,30 + 0,30 + 0,25 + 0,50 + 0,25 + 0,50 = **7,10 equivalentes de tiempo completo** (FTE, *full-time equivalent*). El costo incremental es el del piloto más lo que le toque del programa de implantación (US$60.000 al mes desde febrero, para todo el caso).

**La doble estructura: Carlos Medina.** Carlos es ingeniero de red, de la comunidad profesional (*chapter*, *community of practice*) de Víctor Montoya. Un **equipo alineado al flujo** (*stream-aligned team*) entrega un resultado de punta a punta (*Team Topologies*, Skelton y Pais, 2019). Carlos dedica el 30 % de su tiempo a I02: **martes y jueves, de 8:00 a 14:00**, 12 de 40 horas. Su jefe funcional, Víctor, cuida su oficio (estándar técnico, guardias, formación, carrera); Renata decide en qué aporta durante esas horas. Si una guardia cae en su ventana, lo resuelve D04 los lunes a las 9:00.

*Diagrama: **La doble estructura de Carlos Medina.** En el centro, Carlos, ingeniero de red: 70 % de su tiempo en su oficio y 30 % en retención. A la izquierda, su jefe funcional (Víctor Montoya, G01), que cuida el oficio. A la derecha, su líder de resultado (Renata Silva, I02), que decide en qué aporta y cómo se evalúa ese aporte. Abajo, D04 resuelve los choques de prioridad los lunes a las 9:00. La ventana protegida son los martes y jueves de 8:00 a 14:00.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html#23-diagrama-5))

**Los agentes de IA** son roles dentro de un sistema, nunca sistemas; los siete de I02 pueden ser menos de siete programas: `ag-i02-observador` (vigila CRM, BSS y OSS), `ag-i02-predictor` (riesgo de cada cliente), `ag-i02-analista-causal` (hipótesis de causa), `ag-i02-disenador` (propone la intervención con costo y efecto), `ag-i02-ejecutor` (acciones permitidas), `ag-i02-evaluador` (efecto y costo) y `ag-i02-aprendizaje` (cambios a modelos y reglas). Pasan por **modo sombra** (*shadow mode*: calcula y recomienda, no actúa) antes de recomendar, y por recomendación con aprobación antes de ejecutar algo acotado.

## Interfaces: los nueve contratos de I02

Cada relación del registro es un contrato entre un **proveedor** y un **consumidor**; su identificador es `CI-` más el de la relación. Se firmaron en enero y febrero de 2027:

| Relación | Proveedor → consumidor | Tipo | Qué se compromete |
|---|---|---|---|
| R013 | I05 → I02 | contribución | Antes de un alza de precio, la lista de cuentas afectadas y las bajas estimadas, con 30 días de aviso |
| R014 | G01 → I02 | contribución | Diagnóstico en 4 horas hábiles y lista semanal de clientes con tres o más fallas en 30 días |
| R018 | G04 → I02 | contribución | Todo cliente que menciona la baja pasa a la cola de retención en el mismo contacto |
| R036 | T01 → I02 | habilitación | Riesgo por cliente cada día antes de las 6:00, con explicación |
| R041 | T03 → I02 | habilitación | Agentes con registro de cada acción y permisos mínimos |
| R045 | T05 → I02 | habilitación | Guion y conocimiento de la experiencia, cada trimestre |
| R068 | D04 → I02 | gobierno | Resolución de choques de prioridad en el siguiente lunes de 9:00 |
| R005 | I02 → S02 | contribución | MRR preservado (*Monthly Recurring Revenue*, ingreso recurrente mensual): bajas evitadas × ARPU |
| R073 | I02 → T08 | retroalimentación | Evidencia de cada intervención, cada trimestre |

El más delicado es `CI-R014`: las **4 horas** dependen de la guardia de G01 y se firmaron con una salvedad: en un incidente mayor, el diagnóstico pasa a D04. Se mide por recuperación del servicio, reincidencia y efecto sobre las bajas. Un **acuerdo de nivel de servicio** (*SLA, Service Level Agreement*) sin responsable en los dos extremos no es un contrato.

## Recursos: demanda, capacidad y presupuesto

La demanda de I02 es la lista de riesgo alto. Con 6.000 clientes en dos centrales de ocho (una cuarta parte de la base) y un 80 % tratado, ampliar al operador son unos 19.200 tratados por oleada de 90 días. A US$7,92 por tratado (38.000 ÷ 4.800), **US$152.000**: la cuenta que Renata llevó al comité de recursos (D03) el 10 de mayo.

Se compara con lo que protege: 3,5 pp × 4.800 = **168 bajas evitadas** por oleada; cada cliente retenido sigue pagando US$42, o sea US$7.056 de MRR; el costo por baja evitada es 38.000 ÷ 168 = **US$226**, bajo el límite L1 (US$252), y se recupera en US$226 ÷ US$36,52 (el ingreso mensual por cliente sin impuesto) ≈ **6,2 meses**. En la ampliación, la misma cuenta da 672 bajas evitadas y US$28.224 de MRR por oleada.

Todo es **OPEX** (*operating expenditure*, gasto operativo), sin **CAPEX** (*capital expenditure*, inversión). Y la **capacidad liberada** (G04 atiende menos reclamos repetidos) no es **ahorro realizado** hasta que alguien reduce horas.

## Decisiones y autonomía: quién decide qué

La **autonomía acotada** (*bounded autonomy*) es el espacio en el que un agente o una persona decide sin pedir permiso, en cuatro niveles. Nada irreversible se decide sin humano.

| Nivel | Quién | Qué decide en I02 |
|---|---|---|
| 1 Automático | `ag-i02-ejecutor` | Enviar el aviso proactivo y programar el seguimiento a 30 y 90 días, dentro de la política |
| 2 Operativo | Agente de la cola de retención | Aplicar la oferta dentro del tope; programar una visita; pactar un plan de pagos de hasta tres cuotas |
| 3 Dueña | Renata Silva | Mover el tope del descuento dentro de L1; ampliar a una central; priorizar causas; detener una intervención |
| 4 Gobierno | D02, D03, D04 o D01 | D02: cambiar meta o límites; D03: presupuesto fuera de lo aprobado; D04: choques con otros sistemas; D01: estrategia de precios |

**Ningún agente de I02 puede** cambiar sus propios límites, demorar o bloquear una baja, usar datos sin consentimiento, ofrecer más del tope ni actuar dos veces sobre el mismo cliente. El **escalamiento** (*escalation*) avisa a quien puede decidir lo que uno no puede: sube a Renata en un día hábil si se cruza un límite, a D02 si la meta queda fuera del pronóstico dos meses y de inmediato si hay un incidente de datos.

## Observabilidad: el diccionario de indicadores y el tablero

La **observabilidad** (*observability*) es poder ver lo que pasa con datos que alguien definió y cuida. Un **indicador adelantado** (*leading indicator*) avisa antes de que el resultado cambie; uno **rezagado** (*lagging indicator*) lo confirma después. El churn es rezagado (cierra el día 8 hábil del mes siguiente), así que el tablero lleva adelantados.

| Indicador | Tipo | Fórmula | Fuente y latencia | Alerta |
|---|---|---|---|---|
| `KPI.I02.CHURN_MENSUAL` | Rezagado | Bajas ÷ B | BSS, mensual (día 8 hábil) | Más de 499 bajas |
| `KPI.I02.BAJAS_POR_CAUSA` | Rezagado | Bajas por causa principal | CRM y BSS, mensual | Una causa sobre su meta dos meses |
| `KPI.I02.CLIENTES_CON_FALLAS` | Adelantado | Clientes con 3 o más fallas en 30 días | OSS y NMS (*Network Management System*, sistema de gestión de la red), semanal | Más de 400 sin diagnóstico en 4 horas |
| `KPI.I02.COSTO_POR_RETENIDO` | Eficiencia | Costo de intervenciones ÷ bajas evitadas | Evaluación, trimestral | Más de US$252 (L1) |
| `KPI.I02.QUEJAS_POR_CONTACTO` | Salud | Quejas ÷ contactos × 1.000 | CRM, semanal | Más de 5 (L4) |

Cada alerta termina en una decisión con responsable y plazo.

**El tablero de julio de 2027.** Julio cerró con 613 bajas, contra un límite de 528 y una meta interna de 475 (0,45 % de 105.636): churn de 0,58 %, **no cumple**. El tablero responde cinco preguntas: dónde estamos, qué causa la brecha, qué funciona, qué hay que decidir y qué se aprende.

*Diagrama: **Bajas de julio de 2027, real contra meta interna.** Una fila por causa: fallas recurrentes 180 contra 95 (+85), precio y competencia 127 contra 106 (+21), atención 79 contra 63 (+16), mora y desconexión 100 contra 95 (+5), mudanza 90 contra 84 (+6) y otras 37 contra 32 (+5). Total: 613 contra 475, un exceso de 138. Abajo, el límite estricto de julio (528) y cuánto lo supera el total.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html#23-diagrama-4))

De las 138 bajas sobre la meta interna, 85 (61,6 %) son de fallas. Eso **no** demuestra que 85 sean evitables con una sola acción: la decisión del comité de agosto, `DEC-I02-004`, fue **priorizar el diagnóstico de fallas recurrentes con G01 y G02** y estudiar el costo marginal antes de comprometer más recursos.

> **Laboratorio interactivo: Las bajas por causa**
>
> Mueve las bajas de cada causa y mira si el total cumple el límite estricto de menos de 0,5 %. Empieza con «Diciembre de 2026», pasa a «Meta interna» y carga «Julio de 2027»: baja las fallas hasta cumplir el límite. ¿Cuántas bajas hay que quitar? ¿Y si dejas el total en 500 exactos con 100.000 clientes?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html#23-lab-1

## Evaluación: cómo se prueba que una intervención funcionó

Una mejora que coincide con una intervención no la prueba: las bajas podían bajar solas. La **evaluación** (`EVALUATION.md`) mide el **efecto incremental**: cuánto cambió el resultado **por encima de lo que habría ocurrido sin la intervención**, con un **grupo de control**.

El piloto congeló la lista de 6.000 el 1 de febrero, la asignó al azar (4.800 y 1.200) y midió a 90 días. La diferencia de **3,5 puntos porcentuales** (9,5 − 6,0) tiene un **intervalo de confianza (IC)** del 95 % de **1,7 a 5,3 pp**: el rango donde cabe razonablemente el efecto real. Si no incluye el cero, es evidencia y no ruido. El error estándar es √(0,06 × 0,94 ÷ 4.800 + 0,095 × 0,905 ÷ 1.200) ≈ 0,91 pp, y 3,5 ± 1,96 × 0,91 da de 1,7 a 5,3. El diseño de experimentos se estudia en [«Analítica de datos para el negocio»](https://aaramirez.github.io/analitica-de-negocio/12-experimentos-ab.html).

> **Laboratorio interactivo: El piloto con grupo de control**
>
> Cambia el tamaño de los grupos y las tasas de baja y mira si la diferencia es evidencia o ruido. Empieza con el piloto real; después reduce los grupos diez veces manteniendo las tasas. ¿Por qué el mismo efecto ya no se distingue del azar?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html#23-lab-2

**Limitaciones:** el piloto probó el efecto en clientes de **riesgo alto**, en **dos centrales**, a **90 días**; no prueba que funcione en las otras seis ni a doce meses, y por eso la ampliación del 10 de mayo conservó un **5 % de control permanente** (`DEC-I02-002`). La regla se define de antemano: escalar si el IC no incluye cero y el costo por baja evitada está bajo US$252; pivotar si lo incluye; detener si se viola L2, L3 o L4.

Para comprobar la cuenta del límite y la del piloto con tus propias manos:

### Práctica (en la terminal): Calcular el límite estricto de cada mes y la evidencia del piloto

Un script de Python (solo la biblioteca estándar) calcula el límite entero de cada mes de 2027 y el intervalo de confianza del piloto. Guárdalo como `retencion.py`:

```
import math

# Clientes al inicio de cada mes y bajas de 2027 (Fibra Ejemplo, ilustrativo)
meses = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"]
B = [100000, 100300, 100846, 101657, 102762, 104102, 105636, 107323, 109154, 111119, 113197, 115376]
bajas = [1500, 1304, 1089, 895, 760, 666, 613, 569, 535, 522, 521, 531]

print("mes   B       bajas  churn   limite  cumple")
seguidos = 0
for m, b, x in zip(meses, B, bajas):
    limite = math.ceil(0.005 * b) - 1      # menos de 0,5 %: se redondea hacia arriba y se resta 1
    ok = x * 200 < b                       # x/b < 0,005 sin decimales
    seguidos = seguidos + 1 if ok else 0
    print(f"{m}  {b:>7}  {x:>5}  {x / b * 100:5.2f}%  {limite:>5}   {'si' if ok else 'no'}  (seguidos: {seguidos})")

# El piloto: tratados contra control
n1, p1 = 4800, 0.06
n0, p0 = 1200, 0.095
d = p0 - p1
se = math.sqrt(p1 * (1 - p1) / n1 + p0 * (1 - p0) / n0)
lo, hi = d - 1.96 * se, d + 1.96 * se
print(f"\nDiferencia: {d * 100:.1f} pp, IC 95 %: de {lo * 100:.1f} a {hi * 100:.1f} pp")
print("Evidencia" if lo > 0 else "No se distingue del azar")
evitadas = d * n1
print(f"Bajas evitadas: {evitadas:.0f}; costo por baja evitada: US${38000 / evitadas:.0f}")
```

```
# Windows
python retencion.py

# macOS y Linux
python3 retencion.py
```

1. Mira la columna «cumple»: ¿en qué mes aparece el primer «si» y cuántos seguidos hay en diciembre?
2. Cambia las bajas de septiembre a 545 y después a 546: ¿qué pasa con cada valor?
3. Cambia `n1` y `n0` a 480 y 120 y vuelve a ejecutar: ¿qué dice el intervalo?
4. Cambia el costo `38000` por `60000` y mira el costo por baja evitada: ¿cumple el límite de US$252?

**Qué observar:** septiembre es el primer «si» (535 bajas contra un límite de 545) y diciembre acumula cuatro seguidos, así que faltan dos meses para el criterio de seis. Con 545 bajas septiembre todavía cumple (545 × 200 = 109.000 es menor que los 109.154 clientes) y con 546 ya no (109.200): el límite entero de ese mes es 545. El intervalo del piloto pequeño incluye el cero: el mismo efecto con diez veces menos clientes ya no se distingue del azar, como mostraba el laboratorio. Con 60.000 en lugar de 38.000, el costo por baja evitada es US$357 (60.000 ÷ 168): supera el límite de US$252 y no cumple.

## Aprendizaje y gobierno: lo que cambia cuando se aprende

El **aprendizaje** (`LEARNING.md`) registra lo que se supo y lo que cambió, con su `APR-I02-NNN`, su evidencia y cuándo revisarlo. Uno del piloto:

- `APR-I02-001`: un descuento sin arreglar la falla no retiene. Entre los tratados con causa de fallas, quienes solo recibieron el descuento tuvieron 9,1 % de bajas a 90 días (330 clientes) y quienes primero tuvieron la falla corregida, 5,2 % (540). Evidencia **exploratoria**: no se asignó al azar, así que no es causal; se volvió hipótesis para el siguiente experimento y regla de precedencia.

Los cambios se **versionan**: `CR-I02` pasó de `v1` (enero: churn menor que 0,5 %) a `v2` (mayo: meta por causa, límites L1 a L5 y 5 % de control permanente), cada uno con propietario, aprobador, razón, fecha y evidencia. D05 revisa cada trimestre la arquitectura y cada año decide si un sistema se rediseña, se fusiona o se retira. I02 **no desaparece** al alcanzar su meta: pasa a mantenimiento, porque lo logrado hay que sostenerlo.

## Cómo se implementa, paso a paso

Las **ocho etapas** del método (capítulo [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html)) llevan al sistema de «propuesta» a «adaptativo». Un documento o un software funcionando **no prueban impacto**: cada etapa se cierra con un criterio verificable.

| Etapa | Qué se hace | Quién | Cuánto tarda | Criterio que cierra la etapa |
|---|---|---|---|---|
| 1 Definir | Nombrar a la dueña; línea base de 1,5 %; firmar `CR-I02` | Alberto Lugo, Renata Silva, Lorenzo Gil, Alicia Ferrán | 4 semanas | Contrato con línea base, fuente, meta, límites y dueña aceptado |
| 2 Modelar | Clasificar las 1.500 bajas; modelo causal; metas por causa | Victoria Solís, Renata Silva | 5 semanas | Causas con signo, rezago, evidencia y lo que no se sabe |
| 3 Diseñar | Cinco intervenciones; dedicaciones; contratos de interfaz; matriz de decisiones | Diseñador, Renata, dueños vecinos | 8 semanas | Modelo operativo y contratos críticos aprobados |
| 4 Instrumentar | Churn diario por causa; predictor en sombra; alertas | Equipo de T01, Iván Carrasco | 8 semanas | Indicadores que se calculan solos; alertas probadas |
| 5 Implementar | Piloto de 13 semanas; capacitación; reversión escrita | Renata, Lucía (agente de Contacto Uno) y su cola | 16 semanas | Piloto con procedimientos y forma de revertir |
| 6 Validar | Tratados contra control; límites; decidir ampliar | Evaluador, Amalia Cortés | 4 semanas | Efecto probado con comparación; límites respetados |
| 7 Operar | Cadencia diaria, semanal y mensual; sostener seis meses | Renata y su núcleo | 6 meses | Seis cierres bajo 0,5 % |
| 8 Evolucionar | Evidencia a T08; cambiar la política de ofertas; revisar con D05 | Renata, Fabián Mora, Silvana Ocampo | Trimestral y anual | Mejoras verificadas y versionadas; arquitectura revisada |

Los plazos son de esfuerzo; como varios pasos corren a la vez, las etapas 1 a 4 se apretaron en las cuatro semanas de enero (Ola 0) y el piloto empezó el 1 de febrero. Es el sistema **piloto** del método: lo aprendido aquí se aplicó a los demás.

**Estado en diciembre de 2027.** Las **seis primeras etapas están cerradas**: I02 está *efectivo*. Falta la 7, cuyo criterio es sostener **seis meses seguidos por debajo de 0,5 %** sin deteriorar el margen: van cuatro (septiembre 0,49 %, octubre 0,47 %, noviembre y diciembre 0,46 %), y de sostenerse se cumpliría en febrero de 2028. Falta también la 8: cambiar la política de ofertas con lo aprendido y revisar con D05 si I02 se divide. La meta interna de 0,45 % no se logró (0,46 %): sobran doce bajas al mes (531 contra 519).

> **Laboratorio interactivo: La lista de implantación de I02**
>
> Marca los pasos cumplidos de las ocho etapas y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Carga «Diciembre de 2027» para ver el estado del caso y desmarca un paso de la etapa 6 para ver qué pasa con las siguientes.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html#23-lab-3

## La tecnología que lo sostiene

Dónde vive cada pieza. Las marcas son **ejemplos públicos del mercado, a diciembre de 2026**, no recomendaciones:

| Pieza | Qué hace en I02 | Ejemplos del mercado |
|---|---|---|
| CRM | Historial del cliente, motivos de contacto, campañas, consentimiento | Salesforce, Microsoft Dynamics 365, HubSpot |
| BSS | Bajas, facturación, cartera, planes de pago | El sistema de facturación del operador |
| OSS y NMS | Estado de la red, fallas por cliente y por puerto | SmartOLT y el NMS del NOC (*Network Operations Center*, centro de operación de la red) |
| Tickets | Reclamos y su reapertura | ServiceNow, Jira Service Management |
| Plataforma de datos y BI (*Business Intelligence*, inteligencia de negocio) | Churn diario, riesgo, tablero | dbt, Apache Airflow, PostgreSQL; Power BI, Metabase |
| Plataforma de agentes | Predictor, ejecutor, registro de cada acción | LangGraph, Strands Agents |
| Registro ESM (*Enterprise System Management*, gestión de sistemas empresariales) | El expediente: contrato, decisiones, interfaces, versiones | La plataforma del capítulo [55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html) |

Lo difícil es **conciliar** las fuentes: que el motivo del CRM, la fecha del BSS y la falla del NMS hablen del mismo cliente. Los agentes de retención se tratan en [«Agentes de IA para operadores»](https://aaramirez.github.io/agentes-de-ia-para-operadores/).

## Traspaso: lo que se entrega a los demás

El **traspaso** (*handoff*) es lo que otra persona necesita para continuar sin llamar a Renata.

- **Decisiones tomadas:** `DEC-I02-001` (lunes 11 de enero: definición de baja y límite estricto); `DEC-I02-002` (lunes 10 de mayo: ampliar a las ocho centrales, con 5 % de control permanente); `DEC-I02-003` (lunes 14 de junio: la oferta delimitada es de hasta 20 % por seis meses, solo con riesgo alto y causa de precio, y no más del 10 % de los contactados de cada semana); `DEC-I02-004` (comité de agosto: priorizar el diagnóstico de fallas con G01 y G02).
- **Pendientes:** `DEC-I02-005`; experimentos propios para mora y atención; cerrar el sexto mes.
- **Supuestos:** que el efecto de 90 días se sostiene y que el riesgo de dos centrales se parece al de las otras seis.
- **Solicitudes a otros sistemas:** a G01, que la lista de fallas traiga la causa probable; a I05, el aviso de un alza 30 días antes; a T10, un contrato nuevo (propuesta al registro, sin identificador) para los planes de pago antes del corte.
- **El expediente:** este capítulo se descarga en Markdown con el enlace «Descargar en Markdown» y sirve de plantilla.

La idea clave: **un sistema de retención no persigue clientes: reduce las causas de las bajas, prueba lo que hace contra un grupo de control y se queda con lo que de verdad funciona.**

### Pruébate

- **¿Por qué, con 100.000 clientes, 500 bajas no cumplen el objetivo de «menos de 0,5 %»?**
  Respuesta: Porque 500 ÷ 100.000 es exactamente 0,5 % y el objetivo es estricto: el máximo es ⌈0,005 × 100.000⌉ − 1 = 499.
- **¿Qué diferencia hay entre las bajas «evitables» y el «exceso sobre la meta interna»?**
  Respuesta: Las evitables son las que una intervención podría quitar (1.050 frente a la línea base); el exceso mide cuánto se aleja un mes de la meta, y no demuestra que sea evitable.
- **¿Por qué el piloto compara con un grupo de control y no solo antes y después?**
  Respuesta: Porque las bajas podían bajar por otras razones; el control, asignado al azar, estima lo que habría pasado sin el protocolo.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es el intervalo de confianza de una diferencia de proporciones y por qué no es la probabilidad de que el efecto sea real?
   Pista: busca «binomial proportion confidence interval».
2. ¿Qué es un experimento controlado aleatorizado y por qué la asignación al azar elimina muchos sesgos?
   Pista: busca «randomized controlled trial».
3. ¿Qué es el efecto Hawthorne y cómo podría distorsionar un piloto en el que las personas saben que las observan?
   Pista: busca «Hawthorne effect».

### Para saber más

- [Binomial proportion confidence interval](https://en.wikipedia.org/wiki/Binomial_proportion_confidence_interval) · lectura
- [Customer attrition](https://en.wikipedia.org/wiki/Customer_attrition) · lectura
- [Documentación del módulo math de Python](https://docs.python.org/3/library/math.html) · documentación
- [Analítica de datos para el negocio: experimentos A/B](https://aaramirez.github.io/analitica-de-negocio/12-experimentos-ab.html) · curso
