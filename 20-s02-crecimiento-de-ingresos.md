---
titulo: "S02 Crecimiento de Ingresos"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 20 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# S02 Crecimiento de Ingresos

*El martes 12 de octubre de 2027, en el comité de resultados, Ciro Bermúdez presenta el cierre de septiembre: el ingreso recurrente mensual creció US$92.106, un 1,97 %. La meta era 5 %, es decir US$233.550. Faltaron US$141.444, y no están en un solo lugar: en cada palanca la brecha es distinta, y solo una de ellas es culpa de ventas. S02 es el sistema que suma las palancas de crecimiento, que no siempre apuntan al mismo lado, y las pone en un solo puente que el comité puede leer. Este capítulo es su expediente, con el puente a la meta y el real de septiembre. Harás dos laboratorios, la lista de implantación y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El martes 12 de octubre de 2027, a las 15:00, **Ciro Bermúdez**, gerente comercial de **Fibra Ejemplo**, abre el comité de resultados con una sola lámina: el puente de MRR de septiembre. Fibra Ejemplo es un operador de fibra **ficticio**: su historia, sus personas y todas sus cifras están inventadas para enseñar, y lo que sigue ocurre entre enero de 2027 y marzo de 2028. El MRR (*Monthly Recurring Revenue*, ingreso recurrente mensual) pasó de US$4.670.993 a US$4.763.099. Subió US$92.106, un 1,97 %, contra una meta de 5 %. El puente tiene seis barras y cada una dice algo distinto. Las altas nuevas aportaron US$97.020, de los US$140.130 que pedía su parte de la meta. La expansión, US$18.000 de US$70.065. El precio, nada: la subida de abril fue una sola vez. Y las bajas costaron US$22.894, casi lo previsto. La suma de las brechas es la brecha del mes: US$141.444.

Ciro no se defiende. Muestra el puente y propone qué barra va a qué reunión. Este es el expediente de **S02, Crecimiento de Ingresos**. Como todos los de la parte 4, sigue la anatomía de la **ficha de arquitectura del sistema** (*FAS, System Architecture Sheet*; la sigla FAS se usa como nombre propio del modelo; el capítulo [9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html) la explica): cada sección es uno o más de los 13 documentos y todo se puede descargar en Markdown. Cómo se lee un expediente está en el capítulo [17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html).

## La idea con una analogía, y qué no es este sistema

> **Imagínalo así.** Un tanque de agua con una llave abierta, varios grifos que lo llenan y varias fugas que lo vacían. Para que el nivel suba 5 % al mes no basta con abrir más la llave principal: hay que saber cuánta agua entra por cada grifo, cuánta sale por cada fuga y cuál es el techo del caño. Quien mira el tanque no es el que atiende cada grifo: es quien tiene un cuaderno con las seis entradas y salidas del mes, y puede decir cuál grifo está más lejos de su cuota. S02 es ese cuaderno y quien lo lee.

S02 es un **sistema orientado a resultados** (*outcome-oriented system*): personas, agentes de **IA** (*artificial intelligence*, inteligencia artificial), reglas e interfaces con un **resultado** (*outcome*) propio, un dueño y un **ciclo cerrado** (*closed loop*). Su resultado es el **crecimiento del MRR**: el cambio mensual del ingreso recurrente, expresado como puente de seis movimientos mutuamente excluyentes.

Qué **no** es S02, con la prueba del capítulo [6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html):

