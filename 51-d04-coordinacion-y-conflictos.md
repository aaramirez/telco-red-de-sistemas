---
titulo: "D04 Coordinación y Resolución de Conflictos"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 51 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/51-d04-coordinacion-y-conflictos.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# D04 Coordinación y Resolución de Conflictos

*Todos los lunes a las 9:00, Osvaldo Reyes abre una reunión de 30 minutos con una sola regla: cada caso sale con una decisión, un dueño y una fecha. El lunes 20 de septiembre de 2027 hubo dos pedidos para las mismas 40 jornadas de cuadrilla de Fibra Ejemplo: instalar 160 altas o reparar a 120 clientes con fallas. Este expediente cuenta cómo funciona esa reunión, qué conflicto decide cada sistema, cómo se escala una excepción y qué falta. Harás dos laboratorios, una lista de implantación y una práctica de Python con la cuenta del arbitraje.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/51-d04-coordinacion-y-conflictos.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

Todo este expediente describe a **Fibra Ejemplo**, un operador ficticio de fibra al hogar (FTTH, *Fiber To The Home*): sus cifras son ilustrativas y la historia ocurre entre enero de 2027 y marzo de 2028. Este capítulo es un expediente que se descarga en Markdown. El modelo de 35 sistemas, la ficha de 12 componentes, los 13 documentos y las 8 etapas son una propuesta de este caso, no una norma; las explican los capítulos [9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html), [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) y [11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html), y cómo leer un expediente, el [17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html).

Entre octubre y diciembre de 2026, antes de que existiera este sistema, hubo 14 bloqueos entre áreas. Se cerraron cinco en siete días o menos, el 36 %, y la mediana fue de 13 días. No eran bloqueos raros: era instalación esperando una orden, red esperando un permiso, atención esperando una respuesta. Lo raro era que cada uno se resolvía por una llamada al jefe del jefe, y nadie sabía cuántos había. D04 empezó como una reunión de piloto el lunes 8 de febrero de 2027 y es hoy el sistema que decide cuando dos sistemas piden lo mismo.

## La idea con una analogía, y qué no es este sistema

> **Imagínalo así.** Un aeropuerto tiene una torre de control. Los pilotos no negocian entre sí quién aterriza primero ni discuten con la pista; cada uno tiene su plan de vuelo y sus reglas, y la torre solo interviene cuando dos planes chocan: dos aviones para la misma pista a la misma hora. Decide en segundos, anota el orden, y si la pista no alcanza para los dos, avisa a la dirección del aeropuerto que hacen falta más. La torre no vuela los aviones, no diseña los vuelos y no arregla la pista.

D04 es esa torre. Es un **sistema orientado a resultados** (*outcome-oriented system*): tiene un **resultado** (*outcome*) propio, un dueño y un **ciclo cerrado** (*closed loop*: se mide, se decide, se actúa y se vuelve a medir); el capítulo [6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html) da la prueba completa. Su resultado es que cada conflicto entre sistemas se cierre pronto y con una decisión clara. Por eso D04 **no es**:

