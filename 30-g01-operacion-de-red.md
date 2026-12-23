---
titulo: "G01 Operación de Red"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 30 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/30-g01-operacion-de-red.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# G01 Operación de Red

*A las 00:14:03 del miércoles 25 de noviembre de 2026 una retroexcavadora corta, a 4,8 km de la central Sur, el cable por el que van los dos enlaces de la central. Doce mil clientes se quedan sin servicio durante 207 minutos, y la disponibilidad «promedio» de la red sigue siendo de 99,9 %. Este capítulo es el expediente de G01, el sistema que cuida esa red: su contrato con un solo indicador por cliente y no por equipo, la lista de los lunes que le entrega a Retención, un modelo causal que separa lo que se puede controlar de lo que no, y los costos que se pueden recortar sin romper nada. Harás dos laboratorios, la lista de implantación y una práctica con datos del caso.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/30-g01-operacion-de-red.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

## La idea con una analogía, y qué no es este sistema

Piensa en el acueducto de una ciudad. Nadie lo mira mientras funciona, y nadie lo mide por los litros que bombea: lo mide por las casas que abren la llave y tienen agua. Un acueducto puede bombear mucho y dejar a un barrio entero sin presión cada tarde, y ese barrio no se consuela con el promedio de la ciudad. La red de un operador de fibra funciona igual: es infraestructura que se nota cuando falla.

**G01 Operación de Red** es el **sistema orientado a resultados** (*outcome-oriented system*) que cuida esa red para que los clientes tengan servicio cuando lo usan y para que eso cueste lo justo. Un **resultado** (*outcome*) es un cambio verificable en el valor de la empresa: aquí, minutos de servicio que el cliente sí tiene. Una **actividad** (*activity*), en cambio, es lo que se hace para lograrlo: monitorear, abrir tickets, instalar un enlace. Las actividades son medios; el sistema se gobierna por el resultado.

Tres cosas que G01 **no** es, según el criterio del [capítulo 6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html):

- **No es un departamento.** El **NOC** (*Network Operations Center*, centro de operaciones de red) y la ingeniería de red son de la gerencia de Víctor Montoya, pero el sistema también depende de la contabilidad, de mantenimiento y de datos. El organigrama no cambia: Beatriz, la jefa de turno, sigue reportando a Víctor.
- **No es un software.** El **NMS** (*Network Management System*, sistema de gestión de red) y el **OSS** (*Operations Support System*, sistema de soporte a las operaciones) son herramientas que G01 usa. El software de un telco se cuenta en «Arquitectura de los sistemas de un telco» ([curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/)); aquí «sistema» es un resultado con dueño y ciclo cerrado.
- **No es una lista de tareas.** «Monitorear, optimizar capacidad, resolver incidentes y automatizar el diagnóstico» son las intervenciones del sistema, no su resultado.

*Una propuesta, no una norma.* El modelo de 35 sistemas, la ficha de 12 componentes y las 8 etapas son una propuesta de este caso. Fibra Ejemplo es ficticia y su historia (enero de 2027 a marzo de 2028) es ficción: las cifras son ilustrativas.

## Ficha ejecutiva

La ficha ejecutiva (`FAS_EXEC`) cabe en una tabla. Es lo primero que lee quien llega al expediente.

| Campo | G01 en Fibra Ejemplo |
|---|---|
| Propósito | Proveer una red disponible y eficiente que proteja el valor de los clientes |
| Resultado | Disponibilidad del cliente: de 99,90 % (diciembre de 2026) a 99,95 % o más |
| Brecha en diciembre de 2027 | 99,95 % en octubre, noviembre y diciembre: tres meses de los seis que pide el contrato |
| Dueño | Víctor Montoya, gerente de operaciones de red |
| Límites | Costo de red por abonado de US$5,50 como techo; ningún recorte con la disponibilidad bajo 99,93 %; ninguna reducción de rutas redundantes sin aprobación de gobierno |
| Decisión pendiente | `DEC-G01-006`: construir la segunda ruta independiente de las centrales Este y Puerto (**CAPEX**, *capital expenditure*, inversión: US$140.000) o aceptar el riesgo de cable compartido |
| Próximos criterios | Seis meses seguidos en la meta (marzo de 2028 si se sostiene); versionar el modelo causal |

## Identidad y límites

G01 existe para que la red cumpla su promesa al cliente sin gastar de más. Dentro del sistema quedan la disponibilidad y la calidad de la red (los enlaces entre las ocho centrales y el core, las 48 **OLT** (*Optical Line Terminal*, el equipo de la central que atiende los puertos de fibra), los **BNG** (*Broadband Network Gateway*, el equipo que le da a cada cliente su sesión de Internet) y los equipos de agregación), la capacidad, el tratamiento de incidentes de red, la energía de las centrales y el **costo de red** (energía, enlaces, tránsito IP —*IP transit*, la salida a Internet que se compra a otro operador— y arriendos de postes y ductos: US$550.000 al mes). Quedan fuera la reparación de los activos (de G02), la instalación en casa del cliente (G03), los sistemas de software como el NMS (los presta G06), el inventario (T07) y la decisión de cuánto invertir en crecimiento de red (D03 y I06).

Un caso de frontera: el cliente cuya **ONT** (*Optical Network Terminal*, el equipo de fibra en la casa) está dañada. El diagnóstico de G01 lo dice y la visita es de G03 o G02: G01 no manda técnicos a domicilio.

