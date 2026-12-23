---
titulo: "G03 Instalaciones"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 32 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/32-g03-instalaciones.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# G03 Instalaciones

*El lunes 4 de enero de 2027, el día en que la dirección fija sus tres metas, Wilmer Acosta, gerente de campo de Fibra Ejemplo, hace en una libreta la cuenta que nadie había hecho entera: 45 técnicos, 20 días de trabajo al mes, casi tres visitas por día y tres de cada cuatro que terminan en alta. Da 1.800 altas. La meta de crecimiento pide 3.000. Las 1.200 que faltan valen US$50.400 de MRR que la empresa podría vender y no puede instalar. Este expediente cuenta cómo el sistema que activa clientes se convirtió en el dueño de la restricción, qué hizo en 2027 para subirla de 1.800 a 2.800 altas al mes, qué costó y qué falta. Harás dos laboratorios, una lista de implantación y una práctica con la cuenta de la capacidad.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/32-g03-instalaciones.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

Todo este expediente describe a **Fibra Ejemplo**, un operador ficticio de fibra al hogar (FTTH, *Fiber To The Home*): sus cifras son ilustrativas y la historia ocurre entre enero de 2027 y marzo de 2028. Este capítulo es un expediente que se descarga en Markdown. El modelo de 35 sistemas, la ficha de 12 componentes, los 13 documentos y las 8 etapas son una propuesta de este caso, no una norma; las explican los capítulos [9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html), [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) y [11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html), y cómo leer un expediente, el [17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html).

## La idea con una analogía, y qué no es este sistema

> **Imagínalo así.** La puerta de una cancha de fútbol el día de la final. Afuera hay miles de hinchas con entrada comprada; adentro caben 40.000. Da igual cuánto venda la boletería: entran los que caben por las puertas antes del partido. Con más guardias y menos gente que vuelve a la fila porque olvidó algo, entra más gente. Vender de más solo alarga la fila.

G03 son esas puertas. Cada cliente que compra fibra espera a una persona con una escalera, una ONT (*Optical Network Terminal*, el equipo de la casa que convierte la luz en Internet) y una acometida (la fibra de la caja de la calle a la casa). Ese equipo es la **restricción** (*constraint*) del crecimiento: marketing puede traer 3.000 compradores al mes, pero solo se activan los que caben en la agenda.

Un **sistema orientado a resultados** (*outcome-oriented system*) tiene un **resultado** (*outcome*) propio, un dueño y un ciclo cerrado; el capítulo [6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html) da la prueba completa. Por eso G03 **no es**:

- **un departamento**: la gerencia de campo de Wilmer es la unidad del organigrama; el sistema cruza con ventas, abastecimiento y un contratista;
- **un software**: el gestor de campo y el BSS (*Business Support Systems*, sistemas de soporte al negocio) son herramientas que G03 usa;
- **una lista de tareas**: «hacer 1.800 instalaciones» es una **actividad** (*activity*) y un **entregable** (*output*); el **resultado** es un cliente con servicio verificado, a tiempo, bien instalado y a un costo sostenible.

Una advertencia de palabras: aquí **capacidad** (*capacity*) es cuánto puede instalar el sistema en un mes; en la ficha de arquitectura (FAS, *System Architecture Sheet*) las **capacidades** (*capabilities*) son lo que el sistema sabe hacer.

## Ficha ejecutiva: lo esencial en una página

| Campo | Contenido |
|---|---|
| Propósito | Activar clientes de forma rápida, confiable y eficiente |
| Dueño del resultado | Wilmer Acosta, gerente de campo (Leonor e Ismael dependen de él) |
| Resultado | Altas activadas con servicio verificado, a tiempo y a un costo sostenible |
| Línea base (dic. 2026) | 1.800 altas; US$139 por alta; 75 % de las visitas terminan en alta; plazo mediano de 9 días |
| Brecha | 1.200 altas contra las 3.000 del puente de I01: US$50.400 de MRR (*Monthly Recurring Revenue*, ingreso recurrente mensual) comprometido |
| Meta | 2.800 altas al mes en diciembre de 2027 (hitos mes a mes) y costo por alta menor de US$139 |
| Decisión pendiente | `DEC-G03-005`: pasar a 3.000 altas (más técnicos y presupuesto), con D03 |
| Límites | Sin instalaciones bajo el umbral de aceptación; **churn** (tasa de bajas) temprano de 90 días de 4 % o menos; cero accidentes incapacitantes |
| Estado en dic. 2027 | Etapa 5 cerrada (operativo); la 6 (validar) está a medias |

El MRR de US$42 por cliente es el **ARPU** (*Average Revenue Per User*, ingreso promedio por cliente) con el impuesto del 15 % incluido; la contabilidad reconoce US$36,5 sin impuesto. Y las 3.000 altas son el supuesto del puente de I01, no una meta de G03: G03 se compromete con la capacidad que puede publicar.

## Identidad y límites: activar bien, a tiempo y a bajo costo

G03 existe para que cada pedido aceptado se convierta en un cliente activo y facturable. Lo que queda **dentro**:

- la agenda de visitas y su ruteo en las ocho centrales;
- las cuadrillas propias (27 técnicos al inicio) y la contratista **Cuadrillas del Valle** (18);
- la prevalidación de factibilidad: que haya puerto libre en la caja y potencia suficiente antes de prometer una fecha;
- la verificación de la instalación contra el umbral de aceptación: **−24 dBm** (decibelios-milivatio, la unidad de potencia óptica: cuanto más negativo, menos luz llega) en la roseta (la toma de fibra en la pared de la casa) y 90 % de la velocidad del plan medida por cable;
- el costo por alta y la capacidad que se publica.

