---
titulo: "T08 Aprendizaje y Mejora Continua"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 45 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# T08 Aprendizaje y Mejora Continua

*En septiembre de 2027, Retención descubre que un descuento no retiene a quien tiene una falla sin arreglar: 9,1 % de bajas a 90 días contra 5,2 % si primero se corrige la falla. La lección se escribe en una página y se archiva. Tres meses después, la regla que corrige eso ya está publicada en el **CRM** (*Customer Relationship Management*, el sistema de contactos y casos), pero todavía no cumple 90 días y la política de ofertas sigue abierta. Este capítulo es el expediente de T08, el sistema que decide qué es un aprendizaje y qué es un documento: un registro de 46 lecciones, un indicador que cuenta solo las que cambiaron algo y siguen funcionando a los 90 días (55 % a diciembre de 2027), y las dos entregas que sacan las lecciones del cajón, a la dirección de evaluación y a Productividad. Harás dos laboratorios, la lista de implantación y una práctica con datos del caso.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

## La idea con una analogía, y qué no es este sistema

Piensa en una receta de la abuela que alguien por fin anota. Si el cuaderno se guarda en un cajón, la receta está «documentada» y la empresa de la familia no ha aprendido nada: el domingo siguiente se cocina igual de mal. Se aprendió cuando alguien cambió la receta pegada en la cocina, cuando el cambio se probó el domingo siguiente y cuando la hermana que cocina en otra casa también lo usa. El cuaderno es un documento; la receta que cambió y siguió cambiada es un aprendizaje.

**T08 Aprendizaje y Mejora Continua** es el sistema que separa los dos. Es un **sistema orientado a resultados** (*outcome-oriented system*): personas, agentes de **IA** (*Artificial Intelligence*, inteligencia artificial: programas que leen datos y proponen o hacen tareas acotadas), reglas e interfaces con un **resultado** (*outcome*) propio, una dueña y un ciclo cerrado. Su resultado es que las lecciones con evidencia cambien una regla, un proceso, una política o un modelo, y que el cambio siga en pie a los 90 días. Una **actividad** (*activity*), en cambio, es lo que se hace para lograrlo: escribir lecciones, hacer revisiones, organizar talleres. Las actividades son medios; el sistema se gobierna por el resultado.

Tres cosas que T08 **no** es, según el criterio del [capítulo 6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html):

- **No es un departamento de capacitación ni un archivo.** Elisa Navarro no dicta cursos ni guarda informes; depende de cada dueño, que es quien cambia su regla. T02 forma a las personas; T08 verifica que lo aprendido cambió algo.
- **No es un software.** Un gestor de documentos o una herramienta de experimentos son plataformas que T08 usa. El software se cuenta en «Arquitectura de los sistemas de un telco» ([curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/)); aquí «sistema» es un resultado con dueña y ciclo cerrado.
- **No es D05.** D05 (Evaluación y Adaptación Organizacional) decide si el diseño de los sistemas debe cambiar. T08 le entrega la evidencia de lo que ya cambió y de lo que no; no rediseña el mapa. Y no es G05: Productividad mide trabajo de bajo valor; T08 le pasa mejoras.

*Una propuesta, no una norma.* El modelo de 35 sistemas, la ficha de 12 componentes y las 8 etapas son una propuesta de este caso. Fibra Ejemplo es ficticia y su historia (enero de 2027 a marzo de 2028) es ficción: las cifras son ilustrativas.

## Ficha ejecutiva

La ficha ejecutiva (`FAS_EXEC`) cabe en una tabla. Es lo primero que lee quien llega al expediente.

| Campo | T08 en Fibra Ejemplo |
|---|---|
| Propósito | Que lo que la empresa descubre cambie una regla y siga cambiado, en vez de quedar escrito en un archivo |
| Resultado | Lecciones sostenidas: de 46 % (primera lectura, septiembre de 2027) a 70 % o más |
| Brecha en diciembre de 2027 | 55 %: 21 de 38 lecciones con más de 90 días; faltan 15 puntos porcentuales (pp), unas 6 lecciones |
| Dueña | Elisa Navarro, líder de mejora operativa (también dueña de G05) |
| Límites | Una lección sin evidencia no cuenta; no se cobran lecciones de otros sistemas como propias; ningún cambio se impone sin su dueño; los fracasos se registran igual que los éxitos |
| Decisión pendiente | `DEC-T08-004`: separar la verificación de T08 de la dueña (un agente evaluador y el analista de evaluación que T01 asigna) y que D05 revise si T08 y G05 deben fusionarse |
| Próximos criterios | Cerrar la etapa 5 (revisión trimestral con cada dueño) y bajar el tiempo de aprendizaje de 52 a 30 días |

## Identidad y límites

T08 existe para que Fibra Ejemplo no repita lo que ya aprendió ni olvide lo que le costó aprender. Dentro del sistema quedan el **registro de lecciones** (cada una con su evidencia, su cambio propuesto, su dueño y su verificación a 90 días), la revisión trimestral con cada dueño, la lista de lecciones por reutilizar en otros sistemas y la evaluación independiente de cuáles se sostuvieron. Quedan fuera hacer los experimentos (cada sistema, con T01), decidir el cambio (su dueño), formar a las personas (T02) y rediseñar los sistemas (D05).