- **No es el área comercial.** Ciro Bermúdez es el gerente comercial, pero S02 es un resultado que cruza ventas, retención, precios, reactivación y expansión.
- **No es cada palanca.** Las altas son de I01, la retención de I02, la expansión de I03, la reactivación de I04 y el precio de I05. S02 las suma y ve cuál se queda atrás.
- **No es el CRM** (*Customer Relationship Management*, gestión de la relación con el cliente) **ni el sistema de facturación.** Son herramientas que usa. Sobre el software del operador, véase «[Arquitectura de los sistemas de un telco](https://aaramirez.github.io/arquitectura-de-sistemas-telco/)»; los «sistemas» de software no son los sistemas de este caso.
- **No es el EBITDA** (*Earnings Before Interest, Taxes, Depreciation and Amortization*, resultado antes de intereses, impuestos, depreciación y amortización). El EBITDA es de S01. S02 le entrega el ingreso, no el margen.
- **No fija el precio.** Ni el límite de la red. Ambas decisiones son de otros sistemas, y S02 las pone sobre la mesa.

Una advertencia que se repite: el modelo de 35 sistemas, la ficha de 12 componentes y las 8 etapas son **una propuesta de este caso, no una norma**.

## Ficha ejecutiva

| Campo | Valor |
|---|---|
| Sistema | S02 Crecimiento de Ingresos (`SYSTEM.md`, `FAS_EXEC`) |
| Propósito | Maximizar el crecimiento de ingresos recurrentes sin trasladar costos a otro sistema |
| Dueño del resultado (*outcome owner*) | Ciro Bermúdez, gerente comercial |
| Resultado principal | `KPI.S02.MRR_CRECIMIENTO`: variación mensual del MRR |
| Línea base (*baseline*) | MRR de US$4.200.000 y crecimiento de 0,29 % en enero de 2027 |
| Meta (*target*) | **+5 % al mes** (la fijó la dirección el lunes 4 de enero de 2027) |
| Real | Septiembre: +1,97 %. Diciembre: MRR de US$5.072.450 (+20,8 % sobre la base) |
| Brecha | Septiembre: −US$141.444 al mes. Diciembre: MRR 5.072 contra 7.543 de la meta compuesta |
| Decisión pendiente | `DEC-S02-003`: reformular la meta a una trayectoria con piso |
| Límites | Plazo de recuperación de la inversión de 12 meses o menos (propuesto); ninguna palanca trasladando costo a otro sistema |
| Ola e hito | Ola 1; primer puente publicado el viernes 5 de febrero de 2027 (el cierre de S01 se publica el 10) |
| Estado | Etapa 6 cerrada (efectivo); falta la etapa 7 (operar) |

**Próximos criterios de aceptación:** meta reformulada y aprobada por D01; el puente de septiembre repetido en tres cierres seguidos sin diferencias sin explicar; la restricción de instalación documentada en un caso de D03.

**La brecha, honestamente.** La meta de 5 % al mes, compuesta durante un año, daría 4,2 × 1,05¹² = **US$7,54 millones** de MRR en diciembre; el real fue 5,07. Esa meta no es un objetivo que se pueda cumplir con más esfuerzo: es un número que la capacidad de instalación no permite. S02 lo dice con las cuentas, no con una queja.

## Identidad y límites

El propósito de S02 es maximizar el crecimiento de ingresos recurrentes sin trasladar costos a otro sistema. Esa última frase es la que importa: un crecimiento comprado con instalaciones que G03 no puede hacer, o con descuentos que I05 no aprobó, no cuenta.

| Dentro de S02 | Fuera de S02 |
|---|---|
| El puente de MRR por movimiento | El precio y los planes (I05) |
| La meta de crecimiento y su distribución | La instalación (G03) |
| La brecha por palanca y su ruta de escalamiento | La retención (I02) |
| El ritmo comercial del mes | El EBITDA y el **OPEX** (*operating expenditure*, gasto operativo) (S01 y S03) |

Los vecinos de S02 están en la primera figura. Recibe nueve relaciones: las de las cinco palancas y la de aseguramiento de ingresos (I01, I02, I03, I04, I05 e I08, todas de **contribución operativa**: R004 a R008 y R012), la de datos de T01 (R034, analítica y pronósticos, **habilitación**) y las dos de gobierno de D02 y D03 (R062, contrato de crecimiento, y R065, recursos comprometidos). Entrega dos: R001, los ingresos, a S01 (**financiera**), y R071, ingresos y brechas, a D02 (**retroalimentación**).

*Diagrama: **Los vecinos de S02.** S02 al centro. A la izquierda lo que recibe: seis relaciones de contribución operativa (verde) de I01, I02, I03, I04, I05 e I08; R034, analítica y pronósticos (de T01, habilitación, naranja); R062 y R065, contrato de crecimiento y recursos comprometidos (de D02 y D03, gobierno, negro). A la derecha lo que entrega: R001, ingresos (a S01, financiera, azul) y R071, ingresos y brechas (a D02, retroalimentación, punteada). Abajo, la leyenda de los cinco tipos.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html#20-diagrama-1))

## Contrato de resultados

El **contrato de resultados** (*outcome contract*) de S02, `CR-S02 v1`, fija el indicador principal y los límites:

| Campo | `KPI.S02.MRR_CRECIMIENTO` |
|---|---|
| Fórmula | (MRR de cierre − MRR del cierre anterior) ÷ MRR del cierre anterior |
| Universo | Fibra óptica residencial, mes calendario cerrado |
| Fuente | **BSS** (*Business Support Systems*, sistemas de apoyo al negocio: facturación y clientes) conciliado con S01 |
| Línea base | 0,29 % en enero de 2027 (MRR de US$4.212.100 al cierre) |
| Meta | 5 % por mes (dirección, lunes 4 de enero de 2027) |
| Umbrales | Verde: 4,5 % o más. Amarillo: entre 2 % y 4,5 %. Rojo: menos de 2 % |
| Límites | Ninguna palanca crece trasladando costos; plazo de recuperación de 12 meses o menos (propuesto) |

**El puente de diseño.** La meta de US$210.000 (5 % de US$4,2 millones) se reparte en seis movimientos **mutuamente excluyentes**: cada dólar de MRR cae en una sola barra.

| Movimiento | Meta (US$) | Sistema que lo mueve |
|---|---|---|
| Nuevas altas: 3.000 × US$42 | +126.000 | I01 |
| Expansión (subidas de plan y adicionales) | +63.000 | I03 |
| Reactivación | +21.000 | I04 |
| Precio y planes | +33.600 | I05 |
| Bajas: 450 × US$42 | −18.900 | I02 |
| Contracción (bajadas de plan, descuentos) | −14.700 | S02 la gobierna; no tiene sistema propio |
| **Neto** | **+210.000** | **S02** |

**Dos reglas del puente.** La primera: las bajas se valoran al **ARPU** (*Average Revenue Per User*, ingreso promedio por cliente) del inicio del mes; las altas, a US$42. La segunda: I06 (canales) e I07 (portafolio) habilitan altas y expansión, pero **no suman aparte**: si sumaran, el mismo cliente nuevo valdría dos veces. I08 (aseguramiento de ingresos) es la excepción: corrige fugas de facturación, y se declara como categoría separada con su evidencia.

**El puente real de septiembre de 2027.** La meta de septiembre es 5 % sobre el MRR de agosto, US$4.670.993, es decir US$233.550, repartida con las mismas proporciones del diseño (60 %, 30 %, 10 %, 16 %, −9 %, −7 %). El real y la brecha de cada barra:

| Movimiento | Meta (US$) | Real (US$) | Brecha (US$) | Brecha en % de la meta |
|---|---|---|---|---|
| Nuevas altas | 140.130 | 97.020 | −43.110 | 31 % |
| Expansión | 70.065 | 18.000 | −52.065 | 74 % |
| Reactivación | 23.355 | 7.980 | −15.375 | 66 % |
| Precio y planes | 37.368 | 0 | −37.368 | 100 % |
| Bajas | −21.020 | −22.894 | −1.874 | 9 % |
| Contracción | −16.348 | −8.000 | +8.348 | a favor |
| **Neto** | **233.550** | **92.106** | **−141.444** | **61 %** |

Las altas nuevas fueron 2.310 (por 42, 97.020); la meta de altas pedía 3.336. Las reactivaciones, 190 (7.980). La expansión, 1.200 subidas de 200 a 500 por US$15 (18.000). El precio, cero. Las bajas, 535 al ARPU de agosto, US$42,79 (22.894). La contracción, US$8.000, la misma de todos los meses.

*Diagrama: **La meta y el real de septiembre de 2027, palanca por palanca.** Dos barras por movimiento: la meta (clara) y el real (oscura), en dólares. Nuevas altas 140.130 contra 97.020; expansión 70.065 contra 18.000; reactivación 23.355 contra 7.980; precio 37.368 contra 0; bajas −21.020 contra −22.894; contracción −16.348 contra −8.000. Abajo, el neto: meta +233.550, real +92.106, brecha −141.444.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html#20-diagrama-3))

**La regla de escalamiento.** Una palanca cuya brecha pasa del 30 % de su meta va a la reunión semanal de su dueño; una brecha total de más de un punto porcentual (US$46.710 sobre el MRR de agosto) va al comité de resultados de D02; y la decisión de poner recursos va a D03. En septiembre, cuatro palancas superan el 30 % y la brecha total es de tres puntos.

> **Laboratorio interactivo: El puente de septiembre**
>
> Arma tu propio puente de MRR con seis controles y compáralo con la meta de 5 %. Parte de la meta, de lo real, o de una mezcla tuya. Prueba cerrar la brecha solo con altas nuevas y mira cuántas serían necesarias.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html#20-lab-2

## Modelo causal

El **modelo causal** (*causal model*) de S02 separa una **identidad** de las **hipótesis**. La identidad es el puente: Δ MRR = nuevas + expansión + reactivación + precio − bajas − contracción. No hay que probarla, hay que contarla bien. Las hipótesis explican por qué cada barra vale lo que vale.

| Factor | Efecto en el MRR | Rezago | Control | Evidencia |
|---|---|---|---|---|
| Altas facturables (I01, limitadas por la capacidad de instalación de G03) | + | 1 a 2 meses | influenciable | **identidad**; capacidad de 1.800 altas en diciembre de 2026 y 2.500 en septiembre de 2027 |
| Reactivaciones (I04) | + | 1 mes | influenciable | 100 en enero; 190 en septiembre |
| Expansión: subidas de plan (I03) | + | 1 mes | influenciable | 500 subidas en enero; 1.200 en septiembre |
| Precio y planes (I05) | + | 1 mes, una vez; efecto en el **churn** (la tasa de bajas) a 2 o 3 meses | influenciable | +US$60.000 en abril (30.000 cuentas, US$2 cada una) |
| Churn: MRR perdido por bajas (I02) | − | 0 a 1 mes | influenciable | piloto de I02: 6,0 % contra 9,5 % de bajas a 90 días |
| Contracción: bajadas de plan y descuentos | − | 0 a 1 mes | directo | US$8.000 al mes, estable |
| Fugas de ingreso: servicio sin facturar (I08) | − | 1 a 3 meses | influenciable | aún sin contribución medida (etapa 4) |

**El tope.** La meta de 3.000 altas se alcanza con un embudo: 15.000 prospectos calificados por mes × 25 % de venta = 3.750 ventas × 80 % de activación = **3.000 altas**. Pero la capacidad de instalación era de **1.800** altas en diciembre de 2026. Crece con las cuadrillas (2.500 altas en septiembre de 2027 y 2.800 en diciembre) y sigue bajo las 3.000 de la meta: la restricción es G03, no ventas. Frente a la capacidad de diciembre de 2026, faltan 1.200 altas, que son US$50.400 de MRR. Es una **restricción** en el sentido de la teoría de restricciones: el sistema rinde lo que rinde su eslabón más angosto ([teoría de restricciones](https://en.wikipedia.org/wiki/Theory_of_constraints)). Mejorar ventas sin ampliar la instalación solo alarga la lista de espera.

*Diagrama: **El embudo de altas contra la capacidad de instalación.** De 15.000 prospectos calificados al mes, un 25 % compra (3.750 ventas) y un 80 % se activa (3.000 altas, la meta). Una línea marca la capacidad de diciembre de 2026: 1.800 altas al mes. Entre ambas hay 1.200 altas que el mercado pediría y la planta no puede entregar: US$50.400 de MRR por mes. La restricción es G03, no las ventas.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html#20-diagrama-4))

**Cuánto cuesta una alta.** Cada alta cuesta US$139 de mano de obra de instalación (OPEX) y US$220 de equipos y acometida (**CAPEX**, *capital expenditure*, inversión): **US$359**. Su contribución mensual es de unos US$22: el 60 % de un ingreso de US$37,2 sin impuesto, o US$22,3. Con ese ritmo, la **recuperación de la instalación y los equipos** tarda unos **16 meses** (359 ÷ 22,3 = 16,1). Si se suma el costo comercial de adquisición (**CAC**, *Customer Acquisition Cost*, US$164,7; véase la nota de la sección de recursos), el plazo completo sube a unos 23 meses. Cerrar la brecha de 1.200 altas al mes costaría US$166.800 de OPEX y US$264.000 de CAPEX **por mes**. Por eso el crecimiento no se «pide»: se compra, y tiene precio.

**La cuenta del interés compuesto.** Un 5 % mensual no es 60 % al año: es 1,05¹² − 1 = **79,6 %**. Para sostenerlo hay que sumar cada mes más altas que el anterior: en el mes 12 se necesitarían unas 9.300 altas (con bajas del 0,45 %) si todo el crecimiento viniera de altas, contra una capacidad de 1.800 en diciembre de 2026. El segundo laboratorio lo muestra. El crecimiento real de 2027 fue de unos 1,6 % mensuales en promedio.

*Diagrama: **El modelo causal de S02.** Siete factores llevan al crecimiento del MRR del mes: altas facturables (+, 1 a 2 meses, limitadas por G03), reactivaciones (+), expansión (+), precio y planes (+, con efecto en churn a 2 o 3 meses), churn (−), contracción (−) y fugas de ingreso (−). La suma de los movimientos es una identidad; las relaciones entre ellos son hipótesis.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html#20-diagrama-2))

> **Laboratorio interactivo: La meta compuesta contra la capacidad**
>
> Mueve la meta mensual y la capacidad de instalación, y mira cuánto MRR tendría la empresa a 1, 3, 6 y 12 meses y cuántas altas exigiría cada mes. Parte de 5 % y 1.800 altas (la capacidad de diciembre de 2026) y baja la meta hasta que la capacidad alcance.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html#20-lab-1

## Intervenciones y modo de operación

S02 opera cuatro **intervenciones** (*interventions*). La **palanca** (*lever*) del sistema es la forma de leer el puente y decidir qué barra se mueve primero.

| ID | Intervención | Disparador | Costo | Efecto esperado | Reversión |
|---|---|---|---|---|---|
| `INT-S02-01` | **Publicar el puente** de MRR por movimiento, sin impuesto, a S01 | Día 5 hábil de cada mes | 6 horas del analista y del agente | Un puente por mes que cuadra con el libro mayor | Corregir el mes anterior en el siguiente |
| `INT-S02-02` | **Escalar una palanca atrasada** (más de 30 % de su meta) a la reunión de su dueño | Cierre del puente | 1 hora de reunión | Un plan con fecha en dos semanas | Cerrar sin acción si resulta ser un error de dato |
| `INT-S02-03` | **Pedir recursos** a D03 con el costo por alta a la vista | Brecha total mayor a 1 punto | 2 horas de comité | Una decisión de más o menos cuadrillas | Retirar la solicitud |
| `INT-S02-04` | **Reformular la meta** como trayectoria con piso | Brecha mayor a 1 punto tres meses seguidos | Horas de D01 | Una meta que la capacidad permite | Mantener la meta anterior |

**Cómo se arma el puente de cada mes.** El día 1 hábil, el BSS corta y entrega altas, bajas, cambios de plan y cobros. El día 3, T10 cierra los libros. El día 5, el agente observador de S02 clasifica cada cliente en un solo movimiento: nueva alta, reactivación, expansión, precio, baja o contracción. El analista verifica los casos dudosos (un cliente que se va y vuelve en el mismo mes, por ejemplo) y el puente se publica a S01. La figura del cierre día por día está en el capítulo [19](https://aaramirez.github.io/telco-red-de-sistemas/19-s01-rentabilidad-operativa.html).

*Diagrama: **La trayectoria del MRR en 2027: meta contra real.** Dos líneas en millones de dólares: la meta compuesta al 5 % (punteada, de 4,20 a 7,54 en diciembre, +79,6 %) y el real (de 4,20 a 5,07, +20,8 %). La separación empieza en febrero y se amplía cada mes; en septiembre, la meta compuesta llega a 6,52 y el real, a 4,76.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html#20-diagrama-5))

> **En Fibra Ejemplo.** Episodio de Fibra Ejemplo. En abril de 2027 el MRR creció 2,55 %, el mejor mes del año, y no fue por las altas: Hogar 200 subió US$2 para 30.000 cuentas, con aviso de 30 días, y eso sumó US$60.000. Al mes siguiente, el crecimiento volvió a 1,37 %. El puente lo mostró sin ambigüedad: precio, +60.000, una vez. Sin el puente, el mes de abril habría parecido el comienzo de una tendencia; con él, fue una sola barra. La decisión de subir el precio es de I05 (`DEC-I05-001`) y S02 solo la registró.

### Práctica (en la terminal): Armar el puente de septiembre y comparar con la meta

Vas a correr un script de Python (solo la biblioteca estándar, sin instalar nada) que reconstruye el MRR de 2027 mes a mes con los movimientos del caso, arma el puente de septiembre, lo compara con la meta de 5 % y dice cuántas altas habrían hecho falta. Guarda el script como `puente_mrr.py`.

```
# El puente de MRR de septiembre de 2027: real contra meta (US$)
NUEVAS = [1700, 1740, 1780, 1860, 1950, 2040, 2130, 2220, 2310]
REACT = [100, 110, 120, 140, 150, 160, 170, 180, 190]
SUBIDAS = [500, 550, 600, 700, 800, 900, 1000, 1100, 1200]
BAJAS = [1500, 1304, 1089, 895, 760, 666, 613, 569, 535]
PRECIO = {3: 60_000}      # abril (índice 3): +US$60.000 una sola vez
CONTRACCION = 8_000

mrr, clientes = 4_200_000.0, 100_000
for m in range(9):
    arpu = mrr / clientes
    mov = {
        "nuevas altas": NUEVAS[m] * 42,
        "reactivación": REACT[m] * 42,
        "expansión": SUBIDAS[m] * 15,
        "precio y planes": PRECIO.get(m, 0),
        "bajas": -round(BAJAS[m] * arpu),
        "contracción": -CONTRACCION,
    }
    previo = mrr
    mrr += sum(mov.values())
    clientes += NUEVAS[m] + REACT[m] - BAJAS[m]

meta_total = round(0.05 * previo)
pesos = {"nuevas altas": 600, "expansión": 300, "reactivación": 100,
         "precio y planes": 160, "bajas": -90, "contracción": -70}   # milésimas de la meta
meta = {k: (1 if w > 0 else -1) * (abs(w) * meta_total // 1000) for k, w in pesos.items()}
meta["bajas"] = meta_total - sum(v for k, v in meta.items() if k != "bajas")   # el redondeo cuadra

print(f"MRR de agosto: {previo:,.0f}   meta de septiembre (5 %): {meta_total:,.0f}")
print(f"{'palanca':18s}{'meta':>10s}{'real':>10s}{'brecha':>10s}")
for k in pesos:
    print(f"{k:18s}{meta[k]:10,.0f}{mov[k]:10,.0f}{mov[k] - meta[k]:10,.0f}")
neto = sum(mov.values())
print(f"{'neto':18s}{meta_total:10,.0f}{neto:10,.0f}{neto - meta_total:10,.0f}")
print(f"crecimiento real: {neto / previo:.2%}; MRR de septiembre: {mrr:,.0f}")
print(f"altas nuevas que pedía la meta: {meta['nuevas altas'] / 42:,.0f}; hubo {NUEVAS[-1]:,}")
print(f"altas nuevas si solo ellas cerraran la brecha: {(mov['nuevas altas'] + meta_total - neto) / 42:,.0f}")
```

```
# Windows
python puente_mrr.py

# macOS y Linux
python3 puente_mrr.py
```

1. Corre el script y comprueba que el neto real es +92.106 y la brecha, −141.444.
2. Cambia `CONTRACCION = 8_000` a `16_348` y vuelve a correr: esa barra deja de ser favorable.
3. Agrega `4: 60_000` a `PRECIO` y mira qué pasa con el MRR de septiembre y la brecha.

**Qué observar:** la brecha total es de 141.444, pero la mayor parte no está en las altas: la expansión (−52.065) y el precio (−37.368) pesan más que las altas nuevas (−43.110). Las bajas casi cumplen la meta (−1.874) y la contracción incluso la supera. Por eso mejorar solo ventas no cierra la brecha: cerrar los 141.444 solo con altas exigiría unas 3.370 altas más (141.444 ÷ 42 = 3.368), unas 5.680 en total, y la capacidad no llega.

## Capacidades

Las **capacidades** (*capabilities*) de S02 salen del modelo causal y de las intervenciones, no de cargos.

| Capacidad | Tipo | Existe hoy | Quién la presta | Brecha |
|---|---|---|---|---|
| Clasificación de cada cliente en un solo movimiento | Datos y IA | Sí, desde marzo | T01 y T09 | Casos de borde a mano |
| Puente de MRR conciliado con el libro mayor | Datos | Sí | S01 y T10 | Ninguna |
| Embudo comercial por canal | Datos | Parcial | I01 | Cierra con I06 en la ola 3 |
| Capacidad de instalación por central y semana | Datos | Sí | G03 | Ninguna |
| Costo por alta (OPEX y CAPEX) | Conocimiento | Sí | S03 y T10 | Revisar cada trimestre |
| Simulación de escenarios de meta | IA | Prototipo en **modo sombra** (*shadow mode*: calcula, pero no recomienda en producción) | T01 | Calibrar con 12 meses |
| Reunión semanal con los dueños de las palancas | Humana | Sí | Ciro Bermúdez | Ninguna |

La brecha de datos que más importa es la **definición de ingreso**: S02 mide MRR (el stock de ingreso recurrente al cierre) y S01 mide ingreso reconocido (lo que se gana en el mes). Son números distintos y la decisión de cuál es la meta de la dirección sigue en `DEC-D01-001`, pendiente en este caso. Hasta que se resuelva, el MRR es la meta de S02 y el ingreso sin impuesto es el de S01.

## Roles

El dueño del resultado es una persona: **Ciro Bermúdez**. Los dueños de las palancas siguen en sus sistemas y nadie le reporta a Ciro: se coordinan con él por contrato.

| Rol | Persona o agente | Dedicación | Hace |
|---|---|---|---|
| Dueño del resultado | Ciro Bermúdez | 20 % | Firma el puente; preside la reunión semanal; escala |
| Altas nuevas y reactivación | Mariana Lozano (I01 e I04) | 5 % | Reporta sus dos barras |
| Retención | Renata Silva (I02) | 5 % | Reporta bajas por causa |
| Expansión | Arturo León (I03) | 5 % | Reporta subidas de plan |
| Precio y planes | Fabián Mora (I05) | 5 % | Reporta cambios de precio |
| Aseguramiento de ingresos | Ruth Benítez (I08) | 5 % | Reporta fugas corregidas |
| Instalación | Wilmer Acosta (G03) | 5 % | Reporta capacidad por semana |
| Datos | Lorenzo Gil (T01) | 5 % | Mantiene la clasificación en un solo movimiento |
| Observador | `ag-s02-observador` | Continuo | Arma el puente el día 5 |
| Analista causal | `ag-s02-analista` | Bajo demanda | Simula escenarios con las hipótesis |
| Evaluador | `ag-s02-evaluador` | Mensual | Compara la meta con el real |

Los agentes están en modo **recomienda con aprobación**: calculan y proponen, y un humano decide. Un agente nunca cambia un precio, un plan ni la meta de ninguna palanca.

## Interfaces

Las **interfaces** (*interfaces*) de S02 son once. Cada una tiene un **contrato de interfaz** (*interface contract*) con dos dueños. El capítulo [11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html) explica los cinco tipos.

| Relación | Sentido | Con | Tipo | Qué fluye | Contrato y compromiso |
|---|---|---|---|---|---|
| R004 | Entra | I01 | Contribución operativa | Altas nuevas | `CI-R004`: cierre del mes con cliente y fecha de activación |
| R005 | Entra | I02 | Contribución operativa | Bajas y retención | `CI-R005`: bajas por causa el día 3 hábil |
| R006 | Entra | I03 | Contribución operativa | Subidas de plan | `CI-R006`: cambios de plan del mes |
| R007 | Entra | I04 | Contribución operativa | Reactivaciones | `CI-R007`: reactivaciones confirmadas |
| R008 | Entra | I05 | Contribución operativa | Precio y planes | `CI-R008`: aviso 30 días antes de un cambio |
| R012 | Entra | I08 | Contribución operativa | Fugas corregidas | `CI-R012`: con evidencia y sin doble conteo |
| R034 | Entra | T01 | Habilitación | Analítica y pronósticos | `CI-R034`: cierre de datos el día 3 |
| R062 | Entra | D02 | Gobierno | Contrato de crecimiento | `CI-R062`: se revisa cada trimestre |
| R065 | Entra | D03 | Gobierno | Recursos comprometidos | `CI-R065`: respuesta a un pedido en 10 días hábiles |
| R001 | Sale | S01 | Financiera | Ingresos con el puente | `CI-R001`: día 5 hábil, sin impuesto |
| R071 | Sale | D02 | Retroalimentación | Ingresos y brechas | `CI-R071`: mensual |

**Una regla para las barras.** I08 corrige fugas de facturación, y una fuga corregida no es una alta. Por eso I08 se declara aparte, con su evidencia: si se sumara a las altas, ese mismo dólar tendría dos dueños. En septiembre, I08 todavía no contribuye: está en la etapa 4 de su implantación.

## Recursos

S02 no tiene línea de OPEX propia: el trabajo del analista y del agente va dentro de la línea de Comercial y marketing (US$280.000 al mes en diciembre de 2026: comisiones 150, campañas 130). Lo que sí gobierna es el **costo de crecer**:

| Concepto | Dic. 2026 | Sep. 2027 | Dic. 2027 |
|---|---|---|---|
| Altas del mes (nuevas y reactivaciones) | 1.800 | 2.500 | 2.800 |
| Instalación (US$139 por alta, OPEX, neto de ahorros) | 250 | 339 | 377 |
| Equipos y acometida (US$220 por alta, CAPEX) | 396 | 550 | 616 |
| Comisiones y campañas | 280 | 305 | 335 |
| Costo de adquisición por alta nueva (CAC)¹ | 164,7 | 132 | n. d. |

¹ El CAC, costo de adquisición de cliente, aquí es el gasto de comisiones y campañas dividido entre las altas nuevas: 280.000 ÷ 1.700 = US$164,7 en diciembre de 2026 (con las 1.700 nuevas de enero) y 305.000 ÷ 2.310 = US$132 en septiembre. No incluye la instalación; con ella, el costo de adquirir un cliente sube a unos US$304 de OPEX en diciembre de 2026 (164,7 + 139) y a unos US$270 en septiembre de 2027 (132 + 139).

**El límite propuesto:** el plazo de recuperación debe ser de 12 meses o menos. La recuperación de la instalación y los equipos (US$359 ÷ US$22,3 al mes) es de 16 meses, y con el CAC (US$164,7) el plazo completo sube a unos 23, así que el límite propuesto **no se cumple hoy**: es una señal para D03 de que crecer más rápido empeora la caja (capítulo [18](https://aaramirez.github.io/telco-red-de-sistemas/18-s00-generacion-de-valor.html)).

## Decisiones y autonomía

Los cuatro niveles de autonomía (capítulo [12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html)) quedan así en S02. **Escalamiento** (*escalation*) es subir la decisión al nivel que tiene la autoridad.

| Nivel | Quién | Qué decide |
|---|---|---|
| 1. Automático | `ag-s02-observador` | Clasifica clientes en un solo movimiento; marca una palanca atrasada |
| 2. Operativo | Analista de S02 | Resuelve los casos de borde; escribe la causa de la brecha |
| 3. Dueño | Ciro Bermúdez | Convoca la reunión de una palanca; propone una compensación entre palancas |
| 4. Gobierno | D02, D03, D01 | D02: el comité de resultados. D03: más cuadrillas o presupuesto. D01: reformular la meta |

**Lo que un agente nunca hace:** cambiar el precio de un plan, aprobar un descuento, mover cuadrillas o reformular la meta. Recomienda con las cuentas; decide una persona.

## Observabilidad

La **observabilidad** (*observability*) de S02 es el puente mismo, con un semáforo por barra.

| Indicador | Tipo | Fuente | Frecuencia | Alerta |
|---|---|---|---|---|
| `KPI.S02.MRR_CRECIMIENTO` | Resultado | BSS conciliado | Mensual | Menos de 2 % (rojo) |
| `KPI.S02.MRR_CIERRE` | Resultado | BSS | Mensual | Diferencia contra S01 |
| `KPI.S02.BRECHA_POR_PALANCA` | Causal | Puente | Mensual | Más de 30 % de la meta de una barra |
| `KPI.S02.ALTAS_VS_CAPACIDAD` | Causal | G03 y CRM | Semanal | Ventas por encima de la capacidad |
| `KPI.S02.CAC` | Salud | CRM y ERP | Mensual | Más de US$180 |
| `KPI.S02.PLAZO_RECUPERACION` | Salud | S03 y T10 | Trimestral | Más de 12 meses |
| `KPI.S02.CLIENTES_SIN_CLASIFICAR` | Salud | Datos | Diaria | Más de 0 al cierre |

Cada alerta termina en una decisión con dueño: la de palanca atrasada abre `INT-S02-02`. Una fuente caída no se muestra en verde: dice «sin dato». Los principios de las fichas de los indicadores están en «[Definir indicadores](https://aaramirez.github.io/definicion-de-indicadores/03-la-ficha-tecnica.html)».

## Evaluación

¿Cómo se prueba que S02 mejora algo? Tres pruebas, de menor a mayor peso. **Antes y después:** el crecimiento pasó de 0,29 % en enero a 1,97 % en septiembre. Pero no hay grupo de control (*control group*): es una sola empresa, y otros sistemas se movieron al mismo tiempo. **Calidad del puente:** el puente que S02 entrega a S01 cuadra con el libro mayor: la diferencia sin explicar bajó de US$25.000 en enero a US$100 en septiembre, y eso sí es del sistema. **Calidad del pronóstico:** el agente analista pronostica el MRR del mes siguiente; entre mayo y septiembre, su error medio fue de 0,4 puntos de crecimiento (dato ilustrativo).

Los **límites de la evaluación**: una palanca que cumple su meta traspasando costos (por ejemplo, altas que se instalan con horas extra de G03) no cuenta. Y S02 **no se atribuye** lo que es de una palanca: si el crecimiento sube por una campaña de I01, es de I01; lo que sí es de S02 es haberlo visto en el puente y haberlo contado una sola vez. Es una regla de **atribución** (*attribution*) para evitar el **doble conteo** (*double counting*).

## Aprendizaje y gobierno

`APR-S02-001`: la meta de 5 % se fijó sin mirar la capacidad de instalación; desde abril, la brecha se presenta con el tope de G03 al lado. `APR-S02-002`: el precio es un evento, no una tendencia: desde mayo se publica el crecimiento «sin precio» al lado del total. Cada cambio se versiona: el contrato pasó de `CR-S02 v1` a v1.1 en mayo.

El **gobierno** de S02: revisión trimestral con D05, y criterios de rediseño: si tres meses seguidos la brecha total supera un punto porcentual sin una decisión de D02 o D03, la meta se reformula (`INT-S02-04`); si una palanca nunca está atrasada, se revisa si su meta es demasiado baja.

## Cómo se implementa, paso a paso

El capítulo [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) explica el método de ocho etapas. S02 cerró seis.

| Etapa | Qué se hace | Quién | Cuánto tarda | Criterio que cierra |
|---|---|---|---|---|
| 1. Definir | Nombrar dueño; línea base y meta; contrato `CR-S02` | Ciro Bermúdez, Alicia Ferrán | 3 semanas | Contrato con dueño y fuente |
| 2. Modelar | Identidad del puente; siete factores; el tope de instalación | Ciro Bermúdez, Lorenzo Gil | 3 semanas | Resultado comprendido |
| 3. Diseñar | Intervenciones, roles y contratos con las seis palancas y D02, D03 | Ciro Bermúdez | 4 semanas | Modelo operativo aprobado |
| 4. Instrumentar | Clasificación en un solo movimiento; puente conciliado; agentes en sombra | T01, T09, T03 | 8 semanas | Observable |
| 5. Implementar | Primer puente publicado; reunión semanal | Ciro Bermúdez | 4 semanas | Operativo |
| 6. Validar | Comparar puente y libro mayor; revisar la meta | Analista, `ag-s02-evaluador` | 3 meses | Efectivo |
| 7. Operar | Puente mensual, escalamiento y metas con piso | Ciro Bermúdez | continuo | Bajo control |
| 8. Evolucionar | Cambiar la meta y las palancas con lo aprendido | D05, D01 | anual | Adaptativo |

La columna «Cuánto tarda» da el calendario de cada etapa con sus pasos en paralelo; los plazos de cada paso en el laboratorio de abajo no se suman uno tras otro.

> **Laboratorio interactivo: La lista de implantación de S02**
>
> Marca los pasos cumplidos y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Parte de «Diciembre de 2027» y verás por qué S02 cerró seis etapas: la que sigue es operar con una meta que la capacidad permita.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html#20-lab-3

## La tecnología que lo sostiene

| Pieza | Dónde vive | Ejemplos del mercado, a diciembre de 2026 |
|---|---|---|
| Altas, planes y cobros por cliente | BSS (facturación) y CRM | Salesforce, Microsoft Dynamics 365, HubSpot; el BSS del operador |
| Ingresos conciliados | ERP | SAP S/4HANA, Oracle NetSuite, Odoo |
| Clasificación en un movimiento y puente | Plataforma de datos | dbt y Apache Airflow sobre PostgreSQL o Snowflake |
| Capacidad de instalación | Sistema de órdenes de trabajo | los de gestión de cuadrillas; planta en OZMap |
| Tablero del puente | **BI** (*Business Intelligence*, inteligencia de negocio) | Power BI, Tableau, Metabase, Apache Superset |
| Registro de explicaciones y decisiones | Registro de la **gestión de sistemas empresariales** (*ESM, Enterprise System Management*) | capítulo [55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html) |
| Agentes | Plataforma de agentes | LangGraph, Strands Agents |

Las marcas son ejemplos públicos, no una recomendación. Sobre cómo las palancas de crecimiento se arman en un árbol sin doble conteo, véase «[Árboles de valor](https://aaramirez.github.io/arboles-de-valor/)».

## Traspaso

**Decisiones tomadas:** `DEC-S02-001` (el puente tiene seis movimientos mutuamente excluyentes; las bajas se valoran al ARPU del inicio del mes); `DEC-S02-002` (I08 se declara aparte, con evidencia, y I06 e I07 no suman aparte).

**Pendientes:** `DEC-S02-003`, reformular la meta de 5 % como trayectoria con piso (D01); `DEC-D01-001`, si la meta se mide con MRR o con ingreso reconocido; el límite de 12 meses de recuperación, que hoy no se cumple.

**Supuestos:** el MRR se aproxima al ingreso recurrente (sin ingresos no recurrentes); las bajas se valoran al ARPU del mes anterior; el error de pronóstico es ilustrativo.

**Solicitudes a otros sistemas:** a G03, la capacidad de instalación por semana; a I05, el aviso de 30 días antes de cada cambio de precio; a S01, la conciliación del puente el día 7; a D03, una decisión sobre cuadrillas con el costo por alta a la vista.

**El expediente para descargar:** al pie está el enlace «Descargar en Markdown», con este capítulo como plantilla de los 13 documentos.

La idea clave: **el crecimiento no se pide, se compone: cada dólar nuevo de ingreso viene de una palanca con dueño y con un tope, y la meta solo es honesta cuando cabe en la palanca más angosta.**

### Pruébate

- **La meta es 5 % al mes. ¿Cuánto es al año, compuesto?**
  Respuesta: 1,05¹² − 1 = 79,6 %, no 60 %. Por eso el MRR de diciembre debería haber sido 7,54 millones y no 6,7.
- **¿Por qué la brecha de septiembre (−141.444) no se cierra mejorando solo las ventas?**
  Respuesta: Porque la expansión (−52.065) y el precio (−37.368) pesan más que las altas (−43.110), y porque las altas tienen un tope: 1.800 de capacidad en diciembre de 2026 (2.500 en septiembre de 2027) contra las 3.000 que pide la meta.
- **Una alta cuesta US$359 (instalación y equipos, sin el CAC) y deja US$22,3 al mes. ¿En cuántos meses se recupera?**
  Respuesta: 359 ÷ 22,3 = 16,1 meses, más que el límite propuesto de 12; con el CAC de US$164,7, unos 23.
- **¿Por qué la subida de precio de abril aparece una vez en el puente?**
  Respuesta: Porque es un evento: el MRR sube US$60.000 ese mes y no se repite. Contarlo cada mes sería doble conteo.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es la retención neta de ingresos (*net revenue retention*) y en qué se parece a la expansión menos la contracción del puente?
   Pista: busca «net revenue retention formula».
2. ¿Qué es una cohorte y cómo se usa para medir cuántos clientes quedan según su mes de alta?
   Pista: busca «cohort analysis retention curve».
3. ¿Por qué el crecimiento compuesto sorprende tanto a las personas?
   Pista: busca «interés compuesto crecimiento exponencial».
4. ¿Qué dice la ley de Little sobre una lista de espera que crece cuando llegan más pedidos de los que se instalan?
   Pista: busca «Little's law queue».

### Para saber más

- [Ingreso recurrente mensual (MRR)](https://en.wikipedia.org/wiki/Monthly_recurring_revenue) · artículo de referencia
- [Costo de adquisición de clientes](https://en.wikipedia.org/wiki/Customer_acquisition_cost) · artículo de referencia
- [Teoría de restricciones](https://en.wikipedia.org/wiki/Theory_of_constraints) · artículo de referencia
- [Árboles de valor](https://aaramirez.github.io/arboles-de-valor/) · curso
