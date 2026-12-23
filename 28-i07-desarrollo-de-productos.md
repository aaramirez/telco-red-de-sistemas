---
titulo: "I07 Desarrollo de Productos"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 28 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/28-i07-desarrollo-de-productos.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# I07 Desarrollo de Productos

*El martes 12 de octubre de 2027, en el comité de resultados, Fabián Mora pone sobre la mesa tres ideas de producto y una pregunta incómoda: cuánto cuesta equivocarse. Hasta entonces Fibra Ejemplo lanzaba un producto cuando alguien se entusiasmaba y se enteraba del resultado un año después. Este capítulo es el expediente de I07: un sistema que lleva cada idea por cuatro puertas, detiene a tiempo las que no valen y cuenta el ingreso de lo que sí sale una sola vez. Harás dos laboratorios, una práctica y la lista de implantación del sistema.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/28-i07-desarrollo-de-productos.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El martes 12 de octubre de 2027 es el segundo martes del mes y, por eso, día de **comité de resultados** en **Fibra Ejemplo**, el operador ficticio de este caso (su historia y todas sus cifras están inventadas para enseñar). **Alicia Ferrán** preside. **Fabián Mora**, jefe de precios y producto, viene de otro sistema: desde febrero es el dueño de I05 y desde agosto también de I07. Trae tres ideas de producto. La última vez que Fibra Ejemplo lanzó un adicional, la televisión de 2026, tardó once meses desde la idea hasta el catálogo y nadie escribió qué resultado esperaba. Hoy el comité aprueba la primera decisión de I07 (`DEC-I07-001`): cada idea pasa por cuatro puertas y el ingreso de un producto nuevo se cuenta una sola vez.

Este capítulo es el **expediente** de I07: cada sección corresponde a uno o más de los 13 documentos, y todo se puede descargar en Markdown (lo explica el traspaso). Una advertencia: el modelo de 35 sistemas, la ficha de 12 componentes y las ocho etapas son una **propuesta** de este curso, no una norma. El [capítulo 17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html) explica cómo leer un expediente y el [capítulo 9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html), la ficha en la que se apoya.

## La idea con una analogía, y qué no es este sistema

> **Imagínalo así.** Piensa en la cocina de un restaurante que quiere ampliar la carta. Un plato nuevo no entra a la carta porque al chef le gusta: primero se pregunta a los clientes habituales qué echan de menos, después se cocina una versión para probar en la cocina, luego se ofrece a una mesa de clientes y solo al final se imprime en la carta. Si en cualquier paso el plato no convence, se retira sin haber impreso nada. Y cuando se vende, el dinero entra una sola vez a la caja, aunque lo hayan inventado el chef, el mesero que lo recomienda y el cliente que lo pidió.

Un **sistema orientado a resultados** (*outcome-oriented system*) es un conjunto de personas, agentes de inteligencia artificial, reglas e interfaces con un **dueño del resultado** (*outcome owner*) que responde por un cambio verificable, no por una lista de tareas. I07 es el que cuida el catálogo de productos nuevos de Fibra Ejemplo, y el cambio que debe producir es que más clientes usen, y sigan usando, lo que la empresa lanza. Su propósito, en una frase: **mantener un catálogo de productos que responda a necesidades reales de los clientes y deje valor a la empresa**.

I07 **no** es:

- **No es el área de producto.** El área sigue existiendo; I07 organiza el resultado, con aportes de varias áreas y sin cambiar a nadie de jefe.
- **No es el software del catálogo.** El catálogo de productos vive en el BSS (*Business Support Systems*, los sistemas de soporte del negocio: facturación, catálogo y pedidos). Es una herramienta de I07, no I07. El [capítulo 6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html) explica por qué los «sistemas» de este caso no son los sistemas de software.
- **No es una lista de tareas.** «Hacer entrevistas» es una actividad; el resultado es la adopción.
- **No es I05.** Mismo dueño, dos contratos: I05 decide cuánto cuesta lo que ya está en el catálogo; I07 decide qué entra, qué sale y con qué condiciones.
- **No es innovación (T04) ni ventas (I01 e I03).** T04 trae ideas y tecnología, I03 e I01 venden lo que I07 deja listo.

## Ficha ejecutiva

La **ficha ejecutiva** (`FAS_EXEC.md`) es la página que lee la dirección. Los números son de diciembre de 2026.

| Campo | Contenido |
|---|---|
| Propósito | Mantener un catálogo de productos que responda a necesidades reales de los clientes y deje valor a la empresa. |
| Resultado | Clientes con un producto lanzado en los últimos 12 meses ÷ clientes activos. |
| Línea base (dic. 2026) | **4,4 %**: 4.400 clientes únicos con «+ TV» (3.000) o «Wi-Fi en malla» (2.000), contando una sola vez los 600 que tienen ambos. |
| Meta | **Propuesta de trabajo, sin aprobar:** 8 % a diciembre de 2028. Se fija en la etapa 3. |
| Brecha | 3,6 **pp** (puntos porcentuales), es decir 3.600 clientes con la base de 100.000. Un solo producto como «Respaldo de energía», con los 8.000 clientes previstos, la cubriría con holgura: por eso la meta se fija con la cuenta de capacidad y no al revés. |
| Dueño | Fabián Mora, jefe de precios y producto (25 % de su tiempo; 35 % en I05). |
| Límites | Canibalización, soporte por cliente y margen del producto. |
| Decisión pendiente | `DEC-I07-003`: precio de «Respaldo de energía», US$4 o US$5, después del prototipo. |
| Próximos criterios de aceptación | Contratos de interfaz firmados con T04, I03 e I01; adopción calculada sin intervención manual; prototipo de «Respaldo de energía» en 30 casas de Las Acacias. |