Queda **fuera** vender (I01 y S02), reparar la red (G02), diagnosticar fallas del servicio activo (G01), comprar la ONT y la fibra (G07) y la reactivación comercial (I04; G03 solo presta la capacidad). El personal y las cuadrillas siguen perteneciendo a su jefe funcional; el sistema les agrega un resultado común.

*Diagrama: **Los vecinos de G03.** El sistema está al centro; a la izquierda, lo que recibe: equipos y suministros de G07 (R029) y productividad de cuadrillas de G05 (R032), ambas de habilitación (naranja). A la derecha, lo que entrega, todo de contribución operativa (verde): capacidad de activación a I01 (R016), capacidad de reinstalación a I04 (R017) y costos de instalación a S03 (R022). La etiqueta de cada flecha es el identificador de la relación en el registro del caso.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/32-g03-instalaciones.html#32-diagrama-1))

## Contrato de resultados: el indicador principal y la cuenta de la capacidad

El **contrato de resultados** (*outcome contract*) de G03, versión `CR-G03 v1`, tiene un indicador principal (**KPI**, *Key Performance Indicator*, indicador clave de desempeño) y cuatro que lo acompañan. El [capítulo 4 de «Gestión por resultados con IA»](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html) explica sus campos; aquí van con los datos de Fibra Ejemplo.

| Campo | `KPI.G03.ALTAS_ACTIVADAS_MES` |
|---|---|
| Fórmula | Clientes cuyo servicio quedó activo y verificado en el mes (nuevas más reactivaciones) |
| Universo | Pedidos aceptados con visita en el mes, en las ocho centrales |
| Fuente | Órdenes de servicio del BSS conciliadas con las órdenes de trabajo del gestor de campo |
| **Línea base** (*baseline*) | 1.800 en diciembre de 2026 |
| **Meta** (*target*) | 2.800 en diciembre de 2027, con hitos mensuales (tabla siguiente) |
| Umbral de alerta | Altas del mes menores del 95 % de la capacidad publicada |
| **Límites** (*guardrails*) | Cero activaciones bajo −24 dBm; churn temprano a 90 días de 4 % o menos; costo por alta menor de US$139; cero accidentes incapacitantes |

Lo acompañan cuatro indicadores que están en la sección de observabilidad.

**La cuenta de la capacidad.** La restricción tiene una fórmula simple, y por eso se puede gobernar. En enero de 2027:

> técnicos × días efectivos × visitas por día × proporción de visitas que terminan en alta = altas

Con números: 45 técnicos × 20 días × (8 horas ÷ 3,0 horas por visita, con el viaje, = 2,67 visitas por día) × 75 % = **1.800 altas**. Para lograrlas hace falta hacer 2.400 visitas, porque 600 se repiten: la casa donde faltó una pieza, el puerto que no tenía potencia, el serial mal tecleado. En diciembre de 2027 la misma cuenta es 56 × 20 × (8 ÷ 2,8 = 2,86) × 87,5 % = **2.800 altas** con 3.200 visitas.

*Diagrama: **La cuenta de la capacidad.** Arriba, la multiplicación de enero de 2027 (45 técnicos, 20 días, 2,67 visitas por día y 75 % que terminan en alta: 1.800 altas) y la de diciembre (56, 20, 2,86 y 87,5 %: 2.800). Abajo, las dos barras contra la meta de 3.000 altas al mes: faltan 1.200 en enero y 200 en diciembre. Cada factor es una palanca distinta, con un dueño y un costo distintos.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/32-g03-instalaciones.html#32-diagrama-3))

Cada mes sube un factor; la capacidad modelada se publica redondeada a 50:

| Mes | Técnicos | Horas por visita | Terminan en alta | Capacidad modelada | Altas publicadas |
|---|---|---|---|---|---|
| ene | 45 | 3,0 | 75,0 % | 1.800 | 1.800 |
| feb | 45 | 3,0 | 76,5 % | 1.836 | 1.850 |
| mar | 45 | 3,0 | 78,5 % | 1.884 | 1.900 |
| abr | 45 | 2,9 | 80,0 % | 1.986 | 2.000 |
| may | 45 | 2,8 | 81,0 % | 2.083 | 2.100 |
| jun | 46 | 2,8 | 83,0 % | 2.182 | 2.200 |
| jul | 47 | 2,8 | 85,0 % | 2.283 | 2.300 |
| ago | 48 | 2,8 | 87,0 % | 2.386 | 2.400 |
| sep | 50 | 2,8 | 87,0 % | 2.486 | 2.500 |
| oct | 52 | 2,8 | 87,5 % | 2.600 | 2.600 |
| nov | 54 | 2,8 | 87,5 % | 2.700 | 2.700 |
| dic | 56 | 2,8 | 87,5 % | 2.800 | 2.800 |