*Diagrama: **Los vecinos de G01.** El sistema al centro; a la izquierda lo que recibe (cuatro relaciones de apoyo y una de gobierno) y a la derecha lo que entrega. Cada flecha lleva su identificador y el color de su tipo: verde, contribución operativa; naranja, habilitación; negro, gobierno; punteada gris, retroalimentación. La relación R014, hacia Retención, es la que lleva el contrato CI-R014 de este capítulo.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/30-g01-operacion-de-red.html#30-diagrama-1))

## Contrato de resultados

El **contrato de resultados** (*outcome contract*, `OUTCOMES.md`) fija qué se logra y dentro de qué límites; la ficha de cada indicador está en «Definir indicadores» ([la ficha técnica](https://aaramirez.github.io/definicion-de-indicadores/03-la-ficha-tecnica.html)) y el contrato mismo, en «Gestión por resultados con IA» ([capítulo 4](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html)). El de G01, `CR-G01 v2`, tiene un indicador principal y cuatro de apoyo.

**El indicador principal: la disponibilidad se mide por cliente.** El promedio de la red esconde a los clientes que sufren fallas repetidas, y por eso el contrato cuenta **minutos-cliente**: los minutos que cada cliente estuvo sin servicio, sumados.

El indicador lleva un nombre con prefijo **KPI** (*Key Performance Indicator*, indicador clave de desempeño): `KPI.G01.DISPONIBILIDAD_CLIENTE` = 1 − (minutos-cliente sin servicio ÷ (clientes al inicio del mes × minutos del mes)). Un minuto cuenta como perdido si el cliente no tiene sesión por una falla de la red, o si la demanda de su enlace supera la capacidad y el tráfico se descarta. La fuente es el NMS cruzado con el inventario de clientes por puerto, conciliado cada mes con los tickets.

Con la **línea base** (*baseline*, el punto de partida con su periodo) de diciembre de 2026: 100.000 clientes × 43.200 minutos del mes = 4.320 millones de minutos-cliente posibles; con 99,90 % se pierden 4,32 millones (43,2 minutos por cliente). La **meta** (*target*) de 99,95 % es la mitad: 2,16 millones, 21,6 minutos. Para dimensionar: el corte del 25 de noviembre, solo, perdió 12.000 × 207 = 2,48 millones.

| Indicador | Fórmula en palabras | Base (dic. 2026) | Dic. 2027 | Meta | Alerta |
|---|---|---|---|---|---|
| `KPI.G01.DISPONIBILIDAD_CLIENTE` | 1 − minutos-cliente perdidos ÷ minutos-cliente posibles | 99,90 % | 99,95 % | ≥ 99,95 % | < 99,93 % |
| `KPI.G01.CLIENTES_FALLA_RECURRENTE` | Clientes con 3 o más fallas en 30 días ÷ clientes al inicio | 4.000 (4,0 %) | 1.500 (1,3 %) | ≤ 1,0 % | > 2,0 % |
| `KPI.G01.DIAGNOSTICO_4H` | Diagnósticos en 4 horas hábiles ÷ pedidos de I02 | no existía | 96 % | ≥ 95 % | < 90 % |
| `KPI.G01.COSTO_RED_POR_ABONADO` | Línea de red y transporte ÷ clientes al inicio del mes | US$5,50 | US$4,84 | ≤ US$5,00 | > US$5,50 |
| `KPI.G01.DEMANDA_ENLACE_P95` | Percentil 95 de la hora pico ÷ capacidad, del peor enlace | 91 % | 46 % (OLT-NORTE-3, con el segundo enlace) | ≤ 80 % | > 85 % |

En diciembre de 2027 cuatro de los cinco indicadores cumplen su meta. El que falta es el de fallas recurrentes: los clientes con tres o más fallas bajaron de 4.000 a 1.500, todavía sobre la meta de 1,0 % (unos 1.150 con 115.376 clientes), y `CI-R014 v2` cumplió el 96 % de los diagnósticos en plazo. Los **límites** (*guardrails*) son lo que no se puede degradar para llegar a la meta. Son cinco: el costo por abonado no sube de US$5,50; no se aplica ningún recorte con la disponibilidad bajo 99,93 %; ninguna reducción de rutas independientes sin aprobación de gobierno; todo cambio de red va en ventana autorizada; y la lista de clientes lleva identificadores y causa probable, nunca el contenido del tráfico. Que el costo baje con una disponibilidad peor **no es un éxito**: es un fracaso con buen aspecto. Esa regla se prueba en el laboratorio 2.

La dirección no fijó una meta de disponibilidad: 99,95 % es la propuesta de Víctor, aprobada por D02 el 22 de febrero de 2027 (`CR-G01 v1`); la versión 2, del 9 de agosto, agregó los indicadores de fallas recurrentes y de diagnóstico.

## Modelo causal

El **modelo causal** (*causal model*) dice qué determina el resultado. Para la disponibilidad, hay una identidad contable que no admite discusión:

**minutos-cliente perdidos = incidentes por mes × clientes afectados por incidente × minutos por incidente.**

Cada **palanca** (*lever*) del sistema empuja uno de esos tres factores, más un cuarto: la demanda que no cabe en un enlace, que degrada a todos, todos los días.

| Factor | Signo sobre la disponibilidad | Rezago | Control | Evidencia |
|---|---|---|---|---|
| Cortes de terceros (obras, vandalismo) | − | Inmediato | Externo | 3 de los 6 incidentes mayores de 2026 |
| Confiabilidad de los activos (G02) | + | 1 a 3 meses | Influenciable | Las tarjetas y los conectores de una misma caja reinciden |
| Energía y respaldo en las centrales | + | Inmediato | Directo | El corte de luz de Lago: 340 ONT, 8 h 40 min |
| Rutas redundantes e independientes | + | 4 meses (obra) | Directo | Los dos enlaces de Sur iban por el mismo cable |
| Capacidad de enlaces y puertos | + | 1 a 2 meses | Directo | El p95 de la hora pico pasó de 62 % a 91 % en un año |
| Competencias y herramientas del NOC | + | 3 a 6 meses | Influenciable | Detectar tarda 1 minuto; reparar, 207 |

El **rezago** (*lag*) importa: una ruta nueva tarda cuatro meses y un enlace lleno tarda un mes en provocar bajas. Por eso la capacidad se planifica con un indicador **adelantado** (*leading indicator*: la demanda del enlace) y no con uno **rezagado** (*lagging indicator*: las bajas).

*Diagrama: **El modelo causal de G01.** Seis causas a la izquierda alimentan cuatro factores (incidentes por mes, clientes por incidente, demanda sobre capacidad y minutos por incidente) que, al subir, bajan la disponibilidad del cliente. Las cajas con borde sólido son de control directo del sistema; las punteadas son influenciables o externas. Cada flecha dice su signo y su rezago.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/30-g01-operacion-de-red.html#30-diagrama-2))

> **Laboratorio interactivo: La capacidad del enlace**
>
> El enlace de 10 Gbps de la OLT-NORTE-3 (unos 2.000 clientes) llegó al 91 % en el percentil 95 de la hora pico; hace un año estaba en 62 %. Mueve el crecimiento del tráfico y el mes en que se instala el segundo enlace (CHG-1187). Parte de «Diciembre de 2026: no se hace nada» y mira en qué mes se satura y cuántas bajas arriesga; después prueba «Segundo enlace en enero de 2027» y «en abril» y compara cuántos clientes se pierden por llegar tarde.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/30-g01-operacion-de-red.html#30-lab-1

## Intervenciones y modo de operación

Cada causa prioritaria necesita una **intervención** (*intervention*): una acción con disparador, costo, efecto esperado y forma de revertirla (`OPERATING_MODEL.md`). G01 tiene cuatro, con identificadores `INT-G01-NN`.

| ID | Qué hace | Disparador | Costo | Efecto esperado | Reversión |
|---|---|---|---|---|---|
| `INT-G01-01` Monitorear | NMS con correlación de alarmas en las ocho centrales (250 equipos) | Siempre activo | Ya existe (G06) | Detectar un incidente en 1 minuto | No aplica |
| `INT-G01-02` Optimizar capacidad | Segundo enlace (**LAG**, *Link Aggregation Group*: dos enlaces que trabajan como uno, de 2 × 10 Gbps) en la OLT-NORTE-3 y ampliaciones | p95 de la hora pico sobre 80 % durante dos semanas | US$18.000 de CAPEX y US$2.400 al mes | El p95 baja de 91 % a unos 46 % | Se puede apagar el segundo enlace, no recuperar el CAPEX |
| `INT-G01-03` Resolver incidentes | Procedimiento de incidente mayor y segunda ruta en Sur (CHG-1215) | Un incidente que afecta a más de 1.000 clientes | US$96.000 de CAPEX y US$3.100 al mes de ducto | De 207 minutos a segundos en un corte de esa ruta | El arriendo se cancela; la obra no |
| `INT-G01-04` Automatizar el diagnóstico | `ag-g01-diagnostico` agrupa los clientes por causa probable y propone la acción | Cada lunes a las 8:00 y cada pedido de I02 | US$1.800 al mes de plataforma y modelo | Diagnóstico en menos de 4 horas hábiles | Se apaga el agente; el equipo vuelve al procedimiento manual |

Un incidente mayor sigue cuatro pasos: detectar, diagnosticar, reparar y aprender. El miércoles 25 de noviembre de 2026 el NMS vio 3.214 eventos y los redujo a 302 alarmas, 17 grupos y **una causa**: el **MTTD** (*Mean Time To Detect*, tiempo medio de detección) fue de 1 minuto y el **MTTA** (*Mean Time To Acknowledge*, de reconocimiento), de 2. El **MTTR** (*Mean Time To Repair*, de reparación) fue de 207 minutos, porque no había por dónde conmutar: la segunda ruta de la central Sur nunca se había construido. Detectar rápido no sirve si no hay un camino alternativo.

*Diagrama: **El incidente mayor del 25 de noviembre de 2026.** Arriba, la línea de tiempo: el corte a las 00:14:03, detectado a +1 minuto y reconocido a +2, 207 minutos sin servicio, servicio de vuelta a las 03:41 y cierre a las 04:10. Abajo, las cuatro fases del ciclo y quién actúa: el NMS y Beatriz detectan, Rodrigo diagnostica, Víctor y Beatriz reparan y el análisis del viernes deja el problema PRB-0412 y el cambio CHG-1215.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/30-g01-operacion-de-red.html#30-diagrama-3))

> **Laboratorio interactivo: Bajar costos sin romper la red**
>
> Mueve el recorte de las cuatro líneas de la red (energía, enlaces, tránsito IP y arriendos). Cada línea tiene una zona de ahorro sin riesgo conocido y, más allá, un costo en disponibilidad y en bajas. Prueba «Recorte parejo del 10 %» y compara el ahorro con el **MRR** (*Monthly Recurring Revenue*, ingreso recurrente mensual) que dejas de cobrar; después prueba «Solo la zona sin riesgo conocido» y mira cuánto se puede ahorrar de verdad.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/30-g01-operacion-de-red.html#30-lab-2

**Modo de operación.** En modo normal corren las alertas del NMS y la lista de los lunes. En modo **alerta** (un enlace sobre 85 %, un diagnóstico a una hora de vencer) decide Beatriz. En **contingencia** (incidente mayor) Beatriz declara el incidente, Víctor responde ante la dirección y el procedimiento corre por escrito. Si dos intervenciones chocan (una ventana de mantenimiento y una campaña de I01), manda D04 los lunes a las 9:00.

## Capacidades

Una **capacidad** (*capability*) es algo que el sistema sabe o puede hacer, con independencia de quién lo haga. Las de G01:

| Tipo | Capacidad | Existe / falta | Quién la presta |
|---|---|---|---|
| Humana | Diagnóstico de planta, OLT y enlaces | Existe: Carlos Medina, Rodrigo y Noelia | G01, comunidad de red |
| Humana | Planificación de capacidad | Falta: una persona dedicada | T02 forma, G01 contrata |
| Datos | Minutos-cliente por puerto y por causa | Se construyó en la etapa 4 | T01 |
| Datos | Inventario de clientes por caja y puerto | Existe con 96 % de calidad; meta 99 % | T07 (R049) |
| Tecnología | NMS con correlación y 250 equipos vigilados | Existe | G06 (R030) |
| Tecnología | **GIS** (*Geographic Information System*, sistema de información geográfica) y planta (herramientas como OZMap, solo ejemplo) | Existe | T07 |
| Agentes de **IA** (inteligencia artificial) | `ag-g01-observador`, `ag-g01-diagnostico` y `ag-g01-evaluador` | Operativos desde marzo de 2027 | T03 |

## Roles

El **dueño del resultado** (*outcome owner*) es **Víctor Montoya**, una persona. No sustituye a los gerentes funcionales: el caso no borra el organigrama, le agrega los sistemas. La **comunidad profesional** (*chapter*, *community of practice*) de red cuida el oficio; el sistema decide en qué se aplica.

| Rol | Quién | Dedicación a G01 | Decide |
|---|---|---|---|
| Dueño del resultado | Víctor Montoya | 25 % del tiempo en el sistema; el resto, gerencia de operaciones de red | Prioridades, CAPEX hasta US$25.000, recortes |
| Jefa de turno y gestora de incidentes mayores | Beatriz | 100 % (cuatro equipos que rotan) | Declarar un incidente mayor |
| Ingeniero de guardia y operadores (Rodrigo, Daniela) | Turnos de 12 horas | 100 % | Acciones del procedimiento |
| Ingeniero de red | Carlos Medina | 60 % (el 10 % es de la comunidad de red y el 30 %, de I02) | Firmar el diagnóstico |
| Ingeniera de red | Noelia | 20 % (dueña de la configuración de los BNG) | Cambios de configuración |
| Agentes de IA | `ag-g01-observador`, `ag-g01-diagnostico`, `ag-g01-evaluador` | Continua | Solo el nivel 1 |

**Carlos Medina** es el caso de la **doble estructura**: reparte su tiempo en 60 % para G01, 10 % para la comunidad de red y 30 % para Retención, los martes y jueves de 8:00 a 14:00, en una ventana protegida sin guardias. Su jefe funcional, Víctor, cuida su oficio; Renata Silva, de I02, decide en qué aporta a retención. Si chocan, decide D03 en capacidad y D04 en prioridad.

## Interfaces

Una **interfaz** (*interface*) es lo que un sistema le entrega a otro; el **contrato de interfaz** (*interface contract*) escribe cuánto, cuándo, con qué calidad y a quién se escala (el [capítulo 11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html) es el dueño de los tipos). Las de G01 son exactamente las del registro:

| ID | Sentido | Tipo | Qué fluye | Contrato |
|---|---|---|---|---|
| R015 | De G02 a G01 | Contribución | Confiabilidad de activos | `CI-R015`: lista semanal (viernes a las 16:00) de activos con dos o más fallas en 30 días y su plan de reparación |
| R030 | De G06 a G01 | Habilitación | Servicios tecnológicos | NMS al 99,9 % y un colector por central |
| R039 | De T02 a G01 | Habilitación | Capacidades técnicas | Formación en correlación y en procedimiento de incidente mayor |
| R049 | De T07 a G01 | Habilitación | Infraestructura disponible | Inventario de puertos y cajas con 99 % de calidad |
| R069 | De D04 a G01 | Gobierno | Coordinación con otros sistemas | Lunes a las 9:00; arbitraje de ventanas de mantenimiento |
| R014 | De G01 a I02 | Contribución | Calidad y disponibilidad | `CI-R014`, abajo |
| R020 | De G01 a S03 | Contribución | Eficiencia operativa de red | Costo de red por abonado cada mes, día 8 hábil |
| R075 | De G01 a T08 | Retroalimentación | Lecciones operativas | Cada incidente mayor, en cinco días hábiles |

**El contrato `CI-R014` (versión 2).** Es el que da sentido al sistema ante Retención: de las 1.500 bajas de diciembre de 2026, 450 fueron por fallas recurrentes, y G01 es parte de la causa y parte de la cura. El contrato dice:

- **Qué entrega G01:** el diagnóstico de la causa probable (caja, puerto, OLT, enlace o domicilio) de los clientes con falla recurrente, **en 4 horas hábiles** desde el pedido de I02 (lunes a sábado, de 7:00 a 19:00), y cada lunes a las 8:00 la **lista semanal** de clientes con tres o más fallas en 30 días.
- **Cumplimiento:** 95 % de los diagnósticos en plazo. Capacidad comprometida: hasta 120 diagnósticos por semana; se hace uno por **causa**, no por cliente: una semana típica trae unos 310 clientes nuevos en la lista, que se agrupan en unas 74 causas.
- **Qué hace I02 con él:** decide una visita de planta, una llamada o una oferta delimitada; esa intervención es suya.
- **Si falla:** dos semanas seguidas bajo el 95 % suben a D04 el lunes a las 9:00.

*Diagrama: **El contrato CI-R014 como ciclo cerrado.** De izquierda a derecha: la lista de los lunes a las 8:00, el agente que agrupa por causa probable, Carlos Medina que revisa y firma dentro de 4 horas hábiles y Retención con Atención, que deciden. Abajo, la flecha de retroalimentación: la reincidencia a 30 días vuelve a G01 y, cada trimestre, a T08 por R075. El cuadro resume el contrato.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/30-g01-operacion-de-red.html#30-diagrama-4))

## Recursos

Los **recursos** son lo que el sistema necesita para operar: demanda, capacidad y costo. El gasto de operación se llama **OPEX** y la inversión, CAPEX.

| Recurso | Demanda / capacidad | Costo |
|---|---|---|
| Línea de red y transporte (OPEX) | Energía 140, enlaces 150, tránsito IP 150 y arriendos 110 (miles de US$ al mes) | US$550.000 al mes en diciembre de 2026 |
| La misma línea, diciembre de 2027 | Energía 148, enlaces 151,5, tránsito 165 y arriendos 115,5 (suma 580) menos 22 de ahorro | US$558.000 al mes |
| CAPEX 2027 | Segundo enlace 18; segunda ruta de Sur 96 (miles de US$) | US$114.000 una vez |
| Personas | NOC de 16 personas (cuatro equipos de cuatro) y 8 de ingeniería y capacidad | En la línea de personal que gobierna G08 |
| Agentes | Tres agentes | US$1.800 de diagnóstico y 1.200 de observador al mes |
| Diagnóstico para I02 | Hasta 120 diagnósticos por semana (se usan unos 74) | 0,3 persona de Carlos Medina |

La línea de OPEX (*operating expenditure*, gasto operativo) sube de 550 a 580 por el crecimiento de clientes y de tráfico, y los 22 de ahorro (verificados por S03) la dejan en 558: el costo de red por abonado es de US$5,50 en diciembre de 2026 y de US$4,84 en diciembre de 2027 (558.000 ÷ 115.376). El CAPEX no está en la línea. Un ahorro es dinero que dejó de salir en el mes, no capacidad liberada, y se registra una vez en S03: no se suma dos veces.

## Decisiones y autonomía

La **autonomía acotada** (*bounded autonomy*) deja cada decisión en el nivel más bajo que no pone en riesgo el resultado. El [capítulo 12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html) explica los cuatro niveles.

| Nivel | Quién | Qué decide en G01 |
|---|---|---|
| 1. Automático | Los agentes | Agrupar alarmas, abrir el ticket con la causa probable, publicar la lista de los lunes, proponer un diagnóstico |
| 2. Operativo | Beatriz, Rodrigo, Daniela, Carlos | Declarar un incidente, reiniciar un puerto según procedimiento, escalar a la guardia secundaria, firmar un diagnóstico |
| 3. Dueño | Víctor Montoya | Una ventana de mantenimiento fuera de horario, CAPEX hasta US$25.000, un recorte dentro de la zona sin riesgo, el orden de las obras |
| 4. Gobierno | D03, D04, D01 | CAPEX sobre US$25.000 (D03); un conflicto entre sistemas (D04); reducir rutas redundantes (D01, con T06) |

Un agente nunca cambia sus propios umbrales ni modifica la configuración de un equipo. `ag-g01-diagnostico` tiene acceso de solo lectura al NMS y a los tickets, y no puede actuar sobre la red. El **escalamiento** (*escalation*) sube un nivel si un incidente supera 60 minutos sin servicio o afecta a clientes con **SLA** (*Service Level Agreement*, acuerdo de nivel de servicio).

## Observabilidad

La **observabilidad** (*observability*) es poder ver el estado del sistema y sus causas con datos confiables. Cada alerta debe terminar en una decisión.

| Alerta | Umbral | Responsable | Decisión |
|---|---|---|---|
| Demanda de un enlace | p95 de la hora pico sobre 80 % dos semanas | Rodrigo | Abrir cambio de capacidad |
| Diagnóstico por vencer | A 1 hora del plazo de 4 horas hábiles | Carlos Medina | Priorizar o escalar a Víctor |
| Disponibilidad del mes | Bajo 99,93 % | Víctor | Congelar recortes; informar a D02 |
| Sensor caído | NMS sin datos de una central por 10 minutos | Beatriz | Tratarlo como desconocido, no como verde |

Un dato ausente se muestra como desconocido, nunca como bueno. Las fuentes son el NMS, el inventario, los tickets y el **ERP** (*Enterprise Resource Planning*, el sistema de contabilidad y compras); el tablero del sistema (herramientas como Grafana, Prometheus u OpenTelemetry, solo ejemplos públicos a diciembre de 2026) muestra el resultado contra la meta, las causas y las decisiones del lunes. El curso [NMS](https://aaramirez.github.io/nms/12-el-noc.html) lo cuenta en detalle.

### Práctica (en la terminal): Calcula una disponibilidad y revisa el contrato de 4 horas hábiles

Vas a calcular la disponibilidad de la semana del 23 al 29 de noviembre de 2026 con tres incidentes, y a comprobar si seis diagnósticos cumplieron `CI-R014`. Solo necesitas Python 3 (la biblioteca estándar, sin instalar nada). Guarda este programa como `disponibilidad.py`:

```
from datetime import datetime, timedelta

CLIENTES = 100_000
MINUTOS_SEMANA = 7 * 24 * 60

# (qué pasó, clientes sin servicio, minutos sin servicio, causa)
INCIDENTES = [
    ("Corte de fibra a 4,8 km de la central Sur", 12_000, 207, "tercero"),
    ("OLT-ESTE-2 deja de responder", 2_000, 95, "equipo"),
    ("Barrio sin luz en la central Lago", 340, 520, "energía comercial"),
]

# (identificador, hora en que I02 pide el diagnóstico, hora en que G01 lo entrega)
PEDIDOS = [
    ("D-01", datetime(2027, 2, 1, 8, 15), datetime(2027, 2, 1, 10, 40)),
    ("D-02", datetime(2027, 2, 5, 16, 30), datetime(2027, 2, 6, 9, 10)),
    ("D-03", datetime(2027, 2, 6, 17, 45), datetime(2027, 2, 8, 8, 30)),
    ("D-04", datetime(2027, 2, 2, 6, 30), datetime(2027, 2, 2, 10, 15)),
    ("D-05", datetime(2027, 2, 3, 14, 0), datetime(2027, 2, 4, 9, 0)),
    ("D-06", datetime(2027, 2, 4, 11, 0), datetime(2027, 2, 4, 14, 50)),
]

def num(n):
    return f"{n:,}".replace(",", ".")

def dec(x, d):
    return f"{x:.{d}f}".replace(".", ",")

def horas_habiles(inicio, fin):
    """Minutos de lunes a sábado entre las 7:00 y las 19:00, convertidos a horas."""
    minutos, t = 0, inicio
    while t < fin:
        if t.weekday() < 6 and 7 <= t.hour < 19:
            minutos += 1
        t += timedelta(minutes=1)
    return minutos / 60

print("DISPONIBILIDAD DE LA SEMANA")
perdidos = 0
for nombre, clientes, minutos, causa in INCIDENTES:
    mc = clientes * minutos
    perdidos += mc
    print(f"  {nombre}: {num(clientes)} x {minutos} min = {num(mc)} minutos-cliente ({causa})")
total = CLIENTES * MINUTOS_SEMANA
disp = 100 * (1 - perdidos / total)
print(f"  Minutos-cliente perdidos: {num(perdidos)}")
print(f"  Disponibilidad de la semana: {dec(disp, 3)} %")
print(f"  El mayor incidente pesa {dec(100 * 12_000 * 207 / perdidos, 0)} % de lo perdido")

print()
print("CI-R014: DIAGNÓSTICO EN 4 HORAS HÁBILES")
ok = 0
for pid, pedido, entrega in PEDIDOS:
    h = horas_habiles(pedido, entrega)
    cumple = h <= 4
    ok += cumple
    print(f"  {pid}: {dec(h, 2)} h hábiles -> {'cumple' if cumple else 'NO cumple'}")
pct = 100 * ok / len(PEDIDOS)
print(f"  Cumplimiento: {ok} de {len(PEDIDOS)} = {dec(pct, 1)} % (meta del contrato: 95 %)")
if pct < 95:
    print("  Alerta: sube al dueño del sistema")
```

```
# Windows
python disponibilidad.py

# macOS y Linux
python3 disponibilidad.py
```

1. Mira la disponibilidad de la semana y qué parte pesa el corte de Sur.
2. En `D-02` el diagnóstico tardó de un viernes a las 16:30 a un sábado a las 9:10: solo cuenta de 7:00 a 19:00. Cambia la hora de entrega de `D-02` a las 7:30 del sábado y vuelve a correr.
3. En `D-03` el pedido es un sábado a las 17:45 y la entrega, un lunes a las 8:30: el domingo no cuenta. Pon la entrega el domingo a las 12:00 y mira qué horas se descuentan.
4. Cambia `if t.weekday() < 6` por `< 5` (sin sábados) y mira cuántos diagnósticos cumplen.

**Qué observar:** la semana da una disponibilidad de 99,717 % aunque el promedio mensual sea de 99,90 %, y un solo corte pesa el 87 % de lo perdido: el promedio de la red no dice qué cliente sufrió. Los diagnósticos cumplen 4 de 6 (66,7 %), bajo la meta del 95 %: `D-02` y `D-05` se pasan, y en un contrato real eso sube a D04 si ocurre dos semanas seguidas. La definición de «hora hábil» no es un detalle: cambiarla (sin sábados, por ejemplo) cambia quién cumple, y por eso va escrita en el contrato.

## Evaluación

La **evaluación** (`EVALUATION.md`) responde si una intervención funcionó, no solo si el resultado mejoró. Un resultado que mejora no prueba nada: pudo ser el calendario.

- **Diagnóstico en 4 horas (`INT-G01-04`).** Desde el 1 de febrero de 2027 las centrales Norte y Sur lo tuvieron; Este y Oeste, hasta el 10 de mayo. En las 13 semanas del piloto entraron a la lista unos 1.014 clientes por grupo. La **reincidencia a 30 días** (clientes que vuelven a tener tres o más fallas) fue de **21 % contra 36 %**: 15 puntos porcentuales (pp), con un intervalo de confianza del 95 % de 11 a 19 pp. No es aleatorio y por eso se comparó contra las 13 semanas previas (37 % y 38 %): la diferencia en diferencias es de −14 pp. Es evidencia, no certeza.
- **Segundo enlace (`INT-G01-02`).** Es un antes y después: el p95 de la hora pico de la OLT-NORTE-3 bajó de 91 % a 46 %, como predice el modelo. Su limitación está dicha: no hay **grupo de control** (*control group*: clientes comparables que no reciben la intervención).
- **Recortes de costo.** El recorte de enlaces propuesto en junio no se ejecutó: el modelo mostró que perdía más MRR del que ahorraba (`DEC-G01-004`).

Se **escala, pivota o detiene** con umbrales fijados antes: el diagnóstico se extiende si la reincidencia baja 5 pp o más, y se extendió a las ocho centrales el 12 de mayo (`DEC-G01-003`).

## Aprendizaje y gobierno

El **aprendizaje** (`LEARNING.md`) cambia cómo se opera. G01 registra cuatro:

- `APR-G01-001`: el promedio de la red oculta a los clientes con fallas repetidas, así que se mide por cliente.
- `APR-G01-002`: un enlace se planifica al 80 %, no cuando llega al 95 %, porque la obra tarda semanas.
- `APR-G01-003`: dos rutas que comparten cable son una; la prueba es el mapa de planta, no el diagrama lógico.
- `APR-G01-004`: la lista de los lunes vale más que el tablero.

Cada incidente mayor deja una lección que viaja a T08 por R075 en cinco días hábiles. El **gobierno** (`GOVERNANCE.md`) fija cuándo se revisa y cuándo se rediseña: el contrato se revisa cada trimestre con D05 y se versiona (`CR-G01 v1`, el 22 de febrero de 2027; `v2`, el 9 de agosto); el modelo causal pasará a v2 cuando se incorpore lo aprendido. Un sistema que alcanza su meta pasa a modo mantenimiento: no se desmonta. D05 revisará en 2028 si el diagnóstico automático merece un sistema propio.

## Cómo se implementa, paso a paso

**Estado en diciembre de 2027.** G01 cerró la **etapa 6, validar** (efectivo): el efecto del diagnóstico en 4 horas se probó contra una comparación, el segundo enlace funciona y los límites se respetaron. Falta la etapa 7, **operar**: el contrato pide seis meses seguidos en 99,95 % y van tres (octubre, noviembre y diciembre; septiembre cerró en 99,94 %). Si se sostiene, el criterio se cumpliría en marzo de 2028. Y la etapa 8 va más atrás: el modelo causal aún no se versionó con lo aprendido.

Las **ocho etapas** del método, con lo que se hace en G01 (el [capítulo 10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) es el dueño del método):

| Etapa | Qué se hace | Quién | Plazo | Criterio que la cierra |
|---|---|---|---|---|
| 1. Definir | Línea base, contrato y dueño | Víctor Montoya, Alicia Ferrán | 4 semanas | El contrato firmado (`CR-G01 v1`, 22 de febrero de 2027) |
| 2. Modelar | Clasificar los minutos perdidos y escribir el modelo causal | Víctor, Rodrigo, T01 | 7 semanas | Seis causas con signo, rezago y evidencia |
| 3. Diseñar | Cuatro intervenciones, roles y contratos (CI-R014) | Víctor y Renata Silva | 8 semanas | Modelo operativo y contratos aprobados |
| 4. Instrumentar | Minutos-cliente, lista de los lunes, agente en modo sombra | T01, Beatriz, Iván Carrasco | 11 semanas | Indicadores solos, alertas probadas |
| 5. Implementar | Diagnóstico en Norte y Sur, segundo enlace, segunda ruta | Víctor, Carlos, Beatriz | 20 semanas | El piloto corre y se puede revertir |
| 6. Validar | Comparar centrales y comprobar límites | Evaluador y T01 | 6 semanas | Efecto probado y límites respetados |
| 7. Operar | Cadencia, excepciones y seis meses en la meta | Víctor, Beatriz | Continuo | Seis meses seguidos en 99,95 % |
| 8. Evolucionar | Pasar lecciones, versionar, revisar con D05 | Víctor, Silvana Ocampo | Trimestral | Mejoras verificadas y versionadas |

> **Laboratorio interactivo: La lista de implantación de G01**
>
> Marca los pasos cumplidos de G01 y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Parte de «Diciembre de 2027» (etapa 6 cerrada) y desmarca un paso de la etapa 4: mira cómo el sistema retrocede aunque haya pasos cumplidos más adelante.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/30-g01-operacion-de-red.html#30-lab-3

## La tecnología que lo sostiene

Dónde vive cada pieza (las marcas son ejemplos públicos del mercado, a diciembre de 2026, nunca una recomendación):

- **NMS y telemetría:** vigila 250 equipos de las ocho centrales, con herramientas como Prometheus y Grafana (el curso [NMS](https://aaramirez.github.io/nms/) lo cuenta de punta a punta).
- **OSS e inventario:** las OLT se gestionan con herramientas como SmartOLT y la planta externa (cables, cajas y ductos) con OZMap o un GIS equivalente. El inventario por puerto lo presta T07.
- **CRM y tickets:** los clientes afectados salen del **CRM** (*Customer Relationship Management*, el sistema donde vive la ficha de cada cliente) y de los tickets; un gestor de servicios (ServiceNow o Jira Service Management) lleva incidente, problema y cambio (`INC-24117`, `PRB-0412`, `CHG-1215`).
- **ERP:** la línea de red y transporte, para el costo por abonado.
- **Plataforma de datos y de agentes:** calcula los minutos-cliente (dbt, Apache Airflow o PostgreSQL, como ejemplos) y hospeda a los agentes (LangGraph o Strands Agents).
- **Registro ESM** (*Enterprise System Management*, gestión de sistemas empresariales): guarda el contrato, el modelo causal y las decisiones; el capítulo 55 lo describe.

## Traspaso

El **traspaso** es lo que queda dicho para quien lea el expediente después.

- **Decisiones tomadas:** `DEC-G01-001` (12 de enero de 2027): instalar el segundo enlace de la OLT-NORTE-3 antes del 95 %. `DEC-G01-002` (22 de enero): construir la segunda ruta de Sur (`CHG-1215`, aprobada por D03 por superar US$25.000 de CAPEX; terminada el 28 de mayo). `DEC-G01-003` (12 de mayo): diagnóstico en 4 horas en las ocho centrales. `DEC-G01-004` (14 de junio): no recortar enlaces. `DEC-G01-005` (11 de octubre): planificar capacidad al 80 %.
- **Pendientes:** `DEC-G01-006` (segunda ruta para Este y Puerto, US$140.000); versionar el modelo causal; los seis meses en la meta.
- **Supuestos:** las bajas por congestión (0,5 % y 1,5 % mensual) y el efecto de los recortes del laboratorio son del caso, no medidos; un minuto perdido incluye la demanda que no cabe.
- **Solicitudes a otros sistemas:** a G02, la lista `CI-R015` cada viernes a las 16:00; a T07, el inventario por puerto al 99 %; a G06, un colector por central; a T02, formación en correlación; a S03, ningún recorte de red que no pase por el contrato.
- **El expediente para descargar:** al pie de la página, el enlace «Descargar en Markdown» entrega este expediente completo como plantilla.

La idea clave: **la red se gobierna por los clientes que tienen servicio, no por los equipos que están encendidos: se mide por cliente, se planifica antes de que se llene y se recorta solo lo que no la rompe.**

### Pruébate

- **¿Qué es un minuto-cliente y por qué el contrato lo usa en vez del promedio de la red?**
  Respuesta: Es un minuto en el que un cliente no tuvo servicio. Sumarlos por cliente evita que el promedio esconda a los clientes que fallan seguido: el promedio de 99,9 % convive con 4.000 clientes con tres o más fallas.
- **¿Cuál es la fórmula contable de los minutos perdidos y qué palancas empuja cada factor?**
  Respuesta: Incidentes por mes × clientes afectados × minutos por incidente. Mantenimiento y energía bajan los incidentes, las rutas independientes bajan los clientes afectados y el NOC y sus herramientas bajan los minutos.
- **¿Por qué el segundo enlace de la OLT-NORTE-3 se pide con el p95 de la hora pico en 80 % y no en 95 %?**
  Respuesta: Porque la obra y el cambio tardan semanas y al 95 % el enlace ya pierde clientes; el indicador adelantado avisa antes que el rezagado, que son las bajas.
- **¿Qué dice `CI-R014` y qué pasa si G01 no lo cumple?**
  Respuesta: G01 diagnostica la causa de los clientes con falla recurrente en 4 horas hábiles y entrega la lista de los lunes a las 8:00, con 95 % de cumplimiento. Dos semanas seguidas bajo el 95 % suben a D04.
- **Un recorte de enlaces ahorra US$30.000 al mes pero baja la disponibilidad a 99,75 %: ¿se aprueba?**
  Respuesta: No: el piso es 99,93 % y el laboratorio 2 muestra que las bajas extra quitan más MRR del que se ahorra; el límite lo prohíbe.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. Dado un mapa de planta, ¿cómo se calcula el riesgo compartido de dos rutas (*shared risk link group*, SRLG) y cuántos clientes caerían si falla el tramo común?
   Pista: busca «SRLG diverse path computation».
2. ¿Qué es el MTBF y cómo se relaciona con el MTTR para calcular la disponibilidad de un equipo?
   Pista: busca «availability MTBF MTTR».
3. ¿Qué es la facturación de tránsito IP al percentil 95 y por qué los proveedores la usan?
   Pista: busca «95th percentile billing».
4. ¿Qué es un presupuesto de error (*error budget*) en la ingeniería de confiabilidad y en qué se parece al «presupuesto de minutos» de este capítulo?
   Pista: busca «SRE error budget».
5. ¿Qué estándar de la IEEE describe el LAG y cómo decide por cuál de sus enlaces viaja cada conversación?
   Pista: busca «IEEE 802.1AX hash balanceo».

### Para saber más

- [Service Level Objectives (libro de ingeniería de confiabilidad de Google)](https://sre.google/sre-book/service-level-objectives/) · libro
- [NMS: el NOC](https://aaramirez.github.io/nms/12-el-noc.html) · curso
- [NMS: correlación de alarmas](https://aaramirez.github.io/nms/07-correlacion.html) · curso
- [Agregación de enlaces (Wikipedia)](https://en.wikipedia.org/wiki/Link_aggregation) · artículo
