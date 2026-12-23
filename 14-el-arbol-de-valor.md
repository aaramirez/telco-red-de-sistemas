---
titulo: "El árbol de valor de Fibra Ejemplo: del EBITDA a las palancas"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 14 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/14-el-arbol-de-valor.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# El árbol de valor de Fibra Ejemplo: del EBITDA a las palancas

*El martes 5 de enero de 2027, en una pizarra del tercer piso, Amalia Cortés escribe una sola línea: «EBITDA = ingresos − gastos». Alicia Ferrán, Emilio Duarte (el controller) y Lorenzo Gil (el jefe de datos) pasan la mañana haciendo una pregunta, una y otra vez, debajo de cada número: «¿de qué depende esto?». Al mediodía el pizarrón tiene un árbol con una raíz, dos ramas, nueve gastos, un puente de seis movimientos y ocho palancas. Este capítulo lo dibuja, lo explica y lo prueba: cómo se construye, qué relaciones se suman y cuáles no, cuáles son las hojas que un equipo puede mover y cómo cada palanca pide un sistema que la mueva. Harás dos laboratorios y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/14-el-arbol-de-valor.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El martes 5 de enero de 2027, un día después de que la dirección de **Fibra Ejemplo** fijara sus tres metas, hay una pizarra blanca en el tercer piso y cuatro personas de pie frente a ella. **Amalia Cortés**, la directora financiera, escribe arriba, en grande: **EBITDA = ingresos − gastos operativos**. **Emilio Duarte**, el controller, anota al lado los números de diciembre. **Lorenzo Gil**, el jefe de datos, trae un portátil con las tablas. **Alicia Ferrán** hace de moderadora y solo tiene una regla: debajo de cada número, la misma pregunta, «¿de qué depende?». Cada respuesta que cabe en una caja se vuelve una rama; cada vez que alguien dice «eso depende de muchas cosas», Alicia pide que se las nombren.

Un glosario de siglas, de una vez. El **EBITDA** (*earnings before interest, taxes, depreciation and amortization*) es el resultado operativo antes de intereses, impuestos, depreciación y amortización. El **OPEX** (*operating expenditure*) es el gasto operativo del mes. El **MRR** (*monthly recurring revenue*) es el ingreso mensual recurrente que se factura a los clientes activos, con impuesto. El **ARPU** (*average revenue per user*) es el ingreso promedio por cliente; el del caso es de US$42 con impuesto y US$36,52 sin impuesto. Los dólares son siempre «US$» y las cifras de costo van en miles al mes. Las tablas de más abajo nombran también los sistemas de software que guardan cada cifra: el **BSS** (*Business Support Systems*, sistemas de soporte de negocio: catálogo, pedidos, facturación), el **OSS** (*Operations Support Systems*, sistemas de soporte de operaciones: planta y órdenes de campo), el **CRM** (*Customer Relationship Management*, gestión de la relación con el cliente), el **NMS** (*Network Management System*, sistema de gestión de red), el **ERP** (*Enterprise Resource Planning*, planificación de recursos empresariales, el libro mayor) y el **BI** (*Business Intelligence*, inteligencia de negocios: los tableros). **IP** (*Internet Protocol*, protocolo de internet) es el lenguaje con que viajan los datos; el «tránsito IP» es lo que se paga por llevar el tráfico hacia el resto de internet. **IA** es la inteligencia artificial, y el **registro ESM** (*Enterprise System Management*, gestión de sistemas empresariales) es el archivo donde se guardan los sistemas y sus resultados, que describe el capítulo 55.

