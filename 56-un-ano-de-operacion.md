---
titulo: "Un año de operación: el tablero de Fibra Ejemplo de enero a diciembre de 2027"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 56 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/56-un-ano-de-operacion.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Un año de operación: el tablero de Fibra Ejemplo de enero a diciembre de 2027

*El martes 14 de diciembre de 2027, el comité de resultados de Fibra Ejemplo hace lo que hizo once veces antes: abre el tablero. Esta vez tiene doce meses de números. El churn lleva cuatro meses bajo el límite y el EBITDA subió desde 1.345 hasta 1.819. Pero el MRR creció 20,8 % cuando la meta compuesta de la dirección pedía 79,6 %. Este capítulo es el tablero de ese año, mes a mes: lo que se logró, lo que no, las decisiones que se tomaron y lo que cada mes enseñó. Es una ficción con cifras inventadas, y la única que el resto del caso cita. Hay un laboratorio y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/56-un-ano-de-operacion.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

Este capítulo narra un año que **no ocurrió**: **Fibra Ejemplo** es un operador de fibra ficticio, y todos sus meses, sus cifras y sus decisiones están inventados para enseñar. La historia cubre de enero a diciembre de 2027, con una coda hasta marzo de 2028. Es, además, el **dueño del tablero**: los demás capítulos del caso citan sus cifras sin cambiarlas, y por eso la tabla de abajo es la referencia de todo el curso.