Esas altas son exactamente las nuevas más las reactivaciones de la tabla de 2027 del capítulo [56](https://aaramirez.github.io/telco-red-de-sistemas/56-un-ano-de-operacion.html): cada mes se activa todo lo que la capacidad permite. En enero, entonces, 1.700 nuevas y 100 reactivaciones; en diciembre, 2.580 y 220. La demanda de partida es de 2.000 pedidos aceptados al mes; el 10 % se cae antes de la visita (el cliente se arrepiente, no hay factibilidad, no contesta) y quedan 1.800.

**La restricción se movió, no desapareció.** En diciembre de 2027 la capacidad es de 2.800 y el puente de I01 sigue pidiendo 3.000: faltan 200 altas, US$8.400 de MRR. La teoría de restricciones de Eliyahu Goldratt (*La meta*, 1984) pide repetir el ciclo: identificar la restricción, exprimirla, subordinar lo demás a ella (ventas no promete más de lo que G03 publica), elevarla y volver a mirar.

### Práctica (en la terminal): Calcula la capacidad de instalación de 2027, mes a mes

Vas a escribir un script de Python (solo la biblioteca estándar, sin `pip`) con la cuenta de la capacidad y verás cuánta capacidad se publica, cuánto falta para las 3.000 altas y qué palanca rinde más en enero. Guarda el script como `capacidad.py`.

```
MESES = [
    ("ene", 45, 3.0, 0.750, 1800),
    ("feb", 45, 3.0, 0.765, 1850),
    ("mar", 45, 3.0, 0.785, 1900),
    ("abr", 45, 2.9, 0.800, 2000),
    ("may", 45, 2.8, 0.810, 2100),
    ("jun", 46, 2.8, 0.830, 2200),
    ("jul", 47, 2.8, 0.850, 2300),
    ("ago", 48, 2.8, 0.870, 2400),
    ("sep", 50, 2.8, 0.870, 2500),
    ("oct", 52, 2.8, 0.875, 2600),
    ("nov", 54, 2.8, 0.875, 2700),
    ("dic", 56, 2.8, 0.875, 2800),
]
DIAS = 20
META = 3000
ARPU = 42

def capacidad(tecnicos, horas, bien):
    return tecnicos * DIAS * (8 / horas) * bien

print("mes  capacidad  publicada  visitas  repetidas  faltan  MRR en espera")
for mes, tec, h, f, publicada in MESES:
    c = capacidad(tec, h, f)
    visitas = c / f
    falta = META - publicada
    print(f"{mes}  {c:9.0f}  {publicada:9d}  {visitas:7.0f}  {visitas - c:9.0f}  {falta:6d}  US${falta * ARPU:,}")
    assert abs(c - publicada) <= 25

tec, h, f = 45, 3.0, 0.75
base = capacidad(tec, h, f)
print()
print("Enero, una palanca a la vez (altas de más):")
print(f"  1 técnico más:               {capacidad(tec + 1, h, f) - base:5.0f}")
print(f"  0,1 h menos por visita:      {capacidad(tec, h - 0.1, f) - base:5.0f}")
print(f"  1 punto más de visitas que terminan en alta: {capacidad(tec, h, f + 0.01) - base:5.0f}")
```

```
# Windows
python capacidad.py

# macOS y Linux
python3 capacidad.py
```

1. Mira la columna «faltan»: baja de 1.200 en enero a 200 en diciembre.
2. Cerca del final del script, en la línea `tec, h, f = 45, 3.0, 0.75`, cambia `3.0` por `2.8` y vuelve a correr (no edites las filas de `MESES`: la comprobación `assert` fallaría). Después, en la línea de «1 técnico más», cambia `tec + 1` por `tec + 3` y compara con la de 0,1 h menos.

**Qué observar:** en enero las horas por visita (62 altas por 0,1 h) rinden más que un técnico (40) o un punto de calidad (24), y por eso la agenda fue la primera intervención. Con las horas ya en 2,8 (paso 2), tres técnicos más suman 129 altas y 0,1 h menos, 71: pesan más los técnicos y la calidad, y la mejor palanca cambia con el estado del sistema, y por eso se revisa el modelo cada trimestre.

## Modelo causal: qué mueve las altas y qué las frena

El **modelo causal** (*causal model*) de G03 dice qué factores producen las altas, con qué signo, qué tan rápido y cuánto controla el sistema. Cada factor es una **palanca** (*lever*) donde se puede actuar.

*Diagrama: **El modelo causal de G03.** A la izquierda, las causas: técnicos y días efectivos, horas por visita, factibilidad prevalidada, materiales a tiempo y pedidos aceptados de I01. Al centro, las visitas por día de cada técnico y las visitas perdidas. A la derecha, las visitas que terminan en alta y el resultado. Una flecha verde (+) sube lo que toca; una naranja (−) lo baja, con su rezago. El borde sólido es control directo; el punteado, influenciable; el más claro, externo.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/32-g03-instalaciones.html#32-diagrama-2))

| Factor | Signo sobre las altas | Rezago | Control | Evidencia |
|---|---|---|---|---|
| Técnicos y días efectivos | + | 2 a 4 semanas (formar y asignar) | Directo | Cuenta de capacidad: 1 técnico = 40 altas al mes en enero |
| Horas por visita (viaje y trabajo) | − (más horas, menos visitas) | 1 semana | Directo | 0,1 h menos = 62 altas al mes en enero |
| Visitas que terminan en alta | + | 1 semana | Influenciable | 1 punto más = 24 altas al mes; 25 % de repetidas en enero |
| Factibilidad prevalidada | + (por menos visitas perdidas) | 1 semana | Influenciable | Antes/después de la prevalidación, con las limitaciones de la sección de evaluación |
| Materiales a tiempo (G07) | + | 1 semana | Influenciable | Visitas repetidas por falta de ONT o conectores |
| Pedidos aceptados (I01) | + solo si hay agenda | Inmediato | Externo | Embudo de I01: 2.000 aceptados al mes |

Hipótesis sin probar: que la prevalidación elimina al menos 3 puntos de visitas perdidas y que un cliente con segunda visita tiene más churn temprano (el caso supone 9 % contra 3 % a 90 días).

Hay un ciclo cerrado (*closed loop*) con otros sistemas: más capacidad publicada permite que I01 venda más, y más altas mal instaladas producen bajas tempranas que I02 tendrá que retener.

## Intervenciones y modo de operación: cuatro palancas, cuatro costos

Una **intervención** (*intervention*) es una acción deliberada sobre una palanca, con disparador, costo, efecto y forma de revertirla. G03 tiene cuatro.

| ID | Intervención | Disparador | Costo | Efecto esperado | Criterio de reversión |
|---|---|---|---|---|---|
| `INT-G03-01` | Ruteo y agenda: `ag-g03-agenda` propone cada viernes y recalcula si una visita se cae | Cada viernes y cada cancelación | US$6.000 al mes de plataforma | De 3,0 a 2,8 horas por visita: unas 130 altas al mes con la base de enero | Si en ocho semanas no bajan 0,1 h, agenda manual por zona |
| `INT-G03-02` | Prevalidar: `ag-g03-factibilidad` revisa puerto libre, distancia y potencia antes de dar fecha | Cada pedido | US$12.000 una vez y US$3.000 al mes | 3 puntos más de visitas que terminan en alta | Si rechaza más del 5 % de pedidos que sí se podían instalar, revisión humana |
| `INT-G03-03` | Instalar bien: lista con foto, medición de potencia y escaneo del serial | Cada instalación | US$8.000 una vez (aplicación y escáner del celular) | 6 puntos más; cero seriales tecleados | Si la visita se alarga más de 10 minutos, rediseñar la lista |
| `INT-G03-04` | Capacidad flexible: tramos de Cuadrillas del Valle | Brecha de más de 10 % dos semanas y aprobación de D03 | US$125 por alta | De 45 a 56 técnicos en el año (27 + 18 en enero; 31 + 25 en diciembre) | Aviso de 30 días |

Las cuatro cuadran con la tabla de capacidad: de los 12,5 puntos de visitas que terminan en alta que se ganan en 2027 (75 a 87,5 %), la prevalidación aporta 3, la lista de verificación y el escaneo 6, los materiales a tiempo (G07) 2 y la capacitación de las cuadrillas 1,5. La suma son los 12,5.

**La cuenta del contratista.** En enero, las cuadrillas propias instalan unas 1.080 altas por US$120.000 (US$111 cada una) y Cuadrillas del Valle 720 por US$90.000 (US$125); con US$40.000 de materiales (unos US$22 por alta) el promedio es de US$139. Tercerizar sale más caro por alta, pero se sube y se baja con 30 días de aviso.

**Los modos de operación.** En modo normal, los despachadores aprueban la agenda que propone el agente. En alerta (un cupo agotado, lluvias fuertes), Wilmer decide. En contingencia se vuelve a la agenda manual, que existe escrita.

## Capacidades: lo que G03 sabe hacer y lo que le falta

Las **capacidades** (*capabilities*) salen del modelo causal y de las intervenciones. Una tabla corta:

| Capacidad | Tipo | Brecha | Quién la presta |
|---|---|---|---|
| Instalar fibra y verificar potencia | Humana | Instalar bien a la primera | Cuadrillas propias y Cuadrillas del Valle |
| Agendar y rutear por zona | Humana y de datos | Pasar las reglas de Ismael a todas las centrales | Despachadores con `ag-g03-agenda` |
| Medir factibilidad con el mapa de la planta | Datos | El GIS (*Geographic Information System*, mapa digital de la planta) tiene los puertos, no la potencia estimada | T09 |
| Costo y capacidad por central | Datos | Hoy están en planillas | T01 |
| Materiales y entrenamiento | Servicio de otros | Cobertura de ONT de 15 días; lista de verificación | G07 y T02 |

G03 no tiene técnicos de reparación: esa planta es de G02, y los dos sistemas comparten gente. Camila dedica el 80 % a instalaciones y el 20 % a reparaciones, y D03 firma esa asignación para que nadie cuente dos veces a un técnico.

## Roles: quién responde y qué agentes ayudan

El dueño humano es una sola persona: **Wilmer Acosta**. Los demás roles:

| Rol | Persona o agente | Dedicación al sistema | Nota |
|---|---|---|---|
| Dueño del resultado | Wilmer Acosta, gerente de campo | 100 % | Decide capacidad y tramos del contratista |
| Supervisión y calidad de instalaciones | Leonor | 70 % | El otro 30 % son auditorías de reparación para G02 |
| Despacho de Norte | Ismael | 100 % | Líder de la agenda |
| Técnicos propios | Camila (80 %), Lorena y otros 25 (27 al inicio; 31 en diciembre) | 100 % salvo Camila | Camila comparte con G02 |
| Técnicos del contratista | Hugo, Ramón y otros 16 (18 al inicio; 25 en diciembre) | Según contrato | Pago por alta con garantía |
| Evaluador | El analista que T01 asigna | 10 % | Mide efectos |
| Agente de agenda | `ag-g03-agenda` | Propone; nivel 1 solo para reordenar | Registra cada propuesta |
| Agente de factibilidad | `ag-g03-factibilidad` | Analiza; no decide | Marca pedidos sin puerto o sin potencia |

Los técnicos pertenecen a la **comunidad profesional** (*chapter*, *community of practice*) de campo. No se mide a una persona por visitas por día ni por registros de ubicación: la unidad es la cuadrilla y el indicador mira la calidad antes que el ritmo. La cuadrilla de Hugo, que deja conectores sucios, pasa a una auditoría de calidad antes de acelerar. Es la regla del [capítulo 8](https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html): sin vigilancia invasiva.

## Interfaces: lo que recibe y lo que entrega

Las **interfaces** (*interfaces*) y su **contrato de interfaz** (*interface contract*) son exactamente las del registro: dos de entrada y tres de salida.

| Relación | Con | Tipo | Qué fluye | Contrato |
|---|---|---|---|---|
| R029 | G07 → G03 | Habilitación | Equipos y suministros | `CI-R029`: cobertura de ONT y conectores de 15 días por central; entrega en 48 horas |
| R032 | G05 → G03 | Habilitación | Productividad de cuadrillas | `CI-R032`: análisis mensual por cuadrilla (no por persona) con causas de repetición |
| R016 | G03 → I01 | Contribución operativa | Capacidad de activación | `CI-R016`: capacidad publicada cada lunes por central para las 4 semanas siguientes |
| R017 | G03 → I04 | Contribución operativa | Capacidad de reinstalación | `CI-R017`: 100 de los cupos del mes se reservan para reactivaciones |
| R022 | G03 → S03 | Contribución operativa | Costos de instalación | `CI-R022`: costo por alta y costo por visita el día 8 hábil del cierre |

El contrato más importante es `CI-R016`: G03 publica cada lunes antes de las 9:00 los cupos por central y semana de las cuatro semanas siguientes, con un error de ±5 % en la semana 1 y ±10 % en la 4, y republica el miércoles si la capacidad cambia más del 10 %. I01 se obliga a no vender ni prometer fechas por encima de lo publicado. Si I01 e I04 piden el mismo cupo, el conflicto sube a D04, que se reúne los lunes a las 9:00 ([capítulo 51](https://aaramirez.github.io/telco-red-de-sistemas/51-d04-coordinacion-y-conflictos.html)). En una semana de enero, con la cuenta hecha a mano por Wilmer, los 415 cupos de la semana se repartían así: Centro 70, Norte 52, Sur 52, Este 50, Oeste 48, Puerto 52, Lago 45 y Valle 46.

*Diagrama: **El ciclo semanal de `CI-R016`.** El viernes el agente de agenda arma la propuesta de cupos; el lunes a las 8:00 Leonor la revisa con los despachadores y Wilmer la aprueba; a las 9:00 se publica en el registro; I01 ajusta campañas y cupos de venta; de lunes a sábado se instala; el viernes se compara lo instalado con lo publicado y el error vuelve al agente. El recuadro de abajo resume las reglas del contrato y un ejemplo de una semana de enero.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/32-g03-instalaciones.html#32-diagrama-4))

## Recursos: demanda, capacidad y presupuesto

La **demanda** de G03 son los pedidos aceptados de I01 más las reactivaciones de I04; la **capacidad**, la cuenta de arriba. El **OPEX** (*operating expenditure*, gasto operativo) es la línea de instalaciones y activación: US$250.000 al mes en diciembre de 2026 (cuadrillas propias 120, Cuadrillas del Valle 90 y materiales menores 40). El **CAPEX** (*capital expenditure*, inversión) es lo que queda instalado y se registra como activo fijo: US$220 por alta, que no entran en el costo por alta de US$139. Se descomponen en la ONT (US$60), la acometida (US$35) y US$125 de mano de obra directa capitalizada, conectorización y materiales de la caja NAP (*Network Access Point*), como en el [capítulo 18](https://aaramirez.github.io/telco-red-de-sistemas/18-s00-generacion-de-valor.html).

| Cuenta | Dic. 2026 | Dic. 2027 | Cómo se calcula |
|---|---|---|---|
| Altas | 1.800 | 2.800 | Tabla de capacidad |
| Visitas | 2.400 | 3.200 | Altas ÷ visitas que terminan en alta |
| Costo por visita | US$104,17 | US$100 | 250.000 ÷ 2.400; 320.000 ÷ 3.200 |
| Línea de instalación y activación, bruta | US$250.000 | US$389.000 | Crece con las altas al costo de enero: 2.800 × US$139 |
| Ahorro recurrente verificado en S03 | 0 | US$12.000 | Costo por visita menor en US$3,75 × 3.200 visitas |
| Línea neta | US$250.000 | US$377.000 | 389.000 − 12.000 |
| Costo por visita (neto) | US$104,17 | US$117,8 | 250.000 ÷ 2.400; 377.000 ÷ 3.200 |
| **Costo por alta** | **US$139** | **US$134,6** | 250.000 ÷ 1.800; 377.000 ÷ 2.800 |

Los totales son los de S03 ([capítulo 21](https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html)). Sin los ahorros cada visita habría costado US$121,6 (389.000 ÷ 3.200): los US$3,75 menos, por 3.200 visitas, son los US$12.000. Hay que distinguir **ahorro realizado** de **capacidad liberada**: los US$12.000 son reales porque bajó el costo por visita; las visitas que ya no se repiten no bajan la línea, se vuelven más altas con el mismo dinero, y G05 no puede contarlas otra vez (doble conteo, *double counting*; lo revisa S03 en el [capítulo 21](https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html)).

**¿Cuánto cuesta una alta de más?** US$139 de OPEX más US$220 de CAPEX son US$359. Cada cliente deja unos US$22,3 al mes de contribución (ingreso sin impuesto menos costo variable): se recupera en 359 ÷ 22,3 ≈ **16 meses**, la misma cuenta de la [recuperación del capítulo 20](https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html). Por eso la restricción merece capacidad adicional, siempre que la instalación sea buena: un cliente con dos visitas tiene el doble de costo y más probabilidad de irse antes de pagar su instalación.

> **Laboratorio interactivo: La agenda de cuadrillas**
>
> Mueve los técnicos, los días, las horas por visita y el porcentaje de visitas que terminan en alta, y mira cuántas altas se pueden instalar al mes contra las que I01 querría. Parte de «Diciembre de 2026» (1.800), pasa por «Julio de 2027» y «Diciembre de 2027» (2.800) y busca cuál de las palancas rinde más. Después sube lo que I01 quiere hasta 3.600 y mira cómo crece la lista de espera y el plazo del alta.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/32-g03-instalaciones.html#32-lab-1

## Decisiones y autonomía: quién decide qué

La **autonomía acotada** (*bounded autonomy*) reparte las decisiones en cuatro niveles. Un agente nunca cambia sus propios límites ni decide algo irreversible sin aprobación humana.

| Nivel | Quién | Decide |
|---|---|---|
| 1 Automático | `ag-g03-agenda` | Reordenar las visitas del día dentro de una zona; avisar al cliente por mensaje si su ventana cambia en menos de 2 horas; dejar registro de cada cambio |
| 2 Operativo | Despachadores (Ismael y los de las otras centrales) | Aprobar la agenda, reasignar visitas entre cuadrillas, reprogramar por lluvia |
| 3 Dueño | Wilmer Acosta | Capacidad publicada, tramos del contratista de hasta 4 técnicos, prioridad entre nuevas y reinstalaciones dentro del cupo, bloqueo de una cuadrilla con calidad baja |
| 4 Gobierno | D03 (recursos), D04 (conflictos), D01 (estrategia) | Pasar a 3.000 altas con presupuesto; arbitrar I01 contra I04; aceptar un riesgo de calidad |

Un agente **no** cancela una visita confirmada con el cliente, no activa un servicio bajo −24 dBm ni cambia el pago del contratista; con mínimo privilegio, `ag-g03-agenda` lee órdenes y GIS y escribe solo propuestas y avisos.

Las decisiones del año quedan en el registro con su identificador:

| ID | Fecha | Decisión |
|---|---|---|
| `DEC-G03-001` | Feb. 2027 | Publicar la capacidad cada lunes por central (nace `CI-R016`) |
| `DEC-G03-002` | Mar. 2027 | Pago por alta instalada a Cuadrillas del Valle, con garantía de 30 días sin costo si la falla es de instalación |
| `DEC-G03-003` | May. 2027 | Agente de agenda en recomendación con aprobación en las ocho centrales |
| `DEC-G03-004` | Jun. 2027 | Sumar un técnico por mes hasta agosto y dos por mes desde septiembre |
| `DEC-G03-005` | Pendiente | Ampliar a 3.000 altas (D03) |

## Observabilidad: lo que se mide y qué alerta lleva a qué decisión

La **observabilidad** (*observability*) de G03 se apoya en seis indicadores, de los que uno es **rezagado** (*lagging*, mide el resultado ya ocurrido) y los demás son **adelantados** (*leading*, avisan antes de que el resultado cambie):

| Indicador | Tipo | Fórmula | Fuente | Frecuencia | Base | Dic. 2027 |
|---|---|---|---|---|---|---|
| `KPI.G03.ALTAS_ACTIVADAS_MES` | Rezagado | Altas verificadas del mes | BSS y gestor de campo | Diaria y mensual | 1.800 | 2.800 |
| `KPI.G03.ERROR_CAPACIDAD` | Adelantado | (Altas − publicadas) ÷ publicadas, semana 1 | Registro y órdenes | Semanal | s/d (a mano) | ±5 % |
| `KPI.G03.BIEN_A_LA_PRIMERA` | Adelantado | Altas ÷ visitas de instalación | Gestor de campo | Diaria | 75 % | 87,5 % |
| `KPI.G03.PLAZO_PEDIDO_ALTA` | Adelantado | Mediana de días del pedido al alta | BSS | Diaria | 9 días | 6 días |
| `KPI.G03.COSTO_POR_ALTA` | Rezagado | Línea neta ÷ altas | Contabilidad y BSS | Mensual (día 8 hábil) | US$139 | US$134,6 |
| `KPI.G03.CHURN_TEMPRANO_90D` | Rezagado | Bajas en 90 días ÷ altas de la cohorte | BSS | Mensual | 5,0 % | 3,9 % |

El churn temprano sale de la suposición del caso: en enero, 600 de 1.800 altas con segunda visita (un tercio) dan 1.800 × (⅓ × 9 % + ⅔ × 3 %) = 90 bajas, 5,0 %; en diciembre, 400 de 2.800 dan 108, 3,9 %. El plazo se explica con la **ley de Little** (*Little's law*): plazo medio = lista de espera ÷ altas por día. Con 60 altas al día y 540 pedidos esperando, 9 días.

Las alertas terminan en una decisión:

| Alerta | Umbral | Responsable | Decisión |
|---|---|---|---|
| Cupo de una central agotado | 95 % del cupo de la semana 1 el miércoles | Despachador de la central | Pedir técnicos a otra central o republicar el cupo |
| Cuadrilla con repeticiones | Más de 30 % de visitas repetidas en dos semanas | Leonor | Auditar las instalaciones; no acelerar |
| Potencia bajo −24 dBm | Cualquier instalación | Técnico y Leonor | No activar; reparar la acometida |

Si un dato falta (por ejemplo, el gestor de campo no sincroniza las órdenes), el tablero marca «desconocido», no verde.

## Evaluación: cómo se prueba que una intervención funcionó

La evaluación mide el efecto **incremental**: qué habría pasado sin la intervención. El mejor método es comparar con un **grupo de control** (*control group*). En G03 no siempre se puede, y hay que decir qué calidad tiene cada prueba.

**Ruteo y agenda.** En abril, Ismael aplicó las reglas de agenda en Norte y Sur (la mitad de los técnicos); Este y Oeste siguieron igual. Las horas por visita bajaron de 3,0 a 2,8 donde hubo reglas y siguieron en 3,0 en las otras: promedio 2,9, el de la tabla de abril. Es un **cuasiexperimento**: evidencia razonable, no perfecta.

**Instalar bien.** La lista de verificación entró en todas las cuadrillas en febrero y marzo: no hay control, solo un antes y después (de 75 a 78,5 %), con la lluvia, el aprendizaje del contratista y la mejora de G07 corriendo a la vez. Es evidencia **débil**, y por eso la etapa 6 no está cerrada.

**Costo.** El ahorro de US$12.000 se valida contra el costo por visita, no contra el total. Los límites se evalúan junto con la meta: más capacidad con churn temprano de 5 % en vez de 3,9 % no es éxito.

> **Laboratorio interactivo: Bien a la primera: el retrabajo**
>
> Mueve el porcentaje de visitas que terminan en alta y mira cuánto cuesta el retrabajo al mes, cuántas bajas tempranas deja cada cohorte y cuánto MRR está en riesgo. Compara «Enero de 2027», «Una cuadrilla con 62 %» (el caso de una cuadrilla con conectores sucios y seriales mal tecleados) y «Diciembre de 2027». Apaga la garantía de 30 días del contratista y mira quién paga.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/32-g03-instalaciones.html#32-lab-2

## Aprendizaje y gobierno: qué cambia cuando se aprende

El **aprendizaje** debe cambiar algo. `APR-G03-001`: el viaje, y no la instalación, era el mayor componente de las 3,0 horas por visita, y por eso el ruteo rindió más que sumar técnicos (62 altas contra 40 en enero). `APR-G03-002`: las repeticiones se concentraban en pocas causas (seriales mal tecleados, conectores sucios, falta de ONT). `APR-G03-003`: la garantía de 30 días cambió el comportamiento del contratista más que cualquier reunión. La evidencia pasa a T08 ([capítulo 45](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html)).

El **gobierno** es de Wilmer: capacidad y brecha cada semana, cierre conciliado el día 8 hábil de cada mes y revisión trimestral con D05. Los cambios se versionan: `CR-G03 v1` pasa a `v2` cuando se apruebe la meta de 3.000. El sistema no se desmantela al lograr la meta: pasa a mantenimiento. Pregunta abierta: si instalaciones y reparación, que comparten técnicos, deben ser un solo **equipo alineado al flujo** (*stream-aligned team*) o dos; D05 la revisa en 2028.

## Cómo se implementa, paso a paso

Las ocho etapas del método, con qué se hace, quién lo hace, cuánto tarda y el criterio que cierra cada una. G03 está en la **ola 2** (mayo a julio de 2027, junto con I01) y cerró hasta la etapa 5. Sus mejoras corren desde febrero, antes de la ola formal: como es la restricción del crecimiento, no podía esperar a mayo.

| Etapa | Qué se hace | Quién | Plazo | Criterio de cierre |
|---|---|---|---|---|
| 1 Definir | Dueño, línea base (1.800 altas, US$139, 75 %, 9 días) y contrato | Osvaldo Reyes, Wilmer, Alicia Ferrán | 4 semanas | Contrato firmado |
| 2 Modelar | Cuenta de capacidad, modelo causal y brecha con I01 | Wilmer, Leonor, Lorenzo Gil | 6 semanas | Seis factores con evidencia; brecha de US$50.400 |
| 3 Diseñar | Cuatro intervenciones, cinco contratos de interfaz, pago al contratista | Wilmer, Leonor, Celia Bustos | 6 semanas | Modelo operativo y contratos aprobados |
| 4 Instrumentar | Capacidad por central calculada sola, agente en modo sombra, alertas | T01, Iván Carrasco, Leonor | 4 a 6 semanas | Indicadores conciliados; alertas con decisión |
| 5 Implementar | Cupos cada lunes, agenda con aprobación humana, lista de verificación | Wilmer, Ismael, Leonor | 12 semanas | Operativo en ocho centrales, con reversión escrita |
| 6 Validar | Comparar centrales y cohortes; comprobar churn temprano y seguridad | Equipo de evaluación de T01, Mercedes Lara | 6 semanas | Efecto probado y límites respetados |
| 7 Operar | Cadencia de lunes, semana y mes; tres meses con error menor del 5 % | Wilmer y su núcleo | Continuo | Cadencia estable |
| 8 Evolucionar | Evidencia a T08, política de agenda nueva, revisión con D05 | Wilmer, Silvana Ocampo | Trimestral | Mejoras versionadas |

**Estado en diciembre de 2027.** Las etapas 1 a 5 están cerradas. En la 6, la comparación del ruteo está hecha y falta comprobar los límites con datos del año completo (el churn temprano de las cohortes de septiembre y octubre todavía no cumple sus 90 días) y decidir la ampliación. Falta una prueba comparable para la lista de verificación. La etapa 7 empieza cuando el error de la capacidad publicada se sostenga tres meses por debajo del 5 %.

> **Laboratorio interactivo: La lista de implantación de G03**
>
> Marca los pasos cumplidos de las ocho etapas y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Carga «Diciembre de 2027» para ver el estado del caso: cinco etapas cerradas y la sexta a medias.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/32-g03-instalaciones.html#32-lab-3

## La tecnología que lo sostiene

Dónde vive cada pieza de G03 (marcas solo como ejemplos públicos del mercado, a diciembre de 2026):

- **BSS**: el pedido y la orden de servicio; allí nacen las altas que se cuentan.
- **Gestor de servicio en campo**: órdenes de trabajo, agenda, aplicación del técnico y fotos. Ejemplos: ServiceNow Field Service Management, Microsoft Dynamics 365 Field Service, Odoo. El [curso de gestión de servicio en campo](https://aaramirez.github.io/gestion-de-servicio-en-campo/) lo trata a fondo.
- **GIS** (mapa de la planta, cajas y puertos libres; ejemplo, OZMap), **OSS** (*Operations Support System*, sistema de soporte a las operaciones) y **ACS** (*Auto Configuration Server*, el servidor que configura y mide los equipos del cliente, para registrar la ONT y medir la potencia al activar) e inventario de ONT y conectores (R029).
- **Plataforma de datos** (PostgreSQL, dbt, Apache Airflow y Metabase o Power BI (BI, *Business Intelligence*) para el tablero de los lunes) y **plataforma de agentes** (LangGraph o Strands Agents, con registro de cada llamada) para `ag-g03-agenda` y `ag-g03-factibilidad`.
- **Registro ESM** (*Enterprise System Management*, gestión de sistemas empresariales): `CR-G03`, los `CI-` y las decisiones; el capítulo [55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html) es el dueño de la plataforma.

## Traspaso: decisiones, pendientes y solicitudes

El expediente completo se descarga en Markdown con el enlace de la página.

**Decisiones tomadas:** `DEC-G03-001` a `DEC-G03-004` (sección de decisiones).

**Pendientes:**

- `DEC-G03-005`: pasar a 3.000 altas (marzo de 2028 como propuesta, con 60 técnicos y las mismas tasas de calidad); requiere el presupuesto de D03.
- Comprobar el churn temprano de las cohortes de septiembre a diciembre cuando cumplan 90 días.
- Una prueba comparable de la lista de verificación (hoy es solo un antes y después).

**Supuestos a revisar:** 20 días efectivos y jornada de 8 horas; 9 % y 3 % de churn temprano; 40 % de las visitas del contratista y 80 % de sus repeticiones por falla de instalación; US$220 de CAPEX por alta (US$125 de ellos, mano de obra capitalizada y materiales de la caja NAP).

**Solicitudes a otros sistemas:** a I01 (R016), pronóstico semanal de pedidos por central; a G07 (R029), cobertura de ONT de 15 días y entrega en 48 horas; a G05 (R032), informe por cuadrilla y no por persona; a D03, presupuesto de 2028 y fecha de `DEC-G03-005`; a T01, un tablero único de capacidad y costo por alta.

La idea clave: **la capacidad de instalación es una cuenta que se puede publicar, medir y mejorar, y mientras sea menor que lo que ventas puede vender, manda sobre el crecimiento.**

### Pruébate

- **¿Cuántas altas da la cuenta de enero de 2027 y por qué se necesitan 2.400 visitas?**
  Respuesta: 45 × 20 × 2,67 × 75 % = 1.800 altas. Como solo el 75 % de las visitas termina en alta, hacen falta 1.800 ÷ 0,75 = 2.400 visitas; 600 se repiten.
- **¿Por qué el contratista cuesta más por alta y aun así se amplía con él?**
  Respuesta: Cuesta unos US$125 contra US$111 de una cuadrilla propia, pero su capacidad se sube y se baja con 30 días de aviso; contratar personal es un compromiso fijo.
- **¿Por qué los US$12.000 de ahorro no se suman otra vez en G05?**
  Respuesta: Porque ya están en S03 como ahorro realizado de G03: contarlos en dos sistemas es doble conteo.
- **¿Qué pasa con el plazo del alta si ventas vende por encima de la capacidad?**
  Respuesta: La lista de espera crece y, por la ley de Little, el plazo (lista ÷ altas por día) sube.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es un dBm y por qué −24 dBm es un umbral razonable en la roseta de una red GPON (*Gigabit-capable Passive Optical Network*)?
   Pista: busca «dBm potencia óptica GPON B+».
2. ¿Qué es el problema de ruteo de vehículos con ventanas de tiempo y cómo lo resuelven las plataformas de agenda?
   Pista: busca «vehicle routing problem with time windows».
3. ¿Qué dice la norma contable de propiedad, planta y equipo (NIC 16, IAS 16) sobre capitalizar la mano de obra directa de una instalación?
   Pista: busca «IAS 16 directly attributable costs labour».
4. ¿Qué es el rendimiento a la primera pasada (*first pass yield*) y cómo se parece a «visitas que terminan en alta»?
   Pista: busca «first pass yield» en una enciclopedia.

### Para saber más

- [Theory of constraints](https://en.wikipedia.org/wiki/Theory_of_constraints) · artículo
- [Little's law](https://en.wikipedia.org/wiki/Little%27s_law) · artículo
- [First pass yield](https://en.wikipedia.org/wiki/First_pass_yield) · artículo
- [Gestión de servicio en campo](https://aaramirez.github.io/gestion-de-servicio-en-campo/) · curso