Lo que sale de esa mañana es un **árbol de valor** (*value driver tree*): un diagrama que parte del resultado que importa (aquí, el EBITDA) y lo descompone, nivel por nivel, en los factores de los que depende, hasta llegar a cifras que un equipo concreto puede mover. Es la primera pieza del modelo de este caso: el [capítulo 16](https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html) mostrará que los 35 sistemas salen de él. Cómo se construye un árbol, con todas sus trampas, se enseña a fondo en [«Árboles de valor»](https://aaramirez.github.io/arboles-de-valor/); aquí se **aplica** al operador del caso con las cifras del [capítulo 13](https://aaramirez.github.io/telco-red-de-sistemas/13-fibra-ejemplo-hoy.html).

> **Imagínalo así.** Piensa en el presupuesto de una casa. Tu ahorro del mes es tu ingreso menos tus gastos: una resta que siempre se cumple. Para ahorrar más puedes hacer cosas muy distintas: pedir un aumento (sube una rama), cambiar de plan de celular (baja otra) o cocinar en casa (baja una tercera). Pero «cocinar en casa» solo ahorra **si** de verdad dejas de pedir comida, y eso ya no es una resta: es una apuesta sobre cómo te comportarás. El árbol de valor separa las dos cosas: lo que siempre cuadra y lo que solo creemos.

## El tronco: EBITDA igual a ingresos menos gastos operativos

El tronco es la ecuación de la que cuelga todo lo demás. Con los números de diciembre de 2026, en miles de dólares al mes:

**EBITDA 1.352 = ingreso reconocido 3.652 − gastos operativos (OPEX) 2.300**

Un **margen EBITDA** del 37,0 %. La ecuación es una **identidad contable**: no hay nada que opinar. Si los ingresos suben US$100 y los gastos no cambian, el EBITDA sube US$100. Esa certeza es lo que hace útil al tronco: le da al árbol una base firme sobre la que colgar el resto, y deja claro que el EBITDA solo tiene dos formas de crecer, **ganar más o gastar menos**.

Dos precisiones sobre el tronco. Primero, la ecuación usa el **ingreso reconocido** (sin impuesto, devengado por días de servicio), no el MRR; el [capítulo 15](https://aaramirez.github.io/telco-red-de-sistemas/15-las-metas-de-la-direccion.html) explica por qué importa. Segundo, el gasto que entra es el **OPEX elegible**: el que la política contable aprobada considera operativo, sin la depreciación, la amortización, los intereses ni los impuestos, y sin el **CAPEX** (*capital expenditure*, inversión: la fibra que se tiende, los equipos que se compran). Esa política es un trabajo de finanzas que todavía hay que firmar (el sistema S01 la tiene como pendiente).

*Diagrama: **El tronco del árbol.** Arriba, el EBITDA mensual de US$1.352 miles (margen del 37,0 %). Debajo salen dos ramas: a la izquierda, el ingreso reconocido de US$3.652 miles, que suma (+); a la derecha, los gastos operativos de US$2.300 miles, que restan (−). Cada rama lleva su fórmula: ingresos igual a clientes por ARPU sin impuesto, y gastos operativos igual a la suma de nueve líneas. Los tres rectángulos llevan el signo de su relación porque es una identidad contable.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/14-el-arbol-de-valor.html#14-diagrama-1))

## La rama de ingresos: clientes por ARPU, y el puente de altas, bajas, expansión, reactivación, precio y contracción

La rama de ingresos se puede leer de dos maneras, y las dos son ciertas.

**La foto: clientes por ARPU.** El ingreso reconocido de un mes es, a grandes rasgos, el número de clientes por lo que paga cada uno, sin impuesto: 100.000 clientes × US$36,52 = US$3,652 millones. Cada factor tiene sus propios factores. Los **clientes** son los del inicio del mes más las altas menos las bajas. El **ARPU** depende del precio de los planes, de la mezcla (cuánta gente tiene el de 200, el de 500 o el de 1.000 megas) y de los adicionales como la voz.

**La película: el puente.** La foto no dice cómo se llega de un mes al siguiente. Eso lo hace el **puente de MRR** (*MRR bridge*, a veces llamado *MRR waterfall*): una cuenta de seis movimientos mutuamente excluyentes, donde cada dólar nuevo o perdido aparece en uno solo:

1. **Nuevas altas**: clientes que nunca habían estado.
2. **Reactivación**: exclientes que vuelven.
3. **Expansión**: clientes que suben de plan o agregan adicionales (por ejemplo, de 200 a 500 megas, +US$15).
4. **Precio**: cambios en la lista de precios o en la estructura de planes.
5. **Bajas** (churn): clientes que se van, a su ARPU.
6. **Contracción**: clientes que bajan de plan o reciben descuentos.

Un mes típico de hoy, en dólares de MRR, se ve así:

| Movimiento | Cuenta | US$ de MRR |
|---|---|---|
| Nuevas altas | 1.700 × US$42 | +71.400 |
| Reactivación | 100 × US$42 | +4.200 |
| Expansión | 500 subidas × US$15 | +7.500 |
| Precio | sin cambios de lista | 0 |
| Bajas | 1.500 × US$42 | −63.000 |
| Contracción | bajadas de plan y descuentos | −8.000 |
| **Neto** |  | **+12.100** |

Con 4,20 millones de MRR, esos US$12.100 son un crecimiento de **0,29 % al mes**. La cifra va a reaparecer en el capítulo siguiente, porque es la distancia entre dónde está la empresa y lo que la dirección pidió. Mira también lo grande que es la fila de las bajas: **casi tanto como las nuevas altas**. La empresa vende duro y pierde casi igual de duro.

El **embudo de altas** también es un árbol chiquito: 8.000 prospectos calificados al mes (dato ilustrativo del caso) × 25 % que compra = 2.000 pedidos aceptados; menos el 10 % que se cae antes de activarse (*fallout*) quedan 1.800 altas activadas. Cada factor de esa cuenta es una **hoja** en potencia: algo que alguien puede mover.

*Diagrama: **La rama de ingresos, hasta las hojas.** A la izquierda, el ingreso reconocido de US$3.652 miles. De él salen dos factores: clientes (100.000) y ARPU sin impuesto (US$36,52). Los clientes se abren en base del inicio, altas (1.800), reactivaciones y bajas (1.500, con el churn del 1,5 %); las altas, en prospectos calificados (8.000), conversión (25 %) y fallout (10 %). El ARPU se abre en precio de los planes, mezcla, voz y adicionales. Abajo, el puente de MRR del mes: +71.400 nuevas, +4.200 reactivación, +7.500 expansión, 0 precio, −63.000 bajas y −8.000 contracción, igual a +12.100.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/14-el-arbol-de-valor.html#14-diagrama-2))

## La rama de gastos: red, mantenimiento, instalaciones, atención, tecnología, abastecimiento y administración

El OPEX de US$2.300 miles se reparte en **nueve renglones** que no se traslapan (cada dólar está en uno solo). Para cada uno, la pregunta del taller fue la misma, y la tabla guarda las respuestas:

| Renglón | Miles US$/mes | Qué lo mueve | Sistema que lo gobierna |
|---|---|---|---|
| Red y transporte | 550 | energía, enlaces y tránsito IP, arriendo de postes; unos US$5,50 por cliente | G01 |
| Mantenimiento de planta y equipos | 200 | fallas, repuestos, preventivo contra correctivo | G02 |
| Instalaciones y activación | 250 | altas (1.800) × costo por alta (US$139), repetición de visitas | G03 |
| Atención | 300 | contactos por cliente, costo por contacto (Contacto Uno 210, tiendas y canales digitales 90) | G04 |
| Tecnología | 220 | licencias, nube, centro de datos y soporte | G06 |
| Comercial y marketing | 280 | comisiones 150 (por alta) y campañas 130 | I01 (presupuesto de S02) |
| Administración, sede y apoyo | 300 | personal de apoyo, arriendos de la sede, cierre contable | G08 |
| Abastecimiento y logística | 50 | compras, almacenes, mermas | G07 |
| Otros | 150 | incobrables y cobranza 90, seguros 20, regulatorio 40 | T10 (incobrables), T06 (seguros y regulatorio) |
| **Total** | **2.300** |  | S03 consolida |

La productividad (G05) no tiene fila: sus ahorros caen dentro de las filas de otros (menos horas de cuadrilla bajan instalaciones; menos llamadas repetidas bajan atención). Eso se dice desde el principio porque es una fuente clásica de **doble conteo** (*double counting*): si G05 y los dueños de cada renglón anuncian el mismo ahorro, la empresa «ahorra» más de lo que ahorró.

Hay una cifra derivada que va a importar en este y en los próximos capítulos: **el costo de adquirir un cliente**. Las instalaciones cuestan US$139 por alta (250.000 ÷ 1.800) y las comisiones y campañas se reparten entre las altas **nuevas** (280.000 ÷ 1.700 ≈ US$164,7: el **CAC**, *Customer Acquisition Cost*, costo de adquisición de cliente, con la definición de S02). Un cliente nuevo cuesta entonces cerca de **US$304** de OPEX (164,7 + 139) antes de pagar su primera factura, más unos US$220 de CAPEX en equipos y acometida, y deja US$36,52 al mes de ingreso. Dividiendo 304 ÷ 36,52, la cuenta recupera el gasto en unos **8,3 meses**, pero esa cifra es **sobre el ingreso, sin costo variable ni CAPEX**; con ambos, el [capítulo 20](https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html) da unos 16 meses. Un cliente que se va a los tres meses es dinero perdido.

*Diagrama: **La rama de gastos, hasta las hojas.** A la izquierda, el OPEX de US$2.300 miles. De él salen nueve renglones con su monto y el sistema que lo gobierna: red y transporte 550 (G01), mantenimiento 200 (G02), instalaciones 250 (G03), atención 300 (G04), tecnología 220 (G06), comercial y marketing 280 (I01), administración 300 (G08), abastecimiento 50 (G07) y otros 150 (T10 y T06). A la derecha de cada uno, la hoja que lo mueve, por ejemplo costo por alta de US$139 en instalaciones o costo por cliente de US$5,50 en red. G05 aparece aparte, con una línea punteada: no tiene renglón y sus ahorros caen dentro de los demás.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/14-el-arbol-de-valor.html#14-diagrama-3))

## Relaciones de fórmula, causales e hipotéticas: qué se suma y qué solo se estima

Un árbol de verdad tiene tres clases de líneas, y confundirlas es el error más caro de todo el caso. Dibujarlas distinto es la defensa más barata.

| Clase | Qué afirma | Ejemplo en Fibra Ejemplo | ¿Se suma? | Cómo se sabe |
|---|---|---|---|---|
| **Fórmula** (*formula*) | Una identidad: siempre se cumple | EBITDA = ingresos − OPEX; clientes al cierre = inicio + altas − bajas | **Sí** | Se comprueba con la contabilidad |
| **Causal** (*causal*) | Un factor produce un efecto en otro, con evidencia medida | Más fallas recurrentes producen más bajas: 450 bajas del mes tienen esa causa | **No**: se estima, con rezago | Datos, comparación y, mejor, un experimento |
| **Hipotética** (*hypothetical*) | Lo que creemos, sin evidencia todavía | Si el mantenimiento preventivo sube un 20 %, las fallas bajan un 10 % | **No** | Hay que probarla antes de apostar |

La regla de oro: **solo las relaciones de fórmula se suman**. Las causales y las hipotéticas se usan para **decidir** y se verifican después, pero nunca se encadenan por multiplicación hasta el EBITDA y se anuncian como un número. Un ejemplo de lo que sale mal: «si bajamos el churn de 1,5 % a 0,45 %, ganamos US$X de EBITDA». Esa frase mezcla una meta, una relación causal (qué baja el churn), un supuesto de que cada cliente retenido paga lo mismo que el promedio, y otro de que no cuesta nada retenerlo. Se puede decir, con esos supuestos a la vista; no se puede decir como si fuera una ecuación.

Otro punto: dos ramas pueden reclamar el mismo efecto. Si G01 mejora la red y esa mejora evita bajas, el beneficio **ya está contado** en la retención (I02). La causal «disponibilidad → bajas por fallas» es una pata del churn, no un ingreso aparte. El árbol dibuja esa dependencia con claridad para que, al sumar contribuciones, nadie cuente el mismo cliente retenido dos veces. A fondo, con ejemplos de repartir el churn entre dueños, en [«Árboles de valor»](https://aaramirez.github.io/arboles-de-valor/03-descomponer-sin-trampas.html).

*Diagrama: **Tres clases de línea en un árbol.** Tres filas, una por clase. Fórmula: línea gruesa y continua, con ejemplo «EBITDA = ingresos − OPEX» y la marca «se suma». Causal: línea fina y continua, con ejemplo «fallas recurrentes → bajas» (450 bajas del mes tienen esa causa, con un rezago de semanas) y la marca «se estima, no se suma». Hipotética: línea punteada con un signo de interrogación, con ejemplo «más mantenimiento preventivo → menos fallas» y la marca «hay que probarla». A la derecha, cómo se sabe cada una.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/14-el-arbol-de-valor.html#14-diagrama-4))

## Las hojas: los indicadores que un equipo puede mover

Una **hoja** (*leaf*) es un indicador al final de una rama que cumple tres condiciones: lo mide una fuente conocida, lo puede mover un equipo concreto con sus decisiones y su efecto se nota en semanas, no en años. Las hojas son **indicadores adelantados** (*leading indicators*: se mueven antes que el resultado y avisan hacia dónde va); el EBITDA, en cambio, es un **indicador rezagado** (*lagging indicator*: cuenta lo que ya ocurrió). Esa es la razón de ser del árbol: dirigir con lo que se puede mover hoy en vez de mirar lo que pasó el mes pasado.

| Hoja | Valor de hoy | Fuente | Rama | Sistema |
|---|---|---|---|---|
| Prospectos calificados al mes | 8.000 | CRM | Altas | I01 |
| Conversión a pedido aceptado | 25 % | CRM y BSS | Altas | I01 |
| Fallout (pedidos que se caen) | 10 % | BSS y OSS | Altas | G03 e I01 |
| Capacidad de instalación | 1.800 al mes | OSS (gestión de campo) | Altas | G03 |
| Churn mensual | 1,5 % (1.500 bajas) | BSS y CRM | Bajas | I02 |
| Bajas por fallas recurrentes | 450 al mes | CRM y NMS | Bajas | G01 e I02 |
| Bajas por atención | 255 al mes | CRM | Bajas | G04 e I02 |
| Precio de lista de los planes | US$30, 45 y 65 | BSS (catálogo) | ARPU | I05 |
| Subidas de plan | 500 al mes | BSS | ARPU | I03 |
| Reactivaciones | 100 al mes | BSS y CRM | Clientes | I04 |
| Costo por alta | US$139 | ERP y OSS | OPEX | G03 |
| Costo de red por cliente | US$5,50 al mes | ERP y NMS | OPEX | G01 |

Fíjate en la última columna: casi todas las hojas tienen un **solo** sistema responsable y dos cuyo trabajo cruza (fallas y fallout). Eso no es casualidad: una hoja sin dueño es un indicador que se mira y no se mueve, y una hoja con tres dueños es un indicador sobre el que nadie decide.

> **En la práctica.** **Dónde vive el árbol.** En muchos operadores el árbol empieza en una hoja de cálculo; para que viva, se modela en una **plataforma de datos** (con herramientas como dbt o Apache Airflow para calcular y programar las cifras, y PostgreSQL o Snowflake para guardarlas, solo ejemplos del mercado a diciembre de 2026) y se muestra en un tablero de **BI** (Power BI, Tableau, Metabase o Apache Superset). Una capa semántica define una sola vez «cliente», «baja» y «ARPU», y el **registro ESM** (capítulo 55) enlaza cada hoja con el sistema que responde por ella. El árbol entero es un documento versionado: cada cambio en una definición queda con fecha y autor.

> **Laboratorio interactivo: El árbol navegable de Fibra Ejemplo**
>
> Abre cada rama del árbol y selecciona una hoja (un renglón de costo, el precio, las altas, las bajas…). Muévela con el deslizador y mira cómo cambian todas las ramas que cuelgan de ella hasta llegar al EBITDA. Prueba subir el precio un 2 % y luego bajar las bajas un 10 %: ¿cuál de las dos sube más el EBITDA en el mes siguiente?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/14-el-arbol-de-valor.html#14-lab-1

### La práctica: tu propio árbol, con la sensibilidad

### Práctica (en la terminal): Armar el árbol en código y medir qué hoja pesa más

Con Python de la biblioteca estándar vas a escribir el árbol del EBITDA de Fibra Ejemplo, comprobar que las relaciones de fórmula cierran y ordenar las hojas por cuánto mueve el EBITDA un cambio del 1 %. Guarda el script como `arbol.py`.

```
costos = {  # miles de US$ al mes, diciembre de 2026
    "Red y transporte": 550, "Mantenimiento": 200, "Instalaciones": 250,
    "Atención": 300, "Tecnología": 220, "Comercial y marketing": 280,
    "Administración": 300, "Abastecimiento": 50, "Otros": 150,
}
clientes, arpu_con_impuesto = 100_000, 42.0

ingreso = clientes * arpu_con_impuesto / 1.15 / 1000     # fórmula: clientes x ARPU sin impuesto
opex = sum(costos.values())                              # fórmula: suma de nueve renglones
ebitda = ingreso - opex                                  # fórmula: el tronco
assert abs(ebitda - 1352.2) < 0.5, "el árbol no cierra"
print(f"EBITDA {ebitda:,.1f} mil = ingreso {ingreso:,.1f} - OPEX {opex:,.0f}")

efectos = {"Clientes +1 %": ingreso * 0.01, "ARPU +1 %": ingreso * 0.01}
for nombre, v in costos.items():
    efectos[f"{nombre} -1 %"] = v * 0.01

print()
for nombre, e in sorted(efectos.items(), key=lambda x: -x[1]):
    print(f"{e:6.2f} mil  {nombre}")

mayor_costo = max(costos.values()) * 0.01
print(f"\n1 % de ingreso vale {ingreso * 0.01 / mayor_costo:.1f} veces el 1 % de la mayor línea de costo")

cac = costos["Comercial y marketing"] * 1000 / 1700                # CAC: gasto comercial entre altas nuevas
adquirir = cac + costos["Instalaciones"] * 1000 / 1800            # más el costo por alta (OPEX)
print(f"CAC US${cac:,.1f}; adquirir un cliente cuesta US${adquirir:,.0f} de OPEX; "
      f"se recupera en {adquirir / (ingreso * 1000 / clientes):.1f} meses de ingreso (sin costo variable ni CAPEX)")
```

```
# Windows
python arbol.py

# macOS y Linux
python3 arbol.py
```

1. Confirma que el EBITDA es 1.352 mil y que las dos primeras filas del ranking son el ingreso por clientes y por ARPU.
2. Agrega una décima línea de costo (por ejemplo, `"Programa de implantación": 60`) y mira qué pasa con la aserción y con el EBITDA.
3. Cambia `clientes` a `105_000` sin tocar los costos: ¿cuánto sube el EBITDA?

**Qué observar:** el 1 % de ingreso vale unas 6,6 veces el 1 % de la línea de costo más grande (la red): por eso el árbol no premia «recortar lo que se pueda», sino preguntarse primero qué mueve los ingresos. En el paso 2 la aserción falla a propósito: la fórmula dejó de cerrar, y eso es lo que haría un registro de resultados al cargar un árbol que no cuadra. En el paso 3, cada 5.000 clientes que se suman sin costo adicional dan unos US$183 mil de EBITDA, más de lo que cualquier ahorro de una línea chica alcanzaría: y por eso mismo hay que desconfiar del «sin costo adicional», que es una hipótesis, no una fórmula. La última línea muestra el CAC de US$164,7 y los US$304 de OPEX por cliente nuevo: 8,3 meses de ingreso, que no cuentan costo variable ni CAPEX.

## Las palancas: adquisición, retención, monetización, expansión, disponibilidad, capacidad, resolución y productividad

Las hojas son muchas; las **palancas** (*levers*) son pocas. Una palanca es un grupo de hojas que se mueven juntas por una misma razón de negocio, con un lugar claro en el puente. El árbol de Fibra Ejemplo tiene ocho. Cada una trae su hoja principal, hacia dónde habría que llevarla para alcanzar las metas de la dirección (que el capítulo 15 explica) y el sistema que responde.

| Palanca | Qué mueve en el árbol | Hoy | Hacia la meta | Sistema |
|---|---|---|---|---|
| **Adquisición** | Nuevas altas | 1.700 al mes | 3.000 | I01 |
| **Retención** | Bajas totales | 1.500 al mes | 450 | I02 |
| **Monetización** | Precio y planes | 0 de MRR al mes | +US$33.600 | I05 |
| **Expansión** | Subidas de plan | 500 al mes | 4.200 | I03 |
| **Disponibilidad** | Bajas por fallas | 450 al mes | 90 | G01 (con G02) |
| **Capacidad** | Altas que se pueden instalar | 1.800 al mes | 3.000 | G03 |
| **Resolución** | Bajas por atención | 255 al mes | 60 | G04 |
| **Productividad** | Costo de campo, atención y mantenimiento | sin meta aprobada | por definir | G05 |

Tres lecturas de la tabla:

- **Las palancas no son excluyentes.** Disponibilidad y resolución son patas de la retención: bajan bajas por una causa. Por eso, en el árbol, las tres tienen dueños distintos pero contribuyen a **una** cuenta, la de las bajas.
- **Capacidad y adquisición no se pueden mover por separado.** Subir las altas de 1.800 a 3.000 pide más pedidos y más cuadrillas. Mientras la capacidad esté en 1.800, vender más no sube las altas (ya lo viste en el capítulo 13). La palanca que hoy manda es la capacidad.
- **La reactivación** (I04, de 100 a unas 500 altas al mes) es una pata más del puente, pequeña, que se presenta aparte.

*Diagrama: **Las ocho palancas y su sistema.** Cada fila une una palanca con la hoja que mueve, el valor de hoy, el valor al que habría que llevarla y el sistema responsable. Los colores agrupan: de ingresos (adquisición, retención, monetización, expansión), de operación que sostienen los ingresos (disponibilidad, capacidad, resolución) y de costos (productividad). Un corchete une retención, disponibilidad y resolución, porque las dos últimas son causas de las bajas que cuenta la primera.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/14-el-arbol-de-valor.html#14-diagrama-5))

> **Laboratorio interactivo: La sensibilidad de las palancas**
>
> Ordena las palancas por cuánto mueven el EBITDA con un cambio del 1 %. Cambia el horizonte (el mes siguiente o el mes 12), el tamaño del cambio y si la instalación está al tope de su capacidad, y mira cómo se reordena el podio: ¿qué palanca es la más potente en el mes 1 y cuánto se acerca la retención a la productividad en el mes 12? Prende la reacción del cliente al precio y mira qué pasa con la monetización.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/14-el-arbol-de-valor.html#14-lab-2

El laboratorio muestra algo que el árbol por sí solo no dice. En el primer mes, **el precio** manda por mucho (US$36,5 mil por cada 1 % de aumento), seguido de la productividad (US$7,5 mil). A doce meses, las palancas que mueven la **base de clientes**, como la retención y la capacidad, suben porque sus efectos se acumulan: cada baja evitada es un cliente que sigue pagando el resto del año. La retención llega a unos US$6,6 mil, cerca de los US$7,5 mil de la productividad, sin pasarla. Y adquirir clientes, con la instalación al tope, **no mueve nada**: es la restricción de siempre. Una conclusión práctica: la palanca más fácil de mover no siempre es la que más pesa, y la que más pesa no siempre es la que se puede mover sin riesgo (subir el precio puede aumentar las bajas, una relación causal que solo se conoce probando).

## Del árbol a los sistemas: cada palanca necesita un sistema que la mueva

Aquí el árbol hace el giro que le da título al caso. Una palanca sin responsable es un deseo. Para que alguien la mueva de forma sostenida, hace falta un **sistema**: un conjunto de personas, agentes de IA, reglas y datos con cinco rasgos: un **resultado propio** (*outcome*), un **dueño** (*owner*) humano, un **modelo causal** (*causal model*: qué factores producen el resultado), un **ciclo cerrado** (*closed loop*) de medir, decidir, intervenir y aprender, e **interfaces** (*interfaces*) con los vecinos. (Qué es y qué no es un sistema lo vieron los capítulos [5](https://aaramirez.github.io/telco-red-de-sistemas/05-que-es-un-sistema.html) y [6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html), y el [7](https://aaramirez.github.io/telco-red-de-sistemas/07-el-sistema-orientado-a-resultados.html) cuenta el ciclo cerrado.)

Mirando el árbol se ve de dónde salen los sistemas:

- **Cada palanca y cada línea del puente pide un sistema.** Adquisición, retención, expansión, monetización y reactivación son cinco de ingresos; los mercados nuevos, los productos nuevos y las fugas de facturación, que habilitan o protegen esas líneas, son tres más. Son los **ocho sistemas de ingresos** (I01 a I08).
- **Cada renglón grande del OPEX pide uno**, y las palancas de disponibilidad, capacidad, resolución y productividad caen aquí: red, mantenimiento, instalaciones, atención, productividad, tecnología, abastecimiento y administración forman los **ocho sistemas de gastos** (G01 a G08).
- **Cada nivel del tronco pide un sistema que lo integre**: S01 para el EBITDA, S02 para el crecimiento de los ingresos y S03 para la eficiencia del gasto, y por encima, S00, que cuida el valor total de la empresa.

Eso hace **20 sistemas que salen del árbol**. Los otros **15** no aparecen en él, porque no son una rama del dinero: son los **diez habilitadores** (datos, talento, IA, innovación, experiencia, riesgos, activos, aprendizaje, tecnología y finanzas), que prestan capacidades a todos, y los **cinco de gobierno** (dirección, resultados, recursos, coordinación y adaptación), que fijan metas, reparten recursos y resuelven conflictos. El árbol dice **qué mueve el resultado**; los habilitadores y el gobierno dicen **con qué** y **quién decide**. Todo junto es el mapa del capítulo siguiente. Y una frase de cuidado para quien lo lea con ojos de organigrama: **estos no son departamentos nuevos**. Un sistema es una unidad de resultado; una persona puede dar parte de su tiempo a varios y su jefe funcional sigue siendo su jefe.

*Diagrama: **De dónde salen los 35 sistemas.** Una columna a la izquierda con el árbol: tronco (EBITDA), ramas (ingresos y gastos) y palancas. Flechas hacia el centro, donde los sistemas se agrupan: S00 a S03 (el metasistema y los tres de resultados económicos), I01 a I08 (ingresos) y G01 a G08 (gastos), que son los 20 que salen del árbol. A la derecha, en otro tono y con una línea punteada, los 15 que no salen del árbol: T01 a T10 (habilitadores) y D01 a D05 (gobierno). Debajo, la cuenta: 1 + 3 + 8 + 8 + 10 + 5 = 35.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/14-el-arbol-de-valor.html#14-diagrama-6))

> **En Fibra Ejemplo.** Cuando Alicia mostró el árbol al comité, **Ciro Bermúdez**, el gerente comercial, preguntó por qué ventas no tenía «una rama propia». La respuesta de Amalia cambió la conversación: ventas **sí** está en el árbol, pero repartida: las altas nuevas son la hoja de la adquisición (I01), la expansión es otra (I03), el precio es de monetización (I05). «Tu área —dijo— no desaparece: el árbol no dibuja áreas, dibuja resultados.» Ciro sacó una hoja de papel y empezó a anotar quién de su equipo contribuía a cada una.

### La tecnología detrás del árbol

Cada nodo del árbol es una **consulta**: «clientes al cierre» sale del BSS; «bajas por causa», del CRM conciliado con el BSS; «costo por alta», del ERP cruzado con las órdenes del OSS. Hay tres piezas que lo sostienen. Una **capa de datos** que calcula los indicadores con reglas versionadas. Un **registro** que une cada hoja con su dueño y su sistema (el registro ESM, en el capítulo 55). Y una **gestión de cambios** que impide que alguien cambie la fórmula de «cliente» sin dejar rastro. Los agentes de IA que ayudan a mantener el árbol (por ejemplo, el que avisa cuando una hoja se calcula distinto de un mes a otro) se tratan en [«Agentes de IA para operadores»](https://aaramirez.github.io/agentes-de-ia-para-operadores/02-arbol-de-resultados.html) y se verán como roles dentro de los sistemas, nunca como sistemas.

La idea clave: **El árbol dice qué mueve el resultado; los sistemas son la forma de moverlo.**

### Pruébate

- **¿Qué relaciones del árbol se suman y cuáles no?**
  Respuesta: Solo las de fórmula (identidades contables, como EBITDA = ingresos − OPEX). Las causales y las hipotéticas se usan para decidir y se verifican con datos, pero no se multiplican hasta el EBITDA como si fueran una ecuación.
- **¿Por qué el beneficio de la disponibilidad de la red no se suma a la retención?**
  Respuesta: Porque las bajas por fallas ya son una causa de las bajas totales. Si G01 mejora la red y evita bajas, ese efecto ya está contado en la retención (I02); sumarlo otra vez es doble conteo.
- **Un mes típico de hoy tiene +71.400 de nuevas altas y −63.000 de bajas. ¿Qué dice eso?**
  Respuesta: Que la empresa vende mucho y pierde casi tanto: las bajas se comen casi todo lo que traen las altas. El neto del mes es de apenas +12.100 (0,29 %).
- **¿Por qué se dice que el árbol no dibuja áreas sino resultados?**
  Respuesta: Porque cada rama es una cifra del resultado (altas, bajas, precio, costo por alta) y la responsabilidad se asigna por cifra, no por departamento: ventas aparece repartida entre adquisición, expansión y monetización.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es un análisis de cohortes y cómo ayuda a saber cuánto dura un cliente captado, como el que se va a los tres meses?
   Pista: busca «cohort analysis retention curve».
2. ¿Qué diferencia hay entre una correlación y una relación causal, y por qué un árbol necesita las dos?
   Pista: busca «correlation vs causation».
3. ¿Qué es la elasticidad precio de la demanda y cómo se estima?
   Pista: busca «price elasticity of demand».
4. ¿Qué significa «mutuamente excluyentes y colectivamente exhaustivos» al descomponer un problema?
   Pista: busca «MECE principle».

### Para saber más

- [Árboles de valor: el tronco financiero](https://aaramirez.github.io/arboles-de-valor/02-el-tronco-financiero.html) · del EBITDA a las primeras ramas
- [Árboles de valor: descomponer sin trampas](https://aaramirez.github.io/arboles-de-valor/03-descomponer-sin-trampas.html) · cuándo se suma y cuándo no
- [Árboles de valor: sensibilidad y elasticidad](https://aaramirez.github.io/arboles-de-valor/10-sensibilidad-y-elasticidad.html) · cuánto mueve cada hoja
- [EBITDA](https://en.wikipedia.org/wiki/EBITDA) · el indicador del tronco del árbol
