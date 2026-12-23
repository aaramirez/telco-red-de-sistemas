---
titulo: "D03 Asignación de Recursos"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 50 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/50-d03-asignacion-de-recursos.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# D03 Asignación de Recursos

*El lunes 10 de mayo de 2027, a las 14:00, Amalia Cortés abre por primera vez el comité de recursos de Fibra Ejemplo. Hay dos pedidos sobre la mesa: Renata Silva quiere US$152.000 para llevar la retención a las ocho centrales y Mariana Lozano quiere US$18.000 al mes de campañas extra. Antes de votar, Amalia pone en la pantalla algo que nadie había mirado entero: el mapa de carga de las personas. De 96 con rol en algún sistema, siete pasan del 100 %. Este expediente cuenta cómo se reparten el dinero y el tiempo entre 35 sistemas, qué pasó con cada pedido de ese lunes, a quién se le quitó trabajo y qué falta. Harás dos laboratorios, una lista de implantación y una práctica con la carga de las personas.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/50-d03-asignacion-de-recursos.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

Todo este expediente describe a **Fibra Ejemplo**, un operador ficticio de fibra al hogar (FTTH, *Fiber To The Home*): sus cifras son ilustrativas y la historia ocurre entre enero de 2027 y marzo de 2028. Este capítulo es un expediente que se descarga en Markdown. El modelo de 35 sistemas, la ficha de 12 componentes, los 13 documentos y las 8 etapas son una propuesta de este caso, no una norma; las explican los capítulos [9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html), [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) y [11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html), y cómo leer un expediente, el [17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html).

El lunes 10 de mayo de 2027 salieron del comité dos decisiones opuestas. La de retención fue la mejor del año: los US$152.000 se convirtieron en bajas evitadas casi al costo prometido. La de campañas fue la peor: US$18.000 al mes compraron 26 altas donde se prometían 120. La diferencia no estaba en el dinero sino en lo que había alrededor: en un caso había capacidad para convertir el gasto en clientes; en el otro, no. Ese es el trabajo de D03.

## La idea con una analogía, y qué no es este sistema

> **Imagínalo así.** La jefa de enfermeras de un hospital arma los turnos del mes. Cada servicio pide gente: urgencias quiere más, pediatría quiere más, la sala de cirugía necesita a la misma enfermera que el lunes cubre oncología. Ella no discute quién tiene razón; mira una hoja donde cada enfermera suma 100 % y ni una más, y tres meses después vuelve a ver si el refuerzo de urgencias bajó las esperas. Si una enfermera aparece en tres servicios a la vez, avisa que el plan está mal hecho.

D03 es esa hoja de turnos, pero para el dinero y el tiempo de toda la empresa. Es un **sistema orientado a resultados** (*outcome-oriented system*): tiene un **resultado** (*outcome*) propio, una dueña y un **ciclo cerrado** (*closed loop*: se mide, se decide, se actúa y se vuelve a medir); el capítulo [6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html) da la prueba completa. Su resultado es que cada recurso asignado, sea una persona, un presupuesto o capacidad de inteligencia artificial, rinda lo que se prometió al pedirlo, sin que nadie pase del 100 %. Por eso D03 **no es**:

- **un departamento**: Amalia Cortés es la directora financiera (CFO, *Chief Financial Officer*) y su área cuida la contabilidad y la caja; D03 es un resultado con un comité mensual;
- **un software**: el registro y la planilla son herramientas; el sistema es la regla de reparto y quien la aplica;
- **una lista de tareas**: «aprobar los pedidos» es una **actividad** (*activity*); el **resultado** es que lo aprobado cumpla;
- **el presupuesto anual**: es de T10 y de S03; D03 decide, durante el año, adónde va lo que sobra o se libera;
- **el jefe de las personas**: los gerentes funcionales siguen cuidando el oficio de su gente (capítulo [8](https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html)). D03 solo cuida que la suma de lo que se promete a todos los sistemas no pase del 100 % de nadie.