La meta no está aprobada porque I07 cerró en diciembre de 2027 la etapa 2 de 8 y no la 3 (donde se aprueba el modelo operativo): fijar un número antes de saber cuántos productos puede producir el sistema por año sería adivinar.

## Identidad y límites

La **identidad y los límites** (`SYSTEM.md`) dicen qué queda dentro, qué fuera y con quién se toca.

| Dentro de I07 | Fuera de I07 | Quién lo hace |
|---|---|---|
| Descubrir necesidades con entrevistas y datos de uso | Ideas de tecnología o modelos de negocio nuevos | T04 Innovación (R043) |
| Prototipos, pruebas de mercado y su evaluación | El precio de lista de planes ya en el catálogo | I05 Monetización |
| Alta del producto en el catálogo y reglas de oferta | Vender el producto a clientes que ya tienen servicio | I03 Expansión (R010) |
| Lanzamiento y **retiro** de productos | Vender el producto en una alta nueva | I01 Adquisición (R011) |
| Medir la adopción | Instalar o cambiar equipos en casa | G03 Instalaciones |

*Diagrama: **Los vecinos de I07.** Al centro, I07. A la izquierda, lo que recibe: de T04 Innovación el contrato R043, innovación de productos (habilitación, en naranja). A la derecha, lo que entrega: a I03 Expansión el R010, productos comercializables, y a I01 Adquisición el R011, nuevas ofertas (contribución operativa, en verde).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/28-i07-desarrollo-de-productos.html#28-diagrama-1))

Una regla resuelve la frontera dudosa con I05: si el cambio altera lo que el cliente recibe (un producto nuevo, uno retirado), es de I07; si solo altera lo que paga por algo que ya tenía, es de I05. El precio de lanzamiento lo fija I07 con el modelo de I05; cualquier cambio posterior es de I05.

## Contrato de resultados

El **contrato de resultados** (*outcome contract*, `OUTCOMES.md`) es el acuerdo escrito de lo que I07 debe lograr y bajo qué límites. Para I07 es `CR-I07 v1`. Sus indicadores se nombran `KPI.<sistema>.<NOMBRE>`; un **KPI** (*Key Performance Indicator*) es un indicador clave de desempeño.

| Campo | Valor |
|---|---|
| Indicador principal | `KPI.I07.ADOPCION_PRODUCTOS_NUEVOS` |
| Fórmula | clientes únicos con al menos un producto lanzado en los últimos 12 meses ÷ clientes activos al cierre del mes |
| Universo | clientes residenciales con servicio activo |
| Fuente | suscripciones del BSS, conciliadas con el CRM (*Customer Relationship Management*, la herramienta de gestión de la relación con los clientes) |
| Línea base (**baseline**) | 4,4 % en diciembre de 2026 |
| Meta (**target**) | 8 % a diciembre de 2028, **propuesta sin aprobar** |
| Umbrales | verde: en trayectoria; ámbar: hasta 1 pp por debajo; rojo: más de 1 pp por debajo, dos meses seguidos |
| Rezago | de 3 a 6 meses entre una decisión de puerta y su efecto en el indicador |

El indicador mira adopción y no ventas porque un producto que se vende y se devuelve no resolvió una necesidad; cuenta clientes **únicos** y solo los **últimos 12 meses** para que un producto viejo no infle la cifra.

Alrededor del principal hay otros indicadores y los **límites** (*guardrails*), condiciones que no se pueden degradar para lograr la meta:

| Tipo | Indicador | Valor de trabajo |
|---|---|---|
| Secundario | `KPI.I07.TIEMPO_CICLO`: meses del descubrimiento al catálogo | 11 meses hoy; propuesta: 6 |
| Límite | `KPI.I07.CANIBALIZACION`: % de las activaciones que venían de un plan más caro | máximo 20 % (propuesta) |
| Límite | `KPI.I07.SOPORTE_POR_CLIENTE`: contactos a atención por cliente con el producto en su primer trimestre | no más de 1,5 veces el promedio (propuesta) |
| Límite | margen del producto | pendiente de acordar con S01 (Rentabilidad Operativa) |
| Memo | `KPI.I07.MRR_PRODUCTOS_NUEVOS`: **MRR** (*Monthly Recurring Revenue*, ingreso recurrente mensual) de los productos nuevos | 52.000 (36.000 de TV + 16.000 de malla); **no se suma** |

La fila «memo» es la que más se malinterpreta. El MRR de los productos nuevos es de US$52.000 en diciembre de 2026 y ya está dentro de los US$4,20 millones del operador; se muestra para saber cuánto pesa, nunca para sumarlo a lo que reportan I01 e I03. Por qué se hace así se explica en la sección de decisiones.

