---
titulo: "El sistema orientado a resultados: ciclo cerrado, modelo causal y cinco niveles"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 07 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/07-el-sistema-orientado-a-resultados.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# El sistema orientado a resultados: ciclo cerrado, modelo causal y cinco niveles

*El miércoles 11 de agosto de 2027, día 8 hábil del mes, queda conciliado el cierre de julio: 613 bajas contra una meta interna de 475. Renata Silva no pregunta quién falló; pregunta qué causa explica el exceso y qué decide. Este capítulo muestra qué cambia en un sistema cuando se diseña desde el resultado: el modelo causal, el ciclo cerrado de seis pasos, los cinco niveles del diseño, el papel que conserva la jerarquía y las fases de vida del sistema. Harás dos laboratorios y una práctica en la terminal.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/07-el-sistema-orientado-a-resultados.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

**Caso de estudio ficticio.** Fibra Ejemplo y sus cifras son inventadas para enseñar. El miércoles 11 de agosto de 2027, el **día 8 hábil** de agosto, queda conciliado el cierre de julio. En una pantalla, **Renata Silva**, líder de retención, ve un número que no le gusta: **613 bajas**. La **meta** (*target*) interna de ese mes era **475** (el 0,45 % de los 105.636 clientes del inicio de julio) y el límite estricto, **528**. Está a 85 bajas del límite y a 138 de su meta.

