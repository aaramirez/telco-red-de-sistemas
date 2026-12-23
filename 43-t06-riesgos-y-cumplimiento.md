---
titulo: "T06 Gestión de Riesgos y Cumplimiento"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 43 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/43-t06-riesgos-y-cumplimiento.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# T06 Gestión de Riesgos y Cumplimiento

*El 25 de noviembre de 2026 los dos enlaces de la central Sur se cortan a la vez: en el diagrama eran dos rutas, y en el mapa de planta, un solo cable. Nadie había anotado ese riesgo en ningún sitio. Este capítulo es el expediente de T06, el sistema que anota, mide y controla los riesgos de Fibra Ejemplo: un registro de 18 riesgos con un puntaje de 1 a 25, controles proporcionales al puntaje, los límites que le pone a los agentes de IA y una cuenta que explica por qué la obra que falta, la ruta de Este y Puerto, se paga sola en 16 meses. Harás dos laboratorios, la lista de implantación y una práctica con datos del caso.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/43-t06-riesgos-y-cumplimiento.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

## La idea con una analogía, y qué no es este sistema

Piensa en los frenos de una bicicleta en una bajada de montaña. Quien no los tiene baja despacio y con miedo; quien los tiene, baja rápido porque sabe que puede parar. Los frenos no están para detener la bicicleta, sino para que se pueda ir deprisa. Una empresa que quiere darles autonomía a sus asistentes automáticos, lanzar ofertas en una semana o crecer a +5 % al mes necesita esos frenos, y necesita saber de antemano dónde están y hasta dónde frenan.

**T06 Gestión de Riesgos y Cumplimiento** es el sistema de los frenos. Es un **sistema orientado a resultados** (*outcome-oriented system*): personas, agentes de **IA** (*Artificial Intelligence*, inteligencia artificial: programas que leen datos y proponen o hacen tareas acotadas), reglas e interfaces con un **resultado** (*outcome*) propio, una dueña y un ciclo cerrado. Su resultado es que ningún riesgo grave quede sin control probado ni sin dueño. Una **actividad** (*activity*), en cambio, es lo que se hace para lograrlo: revisar, auditar, firmar políticas. Las actividades son medios; el sistema se gobierna por el resultado.

Tres cosas que T06 **no** es, según el criterio del [capítulo 6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html):

- **No es un departamento ni «el área del no».** Mercedes Lara y su analista son pocas personas; el sistema vive en los dueños de cada riesgo, que son los dueños de cada sistema. T06 no veta: mide, controla en proporción y escala.
- **No es un software.** El software de un telco se cuenta en «Arquitectura de los sistemas de un telco» ([curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/)); aquí «sistema» es un resultado con dueña y ciclo cerrado.
- **No es una lista de políticas.** Una política que nadie prueba no es un control.

Una advertencia: este expediente **no enumera leyes**. Cada país tiene las suyas; T06 registra solo las que el área legal confirma.

*Una propuesta, no una norma.* El modelo de 35 sistemas, la ficha de 12 componentes y las 8 etapas son una propuesta de este caso. Fibra Ejemplo es ficticia y su historia (enero de 2027 a marzo de 2028) es ficción: las cifras son ilustrativas.

## Ficha ejecutiva

La ficha ejecutiva (`FAS_EXEC`) cabe en una tabla. Es lo primero que lee quien llega al expediente.

| Campo | T06 en Fibra Ejemplo |
|---|---|
| Propósito | Saber qué puede salir mal, cuánto costaría y qué control hay, proporcional al riesgo y con un dueño |
| Resultado | Riesgos graves residuales: de 4 (diciembre de 2026, reconstruido) a ninguno sin plan aprobado |
| Brecha en diciembre de 2027 | 1 riesgo grave: las rutas de Este y Puerto comparten cable; tiene dueño y plazo, 31 de marzo de 2028 |
| Dueña | Mercedes Lara, oficial de riesgos y cumplimiento (Irene aporta la seguridad) |
| Límites | Un control cuesta menos que lo que evita; el control es proporcional al puntaje; T06 no evalúa sus propios controles; no se inventan obligaciones legales |
| Decisión pendiente | `DEC-T06-004`: aprobar el apetito de riesgo propuesto (ningún riesgo grave sin plan y una pérdida esperada de hasta US$162.000 al año), en el comité de dirección de enero de 2028 |
| Próximos criterios | Cerrar la etapa 5 (controles aplicados) y la primera auditoría completa del primer trimestre de 2028 |

## Identidad y límites

T06 existe para que Fibra Ejemplo sepa qué le puede salir mal, cuánto le costaría y qué hace al respecto. Dentro del sistema quedan el **registro de riesgos** (18 en octubre de 2027), la escala de puntaje, los controles proporcionales, el monitoreo, el escalamiento, la auditoría independiente y el gobierno de riesgos de la IA. Quedan fuera operar la red (G01), atender incidentes de seguridad en tiempo real (Irene y G06), reparar (G02), cobrar (T10) y decidir qué riesgos asume la empresa: eso es de D01 y D02, que fijan el apetito.

T06 no recibe ninguna relación en el registro: los incidentes y hallazgos de los demás sistemas llegan como datos al registro de riesgos, no como un contrato del mapa. Entrega dos habilitaciones: restricciones y cumplimiento a la dirección de resultados (R047, a D02) y gobierno de riesgos de IA (R048, a T03).