**Cómo se fija la meta que falta.** En la etapa 3, I07 corre un trimestre con la capacidad real (1,75 personas, un diseñador de producto incluido), mide cuántos candidatos llegan a cada puerta y proyecta cuántos productos puede lanzar por año. Con esa tasa y el efecto observado en la prueba, la meta sale de la cuenta y D02 la aprueba. Sin la cuenta, 8 % es un deseo.

## Modelo causal

El **modelo causal** (*causal model*, `CAUSAL_MODEL.md`) explica qué mueve el resultado. Cada factor es una **palanca** (*lever*) o una condición. La figura muestra los cinco factores del registro y la tabla agrega su signo, su rezago, cuánto controla la empresa y la evidencia que hay.

*Diagrama: **Modelo causal de I07.** A la izquierda, cinco factores con su signo y su rezago; las flechas verdes empujan la adopción a favor y las rojas la frenan. En el centro, la adopción, y a la derecha el resultado: clientes con un producto nuevo sobre clientes activos, hoy en 4,4 %. Abajo, los límites que el sistema no puede degradar: canibalización, soporte y margen.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/28-i07-desarrollo-de-productos.html#28-diagrama-2))

| Factor | Signo | Rezago | Control | Evidencia hoy |
|---|---|---|---|---|
| Necesidades del cliente | + | 1 a 2 meses | influenciable (se descubren, no se crean) | 40 entrevistas por candidato; la VoC (*Voice of the Customer*, voz del cliente) del CRM |
| Diseño del producto | + | 2 meses | directo | prototipos y pruebas de uso |
| Factibilidad técnica | + (es una restricción) | inmediato | directo | G03 y G06 dicen si se puede instalar y facturar |
| Precio | − | inmediato | directo | modelo de elasticidad de I05 |
| Tiempo de salida al mercado | − | 3 a 6 meses | directo | 11 meses en la televisión de 2026 |

El modelo reconoce dos cosas que no sabe. La **necesidad es una hipótesis hasta que alguien paga**: que 22 de 40 entrevistados digan que pagarían US$4 al mes no prueba que lo paguen; por eso la prueba con dinero real es una puerta aparte. Y no atribuye porcentajes a cada factor: sin experimentos, sería inventar.

El modelo se conecta con la meta de retención. En diciembre de 2026, las fallas recurrentes causaron 450 bajas, la causa más grande del churn (la tasa de bajas, 1,5 % ese mes). Una estimación por validar dice que unas 70 de esas 450 venían de cortes de energía, algo que la red no puede arreglar pero un producto sí. Si un respaldo evitara la mitad, serían 35 bajas menos al mes (0,035 pp de churn): poco, y por eso el producto se defiende también por su ingreso.

## Intervenciones y modo de operación

Una **intervención** (*intervention*, `OPERATING_MODEL.md`) es la acción que mueve una palanca, con su disparador, su costo, su efecto esperado y su criterio de reversión. En I07 cada producto recorre **cuatro puertas**, y en cada una el sistema elige entre **escalar** (pasar a la siguiente), **pivotar** (rediseñar y volver a mirar) o **detener**.

*Diagrama: **Las cuatro puertas de un producto nuevo.** Descubrimiento (US$3.000, tres semanas), prototipo (US$12.000, ocho semanas), prueba de mercado (US$25.000, doce semanas) y catálogo con lanzamiento (US$60.000). En cada puerta se decide escalar, pivotar o detener. Abajo, el costo acumulado si se llega hasta ella: 3.000, 15.000, 40.000 y 100.000 dólares.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/28-i07-desarrollo-de-productos.html#28-diagrama-3))

| ID | Intervención | Disparador | Costo | Efecto esperado | Criterio de reversión o parada |
|---|---|---|---|---|---|
| `INT-I07-01` | Descubrimiento: 40 entrevistas y datos de uso | T04 entrega un candidato o la VoC repite un pedido | US$3.000 | saber si la necesidad es real y si el producto canibaliza | menos del 20 % de interés, o canibalización superior a 60 % sin pivote posible |
| `INT-I07-02` | Prototipo: 30 unidades durante 8 semanas | descubrimiento superado | US$12.000 | uso real, no declarado | menos del 50 % sigue usándolo a las 4 semanas |
| `INT-I07-03` | Prueba de mercado: 400 clientes durante 12 semanas | prototipo superado | US$25.000 | aceptación con dinero real y efecto en bajas | aceptación por debajo de 3 % o soporte sobre el límite |
| `INT-I07-04` | Catálogo y lanzamiento | prueba superada y contratos con I01 e I03 firmados | US$60.000 | adopción proyectada a 12 meses | se retira si la adopción queda bajo 1 % a los 12 meses y el soporte cuesta más de lo que factura |
| `INT-I07-05` | Retiro de un producto | adopción menor a 1 % o soporte mayor al ingreso | por producto | libera soporte y simplifica la oferta | sin reversión: se avisa a los clientes con 30 días |

Las puertas importan por la cuenta: llegar al final cuesta US$100.000 (3.000 + 12.000 + 25.000 + 60.000). Si el candidato C, «Línea fija con app», con 9 % de interés, se detiene en el descubrimiento, Fibra Ejemplo gasta US$3.000 y evita US$97.000; lanzado de todos modos, sumaría US$1.500 de MRR contra US$100.000 de costo.

