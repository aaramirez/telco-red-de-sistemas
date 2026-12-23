---
titulo: "Fibra Ejemplo hoy: el operador, sus números y sus problemas"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 13 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/13-fibra-ejemplo-hoy.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Fibra Ejemplo hoy: el operador, sus números y sus problemas

*El lunes 4 de enero de 2027, a las 8:30, Alicia Ferrán entra a su primera reunión como gerente de gestión de resultados con una sola página: la foto de Fibra Ejemplo en diciembre de 2026. Cien mil clientes, un ARPU de US$42, un EBITDA de US$1,352 millones al mes y un churn del 1,5 %. Antes de diseñar nada, la dirección necesita ponerse de acuerdo en esos números, en cómo se cuentan y en de dónde salen. Este capítulo es esa página, desarrollada: el operador, sus planes, su estado de resultados de un mes, la bañera de sus clientes y los síntomas de una empresa que gestiona actividades. Harás dos laboratorios y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/13-fibra-ejemplo-hoy.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El lunes 4 de enero de 2027, a las 8:30, **Alicia Ferrán** llega a la sala del comité de dirección de **Fibra Ejemplo** con una página impresa. Ese día estrena un cargo que no existía la semana anterior, el de **gerente de gestión de resultados**, y la primera tarea que le dio **Alberto Lugo**, el director general, es corta de decir y larga de hacer: «Dime dónde estamos, con números que nadie discuta». Fibra Ejemplo es un operador de telecomunicaciones **ficticio**: su historia, sus personas y todas sus cifras están inventadas para enseñar, y lo que sigue ocurre entre enero de 2027 y marzo de 2028. Los números de este capítulo son los de **diciembre de 2026**, preliminares hasta que el cierre contable del día 8 hábil de enero los confirme.

Cuando el comité se sienta, Alicia descubre que «dónde estamos» tiene tres respuestas. Para el área comercial, un cliente es quien firmó un contrato. Para red, es una **ONT** (*Optical Network Terminal*, la cajita que convierte la luz de la fibra en cable y Wi-Fi) encendida con luz verde. Para finanzas, es quien recibe una factura. Las tres cuentas se parecen y ninguna coincide. Por eso empieza por lo básico, que es también lo más importante del capítulo: **antes de diseñar sistemas hay que fijar la línea base**, es decir, el punto de partida con su fórmula, su fuente y su fecha.

> **Imagínalo así.** Piensa en un chequeo médico anual. Nadie receta antes de mirar el análisis de sangre, la presión y el peso, y nadie discute el análisis: tiene valores de referencia y un laboratorio que lo firma. La **línea base** (*baseline*) es el chequeo de la empresa: pocas cifras, cada una con su unidad, su periodo y su fuente. Si dos médicos miden la presión de manera distinta, no hay diagnóstico; hay discusión.