*Diagrama: **Los vecinos de T06.** El sistema al centro. A la izquierda, en un recuadro punteado, lo que no tiene: el registro no le asigna ninguna relación de entrada. A la derecha lo que entrega, las dos de habilitación (naranja): R047, restricciones y cumplimiento, a Gestión de resultados (D02), y R048, gobierno de riesgos de IA, a IA y automatización (T03).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/43-t06-riesgos-y-cumplimiento.html#43-diagrama-1))

## Contrato de resultados

El **contrato de resultados** (*outcome contract*, `OUTCOMES.md`) fija qué se logra y dentro de qué límites; la ficha de cada indicador está en «Definir indicadores» ([la ficha técnica](https://aaramirez.github.io/definicion-de-indicadores/03-la-ficha-tecnica.html)) y el contrato mismo, en «Gestión por resultados con IA» ([capítulo 4](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html)). El de T06, `CR-T06 v1`, tiene un indicador principal y cuatro de apoyo.

**El indicador principal: riesgos graves residuales.** Un riesgo se puntúa multiplicando su **probabilidad** al año (de 1, menos del 5 %, a 5, más del 65 %) por su **impacto** (de 1, menos de US$10.000, a 5, más de US$1 millón). El **riesgo residual** es el que queda con los controles vigentes; el **inherente**, el que habría sin ellos. Un riesgo es grave si su puntaje residual es 15 o más.

`KPI.T06.RIESGOS_GRAVES_RESIDUALES` = número de riesgos del registro con puntaje residual (probabilidad × impacto) de 15 o más. La fuente es el registro de riesgos, revisado cada mes; los graves los evalúa alguien distinto del dueño del riesgo. A diciembre de 2026 el registro no existía y no había **línea base** (*baseline*, el punto de partida): en agosto de 2027 se **reconstruyó** con los hechos de esa fecha, y salieron **4 riesgos graves** de los 18 (las rutas de Sur y de Este y Puerto, la fuga de datos personales y un agente de IA que actuara fuera de política). En diciembre de 2027 queda **1**.

No hay un **apetito de riesgo** aprobado: la dirección no dijo cuánto está dispuesta a asumir, y por eso la **meta** (*target*, el valor que se quiere alcanzar) es una propuesta y no una cifra de la dirección. T06 propone una regla de dos partes: ningún riesgo grave sin plan aprobado y fecha, y una pérdida esperada residual (probabilidad × impacto, sumada) de hasta el 1 % del **EBITDA** (*Earnings Before Interest, Taxes, Depreciation and Amortization*, resultado antes de intereses, impuestos, depreciación y amortización) anual, unos **US$162.000** al año. Se decide con `DEC-T06-004`.

| Indicador | Fórmula en palabras | Base | Meta | Alerta |
|---|---|---|---|---|
| `KPI.T06.RIESGOS_GRAVES_RESIDUALES` | Riesgos con probabilidad × impacto de 15 o más con los controles vigentes | 4 (dic. 2026, reconstruido) | 0 sin plan aprobado (propuesta) | cualquier riesgo nuevo en 15 o más |
| `KPI.T06.CONTROLES_EN_PLAZO` | Controles ejecutados en plazo ÷ controles programados | 71 % (oct. 2027) | ≥ 95 % | < 85 % |
| `KPI.T06.HALLAZGOS_GRAVES_ABIERTOS` | Hallazgos graves de auditoría sin cerrar | 0 | 0 | más de 0 |
| `KPI.T06.EVALUACION_DE_AGENTES` | Agentes que recomiendan o ejecutan con evaluación de riesgo vigente ÷ esos agentes | no existía | 100 % | < 100 % |
| `KPI.T06.TIEMPO_DE_ESCALAMIENTO` | Horas hábiles desde que un riesgo pasa a grave hasta que lo ve D02 | no existía | ≤ 24 horas | > 24 horas |

A diciembre de 2027 los controles en plazo están en 88 % y las evaluaciones de agentes, en 100 %. El tercero es el piso que S00 le pide a T06 (ningún hallazgo grave abierto) y recibe cada semana ([capítulo 18](https://aaramirez.github.io/telco-red-de-sistemas/18-s00-generacion-de-valor.html)).

Los **límites** (*guardrails*) son lo que no se puede degradar para llegar a la meta. Son cinco: un control no cuesta más que la exposición que evita; el control es proporcional al puntaje (un riesgo bajo no recibe un control de uno grave); ningún control bloquea un servicio sin que lo vea D02; T06 no evalúa sus propios controles (los prueba una auditoría independiente); y no se inventan obligaciones legales.

`CR-T06 v1` se firmó el martes 24 de agosto de 2027, al cerrar la etapa 1; el apetito queda para enero de 2028.

*Diagrama: **Tres zonas de control proporcional y cómo se movió el registro.** Grave (15 a 25 puntos): control probado, plan aprobado y revisión mensual; eran 4 riesgos en diciembre de 2026 y es 1 en diciembre de 2027. Medio (8 a 14): control con indicador y alerta; de 9 pasó a 8. Bajo (1 a 7): se acepta por escrito; de 5 pasó a 9. El total no cambia: son los 18 del registro.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/43-t06-riesgos-y-cumplimiento.html#43-diagrama-2))

## Modelo causal

El **modelo causal** (*causal model*) dice qué determina el resultado. La exposición residual de una empresa depende de las fuentes de riesgo que tiene y de los controles que le ponen. Cada **palanca** (*lever*) del sistema empuja uno de los factores de la tabla.

| Factor | Signo sobre la exposición residual | Rezago | Control | Evidencia |
|---|---|---|---|---|
| Riesgos operativos | + | Variable | Influenciable | Tres de los seis incidentes mayores de 2026 fueron cortes de terceros; dos rutas que comparten cable son una |
| Riesgos legales y regulatorios | + | Variable | Externo | Cada cambio de norma crea una restricción nueva; T06 solo registra las que el área legal confirma |
| Riesgos de seguridad | + | Inmediato | Influenciable | Un ataque de contraseñas desde `203.0.113.45` contra la OLT-NORTE-1 (una **OLT**, *Optical Line Terminal*, es el equipo de la central que da la fibra a un barrio) |
| Riesgos de privacidad | + | Variable | Influenciable | 100.000 clientes con datos personales; el derecho al olvido de Julio Rivero, el lunes 7 de diciembre de 2026 |
| Riesgos de terceros | + | 1 a 6 meses | Parcial | Contacto Uno atiende a todos los clientes; Cuadrillas del Valle aporta 13 de los 31 técnicos de mantenimiento |
| Riesgos de IA | + | Crece con cada agente | Directo | Cada agente nuevo puede actuar fuera de política; los límites los fija T06 con T03 |
| Controles efectivos | − | 1 a 3 meses | Directo | La segunda ruta de Sur bajó ese riesgo de 16 a 4 |
| Monitoreo y escalamiento | − | Días | Directo | La conmutación de la segunda ruta se probó el martes 8 de junio de 2027 |

*Diagrama: **El modelo causal de T06.** Seis familias de riesgo a la izquierda, en naranja, elevan la exposición: operativos, legales y regulatorios, de seguridad, de privacidad, de terceros y de IA. Dos factores en verde la reducen: los controles efectivos (rezago de uno a tres meses, control directo) y el monitoreo con escalamiento (días). Al centro, los riesgos graves residuales; a la derecha, las restricciones que T06 entrega a D02 (R047) y a T03 (R048). La flecha punteada devuelve cada hallazgo a los controles.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/43-t06-riesgos-y-cumplimiento.html#43-diagrama-3))

**Un registro de 18 con ocho a la vista.** Los ocho más expuestos; la probabilidad es al año y el impacto, el costo si ocurre (compensaciones, bajas extra, penalidades).

| N.º | Riesgo | Inherente (prob. × impacto) | Control | Residual |
|---|---|---|---|---|
| 1 | Corte de 12 horas de la central Sur (dos enlaces por el mismo cable) | 55 % × US$250.000 = 16 | Segunda ruta independiente (`CHG-1215`) | 5 % × US$30.000 = 4 |
| 2 | Corte de 4 horas que deja sin servicio a Este y Puerto (23.500 clientes) | 50 % × US$215.000 = 16 | Ninguno todavía: `DEC-G01-006` | 16 |
| 3 | Energía prolongada en una central | 25 % × US$220.000 = 12 | Baterías y generador | 10 % × US$60.000 = 6 |
| 4 | Fuga de datos personales de clientes | 25 % × US$1.200.000 = 15 | Acceso por rol; sin datos personales en el registro | 5 % × US$600.000 = 8 |
| 5 | Ataque a la facturación | 25 % × US$450.000 = 12 | Doble factor y copias fuera de línea | 5 % × US$300.000 = 8 |
| 6 | Aviso de cambio de precio defectuoso | 25 % × US$80.000 = 9 | Revisión de T06 antes de enviar | 3 % × US$80.000 = 3 |
| 7 | Un agente de IA actúa fuera de política | 50 % × US$250.000 = 16 | **Modo sombra** (*shadow mode*: el agente propone y no actúa), límites y evaluación previa | 10 % × US$80.000 = 6 |
| 8 | Atención caída un día | 25 % × US$300.000 = 12 | Sitio alterno de 12 agentes | 15 % × US$90.000 = 9 |

El riesgo 2 es el único que sigue grave. La **pérdida esperada** (*expected loss*) de un riesgo es probabilidad × impacto. Los ocho suman US$183.900 al año con los controles de hoy, por encima del apetito propuesto de US$162.000; el riesgo 2 solo (0,50 × 215.000 = US$107.500) es dos tercios de él.

> **Laboratorio interactivo: El mapa de calor**
>
> Mueve la probabilidad y el impacto de los ocho riesgos y mira cuáles exigen control. Empieza con «Diciembre de 2026: sin controles», pasa a «Diciembre de 2027: con controles» y mira cuáles pasan de grave a medio o bajo. Después prueba «Con la ruta de Este y Puerto construida»: ¿cuántos riesgos graves quedan?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/43-t06-riesgos-y-cumplimiento.html#43-lab-1

## Intervenciones y modo de operación

Cada causa prioritaria necesita una **intervención** (*intervention*): una acción con disparador, costo, efecto esperado y forma de revertirla (`OPERATING_MODEL.md`). T06 tiene cinco (`INT-T06-NN`).

| ID | Qué hace | Disparador | Costo | Efecto esperado | Reversión |
|---|---|---|---|---|---|
| `INT-T06-01` Evaluación | Evaluar el riesgo de un cambio (agente, oferta, proveedor, dato nuevo) con 12 preguntas, antes de lanzarlo | Todo cambio que toque dinero, datos personales o IA | 8 horas de analista por evaluación (unos US$300); unas 5 al mes | Un puntaje y un control propuesto en 10 días hábiles | Se simplifica si en dos trimestres ninguna evaluación cambió una decisión |
| `INT-T06-02` Controles | Diseñar y poner un control proporcional al puntaje | Riesgo con puntaje de 8 o más | Varía: la segunda ruta de Sur costó US$96.000 de **CAPEX** (*capital expenditure*, inversión; en G01) | Bajar el puntaje residual | Se retira un control que no baja el puntaje o que cuesta más que lo que evita |
| `INT-T06-03` Monitoreo | Un indicador y una alerta por riesgo; revisión mensual de graves y trimestral de medios | Cada mes, con el cierre | US$800 al mes del agente observador | Ver un riesgo que sube antes de que ocurra | Se apaga una alerta que no condujo a ninguna decisión en dos trimestres |
| `INT-T06-04` Escalamiento | Un riesgo grave sube a D02 en un día hábil, con su dueño y su plan | Puntaje residual de 15 o más | Sin costo incremental | Tiempo de escalamiento de 24 horas o menos | No aplica |
| `INT-T06-05` Auditoría | Un revisor independiente prueba una muestra de 12 controles | Cada trimestre, y tras un hallazgo | 40 horas al trimestre: US$1.500 (a US$37,5 la hora) | Hallazgos con evidencia, no opiniones | Se cambia la muestra si dos auditorías seguidas no encuentran nada |

*Diagrama: **El ciclo del riesgo en T06.** Seis pasos: identificar (el dueño del sistema declara el riesgo), evaluar (probabilidad por impacto, de 1 a 5 cada una), controlar (en proporción al puntaje), monitorear (indicador y alerta; el agente observador lee y no actúa), escalar (un riesgo grave sube a D02 en un día hábil) y auditar (un revisor independiente prueba los controles cada trimestre). La flecha punteada devuelve los hallazgos al registro. Un agente nuevo recorre el mismo ciclo en tres modos (sombra, recomendación y ejecución), con la evaluación de T06 en 10 días hábiles (`CI-R048`) antes de cada cambio de modo.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/43-t06-riesgos-y-cumplimiento.html#43-diagrama-4))

**Una cuenta que decide: la ruta de Este y Puerto.** La segunda ruta independiente para Este y Puerto es la decisión pendiente de G01 (`DEC-G01-006`, CAPEX de US$140.000); T06 la mira como un control. Hoy el riesgo 2 pierde en promedio 0,50 × US$215.000 = US$107.500 al año. Con la ruta, la probabilidad baja a 5 % y el impacto, a US$40.000 (la conmutación es casi inmediata): 0,05 × 40.000 = US$2.000. El control ahorra 107.500 − 2.000 = **US$105.500 al año**, y los US$140.000 se recuperan en 140.000 ÷ 105.500 = 1,33 años, unos **16 meses**. El CAPEX se registra en G01 y D03, y lo que se evita es una pérdida que no sale en el **OPEX** (*operating expenditure*, gasto operativo) hasta que ocurre.

**Modo de operación.** En modo normal corre el registro y la revisión mensual de los graves; en modo **alerta** (un riesgo sube a grave, un control vence con 15 días de atraso, un hallazgo grave) decide Mercedes; en **contingencia** (un incidente de seguridad o privacidad confirmado) actúan Mercedes e Irene con el procedimiento escrito. Si dos controles chocan, manda D04.

### Práctica (en la terminal): Puntúa un registro de riesgos, mide la pérdida esperada y decide si una ruta se paga

Vas a puntuar ocho riesgos de Fibra Ejemplo con la escala del caso, sumar su pérdida esperada contra el apetito propuesto de US$162.000 y calcular en cuántos meses se paga la ruta de Este y Puerto. Solo necesitas Python 3 (la biblioteca estándar, sin instalar nada). Guarda este programa como `riesgos.py`:

```
APETITO = 162_000  # propuesta: 1 % del EBITDA anual (US$16,2 millones)

# (riesgo, prob. inherente, impacto inherente, prob. residual, impacto residual)
RIESGOS = [
    ("1 Corte de 12 h en Sur", 0.55, 250_000, 0.05, 30_000),
    ("2 Corte de 4 h en Este y Puerto", 0.50, 215_000, 0.50, 215_000),
    ("3 Energía prolongada", 0.25, 220_000, 0.10, 60_000),
    ("4 Fuga de datos personales", 0.25, 1_200_000, 0.05, 600_000),
    ("5 Ataque a la facturación", 0.25, 450_000, 0.05, 300_000),
    ("6 Aviso de precio defectuoso", 0.25, 80_000, 0.03, 80_000),
    ("7 Agente de IA fuera de política", 0.50, 250_000, 0.10, 80_000),
    ("8 Atención caída un día", 0.25, 300_000, 0.15, 90_000),
]

def nivel_prob(p):
    for tope, nivel in ((0.05, 1), (0.15, 2), (0.35, 3), (0.65, 4)):
        if p < tope:
            return nivel
    return 5

def nivel_imp(i):
    for tope, nivel in ((10_000, 1), (50_000, 2), (200_000, 3), (1_000_000, 4)):
        if i < tope:
            return nivel
    return 5

def zona(puntaje):
    return "GRAVE" if puntaje >= 15 else ("medio" if puntaje >= 8 else "bajo")

def usd(x):
    return "US$" + f"{x:,.0f}".replace(",", ".")

def puntaje(p, i):
    return nivel_prob(p) * nivel_imp(i)

print("REGISTRO (inherente -> residual)")
graves_inh = graves_res = 0
perdida_res = 0.0
for nombre, pi, ii, pr, ir in RIESGOS:
    si, sr = puntaje(pi, ii), puntaje(pr, ir)
    graves_inh += si >= 15
    graves_res += sr >= 15
    perdida_res += pr * ir
    print(f"  {nombre}: {si} ({zona(si)}) -> {sr} ({zona(sr)}), pérdida esperada residual {usd(pr * ir)}")
print(f"  Graves: {graves_inh} inherentes, {graves_res} residual")
print(f"  Pérdida esperada residual de los ocho: {usd(perdida_res)} contra un apetito de {usd(APETITO)}")

print()
print("LA RUTA DE ESTE Y PUERTO")
hoy = 0.50 * 215_000
con_ruta = 0.05 * 40_000
ahorro = hoy - con_ruta
meses = 140_000 / ahorro * 12
print(f"  Pérdida esperada hoy: {usd(hoy)} al año; con la ruta: {usd(con_ruta)}")
print(f"  Ahorro: {usd(ahorro)} al año. CAPEX de US$140.000 se recupera en {meses:.0f} meses")
print(f"  Pérdida esperada de los ocho con la ruta: {usd(perdida_res - hoy + con_ruta)}")
```

```
# Windows
python riesgos.py

# macOS y Linux
python3 riesgos.py
```

1. Mira cuántos riesgos graves hay antes y después de los controles, y cuál sigue grave.
2. Cambia la probabilidad residual del riesgo 2 (y `hoy`) de `0.50` a `0.10`: ¿sigue grave? ¿Cuánto tarda en pagarse la ruta?
3. Cambia `APETITO` a `250_000` y mira si los ocho caben sin la ruta.

**Qué observar:** los controles bajan los graves de 4 a 1 y el que queda es el riesgo 2, que no tiene control. Los ocho suman US$183.900 de pérdida esperada, por encima del apetito de US$162.000; el riesgo 2 solo pesa US$107.500. Con la ruta se ahorran US$105.500 al año, los US$140.000 se recuperan en 16 meses y la pérdida esperada de los ocho baja a US$78.400, bajo el apetito. Con una probabilidad baja (punto 2) la ruta tarda unos 86 meses en pagarse y el riesgo se acepta por escrito: esa es la proporcionalidad.

## Capacidades

Una **capacidad** (*capability*) es algo que el sistema sabe o puede hacer, sin importar quién. Las de T06:

| Tipo | Capacidad | Existe / falta | Quién la presta |
|---|---|---|---|
| Humana | Evaluar el riesgo de un cambio y diseñar el control | Existe | Mercedes Lara y una analista de cumplimiento |
| Humana | Auditoría independiente de controles | Falta: una persona que no sea de T06 | D05 o un revisor externo; T06 pide |
| Datos | Registro de riesgos con probabilidad, impacto, control y dueño | Se construyó en la etapa 4 | T05 no: T06 con T01 |
| Datos | Incidentes de seguridad, privacidad y red con su causa | Existe | G06, G01 y T01 |
| Tecnología | Registro de riesgos, gestor de incidentes y registro de decisiones | Existe | G06 y T09 |
| Agentes de IA | `ag-t06-observador` (lee incidentes y controles vencidos) y `ag-t06-evaluador` (revisa que los agentes respeten sus límites) | En modo sombra desde octubre de 2027 | T03 |

## Roles

El **dueño del resultado** (*outcome owner*) es una persona: **Mercedes Lara**. Los **propietarios de cada riesgo** son los dueños de los sistemas donde vive (el del riesgo 2 es Víctor Montoya, el de la privacidad, Lorenzo Gil) y no son quienes lo evalúan.

| Rol | Quién | Dedicación a T06 | Decide |
|---|---|---|---|
| Dueña del resultado | Mercedes Lara | 65 % (5 % de D05, 10 % de I08, 5 % de I05, 5 % de G03 y 10 % de la comunidad) | Controles medios, qué se evalúa, qué se escala |
| Seguridad informática | Irene | 40 % | Controles de acceso y respuesta a incidentes |
| Analista de cumplimiento | Una persona del equipo | 100 % | Evaluaciones de bajo riesgo |
| Revisor independiente | De D05 o externo | 40 horas al trimestre, costadas en la auditoría | Conclusiones de la auditoría |
| Propietarios de riesgo | Los dueños de cada sistema | Según el riesgo | Aceptar un riesgo bajo; el plan de uno grave |
| Agentes de IA | `ag-t06-observador`, `ag-t06-evaluador` | Continua | Solo el nivel 1 |

El tiempo de Mercedes suma 100 %: 65 % a T06, 5 % a D05, 10 % a I08, 5 % a I05, 5 % a G03 y 10 % a su **comunidad profesional** (*chapter*), que cuida el oficio.

## Interfaces

Una **interfaz** (*interface*) es lo que un sistema le entrega a otro; el **contrato de interfaz** (*interface contract*) escribe cuánto, cuándo, con qué calidad y a quién se escala (el [capítulo 11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html) es el dueño de los tipos). Las de T06 son exactamente las del registro: ninguna de entrada y dos de salida.

| ID | Sentido | Tipo | Qué fluye | Contrato |
|---|---|---|---|---|
| R047 | De T06 a D02 | Habilitación | Restricciones y cumplimiento | `CI-R047`: el día 8 hábil de cada mes, las restricciones vigentes y el estado de cada control; un riesgo grave, en un día hábil |
| R048 | De T06 a T03 | Habilitación | Gobierno de riesgos de IA | `CI-R048`: evaluación de todo agente nuevo en 10 días hábiles y una revisión cada vez que cambia de modo |

**El contrato `CI-R048`.** T06 evalúa cada agente antes de que pase de sombra a recomendación y otra vez antes de ejecutar algo acotado, y define con T03 sus límites. T03 entrega el registro de cada llamada. Si T06 no responde en 10 días hábiles, el agente no avanza y T03 puede subir el retraso a D04. `DEC-T06-002` hizo la evaluación obligatoria desde el 5 de octubre de 2027.

**El contrato `CI-R047`.** D02 recibe cada mes las restricciones que los resultados no pueden violar (los límites de privacidad, los plazos de aviso, los topes de seguridad) y el estado de sus controles. T06 no le dice a D02 qué meta fijar, le dice qué límite no cruzar.

## Recursos

Los **recursos** son lo que el sistema necesita para operar: demanda, capacidad y costo.

| Recurso | Demanda / capacidad | Costo |
|---|---|---|
| Personas | 2,05 **FTE** (*Full-Time Equivalent*, equivalente a tiempo completo: una persona con todo su tiempo): Mercedes 0,65, Irene 0,4, analista 1,0 | US$12.300 al mes (2,05 × US$6.000 de costo cargado), ya en las líneas de sus áreas |
| Evaluaciones | Unas 5 al mes (8 horas cada una) | US$1.500 al mes |
| Auditoría independiente | 12 controles al trimestre, 40 horas | US$1.500 al trimestre (US$500 al mes, a US$37,5 la hora) |
| Agentes | Dos agentes | US$1.000 al mes de plataforma y modelo |
| Seguros y regulatorio (OPEX) | Lo que gobierna T06 en la línea «Otros» | Unos US$60.000 al mes, casi fijos |

La línea de **seguros y regulatorio** (seguros 20 y regulatorio 40, miles de US$ al mes) son unos 60, casi fijos, dentro de «Otros» (161 en diciembre de 2027). Los costos propios de T06 suman US$3.000 al mes (evaluaciones 1.500, auditoría 500, agentes 1.000); el costo de cada control se registra en el sistema que lo pone (la segunda ruta de Sur está en G01). Su beneficio es una pérdida evitada, que no se suma al EBITDA (sería un **doble conteo**, *double counting*). El CAPEX de T06 es cero.

**Demanda y capacidad.** T06 recibe cinco evaluaciones al mes y puede hacer ocho; es cuello de botella si pasa de 10 días hábiles (`CI-R048`).

## Decisiones y autonomía

La **autonomía acotada** (*bounded autonomy*) deja cada decisión en el nivel más bajo que no pone en riesgo el resultado. El [capítulo 12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html) explica los cuatro niveles.

| Nivel | Quién | Qué decide en T06 |
|---|---|---|
| 1. Automático | Los agentes | Clasificar un incidente, proponer un puntaje, avisar de un control vencido |
| 2. Operativo | La analista de cumplimiento | Aprobar una evaluación de bajo riesgo, pedir una corrección |
| 3. Dueña | Mercedes Lara | Un control para un riesgo medio, aceptar por escrito uno bajo, pausar un cambio en los dos casos fijos |
| 4. Gobierno | D02, D01, D03 | Aceptar un riesgo grave (D02); el apetito de riesgo (D01); más de US$25.000 de CAPEX para un control (D03) |

T06 **no veta**: pausa un cambio solo en dos casos fijados de antemano (datos personales sin base o consentimiento, y un agente que pasa de modo sin evaluación). Lo demás, lo mide y escala. **Acciones prohibidas** para un agente: cambiar sus propios límites, decidir algo irreversible sin aprobación humana, leer datos personales fuera de lo autorizado y escribirle a un cliente sin aprobación. El **escalamiento** (*escalation*) sube un nivel cuando un riesgo llega a 15 puntos, cuando un control lleva más de 15 días vencido o ante un hallazgo grave.

> **Laboratorio interactivo: Los límites de los agentes**
>
> Decide qué puede hacer sola una IA de retención: para cada una de las nueve acciones elige si está prohibida, si el agente recomienda y una persona aprueba, o si actúa sola. Mira el riesgo residual y las horas de personas que ahorra. Parte de «Modo sombra (enero de 2027)», pasa a «Política de diciembre de 2027» y prueba «Todo automático»: ¿qué acciones no se pueden dejar solas, y por qué?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/43-t06-riesgos-y-cumplimiento.html#43-lab-2

## Observabilidad

La **observabilidad** (*observability*) es poder ver el estado del sistema y sus causas con datos confiables. Cada alerta debe terminar en una decisión.

| Alerta | Umbral | Responsable | Decisión |
|---|---|---|---|
| Un riesgo sube a grave | Puntaje residual de 15 o más | Mercedes | Escalar a D02 en un día hábil con dueño y plan |
| Un control vence | Más de 15 días de atraso | Analista de cumplimiento | Ejecutarlo o reemplazarlo; avisar al dueño |
| Un hallazgo grave | Cualquiera, abierto | Mercedes | Aviso a D02 y a S00; plan en cinco días |
| Un agente cambia de modo sin evaluación | Cualquiera | `ag-t06-evaluador` | Pausar el cambio; avisar a Iván Carrasco |

Un dato ausente se muestra como desconocido, nunca como bueno: un riesgo sin revisión en tres meses está «sin revisar», no «en verde». El tablero (Metabase o Grafana, como ejemplos) muestra riesgos por zona, controles por vencer y hallazgos.

## Evaluación

La **evaluación** (`EVALUATION.md`) responde si un control funcionó, no solo si el riesgo bajó en el papel. Un puntaje que baja porque alguien cambió un número no prueba nada: hay que probar el control.

- **La segunda ruta de Sur (`INT-T06-02`).** Se probó con una conmutación real el martes 8 de junio de 2027: con el enlace principal desconectado en una ventana autorizada, el tráfico pasó a la segunda ruta y ningún cliente estuvo más de un minuto sin servicio. Es una **prueba directa** del control, y por eso el puntaje residual pasó de 16 a 4. Se probó una sola vez y con poco tráfico.
- **La primera auditoría independiente** (martes 26 de octubre de 2027) probó 12 controles: 9 funcionaron, 2 tuvieron un hallazgo medio y 1 no tenía evidencia. Ninguno fue grave, y por eso los hallazgos graves abiertos son 0.
- **Los límites de los agentes (`INT-T06-01`).** El registro de llamadas en modo sombra muestra qué habría hecho cada agente; antes de recomendar se comprobó que ninguna saliera de la política. Es una verificación contra reglas, no un efecto.
- **No hay una prueba de efecto** de la evaluación misma: no se sabe cuántos incidentes evitó.

Se **escala, pivota o detiene** con umbrales fijados antes: una auditoría con más de dos hallazgos medios en un control obliga a rediseñarlo; un hallazgo grave detiene el cambio y lo sube a D02.

## Aprendizaje y gobierno

El **aprendizaje** (`LEARNING.md`) cambia cómo se opera. T06 registra tres, que viajan a T08 ([capítulo 45](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html)):

- `APR-T06-001`: un riesgo sin dueño ni fecha no se mueve (el riesgo 2 estuvo 14 meses en la lista de pendientes de planta). Cambio: todo riesgo grave tiene dueño y fecha.
- `APR-T06-002`: una política sin prueba no es un control (de 12 controles auditados, 1 no tenía evidencia). Cambio: cada control lleva su prueba en el registro.
- `APR-T06-003`: evaluar antes es más barato que corregir después (8 horas contra semanas). Cambio: la evaluación de agentes es obligatoria y se pide a los diez días hábiles.

El **gobierno** (`GOVERNANCE.md`) fija cuándo se revisa y cuándo se rediseña: el contrato se versiona (`CR-T06 v1`, el 24 de agosto de 2027; la v2 llevará el apetito aprobado) y se revisa cada trimestre con D05. Un sistema de riesgos no se audita a sí mismo.

## Cómo se implementa, paso a paso

**Estado en diciembre de 2027.** T06 cerró la **etapa 4, instrumentar** (observable): el registro de 18 riesgos está cargado, el tablero se calcula solo y las alertas llevan a una decisión. Falta la etapa 5, **implementar**: 88 % de los controles está en plazo, falta el del riesgo 2 (`DEC-G01-006`) y no hay un revisor independiente permanente. T06 está en la ola 3 y empezó el lunes 2 de agosto de 2027.

Las **ocho etapas** del método, con lo que se hace en T06 (el [capítulo 10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) es el dueño del método):

| Etapa | Qué se hace | Quién | Plazo | Criterio que la cierra |
|---|---|---|---|---|
| 1. Definir | Línea base reconstruida, contrato y dueña | Mercedes Lara, Alicia Ferrán | 3 semanas | `CR-T06 v1` firmado |
| 2. Modelar | Registro de 18 riesgos y modelo causal | Mercedes, Irene, T01 | 5 semanas | Ocho factores con signo, rezago y evidencia |
| 3. Diseñar | Cinco intervenciones, roles y contratos (CI-R047, CI-R048) | Mercedes, Alberto Lugo, Iván Carrasco | 5 semanas | Modelo operativo y contratos aprobados |
| 4. Instrumentar | Registro con puntajes, alertas y agentes en modo sombra | T01, Iván Carrasco | 6 semanas | Indicadores solos, alertas probadas |
| 5. Implementar | Controles puestos, evaluación de agentes y auditoría | Mercedes, Irene, propietarios | 14 semanas | Los controles corren y se pueden revertir |
| 6. Validar | Probar los controles y comprobar límites | Revisor independiente | 6 semanas | Efecto probado y límites respetados |
| 7. Operar | Cadencia, escalamiento y riesgos graves en meta | Mercedes | Continuo | Ningún grave sin plan por seis meses |
| 8. Evolucionar | Pasar lecciones, versionar, revisar con D05 | Mercedes, Silvana Ocampo | Trimestral | Mejoras verificadas y versionadas |

> **Laboratorio interactivo: La lista de implantación de T06**
>
> Marca los pasos cumplidos de T06 y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Parte de «Diciembre de 2027» (etapa 4 cerrada) y desmarca un paso de la etapa 2: mira cómo el sistema retrocede aunque haya pasos cumplidos más adelante.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/43-t06-riesgos-y-cumplimiento.html#43-lab-3

## La tecnología que lo sostiene

Dónde vive cada pieza (las marcas son ejemplos públicos del mercado, a diciembre de 2026, nunca una recomendación):

- **Registro de riesgos y decisiones:** el registro **ESM** (*Enterprise System Management*, gestión de sistemas empresariales; lo describe el capítulo 55) guarda cada riesgo con su puntaje, control, dueño y evidencia; antes, una hoja de cálculo versionada.
- **Incidentes y cambios:** un gestor de servicios (ServiceNow o Jira Service Management) lleva el incidente, el problema y el cambio, y alimenta el registro.
- **Seguridad y accesos:** directorio, doble factor y copias fuera de línea, a cargo de Irene.
- **Datos y agentes:** el cálculo diario del puntaje (dbt o Apache Airflow) y los agentes `ag-t06-observador` y `ag-t06-evaluador` (LangGraph o Strands Agents).

Los **antecedentes públicos** son la norma [ISO 31000](https://en.wikipedia.org/wiki/ISO_31000) (de la *International Organization for Standardization*), el marco [COSO](https://www.coso.org/guidance-erm) (*Committee of Sponsoring Organizations of the Treadway Commission*), el [modelo de tres líneas del IIA](https://www.theiia.org/en/content/position-papers/2020/the-iias-three-lines-model-an-update-of-the-three-lines-of-defense/) (*Institute of Internal Auditors*; separa a quien gestiona el riesgo, quien lo supervisa y quien audita) y, para la IA, el [marco del NIST](https://www.nist.gov/itl/ai-risk-management-framework) (*National Institute of Standards and Technology*). Este caso los toma como inspiración.

## Traspaso

El **traspaso** es lo que queda dicho para quien lea el expediente después.

- **Decisiones tomadas:** `DEC-T06-001` (martes 24 de agosto de 2027): el control es proporcional y hay tres zonas. `DEC-T06-002` (martes 5 de octubre): todo agente se evalúa antes de recomendar (`CI-R048`). `DEC-T06-003` (martes 9 de noviembre): el riesgo grave de Este y Puerto se acepta temporalmente, con Víctor Montoya como dueño y plazo hasta el 31 de marzo de 2028.
- **Pendientes:** `DEC-T06-004` (el apetito, a D01 en enero de 2028); la auditoría independiente permanente; `DEC-G01-006` (la ruta de Este y Puerto, que cierra el riesgo 2).
- **Supuestos:** las probabilidades y los impactos de los ocho riesgos son del caso, no medidos; el registro de diciembre de 2026 es una reconstrucción de agosto de 2027; la ruta nueva baja el riesgo a 5 % y US$40.000.
- **Solicitudes a otros sistemas:** a G01, la decisión de la ruta de Este y Puerto antes del 31 de marzo de 2028; a T03, el registro de llamadas de cada agente y su modo; a T01, el cálculo diario del puntaje; a D02, el apetito en el comité de enero; a T08, registrar `APR-T06-001` a `003`.
- **El expediente para descargar:** el enlace «Descargar en Markdown» al pie de la página.

La idea clave: **un riesgo se gobierna con un puntaje, un dueño y un control proporcional: se controla lo que cuesta más que su control y se acepta por escrito el resto, porque los frenos existen para poder ir rápido.**

### Pruébate

- **¿Cómo se puntúa un riesgo y cuándo es grave?**
  Respuesta: Se multiplica la probabilidad al año por el impacto, cada una de 1 a 5; es grave si el puntaje residual (con los controles puestos) es 15 o más.
- **¿Por qué el riesgo de Este y Puerto sigue grave y el de Sur no?**
  Respuesta: Sur tiene una segunda ruta independiente, probada el 8 de junio de 2027, que bajó el puntaje de 16 a 4; Este y Puerto comparten cable y la ruta nueva está pendiente (`DEC-G01-006`).
- **¿En cuánto tiempo se paga la ruta de Este y Puerto y cómo se calcula?**
  Respuesta: En unos 16 meses: la pérdida esperada hoy es 0,50 × US$215.000 = US$107.500; con la ruta, 0,05 × US$40.000 = US$2.000; el ahorro de US$105.500 al año paga los US$140.000 en 1,33 años.
- **¿Puede T06 vetar un lanzamiento?**
  Respuesta: No: solo pausa en dos casos fijados de antemano (datos personales sin base o consentimiento, y un agente que cambia de modo sin evaluación); en lo demás, mide y escala.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es una matriz de riesgo y cuáles son sus límites para comparar riesgos distintos?
   Pista: busca «risk matrix limitations Cox».
2. ¿Qué es la pérdida esperada anualizada (*annualized loss expectancy*) y en qué se parece a la cuenta de este capítulo?
   Pista: busca «annualized loss expectancy».
3. ¿Qué es un indicador clave de riesgo (*key risk indicator*, KRI) y qué lo hace útil como alerta temprana?
   Pista: busca «key risk indicator KRI».
4. ¿Cómo se estima la probabilidad de un evento raro cuando casi no hay historia, como un corte de doce horas?
   Pista: busca «rare event probability expert elicitation».
5. ¿Qué es una simulación de Monte Carlo y cómo sirve para estimar pérdidas cuando los datos son inciertos?
   Pista: busca «Monte Carlo simulation risk».

### Para saber más

- [ISO 31000 (Wikipedia)](https://en.wikipedia.org/wiki/ISO_31000) · norma de gestión del riesgo
- [El modelo de las tres líneas del IIA (2020)](https://www.theiia.org/en/content/position-papers/2020/the-iias-three-lines-model-an-update-of-the-three-lines-of-defense/) · posición oficial
- [Marco de gestión de riesgos de IA del NIST](https://www.nist.gov/itl/ai-risk-management-framework) · para el gobierno de los agentes
- [Matriz de riesgo (Wikipedia)](https://en.wikipedia.org/wiki/Risk_matrix) · cómo se construye y qué no dice