> **Laboratorio interactivo: Del prototipo al catálogo**
>
> Elige uno de los tres candidatos del descubrimiento de octubre y noviembre de 2027 y decide en cada puerta si escalas, pivotas o detienes. Mira el dinero gastado, la evidencia de cada puerta y, al final, cuánto costó tu camino frente al mejor. Prueba al menos el candidato B con y sin pivote.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/28-i07-desarrollo-de-productos.html#28-lab-1

Los tres candidatos del descubrimiento de octubre y noviembre de 2027 son, con sus datos:

- **A, «Respaldo de energía» para la ONT** (*Optical Network Terminal*, el equipo que el cliente tiene en casa), una batería a US$4 al mes. 22 de 40 entrevistados (55 %) lo pagarían. Valor esperado a 12 meses: 8.000 clientes × US$4 = **US$32.000** de MRR.
- **B, «Hogar 300»**, un plan intermedio de US$37. Interés del 41 %, pero el 62 % de quienes lo tomarían bajan de Hogar 500: canibaliza y resta **US$9.000** de MRR neto. Ofrecido solo a clientes nuevos, la canibalización baja al 15 % y suma **US$14.000**.
- **C, «Línea fija con app»**: interés del 9 %; suma **US$1.500**.

`DEC-I07-002` (martes 9 de noviembre de 2027): A pasa al prototipo; B se pivota a «solo clientes nuevos» y se vuelve a discutir; C se detiene.

## Capacidades

Las **capacidades** (*capabilities*, `CAPABILITIES.md`) son lo que el sistema necesita saber hacer para ejecutar las intervenciones, tengan o no un cargo asociado.

| Tipo | Capacidad | Hoy | Quién la presta |
|---|---|---|---|
| Humana | Entrevistar clientes y sintetizar lo aprendido | existe, en experiencia del cliente | Paloma Ríos (T05) |
| Humana | Diseñar un producto y su oferta | **falta**: un diseñador de producto de 1 FTE (*full-time equivalent*, equivalente a tiempo completo) | se reasigna desde otra área; no se contrata |
| Datos | Adopción por cliente y producto | se calcula a mano | T01 con la plataforma de datos |
| Datos | Voz del cliente y datos de uso | dispersas en CRM y tickets | T01 y T05 |
| Tecnología | Catálogo de productos y reglas de oferta | existe en el BSS | G06 |
| Tecnología | Pruebas con un **grupo de control** (*control group*: clientes parecidos que no reciben la oferta) en el CRM | parcial | T01 y G06 |
| Agentes | Observador de VoC y uso; predictor de adopción; evaluador de puertas | **falta** | T03 |

## Roles

Los **roles** (`ROLES.md`) son contratos: quién responde de qué y con qué dedicación. Fabián Mora dedica 25 % a I07 y 35 % a I05: **60 % de su tiempo está en sistemas** y el 40 % restante es trabajo funcional de precios y producto. D03 revisa esa carga cada trimestre.

| Persona o agente | Papel en I07 | Dedicación |
|---|---|---|
| Fabián Mora | dueño del resultado | 25 % (más 35 % en I05) |
| Diseñador de producto (rol nuevo) | prototipos, ofertas y fichas de producto | 1 FTE (reasignado, por nombrar) |
| Analista de datos que T01 asigna | adopción, canibalización, pruebas con control | 20 % |
| Paloma Ríos (T05) | voz del cliente y entrevistas | 15 % |
| Sara Fajardo (T04) | candidatos de innovación y hipótesis | 5 % |
| Lisandro Neira (G06) | catálogo y reglas en el BSS | 5 % |
| Wilmer Acosta (G03) | factibilidad de instalación de un producto con equipo | 5 % |
| Arturo León (I03) y Mariana Lozano (I01) | reciben el producto y devuelven la adopción | por contrato |
| `ag-i07-observador` | vigila la VoC y el uso | modo sombra |
| `ag-i07-predictor` | estima adopción por segmento | modo sombra |
| `ag-i07-evaluador` | calcula la prueba de cada puerta y propone la decisión | modo sombra |

Las dedicaciones suman 1,75 personas (0,25 + 1 + 0,2 + 0,15 + 0,05 + 0,05 + 0,05).

## Interfaces

Una **interfaz** (*interface*, `INTERFACES.md`) es el punto donde dos sistemas se piden y se entregan algo; el **contrato de interfaz** (*interface contract*) escribe qué se entrega, cada cuánto y con qué calidad. Las tres relaciones de I07 son exactamente las del registro. El [capítulo 11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html) explica los cinco tipos y sus colores.

| Relación | Sentido | Tipo | Qué fluye | Contrato |
|---|---|---|---|---|
| R043 | T04 → I07 | habilitación | innovación de productos | `CI-R043`: cada trimestre, T04 entrega hasta tres candidatos con su hipótesis y la evidencia mínima; I07 responde en 15 días hábiles si entra al descubrimiento |
| R010 | I07 → I03 | contribución operativa | productos comercializables | `CI-R010`: ficha del producto (precio, elegibilidad, guion, condiciones de retiro) 30 días antes del lanzamiento; I03 devuelve la adopción cada semana |
| R011 | I07 → I01 | contribución operativa | nuevas ofertas | `CI-R011`: oferta cargada en el catálogo del BSS y en el CRM 30 días antes; I01 devuelve las altas que incluyen el producto |