Un antecedente público ayuda: en *La meta* (1984), Eliyahu Goldratt enseñó que la restricción manda el rendimiento de un sistema y que todo recurso extra puesto fuera de ella solo acumula inventario. D03 la aplica al reparto: antes de dar dinero, pregunta dónde está hoy la restricción ([Teoría de restricciones](https://en.wikipedia.org/wiki/Theory_of_constraints)).

## Ficha ejecutiva: lo esencial en una página

| Campo | Contenido |
|---|---|
| Propósito | Repartir el dinero y el tiempo de las personas entre los sistemas según lo que cada pedido promete devolver y la restricción que hoy manda |
| Dueña del resultado | Amalia Cortés, CFO; preside el comité de recursos |
| Resultado | Asignaciones que cumplen lo prometido, sin sobreasignar a nadie |
| Línea base (*baseline*) | Sin lectura antes de mayo de 2027. Primera lectura (10 de mayo): 96 personas con rol y 7 por encima del 100 % |
| Brecha | A diciembre de 2026 no existía un mapa de carga: el reparto se acordaba pedido por pedido |
| Meta (*target*) | 75 % de las asignaciones revisadas a 90 días cumplen al menos el 80 % de lo prometido; cero personas sobre el 100 % |
| Decisión pendiente | `DEC-D03-007`: presupuesto de 2028 para pasar G03 a 3.000 altas y la solicitud de **CAPEX** (*capital expenditure*, inversión que se capitaliza) de Los Robles; comité del lunes 10 de enero de 2028 |
| Límites (*guardrails*) | Nadie sobre 100 %; planta de US$112.500 al mes o más (piso propuesto por S00, `DEC-S00-001` pendiente); respuesta en 10 días hábiles |
| Estado en dic. 2027 | Etapa 5 cerrada (operativo); la 6 (validar) está a medias |

El **MRR** (*Monthly Recurring Revenue*, ingreso recurrente mensual) incluye el impuesto del 15 %; la contribución por cliente, US$22 al mes, es lo que queda del ingreso sin impuesto tras los costos variables.

## Identidad y límites: repartir según contribución y restricciones

Lo que queda **dentro** de D03:

- el comité de recursos, el segundo lunes de cada mes a las 14:00;
- el mapa de carga de las personas y la regla de que nadie pasa del 100 %;
- la comparación de los pedidos con una misma vara, la contribución por dólar;
- las ventanas protegidas, como los martes y jueves de Carlos Medina;
- la revisión a 90 días de cada asignación.

Queda **fuera** fijar el presupuesto anual (T10 y S03), decidir qué va primero cuando hay recursos para todos (eso es de D04), cambiar la meta de un sistema (D02) y decidir la estrategia (D01). La regla para no confundirse con D04: si el total de lo disponible alcanza para todos y solo hay que ordenar, es un conflicto de **prioridad** y lo decide D04; si el total no alcanza, es de **capacidad** y lo decide D03.

*Diagrama: **Los vecinos de D03.** El sistema está al centro. A la izquierda, lo que recibe: la disponibilidad presupuestaria de T10 (R057, habilitación, naranja) y las prioridades estratégicas de D01 (R060, gobierno, negro). A la derecha, lo que entrega, las dos de gobierno: los recursos comprometidos a S02 (R065) y el presupuesto operativo a S03 (R066). La etiqueta de cada flecha es el identificador de la relación en el registro del caso.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/50-d03-asignacion-de-recursos.html#50-diagrama-1))

El registro tiene un hueco: D03 solo entrega a S02 y a S03. Las personas y el dinero llegan a I01, I02 o G03 a través de ellos, no por una relación propia; es una solicitud del traspaso.

## Contrato de resultados: el indicador principal

El **contrato de resultados** (*outcome contract*) de D03, versión `CR-D03 v1`, tiene un **KPI** (*Key Performance Indicator*, indicador clave de desempeño) principal y cuatro que lo acompañan. El [capítulo 4 de «Gestión por resultados con IA»](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html) explica los campos; aquí van con los datos de Fibra Ejemplo.

| Campo | `KPI.D03.RETORNO_CUMPLIDO_90D` |
|---|---|
| Fórmula | Asignaciones revisadas a 90 días con contribución real de al menos el 80 % de la prometida ÷ asignaciones revisadas a 90 días |
| Universo | Asignaciones aprobadas por el comité que mueven US$10.000 o más, o 0,25 **FTE** (*full-time equivalent*, equivalente de tiempo completo: un cuarto de la jornada de una persona) o más por más de 30 días |
| Fuente | Registro **ESM** (*Enterprise System Management*, gestión de sistemas empresariales: quién, cuánto, hasta cuándo) y el indicador del sistema que recibe, conciliado con S01 y S03 |
| Línea base | No existía: la primera lectura de carga es del 10 de mayo de 2027 y la primera revisión a 90 días, del 9 de agosto |
| Meta | 75 % en diciembre de 2027, propuesta de Amalia y Alicia Ferrán (D02) |
| Umbral de alerta | Menos del 60 % |
| Límites | Cero personas sobre 100 %; inversión en planta de US$112.500 al mes o más; respuesta a un pedido en 10 días hábiles (`CI-R065`) |

La línea base se dice con honestidad: no hay cifra de diciembre de 2026 porque nadie sumaba; la primera lectura de mayo (7 de 96 personas sobre el 100 %) parte el otro indicador. La meta de 75 % no sale de un modelo sino de una conversación: con una de cada cuatro asignaciones sin cumplir, el comité aprende; con una de cada dos, adivina.

Una regla de lectura: la contribución se compara con una sola vara, los **meses de recuperación**. Se divide el costo del mes (el gasto, o **OPEX** (*operating expenditure*, gasto operativo), y, si hay altas, su CAPEX) entre la contribución que suman los clientes nuevos o retenidos de ese mes, a US$22 cada uno. El CAPEX de una alta es de **US$220**: la ONT (*Optical Network Terminal*, el aparato de la casa del cliente) 60, la acometida (el cable hasta la casa) 35 y 125 de mano de obra capitalizada. Si el OPEX del contratista ya incluye esos 125, no se cuentan dos veces: a sus altas solo se les suman 95. La vara es más estricta que el ingreso: con los US$36,52 de ingreso sin impuesto por cliente, retención se recupera en 6,2 meses (capítulo [23](https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html)); con los US$22 de contribución, en 10,3.

## Modelo causal: qué hace que una asignación rinda

El **modelo causal** (*causal model*) dice qué factores hacen que lo prometido se cumpla. Cada factor es una **palanca** (*lever*) o una condición del entorno.

*Diagrama: **El modelo causal de D03.** A la izquierda, seis factores; a la derecha, el retorno cumplido a 90 días. Verde (+): capacidad disponible, que da margen, y la oportunidad, la contribución por dólar de la mejor alternativa. Naranja (−): la demanda por encima de la capacidad, las restricciones como la agenda de G03, el costo por unidad y el riesgo de sobrecarga. Cada caja trae signo, rezago y grado de control.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/50-d03-asignacion-de-recursos.html#50-diagrama-2))

| Factor | Signo sobre el retorno cumplido | Rezago | Control | Evidencia |
|---|---|---|---|---|
| Capacidad disponible | + | 2 a 4 semanas (contratar, formar, asignar) | Influenciable | 124 personas con rol; 38,6 FTE dedicados |
| Oportunidad: contribución por dólar | + | 1 a 3 meses | Influenciable | Tabla de pedidos: de 10,3 a 16,8 meses de recuperación prometida |
| Demanda por encima de la capacidad | − | Inmediato | Externo | 32 pedidos contra una bolsa de US$80.000 al mes |
| Restricciones (agenda de G03, pisos de S00) | − | Inmediato | Externo | Campañas de I01: 26 altas donde se prometían 120 |
| Costo por unidad | − | Inmediato | Influenciable | US$7,92 por tratado; US$125 por alta del contratista; US$6.000 por persona al mes |
| Riesgo de sobrecarga (más de 100 %) | − | 1 a 2 meses | Directo | Hipótesis: más de 100 % baja la calidad; solo hay casos |

## Intervenciones y modo de operación: cuatro palancas

Una **intervención** (*intervention*) es una acción deliberada, con disparador, costo, efecto esperado y forma de revertirla. D03 tiene cuatro.

| ID | Intervención | Disparador | Costo | Efecto esperado | Criterio de reversión |
|---|---|---|---|---|---|
| `INT-D03-01` | **Asignar y reasignar** con la contribución por dólar | Un pedido con contribución prometida y fecha de revisión | Ocho horas de comité al mes | Más resultado por el mismo dinero | Si a 90 días rinde menos del 50 %, se libera |
| `INT-D03-02` | **Resolver sobrecarga**: `ag-d03-capacidad` suma cada noche | Una persona sobre 100 % (rojo) o entre 95 % y 100 % (amarillo) | US$1.500 al mes, dentro del programa | Cero personas sobre 100 % | Si más del 10 % de las alertas son falsas, se revisan las reglas |
| `INT-D03-03` | **Proteger compromisos**: ventanas protegidas y asignaciones de piloto congeladas | Un piloto o una ventana (como la de Carlos) | Horas que otro sistema no puede usar | Pilotos que no se quedan sin gente | Solo con evidencia y aviso escrito de 7 días |
| `INT-D03-04` | **Revisar el impacto** a los 90 días con `ag-d03-evaluador` | Cumplen 90 días de una asignación | Ocho horas de analista | Liberar lo que no rinde | Si pone en riesgo un piloto, se pospone una vez |

*Diagrama: **El ciclo de una asignación.** Seis pasos. (1) El dueño pide, con la contribución que promete y la fecha de revisión. (2) `ag-d03-capacidad` suma las dedicaciones y marca a quien pasaría del 100 %. (3) `ag-d03-analista` compara las alternativas con la misma vara. (4) El comité del segundo lunes, a las 14:00, decide y deja un `DEC-D03`. (5) Se asigna por los contratos R065 y R066, y el registro ESM guarda quién, cuánto y hasta cuándo. (6) A los 90 días, `ag-d03-evaluador` compara lo logrado con lo prometido: se mantiene, se corrige o se libera. Una flecha punteada devuelve lo aprendido a los pedidos y a las reglas.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/50-d03-asignacion-de-recursos.html#50-diagrama-3))

## Capacidades: lo que D03 sabe hacer y lo que le falta

Una **capacidad** (*capability*) es algo que el sistema sabe hacer; no es la capacidad como cantidad disponible de personas o de agenda.

| Capacidad | Tipo | Brecha | Quién la presta |
|---|---|---|---|
| Sumar dedicaciones y marcar lo que pasa del 100 % | Datos y de agentes | Hasta mayo eran planillas; falta enlazar el registro con la nómina | T01 y T09 |
| Saber quién sabe hacer qué | Datos | La matriz de habilidades cubre 70 de las 124 personas con rol (56 %) | T02 (Julia Herrera) |
| Comparar pedidos con la contribución por dólar | Humana y de datos | Hay modelos de I02, G03 e I01; faltan los de los sistemas de costos | Berenice Aguilar con T01 |
| Revisión a 90 días independiente del dueño | Humana y de agentes | Hasta septiembre, una sola analista evaluaba nueve sistemas | T01 (equipo de evaluación) |

## Roles: una dueña, un núcleo de cinco y tres agentes

El **dueño del resultado** (*outcome owner*) es una persona: **Amalia Cortés**. Preside el comité, pero no decide sola los pedidos de S01 (la regla de abstención, abajo). Los FTE del sistema suman 1,45, unos US$8.700 al mes de personas que ya están en la nómina.

| Rol | Persona o agente | Dedicación a D03 | Nota |
|---|---|---|---|
| Dueña del resultado | Amalia Cortés, CFO | 20 % | Preside el comité |
| Disponibilidad presupuestaria | Esther Campos, contralora y tesorera (T10) | 10 % | Entrega la caja; preside si el pedido es de S01 |
| Talento y habilidades | Julia Herrera, gerente de personas (T02) | 10 % | Mantiene la matriz de habilidades |
| Contratos de resultados | Alicia Ferrán, D02 | 5 % | Compara el pedido con el contrato |
| Analista de capacidad | Berenice Aguilar (nuevo rol, antes en planificación financiera) | 100 % | Mapa de carga y registro |
| Agente observador | `ag-d03-capacidad` | Continuo | Suma cada noche; solo lee |
| Agente analista | `ag-d03-analista` | Por pedido | Calcula escenarios; propone |
| Agente evaluador | `ag-d03-evaluador` | Cada 90 días | Compara logrado y prometido |

Los gerentes funcionales **siguen existiendo**: Víctor Montoya sigue siendo el jefe de Carlos Medina y cuida su oficio; D03 solo le exige que la suma cierre. **Carlos Medina**, el caso de la doble estructura, dedica el 10 % a su comunidad profesional (*chapter*, *community of practice*), el 60 % a G01 y el 30 % a I02, con una ventana protegida los martes y jueves de 8:00 a 14:00.

## Interfaces: lo que recibe y lo que entrega

Las **interfaces** (*interfaces*) y su **contrato de interfaz** (*interface contract*) son exactamente las del registro: dos de entrada y dos de salida.

| Relación | Con | Tipo | Qué fluye | Contrato |
|---|---|---|---|---|
| R057 | T10 → D03 | Habilitación | Disponibilidad presupuestaria | `CI-R057`: caja y presupuesto libre por línea el día 3 hábil y proyección a 90 días cada trimestre |
| R060 | D01 → D03 | Gobierno | Prioridades estratégicas | `CI-R060`: lista ordenada de prioridades al inicio de cada trimestre; los cambios de mitad de trimestre, por escrito |
| R065 | D03 → S02 | Gobierno | Recursos comprometidos | `CI-R065`: respuesta a un pedido en 10 días hábiles |
| R066 | D03 → S03 | Gobierno | Presupuesto operativo | `CI-R066`: presupuesto trimestral por línea de las nueve del OPEX, con ajustes aprobados el segundo lunes de cada mes |

El más exigente es `CI-R065`: S02 pide y D03 responde sí, no o «con condiciones» en 10 días hábiles; sin respuesta, el pedido sube a Amalia y se anota como incumplimiento. Entre mayo y diciembre, 30 de 32 pedidos se respondieron a tiempo; los dos tardíos eran de CAPEX de zona y esperaban una cifra de I06.

## Recursos: demanda, capacidad y presupuesto

D03 reparte tres cosas. La primera es el **tiempo de las personas**: a diciembre de 2027, 124 personas tienen un rol en algún sistema y dedican en total 38,6 FTE, el 31,1 % de ellas. A US$6.000 al mes por persona, son US$231.600 de tiempo ya pagado: no es costo nuevo, pero sí de oportunidad. La segunda es una **bolsa flexible de OPEX** de US$80.000 al mes (el 3,1 % de los US$2,592 millones de diciembre) para campañas, tramos y pilotos. La tercera es el CAPEX de planta: US$150.000 al mes de obras, más US$220 por alta; el piso propuesto por S00 es de US$112.500.

| Recurso | Disponible | Comprometido, dic. 2027 | Libre o recortable |
|---|---|---|---|
| Bolsa flexible de OPEX | US$80.000 al mes | US$65.367: ampliación de I02 US$50.667 (152.000 ÷ 3) y tramo de G03 US$14.700 | Libre: US$14.633 (18 %) |
| CAPEX de planta | US$150.000 al mes | US$150.000 en obras ya aprobadas | Libre: nada. Recortable hasta el piso: US$37.500 |
| Personas con rol | 124 | 38,6 FTE dedicados; nadie sobre 100 % | Sin margen: 5 personas entre 95 % y 100 % |

El **tramo de G03** son 100 altas al mes de Cuadrillas del Valle a US$147 de OPEX cada una (US$125 del contratista, con la mano de obra incluida, más US$22 de materiales): US$14.700. «Libre» es lo que se gasta sin romper una promesa; en el CAPEX no hay nada libre, y los US$37.500 son lo máximo que se podría recortar de obras aprobadas sin bajar del piso.

**Los Robles** (capítulo [27](https://aaramirez.github.io/telco-red-de-sistemas/27-i06-desarrollo-de-mercados.html)) muestra el límite: US$201.600 de CAPEX, recuperación en 46 meses contra un umbral de 48, y solo US$37.500 al mes recortables hasta el piso. Por eso la solicitud llega en el primer trimestre de 2028 y no antes (`DEC-I06-002`).

**El mapa de carga.** Es lo primero que mira el comité: la figura 4 muestra la carga de dos personas en dos fechas.

*Diagrama: **Dos personas, antes y después.** Cuatro barras sobre una línea de 100 %. Carlos Medina, en agosto de 2027: 10 % comunidad, 60 % G01, 30 % I02 y 10 % G02, un total de 110 %; después de `DEC-D03-004`, la comunidad pasa a cero durante tres meses y suma 100 %. Victoria Solís, medida en agosto de 2027: 100 % en I02 y 125 puntos repartidos en ocho sistemas de evaluación (I05, I06, I07, I08, G02, G03, G04 y S00), un total de 225 %; después de `DEC-D03-005`, esos 125 puntos pasan al equipo de evaluación de T01 y ella queda en 100 % en I02.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/50-d03-asignacion-de-recursos.html#50-diagrama-4))

Cada ola abre roles de golpe, y el comité encuentra sobrecargas al abrir:

| Comité | Personas con rol | Sobre 100 % al abrir | Sobre 100 % al cerrar el mes |
|---|---|---|---|
| Lunes 10 de mayo | 96 | 7 | 1 |
| Lunes 12 de julio | 104 | 3 | 0 |
| Lunes 9 de agosto | 112 | 5 | 1 |
| Lunes 13 de septiembre | 116 | 2 | 0 |
| Lunes 8 de noviembre | 121 | 5 | 0 |
| Lunes 13 de diciembre | 124 | 2 | 0 |

En agosto queda una persona sobre el 100 %, Victoria Solís (225 %), hasta que el comité del 13 de septiembre pasa sus 125 puntos al equipo de evaluación.

> **Laboratorio interactivo: La sobreasignación**
>
> Reparte el tiempo de tres personas de red (Carlos Medina, Noelia y Rodrigo) entre G01, I02 y G02 y mira quién pasa del 100 %. Parte de «Plan de enero de 2027», pasa a «Agosto de 2027: G02 pide a Carlos» y prueba las dos salidas que D03 tiene: pausar la comunidad por tres meses o bajar otro sistema. Después carga «Prueba: dos pedidos a la vez» (un ejercicio que no ocurrió: otro pedido cae sobre Rodrigo) y mira cuántas horas extra esconde cada punto de más.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/50-d03-asignacion-de-recursos.html#50-lab-1

### Práctica (en la terminal): Suma la carga de las personas y compara los pedidos

Un script de Python (solo la biblioteca estándar, sin `pip`) con dos cuentas: la carga de tres personas y los meses que tarda en recuperarse cada pedido del comité. Guárdalo como `carga.py`.

```
# Parte 1: la carga de tres personas (porcentaje de su tiempo)
personas = {
    "Carlos Medina (agosto)": {"comunidad": 10, "G01": 60, "I02": 30, "G02": 10},
    "Victoria Solis (agosto)": {"I02": 100, "I05": 20, "I06": 15, "I07": 20, "I08": 20,
                                "G02": 10, "G03": 10, "G04": 20, "S00": 10},
    "Analista del equipo (desde septiembre)": {"evaluacion": 42, "T01": 43},
}
for nombre, plan in personas.items():
    total = sum(plan.values())
    estado = "SOBRE 100 %" if total > 100 else ("amarillo" if total >= 95 else "ok")
    horas = max(0, total - 100) * 1.6          # 1 punto = 1,6 horas de 160 al mes
    print(f"{nombre:40} {total:4} %  {estado:11} horas de mas al mes: {horas:5.1f}")

# Parte 2: en cuantos meses se recupera cada pedido
# (OPEX del mes + CAPEX de las altas) / (clientes nuevos x 22)
CONTRIBUCION = 22
CAPEX_PROPIO = 220       # ONT 60 + acometida 35 + 125 de mano de obra capitalizada
CAPEX_CONTRATISTA = 95   # ONT 60 + acometida 35: los 125 de mano de obra ya van en lo que cobra el contratista
pedidos = [
    # nombre, OPEX del mes, altas del mes, CAPEX por alta, clientes retenidos o nuevos al mes
    ("I02 ampliar (prometido)", 50667, 0, 0, 224),
    ("I02 ampliar (real, US$231 por baja)", 50667, 0, 0, 50667 / 231),
    ("G03 tramo de 100 altas (US$147 cada una)", 14700, 100, CAPEX_CONTRATISTA, 100),
    ("I01 campana extra (prometido)", 18000, 120, CAPEX_PROPIO, 120),
    ("I01 campana extra (real)", 18000, 26, CAPEX_PROPIO, 26),
]
print()
print(f"{'pedido':42} {'costo mes':>10} {'clientes':>9} {'meses':>6}")
for nombre, gasto, altas, capex, clientes in pedidos:
    costo = gasto + altas * capex
    meses = costo / (clientes * CONTRIBUCION)
    print(f"{nombre:42} {costo:10,.0f} {clientes:9.1f} {meses:6.1f}")
```

```
# Windows
python carga.py

# macOS y Linux
python3 carga.py
```

1. Carlos pasa por 10 puntos (16 horas al mes) y Victoria por 125 (200 horas).
2. Borra la clave `"G02"` de Carlos y vuelve a correr.
3. Cambia los dos `26` de la última fila por `120`, como si la agenda hubiera tenido cupos.
4. Cambia `CAPEX_CONTRATISTA` a `220` (contar dos veces los 125) y mira el tramo de G03.

**Qué observar:** los pedidos prometen entre 10,3 y 16,8 meses. Dos cumplen (10,5 y 11,0). La campaña real no: con 26 altas en lugar de 120, la recuperación sube a 41,5 meses, porque dependía de un cupo que no estaba. El tramo de G03 da 11,0 porque sus 125 de mano de obra ya están en el gasto del contratista; contados otra vez, serían 16,7. Y la sobrecarga de Victoria se arregla repartiendo 125 puntos entre tres analistas, que quedan en 85 %.

## Decisiones y autonomía: quién decide qué

La **autonomía acotada** (*bounded autonomy*) reparte las decisiones en cuatro niveles; un agente nunca cambia sus límites ni decide algo irreversible sin aprobación humana.

| Nivel | Quién | Decide |
|---|---|---|
| 1 Automático | `ag-d03-capacidad` | Sumar dedicaciones, marcar rojo o amarillo, avisar al dueño y a la persona; dejar registro |
| 2 Operativo | Berenice Aguilar | Ordenar la agenda, pedir a un dueño que complete la contribución prometida, aceptar ajustes de menos del 5 % |
| 3 Dueña | Amalia Cortés | Aprobar o rechazar un pedido de hasta US$20.000 o 0,25 FTE entre comités; liberar una asignación con menos del 50 % a 90 días |
| 4 Gobierno | Comité de recursos, D01 y D04 | El comité, más de US$20.000, pasar de 0,25 FTE o romper una ventana; D01, prioridades o pisos; D04, quién va primero si el total alcanza |

Un agente **no** mueve personas, no rompe una ventana protegida ni toca la bolsa: `ag-d03-capacidad` lee el registro y escribe solo alertas.

La regla de **abstención** nace en diciembre. Amalia es dueña de S01 y preside D03; cuando S01 pide recursos (un analista de conciliación, por ejemplo) decidiría su propio pedido. Desde el 13 de diciembre, en ese caso preside Esther Campos y Amalia no vota.

| ID | Fecha | Decisión |
|---|---|---|
| `DEC-D03-001` | Lunes 10 de mayo de 2027 | Reglas del comité: segundo lunes a las 14:00; ningún pedido sin suma de 100 % o menos, contribución prometida y revisión a 90 días. Ese día se aprobaron US$18.000 al mes de campañas extra de I01 por tres meses, con la promesa de 120 altas al mes |
| `DEC-D03-002` | Lunes 10 de mayo de 2027 | Aprobar US$152.000 por oleada de 90 días para I02 en las ocho centrales (con el 5 % de control permanente de `DEC-I02-002`) y un costo máximo de US$252 por baja evitada |
| `DEC-D03-003` | Lunes 9 de agosto de 2027 | Retirar las campañas extra (rindieron el 22 %) y destinar US$14.700 al mes a un tramo de 100 altas de Cuadrillas del Valle (US$147 cada una); los US$3.300 restantes vuelven a la bolsa |
| `DEC-D03-004` | Lunes 9 de agosto de 2027 | Pausar por tres meses el 10 % de comunidad de Carlos Medina para cubrir el 10 % de G02, con acuerdo de Víctor Montoya |
| `DEC-D03-005` | Lunes 13 de septiembre de 2027 | Asignar los 125 puntos de evaluación de ocho sistemas al equipo que T01 crea ese día con `DEC-T01-003`: Teodoro Bravo, Rocío Mena y un tercer analista, cada uno con 42 % de evaluación y 43 % de T01, 85 % en total. Victoria Solís queda al 100 % en I02 |
| `DEC-D03-006` | Lunes 13 de diciembre de 2027 | Quien preside se abstiene cuando el pedido es de su propio sistema; preside Esther Campos |
| `DEC-D03-007` | Pendiente | Presupuesto de 2028: G03 a 3.000 altas (`DEC-G03-005`, 60 técnicos) y CAPEX de Los Robles |

## Observabilidad: lo que se mide y qué alerta lleva a qué decisión

La **observabilidad** (*observability*) de D03 se apoya en cinco indicadores. Uno es **rezagado** (*lagging indicator*, mide el resultado ya ocurrido); los demás son **adelantados** (*leading indicator*, avisan antes).

| Indicador | Tipo | Fórmula | Fuente | Frecuencia | Base | Dic. 2027 |
|---|---|---|---|---|---|---|
| `KPI.D03.RETORNO_CUMPLIDO_90D` | Rezagado | Asignaciones con 80 % o más de lo prometido ÷ revisadas | Registro ESM y sistema receptor | Mensual | s/d | 75 % (9 de 12) |
| `KPI.D03.PERSONAS_SOBRE_100` | Adelantado | Personas con suma de dedicaciones mayor de 100 % | Registro de dedicaciones | Diaria | 7 (10 de mayo) | 0 |
| `KPI.D03.PEDIDOS_RESPONDIDOS_10D` | Adelantado | Pedidos respondidos en 10 días hábiles ÷ pedidos | Registro de decisiones | Semanal | s/d | 93,8 % (30 de 32) |
| `KPI.D03.CARGA_A_SISTEMAS` | Adelantado | FTE dedicados a sistemas ÷ FTE de las personas con rol | Registro de dedicaciones y nómina | Mensual | s/d | 31,1 % |
| `KPI.D03.LIBERADO_A_90D` | Adelantado | Asignaciones liberadas por rendir menos del 50 % ÷ revisadas | Registro ESM | Mensual | s/d | 8,3 % (1 de 12) |

Las alertas terminan en una decisión:

| Alerta | Umbral | Responsable | Decisión |
|---|---|---|---|
| Persona sobre 100 % | Cualquiera | Berenice Aguilar | Plazo de 5 días hábiles: el comité decide cuál sistema cede, o recorta el pedido |
| Persona entre 95 % y 100 % | Dos semanas seguidas | Dueño del sistema | Aceptar el riesgo por escrito o pedir un suplente |
| Pedido sin respuesta | 8 días hábiles | Amalia Cortés | Responder o explicar el aplazamiento |
| Asignación con menos del 50 % a 90 días | Una vez | Amalia Cortés | Liberar y reasignar |

Si falta una dedicación, el mapa muestra «sin medir», no verde.

## Evaluación: cómo se prueba que una asignación funcionó

La evaluación mide el efecto **incremental**: qué habría pasado sin esa asignación. La mejor prueba es un **grupo de control** (*control group*). Tres de las doce asignaciones revisadas a 90 días:

| Asignación | Lo prometido | Lo real | Cómo se comparó | Resultado |
|---|---|---|---|---|
| Ampliar I02 a ocho centrales (10 de mayo, US$152.000 por oleada) | US$226 por baja evitada, bajo el límite de US$252 | US$231, una eficiencia del 97,8 % de lo prometido | Con el 5 % de control permanente | Cumplió |
| Tramos de G03: un técnico más cada mes hasta agosto (`DEC-G03-004`) | 45 a 48 técnicos en agosto | 48 | Contra la capacidad publicada | Cumplió |
| Campañas extra de I01, US$18.000 al mes de mayo a julio | 120 altas al mes | 26, el 22 % | Centrales con campaña (Centro, Norte, Sur y Puerto) contra Este, Oeste, Lago y Valle | Liberada |

La campaña extra es el caso de estudio de D03. Los US$18.000 al mes compraron pedidos, pero la agenda de G03 (2.100 de capacidad publicada en mayo) no los absorbió: la lista de espera creció unos 321 pedidos. Con US$220 de CAPEX por alta, la campaña prometía recuperarse en 16,8 meses y rindió 41,5. El laboratorio 2 lo reproduce.

**Limitaciones.** Las centrales con campaña eran las más grandes, y los tramos de G03 se mezclan con el aprendizaje del contratista. De las otras nueve, siete cumplieron y dos quedaron entre 50 % y 80 %: 9 cumplieron (75 %), 2 parciales y 1 liberada.

> **Laboratorio interactivo: Reasignar con evidencia**
>
> Reparte una porción de US$50.000 al mes entre cuadrillas del contratista (G03), campañas (I01) y retención (I02), y mira cuántas altas y bajas evitadas se logran, el MRR a doce meses y el **EBITDA** (*Earnings Before Interest, Taxes, Depreciation and Amortization*, resultado antes de intereses, impuestos, depreciación y amortización) del mes 12. Parte de «Mayo de 2027» con US$18.000 en campañas (el pedido que se aprobó) y mira cuánto dinero no compra nada. Después cambia a «Diciembre de 2027», cuando la fila de pedidos es corta, y compara.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/50-d03-asignacion-de-recursos.html#50-lab-2

## Aprendizaje y gobierno: qué cambia cuando se aprende

El **aprendizaje** debe cambiar algo. `APR-D03-001`: el dinero para generar demanda no compra clientes si la agenda de instalación está llena; la restricción manda el orden de los pedidos, y por eso `DEC-D03-003` puso primero a G03. `APR-D03-002`: la sobrecarga aparece cuando una ola abre roles de golpe; un rol no entra al registro hasta que D03 sume. `APR-D03-003`: un nombre repetido en nueve filas es una señal de capacidad que falta; la solución fue un equipo, no pedir más a la persona. La evidencia pasa a T08 ([capítulo 45](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html)).

El **gobierno** es de Amalia: comité mensual, alertas nocturnas y revisión trimestral con D05. Los cambios se versionan: `CR-D03 v1` pasa a `v2` cuando se apruebe la meta de 2028. Dos preguntas para D05 (capítulo [52](https://aaramirez.github.io/telco-red-de-sistemas/52-d05-evaluacion-y-adaptacion.html)): si la dueña de S01 debe presidir también D03, aun con la abstención, y si D03 debe dividirse en un sistema de dinero y uno de personas.

## Cómo se implementa, paso a paso

D03 está en la **ola 2** (mayo a julio de 2027, junto con I01 y G03) y cerró hasta la etapa 5.

| Etapa | Qué se hace | Quién | Plazo | Criterio de cierre |
|---|---|---|---|---|
| 1 Definir | Dueña, línea base (96 personas, 7 sobre 100 %) y contrato | Alberto Lugo, Amalia, Alicia Ferrán | 4 semanas | Contrato firmado, meta propuesta |
| 2 Modelar | Medir la carga, modelo causal y restricción de G03 | Amalia, Berenice, Lorenzo Gil | 6 semanas | Seis factores; mapa de carga |
| 3 Diseñar | Cuatro intervenciones, comité, cuatro contratos de interfaz | Amalia, Esther Campos, cada dueño vecino | 8 semanas | Modelo operativo y contratos aprobados |
| 4 Instrumentar | Carga nocturna, agente en **modo sombra** (*shadow mode*: calcula y avisa, pero no actúa), alertas | T01, Iván Carrasco | 6 a 9 semanas | Alertas conciliadas con decisión |
| 5 Implementar | Primer comité, agente recomendando, registro de asignaciones | Amalia, Berenice, Alicia Ferrán | 8 semanas | Operativo, con reversión escrita |
| 6 Validar | Revisar a 90 días las asignaciones; comprobar los límites | Berenice, Rocío Mena | 6 semanas | Efecto probado y límites respetados |
| 7 Operar | Cadencia mensual, alerta nocturna; tres meses sin sobrecarga | Amalia y su núcleo | Continuo | Cadencia estable |
| 8 Evolucionar | Evidencia a T08, reglas nuevas, revisión con D05 | Amalia, Silvana Ocampo | Trimestral | Mejoras versionadas |

**Estado en diciembre de 2027.** Las etapas 1 a 5 están cerradas. En la 6, se hicieron las 12 revisiones a 90 días y 9 cumplieron (75 %); falta probar el detector con una ola completa (la ola 4 termina en marzo de 2028) y revisar el equipo de evaluación creado el 13 de septiembre, que cumplió 90 días hacia el 12 de diciembre de 2027: su revisión queda para el comité del 10 de enero de 2028. La etapa 7 empieza cuando tres meses seguidos cierren sin personas sobre el 100 %.

> **Laboratorio interactivo: La lista de implantación de D03**
>
> Marca los pasos cumplidos de las ocho etapas y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Carga «Diciembre de 2027» para ver el estado del caso: cinco etapas cerradas y la sexta a medias.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/50-d03-asignacion-de-recursos.html#50-lab-3

## La tecnología que lo sostiene

Dónde vive cada pieza de D03 (marcas solo como ejemplos públicos del mercado, a diciembre de 2026):

- **Registro ESM**: dedicaciones, asignaciones, `CR-D03` y decisiones. Plataforma: capítulo [55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html).
- **ERP** (*Enterprise Resource Planning*, sistema de gestión de la empresa; SAP S/4HANA, Oracle NetSuite, Odoo): presupuesto, caja y centros de costo, de donde T10 saca la disponibilidad (R057).
- **Matriz de habilidades** de T02 (una hoja compartida o el módulo de personas del ERP): quién sabe hacer qué; la dedicación a sistemas **no** se mide con registro de actividad de las personas.
- **Plataforma de datos** (PostgreSQL, dbt, Apache Airflow) y **BI** (*Business Intelligence*, tableros de análisis; Metabase, Power BI): el mapa de carga y la tabla de pedidos.
- **Plataforma de agentes** (LangGraph o Strands Agents, con registro de cada llamada): `ag-d03-capacidad`, `ag-d03-analista` y `ag-d03-evaluador`.

El software de un telco, **BSS** (*Business Support Systems*, apoyo al negocio), **OSS** (*Operations Support Systems*, apoyo a la operación) y **CRM** (*Customer Relationship Management*, gestión de clientes), se explica en [«Arquitectura de los sistemas de un telco»](https://aaramirez.github.io/arquitectura-de-sistemas-telco/).

## Traspaso: decisiones, pendientes y solicitudes

El expediente completo se descarga en Markdown con el enlace de la página.

**Decisiones tomadas:** `DEC-D03-001` a `DEC-D03-006`.

**Pendientes:**

- `DEC-D03-007`: presupuesto de 2028; G03 a 3.000 altas (`DEC-G03-005`, 60 técnicos) y CAPEX de Los Robles (US$201.600), en el comité del lunes 10 de enero de 2028.
- Revisar el equipo de evaluación de T01, que cumplió 90 días hacia el 12 de diciembre de 2027, en el comité del lunes 10 de enero de 2028.
- Probar el detector con la ola 4 completa (marzo de 2028).
- Una meta para 2028: el 75 % de hoy se cumple con poco margen.

**Supuestos a revisar:** US$6.000 por persona al mes; 160 horas al mes; US$22 de contribución por cliente; que el cliente sigue pagando mientras se recupera el costo; que la ventana de Carlos protege más de lo que cuesta.

**Solicitudes:** a T10, la proyección de caja a 90 días; a T02, la matriz de habilidades de las 54 personas que faltan; a T01, el mapa de carga enlazado con la nómina; a D01 y D02, relaciones de gobierno de D03 hacia I01, I02 y G03; a D05, la doble función de Amalia y si D03 debe dividirse.

La idea clave: **repartir bien es sumar antes de dar: nadie pasa del 100 %, cada pedido se compara con la misma vara y a los 90 días se mira si cumplió.**

### Pruébate

- **¿Por qué el comité aprobó la campaña de I01 y por qué rindió el 22 %?**
  Respuesta: Prometía recuperarse en 16,8 meses con 120 altas al mes, cerca de los 16 de una alta normal (capítulo 20). No rindió porque la agenda de G03 estaba llena: los pedidos esperaron y solo se activaron 26, en centrales con cupos libres.
- **En agosto, Carlos sumaba 110 % y Victoria 225 %. ¿Cuál fue el remedio de cada uno?**
  Respuesta: Carlos cedió algo, la comunidad, por tres meses, para cubrir el pedido nuevo. Para Victoria, la evaluación pasó a un equipo de tres analistas de T01 (`DEC-D03-005`, 13 de septiembre), porque una persona hacía el trabajo de más de dos.
- **¿Cuál es la diferencia entre lo que decide D03 y lo que decide D04?**
  Respuesta: Si el total alcanza y solo hay que ordenar, es prioridad y lo decide D04; si el total no alcanza, es capacidad y lo decide D03.
- **¿Por qué Amalia se abstiene cuando el pedido es de S01?**
  Respuesta: Porque decidiría su propio pedido; preside Esther Campos.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es la **ley de Little** y cómo explica que la lista de espera crezca cuando se compra demanda sin sumar capacidad?
   Pista: busca «Little's law».
2. ¿Con qué reglas contables puede una empresa capitalizar la mano de obra de instalación, y qué cambia en su EBITDA si la carga como gasto?
   Pista: busca «capitalized labor IAS 16».
3. ¿Qué es el **período de recuperación** (*payback*) y qué no ve de lo que pasa después de recuperarse?
   Pista: busca «payback period».

### Para saber más

- [Theory of constraints](https://en.wikipedia.org/wiki/Theory_of_constraints) · artículo
- [Little's law](https://en.wikipedia.org/wiki/Little%27s_law) · artículo
- [Resource allocation](https://en.wikipedia.org/wiki/Resource_allocation) · artículo
- [Payback period](https://en.wikipedia.org/wiki/Payback_period) · artículo
- [Gestión por resultados con IA](https://aaramirez.github.io/gestion-por-resultados/) · curso