En una empresa organizada por funciones, esa mañana empezaría con la pregunta «¿de quién es la culpa?», y cada área llegaría con su informe de actividades. Renata hace otras tres: **¿qué causa explica el exceso?**, **¿qué decidimos?** y **¿cómo vamos a saber si funcionó?** Esas tres preguntas son lo que cambia cuando un sistema se diseña desde el resultado y no desde la tarea. Este capítulo las ordena. El ciclo cerrado que las produce tiene antecedentes sólidos (la cibernética de Norbert Wiener, 1948, que se cuenta en el capítulo [2](https://aaramirez.github.io/telco-red-de-sistemas/02-el-pensamiento-sistemico.html)); los **cinco niveles** del diseño y las **cuatro fases de vida** son una propuesta de este caso, no una norma.

## De dirección, departamentos, cargos y actividades a resultado, palancas, sistemas, capacidades, personas y agentes

La anatomía de un sistema, la de las nueve partes del capítulo [5](https://aaramirez.github.io/telco-red-de-sistemas/05-que-es-un-sistema.html), **no cambia**. Lo que cambia es el principio con que se organiza la empresa alrededor de esa anatomía, es decir, por dónde se empieza a diseñar.

El diseño **tradicional** empieza arriba, por quién manda: la dirección define departamentos, cada departamento define cargos, cada cargo define actividades, y se espera que de la suma de actividades salga el resultado. Es directo, fácil de entender y bueno para organizar el trabajo repetitivo. Falla cuando el resultado depende de varias áreas a la vez, porque en ese diseño nadie lo tiene.

El diseño **por resultados** empieza por lo que se quiere lograr. De un **resultado** (*outcome*), por ejemplo un **churn** (*churn rate*, la tasa de bajas) menor al 0,5 %, se baja a las **palancas** (*levers*): las variables que la empresa puede mover y que a su vez mueven el resultado (retención, adquisición, precio, disponibilidad de la red). Cada palanca necesita un **sistema** que la mueva (I02 para la retención, I01 para la adquisición). Cada sistema necesita **capacidades** (*capabilities*): saber diagnosticar fallas, analizar datos, ofrecer una facilidad de pago. Y las capacidades las ponen **personas y agentes** de **IA** (*inteligencia artificial*, *artificial intelligence*). El capítulo [14](https://aaramirez.github.io/telco-red-de-sistemas/14-el-arbol-de-valor.html) construye el árbol de valor que lleva del **EBITDA** (*Earnings Before Interest, Taxes, Depreciation and Amortization*, resultado antes de intereses, impuestos, depreciación y amortización) a las palancas.

Un **sistema orientado a resultados** (*outcome-oriented system*) es entonces uno que se diseña, se mide y se gobierna por el resultado que produce, con cinco ingredientes que un sistema cualquiera podría no tener: un resultado propio con **línea base** (*baseline*, el punto de partida) y meta, un **modelo causal** (*causal model*) de lo que lo mueve, **sensores** que lo observan, **decisiones** con autoridad definida y **actuadores** (humanos, digitales y automáticos) que intervienen, todo cerrado en un ciclo que aprende.

*Diagrama: **Dos formas de diseñar.** A la izquierda, el diseño tradicional baja desde la dirección (Alberto Lugo) por departamentos, cargos y actividades, y termina en un resultado que «ojalá» salga. A la derecha, el diseño por resultados empieza en el resultado (churn menor al 0,5 %) y baja por palancas (retención, adquisición, precio), sistemas (I02, I01, I05, G03), capacidades (diagnóstico de fallas, analítica, agentes) y personas y agentes (Renata, Carlos, `ag-i02-predictor`). La diferencia está en dónde empieza el diseño.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/07-el-sistema-orientado-a-resultados.html#07-diagrama-1))

## La tabla del cambio: diseño, unidad, elemento central, responsabilidad, coordinación, control, decisiones, evaluación, mejora e IA

La mejor manera de ver qué cambia es poner lado a lado los dos diseños en diez dimensiones. La última columna lo aterriza en Fibra Ejemplo. Nada de lo de la izquierda es «malo»: es lo que sirve para organizar funciones, y por eso sigue existiendo.

| Dimensión | Diseño tradicional | Diseño por resultados | En Fibra Ejemplo |
|---|---|---|---|
| **Diseño** | Se parte de la dirección y se baja por departamentos | Se parte del resultado y se baja por palancas y sistemas | El churn se baja hasta I02 y sus vecinos, no hasta «la gerencia de retención» |
| **Unidad** | El departamento | El sistema de valor | I02 Retención de Clientes cruza cinco gerencias |
| **Elemento central** | El cargo | La capacidad y el rol | «Ingeniero de red» pasa a «diagnóstico de fallas, 30 % para I02» |
| **Responsabilidad** | Cumplir funciones y actividades | Producir y mantener un resultado | Renata responde por el churn, no por el número de llamadas |
| **Coordinación** | Jerarquía y reuniones | Interfaces con contrato | `CI-R014` (el **contrato de interfaz**, *interface contract*, entre G01 e I02) en lugar de «llámale al gerente de red» |
| **Control** | Supervisar personas | Observar el desempeño del sistema | Tablero de bajas por causa, no lista de tareas por persona |
| **Decisiones** | Se escala lo rutinario | Autonomía acotada; se escala la excepción | El agente propone, el operador decide hasta un tope, la **dueña del resultado** (*outcome owner*) pasa de él |
| **Evaluación** | Desempeño individual o del área | Contribución al resultado de todos | Metas compartidas de I02 y evidencia de cada intervención |
| **Mejora** | Optimizar cada área | Optimizar el sistema y aceptar compromisos entre partes | Atención acepta llamadas más largas si retienen |
| **IA** | Herramienta de cada persona | Capacidad integrada, con derechos y evaluación | `ag-i02-predictor`, con dueño humano y **modo sombra** (*shadow mode*: calcula y deja registro, pero no actúa) |

Dos filas merecen una explicación. **Responsabilidad**: en el diseño tradicional se responde por lo que se hace; aquí, por lo que se logra **dentro de lo que se puede controlar**. Nadie responde por el precio que fija la competencia, pero sí por la parte de las bajas que sus intervenciones pueden evitar. Y **autonomía acotada** (*bounded autonomy*): los equipos y los agentes pueden decidir solos dentro de límites escritos, y solo lo que los excede sube. Es la misma idea de la «autonomía de las partes con la cohesión del todo» del capítulo [3](https://aaramirez.github.io/telco-red-de-sistemas/03-la-empresa-como-sistema-viable.html).

> **Laboratorio interactivo: Tradicional u orientado a resultados**
>
> Cinco situaciones de un mes de Fibra Ejemplo (ventas que vende más de lo que se instala, una zona con fallas, la mora, un recorte de gasto de red y una llamada de baja). Para cada una elige la lógica tradicional (cada área cumple su meta) o la lógica por resultados. Mira el efecto sobre las bajas del mes, sobre el EBITDA y sobre las metas de cada área. Prueba «Todo tradicional» y «Todo por resultados» y fíjate en cuántas metas de área quedan en verde en cada caso.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/07-el-sistema-orientado-a-resultados.html#07-lab-2

## El ciclo cerrado: observar, diagnosticar, decidir, intervenir, evaluar y aprender

Un **ciclo cerrado** (*closed loop*) es un sistema que mide su resultado, lo compara con la meta, explica la diferencia, decide, actúa, comprueba el efecto y cambia algo de lo que hace. La palabra que lo resume es **retroalimentación** (*feedback*): la información sobre lo que se logró vuelve al principio y cambia la siguiente vuelta. Un termostato es el ejemplo mínimo; un sistema de retención es uno con más piezas. En vez de «mide, compara, corrige», aquí son seis pasos, con tres tipos de actuadores: **personas** (el operador que llama, la cuadrilla), **agentes** de IA (el que predice el riesgo) y **automatismos** (la regla que manda el aviso).

Los seis pasos con el cierre de julio de 2027:

1. **Observar.** El tablero muestra **613 bajas** contra una meta interna de 475 y un límite de 528: 0,58 % de churn. Los **sensores** son los indicadores y alertas. El indicador, o **KPI** (*Key Performance Indicator*, indicador clave de desempeño), es `KPI.I02.CHURN_MENSUAL`.
2. **Diagnosticar.** Se separa el exceso por causa (cada baja con una causa principal, para reconciliar).
3. **Decidir.** La dueña elige entre alternativas, incluida no hacer nada, según el costo y la capacidad.
4. **Intervenir.** Se ejecuta lo decidido con quienes tienen el oficio.
5. **Evaluar.** Se compara lo que pasó con lo que habría pasado sin la intervención.
6. **Aprender.** La lección cambia un procedimiento, un umbral, un guion o un contrato.

| Causa de baja | Real en julio | Meta interna | Exceso | Parte del exceso |
|---|---|---|---|---|
| Fallas recurrentes | 180 | 95 | +85 | 62 % |
| Precio y competencia | 127 | 106 | +21 | 15 % |
| Atención | 79 | 63 | +16 | 12 % |
| Mora y desconexión | 100 | 95 | +5 | 4 % |
| Mudanza | 90 | 84 | +6 | 4 % |
| Otras | 37 | 32 | +5 | 4 % |
| **Total** | **613** | **475** | **+138** | **≈ 100 %** (redondeado) |

El diagnóstico es casi inmediato: más de la mitad del exceso viene de la red. Renata no lo usa para culpar a nadie: lo usa para decidir. En la semana del cierre toma la decisión `DEC-I02-004`: **priorizar el diagnóstico de las fallas recurrentes con G01 y G02**. Eso activa la intervención que ya existe en el contrato `CI-R014`: la lista semanal de clientes con tres o más fallas en 30 días y el diagnóstico de G01 en 4 horas hábiles, más una revisión de causa raíz con G02. Para evaluar, I02 compara el mes siguiente: el exceso baja de **138 en julio a 86 en agosto y a 44 en septiembre**, que es el primer mes por debajo del 0,5 %. Y aprende: se ajusta el umbral de la lista y se registra la lección (el formato es `APR-I02-NNN`).

Un matiz honesto: que el exceso baje después de la intervención **no prueba** que haya sido la intervención. Por eso el paso «evaluar» exige una comparación (un **grupo de control** (*control group*, clientes parecidos a los tratados, a los que no se interviene), un período equivalente o ambos) y no un antes y un después. Cómo se hace bien se ve en el capítulo [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html).

*Diagrama: **El ciclo cerrado de I02 con el tablero de julio de 2027.** Fila de arriba, de izquierda a derecha: observar (613 bajas contra 475), diagnosticar (fallas recurrentes 180 contra 95, que son 85 de las 138 de exceso) y decidir (`DEC-I02-004`). Fila de abajo, de derecha a izquierda: intervenir (lista semanal y diagnóstico en 4 horas), evaluar (el exceso baja a 86 en agosto y 44 en septiembre) y aprender. La flecha punteada devuelve el aprendizaje al primer paso: la siguiente vuelta observa con otro umbral.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/07-el-sistema-orientado-a-resultados.html#07-diagrama-2))

> **Laboratorio interactivo: El ciclo cerrado**
>
> Recorre los seis pasos con el tablero de julio y simula los cinco meses siguientes. Parte de «Ciclo completo», que reproduce el año del caso, y apaga un paso a la vez. Mira cuáles tres pasos son indispensables (sin ellos el exceso crece), cuáles solo empeoran el resultado y en qué mes cumple el límite cada combinación.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/07-el-sistema-orientado-a-resultados.html#07-lab-1

La cadencia importa. El resultado cierra una vez al mes, pero las señales llegan todos los días, y un sistema que solo mirara el cierre mensual se enteraría tarde. Por eso hay alertas diarias, una revisión semanal por dueño y un comité mensual (el segundo martes). El capítulo [12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html) la detalla.

## Los cinco niveles: resultados, sistemas de valor, capacidades, roles y derechos de decisión, personas, agentes y recursos

Para organizar una empresa sin repartirla en cajas, el modelo la mira en cinco niveles que se diseñan en orden, cada uno a partir del de arriba:

1. **Resultados empresariales.** Qué valor se quiere producir y con qué límites. En Fibra Ejemplo son las tres metas de enero de 2027: churn menor al 0,5 %, ingresos +5 % al mes y un EBITDA explicable. Los fija la dirección (D01), con D02.
2. **Sistemas de valor.** Qué sistemas producen esos resultados. Son los 35 del mapa, cada uno con su dueño.
3. **Capacidades.** Qué hay que saber hacer para que los sistemas funcionen: diagnosticar fallas, analizar datos, diseñar ofertas, operar agentes. Cada capacidad tiene dueño y se presta a varios sistemas.
4. **Roles y derechos de decisión.** Quién puede qué. El descuento de retención del 20 % por seis meses lo puede ofrecer el operador dentro de un tope; por encima, decide la dueña; si compromete presupuesto, sube a gobierno. Este nivel es el que más se descuida y el que más conflictos evita.
5. **Personas, agentes y recursos.** Quiénes y con qué: Carlos Medina con su 30 %, el agente predictor, los US$38.000 de intervenciones del piloto.

*Diagrama: **Los cinco niveles con un ejemplo cada uno.** De arriba abajo: resultados (EBITDA explicable, ingresos +5 % al mes, churn menor al 0,5 %; los fija D01 con D02), sistemas de valor (35; sus dueños y D05 que revisa el diseño), capacidades (diagnóstico de fallas, analítica, plataforma de agentes; las presta su dueño), roles y derechos de decisión (dueña, analista, coordinador y lo que decide cada nivel; D02 y la dueña) y personas, agentes y recursos (Carlos al 30 %, `ag-i02-predictor`, US$38.000; los asigna D03).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/07-el-sistema-orientado-a-resultados.html#07-diagrama-3))

Una confusión posible: **estos cinco niveles de diseño no son los cuatro niveles de autonomía** del capítulo 12. Los cinco ordenan cómo se diseña la empresa; los cuatro (automático, operativo, dueño y gobierno) ordenan quién decide cada tipo de decisión. El nivel 4 de diseño es donde se escriben los de autonomía.

En la práctica, el diseño se hace de arriba hacia abajo y se revisa de abajo hacia arriba. Si una persona está sobrecargada (nivel 5), hay una capacidad mal dimensionada (nivel 3) o un sistema mal delimitado (nivel 2). Así se llega a la causa y no solo al síntoma. Los 35 expedientes recorren estos niveles en sus secciones; el capítulo [9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html) muestra cómo.

## La jerarquía no desaparece: deja de ser el mecanismo principal de coordinación

Una advertencia que el modelo repite: **no se elimina la jerarquía**. El organigrama sigue contratando, formando, evaluando el oficio, fijando estándares técnicos y repartiendo el presupuesto de cada área. Víctor Montoya sigue siendo el gerente de operaciones de red; Lidia Paz, la gerente de atención. Nadie cambia de jefe por el hecho de que exista I02.

Lo que cambia es **cómo se coordina el resultado**. En el diseño tradicional, para que red entregue lo que retención necesita, alguien tiene que escalar: Renata le pide a su jefe, que le pide al jefe de Víctor, que se lo pide a Víctor. Cada paso tarda y filtra. En el diseño por resultados, Renata y Víctor tienen un contrato de interfaz que dice qué se entrega, con qué calidad y en cuánto tiempo, y lo resuelven entre los dos; solo suben a D04 si no se ponen de acuerdo. La jerarquía queda para lo que sí es suya (la carrera de las personas, los estándares del oficio) y el contrato, para lo que cruza áreas.

Esto es una idea de Stafford Beer (*Brain of the Firm*, 1972): dar **autonomía** a las partes y conservar la **cohesión** del todo con coordinación, control y aprendizaje, sin que todo pase por el vértice. También evita el error contrario, que el caso nombra: reemplazar la jerarquía por **una matriz de comités**, donde cada decisión necesita seis firmas. El capítulo 12 cierra con ese riesgo.

*Diagrama: **La jerarquía y los contratos conviven.** Arriba, el organigrama: Alberto Lugo y cuatro gerencias (operaciones de red, atención, precios y producto, datos), que contratan, forman, evalúan y fijan estándares y presupuestos. Abajo, I02 con su dueña Renata Silva. Cuatro flechas, con el color del tipo de relación, llevan lo que cada gerencia presta: R014 de red (contribución operativa), R018 de atención (contribución operativa), R013 de precios (contribución operativa) y R036 de datos (habilitación). La jerarquía sigue; el resultado se coordina por contratos.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/07-el-sistema-orientado-a-resultados.html#07-diagrama-4))

> **En Fibra Ejemplo.** En agosto de 2027, Víctor Montoya y Renata Silva no se reúnen con sus jefes. Se reúnen entre ellos, un martes, con la lista de clientes con tres o más fallas: 38 zonas, 7 con una causa común (un conector sucio en una caja del mismo ducto). Víctor propone cambiar el orden de las cuadrillas para atender primero esas 7; Renata acepta aplazar una campaña de oferta en las mismas zonas, porque reparar es más barato que compensar. Quedan registradas dos decisiones y ninguna necesitó una reunión de gerentes. La historia es ficticia, y el costo de cada decisión sigue el contrato de interfaz, no una orden de arriba.

## Las fases de vida de un sistema: transformación, estabilización, adaptación y mejora; no se desmantela al lograr la meta

Un sistema pasa por cuatro fases, que no son etapas de un proyecto sino modos de operar:

- **Transformación**: la brecha es grande y hay que eliminar causas estructurales. El esfuerzo es máximo y los resultados mejoran rápido.
- **Estabilización**: la meta se alcanzó o está cerca, y el trabajo es prevenir desviaciones y detectar señales tempranas.
- **Adaptación**: el entorno cambia (la competencia, el precio, la tecnología) y el sistema ajusta sus reglas.
- **Mejora**: el resultado se mantiene con menos costo y más eficacia.

Fibra Ejemplo muestra las dos primeras en 2027. De enero a agosto, el churn baja de **1,50 % a 0,53 %**: transformación. En septiembre baja a **0,49 %** y se queda en torno a la meta interna (0,47 %, 0,46 % y 0,46 %): estabilización. El criterio de éxito del caso es **seis meses seguidos por debajo del 0,5 % sin deteriorar el margen**; a diciembre llevan cuatro, así que, si se sostiene, se cumpliría en **febrero de 2028**. Y entonces **no se desmonta** I02: se queda en estabilización, con otra intensidad y menos personas dedicadas, porque si se desarma, las bajas vuelven. Un sistema no desaparece porque logró su meta, y por eso un proyecto no es un sistema (capítulo [6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html)).

*Diagrama: **El churn de 2027 y las fases de vida.** La curva baja de 1,50 % en enero a 0,53 % en agosto (transformación, en azul) y se asienta en 0,49, 0,47, 0,46 y 0,46 % de septiembre a diciembre (estabilización, en verde), por debajo del límite de 0,5 % y cerca de la meta interna de 0,45 %. Si se sostiene, febrero de 2028 completa los seis meses seguidos. Abajo, las cuatro fases; adaptación y mejora, con borde punteado, todavía no ocurren.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/07-el-sistema-orientado-a-resultados.html#07-diagrama-5))

### Práctica (en la terminal): Leer el tablero de julio y el año 2027 con un programa de Python

Vas a calcular con un script (solo la biblioteca estándar, sin instalar nada) la brecha de julio por causa y, para cada mes de 2027, el límite estricto y la racha de meses seguidos por debajo del 0,5 %. Necesitas Python 3. Guarda este script como `ciclo.py`:

```
from math import ceil

# 1) El tablero de retención de julio de 2027: bajas reales contra la meta interna, por causa
causas = {            # real, meta
    "fallas recurrentes": (180, 95),
    "precio y competencia": (127, 106),
    "atención": (79, 63),
    "mora y desconexión": (100, 95),
    "mudanza": (90, 84),
    "otras": (37, 32),
}
exceso_total = sum(r - m for r, m in causas.values())
print("Bajas reales:", sum(r for r, m in causas.values()), "| meta interna:", sum(m for r, m in causas.values()),
      "| exceso:", exceso_total)
for nombre, (r, m) in sorted(causas.items(), key=lambda kv: kv[1][1] - kv[1][0]):
    print(f"  {nombre:22} real {r:4} meta {m:4} exceso {r - m:3} ({(r - m) / exceso_total:.0%} del exceso)")

# 2) El año 2027: ¿en qué mes se cumple el criterio de seis meses seguidos?
meses = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"]
base = [100000, 100300, 100846, 101657, 102762, 104102, 105636, 107323, 109154, 111119, 113197, 115376]
bajas = [1500, 1304, 1089, 895, 760, 666, 613, 569, 535, 522, 521, 531]
racha = 0
print()
for mes, b, x in zip(meses, base, bajas):
    limite = ceil(0.005 * b) - 1          # estrictamente menos de 0,5 %
    cumple = x <= limite
    racha = racha + 1 if cumple else 0
    print(f"{mes}: churn {x / b:6.2%} bajas {x:5} límite {limite:4} {'cumple' if cumple else 'no cumple':9} racha {racha}")
print(f"\nMeses seguidos bajo el límite a diciembre: {racha}. Faltan {max(0, 6 - racha)} para el criterio de seis.")
```

Después ejecútalo:

```
# Windows
python ciclo.py

# macOS y Linux
python3 ciclo.py
```

1. La primera parte debe decir que las bajas reales son 613, la meta interna 475 y el exceso 138, con fallas recurrentes en primer lugar (85, el 62 %).
2. La segunda parte debe mostrar `no cumple` hasta agosto, `cumple` en septiembre con una racha de 1 y una racha de 4 en diciembre, y que faltan 2 meses para el criterio.
3. Cambia las bajas de octubre de 522 a 560 y mira qué pasa con la racha.
4. Cambia el criterio: pon `limite = ceil(0.0045 * b) - 1` y mira si la racha empieza en algún mes con la meta interna. No empieza en ningún mes de 2027: de septiembre a diciembre los límites serían 491, 500, 509 y 519 bajas, y las bajas reales fueron 535, 522, 521 y 531.

**Qué observar:** el límite no es un porcentaje redondo: depende de los clientes que había al inicio de cada mes (499 con 100.000, 528 en julio, 576 en diciembre), y un solo mes malo reinicia la racha. Por eso el sistema lleva una meta interna por debajo del límite (el colchón entre la meta interna y el límite, que se ve en el paso 4) y por eso el criterio de seis meses se mira recién con el cierre conciliado del último mes.

> **En la práctica.** Cada paso del ciclo vive en una herramienta distinta, y el sistema no es ninguna de ellas. **Observar**: los datos salen del **BSS** (*Business Support Systems*, sistemas de soporte del negocio: bajas y altas), el **CRM** (*Customer Relationship Management*, gestión de la relación con clientes: motivos y casos), el **NMS** (*Network Management System*, sistema de gestión de red: alarmas y calidad de la red) y el **ERP** (*Enterprise Resource Planning*, planificación de recursos empresariales: costos), se limpian en una plataforma de datos y se muestran en un tablero; a diciembre de 2026, y solo como ejemplos del mercado, dbt y Apache Airflow para los datos, PostgreSQL o Snowflake para guardarlos y, para mostrarlos, herramientas de **BI** (*Business Intelligence*, inteligencia de negocios) como Power BI o Metabase, o de observabilidad como Grafana. **Diagnosticar y decidir**: las causas y las decisiones se registran en el registro de sistemas (capítulo 55). **Intervenir**: motores de flujo como Camunda o n8n lanzan el aviso, y la gestión de servicios (ServiceNow o Jira Service Management) lleva el ticket con G01. **Evaluar y aprender**: la comparación de tratados y control se hace en la plataforma de datos y la lección se guarda con su evidencia. El software del operador se explica en [«Arquitectura de los sistemas de un telco»](https://aaramirez.github.io/arquitectura-de-sistemas-telco/); la gestión de excepciones y el progreso contra el pronóstico, en [«Gestión por resultados con IA»](https://aaramirez.github.io/gestion-por-resultados/06-gestion-por-excepcion.html).

La idea clave: **Un sistema orientado a resultados mide, compara con la meta, explica la brecha, decide, actúa y aprende.**

### Pruébate

- **¿Qué tres preguntas hace Renata el 11 de agosto en lugar de «¿de quién es la culpa?»**
  Respuesta: ¿Qué causa explica el exceso?, ¿qué decidimos? y ¿cómo vamos a saber si funcionó? Son el diagnóstico, la decisión y la evaluación.
- **¿Qué cambia y qué no cambia en la anatomía de un sistema cuando se orienta a resultados?**
  Respuesta: No cambia la anatomía (propósito, elementos, interconexiones, entradas, transformación, salidas, límites, entorno y retroalimentación). Cambia el principio de organización: se parte del resultado y se baja por palancas, sistemas, capacidades y personas y agentes, en vez de partir de la dirección y bajar por departamentos y cargos.
- **Con el cierre de julio, ¿qué causa explica la mayor parte del exceso y cuánto pesa?**
  Respuesta: Las fallas recurrentes: 180 bajas contra una meta de 95, es decir, 85 de las 138 de exceso, el 62 %.
- **¿Por qué baja el exceso de 138 a 86 y a 44 no prueba por sí solo que la intervención funcionó?**
  Respuesta: Porque el mes siguiente podría haber mejorado por otras causas. Evaluar exige una comparación (un grupo de control o un período equivalente), no un antes y un después.
- **¿En qué se diferencian los cinco niveles de diseño de los cuatro niveles de autonomía?**
  Respuesta: Los cinco niveles (resultados, sistemas de valor, capacidades, roles y derechos de decisión, personas, agentes y recursos) ordenan cómo se diseña la empresa; los cuatro (automático, operativo, dueño y gobierno) ordenan quién decide cada tipo de decisión.
- **Cuando I02 cumple seis meses por debajo del 0,5 %, ¿se desmantela?**
  Respuesta: No. Pasa a estabilización y mantiene la vigilancia con menos dedicación, porque si se desarma las bajas vuelven.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es un sistema de control de lazo cerrado en ingeniería y en qué se diferencia de uno de lazo abierto?
   Pista: busca «closed-loop vs open-loop control system».
2. ¿Qué es la ley de la variedad requerida de Ashby y qué dice sobre cuántas respuestas necesita un sistema?
   Pista: busca «Ashby law of requisite variety».
3. ¿Qué es un grupo de control y por qué se asigna al azar?
   Pista: busca «randomized controlled trial control group».
4. ¿Qué es un modelo causal y cómo se diferencia de una correlación?
   Pista: busca «correlation vs causation causal diagram».
5. ¿Qué es el ciclo PDCA (planificar, hacer, verificar, actuar) y en qué se parece al ciclo cerrado de seis pasos?
   Pista: busca «PDCA Deming cycle».

### Para saber más

- [Gestión por resultados con IA: contrato de resultados](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html) · curso de la biblioteca
- [Gestión por resultados con IA: gestión por excepción](https://aaramirez.github.io/gestion-por-resultados/06-gestion-por-excepcion.html) · curso de la biblioteca
- [Cibernética: control y comunicación (Wikipedia)](https://en.wikipedia.org/wiki/Cybernetics:_Or_Control_and_Communication_in_the_Animal_and_the_Machine) · artículo
- [Modelo de sistema viable (Wikipedia)](https://en.wikipedia.org/wiki/Viable_system_model) · artículo