Los tres están **por firmar** (un paso pendiente de la etapa 3). Fíjate en el sentido: I07 entrega un producto **y recibe datos de adopción**, nunca ingreso; es la base de la regla de atribución.

## Recursos

Los **recursos** (`RESOURCES.md`) dimensionan demanda y capacidad.

| Concepto | Cantidad | Costo | Nota |
|---|---|---|---|
| Personas dedicadas | 1,75 FTE | US$10.500 al mes (a US$6.000 por persona y mes, supuesto de cuenta) | 0,75 FTE (US$4.500) ya están en la nómina de sus áreas. El diseñador de producto (1 FTE, US$6.000) se **reasigna** desde otra área, no se contrata: no abre línea nueva de **OPEX** (*operating expenditure*, gasto operativo), pero ese trabajo sale de otro lado |
| Programa de puertas, 2028 (propuesta) | 6 descubrimientos, 3 prototipos, 2 pruebas y 1 lanzamiento | 18.000 + 36.000 + 50.000 + 60.000 = **US$164.000** | se pide a D03 en el primer trimestre de 2028 |
| Capacidad | 1 producto lanzado por año |  | límite del diseñador, no del dinero |

El OPEX del programa son los US$164.000; el **CAPEX** (*capital expenditure*, inversión) aparece si el producto lleva equipo: las baterías de «Respaldo de energía» costarían unos US$24 cada una (supuesto, por validar en el prototipo), es decir, US$192.000 para 8.000 clientes, que a US$4 al mes se recuperan en seis meses.

## Decisiones y autonomía

La **autonomía acotada** (*bounded autonomy*, `DECISIONS.md`) reparte quién decide qué. Un agente nunca cambia sus propios límites ni lanza algo sin aprobación humana. El [capítulo 12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html) explica los cuatro niveles.

| Nivel | Quién decide | Ejemplos en I07 |
|---|---|---|
| 1 Automático | agente o regla | calcular la adopción y marcar cuándo un candidato cruza el umbral de una puerta; **no** lanza ni detiene nada |
| 2 Operativo | analista y diseñador | pasar un candidato del descubrimiento al prototipo si cumple el criterio escrito; ajustar el guion de una prueba |
| 3 Dueño | Fabián Mora | escalar a prueba de mercado, pivotar, detener; fijar el precio de lanzamiento dentro del rango del estudio |
| 4 Gobierno | D02 (resultados), D03 (recursos), D04 (conflictos) | aprobar la meta y el programa de US$164.000; resolver una disputa con I03 o I01 por una oferta |

### Un ingreso se cuenta una vez

La restricción más importante es «no duplicar el ingreso de adquisición y expansión». El problema: un producto nuevo tiene tres padres. I07 lo diseñó, I01 lo vendió con un alta nueva e I03 se lo ofreció a quien ya era cliente. Si los tres anotan el ingreso, la empresa cree que crece el doble.