El registro empezó en junio de 2027. Al 31 de diciembre de 2027 tiene **46 lecciones**; de ellas, **38 tienen más de 90 días**, que es el universo del indicador: una lección reciente todavía no se puede verificar. T08 acepta también las lecciones que otros sistemas ya registran por su cuenta, como las tres de Atención (`APR-G04-001` a `003`), sin una relación nueva en el registro: llegan como datos al registro de lecciones.

Caso de frontera: «la oferta del 20 % no retiene a quien tiene fallas». Descubrirlo es de I02; cambiar la política de ofertas, de I05; el guion de atención, de G04. Verificar que el cambio se hizo y sigue, y que otro sistema lo reutilice, es de T08.

La figura 1 muestra los vecinos: tres entradas (R073, R074 y R075, las tres de **retroalimentación**, *feedback*, en un color atenuado y línea punteada) y dos salidas de habilitación (R051 a D05 y R052 a G05).

*Diagrama: **Los vecinos de T08.** El sistema al centro. A la izquierda, lo que recibe, tres retroalimentaciones: R073, evidencia de intervenciones, de Retención (I02); R074, efectividad de adquisición, de Adquisición (I01); y R075, lecciones operativas, de Operación de red (G01). A la derecha lo que entrega, dos habilitaciones en naranja: R051, lecciones y evidencia, a Evaluación y adaptación (D05), y R052, mejoras operativas, a Productividad (G05).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html#45-diagrama-1))

## Contrato de resultados