En este capítulo no se propone nada todavía. Se **describe** Fibra Ejemplo. El [capítulo 14](https://aaramirez.github.io/telco-red-de-sistemas/14-el-arbol-de-valor.html) arma con estos números el árbol de valor, el [15](https://aaramirez.github.io/telco-red-de-sistemas/15-las-metas-de-la-direccion.html) traduce las metas de la dirección y el [16](https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html) dibuja el mapa de sistemas que sale de todo eso. Y una advertencia que vale para todo el caso: el modelo de 35 sistemas es una **propuesta** de este curso, no una norma.

## El operador: tres ciudades, ocho centrales, unos 100.000 clientes y el barrio Las Acacias

Fibra Ejemplo lleva internet por **fibra hasta el hogar** (**FTTH**, *Fiber To The Home*) a unos **100.000 clientes** residenciales en tres ciudades. La red cuelga de **ocho centrales**: Centro, Norte, Sur, Este, Oeste, Puerto, Lago y Valle. Cada central tiene un router de agregación y unas seis **OLT** (*Optical Line Terminal*, terminal de línea óptica: el equipo que, en la central, habla con los equipos de los clientes de una zona). En total son **48 OLT** y unos 3.850 puertos **PON** (*Passive Optical Network*, red óptica pasiva), que es como se llama a cada rama de fibra que sale de una OLT. En el hogar, el cliente tiene su ONT. Cómo funciona todo eso por dentro lo cuentan los cursos de [GPON](https://aaramirez.github.io/gpon/temario.html) y [OLT](https://aaramirez.github.io/olt/temario.html); aquí basta con que sepas que hay una red física con dueños, turnos y averías.

Un barrio sirve de ejemplo a lo largo de todo el caso: **Las Acacias**, en la central Norte (que atiende a unos 12.500 clientes). Tiene 512 casas en 32 manzanas, se encendió en noviembre de 2025 y a fines de 2026 tiene unos 200 clientes. Allí viven **Carmen Díaz**, la clienta de la casa 214, y **Elena Paredes**, la primera clienta del barrio. Aparecerán de vez en cuando porque son personas que cualquier empleado reconoce: la clienta que llama porque se le puso la luz roja y la que sube de plan un domingo por la noche.

*Diagrama: **Fibra Ejemplo en una vista.** Ocho centrales en dos filas, cada una con sus seis OLT; la central Norte, resaltada, atiende Las Acacias. A la derecha, las cifras de diciembre de 2026: 100.000 clientes, 48 OLT, unos 3.850 puertos PON, planes de 200, 500 y 1.000 megas, un ARPU (ingreso promedio por cliente, que se explica en la sección siguiente) de US$42 e ingreso reconocido de US$3,652 millones al mes. Abajo, de dónde sale cada tipo de número: los clientes y las facturas, del sistema de facturación; la red, del sistema de gestión de red; el dinero contable, del sistema financiero.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/13-fibra-ejemplo-hoy.html#13-diagrama-1))

### Qué es un cliente y de dónde sale cada número

La confusión del comité de dirección no es un defecto de Fibra Ejemplo: es lo normal en un operador, porque los datos viven en sistemas de software distintos, cada uno con su propia idea de «cliente». En este caso, **cliente** quiere decir *quien tiene un servicio activo y recibe factura al cierre del mes*. Esa definición se escribe en el **contrato de resultados** (*outcome contract*: el documento que dice qué resultado debe lograr un sistema, con su fórmula, su fuente y su meta) de cada sistema que la use, y la firma su **dueño del resultado** (*outcome owner*, la persona que responde por él). Una advertencia de vocabulario: los «sistemas» de software de abajo no son los sistemas de este caso, que son unidades de resultado con dueño; la diferencia se explica en el [capítulo 6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html) y el software se estudia a fondo en [«Arquitectura de los sistemas de un telco»](https://aaramirez.github.io/arquitectura-de-sistemas-telco/).

> **En la práctica.** **Dónde vive cada número.** Los clientes, los planes y las bajas están en el **BSS** (*Business Support Systems*, sistemas de soporte de negocio: catálogo, pedidos, facturación y cobro). El motivo de cada baja lo anota el **CRM** (*Customer Relationship Management*, la gestión de la relación con el cliente) cuando alguien llama. La planta y las órdenes de instalación están en el **OSS** (*Operations Support Systems*, sistemas de soporte de operaciones) y la salud de los equipos, en el **NMS** (*Network Management System*, sistema de gestión de red). El ingreso reconocido y el gasto son del **ERP** (*Enterprise Resource Planning*, planificación de recursos empresariales), que lleva el libro mayor. Todo eso llega a una plataforma de datos y a los tableros de **BI** (*Business Intelligence*, inteligencia de negocios). Como ejemplos públicos del mercado a diciembre de 2026: Salesforce, Microsoft Dynamics 365 o HubSpot para el CRM; SAP S/4HANA, Oracle NetSuite u Odoo para el ERP; Power BI, Tableau, Metabase o Apache Superset para BI. No son recomendaciones: lo importante es que cada cifra tenga **una** fuente.

## Planes, precios con y sin impuesto, y el ARPU

Fibra Ejemplo vende tres planes de internet y cuatro adicionales (la **IP** fija, de *Internet Protocol*, protocolo de internet, es una dirección de internet que no cambia). Todos los precios que ve el cliente **incluyen el impuesto del 15 %** (el caso usa ese valor como ejemplo). Lo que queda para la empresa es el precio dividido entre 1,15.

| Plan | Velocidad | Precio al cliente (con impuesto) | Precio sin impuesto | Clientes |
|---|---|---|---|---|
| Hogar 200 | 200 Mbps | US$30,00 | US$26,09 | 51.000 |
| Hogar 500 | 500 Mbps | US$45,00 | US$39,13 | 34.000 |
| Hogar 1000 | 1.000 Mbps | US$65,00 | US$56,52 | 15.000 |
| « + Voz» (adicional) | telefonía | +US$7,00 | +US$6,09 | 15.000 |
| « + TV» (adicional) | televisión | +US$12,00 | +US$10,43 | 3.000 |
| « + Wi-Fi en malla» (adicional) | cobertura extra en la casa | +US$8,00 | +US$6,96 | 2.000 |
| « + IP fija» (adicional) | dirección de internet que no cambia | +US$10,00 | +US$8,70 | 600 |

La última columna es un dato de este caso (ilustrativo, como todo): de los 100.000 clientes, 51.000 tienen Hogar 200, 34.000 tienen Hogar 500 y 15.000 tienen Hogar 1000; entre ellos, 15.000 agregan la voz, 3.000 la TV, 2.000 el Wi-Fi en malla y 600 la IP fija. Con esa mezcla, la cuenta sale así:

- Hogar 200: 51.000 × US$30 = US$1.530.000
- Hogar 500: 34.000 × US$45 = US$1.530.000
- Hogar 1000: 15.000 × US$65 = US$975.000
- Voz: 15.000 × US$7 = US$105.000
- TV: 3.000 × US$12 = US$36.000
- Wi-Fi en malla: 2.000 × US$8 = US$16.000
- IP fija: 600 × US$10 = US$6.000
- **Total facturado por mes: US$4.198.000**, que el caso redondea a US$4,20 millones

Dividido entre los 100.000 clientes, da **US$41,98, es decir, unos US$42 por cliente**: el **ARPU** (*Average Revenue Per User*, ingreso promedio por cliente). Fíjate en que el ARPU de US$42 **no es el precio de ningún plan**: es un promedio de una mezcla, y cualquier cambio en la mezcla, por ejemplo que más gente suba de 200 a 500, lo mueve sin tocar un solo precio.

### MRR e ingreso reconocido: dos números del mismo dinero

Esos US$4,20 millones (4,198 redondeados) tienen dos nombres, y confundirlos es el error más común de las primeras reuniones. El **MRR** (*Monthly Recurring Revenue*, ingreso recurrente mensual) es una **foto al cierre del mes**: cuánto valen, con el precio de lista y con impuesto, los servicios que están activos ese día. Es un *stock*, como el saldo de una cuenta. El **ingreso reconocido** es lo que la contabilidad anota como ganado en el mes, **sin impuesto** (porque el impuesto no es de la empresa: se cobra para entregarlo al fisco) y en proporción a los días en que el servicio funcionó. Es un *flujo*, como el sueldo que cobras en un mes.

Con los datos del caso:

- MRR de diciembre de 2026: 100.000 × US$42 = **US$4,20 millones** (con impuesto).
- Ingreso reconocido del mes: US$4,20 millones ÷ 1,15 = **US$3,652 millones** (sin impuesto). Al año son unos US$43,8 millones.
- La diferencia, US$0,548 millones, es el impuesto.

Un cliente que se activa el día 20 de enero muestra el ejemplo: su servicio de US$42 cuenta **completo** en el MRR del 31 de enero, pero en el ingreso reconocido de enero entran solo 12 de 31 días (del 20 al 31): US$36,52 × 12 ÷ 31 ≈ US$14,14. Ni uno ni otro es «el verdadero»: miden cosas distintas, y por eso cada meta del caso dice cuál usa.

*Diagrama: **De los planes al ARPU, al MRR y al ingreso reconocido.** A la izquierda, la mezcla de clientes por plan (51.000, 34.000 y 15.000) con los cuatro adicionales (voz, TV, Wi-Fi en malla e IP fija, US$163.000 en total). Al centro, la suma: US$4,198 millones al mes, que dividido entre 100.000 clientes da unos US$42 de ARPU. A la derecha, el mismo dinero visto de dos maneras: el MRR de US$4,20 millones (foto al cierre, con impuesto) y el ingreso reconocido de US$3,652 millones (flujo contable, sin impuesto). La diferencia de US$0,548 millones es el impuesto del 15 %.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/13-fibra-ejemplo-hoy.html#13-diagrama-2))

## El estado de resultados de un mes: ingresos, costos por área y EBITDA

Un **estado de resultados** es la cuenta de un periodo: lo que entró, lo que costó y lo que queda. El de diciembre de 2026 de Fibra Ejemplo, en miles de dólares (en la primera línea de costos, el «tránsito IP» es lo que se le paga a otro operador por llevar el tráfico del cliente hacia el resto de internet, con el lenguaje de datos que lleva ese nombre):

| Línea | Miles de US$ al mes | US$ por cliente |
|---|---|---|
| **Ingreso reconocido** | **3.652** | **36,52** |
| Red y transporte (energía, enlaces, tránsito IP, arriendos de postes y ductos) | 550 | 5,50 |
| Mantenimiento de planta y equipos | 200 | 2,00 |
| Instalaciones y activación (cuadrillas propias y Cuadrillas del Valle) | 250 | 2,50 |
| Atención (Contacto Uno 210; tiendas y canales digitales 90) | 300 | 3,00 |
| Tecnología (licencias, nube, centro de datos, soporte) | 220 | 2,20 |
| Comercial y marketing (comisiones 150, campañas 130) | 280 | 2,80 |
| Administración, sede y personal de apoyo | 300 | 3,00 |
| Abastecimiento, almacenes y logística | 50 | 0,50 |
| Otros (incobrables y cobranza 90, seguros 20, regulatorio 40) | 150 | 1,50 |
| **OPEX total** | **2.300** | **23,00** |
| **EBITDA** | **1.352** | **13,52** |

El **OPEX** (*operating expenditure*, gasto operativo) es lo que cuesta operar el negocio cada mes: energía, sueldos, arriendos, licencias, comisiones. El **EBITDA** (*Earnings Before Interest, Taxes, Depreciation and Amortization*, resultado antes de intereses, impuestos, depreciación y amortización) es el ingreso menos ese OPEX: **US$1,352 millones al mes, un margen del 37,0 %** sobre el ingreso (1.352 ÷ 3.652), unos US$16,2 millones al año. Dicho sin siglas: de cada dólar que Fibra Ejemplo gana en un mes, 37 centavos quedan después de pagar la operación. La línea del OPEX es **mutuamente excluyente**: cada dólar está en una sola fila, para que sumen sin trampa. Más adelante verás que esa disciplina es lo que permite decir qué sistema es responsable de cada línea.

Dos aclaraciones que evitan malentendidos:

- **EBITDA no es caja.** Deja fuera el **CAPEX** (*capital expenditure*, inversión): la fibra que se tiende, las OLT que se compran. Esos gastos se reparten en años por la depreciación y no están en el OPEX. Una empresa puede tener un EBITDA hermoso y estar corta de efectivo porque invirtió mucho. El caso trata el EBITDA porque es el resultado que la dirección eligió explicar; el valor total de la empresa es más que eso, y de ello se ocupa el sistema S00.
- **No hay una línea de «productividad».** La mejora operativa ahorra dinero dentro de las líneas de otros: menos horas de cuadrilla bajan la línea de instalaciones, no una fila propia. Cuando se cuenten ahorros, hay que cuidar que no se sumen dos veces.

Una cifra derivada que se usará mucho: el **costo por alta**. Las instalaciones cuestan US$250.000 al mes y se hacen 1.800 altas, así que cada cliente nuevo cuesta unos **US$139** de instalar (250.000 ÷ 1.800). A eso se suma el **CAC** (*Customer Acquisition Cost*, costo de adquisición de cliente), que el caso define como el gasto comercial entre las altas **nuevas**: US$280.000 ÷ 1.700 ≈ **US$164,7**. Adquirir un cliente cuesta entonces cerca de **US$304** de OPEX (164,7 + 139) antes de empezar a facturar, más unos US$220 de CAPEX en equipos y acometida. El [capítulo 20](https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html) es el dueño de esa definición.

*Diagrama: **El mes de Fibra Ejemplo en una barra.** Una barra horizontal de US$3,652 millones de ingreso se divide en nueve tramos de OPEX (de red y transporte, 550, a abastecimiento, 50) y lo que sobra, el EBITDA de US$1,352 millones, que es el 37,0 %. Debajo, la misma cuenta por cliente: US$36,52 de ingreso, US$23,00 de OPEX y US$13,52 de EBITDA. El tramo más grande de costo es la red; el más pequeño, abastecimiento.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/13-fibra-ejemplo-hoy.html#13-diagrama-3))

> **Laboratorio interactivo: El estado de resultados de Fibra Ejemplo**
>
> Mueve los clientes y el ARPU (con impuesto) y cambia cualquier línea de costo; mira cómo reacciona el EBITDA y el margen. Parte de «Diciembre de 2026» y compara con «Julio de 2027», que es parte de la historia ficticia del capítulo 56. Prueba qué pasa si el ARPU baja US$2: ¿cuántos clientes más hacen falta para recuperar el EBITDA?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/13-fibra-ejemplo-hoy.html#13-lab-1

### La práctica: tu propio estado de resultados

### Práctica (en la terminal): Calcular el estado de resultados de Fibra Ejemplo

Vas a escribir un script corto con Python de la biblioteca estándar (sin instalar nada) que calcula el ingreso reconocido, el EBITDA y el margen de Fibra Ejemplo y la cantidad de altas que hacen falta para reponer las bajas. Necesitas Python 3. Guarda el script como `estado_resultados.py`.

```
base = {  # miles de US$ al mes, diciembre de 2026
    "Red y transporte": 550, "Mantenimiento": 200, "Instalaciones": 250,
    "Atención": 300, "Tecnología": 220, "Comercial y marketing": 280,
    "Administración": 300, "Abastecimiento": 50, "Otros": 150,
}
clientes, arpu_con_impuesto, impuesto = 100_000, 42.0, 0.15
altas, bajas_pct = 1_800, 0.015

mrr = clientes * arpu_con_impuesto / 1000
ingreso = mrr / (1 + impuesto)
opex = sum(base.values())
ebitda = ingreso - opex
print(f"MRR {mrr:,.0f} mil | ingreso reconocido {ingreso:,.1f} mil | OPEX {opex:,.0f} mil")
print(f"EBITDA {ebitda:,.1f} mil | margen {ebitda / ingreso:.1%} | por cliente US${ebitda * 1000 / clientes:.2f}")

bajas = clientes * bajas_pct
print(f"Bajas {bajas:,.0f}; altas que solo reponen: {bajas / altas:.0%}; crecimiento neto {altas - bajas:+,.0f}")

costo_alta = base["Instalaciones"] * 1000 / altas
print(f"Costo de instalar un cliente nuevo: US${costo_alta:,.0f}")
```

```
# Windows
python estado_resultados.py

# macOS y Linux
python3 estado_resultados.py
```

1. Confirma que el EBITDA es 1.352 mil dólares y el margen, 37,0 % (Python escribe la coma para los miles y el punto para los decimales).
2. Cambia `arpu_con_impuesto` a `40.0` y vuelve a correr: ¿cuánto baja el EBITDA?
3. Cambia `bajas_pct` a `0.0045`: ¿qué parte de las altas hace crecer a la empresa?

**Qué observar:** con el ARPU de US$40 el ingreso baja unos US$174 mil y todo ese dinero se resta del EBITDA, porque el OPEX no cambia: el margen cae de 37,0 % a 33,9 %. Un cambio de US$2 en el ARPU (un 4,8 %) mueve el EBITDA un 12,9 %. Con el churn en 0,45 %, las altas que solo reponen bajan de 83 % a 25 %: casi todo lo que se vende es crecimiento.

## Altas, bajas y la base de clientes: un churn del 1,5 %

Los 100.000 clientes no son una cifra fija: cada mes entran unos y salen otros. Imagina una **bañera**: el agua que entra por la canilla son las altas, el agua que se va por el desagüe son las bajas, y el nivel es la base de clientes. En diciembre de 2026 la canilla echa **1.800 altas** al mes y el desagüe se lleva **1.500 bajas**. El nivel sube 300 al mes, un 0,3 %. La bañera tiene el tapón medio puesto.

Las bajas se miden con el **churn** (la tasa de bajas, del inglés *to churn*, agitar): **bajas del mes ÷ clientes activos al inicio del mes**. Con 100.000 clientes al inicio y 1.500 bajas, el churn de diciembre fue de **1,5 %**. Dos precisiones importantes: el denominador es la base **del inicio** del mes, no la del cierre, y la baja se cuenta cuando el servicio termina, no cuando el cliente llama a avisar. Cada baja le quita a Fibra Ejemplo US$42 de MRR: 1.500 bajas son **US$63.000 de MRR perdidos cada mes**.

### Por qué se van: una causa por baja

Cuando alguien se da de baja, el CRM le pide al agente que anote **una causa principal**. Una sola, aunque en la realidad las causas se mezclan, para que la suma cuadre con las 1.500 bajas y nadie cuente dos veces. Así se repartieron en diciembre de 2026:

| Causa principal | Bajas | Parte |
|---|---|---|
| Fallas recurrentes del servicio | 450 | 30 % |
| Precio y competencia | 330 | 22 % |
| Atención | 255 | 17 % |
| Mora y desconexión | 225 | 15 % |
| Mudanzas | 150 | 10 % |
| Otras | 90 | 6 % |
| **Total** | **1.500** | **100 %** |

El dato que más importa del cuadro es de otra clase: según un primer análisis, **un tercio de las bajas, unas 500, era evitable con lo que ya existía**: un técnico que llegara al segundo aviso de falla, una llamada antes de la desconexión por mora, un cliente al que se le ofreció el plan correcto. Lo que nadie hacía era juntar esas piezas, que viven en áreas distintas.

### Las altas y el cuello de botella

Del lado de las altas, el embudo de un mes es:

1. **2.000 pedidos aceptados** (ventas confirmadas, entre nuevas y reactivaciones).
2. Un **10 % de *fallout*** (*fallout*: pedidos que se caen antes de activarse, por factibilidad, falta de cita o cancelación): 200.
3. **1.800 altas activadas**: 1.700 clientes nuevos y 100 reactivaciones (exclientes que vuelven).

La **capacidad de instalación es de 1.800 al mes**. Esa cifra, que a primera vista parece solo un dato de operaciones, es la **restricción** del crecimiento: por más pedidos que venda el área comercial, no se activan más de 1.800 clientes mensuales. El [capítulo 4](https://aaramirez.github.io/telco-red-de-sistemas/04-gestion-por-resultados-y-estructuras.html) cuenta de dónde viene la idea (Eliyahu Goldratt, *La meta*, 1984) y el [capítulo 15](https://aaramirez.github.io/telco-red-de-sistemas/15-las-metas-de-la-direccion.html) la usa para ver si las metas son alcanzables.

*Diagrama: **La bañera de los clientes.** En el centro, el nivel de 100.000 clientes al inicio del mes. Por arriba entran 1.800 altas (1.700 nuevas y 100 reactivaciones), limitadas por la capacidad de instalación de 1.800. Por abajo salen 1.500 bajas, que son el 1,5 % de la base. A la derecha, las bajas por causa principal: fallas recurrentes 450, precio y competencia 330, atención 255, mora y desconexión 225, mudanzas 150 y otras 90; una de cada tres era evitable con lo que ya existía.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/13-fibra-ejemplo-hoy.html#13-diagrama-4))

> **Laboratorio interactivo: La base que se vacía**
>
> Mueve el churn y las altas y mira cuántas altas se gastan solo en reponer las bajas, hacia dónde se encamina la base en doce meses y en qué nivel se estabilizaría. Con el churn actual de 1,5 %, de cada 100 altas, ¿cuántas hacen crecer a Fibra Ejemplo? ¿Y con un churn del 0,45 %?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/13-fibra-ejemplo-hoy.html#13-lab-2

La cuenta de la bañera tiene una lección general: **para no achicarse hay que vender cada mes tanto como se pierde**. Con un churn de 1,5 %, de cada 100 altas, **83** (1.500 de 1.800) solo reponen lo que se fue y apenas 17 hacen crecer la empresa. Si el churn bajara a 0,45 %, las bajas serían 450 y de cada 100 altas, 75 serían crecimiento. Retener es, en dinero, una forma de vender.

## Las áreas y sus metas, y las personas que aparecen en el caso

Fibra Ejemplo está organizada como casi todos los operadores: en **áreas** con un jefe y una meta cada una. Las metas de esta tabla son típicas de un operador y las usamos como **ejemplo ilustrativo**.

| Área | Quién la dirige | Meta de actividad típica |
|---|---|---|
| Comercial | Ciro Bermúdez, gerente comercial (con Mariana Lozano, jefa de marketing) | Cerrar 2.000 pedidos aceptados al mes |
| Operaciones de campo | Wilmer Acosta, gerente de campo (con Leonor, supervisora, e Ismael, despachador) | Instalar lo que se vende y cerrar las órdenes en la fecha de la cita |
| Red | Víctor Montoya, gerente de operaciones de red (con Beatriz, jefa de turno del **NOC**, *Network Operations Center*, centro de operaciones de red) | Disponibilidad promedio de la red de 99,9 % |
| Atención | Lidia Paz, gerente de atención (con Mónica, supervisora en Contacto Uno) | Contestar el 80 % de las llamadas en 20 segundos y cerrar el 95 % de los casos en 24 horas |
| Finanzas | Amalia Cortés, directora financiera | Cierre contable el día 8 hábil y gasto dentro del presupuesto |
| Tecnología y datos | Fernando, gerente de tecnología (con Silvana Ocampo, arquitecta, y Lorenzo Gil, jefe de datos) | Disponibilidad de los sistemas de software de 99,5 % |

Alberto Lugo preside el comité de dirección y **Osvaldo Reyes**, director de operaciones, coordina a campo, red y atención. Dos personas más importan para el caso porque estrenan cargo en enero de 2027: **Alicia Ferrán**, que coordina la gestión de resultados, y **Renata Silva**, que liderará la retención desde un rol que se crea esa semana. También aparece **Carlos Medina**, un ingeniero de red de la comunidad de Víctor Montoya, en quien se verá la diferencia entre el jefe que cuida su oficio y la líder que decide en qué aporta a retención.

Mira la columna de la derecha. Es cuidada, medible, razonable, y habla de **actividades**: pedidos cerrados, órdenes cumplidas, llamadas contestadas, horas de red disponibles. Ninguna menciona el resultado que le importa a la empresa, que son los clientes que se quedan y el dinero que producen. Cada jefe cumple, con razón, su parte.

## Los síntomas: muchos informes, pilotos sueltos y metas de área que no suman

Cuando la dirección mira la empresa desde arriba, se ven cuatro síntomas. Ninguno es una falla de nadie: son el efecto normal de **gestionar actividades**.

**1. Las metas de área se cumplen y el resultado se resiente.** El área comercial cierra sus 2.000 pedidos y gana su meta. Campo solo tiene capacidad para 1.800 altas, y el 10 % de los pedidos (200 al mes) no llega a activarse: unos se caen por falta de factibilidad técnica, otros por falta de cita o por cancelación del cliente, y cuando la agenda de campo está llena los demás esperan semanas y algunos clientes se arrepienten. Cada área cumple y la empresa pierde 200 altas al mes. Es un ejemplo exacto del capítulo 1: el organigrama explica quién depende de quién, no cómo se produce el resultado.

**2. Los promedios esconden la causa.** La red cumple su disponibilidad de 99,9 % **en promedio**, pero un grupo de clientes, siempre los mismos, sufre fallas repetidas, y esas fallas son la causa principal de 450 bajas al mes. El promedio de la red está perfecto; esos clientes se van. Atención cierra el 95 % de los casos en 24 horas, y aun así 255 clientes se dan de baja por mala atención: se cierran casos que no se resuelven.

**3. Pilotos sueltos.** En 2026 hubo tres intentos de mejorar la retención, y ninguno tenía un dueño del resultado:

- un asistente de WhatsApp que el área de atención probó para resolver reinicios de ONT;
- un modelo de riesgo de baja que la analista de datos **Victoria Solís** entrenó con datos del CRM y que nadie usa porque no hay quien lo lleve a una decisión;
- un descuento de retención del 20 % por seis meses que Contacto Uno ofrece cuando el cliente llama a darse de baja, sin que nadie mida si el cliente se quedó por el descuento o se habría quedado igual.

Los tres miden **su** resultado (conversaciones atendidas, aciertos del modelo, ofertas aceptadas), no las bajas evitadas.

**4. Muchos informes y poca decisión.** Cada área manda su informe mensual con sus indicadores. Hay tantos que la reunión mensual se va en conciliar números («tu 100.000 no es mi 100.000») y casi nada en decidir algo.

*Diagrama: **Tres metas de área que se cumplen mientras el resultado empeora.** Cada fila muestra una meta que se cumple, el efecto que no ve y la cifra que lo muestra. Comercial cierra 2.000 pedidos y Campo solo activa 1.800: se pierden 200 altas al mes. Red cumple 99,9 % de disponibilidad en promedio y las fallas recurrentes causan 450 bajas. Atención cierra el 95 % de los casos en 24 horas y la atención causa 255 bajas. Abajo, el resultado que nadie tenía en su meta: 1.500 bajas al mes contra 1.800 altas.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/13-fibra-ejemplo-hoy.html#13-diagrama-5))

La pregunta que Alicia lleva en su página es la que da origen a todo el caso: **¿qué interacciones, capacidades, reglas y retroalimentación hacen falta para producir el resultado?** Y la primera respuesta es práctica: hay que pasar de medir lo que cada área hace a medir lo que la empresa produce, con una fuente por cifra y un dueño por resultado.

> **En Fibra Ejemplo.** Alicia hace en su primera semana algo que no parece gran cosa: escribe una definición de «cliente» (servicio activo con factura al cierre del mes), la lleva a la directora financiera **Amalia Cortés**, que la firma, y la pone en la cabecera de cada informe. Ese pequeño documento tiene un nombre dentro del modelo: es la primera pieza de un **contrato de resultados**, y su dueña es Amalia, no un comité. Al mes siguiente los informes son la mitad, y la reunión de dirección ya no empieza con una discusión de cifras.

### La tecnología detrás de la línea base

Esta página de números sale de **cinco consultas a cinco sistemas de software**: clientes, planes y bajas, del BSS; motivo de baja, del CRM; altas y capacidad, del OSS y del BSS; ingreso y gasto, del ERP; y disponibilidad, del NMS. Lo que en la mayoría de los operadores falta es la capa que las **concilia**: una plataforma de datos (con herramientas como dbt, Apache Airflow, PostgreSQL o Snowflake, solo ejemplos públicos a diciembre de 2026) donde «cliente» y «baja» se definen una sola vez, y un **registro de sistemas y resultados** (el registro **ESM**, *Enterprise System Management*, gestión de sistemas empresariales, del capítulo 55, que registra cada sistema de este caso) donde la definición queda atada al dueño que la firmó. La línea base de un caso real es tan buena como esa conciliación.

La idea clave: **Antes de diseñar sistemas hay que conocer la línea base, con su fuente y su fecha.**

### Pruébate

- **¿Por qué el ARPU de US$42 no es el precio de ningún plan?**
  Respuesta: Porque es un promedio de una mezcla: 51.000 clientes pagan US$30, 34.000 pagan US$45, 15.000 pagan US$65 y algunos agregan voz, TV, Wi-Fi en malla o IP fija (US$163.000 en total). Cambia si cambia la mezcla, aunque no cambie ningún precio.
- **¿Qué diferencia hay entre el MRR de US$4,20 millones y el ingreso reconocido de US$3,652 millones?**
  Respuesta: El MRR es una foto al cierre del mes, con impuesto; el ingreso reconocido es lo que la contabilidad anota como ganado en el mes, sin impuesto y por los días en que el servicio funcionó. El impuesto del 15 % explica US$0,548 millones.
- **Con 100.000 clientes al inicio y 1.500 bajas, ¿cuánto es el churn y por qué se divide entre los clientes del inicio?**
  Respuesta: 1,5 %. El denominador es la base del inicio del mes para que todos los clientes que podían irse estén contados una sola vez, sin mezclar los que llegaron durante el mes.
- **¿Por qué una empresa puede tener todas las metas de área cumplidas y aun así perder clientes?**
  Respuesta: Porque las metas miden actividades de cada área (pedidos cerrados, llamadas contestadas, disponibilidad promedio) y el resultado, los clientes que se quedan, depende de cómo se combinan las áreas: Campo instala 1.800 aunque Comercial venda 2.000, y el promedio de la red esconde a los clientes con fallas repetidas.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué dice la norma contable sobre cuándo se «reconoce» un ingreso por un servicio que se presta mes a mes y por qué eso difiere de cuando se factura?
   Pista: busca «NIIF 15 reconocimiento de ingresos de contratos con clientes».
2. ¿Cómo se calcula el churn de ingresos (*revenue churn*) y en qué se diferencia del churn de clientes?
   Pista: busca «logo churn vs revenue churn».
3. ¿Qué es un puerto PON y cuántas ONT puede atender?
   Pista: busca «split ratio GPON 1:64».
4. ¿Qué diferencia hay entre el ARPU (por cliente) y el ARPA (por cuenta) y cuándo conviene cada uno?
   Pista: busca «ARPU vs ARPA».

### Para saber más

- [Average revenue per user](https://en.wikipedia.org/wiki/Average_revenue_per_user) · definición de ARPU, con sus variantes
- [Churn rate](https://en.wikipedia.org/wiki/Churn_rate) · definición y formas de medirlo
- [EBITDA](https://en.wikipedia.org/wiki/EBITDA) · qué incluye, qué no y sus críticas
- [Árboles de valor: del tablero al árbol](https://aaramirez.github.io/arboles-de-valor/01-del-tablero-al-arbol.html) · por qué empezar por una línea base con fuente