La regla (`DEC-I07-001`) es una sola: **el MRR de un producto nuevo se cuenta una vez, en el movimiento que trae el dinero**. Un cliente que ya tenía servicio y agrega el producto es **expansión** (I03); un cliente que llega con un alta nueva que incluye el producto es **adquisición** (I01). I07 reporta la adopción como indicador, **no como ingreso sumado**. Es el mismo principio de doble conteo (*double counting*) del [capítulo 14](https://aaramirez.github.io/telco-red-de-sistemas/14-el-arbol-de-valor.html) y la misma lógica de **atribución** (*attribution*, decidir a quién se le acredita un cambio) del curso de [Árboles de valor](https://aaramirez.github.io/arboles-de-valor/).

Un escenario ilustrativo de 2028 lo muestra: un paquete «Hogar + malla» con 1.000 activaciones al mes de US$8. Setecientas son de clientes con servicio (5.600 en I03) y 300 llegan con un alta nueva (2.400 en I01): el total es **US$8.000**. Si cada sistema reporta lo que tocó, la suma es 16.000.

*Diagrama: **La regla de atribución.** Mil activaciones de US$8 dan US$8.000 de MRR. Las 700 de clientes con servicio cuentan en I03 (US$5.600) y las 300 con alta nueva en I01 (US$2.400). I07, abajo y con línea punteada, mide la adopción de las 1.000 y no suma dinero. Si cada sistema reportara lo que tocó, la suma sería 16.000 y no 8.000.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/28-i07-desarrollo-de-productos.html#28-diagrama-4))

> **Laboratorio interactivo: ¿De quién es el ingreso?**
>
> Reparte el MRR de un producto nuevo entre I07, I01 e I03. Mueve el número de activaciones, la mezcla entre clientes existentes y altas nuevas y el precio, y cambia la regla de atribución. Mira cuándo la suma de los tres coincide con el MRR real y cuándo se duplica.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/28-i07-desarrollo-de-productos.html#28-lab-2

En 2027 I07 todavía no había lanzado nada, así que sus cifras no traen ingreso.

### Práctica (en la terminal): Repartir el MRR de un producto nuevo y calcular el costo de las puertas

Vas a correr un script de Python (solo la biblioteca estándar, sin instalar nada) que reparte el MRR de diez activaciones con la regla por movimiento, lo compara con el doble conteo y calcula cuánto se evita al detener un producto en cada puerta. Necesitas Python 3.

Guarda este código como `atribucion.py`:

```
# Atribución del MRR de un producto nuevo y costo de las puertas (solo biblioteca estándar)
PRECIO = {"malla": 8, "tv": 12, "respaldo": 4}

# (cuenta, ya tenía servicio activo antes de contratar el producto, producto)
activaciones = [
    ("CF-60001", True, "malla"), ("CF-60002", True, "malla"), ("CF-60003", True, "respaldo"),
    ("CF-60004", False, "malla"), ("CF-60005", True, "tv"), ("CF-60006", False, "malla"),
    ("CF-60007", True, "respaldo"), ("CF-60008", True, "malla"), ("CF-60009", False, "tv"),
    ("CF-60010", True, "malla"),
]

real = sum(PRECIO[p] for _, _, p in activaciones)
i03 = sum(PRECIO[p] for _, ya, p in activaciones if ya)        # expansión: ya tenía servicio
i01 = sum(PRECIO[p] for _, ya, p in activaciones if not ya)    # adquisición: alta nueva
i07 = len(activaciones)                                          # I07 reporta adopción, no dinero

print(f"MRR real del producto: US${real}")
print(f"Por movimiento: I03 US${i03} + I01 US${i01} = US${i03 + i01}  (I07 reporta {i07} clientes con el producto)")
assert i03 + i01 == real, "la regla por movimiento debe sumar el MRR real"

ingenua = i03 + i01 + real  # cada sistema reporta lo que tocó, incluido I07
print(f"Cada sistema reporta lo que tocó: US${ingenua}  (doble conteo de US${ingenua - real})")

# Costo acumulado de las cuatro puertas y lo que se ahorra al detener a tiempo
puertas = [("descubrimiento", 3000), ("prototipo", 12000), ("prueba de mercado", 25000), ("catálogo y lanzamiento", 60000)]

def miles(n):
    return f"{n:,}".replace(",", ".")

acum = 0
for nombre, costo in puertas:
    acum += costo
    print(f"Si se detiene después de {nombre}: gastado US${miles(acum)}, se evita US${miles(100000 - acum)}")
```

Ejecútalo desde la carpeta donde lo guardaste:

```
# Windows
python atribucion.py

# macOS y Linux
python3 atribucion.py
```

1. Corre el script y anota las tres primeras líneas.
2. Cambia `("CF-60004", False, "malla")` por `True` y vuelve a correrlo.

**Qué observar:** la regla por movimiento siempre suma el MRR real (el `assert` no falla) aunque muevas activaciones; solo cambia a quién se acredita. El doble conteo es siempre el doble. Y detener en el descubrimiento evita 97 de los 100 mil dólares.

## Observabilidad

La **observabilidad** (*observability*, `OBSERVABILITY.md`) es la capacidad de ver el estado del sistema sin preguntarle a nadie. Un **indicador adelantado** (*leading indicator*) avisa antes de que cambie el resultado; uno **rezagado** (*lagging indicator*) lo confirma después.

| Indicador | Tipo | Fuente | Frecuencia | Dueño del dato |
|---|---|---|---|---|
| `KPI.I07.ADOPCION_PRODUCTOS_NUEVOS` | rezagado (resultado) | BSS + CRM | mensual, cierre del día 8 hábil | Lorenzo Gil (T01) |
| `KPI.I07.TIEMPO_CICLO` | rezagado (capacidad) | registro de candidatos | por producto | Fabián Mora |
| `KPI.I07.CANIBALIZACION` | límite | BSS (plan de origen) | semanal en prueba | Analista que T01 asigna |
| `KPI.I07.SOPORTE_POR_CLIENTE` | límite | CRM (casos por producto) | semanal en prueba | Lidia Paz (G04) |
| interés declarado por puerta | adelantado | entrevistas, VoC | por puerta | Paloma Ríos |
| aceptación en la prueba | adelantado | CRM y BSS | semanal en prueba | Analista que T01 asigna |

Las alertas, cada una con una decisión:

- **Canibalización sobre 20 % en una prueba** → Fabián decide pivotar o detener en la semana.
- **Soporte sobre 1,5 veces el promedio** → Lidia Paz y Fabián revisan el guion antes de escalar.
- **Candidato más de 6 semanas en la misma puerta** → Fabián decide si pasa o se detiene.
- **Dato sin actualizar más de 2 días** → el tablero muestra «desconocido», no verde.

El **tablero** tiene tres vistas: el indicador contra la trayectoria (hoy, 4,4 %), el embudo de candidatos con su costo, y los productos en catálogo con adopción, soporte y MRR en memo.

## Evaluación

La **evaluación** (`EVALUATION.md`) prueba que una intervención funcionó, con una comparación, no con una mejora que coincide. Un producto nuevo se evalúa en tres momentos:

1. **Puerta 2 (prototipo):** uso real de 30 unidades contra el interés declarado. No hay grupo de control: el objetivo es descartar, no probar.
2. **Puerta 3 (prueba de mercado):** se ofrece a 400 clientes y se compara con otros 400 que no reciben la oferta (el grupo de control, elegido al azar). Se miden la aceptación, las bajas a 90 días y los contactos a atención.
3. **A los 12 meses del lanzamiento:** adopción real contra la prevista y retiro si el producto no llega al 1 %. Aquí el control ya no es posible, así que se usa un antes y un después ajustado, y se dice con sus límites.

El tamaño de la prueba también es una decisión. Con 400 clientes por grupo y una aceptación cercana al 6 %, una diferencia de 1 pp entre grupos no se distingue del azar, y no verla no prueba que no exista. El curso de [Analítica de datos para el negocio](https://aaramirez.github.io/analitica-de-negocio/) desarrolla las pruebas A/B (dos versiones repartidas al azar para compararlas), y el de [Gestión por resultados con IA](https://aaramirez.github.io/gestion-por-resultados/12-beneficios-comprobados.html), cómo comprobar los beneficios.

## Aprendizaje y gobierno

Lo aprendido se registra (`LEARNING.md`) y cambia las reglas; lo decidido sobre la estructura va aparte (`GOVERNANCE.md`).

| ID | Aprendizaje | Cambio |
|---|---|---|
| `APR-I07-001` | «Hogar 300» parecía un buen producto por su interés del 41 % y canibalizaba al 62 % | la canibalización se mide en la puerta 1, no al final |
| `APR-I07-002` | detener «Línea fija con app» costó US$3.000 y evitó US$97.000 | el criterio de parada se escribe antes de ver la evidencia |

El **gobierno** está versionado: el modelo causal y el contrato (hoy `v1`) cambian por decisión del dueño con aviso a D02; un cambio de límites va a D02; el programa de US$164.000 va a D03. Cada año D05 revisa una pregunta concreta: **¿debe I07 seguir separado de I05?** Comparten dueño y catálogo, pero sus resultados y ritmos difieren (adopción, a meses; precio, a semanas); se fusionarían si, tras un año, las decisiones de uno nunca se tomaran sin el otro.

> **En Fibra Ejemplo.** Un operador FTTH (fibra hasta el hogar) de la región lanzó un adicional de televisión sin escribir qué resultado esperaba. A los doce meses lo usaba menos del 1 % de la base y atención gastaba más en soportarlo de lo que facturaba. Nadie lo retiró porque nadie era dueño de retirarlo. Aquí se empieza por lo contrario: antes de lanzar, se escribe cuándo se detiene.

## Cómo se implementa, paso a paso

El método de **ocho etapas** (capítulo [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html)) lleva un sistema de «constituido» a «adaptativo».

| Etapa | Qué se hace | Quién | Cuánto tarda | Cierra cuando |
|---|---|---|---|---|
| 1 Definir | nombrar al dueño, fijar la línea base y firmar el contrato | Alberto Lugo, Fabián Mora, Alicia Ferrán | 4 semanas | el contrato tiene línea base, fuente, límites y dueño aceptado |
| 2 Modelar | modelo causal, tiempo de ciclo, tres candidatos con 40 entrevistas | Fabián Mora, el analista de datos que T01 asigna, Paloma Ríos | 8 semanas | las causas tienen signo, rezago, evidencia y lo que no se sabe |
| 3 Diseñar | puertas, regla de atribución, contratos con T04, I03 e I01, roles | Fabián Mora y los dueños vecinos | 10 semanas | intervenciones, roles y contratos aprobados |
| 4 Instrumentar | adopción calculada sola, VoC y agente en modo sombra | T01, T05, T03 | 10 semanas | los indicadores se calculan solos y las alertas llevan a una decisión |
| 5 Implementar | prototipo de «Respaldo», catálogo, capacitación | Fabián Mora, G06, G03, G04 | 13 semanas | el piloto corre con procedimientos y forma de revertirlo |
| 6 Validar | prueba con 400 y 400, límites y decisión | El analista de datos que T01 asigna, Amalia Cortés | 15 semanas | el efecto se probó contra una comparación |
| 7 Operar | cadencia, registro y ciclo de 6 meses | Fabián Mora | 12 meses | la cadencia funciona y toda excepción termina en una decisión |
| 8 Evolucionar | aprendizaje, ajuste de puertas y revisión de arquitectura | Fabián Mora, T04, D05 | trimestral | lo aprendido cambió procesos o el propio sistema |

**Estado en diciembre de 2027.** I07 empezó en la ola 3 (agosto a octubre), cerró la **etapa 2** (el resultado se comprende) y avanzó en la 3: están aprobadas las puertas y la regla de atribución, y faltan los tres contratos de interfaz y los roles nuevos (el diseñador de producto). Todavía no hay indicadores automáticos ni prototipo en la calle. La lista de abajo reproduce las ocho etapas con sus pasos.

> **Laboratorio interactivo: La lista de implantación de I07**
>
> Marca los pasos cumplidos y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Empieza con «Diciembre de 2027» y compara con «Todo cumplido».
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/28-i07-desarrollo-de-productos.html#28-lab-3

## La tecnología que lo sostiene

Las marcas son **ejemplos públicos del mercado, a diciembre de 2026**, nunca una recomendación.

| Pieza | Dónde vive | Ejemplos del mercado |
|---|---|---|
| Voz del cliente | CRM y tickets | HubSpot, Salesforce o Microsoft Dynamics 365 |
| Catálogo de productos y reglas de oferta | BSS | catálogos que siguen la **API** (*Application Programming Interface*, la forma estándar en que dos programas se piden datos) abierta TMF620 del foro TM Forum |
| Suscripciones y activaciones | BSS y OSS (*Operations Support Systems*, los sistemas de operación de la red) | los del propio operador |
| Datos de uso y costos | plataforma de datos | dbt, Apache Airflow y PostgreSQL |
| Adopción y tablero | BI (*Business Intelligence*, análisis de negocio) | Metabase o Power BI |
| Registro de candidatos y decisiones | registro ESM (*Enterprise System Management*, gestión de sistemas empresariales) | ver el [capítulo 55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html) |
| Agentes | plataforma de agentes | LangGraph o Strands Agents |

> **En la práctica.** El catálogo tiene que poder decir «este producto vence»: si la regla de retiro vive solo en un documento, nadie la ejecuta. En el BSS cada producto lleva fecha de revisión y avisa a Fabián 60 días antes, igual que I05 con los descuentos (capítulo [26](https://aaramirez.github.io/telco-red-de-sistemas/26-i05-monetizacion.html)).

## Traspaso

El **traspaso** reúne lo que un sistema hereda a quien lo continúa. El expediente se descarga con el enlace «Descargar en Markdown» de esta página.

**Decisiones tomadas**

- `DEC-I07-001` (martes 12 de octubre de 2027): las cuatro puertas y la regla de atribución.
- `DEC-I07-002` (martes 9 de noviembre de 2027): A al prototipo, B pivotado, C detenido.

**Pendientes**

- `DEC-I07-003`: precio de «Respaldo de energía» (US$4 o US$5), después del prototipo.
- Aprobación de la meta de adopción (propuesta: 8 % a diciembre de 2028) y del programa de US$164.000 (D02 y D03).
- Firma de `CI-R043`, `CI-R010` y `CI-R011`; reasignación del diseñador de producto.
- Margen mínimo del producto, a acordar con S01.

**Supuestos** (por validar): 70 de las 450 bajas por fallas venían de cortes de energía; US$24 por batería; US$6.000 por persona y mes; los valores a 12 meses de los tres candidatos.

**Solicitudes a otros sistemas:** a T04, candidatos con hipótesis cada trimestre; a I03 e I01, devolver la adopción por semana; a G06, vencimiento obligatorio y fecha de revisión en cada producto del catálogo; a T01, el cálculo automático de la adopción; a I05, el modelo de elasticidad para el precio de lanzamiento.

La idea clave: **un producto nuevo se gana puerta por puerta, se detiene cuando la evidencia lo pide y su ingreso se cuenta una sola vez, en quien lo trae.**

### Pruébate

- **¿Qué dice el indicador principal de I07 y por qué cuenta clientes únicos de los últimos 12 meses?**
  Respuesta: Clientes únicos con un producto lanzado en los últimos 12 meses sobre clientes activos. Únicos, para no contar dos veces a quien tiene dos productos; 12 meses, para que un producto viejo no infle la adopción.
- **Cuesta US$100.000 llegar al catálogo con un producto. Si se detiene después del descubrimiento, ¿cuánto se gasta y cuánto se evita?**
  Respuesta: Se gastan US$3.000 y se evitan US$97.000.
- **Un paquete tiene 1.000 activaciones de US$8: 700 de clientes con servicio y 300 con alta nueva. ¿Cuánto cuenta cada sistema?**
  Respuesta: I03 cuenta US$5.600 y I01 cuenta US$2.400, para un total de US$8.000. I07 reporta adopción, no dinero.
- **¿Por qué «Hogar 300» se pivota y no se detiene?**
  Respuesta: Porque el problema era la canibalización: el 62 % de quienes lo tomarían bajan de Hogar 500. Ofrecido solo a clientes nuevos la canibalización baja al 15 % y el producto suma US$14.000 de MRR neto.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es el método de puertas de decisión (*stage-gate*) y de dónde viene?
   Pista: busca «Robert Cooper stage-gate».
2. ¿Cómo se sabe si una diferencia de 1 pp entre dos grupos de 400 clientes es azar o efecto real?
   Pista: busca «prueba z de dos proporciones».
3. ¿Qué es la teoría de «trabajos por hacer» (*jobs to be done*) y cómo ayuda a escribir una hipótesis de necesidad?

### Para saber más

- [Stage-Gate International](https://www.stage-gate.com/) · método
- [Know Your Customers' «Jobs to Be Done» (Harvard Business Review)](https://hbr.org/2016/09/know-your-customers-jobs-to-be-done) · artículo
- [New product development (Wikipedia)](https://en.wikipedia.org/wiki/New_product_development) · referencia
- [Gestión por resultados con IA: beneficios comprobados](https://aaramirez.github.io/gestion-por-resultados/12-beneficios-comprobados.html) · curso