El **contrato de resultados** (*outcome contract*, `OUTCOMES.md`) fija qué se logra y dentro de qué límites; la ficha de cada indicador está en «Definir indicadores» ([la ficha técnica](https://aaramirez.github.io/definicion-de-indicadores/03-la-ficha-tecnica.html)) y el contrato mismo, en «Gestión por resultados con IA» ([capítulo 4](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html)). El de T08, `CR-T08 v1`, tiene un indicador principal y cuatro de apoyo.

**El indicador principal: lecciones sostenidas.** Una lección cuenta si cambió algo y ese cambio se verificó a los 90 días; el resto son documentos. Cuenta lo que cambió, no lo que se escribió.

`KPI.T08.LECCIONES_SOSTENIDAS` = lecciones con más de 90 días de registro cuyo cambio se verificó a los 90 días ÷ lecciones con más de 90 días de registro. La fuente es el registro de lecciones, con la verificación hecha por alguien distinto del dueño del cambio. En diciembre de 2026 el sistema no existía y no hay **línea base** (*baseline*); la primera lectura es del 30 de septiembre de 2027, con 12 de 26 lecciones (46 %). En diciembre de 2027 son **21 de 38 (55 %)**. La **meta** (*target*, el valor que se quiere alcanzar) es **70 % o más** y la alerta, **menos de 50 %**.

| Indicador | Fórmula en palabras | Primera lectura | Dic. 2027 | Meta | Alerta |
|---|---|---|---|---|---|
| `KPI.T08.LECCIONES_SOSTENIDAS` | Lecciones con cambio verificado a 90 días ÷ lecciones de más de 90 días | 46 % (sep.) | 55 % | ≥ 70 % | < 50 % |
| `KPI.T08.REUTILIZACION` | Lecciones reutilizadas en otro sistema ÷ lecciones de más de 90 días | 15 % (sep.) | 24 % (9 de 38) | ≥ 30 % | < 15 % |
| `KPI.T08.TIEMPO_DE_APRENDIZAJE` | Mediana de días entre tener la evidencia y cambiar algo | 70 días (sep.) | 52 días | ≤ 30 días | > 60 días |
| `KPI.T08.EVIDENCIA_COMPARADA` | Lecciones cuya evidencia viene de una comparación ÷ lecciones de más de 90 días | 23 % (sep.) | 29 % (11 de 38) | ≥ 40 % | < 20 % |
| `KPI.T08.LECCIONES_SIN_DUENO` | Lecciones con cambio propuesto y sin dueño ni fecha | 5 (sep.) | 0 | 0 | más de 2 |

Los **límites** (*guardrails*) son lo que no se puede degradar para llegar a la meta. Son cuatro: una lección sin evidencia no entra al indicador (si no, se llenaría de opiniones); los fracasos y los experimentos que no funcionaron se registran igual que los éxitos (ocultarlos haría que se repitieran); T08 no cobra como propias las lecciones de otros sistemas (cada una se atribuye a quien la descubrió); y ningún cambio se impone: lo decide su dueño. El cuarto cuenta, porque el atajo más fácil sería cerrar lecciones cambiando reglas ajenas.

La meta de 70 % la propuso Elisa y la aprobó D02 el martes 18 de mayo de 2027 (`CR-T08 v1`, `DEC-T08-001`, que también fijó que una lección cuenta solo si cambia algo y se verifica a 90 días).

### Práctica (en la terminal): Calcula cuántas lecciones se sostienen, cuántas se reutilizan y cuánto se tarda en cambiar algo

Vas a calcular, con las 38 lecciones de más de 90 días, el indicador principal, la reutilización y el tiempo de aprendizaje. Solo necesitas Python 3 (la biblioteca estándar, sin instalar nada). Guarda este programa como `lecciones.py`:

```
from statistics import median

META_SOSTENIDAS = 0.70   # meta propuesta
ALERTA = 0.50
META_REUSO = 0.30

# (lecciones, cambió algo, verificada a 90 días, evidencia comparada, reutilizada)
GRUPOS = [
    (5, 1, 1, 1, 1),
    (3, 1, 1, 1, 0),
    (4, 1, 1, 0, 1),
    (9, 1, 1, 0, 0),
    (9, 1, 0, 0, 0),
    (3, 0, 0, 1, 0),
    (5, 0, 0, 0, 0),
]
# días entre tener la evidencia y cambiar algo, en las lecciones que cambiaron
DIAS = [9, 14, 18, 21, 25, 28, 30, 33, 36, 40, 44, 47, 49, 51, 51, 53, 55, 58, 60,
        63, 66, 70, 74, 79, 84, 90, 97, 105, 118, 140]

def pct(x):
    return f"{100 * x:.0f} %"

total = sum(g[0] for g in GRUPOS)
cambiaron = sum(g[0] for g in GRUPOS if g[1])
sostenidas = sum(g[0] for g in GRUPOS if g[2])
comparadas = sum(g[0] for g in GRUPOS if g[3])
reutilizadas = sum(g[0] for g in GRUPOS if g[4])
documentos = total - cambiaron

print(f"Lecciones con más de 90 días: {total}")
print(f"  Cambiaron algo: {cambiaron} ({pct(cambiaron / total)})")
print(f"  Sostenidas (cambio verificado a 90 días): {sostenidas} ({pct(sostenidas / total)}), meta {pct(META_SOSTENIDAS)}, alerta {pct(ALERTA)}")
print(f"  Con evidencia comparada: {comparadas} ({pct(comparadas / total)})")
print(f"  Reutilizadas en otro sistema: {reutilizadas} ({pct(reutilizadas / total)}), meta {pct(META_REUSO)}")
print(f"  Solo documentos: {documentos}")
print()
mediana = median(DIAS)
rapidas = sum(1 for d in DIAS if d <= 30)
print(f"Tiempo de aprendizaje: mediana de {mediana:.0f} días entre la evidencia y el cambio (meta: 30 o menos)")
print(f"  Cambios en 30 días o menos: {rapidas} de {len(DIAS)} ({pct(rapidas / len(DIAS))})")
print()
falta = round(META_SOSTENIDAS * total + 0.4999) - sostenidas
print(f"Para llegar a {pct(META_SOSTENIDAS)} faltan {falta} lecciones sostenidas sobre las mismas {total}")
estado = "alerta" if sostenidas / total < ALERTA else ("bajo la meta" if sostenidas / total < META_SOSTENIDAS else "en meta")
print(f"Estado del indicador: {estado}")
```

```
# Windows
python lecciones.py

# macOS y Linux
python3 lecciones.py
```

1. Mira cuántas lecciones cambiaron algo y cuántas se sostuvieron. ¿Por qué no coinciden?
2. Cambia el grupo `(9, 1, 0, 0, 0)` por `(9, 1, 1, 0, 0)`: ¿cuánto sube el indicador si se verifican las 9 pendientes? ¿Llega a 70 %?
3. Cambia el último grupo `(5, 0, 0, 0, 0)` por `(5, 1, 0, 0, 0)`: ¿qué pasa con el porcentaje que cambió y con el de sostenidas?
4. Reemplaza la lista `DIAS` por 30 valores de 20 días: ¿cuál es la mediana y qué dice la alerta?

**Qué observar:** 30 de las 38 lecciones cambiaron algo (79 %), pero solo 21 se verificaron a los 90 días (55 %): cambiar no es sostener. Faltan 6 sostenidas para llegar a 70 %. Solo 9 se reutilizaron (24 %) frente a una meta de 30 %, y 8 son documentos. La mediana de 52 días entre la evidencia y el cambio está lejos de los 30 de la meta: solo 7 de 30 cambios salieron a tiempo. Verificar las 9 pendientes llevaría el indicador a 79 %, pero solo vale si verifica un tercero y no quien cambió la regla.

## Modelo causal

El **modelo causal** (*causal model*) dice qué determina el resultado. Una lección se sostiene si la evidencia es buena, si hay un dueño con capacidad de cambiar, si otro sistema la reutiliza y si alguien verifica. Cada **palanca** (*lever*) del sistema empuja uno de los factores de la tabla.

| Factor | Signo sobre las lecciones sostenidas | Rezago | Control | Evidencia |
|---|---|---|---|---|
| Calidad de la evidencia | + | 1 a 3 meses | Influenciable | Solo 11 de 38 lecciones vienen de una comparación; las demás son observaciones |
| Experimentos | + | 2 a 4 meses | Parcial | I02 hizo el piloto de febrero a mayo de 2027; la lección de las fallas fue exploratoria |
| Transferencia a otros sistemas | + | 1 a 2 meses | Directo | 9 de 38 lecciones se reutilizaron |
| Capacidad de cambio del dueño | + | Variable | Externo | Una lección que pide cambiar el CRM compite con la cola de cambios de T09 |
| Verificación a 90 días | + | 3 meses | Directo | Sin ella, un cambio revierte sin que nadie lo note |

La evidencia de calidad (una comparación con un **grupo de control**, *control group*, el que no recibe el cambio, o un antes y después ajustado) es el factor que más pesa y el que menos se controla: no depende de T08, depende de que el sistema que descubre la lección haya diseñado bien su prueba.

*Diagrama: **El modelo causal de T08.** Cinco factores a la izquierda empujan el porcentaje de lecciones sostenidas: la calidad de la evidencia, los experimentos, la transferencia a otros sistemas, la capacidad de cambio del dueño y la verificación a 90 días. Cada caja dice su signo, rezago y grado de control. A la derecha, las dos entregas: R051 a D05 y R052 a G05. La flecha punteada devuelve las lecciones no sostenidas a la calidad de la evidencia.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html#45-diagrama-2))

**Una lección completa, de principio a fin.** Sigue `APR-I02-001`, la del descuento y las fallas. I02 midió entre los clientes tratados: quienes solo recibieron el descuento tuvieron 9,1 % de bajas a 90 días (330 clientes) y quienes primero tuvieron la falla corregida, 5,2 % (540). Era una evidencia **exploratoria**: nadie se asignó al azar. Lo que T08 hizo con ella:

1. Registró la lección con su evidencia y su límite (no es causal).
2. La llevó a la revisión trimestral con Renata Silva: el cambio es una **regla de precedencia** en el CRM, que impide ofrecer el descuento si el cliente tiene una falla abierta (`DEC-T08-003`, ya publicada).
3. Pidió a Fabián Mora (I05) cambiar la política de ofertas y a Lidia Paz (G04) el guion.
4. Verificará a los 90 días si la regla sigue y si los agentes la respetan.

A diciembre de 2027 el paso de I05, «cambiar la política de ofertas», sigue abierto, y la regla publicada no ha vivido 90 días: la lección no cuenta todavía como sostenida.

*Diagrama: **El camino de una lección.** Seis pasos de APR-I02-001: 1 el hallazgo de I02 (9,1 % contra 5,2 %), 2 el registro con su evidencia exploratoria, 3 la revisión trimestral con el dueño, 4 el cambio de la regla (precedencia en el CRM, ya publicada), 5 el traspaso a I05 y a G04 y 6 la verificación a 90 días. Los pasos hechos están en verde; el traspaso, en naranja, sigue abierto porque falta el cambio de la política de ofertas; la verificación, en gris, espera los 90 días.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html#45-diagrama-3))

> **Laboratorio interactivo: El registro de aprendizajes**
>
> Sigue una lección de I02 hasta el cambio que produjo y mira si se sostuvo. Elige dónde vive el cambio (una guía, una guía con revisión mensual, o una regla en el CRM) y si T08 verifica cada mes; mueve los meses desde el cambio y mira la adherencia y las bajas por cada 1.000 clientes con falla tratados. ¿Qué diferencia hay entre una guía que se escribió y una regla que vive en el sistema?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html#45-lab-1

## Intervenciones y modo de operación

Cada causa prioritaria necesita una **intervención** (*intervention*): una acción con disparador, costo, efecto esperado y forma de revertirla (`OPERATING_MODEL.md`). T08 tiene cuatro, con identificadores `INT-T08-NN`.

| ID | Qué hace | Disparador | Costo | Efecto esperado | Reversión |
|---|---|---|---|---|---|
| `INT-T08-01` Evaluar | Verificar a los 90 días si el cambio sigue y si hizo lo que se esperaba | Cada lección con un cambio de más de 90 días | 8 horas de analista por lección: unos US$300 | Un 55 % verificado que sube 5 pp por trimestre | Se baja la frecuencia si dos trimestres seguidos pasan de 80 % |
| `INT-T08-02` Documentar | Escribir cada lección con evidencia, límite, cambio, dueño y fecha en una página | Cada decisión de I02, G01, G04 y los demás que traen evidencia | 2 horas de analista | Cero lecciones sin dueño | Se retira la plantilla si añade más de 3 días de trabajo |
| `INT-T08-03` Actualizar | Cambiar el proceso, la política, el modelo o la **skill** (*skill*, el paquete de instrucciones que usa un agente de IA para una tarea) con su dueño | Una lección con evidencia y dueño | Del dueño del cambio | Cambio en 30 días o menos | Lo revierte el dueño con su registro de cambios |
| `INT-T08-04` Compartir | Revisar cada trimestre qué lección sirve en otro sistema y llevarla | Cada revisión trimestral | 4 horas por revisión | Reutilización de 30 % o más | Se suspende si la lección no aplica |

**La revisión trimestral.** Cada tres meses Elisa se sienta con cada dueño con la lista de sus lecciones: cuáles cambiaron algo, cuáles se sostuvieron, cuáles vencen y cuáles pueden servirle a otro. No es una auditoría: verifica otra persona, pero cambia el dueño.

**Modo de operación.** En modo normal corre el registro, la verificación a 90 días y la revisión trimestral. En modo **alerta** (el indicador baja de 50 % o aparece una lección sin dueño por más de 15 días) decide Elisa. Si dos cambios chocan (una regla de ventas que choca con una de Atención), manda D04 los lunes a las 9:00.

*Diagrama: **Del registro a la lección sostenida.** Un embudo de seis barras, con las lecciones del registro al 31 de diciembre de 2027: 46 registradas, 38 con más de 90 días, 30 que cambiaron algo, 21 verificadas a 90 días (sostenidas), 11 con evidencia comparada y 9 reutilizadas en otro sistema. Las cuatro últimas barras son criterios distintos sobre las 38: se solapan (una lección puede cambiar, verificarse, tener evidencia comparada y reutilizarse). Las 8 que no cambiaron nada son documentos.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html#45-diagrama-4))

## Capacidades

Una **capacidad** (*capability*) es algo que el sistema sabe o puede hacer, con independencia de quién lo haga. Las de T08:

| Tipo | Capacidad | Existe / falta | Quién la presta |
|---|---|---|---|
| Humana | Escribir una lección con evidencia y límite | Existe | Un analista de aprendizaje |
| Humana | Evaluar si una comparación es válida | Falta: independencia de la dueña | Un agente evaluador y el analista de evaluación que T01 asigna |
| Datos | Registro de lecciones con su evidencia, cambio, dueño y verificación | Se construyó en la etapa 4 | T08 con T01 |
| Datos | Registro de decisiones y de cambios de reglas | Existe | D02 y T09 |
| Tecnología | Gestor de documentos y registro de decisiones | Existe | T09 |
| Agentes de IA | `ag-t08-evaluador` (verifica a los 90 días si el cambio sigue) y `ag-t08-aprendizaje` (propone qué lección puede servir en otro sistema) | En **modo sombra** (*shadow mode*: el agente propone y no actúa) desde septiembre de 2027 | T03 |

## Roles

El **dueño del resultado** (*outcome owner*) es una persona: **Elisa Navarro**. No sustituye a los gerentes funcionales: el caso no borra el organigrama, le agrega los sistemas. Es dueña de dos sistemas que se entregan contratos entre sí (R052), y reparte su tiempo así: T08 40 %, G05 35 % ([capítulo 34](https://aaramirez.github.io/telco-red-de-sistemas/34-g05-productividad.html)), G04 10 %, D05 10 % y S03 5 %. El contrato se firma igual, con D02 de testigo.

| Rol | Quién | Dedicación a T08 | Decide |
|---|---|---|---|
| Dueña del resultado | Elisa Navarro | 40 % (el resto: G05 35 %, G04 10 %, D05 10 %, S03 5 %) | Qué lecciones se llevan a revisión, cuál es el cambio propuesto |
| Analista de aprendizaje | Una persona del equipo | 100 % | Cómo se escribe cada lección |
| Evaluación | El analista de evaluación que T01 asigna (equipo de evaluación de T01) | 10 % | Si la evidencia es una comparación válida |
| Dueños de las lecciones | Los dueños de cada sistema | Según la lección | Si el cambio se hace y cómo |
| Agentes de IA | `ag-t08-evaluador`, `ag-t08-aprendizaje` | Continua | Solo el nivel 1 |

Una dueña con dos sistemas que se pasan contratos podría verificar su propio trabajo. Por eso la verificación no es de Elisa: la hacen el agente evaluador y el analista de evaluación que T01 asigna, y Silvana Ocampo (D05) revisa si T08 y G05 deben seguir como sistemas separados. Eso es la decisión pendiente `DEC-T08-004`.

## Interfaces

Una **interfaz** (*interface*) es lo que un sistema le entrega a otro; el **contrato de interfaz** (*interface contract*) escribe cuánto, cuándo, con qué calidad y a quién se escala (el [capítulo 11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html) es el dueño de los tipos). Las de T08 son las cinco del registro: tres de entrada y dos de salida.

| ID | Sentido | Tipo | Qué fluye | Contrato |
|---|---|---|---|---|
| R073 | De I02 a T08 | Retroalimentación | Evidencia de intervenciones | Cada trimestre, lo hecho, lo comparado y el límite de la evidencia |
| R074 | De I01 a T08 | Retroalimentación | Efectividad de adquisición | Cada trimestre, qué canal y qué oferta funcionaron, con su coste por alta |
| R075 | De G01 a T08 | Retroalimentación | Lecciones operativas | Cada trimestre, las causas raíz de los incidentes y su cambio |
| R051 | De T08 a D05 | Habilitación | Lecciones y evidencia | Cada trimestre, el registro con lo sostenido y lo que no |
| R052 | De T08 a G05 | Habilitación | Mejoras operativas | Cada mes, las mejoras de proceso que salieron de las lecciones |

**La retroalimentación.** Las tres entradas no piden nada a T08: le cuentan lo que pasó para que aprenda. Una evidencia sin su límite («no se asignó al azar») no se registra. Si un sistema no manda su lección, T08 no la inventa: lo marca «sin lecciones este trimestre» y lo lleva a la revisión.

**El contrato con I02 (R073).** I02 entrega los resultados de sus intervenciones con la forma en que se midieron. El piloto de febrero a mayo de 2027 dejó la evidencia de `APR-I02-001` ([capítulo 23](https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html)).

**Las dos salidas.** A D05 (R051) va el registro con el resultado de cada verificación, para decidir si un sistema debe rediseñarse. A G05 (R052) van las mejoras de proceso que salen de las lecciones, ya con su dueño: no una lista de ahorros, y G05 las convierte en horas liberadas (para no contar dos veces).

## Recursos

Los **recursos** son lo que el sistema necesita para operar: demanda, capacidad y costo.

| Recurso | Demanda / capacidad | Costo |
|---|---|---|
| Personas | 1,5 **FTE** (*Full-Time Equivalent*, equivalente a tiempo completo: una persona con todo su tiempo): Elisa 0,4, analista 1,0, evaluación 0,1 | US$9.000 al mes (1,5 × US$6.000 de costo cargado), ya en las líneas de sus áreas |
| Registro de lecciones | Alojamiento y licencias | US$800 al mes, en la línea de tecnología (G06) |
| Verificaciones | Unas 12 al mes, 8 horas cada una: 96 horas | Ya dentro del tiempo de la analista y de la evaluación: no se suma aparte |
| Agentes | Dos agentes | US$900 al mes |

**Demanda y capacidad.** El registro recibe unas 3 lecciones nuevas al mes (8 en los últimos 90 días); cada una necesita 2 horas para escribirse y 8 para verificarse. Una analista de tiempo completo tiene unas 160 horas: sin las 6 de escribir, le caben hasta 19 verificaciones y hoy hace 12. Si con la ola 3 suben los sistemas con lecciones, el límite se llena hacia marzo de 2028. T08 no tiene **CAPEX** (*capital expenditure*, inversión) y su **OPEX** (*operating expenditure*, gasto operativo) propio es el del registro y los agentes: US$1.700 al mes. Su beneficio es el de los cambios de los demás y no se cuenta aquí, para no contarlo dos veces (**doble conteo**, *double counting*).

## Decisiones y autonomía

La **autonomía acotada** (*bounded autonomy*) deja cada decisión en el nivel más bajo que no pone en riesgo el resultado. El [capítulo 12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html) explica los cuatro niveles.

| Nivel | Quién | Qué decide en T08 |
|---|---|---|
| 1. Automático | Los agentes | Verificar que una regla siga en el CRM, clasificar una lección por tema, proponer una reutilización |
| 2. Operativo | La analista | Cómo se escribe una lección, a qué revisión se lleva, si la evidencia es suficiente para el registro |
| 3. Dueña | Elisa Navarro | Qué lecciones entran al indicador, cuál es el cambio propuesto, cuándo se reabre una lección |
| 4. Gobierno | D02, D05, D04 | Cambiar la meta (D02); si T08 y G05 se fusionan (D05); un choque entre dos cambios (D04) |

Las **acciones prohibidas** para un agente: cambiar una regla de otro sistema, marcar una lección como sostenida sin verificarla y cerrar una lección sin dueño. El **escalamiento** (*escalation*) sube un nivel si una lección con cambio vence 15 días sin dueño, o si el indicador baja de 50 %.

## Observabilidad

La **observabilidad** (*observability*) es poder ver el estado del sistema y sus causas con datos confiables. El diccionario de indicadores está en el contrato; cada alerta debe terminar en una decisión.

| Alerta | Umbral | Responsable | Decisión |
|---|---|---|---|
| Lecciones sostenidas | Menos de 50 % | Elisa | Revisar por qué no se sostienen y a qué sistema ayudar |
| Una lección sin dueño | Más de 15 días | Analista de aprendizaje | Asignarle un dueño o archivarla como documento |
| Tiempo de aprendizaje | Más de 60 días de mediana | Elisa | Ver qué cambios esperan al dueño |
| Un sistema sin lecciones | Un trimestre sin ninguna | Analista | Llevarlo a la revisión |

Un dato ausente se muestra como desconocido, nunca como bueno: una lección sin verificar en 90 días está «sin verificar», no «sostenida» ([calidad del dato](https://aaramirez.github.io/definicion-de-indicadores/10-calidad-del-dato.html)). El tablero muestra las 46 lecciones por estado (sostenidas, documentos, vencidas) y por sistema.

## Evaluación

La **evaluación** (`EVALUATION.md`) responde si una intervención funcionó, no solo si el resultado mejoró. En diciembre de 2027 T08 está en la etapa 4 y **no tiene una evaluación propia de efecto**. Lo que hay es evidencia observacional.

- **El 46 % de septiembre al 55 % de diciembre** es una mejora de 9 pp en un registro de seis meses cuyo universo cambia cada trimestre. No se atribuye a T08: parte es que las primeras lecciones eran las más fáciles de verificar.
- **La verificación a 90 días** es una **prueba directa**: se mira si la regla sigue en el CRM, si el guion cambió. No prueba que el cambio sirva, solo que sigue ahí.
- **No hay un grupo de control.** La revisión trimestral se aplica a todos los sistemas. Una comparación posible para 2028: aplicar la revisión a la mitad de los dueños en un trimestre y comparar la proporción sostenida (los dueños no son iguales).

Para el diseño de pruebas, véase «Analítica de datos para el negocio» ([pruebas **A/B**, que comparan dos versiones asignadas al azar](https://aaramirez.github.io/analitica-de-negocio/12-experimentos-ab.html)) y, para qué cuenta como un beneficio comprobado, «Gestión por resultados con IA» ([capítulo 13, aprender y mejorar](https://aaramirez.github.io/gestion-por-resultados/13-aprender-y-mejorar.html)).

> **Laboratorio interactivo: Aprender o archivar**
>
> Elige qué exige el sistema para contar una lección como aprendizaje y mira cuántas de las 38 lecciones con más de 90 días lo cumplen y cuántas quedan como documentos. Parte de «Basta un documento escrito» y pasa a «Cambió algo y se verificó»: ¿cuántas dejan de contar? ¿Qué pasa con el indicador si se exige también evidencia comparada?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html#45-lab-2

## Aprendizaje y gobierno

El **aprendizaje** (`LEARNING.md`) cambia cómo se opera. T08 también aprende de sí mismo, y lo registra:

- `APR-T08-001`: documentar no es aprender: 8 de las 38 lecciones nunca cambiaron nada. Cambio: el indicador cuenta solo las que cambiaron y se verificaron.
- `APR-T08-002`: una lección sin dueño ni fecha no se mueve (5 en septiembre, 0 en diciembre). Cambio: no se registra una lección sin ambos.
- `APR-T08-003`: la verificación hecha por quien cambió la regla sale siempre bien. Cambio: la verifica un tercero (el agente evaluador y el analista de evaluación que T01 asigna).

El **gobierno** (`GOVERNANCE.md`) fija cuándo se revisa y cuándo se rediseña: `CR-T08 v1` es del 18 de mayo de 2027; el contrato se revisa cada trimestre con D05 y se versiona. Queda abierta la fusión con G05: dos sistemas con la misma dueña y un contrato entre ambos (R052); separarlos da una verificación independiente, a costa de coordinación. D05 decide con `DEC-T08-004`.

## Cómo se implementa, paso a paso

**Estado en diciembre de 2027.** T08 cerró la **etapa 4, instrumentar** (observable): el registro de 46 lecciones se actualiza cada semana, la verificación a 90 días tiene su lista automática y las alertas llevan a una decisión. La etapa 5, **implementar**, va a medias: la revisión trimestral con los dueños ocurrió dos veces (septiembre y diciembre), pero la verificación independiente todavía no es permanente. T08 está en la ola 2 y empezó el lunes 3 de mayo de 2027.

Las **ocho etapas** del método, con lo que se hace en T08 (el [capítulo 10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) es el dueño del método):

| Etapa | Qué se hace | Quién | Plazo | Criterio que la cierra |
|---|---|---|---|---|
| 1. Definir | Qué es una lección sostenida, contrato y dueña | Elisa Navarro, Alicia Ferrán | 2 semanas | `CR-T08 v1` firmado |
| 2. Modelar | Modelo causal y primeras lecciones del registro | Elisa, analista de evaluación que T01 asigna | 4 semanas | Cinco factores con signo, rezago y evidencia |
| 3. Diseñar | Cuatro intervenciones, roles y cinco contratos | Elisa, Renata Silva, Víctor Montoya | 6 semanas | Modelo operativo y contratos aprobados |
| 4. Instrumentar | Registro, verificación a 90 días y agentes en sombra | T01, Iván Carrasco | 8 semanas | Indicadores solos y alertas probadas |
| 5. Implementar | Revisión trimestral con cada dueño y verificación independiente | Elisa, analista, evaluador | 12 semanas | La revisión corre y se puede revertir |
| 6. Validar | Comparar lecciones sostenidas con y sin revisión | Evaluador, analista de evaluación que T01 asigna | 6 semanas | Efecto probado y límites respetados |
| 7. Operar | Cadencia, excepciones y el indicador en meta | Elisa | Continuo | 70 % tres trimestres seguidos |
| 8. Evolucionar | Pasar lecciones, versionar, revisar con D05 | Elisa, Silvana Ocampo | Trimestral | Mejoras verificadas y versionadas |

> **Laboratorio interactivo: La lista de implantación de T08**
>
> Marca los pasos cumplidos de T08 y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Parte de «Diciembre de 2027» (etapa 4 cerrada) y desmarca un paso de la etapa 3: mira cómo el sistema retrocede aunque haya pasos cumplidos más adelante.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html#45-lab-3

## La tecnología que lo sostiene

Dónde vive cada pieza (las marcas son ejemplos públicos del mercado, a diciembre de 2026, nunca una recomendación):

- **Registro de lecciones y de decisiones:** el registro **ESM** (*Enterprise System Management*, gestión de sistemas empresariales; lo describe el capítulo 55) guarda cada lección con su evidencia, cambio, dueño y verificación; hasta que exista, una wiki o un gestor de documentos con plantilla (Confluence, Notion u otro) hace de registro.
- **Experimentos:** la herramienta de pruebas A/B o el análisis de grupos de control (en Python o R) de cada sistema; T08 guarda el resultado y su límite.
- **Incidentes y postmortems:** las revisiones de incidentes de G01 alimentan R075. Una práctica pública de referencia son los [postmortems sin culpa](https://sre.google/sre-book/postmortem-culture/) de Google SRE (*Site Reliability Engineering*, ingeniería de confiabilidad de sitios).
- **Plataforma de datos y de agentes:** la lista de verificaciones a 90 días (dbt o Apache Airflow como ejemplos) y los agentes `ag-t08-evaluador` y `ag-t08-aprendizaje` (LangGraph o Strands Agents).

Los **antecedentes públicos** de cómo aprende una organización son la idea de la [organización que aprende](https://en.wikipedia.org/wiki/Learning_organization) (Senge, 1990; Garvin, Edmondson y Gino, [«Is Yours a Learning Organization?», 2008](https://hbr.org/2008/03/is-yours-a-learning-organization)) y el ciclo [PDCA](https://en.wikipedia.org/wiki/PDCA) (*Plan, Do, Check, Act*: planificar, hacer, verificar, actuar) de Deming. Este caso los toma como inspiración.

## Traspaso

El **traspaso** es lo que queda dicho para quien lea el expediente después.

- **Decisiones tomadas:** `DEC-T08-001` (martes 18 de mayo de 2027): una lección cuenta solo si cambia algo y se verifica a 90 días. `DEC-T08-002` (martes 21 de septiembre): revisión trimestral con cada dueño. `DEC-T08-003` (martes 12 de octubre): la lección de I02 se convierte en una regla de precedencia en el CRM y se traspasa a I05 y a G04.
- **Pendientes:** `DEC-T08-004` (verificación independiente y revisión de D05 sobre la fusión con G05); el cambio de la política de ofertas de I05; llevar la reutilización de 24 % a 30 %; la meta del tiempo de aprendizaje de 52 a 30 días.
- **Supuestos:** los 46 registros y los 38 con más de 90 días son los del 31 de diciembre de 2027; la primera lectura de septiembre es una reconstrucción; los días entre evidencia y cambio son los de las 30 lecciones que cambiaron.
- **Solicitudes a otros sistemas:** a I02, I01 y G01, mandar sus lecciones cada trimestre con su límite de evidencia; a I05 y G04, cerrar el cambio de la lección `APR-I02-001`; a G05, convertir las mejoras de R052 en horas liberadas sin contarlas como ahorro; a D05, la decisión sobre T08 y G05.
- **El expediente para descargar:** el enlace «Descargar en Markdown» al pie de la página.

La idea clave: **una lección es un aprendizaje cuando cambió una regla, se verificó a los 90 días y otro la pudo reutilizar: todo lo demás es un documento.**

### Pruébate

- **¿Qué diferencia hay entre una lección documentada y una sostenida?**
  Respuesta: La documentada se escribió; la sostenida cambió algo (una regla, un proceso, una política o un modelo) y ese cambio se verificó a los 90 días.
- **¿Por qué 30 lecciones cambiaron algo y solo 21 se sostienen?**
  Respuesta: Porque cambiar no es sostener: 9 cambios no se verificaron a los 90 días, y sin verificación un cambio puede revertirse sin que nadie lo note.
- **¿Por qué `APR-I02-001` no cuenta todavía como sostenida?**
  Respuesta: Porque el cambio de la política de ofertas (I05) sigue abierto y la regla de precedencia no ha cumplido 90 días; además la evidencia es exploratoria, no causal.
- **¿Por qué no verifica Elisa sus propias lecciones?**
  Respuesta: Porque es dueña de T08 y de G05 y la verificación hecha por quien cambió siempre sale bien; la hacen un agente evaluador y el analista de evaluación que T01 asigna.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es una organización que aprende y qué disciplinas propuso Senge?
   Pista: busca «The Fifth Discipline learning organization».
2. ¿Qué diferencia hay entre aprendizaje de ciclo simple y de ciclo doble?
   Pista: busca «Argyris double-loop learning».
3. ¿Qué es un postmortem sin culpa y por qué ayuda a aprender de un incidente?
   Pista: busca «blameless postmortem».
4. ¿Qué es una diferencia en diferencias y cuándo permite estimar un efecto sin asignación al azar?
   Pista: busca «difference-in-differences».
5. ¿Qué es el efecto Hawthorne y por qué puede inflar la mejora de un programa que se anuncia con mucha atención?
   Pista: busca «Hawthorne effect».

### Para saber más

- [Is Yours a Learning Organization? (Garvin, Edmondson y Gino, HBR 2008)](https://hbr.org/2008/03/is-yours-a-learning-organization) · un diagnóstico de cómo aprende una empresa
- [Teaching Smart People How to Learn (Argyris, HBR 1991)](https://hbr.org/1991/05/teaching-smart-people-how-to-learn) · aprendizaje de ciclo simple y doble
- [Cultura de postmortem de Google SRE](https://sre.google/sre-book/postmortem-culture/) · aprender de los fallos sin buscar culpables
- [Learning organization (Wikipedia)](https://en.wikipedia.org/wiki/Learning_organization) · el concepto y sus fuentes