Un tablero es una página que muestra, cada mes y en el mismo orden, lo que importa: el **resultado** (qué pasó), la **brecha** (cuánto falta contra la meta o el límite), la **causa** (por qué), la **decisión** (qué se hizo) y el **aprendizaje** (qué cambia para el próximo mes). Esa cadena de cinco pasos es la que recorre el laboratorio. No es un invento del caso: es la lógica del ciclo de revisión que se estudia en «[Gestión por resultados](https://aaramirez.github.io/gestion-por-resultados/)».

> **Imagínalo así.** Piensa en el cuaderno de bitácora de un barco que cruza el océano. Cada día el capitán anota la posición, la distancia que falta, el viento que lo desvió y el cambio de rumbo que decidió. Al llegar, la bitácora no dice si el viaje «salió bien»: dice qué se esperaba, qué ocurrió, qué se corrigió y por qué. El tablero de un año de operación es esa bitácora: sirve para entender el viaje, no para ponerle nota.

La tabla completa de 2027 (clientes en unidades, MRR (*Monthly Recurring Revenue*, ingreso recurrente mensual), ingreso, OPEX (*operating expenditure*, gasto operativo) y EBITDA (*Earnings Before Interest, Taxes, Depreciation and Amortization*, resultado antes de intereses, impuestos, depreciación y amortización) en miles de US$) es esta:

| Mes 2027 | Clientes inicio | Churn | Bajas | Límite | Nuevas | React. | MRR cierre | Crec. | Ingreso | OPEX | EBITDA | Margen |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| ene | 100.000 | 1,50 % | 1.500 | 499 | 1.700 | 100 | 4.212,1 | +0,29 % | 3.663 | 2.318 | 1.345 | 36,7 % |
| feb | 100.300 | 1,30 % | 1.304 | 501 | 1.740 | 110 | 4.235,3 | +0,55 % | 3.683 | 2.389 | 1.294 | 35,1 % |
| mar | 100.846 | 1,08 % | 1.089 | 504 | 1.780 | 120 | 4.270,4 | +0,83 % | 3.713 | 2.403 | 1.310 | 35,3 % |
| abr | 101.657 | 0,88 % | 895 | 508 | 1.860 | 140 | 4.379,3 | +2,55 % | 3.808 | 2.418 | 1.390 | 36,5 % |
| may | 102.762 | 0,74 % | 760 | 513 | 1.950 | 150 | 4.439,1 | +1,37 % | 3.860 | 2.435 | 1.425 | 36,9 % |
| jun | 104.102 | 0,64 % | 666 | 520 | 2.040 | 160 | 4.508,6 | +1,57 % | 3.920 | 2.454 | 1.467 | 37,4 % |
| jul | 105.636 | 0,58 % | 613 | 528 | 2.130 | 170 | 4.586,0 | +1,72 % | 3.988 | 2.474 | 1.514 | 38,0 % |
| ago | 107.323 | 0,53 % | 569 | 536 | 2.220 | 180 | 4.671,0 | +1,85 % | 4.062 | 2.495 | 1.566 | 38,6 % |
| sep | 109.154 | 0,49 % | 535 | 545 | 2.310 | 190 | 4.763,1 | +1,97 % | 4.142 | 2.518 | 1.624 | 39,2 % |
| oct | 111.119 | 0,47 % | 522 | 555 | 2.400 | 200 | 4.861,4 | +2,06 % | 4.227 | 2.542 | 1.686 | 39,9 % |
| nov | 113.197 | 0,46 % | 521 | 565 | 2.490 | 210 | 4.964,7 | +2,12 % | 4.317 | 2.566 | 1.751 | 40,6 % |
| dic | 115.376 | 0,46 % | 531 | 576 | 2.580 | 220 | 5.072,4 | +2,17 % | 4.411 | 2.592 | 1.819 | 41,2 % |

Al 31 de diciembre de 2027 Fibra Ejemplo tiene **117.645 clientes** y un ARPU (ingreso medio por cliente) de US$43,12. Las siglas, con su traducción: **MRR** es el ingreso recurrente mensual, con impuesto; **ARPU** (*Average Revenue Per User*) es el ingreso medio por cliente; **churn** es la proporción de clientes que se dan de baja en un mes. Cada número de la tabla se explica en el capítulo de su dueño: el churn en el [23](https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html), el puente del MRR en el [20](https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html), el OPEX en el [21](https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html) y el EBITDA en el [19](https://aaramirez.github.io/telco-red-de-sistemas/19-s01-rentabilidad-operativa.html).

El tercer resultado, el EBITDA, sube de 1.345 en enero a 1.819 en diciembre, y el margen de 36,7 % a 41,2 %. Pero no sube en línea recta: en febrero y marzo bajó a 35,1 % y 35,3 % porque el programa de implantación (US$60.000 al mes) empezó a pesar en el OPEX antes de que los ahorros y el crecimiento lo compensaran. El piso de S00 es 35 %: febrero lo rozó.

*Diagrama: **El EBITDA y el margen de cada mes.** Doce barras con el EBITDA en miles de dólares y su margen encima: de 1.345 (36,7 %) en enero a 1.819 (41,2 %) en diciembre. Febrero y marzo, en naranja, son los dos meses más cercanos al piso de 35 %: 1.294 con 35,1 % y 1.310 con 35,3 %.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/56-un-ano-de-operacion.html#56-diagrama-4))

## El churn mes a mes y la brecha con el límite

La meta de retención es un **límite estricto** (capítulo [15](https://aaramirez.github.io/telco-red-de-sistemas/15-las-metas-de-la-direccion.html)): las bajas de cada mes deben ser menos del 0,5 % de los clientes del inicio del mes. La columna «Límite» de la tabla es el mayor número entero de bajas que cumple eso: ⌈0,005 × B⌉ − 1, con B los clientes del inicio del mes (con 100.000 clientes, 499 y no 500, porque 500 ya es exactamente el 0,5 %). El mes cumple si las bajas **no son mayores** que el límite. Hay además una **meta interna** de 0,45 %, un colchón, no un segundo criterio.

*Diagrama: **Las bajas de cada mes contra el límite.** Doce barras, una por mes de 2027, con una raya oscura que marca el límite de cada mes. Las barras de enero a agosto son naranjas porque superan el límite: 1.500, 1.304, 1.089, 895, 760, 666, 613 y 569 bajas. Las de septiembre a diciembre son verdes y están bajo la raya: 535, 522, 521 y 531.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/56-un-ano-de-operacion.html#56-diagrama-1))

La lectura por tramos:

- **Enero a abril, la caída fuerte (1,50 % a 0,88 %).** De 1.500 bajas a 895. Es el tramo donde coinciden el piloto (desde el 1 de febrero), la mejora semanal del protocolo y el aviso de la subida de precio. No se puede atribuir cada punto a una causa con certeza, y conviene decirlo: el piloto trató a 4.800 clientes de 100.000, así que la mayor parte de la caída de febrero y marzo no puede explicarla solo el piloto. Lo honesto es que **la caída coincide con las intervenciones**; lo que sí se midió con **grupo de control** (*control group*: clientes comparables que no recibieron la intervención) es el efecto del piloto: 6,0 % de bajas a 90 días contra 9,5 % en el control, una diferencia de 3,5 puntos porcentuales (pp) con intervalo de 1,7 a 5,3.
- **Mayo a agosto, el tramo difícil (0,74 % a 0,53 %).** Las bajas siguen bajando, pero cada mes sigue **sobre** el límite. En julio, 613 contra 528: 85 sobre el límite y 138 sobre la meta interna de 475. Del exceso, 85 bajas vienen de fallas de red.
- **Septiembre a diciembre, el cumplimiento (0,49 % a 0,46 %).** El primer mes bajo el límite es septiembre: 535 contra 545, una holgura de 10 bajas. En diciembre la holgura es de 45 (531 contra 576). La meta interna de 0,45 % **no se alcanzó** en ningún mes: el mejor fue 0,46 %.

La **brecha** de cada mes es la diferencia entre las bajas y el límite. Cuando es positiva, es lo que sobra; cuando es negativa, es la holgura. Pasó de +1.001 (enero) a +85 (julio) y a −10 (septiembre). Un tablero que muestre solo el churn porcentual no deja ver eso: 0,58 % de julio parece cercano a 0,5 %, y son 85 clientes que se fueron de más.

## El crecimiento real contra la meta y la palanca que faltó

La segunda meta de la dirección fue **crecer 5 % al mes**, con la interpretación de trabajo del capítulo 15: el MRR de cada mes debe ser el del mes anterior por 1,05, compuesto. La meta compuesta de diciembre de 2027 es 4.200 × 1,05¹² = **7.542,6** miles de US$ de MRR, un **+79,6 %** sobre la base de diciembre de 2026. El MRR real de diciembre fue **5.072,4: +20,8 %**.

*Diagrama: **MRR real contra la meta compuesta de 5 % al mes.** Dos líneas desde 4.200 en diciembre de 2026. La línea real sube de 4.212,1 en enero a 5.072,4 en diciembre (+20,8 %). La línea punteada de la meta sube hasta 7.542,6 (+79,6 %). La distancia entre las dos crece cada mes.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/56-un-ano-de-operacion.html#56-diagrama-2))

La brecha de cada mes (el MRR real contra el 5 % del MRR real del mes anterior) fue de **−197,9** en enero, **−104,6** en abril (el mes del precio) y de cerca de **−140** a **−160** desde mayo hasta diciembre. Es decir: la brecha mensual no se cierra, se estabiliza. Septiembre sirve de ejemplo, porque es el mes con el puente completo:

| Movimiento de septiembre | Cálculo | US$ de MRR |
|---|---|---|
| Altas nuevas | 2.310 × 42 | +97.020 |
| Reactivaciones | 190 × 42 | +7.980 |
| Expansión | 1.200 subidas de 200 a 500 × US$15 | +18.000 |
| Precio | solo se subió en abril | 0 |
| Bajas | 535 × US$42,79 (ARPU del inicio del mes) | −22.894 |
| Contracción | descuentos y bajadas de plan, fijo | −8.000 |
| **Neto** | **+1,97 %** | **+92.106** |
| Meta del mes | 5 % de 4.670.993 | +233.550 |
| **Brecha** |  | **−141.444** |

*Diagrama: **El puente del MRR de septiembre.** Una cascada: altas nuevas +97,0; reactivaciones +8,0; expansión +18,0; precio 0 (solo en abril); bajas −22,9; contracción −8,0, hasta un neto de +92,1 (1,97 %). A la derecha, una barra punteada con la meta de +233,6. Un título dice: brecha de septiembre, −141,4.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/56-un-ano-de-operacion.html#56-diagrama-3))

Lo que revela el puente es **qué palanca falta**. Las altas nuevas aportan US$97.020, casi cuatro veces lo que suman las demás palancas de crecimiento (26.000). Para llegar a la meta con las demás palancas como estuvieron, harían falta unas 5.700 altas nuevas ese mes, y se hicieron 2.310. Y las altas dependen de una restricción de **instalación** (G03): un cliente no suma MRR hasta que se le instala. La capacidad de G03 pasó de 1.800 altas al mes en enero a 2.800 en diciembre. La meta de 5 % mensual requería, para cerrar la brecha de diciembre, unas 3.340 altas más por mes: 2.800 + 3.340 = 6.140, que es 2,2 veces la capacidad, es decir, más que duplicarla.

Hay un detalle que importa: el 5 % mensual **nunca se probó contra la capacidad**. Se fijó el 4 de enero sin un cálculo de cuántas altas exigía. Cuando el capítulo 53 hizo la cuenta de cerrar la brecha de septiembre en un solo mes, el resultado fue que el EBITDA bajaría de 1.624 a 711, el margen a 17,2 % y la **caja libre** (*free cash flow*: el EBITDA menos el CAPEX, *capital expenditure*, la inversión) a −730: ninguna decisión sensata la habría tomado. La conclusión es que la meta era **una meta de ritmo sin restricción**, y las metas así no se cumplen: se persiguen hasta que un piso las detiene.

## Las decisiones del comité y su registro

El comité de resultados (D02) se reúne el **segundo martes de cada mes**. El primero, el 12 de enero, se hizo sin tablero; el primero con tablero fue el 9 de febrero (capítulo [49](https://aaramirez.github.io/telco-red-de-sistemas/49-d02-gestion-de-resultados.html)). Las fechas: 12 de enero, 9 de febrero, 9 de marzo, 13 de abril, 11 de mayo, 8 de junio, 13 de julio, 10 de agosto, 14 de septiembre, 12 de octubre, 9 de noviembre y 14 de diciembre. Los dueños deciden entre reuniones lo que está dentro de su autoridad y registran la decisión con su código (`DEC-<sistema>-NNN`), como se explicó en el capítulo [12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html). El calendario de 2027, con las decisiones que dejaron rastro en los capítulos del caso:

*Diagrama: **El calendario de decisiones de 2027.** Doce cajas, una por mes, con las decisiones principales. Enero: definiciones de baja y alta y el segundo enlace de la OLT (*Optical Line Terminal*, el equipo de la central que enciende la fibra) de la central Norte. Febrero: la subida de precio y el primer cierre conciliado. Marzo: ninguna decisión nueva. Abril: se mantiene la subida. Mayo: ampliar el piloto, campañas según la capacidad de instalación. Junio: ofertas delimitadas. Julio: el tablero muestra 613 bajas contra 475. Agosto: priorizar las fallas recurrentes y medir mantenimiento por reincidencia. Septiembre: la célula de evaluación y el arbitraje de las cuadrillas. Octubre: tope sostenible de 85 %, regla de Los Robles. Noviembre: MRR e ingreso reconocido lado a lado e informe de aceptación. Diciembre: seguimiento de mantenimiento y Los Robles.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/56-un-ano-de-operacion.html#56-diagrama-5))

Cuatro decisiones muestran el estilo del comité:

- **`DEC-I02-002`, lunes 10 de mayo: ampliar el piloto a las ocho centrales**, con un 5 % de clientes de control permanente. Es la decisión que permite seguir midiendo: nunca se retira el grupo de control del todo.
- **`DEC-I02-004`, martes 10 de agosto: priorizar el diagnóstico de fallas recurrentes con G01 y G02.** El tablero de julio mostró que el exceso era de red, y la decisión mandó el trabajo al lugar donde estaba el problema, no a retención. En paralelo, `DEC-G02-001` (jueves 12 de agosto) cambió la manera de medir mantenimiento: por la **reincidencia a 30 días**, no por órdenes cerradas ni costo.
- **`DEC-S00-002`, lunes 20 de septiembre: D04 arbitra las cuadrillas**, 19 jornadas a reparar y 21 a instalar, porque los dos sistemas (G02 y G03) se disputaban la misma gente.
- **`DEC-T02-002`: tope sostenible de 85 % y duro de 100 %.** T02 lo propuso el martes 12 de octubre y D03 lo aprobó el martes 19. No es consecuencia de la revisión del capítulo [53](https://aaramirez.github.io/telco-red-de-sistemas/53-la-revision-transversal.html), que empezó el 13: nació de la medición de carga de T02, y la revisión lo usó.

Y varias decisiones **siguen pendientes** al cierre del año, de las que un tablero honesto no se esconde. Las tres que más pesan en este capítulo: `DEC-D01-001` (si el 5 % es de MRR o de ingreso reconocido), `DEC-S01-004` (proponer una meta de margen a D01) y `DEC-I08-002` (si el aseguramiento de ingresos abre su propia fila en el puente). Esperan a la dirección, igual que `DEC-S00-001` (los cinco pisos de S00), `DEC-S02-003` (la meta de 5 % como trayectoria con piso), `DEC-S03-001` (la referencia de costo por cliente) y `DEC-I05-004` (la meta anual con límite de bajas).

> **Laboratorio interactivo: El tablero del año**
>
> Recorre los doce meses con el deslizador o con «Reproducir». En cada mes verás el resultado, la brecha con el límite y con la meta, lo que pasó, la decisión y lo que se aprendió. Salta a julio: ¿por qué el tablero de ese mes cambia la agenda del comité? Y a septiembre: ¿qué se cumplió y qué no?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/56-un-ano-de-operacion.html#56-lab-1

## Lo que no funcionó y por qué

Un año tiene cosas que salieron mal, y lo útil es nombrarlas con la misma precisión que los aciertos.

**La meta de crecimiento.** Es la más visible: +20,8 % contra +79,6 %. La causa, como se vio, es doble: la meta se fijó sin pasar por la capacidad de instalación, y la interpretación («5 % mensual compuesto») se trabajó como una definición provisional que la dirección nunca cerró. La propuesta que `DEC-I05-004` dejó sin resolver el 14 de septiembre apunta a lo mismo: reemplazar la meta mensual por una **meta anual con límite de bajas**. Quedó sobre la mesa, sin decisión.

**La capacidad de las personas.** Victoria Solís llegó a sumar 225 % entre nueve expedientes y no se midió hasta agosto, siete meses después de empezar el año. La suma exigía que alguien mirara todos los sistemas: T02 la hizo a mano, y el registro del capítulo [55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html) es lo que permite que esa suma salga sola. Hubo un costo: cinco personas pasaron del 100 % en algún momento del año, entre ellas Wilmer Acosta, gerente de campo, con 110 %, justo el dueño de la restricción de instalación.

**El doble conteo.** Los ahorros que los sistemas declararon sumaban 68 y los verificables eran 48; los ingresos que los sistemas contaban sumaban casi el doble de los reales. Lo descubrió la revisión del capítulo 53, no el tablero, y llegó en octubre, no en marzo. La lección es que el doble conteo no lo detectan los sistemas sino quien los suma.

**Dos definiciones de ingreso.** El MRR (con impuesto) y el ingreso reconocido (sin impuesto) conviven en el tablero, y quien compara una cifra de uno con la meta del otro se equivoca en un 15 %. La respuesta provisional fue `DEC-T01-004` (9 de noviembre): publicar los dos lado a lado hasta que D01 decida.

**La causa de red, vista tarde.** El 61,6 % del exceso de julio era de fallas de red, y esa lectura por causa solo apareció con el tablero de julio. La corrección fue buena pero llegó después: la decisión salió en agosto y, aun así, agosto cerró 33 bajas sobre el límite (569 contra 536). Abrir el churn por causa desde antes habría adelantado la decisión.

**Lo que el tablero no puede decir.** La fórmula del churn del tablero es la de la tabla, pero **no hay grupo de control a nivel de toda la empresa**: la baja de 1,50 % a 0,46 % no puede atribuirse enteramente al modelo (hubo cambios de precio, de oferta y de estacionalidad). Lo que sí se midió con control es el efecto de la retención del piloto. Reclamar más que eso sería un error que el capítulo [57](https://aaramirez.github.io/telco-red-de-sistemas/57-criticas-y-limites.html) llama por su nombre.

## Los sistemas que se fusionaron, dividieron o rediseñaron

**Ninguno.** Los 35 sistemas siguen siendo 35 al cierre de 2027, y las 77 relaciones siguen siendo 77. Es un dato que sorprende a quien espera que un año de operación cambie el mapa, y tiene una explicación: lo que cambió en 2027 fueron **contratos, reglas y roles**, no la estructura. Los cambios fueron estos:

- **`CI-R014` pasó a su versión 2**: el diagnóstico de fallas ya no es solo una promesa de G01 a I02, sino un indicador del tablero de G01, y a diciembre cumple 96 %.
- **`CI-R016` pasó a su versión 2**: G03 publica la capacidad de instalación cada lunes, a cuatro semanas, y S02 e I01 la usan como tope de sus campañas.
- **`CI-R009`, todavía un acuerdo provisional** (I06 no ha cerrado su etapa de diseño y el contrato no está firmado), lleva una cláusula: la lista de I06 dice «potencial» o «demanda comprobada», nunca «ingreso».
- **Dos relaciones nuevas en estudio** (T01 a I05 y G06 a T09), que D05 decidirá en marzo de 2028.
- **Roles nuevos**: un líder de retención (Renata Silva) y una gerente de gestión de resultados (Alicia Ferrán). Y dos casos de dueño doble (Mariana Lozano en I01 e I04, Fabián Mora en I05 e I07) que D05 revisa en 2028.
- **La contracción** (−8.000 fijos al mes) se queda dentro de S02: se discutió si merecía su propio sistema, y se decidió que no, porque nadie la gestiona por separado.

Esta ausencia de cambios estructurales merece una advertencia: un modelo que no se rediseña nunca puede estar vivo o puede estar petrificado. La señal sana es que los cambios de 2027 fueron **pequeños y en los contratos**, donde el modelo fricciona; la señal mala sería que no hubiera ninguno.

## Seis meses bajo el límite: el criterio de sostenibilidad

El churn «cumple» un mes. ¿Cuándo se considera que el límite se **sostiene**? El comité acordó (capítulo 15) un criterio: **seis meses consecutivos por debajo del límite**. Un mes bajo el límite puede ser suerte; seis seguidos ya son un patrón.

A diciembre de 2027 son cuatro (septiembre a diciembre). El criterio se cumpliría con febrero de 2028 si enero y febrero también cumplen. ¿Qué tan probable es? Se puede estimar con una cuenta sencilla. Las bajas de un mes se comportan aproximadamente como un conteo de eventos independientes (una **distribución de Poisson**, ver [Poisson distribution](https://en.wikipedia.org/wiki/Poisson_distribution)). Con 117.645 clientes al inicio de enero y un churn esperado como el de noviembre y diciembre (0,46 %), se esperan unas 541 bajas contra un límite de 588. La probabilidad de que un mes cumpla (que las bajas no pasen de 588) es de **97,8 %**, y de que cumplan enero y febrero, de **95,6 %**. Pero si el churn esperado sube a 0,48 %, la probabilidad de un mes baja a 84,2 % y la de ambos a 70,9 %. La holgura de dos desviaciones es cómoda, pero se acaba rápido si el churn real sube unas décimas.

Hay dos cuidados con esta cuenta. Primero, el modelo de Poisson supone que las bajas no se agrupan, y en la realidad hay causas comunes (una falla grande de red) que las agrupan, así que la probabilidad real de un mal mes es **mayor** que la calculada. Segundo, el criterio protege contra la suerte, no contra el truco: el capítulo 57 explica cómo una meta de churn puede cumplirse **demorando** las bajas en vez de evitándolas, y por eso el criterio de seis meses lleva una condición adicional, la auditoría trimestral de la fecha de solicitud de las bajas.

### La práctica: ¿cuánta suerte necesita el criterio de seis meses?

### Práctica (en la terminal): Calcular la probabilidad de sostener el límite

Con Python de la biblioteca estándar vas a estimar, con una distribución de Poisson sumada término a término, la probabilidad de que un mes cumpla el límite y de que cumplan dos seguidos. Guarda el script como `seis.py`.

```
# ¿Cuál es la probabilidad de sostener el límite seis meses? (Python estándar)
import math

def poisson_hasta(limite, media):
    """P(X <= limite) con X ~ Poisson(media), sumando término a término (sin librerías)."""
    p = math.exp(-media)
    total = 0.0
    for k in range(limite + 1):
        total += p
        p *= media / (k + 1)
    return total

def limite_entero(clientes):
    """Máximo de bajas que sigue siendo estrictamente menos del 0,5 %: ceil(0,005 B) - 1."""
    return math.ceil(clientes * 0.005) - 1

# Meses de 2027 que ya cumplieron: (mes, bajas, límite)
HECHOS = [("sep", 535, 545), ("oct", 522, 555), ("nov", 521, 565), ("dic", 531, 576)]
print("Meses seguidos bajo el límite:", len(HECHOS), "de 6 que pide el criterio")

# Enero y febrero de 2028: supuestos explícitos (ficción): 117.645 clientes al inicio de enero,
# el mismo nivel en febrero, límite del 0,5 % y un churn esperado como el de noviembre y diciembre (0,46 %).
clientes = 117645
limite = limite_entero(clientes)
for churn in (0.0046, 0.0048, 0.0050):
    media = clientes * churn
    p_mes = poisson_hasta(limite, media)
    print(f"Churn esperado {churn*100:.2f} %: bajas esperadas {media:.0f}, límite {limite}, "
          f"P(un mes cumple) = {p_mes:.3f}, P(enero y febrero) = {p_mes**2:.3f}")

# La parte aleatoria sola, sin cambios de fondo: cuánto de la variación mensual es azar
media = clientes * 0.0046
desv = math.sqrt(media)
print(f"\nCon {media:.0f} bajas esperadas, el azar solo mueve el mes unas ±{desv:.0f} bajas (una desviación estándar).")
print(f"Holgura al límite: {limite - media:.0f} bajas, es decir {(limite - media) / desv:.1f} desviaciones.")
```

```
# Windows
python seis.py

# macOS y Linux
python3 seis.py
```

1. Cambia `clientes` a 100.000: el límite pasa a 499 (no a 500) y mira qué pasa con la probabilidad de un mes con churn esperado de 0,46 % (baja a 96,6 %).
2. Agrega el valor 0,0047 a la lista de churn esperado y observa cuánto cae la probabilidad de cumplir dos meses (a 87,2 %).
3. Calcula a mano la probabilidad de cumplir seis meses seguidos con 0,46 % (el resultado de `p_mes ** 6`).

**Qué observar:** con el 0,46 % esperado el mes cumple con una probabilidad de 97,8 %, pero esa probabilidad depende de la distancia al límite, no de si se ha cumplido antes: con 0,50 % esperado, cumplir un mes es casi una moneda al aire (50,7 %) y dos seguidos son solo 25,7 %. Un churn que «ronda» el límite no se sostiene; uno con holgura sí. Es lo que mide el criterio de los seis meses: no la suerte de un mes, sino la holgura que se mantiene.

> **En Fibra Ejemplo.** Un operador FTTH (*Fiber To The Home*, fibra hasta el hogar) de la región se fijó una meta de crecimiento mensual de dos dígitos pidiendo a sus áreas comerciales que «se estiraran». A los ocho meses, el crecimiento acumulado era una cuarta parte de lo planeado, y la brecha se explicaba casi toda por una sola causa: había más ventas que cuadrillas para instalarlas. Cuando el operador agregó al tablero la cola de instalaciones y condicionó las campañas a que la cola no pasara de dos semanas, el crecimiento se desaceleró en el papel y se aceleró en el mes siguiente, porque dejó de cancelar pedidos. La lección que guardó fue que una meta de ritmo necesita su restricción al lado.

La idea clave: **El modelo se juzga por resultados sostenidos y límites respetados, no por la cantidad de documentos.**

### Pruébate

- **En julio el churn fue de 0,58 %, «cerca» del 0,5 %. ¿Por qué el tablero habla de 85 bajas sobre el límite?**
  Respuesta: Porque el porcentaje esconde el número de clientes: 613 bajas contra 528 de límite son 85 clientes de más. La brecha en unidades permite decidir cuántos se podrían evitar y dónde.
- **¿Por qué la meta del 5 % mensual no se cumplió?**
  Respuesta: Porque se fijó sin calcular cuántas altas exigía ni si G03 podía instalarlas: la capacidad de instalación pasó de 1.800 a 2.800 altas al mes, y la meta pedía más del doble. Una meta de ritmo sin su restricción no se cumple.
- **¿Por qué ningún sistema se fusionó ni se dividió en 2027?**
  Respuesta: Porque los cambios del año fueron de contratos, reglas y roles. Un mapa que no cambia en un año puede estar sano o petrificado; la señal sana es que los ajustes se hacen en los contratos y no en la estructura.
- **Con 541 bajas esperadas y un límite de 588, ¿por qué la probabilidad real de un mal mes es mayor que la de Poisson?**
  Respuesta: Porque Poisson supone bajas independientes y en la realidad hay causas comunes (una falla grande de red) que las agrupan. La holgura de dos desviaciones es un mínimo, no un seguro.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es una carta de control (*control chart*) y cómo distingue una variación normal de una señal?
   Pista: busca «control chart» y «Shewhart».
2. ¿Qué es la estacionalidad en una serie mensual y cómo se separa de una tendencia?
   Pista: busca «seasonality time series» y «descomposición de series de tiempo».
3. ¿Qué es una desviación estándar y por qué en un conteo de Poisson es la raíz cuadrada de la media?
   Pista: busca «standard deviation» y «Poisson variance equals mean».
4. ¿Cómo se atribuye una mejora a una intervención cuando no hay grupo de control?
   Pista: busca «difference-in-differences» y «interrupted time series».

### Para saber más

- [Capítulo 23: I02 Retención](https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html) · el churn, el piloto y el tablero de julio
- [Capítulo 20: S02 Crecimiento de ingresos](https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html) · el puente del MRR y la restricción de instalación
- [Control chart](https://en.wikipedia.org/wiki/Control_chart) · cómo distinguir señal de ruido en un indicador mensual
- [Poisson distribution](https://en.wikipedia.org/wiki/Poisson_distribution) · el modelo del conteo de eventos independientes