- **un comité más**: la reunión de los lunes dura 30 minutos, con agenda cerrada el viernes a las 15:00; lo que se puede acordar entre dos dueños no llega;
- **el jefe de los sistemas**: Osvaldo Reyes es el director de operaciones (COO, *Chief Operating Officer*), pero los dueños deciden dentro de su sistema; D04 decide solo entre sistemas;
- **una instancia de apelación para todo**: si el conflicto rompe un piso o cambia la estrategia, no se decide en D04 sino en D01;
- **el árbitro de la capacidad**: si el total de lo disponible no alcanza para nadie, el problema no es de orden, es de recursos, y lo trata D03 (capítulo [50](https://aaramirez.github.io/telco-red-de-sistemas/50-d03-asignacion-de-recursos.html)).

Dos antecedentes públicos. El **Modelo de Sistema Viable** (*Viable System Model*) de Stafford Beer le llama «sistema 2» a la función que amortigua las oscilaciones entre unidades que comparten recursos, sin mandarlas ([Viable system model](https://en.wikipedia.org/wiki/Viable_system_model)). Y la **ley de Conway** (1968) dice que una organización produce diseños que copian su estructura de comunicación: si dos áreas solo se hablan por jefes, sus sistemas chocarán en los mismos puntos ([Ley de Conway](https://en.wikipedia.org/wiki/Conway%27s_law)).

## Ficha ejecutiva: lo esencial en una página

| Campo | Contenido |
|---|---|
| Propósito | Resolver conflictos entre sistemas y coordinar las dependencias entre ellos |
| Dueño del resultado | Osvaldo Reyes, COO; preside la reunión de los lunes a las 9:00 |
| Resultado | Conflictos entre sistemas cerrados con una decisión, en pocos días |
| Línea base | 14 bloqueos de octubre a diciembre de 2026, 5 cerrados en 7 días (36 %), mediana de 13 días (reconstruida de correos y chats) |
| Brecha | De 36 % a 90 % |
| Meta | 90 % cerrados en 7 días o menos y ninguno abierto más de 14 |
| Decisión pendiente | `DEC-D04-005`: registro de excepciones en el registro **ESM** (*Enterprise System Management*, gestión de sistemas empresariales) y revisión de los casos donde Osvaldo tiene conflicto de interés |
| Límites | Ningún conflicto cambia la estrategia sin D01; ningún piso se compensa con otro; reaperturas por debajo del 5 % |
| Estado en dic. 2027 | Etapa 5 cerrada (operativo); la 6 (validar) está pendiente |

## Identidad y límites: lo que se decide el lunes y lo que no

D04 existe para que un choque entre dos sistemas no espere ni se resuelva por quien levanta más la voz. Lo que queda **dentro**:

- la reunión de los lunes a las 9:00, con la agenda armada de las dependencias registradas hasta el viernes a las 15:00;
- la regla que separa tres tipos de conflicto;
- la escalera de **escalamiento** (*escalation*: subir un caso al nivel que puede decidirlo) y el registro de excepciones;
- el calendario único de ventanas de mantenimiento y campañas.

Queda **fuera**: cumplir cada contrato (eso es de los dos dueños), cambiar las metas (D02), asignar capacidad nueva (D03) y fijar la estrategia (D01).

La clave es saber qué tipo de conflicto es. Hay tres, y cada uno tiene su puerta:

| Tipo | Señal | Quién decide |
|---|---|---|
| **Prioridad**: hay capacidad, pero dos quieren usarla | El total alcanza para los dos, no a la vez | D04, en la reunión |
| **Capacidad**: no hay suficiente en total | Aunque se ordene, alguien queda sin | D03, en el comité de recursos |
| **Estrategia o piso**: la decisión rompe un límite o cambia el rumbo | Una opción rompe un piso de S00 o cambia una meta | D01 |

*Diagrama: **Los vecinos de D04.** El sistema está al centro. A la izquierda, lo que recibe: las reglas de coordinación que recomienda D05 (R077, gobierno, negro). A la derecha, lo que entrega: decisiones de prioridad a I01 (R067), a I02 (R068) y a G01 (R069), las tres de gobierno. La etiqueta de cada flecha es el identificador de la relación en el registro.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/51-d04-coordinacion-y-conflictos.html#51-diagrama-1))

El registro tiene un hueco: D04 solo entrega a I01, I02 y G01. Un conflicto de G03 o de G04 llega igual, pero porque el dueño lo registra; no hay una relación de gobierno hacia ellos. Es una solicitud del traspaso.

## Contrato de resultados: el indicador principal

El **contrato de resultados** (*outcome contract*) de D04, `CR-D04 v1`, se firmó el lunes 3 de mayo de 2027, tres meses después de la primera reunión de piloto. Su indicador principal es un **KPI** (*Key Performance Indicator*, indicador clave de desempeño).

| Campo | `KPI.D04.CERRADOS_7D` |
|---|---|
| Fórmula | Conflictos cerrados con decisión en 7 días corridos o menos, dividido entre los conflictos registrados en el periodo |
| Universo | Conflictos entre dos o más sistemas que llegaron a la reunión de los lunes |
| Fuente | Registro de conflictos de D04 (agenda, decisión, fecha de cierre), conciliado con el registro ESM |
| **Línea base** (*baseline*) | 36 % (5 de 14) de octubre a diciembre de 2026; mediana de 13 días. Reconstruida a mano; es menos fiable que las lecturas de 2027 |
| **Meta** (*target*) | 90 % y ninguno abierto más de 14 días; propuesta de Osvaldo y Alicia Ferrán (D02) |
| Umbral de alerta | Menos del 75 % en un mes |
| **Límites** (*guardrails*) | Reaperturas por debajo del 5 %; ninguna decisión que rompa un piso de S00; calendario único de ventanas respetado |

Resultado de 2027, de febrero a diciembre, 47 lunes: **63 conflictos**; 57 cerrados en 7 días o menos (**90,5 %**), 4 entre 8 y 14 días y **2 abiertos más de 14 días**. La meta del 90 % se cumple; la de «ninguno abierto más de 14 días» no. Los dos casos viejos merecen nombre. El primero es `DEC-D01-001`: la definición del **MRR** (*Monthly Recurring Revenue*, ingreso recurrente mensual) contra el ingreso reconocido, abierto desde el 18 de enero de 2027, antes de la primera reunión, y subido a D01 con una regla provisional; lleva casi once meses. El segundo es la enmienda de las horas de la cola de retención con Contacto Uno, el proveedor de G04, abierta 22 días, porque el proveedor necesita cambiar sus turnos y su contrato.

Por origen (distinto del tipo de decisión, que dice quién decide), los 63 se reparten en cinco categorías: capacidad de cuadrillas, 18; **SLA** (*Service Level Agreement*, acuerdo de nivel de servicio) incumplido, 17; ventanas, 14; definiciones de dato o de meta, 8; otros, 6.

## Modelo causal: qué hace que un conflicto se cierre pronto

El **modelo causal** (*causal model*) dice qué factores hacen que un conflicto se cierre pronto; cada uno es una **palanca** (*lever*) o una condición del entorno. Uno de ellos es el **contrato de interfaz** (*interface contract*): lo que un sistema se compromete a entregar a otro, con plazo y medición.

*Diagrama: **El modelo causal de D04.** A la izquierda, seis factores; a la derecha, los conflictos cerrados en 7 días. Verde (+): contratos de interfaz con plazo y medición, la agenda cerrada el viernes y la regla de tipos. Naranja (−): casos sin dueño en un extremo, capacidad total insuficiente y decisiones sin dueño, horizonte e indicador. Cada caja trae signo, rezago y grado de control.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/51-d04-coordinacion-y-conflictos.html#51-diagrama-2))

| Factor | Signo sobre los cerrados en 7 días | Rezago | Control | Evidencia |
|---|---|---|---|---|
| Contratos de interfaz con plazo y medición | + | 1 a 2 meses (firmar y medir) | Directo | 58 de 77 relaciones con contrato vigente |
| Agenda cerrada el viernes a las 15:00 | + | Inmediato | Directo | Caso nuevo registrado después del viernes pasa al lunes siguiente |
| Regla de tipos (prioridad, capacidad, estrategia) | + | Inmediato | Directo | Seis de los 8 casos de definiciones se cerraron en la reunión; dos subieron a D01 o a D02 |
| Casos sin dueño en un extremo | − | Semanas | Influenciable | Ocho de los 63 llegaron con un solo dueño presente |
| Capacidad total insuficiente | − | 1 a 3 meses | Externo | De los 18 conflictos de cuadrillas, 11 eran de capacidad y fueron a D03 |
| Decisión sin dueño, horizonte e indicador | − | 2 a 6 semanas | Directo | Hipótesis: sin esos campos, el caso se reabre; las tres reaperturas de 2027 los tenían incompletos |

Una hipótesis sin probar, dicha como tal: que reunirse todos los lunes reduce la cantidad de bloqueos a largo plazo; hoy solo se mide la velocidad de cierre. Y un riesgo conocido: un D04 demasiado eficaz puede hacer que los dueños dejen de ponerse de acuerdo entre ellos. Por eso se mide cuántas tensiones se resuelven antes del lunes.

## Intervenciones y modo de operación: cuatro palancas

Una **intervención** (*intervention*) es una acción deliberada, con disparador, costo, efecto esperado y forma de revertirla.

| ID | Intervención | Disparador | Costo | Efecto esperado | Criterio de reversión |
|---|---|---|---|---|---|
| `INT-D04-01` | **Reunión de los lunes**: agenda por dependencias registradas, 30 minutos | Viernes 15:00 | 0,75 **FTE** (*full-time equivalent*, equivalente de tiempo completo) del sistema | Cerrar en 7 días | Si en un trimestre más de 7 casos de cada 10 llegan a la reunión sin intentarse entre dueños, revisar |
| `INT-D04-02` | **Clasificar y derivar** el conflicto por tipo | Un caso en la agenda | Diez minutos por caso | Que cada uno vaya a la puerta correcta | Si más del 20 % de los derivados regresa, revisar la regla |
| `INT-D04-03` | **Escalar** una excepción por la escalera de cuatro peldaños | Dos incumplimientos seguidos, o dos días sin acuerdo | Una hora de quien sube | Sin conflictos olvidados | Si se escala más de lo que se resuelve, subir el umbral |
| `INT-D04-04` | **Calendario único de ventanas** (`CI-R069`) | Cada ventana de mantenimiento o campaña | Coordinación de Dayana Pardo | Sin choques entre mantenimiento y campaña | Volver a ventanas por área si el calendario se atrasa más de una semana |

> **Laboratorio interactivo: El conflicto de cuadrillas**
>
> Dos pedidos para las mismas 40 jornadas: instalar 160 altas o reparar a 120 clientes con fallas. Prueba «Gana I01» y «Gana I02», después «Criterio de S00» (19 jornadas a reparar y 21 a instalar) y mira qué ve S02 en MRR y si el límite de 555 bajas se respeta. Luego agrega 10 jornadas del contratista y mira qué cambia.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/51-d04-coordinacion-y-conflictos.html#51-lab-1

*Diagrama: **El ciclo de la semana.** De viernes a viernes. Viernes a las 15:00, `ag-d04-observador` cierra la agenda con las dependencias registradas y los incumplimientos de la semana. El lunes a las 9:00, la reunión: cada caso sale con una decisión, un dueño y una fecha. El martes `ag-d04-analista` circula las decisiones y actualiza el registro. Cada semana el mismo agente revisa si hay decisiones por vencer, y `ag-d04-evaluador` verifica a los 30 días que la decisión funcionó. Una flecha punteada devuelve lo aprendido a las reglas.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/51-d04-coordinacion-y-conflictos.html#51-diagrama-3))

**Los modos de operación.** En modo normal, la reunión del lunes. En alerta (un conflicto que no puede esperar al lunes, como una ventana de mantenimiento que choca con un evento), Osvaldo decide por escrito en un día y lo presenta el lunes. En contingencia (un incidente mayor), la reunión se suspende y D04 coordina por el canal de incidentes; la reunión retoma el lunes con el listado de lo que se decidió sin ella.

## Capacidades: lo que D04 sabe hacer y lo que le falta

Una **capacidad** (*capability*) es algo que el sistema sabe hacer; no es la capacidad como cantidad disponible de cuadrillas o de personas.

| Capacidad | Tipo | Brecha | Quién la presta |
|---|---|---|---|
| Registrar dependencias entre sistemas y ver incumplimientos | Datos | Hasta mayo, correos y chats; falta que el registro lea el medidor de cada contrato | T01 y T09 |
| Clasificar un conflicto por tipo | Humana y de agentes | Una persona; `ag-d04-analista` propone, no decide | Dayana Pardo |
| Comparar opciones con el criterio de S00 | Humana y de datos | Hay una cuenta para cuadrillas; faltan las de otros recursos | S00 (Alberto Lugo) con T01 |
| Mantener el calendario único de ventanas | Humana | Una persona con el cuaderno; no hay aviso automático | Dayana Pardo |
| Verificar a los 30 días que la decisión funcionó | Datos y de agentes | Solo se verifican los casos que dejaron un indicador | T01 |

## Roles: un dueño, una coordinadora y tres agentes

El **dueño del resultado** (*outcome owner*) es una persona: **Osvaldo Reyes**. Los FTE del sistema suman 0,75, unos US$4.500 al mes de personas que ya están en la nómina; no hay costo nuevo.

| Rol | Persona o agente | Dedicación a D04 | Nota |
|---|---|---|---|
| Dueño del resultado | Osvaldo Reyes, COO | 15 % | Preside la reunión de los lunes |
| Coordinadora de sistemas | Dayana Pardo (nuevo rol, antes en planificación de operaciones) | 50 % | Agenda, registro y calendario único de ventanas |
| Contratos de resultados | Alicia Ferrán, D02 | 5 % | Da la lectura de contratos y metas |
| Arquitectura | Silvana Ocampo, D05 | 5 % | Recibe los patrones que se repiten |
| Agente observador | `ag-d04-observador` | Continuo | Arma la agenda, marca incumplimientos; solo lee |
| Agente analista | `ag-d04-analista` | Por caso | Clasifica, reúne los datos de cada lado y propone |
| Agente evaluador | `ag-d04-evaluador` | A los 30 días | Verifica que la decisión surtió efecto |

Un conflicto de interés, dicho sin rodeos: los dueños de G01, G02 y G03 dependen funcionalmente de Osvaldo, que además arbitra entre ellos. El supuesto del caso es que Alicia Ferrán revisa esas decisiones antes de que se registren; es parte de `DEC-D04-005`, que está pendiente.

## Interfaces: lo que recibe y lo que entrega

Las **interfaces** (*interfaces*) son las relaciones del registro; cada una lleva su contrato de interfaz.

| Relación | Con | Tipo | Qué fluye | Contrato |
|---|---|---|---|---|
| R077 | D05 → D04 | Gobierno | Reglas de coordinación recomendadas | `CI-R077`: cambios trimestrales; D04 los aplica en 30 días |
| R067 | D04 → I01 | Gobierno | Decisiones de prioridad | `CI-R067`: las dependencias registradas hasta el viernes a las 15:00 se deciden el lunes |
| R068 | D04 → I02 | Gobierno | Decisiones de prioridad | `CI-R068`: conflictos cerrados en 7 días |
| R069 | D04 → G01 | Gobierno | Ventanas de mantenimiento coordinadas | `CI-R069`: calendario único, aviso de 72 horas |

Los contratos de D04 son pocos y cortos. La excepción más importante es D05 → D04: es la **única relación del registro donde D05 manda**, y solo sobre las reglas de coordinación; por eso no es sugerencia sino plazo.

## Recursos: demanda, capacidad y presupuesto

D04 no gestiona dinero propio: cuesta 0,75 FTE de personas ya existentes (US$4.500 al mes) y herramientas dentro del Programa. Lo que sí mueve son recursos ajenos, y por eso necesita una regla. La del lunes 20 de septiembre es la más famosa.

**Lo que pasó el 20 de septiembre de 2027**, igual que en el capítulo [18](https://aaramirez.github.io/telco-red-de-sistemas/18-s00-generacion-de-valor.html). Había 40 jornadas de cuadrilla para la semana siguiente. I01 (Mariana Lozano) pedía instalar las 160 altas pendientes, que valían US$6.800 de MRR. G01 y I02 pedían reparar a 120 clientes con fallas recurrentes, de los cuales se iría uno de cada cinco, 24. El pronóstico de bajas de octubre era de 566 contra un máximo de 555. Instalar todo valía más en dinero, pero rompía el piso de clientes, y un piso es una compuerta: la opción que lo rompe no compite. Osvaldo aplicó el criterio de S00: 19 jornadas de reparación como mínimo (cada una evita 0,6 bajas) y 21 de instalación. Lo registró como `DEC-S00-002` en noviembre, cuando el registro ESM incorporó a S00. D04 **aplicó** la regla; no la inventó ni la reemitió.

D03 y D04 se tocan en un punto: si en esas semanas D03 hubiera tenido una bolsa libre para contratistas, el problema no habría sido de prioridad sino de capacidad. Por eso el laboratorio 1 incluye la casilla «D03 suma 10 jornadas del contratista» (US$125 por alta): con más jornadas, el caso deja de ser elegir y pasa a ser ampliar.

### Práctica (en la terminal): Calcula el arbitraje y la tasa de cierre en 7 días

Vas a escribir un script de Python (solo la biblioteca estándar, sin `pip`) con la cuenta del 20 de septiembre: cuántas jornadas de reparación hacen falta y qué ve S02 en cada reparto, con el **ARPU** (*Average Revenue Per User*, ingreso promedio por cliente) de US$42,79. Al final calcula la tasa de cierre en 7 días con una lista de duraciones inventada pero con el mismo resultado que el registro de 2027. Guarda el script como `arbitro.py`.

```
import math

# Los datos del lunes 20 de septiembre de 2027
JORNADAS, ALTAS_POR_J, REP_POR_J, SE_VA = 40, 4, 3, 0.20
PRONOSTICO, MAXIMO, ARPU = 566, 555, 42.79

# 1. Cuantas jornadas de reparacion hacen falta como minimo
evita_por_jornada = REP_POR_J * SE_VA                       # 0,6 bajas por jornada
minimo = math.ceil((PRONOSTICO - MAXIMO) / evita_por_jornada)
print(f"Cada jornada de reparacion evita {evita_por_jornada:.1f} bajas; minimo: {minimo} jornadas")

# 2. Cuatro repartos posibles
print()
print(f"{'reparar':>8} {'instalar':>9} {'bajas':>6} {'cumple':>7} {'MRR nuevo':>10} {'MRR salvado':>12}")
for rep in (0, 19, 20, 40):
    inst = JORNADAS - rep
    bajas = PRONOSTICO - rep * evita_por_jornada
    nuevo = min(inst * ALTAS_POR_J, 160) * ARPU
    salvado = rep * evita_por_jornada * ARPU
    ok = "si" if bajas <= MAXIMO else "NO"
    print(f"{rep:8} {inst:9} {bajas:6.1f} {ok:>7} {nuevo:10,.0f} {salvado:12,.0f}")

# 3. El registro de conflictos de 2027: cuantos se cerraron en 7 dias o menos
dias_cierre = [3]*30 + [5]*20 + [7]*7 + [10]*2 + [13]*2 + [22]*2
a_tiempo = sum(1 for d in dias_cierre if d <= 7)
print()
print(f"{len(dias_cierre)} conflictos; {a_tiempo} cerrados en 7 dias o menos = {a_tiempo/len(dias_cierre):.1%}")
print("abiertos mas de 14 dias:", sum(1 for d in dias_cierre if d > 14))
```

```
# Windows
python arbitro.py

# macOS y Linux
python3 arbitro.py
```

1. Mira la primera línea: salen 19 jornadas, el mismo número del capítulo 18.
2. Cambia `PRONOSTICO` a `580` y vuelve a correr: hacen falta 42 jornadas, más de las 40 que hay. Ahí el conflicto deja de ser de prioridad y pasa a D03.
3. En la lista de duraciones, cambia tres `7` por `9` y mira cuánto cae la tasa.

**Qué observar:** el reparto de 19 y 21 es el único donde S02 ve MRR de las dos cosas a la vez (US$3.594 nuevos y US$488 salvados) y el límite se respeta. El de «solo instalar» deja más MRR nuevo (US$6.846) pero rompe el piso: 566 bajas contra 555. Y con tres casos que pasen de 7 a 9 días, la tasa cae de 90,5 % a 85,7 %: está más cerca de la alerta de lo que parece.

## Decisiones y autonomía: quién decide qué

La **autonomía acotada** (*bounded autonomy*) reparte las decisiones en cuatro niveles. Un agente nunca cambia sus propios límites ni decide algo irreversible sin aprobación humana.

| Nivel | Quién | Decide |
|---|---|---|
| 1 Automático | `ag-d04-observador` | Armar la agenda, marcar incumplimientos, avisar a los dos dueños y a Dayana Pardo cuando un contrato falla una vez |
| 2 Operativo | Dayana Pardo | Ordenar la agenda, derivar un caso a D03, D02 o D01, mover una ventana de mantenimiento dentro de la misma semana |
| 3 Dueño | Osvaldo Reyes | Decidir prioridad entre dos sistemas, registrar una excepción de hasta 4 semanas, aplicar el criterio de S00 |
| 4 Gobierno | D03, D02 y D01 | D03: capacidad; D02: definiciones de meta o de dato; D01: pisos y estrategia |

Un agente **no** decide entre dos sistemas, no mueve una ventana de otra semana ni borra un caso del registro.

*Diagrama: **La escalera de escalamiento.** Cuatro peldaños. Peldaño 0, los dueños: se intentan acordar entre ellos en dos días. Peldaño 1, aviso: el primer incumplimiento de un contrato avisa a los dos dueños y a Dayana Pardo. Peldaño 2, D04: dos incumplimientos seguidos, o sin acuerdo entre dueños en dos días, suben a la reunión del siguiente lunes a las 9:00. Peldaño 3, D03 o D01: si falta capacidad total, D03; si rompe un piso o cambia la estrategia, D01.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/51-d04-coordinacion-y-conflictos.html#51-diagrama-4))

> **Laboratorio interactivo: Las excepciones**
>
> Elige uno de cuatro contratos reales (`CI-R014`, `CI-R016`, `CI-R018`, `CI-R029`), cuántas semanas falló y qué día se registra el caso, y mira a qué peldaño sube y cuántos días esperaría hasta el lunes a las 9:00. Marca si hubo incidente mayor o si el caso rompe un piso, y lee qué campos debe tener el registro de la excepción.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/51-d04-coordinacion-y-conflictos.html#51-lab-2

Una **excepción** es un acuerdo temporal que se aparta de un contrato. Desde noviembre de 2027 debe registrarse con **decisión, dueño, horizonte e indicador** (`DEC-D04-004`): sin horizonte, la excepción se vuelve regla sin que nadie la apruebe.

| ID | Fecha | Decisión |
|---|---|---|
| `DEC-D04-001` | Lunes 8 de febrero de 2027 | La reunión de los lunes existe como piloto: 9:00, 30 minutos, agenda cerrada el viernes a las 15:00 |
| `DEC-D04-002` | Lunes 3 de mayo de 2027 | Formalizar la reunión (`CR-D04 v1`); regla de tipos (prioridad, capacidad, estrategia) y escalera de cuatro peldaños |
| `DEC-D04-003` | Lunes 21 de junio de 2027 | Calendario único de ventanas de mantenimiento y campañas, con aviso de 72 horas (`CI-R069`) |
| `DEC-D04-004` | Lunes 15 de noviembre de 2027 | Registro de excepciones: decisión, dueño, horizonte e indicador |
| `DEC-D04-005` | Pendiente | Mover el registro de excepciones al registro ESM; Alicia Ferrán revisa las decisiones donde Osvaldo tiene conflicto de interés |

## Observabilidad: lo que se mide y qué alerta lleva a qué decisión

La **observabilidad** (*observability*) de D04 es poder ver, cada semana, cómo van los conflictos. El indicador principal es **rezagado** (*lagging indicator*, mide el resultado ya ocurrido); los otros avisan antes (**adelantados**, *leading indicator*).

| Indicador | Tipo | Fórmula | Fuente | Frecuencia | Base | Dic. 2027 |
|---|---|---|---|---|---|---|
| `KPI.D04.CERRADOS_7D` | Rezagado | Conflictos cerrados en 7 días o menos ÷ registrados | Registro de conflictos | Semanal | 36 % | 90,5 % (57 de 63) |
| `KPI.D04.ABIERTOS_MAS_14D` | Adelantado | Conflictos abiertos más de 14 días | Registro de conflictos | Semanal | 4 (de 14) | 2 |
| `KPI.D04.SIN_LLEGAR_AL_LUNES` | Adelantado | Tensiones resueltas entre dueños antes del viernes ÷ tensiones marcadas | `ag-d04-observador` | Semanal | s/d | 79,7 % (247 de 310) |
| `KPI.D04.REAPERTURAS` | Adelantado | Casos reabiertos ÷ cerrados | Registro de conflictos | Mensual | s/d | 4,8 % (3 de 63) |

Las alertas terminan en una decisión:

| Alerta | Umbral | Responsable | Decisión |
|---|---|---|---|
| Caso abierto | 7 días | Osvaldo Reyes | Cerrarlo el lunes o dejar por escrito por qué se aplaza |
| Caso abierto | 14 días | Osvaldo Reyes y D01 | Pasarlo a D01 con una regla provisional |
| Dos incumplimientos seguidos de un contrato | El segundo | Dayana Pardo | Incluirlo en la agenda del lunes con los datos de los dos lados |
| Una ventana que choca con otra | Cualquiera | Dayana Pardo | Mover una antes de 72 horas, o escalar |

Si falta el dato de un contrato, el tablero marca «sin medir», no verde.

## Evaluación: cómo se prueba que D04 sirve

La evaluación de D04 compara tres cosas. Primero, **antes y después**: 36 % de cierre en 7 días en el último trimestre de 2026, 90,5 % en 2027. Es la prueba más débil: la línea base se reconstruyó a mano, y 14 casos son pocos. Segundo, **el control interno**: de febrero a abril, D04 funcionó solo como piloto y cerró 10 de 14 casos en 7 días (71 %); desde mayo, con contratos y escalera, 47 de 49 (96 %). Tercero, la verificación a los 30 días que hace `ag-d04-evaluador` de cada decisión: las dos preguntas son si el indicador del contrato mejoró y si el caso se reabrió.

**Limitaciones.** El número de conflictos depende de cuántos se registran, y registrar más casos no significa que haya más conflictos. Los tipos se clasificaron al final del año, y el criterio cambió una vez en junio. El 90,5 % está cerca de la meta: con tres casos más de 7 días, se habría quedado en 86 %. Y D04 solo ve los conflictos que llegan; los que se acordaron sin registro no cuentan.

> **Laboratorio interactivo: La lista de implantación de D04**
>
> Marca los pasos cumplidos de las ocho etapas y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Carga «Diciembre de 2027» para ver el estado del caso: cinco etapas cerradas y la sexta a medias.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/51-d04-coordinacion-y-conflictos.html#51-lab-3

## Aprendizaje y gobierno: qué cambia cuando se aprende

`APR-D04-001`: un conflicto de ventanas se evita con un calendario único y aviso de 72 horas, no con una reunión más; de ahí el `CI-R069`. `APR-D04-002`: la mayoría de las tensiones no necesitan a D04: 247 de 310 se resolvieron antes del lunes, y el 36 % de 2026 era sobre todo casos que nadie sabía a quién llevar. `APR-D04-003`: un caso reabierto es, casi siempre, una decisión sin indicador. La evidencia pasa a T08 ([capítulo 45](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html)).

El **gobierno** es de Osvaldo: reunión semanal, revisión trimestral con D05 y cambio de contrato con versión. D05 revisa en marzo de 2028 si la reunión debe seguir siendo semanal y si el árbitro puede decidir entre sistemas de su propia línea (capítulo [52](https://aaramirez.github.io/telco-red-de-sistemas/52-d05-evaluacion-y-adaptacion.html)). Un criterio compartido con S00: si el árbitro necesita decidir más de dos veces por semana, el problema es de diseño y no de arbitraje; en 2027 fueron 1,3 por semana.

## Cómo se implementa, paso a paso

D04 está en la **ola 2** (mayo a julio de 2027), junto con D03, aunque su piloto arrancó antes, en febrero.

| Etapa | Qué se hace | Quién | Plazo | Criterio de cierre |
|---|---|---|---|---|
| 1 Definir | Dueño, coordinadora, línea base reconstruida, contrato | Alberto Lugo, Osvaldo, Alicia Ferrán | 4 semanas | Contrato firmado, meta propuesta |
| 2 Modelar | Clasificar los 14 bloqueos, modelo causal, regla de tipos | Osvaldo, Dayana, Silvana Ocampo | 5 semanas | Seis factores con evidencia |
| 3 Diseñar | Reunión, escalera, formato de excepción, contratos | Osvaldo, Alicia Ferrán, cada dueño vecino | 7 semanas | Modelo operativo y contratos aprobados |
| 4 Instrumentar | Registro de contratos, agente en **modo sombra** (*shadow mode*: calcula y avisa, pero no actúa), alertas | T01, Iván Carrasco | 6 a 8 semanas | Alertas conciliadas con decisión |
| 5 Implementar | Primera reunión, calendario único, agente avisando | Osvaldo, Dayana, Iván Carrasco | 8 semanas | Operativo, con reversión escrita |
| 6 Validar | Medir los 63 conflictos, comprobar la autonomía local, cerrar los dos casos viejos | Dayana, Rocío Mena | 6 semanas | Efecto probado y límites respetados |
| 7 Operar | Cadencia semanal; tres meses con 90 % o más y ninguno viejo | Osvaldo y su núcleo | Continuo | Cadencia estable |
| 8 Evolucionar | Evidencia a T08, reglas nuevas, revisión con D05 | Osvaldo, Silvana Ocampo | Trimestral | Mejoras versionadas |

**Estado en diciembre de 2027.** Las etapas 1 a 5 están cerradas. En la 6 se midieron los 63 conflictos y se comprobó que el 80 % se acuerda entre dueños, pero faltan dos cosas: cerrar los dos casos abiertos más de 14 días y medir las reaperturas durante un trimestre completo. La etapa 7 empieza cuando tres meses seguidos cumplan los dos criterios.

## La tecnología que lo sostiene

Dónde vive cada pieza de D04 (marcas solo como ejemplos públicos del mercado, a diciembre de 2026):

- **Registro ESM**: relaciones, contratos, decisiones y excepciones. El capítulo [55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html) es el dueño de la plataforma.
- **Gestor de casos** (ServiceNow, Jira Service Management o una hoja compartida): la agenda, la lista de decisiones y el calendario único de ventanas; lo importante es que cada caso tenga dueño y fecha.
- **Plataforma de datos** (PostgreSQL, dbt, Apache Airflow) y **BI** (*Business Intelligence*, tableros de análisis; Metabase, Power BI): el medidor de cada contrato.
- **Plataforma de agentes** (LangGraph o Strands Agents, con registro de cada llamada): `ag-d04-observador`, `ag-d04-analista` y `ag-d04-evaluador`.

## Traspaso: decisiones, pendientes y solicitudes

El expediente completo se descarga en Markdown con el enlace de la página.

**Decisiones tomadas:** `DEC-D04-001` a `DEC-D04-004` (sección de decisiones). Se aplicó `DEC-S00-002` sin reemitirla.

**Pendientes:**

- `DEC-D04-005`: registro de excepciones en el registro ESM y revisión de los casos donde Osvaldo tiene conflicto de interés.
- Cerrar los dos casos abiertos más de 14 días: `DEC-D01-001` y la enmienda de las horas de la cola de retención de Contacto Uno.
- Medir las reaperturas durante un trimestre completo.

**Supuestos a revisar:** la línea base reconstruida de 14 bloqueos; que la clasificación por tipo es estable; que 30 minutos alcanzan.

**Solicitudes a otros sistemas:** a T01, que el medidor de cada contrato alimente el registro; a D05, revisar la frecuencia de la reunión y el conflicto de interés del árbitro; a D01, una relación de gobierno de D04 hacia más sistemas que I01, I02 y G01.

La idea clave: **un conflicto entre sistemas se resuelve con una regla de tipo, una escalera y un registro; lo que se acuerda entre dueños no debería llegar al lunes.**

### Pruébate

- **¿Cuándo un conflicto es de D04 y cuándo es de D03?**
  Respuesta: Es de D04 si hay capacidad total suficiente y dos sistemas quieren usarla (prioridad). Es de D03 si no alcanza para nadie (capacidad).
- **¿Por qué el 20 de septiembre ganó el reparto de 19 y 21 y no el de instalar todo?**
  Respuesta: Instalar todo valía más en dinero, pero rompía el piso de clientes (566 bajas contra un máximo de 555) y un piso es una compuerta. Con 19 jornadas de reparación se cumple el límite.
- **¿Qué debe llevar el registro de una excepción?**
  Respuesta: Decisión, dueño, horizonte e indicador. Sin horizonte, la excepción se vuelve regla sin que nadie la apruebe.
- **La meta es «ninguno abierto más de 14 días»; en 2027 hubo dos. ¿Qué hacer?**
  Respuesta: `DEC-D01-001` ya está en D01 con regla provisional desde el 18 de enero: falta que D01 decida. El otro, la enmienda con Contacto Uno, necesita un plazo para que el proveedor cambie sus turnos. Además, medir si los casos que más tardan son de definiciones, que no se cierran en 30 minutos.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es la **teoría de colas** y por qué una agenda semanal fija puede ser más rápida que atender los casos cuando llegan?
   Pista: busca «queueing theory» y «batching».
2. ¿Cómo reparte un aeropuerto sus franjas horarias (*slots*) cuando hay más vuelos que pista, y en qué se parece a la regla de capacidad contra prioridad?
   Pista: busca «airport slot allocation».
3. ¿Qué es un **RACI** y en qué se parece y se diferencia de la regla de tipos de D04?
   Pista: busca «RACI matrix».
4. ¿Qué es una **matriz de dependencias** (*design structure matrix*) y cómo ayuda a ver dónde van a chocar dos sistemas?
   Pista: busca «design structure matrix».

### Para saber más

- [Viable system model](https://en.wikipedia.org/wiki/Viable_system_model) · artículo
- [Conway's law](https://en.wikipedia.org/wiki/Conway%27s_law) · artículo
- [RACI matrix](https://en.wikipedia.org/wiki/Responsibility_assignment_matrix) · artículo
- [Gestión por resultados con IA](https://aaramirez.github.io/gestion-por-resultados/) · curso
