---
titulo: "G07 Abastecimiento y Proveedores: el precio no es el costo"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 36 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/36-g07-abastecimiento.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# G07 Abastecimiento y Proveedores: el precio no es el costo

*El lunes 20 de septiembre de 2027, Joaquín Medrano, comprador sénior de Fibra Ejemplo, presenta dos ofertas de ONT (el equipo que se instala en la casa del cliente): la del proveedor C cuesta US$8 menos por unidad que la del proveedor A. Celia Bustos, jefa de compras, no firma sin un cálculo más: ¿cuánto cuesta una ONT que falla en la casa del cliente? Este capítulo es el expediente de G07, el sistema que consigue los equipos, repuestos y servicios a tiempo y al menor costo total. Harás dos laboratorios (el inventario de ONT y el precio contra el costo total), la lista de implantación y una práctica en Python.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/36-g07-abastecimiento.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El lunes 20 de septiembre de 2027, **Joaquín Medrano**, comprador sénior de **Fibra Ejemplo** (el operador ficticio de fibra óptica de este caso: unos 100.000 clientes en tres ciudades al empezar 2027; la historia y todas las cifras son **ilustrativas**), pone dos ofertas de ONT (*Optical Network Terminal*) sobre la mesa de **Celia Bustos**, jefa de compras. La ONT es el aparato que se instala en la casa del cliente y lo conecta a la fibra. El proveedor A cobra US$62 por unidad; el proveedor C, US$54. La diferencia de US$8 parece decidir sola. Celia pregunta otra cosa: «¿Cuántas fallan en el primer año, y qué nos cuesta cada una?». Una ONT que falla significa una segunda visita de la cuadrilla (US$104), el manejo de la garantía y, a veces, un cliente que se va. Con la tasa de falla de cada una, la diferencia de US$8 se reduce a US$0,47 por ONT. Ese día nace el resultado de este sistema: no el precio de lo que se compra, sino el **costo total** de lo que se instala.

Este es el expediente de **G07 Abastecimiento y Proveedores**. Sigue la anatomía común de los 35 sistemas (la ficha de 12 componentes y los 13 documentos del [capítulo 9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html); cómo leerlo, en el [capítulo 17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html)). **Es una propuesta de diseño, no una norma:** la ficha, los documentos y las etapas son convenciones de este caso.

## La idea con una analogía, y qué no es este sistema

> **Imagínalo así.** Piensa en quien compra la despensa de una casa grande. El arroz más barato del mercado puede salir caro si trae piedritas y hay que volver a comprarlo, y el más barato de todos no sirve si cuesta tres horas de viaje. Y comprar de menos es peor: si la leche se acaba el sábado, hay que ir corriendo a la tienda cara de la esquina. Comprar bien es acertar entre cuatro cosas: precio, calidad, tiempo de llegada y dinero guardado en el estante. El precio de etiqueta es solo una de ellas.

El propósito de G07: **garantizar el suministro de equipos, repuestos y servicios de proveedores al menor costo total, con calidad y continuidad**. Un **resultado** (*outcome*) es el cambio que importa (una cuadrilla que instala en la primera visita porque tiene la ONT), una **actividad** (*activity*) es lo que se hace (emitir una orden de compra) y un **entregable** (*output*) lo que se produce (la orden emitida). G07 se gestiona por el resultado: el **costo total por ONT instalada**.

Qué **no** es G07, según la prueba del [capítulo 6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html):

- **No es el departamento de compras.** Compras tiene tareas de otros sistemas (pedidos del programa, por ejemplo). G07 es un **sistema orientado a resultados** (*outcome-oriented system*): tiene resultado propio, dueña y **ciclo cerrado** (*closed loop*) de medir, decidir, intervenir y aprender.
- **No es el almacén.** La bodega es un recurso; el sistema decide cuánto tener, a quién comprarle y cómo evaluar al proveedor.
- **No es G08.** G08 ([capítulo 37](https://aaramirez.github.io/telco-red-de-sistemas/37-g08-eficiencia-administrativa.html)) paga las facturas de los proveedores; G07 elige al proveedor y asegura la entrega. G07 crea al proveedor en el sistema (Joaquín) y G08 no puede pagarle sin que alguien distinto lo apruebe (la segregación de funciones).
- **No es solo precio.** G07 es dueño de la **evaluación de proveedores** y de la ética y el cumplimiento de las compras.

## Ficha ejecutiva: lo esencial en una hoja

La **ficha ejecutiva** (`FAS_EXEC.md`) resume el expediente en una página. Datos de G07 a diciembre de 2027:

| Campo | Contenido |
|---|---|
| Resultado | Costo total por ONT instalada (`KPI.G07.COSTO_TOTAL_ONT`; un **KPI**, *Key Performance Indicator*, es un indicador clave de desempeño) |
| Dueña | Celia Bustos, jefa de compras |
| Línea base (*baseline*, dic. 2026) | US$67,85 (precio 60 + flete 1,80 + capital 0,40 + falla 5,65) |
| Situación (dic. 2027) | US$66,90 (precio 60 + flete 1,50 + capital 0,45 + falla 4,94) |
| Meta (*target*) | US$65,00 (falla 2,5 %, flete 1,20, capital 0,25) |
| Línea de gasto | US$50.000 al mes en diciembre de 2026 y de 2027 (bruto de 54, menos 4 de ahorro) |
| Decisión pendiente | `DEC-G07-003`: cobertura objetivo de 20 días, que decide D03 |
| Etapa cerrada | 3 de 8: modelo operativo aprobado el 17 de noviembre de 2027 (ola 3) |
| Próximo criterio | Cobertura por central calculada sola cada día |

## Identidad y límites: qué queda dentro, qué fuera y quiénes son los vecinos

**Dentro de G07:** las compras de ONT, conectores, acometida, repuestos y materiales; el inventario de las bodegas de las ocho centrales; la logística y los fletes; la selección, el contrato y la evaluación de proveedores críticos (fabricante de ONT, fabricante de OLT (*Optical Line Terminal*), Cuadrillas del Valle, Contacto Uno, tránsito IP —*Internet Protocol*, la salida a internet— y nube); la ética y el cumplimiento. **Fuera:** el pago de las facturas (G08); el uso de los materiales (G02 y G03); la administración operativa del contrato de Contacto Uno (G04); la tecnología que se elige (T09).

El **gasto gestionado** es de **US$331.000 al mes**: ONT 108.000 y acometida/roseta 63.000 (los dos son **CAPEX**, *capital expenditure*, inversión: US$95 por alta con 1.800 altas), repuestos 70.000, materiales menores 40.000 y logística 50.000. De eso, 171.000 son CAPEX (51,7 %). Los US$220 de CAPEX por alta del [capítulo 18](https://aaramirez.github.io/telco-red-de-sistemas/18-s00-generacion-de-valor.html) incluyen además US$125 de mano de obra capitalizada, conectorización y materiales de la caja **NAP** (*Network Access Point*, la caja de distribución en la calle), que no pasan por esta línea de compra. La línea de **OPEX** (*operating expenditure*, gasto operativo) de G07 es **US$50.000** (almacenes 24, logística y fletes 18, mermas 8); lo demás se gestiona pero se registra en las líneas de quien lo consume.

La figura 1 muestra al sistema con sus vecinos. **No recibe contratos de entrada** en el registro del caso (versión 0.1): lo que necesita de otros sistemas (pronósticos de altas, por ejemplo) lo pide por solicitud. Entrega una contribución operativa, `R026` (costos de aprovisionamiento, a S03), y dos habilitaciones: `R028` (materiales y repuestos, a G02) y `R029` (equipos y suministros, a G03).

*Diagrama: **Los vecinos de G07.** Al centro, el sistema y su resultado. A la izquierda, sin contratos de entrada en el registro. A la derecha lo que entrega: los costos de aprovisionamiento que consolida S03 (`R026`, verde: contribución operativa) y los materiales y repuestos de G02 (`R028`) y los equipos y suministros de G03 (`R029`), en naranja porque son habilitaciones.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/36-g07-abastecimiento.html#36-diagrama-1))

## Contrato de resultados: costo total por ONT, con sus límites

El **contrato de resultados** (*outcome contract*, `OUTCOMES.md`) fija qué se logra, cómo se verifica y qué no se puede degradar (la mecánica general, en «[Gestión por resultados con IA (inteligencia artificial)](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html)»). Este es `CR-G07 v1`, firmado por Alicia Ferrán (D02) en octubre de 2027:

| Campo | Contenido |
|---|---|
| Fórmula | Precio + flete + costo de capital del inventario + tasa de falla × costo de una falla, por ONT instalada |
| Universo y fuente | Todas las ONT instaladas del mes; **ERP** (*Enterprise Resource Planning*, planificación de recursos empresariales: compras y fletes), bodegas (inventario) y registro de fallas del primer año; cierre el día 8 hábil |
| **Línea base** | Diciembre de 2026: 60 + 1,80 + 0,40 + 4 % × 141,2 = 60 + 1,80 + 0,40 + 5,65 = **US$67,85** |
| **Meta** | **US$65,00** (aproximadamente: falla de 2,5 %, flete de 1,20 y capital de 0,25: 60 + 1,20 + 0,25 + 3,53 = 64,98) |
| Umbrales | Verde hasta 65,00; ámbar de 65,00 a 67,00; rojo por encima (hoy 66,90, ámbar) |
| Relacionados | Cobertura de ONT en días por central (objetivo de 15 días, `KPI.G07.COBERTURA_ONT_DIAS`), cumplimiento del proveedor (**OTIF**, *On Time, In Full*: entregas a tiempo y completas; de compra, 76 % a 90 %) y entregas internas a tiempo (82 % a 95 %, hoy 88 %) |

El costo de una falla (US$141,2) es: la segunda visita (US$104), el manejo de la garantía (US$12) y un 5 % de probabilidad de que el cliente se dé de baja, con un ingreso anual de US$504 (42 × 12): 104 + 12 + 25,2.

**Límites** (*guardrails*) que impiden maquillar el resultado:

1. **Continuidad:** ninguna central baja de 15 días de cobertura de ONT ni de 48 horas de consumibles.
2. **Calidad:** la tasa de falla a un año de cualquier lote no sube sobre el 5 %.
3. **Ética:** ninguna compra sin dos ofertas, sin declaración de conflicto de interés y sin que quien crea al proveedor la apruebe.
4. **Capital:** el inventario no sube más del 15 % sobre el de hoy sin pasar por D03.

La trampa es la **ley de Goodhart** ([resumen](https://en.wikipedia.org/wiki/Goodhart%27s_law)): si la meta fuera «bajar el precio de compra», el equipo podría lograrlo con un fabricante peor, y el costo se iría a G03 (las segundas visitas). Por eso el resultado es el **costo total de propiedad** (*total cost of ownership*, [resumen](https://en.wikipedia.org/wiki/Total_cost_of_ownership)).

## Modelo causal: qué hace que una ONT cueste más de lo que dice la factura

El **modelo causal** (*causal model*, `CAUSAL_MODEL.md`) explica qué mueve el resultado y con qué rezago. Es un conjunto de hipótesis, no un hecho. Tiene cinco factores: el precio unitario negociado, la falla temprana del proveedor, el plazo de entrega, la demanda consolidada con su pronóstico y la criticidad del suministro.

*Diagrama: **El modelo causal de G07.** Cinco factores a la izquierda, dos intermedios (costo de las fallas e inventario necesario) y el resultado a la derecha. Contorno sólido: control directo; discontinuo: influenciable; tenue: externo. Cada flecha lleva su signo (verde sube el resultado, rojo lo baja) y su rezago. La falla temprana tarda de 1 a 3 meses en verse en el costo; un plazo más largo exige más inventario.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/36-g07-abastecimiento.html#36-diagrama-2))

La evidencia es desigual. **Alta:** el precio (aparece en la factura) y el plazo de entrega (se mide en cada pedido); más plazo exige más inventario. **Media:** la falla del proveedor: hay datos de un año para tres marcas, pero la ONT C-120 es nueva y su tasa de falla es una estimación. **Baja:** el efecto del volumen consolidado sobre el precio, que se probará en la primera negociación anual (hipótesis de trabajo). **Lo que no se sabe:** a qué tasa de falla el proveedor más barato deja de convenir; el segundo laboratorio lo calcula (cerca del 8,7 %).

## Intervenciones y modo de operación: cuatro palancas

Una **palanca** (*lever*) es lo que G07 puede mover; una **intervención** (*intervention*) es la acción concreta, con su disparador, costo, efecto esperado y reversión:

| ID | Qué se hace (disparador) | Costo | Efecto esperado | Reversión |
|---|---|---|---|---|
| `INT-G07-01` Compras consolidadas | Un pedido único de las ocho bodegas (cada primer día hábil del mes) y fletes agrupados | Horas de Joaquín Medrano | −US$4.000 al mes de flete y arriendo de bodega | Volver al pedido por bodega |
| `INT-G07-02` Gestionar el inventario por cobertura | Pedir cuando una central baja de 15 días de cobertura, hasta 20 días (cobertura bajo el mínimo) | Capital: unos US$16.000 de ONT extra (una vez) | Cero visitas perdidas por material (unas 48 al mes en diciembre de 2026) | Bajar el objetivo si el capital sube del límite |
| `INT-G07-03` Evaluar a los proveedores por costo total | Calificación trimestral con precio, falla, OTIF y servicio; plan de mejora si baja de 80 puntos | Horas de compras y de G03 | Falla de 4 % a 2,5 % en 12 meses | Volver al proveedor anterior, si su contrato sigue vigente |
| `INT-G07-04` Negociar con costo total | Negociación anual de precio con volumen consolidado (primer trimestre de 2028) | Horas de Celia | Cerca del 2 % de precio: US$2.160 al mes de **CAPEX** | No aplica: se renegocia |

Una aclaración que importa: el ahorro en el precio de la ONT es **CAPEX**, no OPEX. No entra en el puente de ahorros de S03 ([capítulo 21](https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html)), que solo registra gasto operativo. En 2027 el único ahorro de OPEX de G07 son los fletes consolidados: US$4.000 al mes en diciembre (US$3.000 en septiembre).

La figura 3 muestra cómo se compone el costo total de una ONT, y la figura 4, el camino de un pedido por cobertura.

*Diagrama: **El costo total de una ONT.** Barras apiladas de la oferta A (US$62, falla de 3 %) y de la C (US$54, falla de 9 %): el precio es la barra grande, pero el costo de las fallas, en naranja, la corrige. A: 68,44; C: 68,91 (con una falla de US$141,2). La diferencia de US$0,47 por ONT son unos US$846 al mes con 1.800 ONT instaladas.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/36-g07-abastecimiento.html#36-diagrama-3))

*Diagrama: **El pedido por cobertura.** Léela de izquierda a derecha y de arriba abajo: cada flecha numerada es un mensaje entre dos participantes. El agente observador mide la cobertura por central y avisa cuando baja de 15 días (1); compras emite un pedido consolidado de esas centrales (2); el proveedor entrega y el almacén recibe con prueba (3); la ONT llega a la central de G03 (4) y el ciclo se repite cada día (5, punteada). Las fases a la derecha agrupan los pasos.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/36-g07-abastecimiento.html#36-diagrama-5))

El **primer laboratorio** deja mover el punto de pedido y el plazo del proveedor y mira faltantes y capital inmovilizado.

> **Laboratorio interactivo: El inventario de ONT**
>
> Simula un año de una bodega central con un consumo de 60 ONT al día (1.800 altas al mes, la base de diciembre de 2026), lotes de 900 ONT y un proveedor con plazo variable. Mueve el punto de pedido (se pide cuando lo que hay y lo que viene en camino alcanza para tantos días), el plazo del proveedor y la variabilidad de la demanda. Mira los días con faltante, las altas retrasadas, la cobertura en días y el capital inmovilizado. Compara los cuatro puntos de partida: ¿cuánto cuesta no tener faltantes? ¿Qué pasa si el plazo baja de 45 a 30 días?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/36-g07-abastecimiento.html#36-lab-1

Con el punto de pedido de hoy (49 días) y 45 días de plazo, hay 11 días con faltante en el año y 44 altas retrasadas al mes, con un capital de unos US$51.000. Subir el punto a 55 días elimina los faltantes pero lleva el capital a US$73.000. Con un plazo de 30 días y un punto de 36 días, tampoco hay faltantes y el capital baja a US$53.000. Con un punto de 80 días, el inventario cubre 45 días y el capital llega a US$163.000: no se retrasa ninguna alta, pero se inmovilizan tres veces más dólares. La lección es la del **stock de seguridad** (*safety stock*; [resumen](https://en.wikipedia.org/wiki/Safety_stock)): se compra tiempo de respuesta con dinero guardado, y el plazo del proveedor es una palanca más barata que el inventario.

## Capacidades: lo que G07 sabe hacer, lo que le falta y quién se lo presta

Una **capacidad** (*capability*) es algo que el sistema debe poder hacer para que sus intervenciones funcionen:

- **Humanas:** negociar con un fabricante (Celia Bustos y Joaquín Medrano); administrar bodegas (Teresa Gallardo); conocer qué falla en campo (Wilmer Acosta, de G03, y Germán Rojo, de G02).
- **De datos:** inventario por central, pronóstico de altas, y registro de fallas por lote y proveedor (T01).
- **De tecnología y agentes:** ERP con órdenes de compra y recepciones; un agente de cobertura en **modo sombra** (*shadow mode*: mide y recomienda, pero no cambia nada; T03).
- **Servicio de otros sistemas:** el pronóstico de altas viene de I05 y del plan comercial; la capacitación, de T02; los pagos, de G08.

Hoy pesan dos brechas: la cobertura por central se calcula a mano cada semana en una hoja (**datos**) y la tasa de falla por lote no se registra automáticamente (**proceso**).

## Roles: la dueña, el comprador, la jefa de almacén y los agentes

Un **rol** es un contrato: qué aporta, con qué autoridad y con cuánta dedicación (la doble estructura se explica en el [capítulo 8](https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html)).

| Rol | Quién | Dedicación | Autoridad |
|---|---|---|---|
| Dueña del resultado (*outcome owner*) | Celia Bustos, jefa de compras | 40 % | Aprobar compras hasta US$50.000 y cambiar de proveedor entre los precalificados (nivel 3) |
| Comprador sénior | Joaquín Medrano | 80 % | Cotizar, emitir órdenes y crear proveedores (nivel 2) |
| Jefa de almacén | Teresa Gallardo | 60 % | Recepción, inventario y devoluciones (nivel 2) |
| Evaluadores de calidad | Wilmer Acosta (G03) y Germán Rojo (G02) | 5 % cada uno | Registrar fallas por lote y calificar |
| Agentes | `ag-g07-observador` y `ag-g07-cotizador` | Continuo | Calculan cobertura y proponen pedidos; no los emiten |

Joaquín crea al proveedor pero **no puede aprobar su pago**: es el ejemplo del esquema de segregación que explica G08 en el capítulo 37. Los agentes son **roles dentro del sistema**, nunca un sistema aparte.

## Interfaces: lo que entrega a S03, G02 y G03

Un **contrato de interfaz** (*interface contract*) dice qué se entrega, cuándo, con qué calidad y a quién se escala si falla (los tipos y colores, en el [capítulo 11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html)). Las tres de G07 son las del registro:

| Relación | Con quién | Tipo | Qué fluye |
|---|---|---|---|
| `R026` | G07 → S03 Eficiencia de Gastos Operativos | Contribución operativa | Costos de aprovisionamiento |
| `R028` | G07 → G02 Mantenimiento | Habilitación | Materiales y repuestos |
| `R029` | G07 → G03 Instalaciones | Habilitación | Equipos y suministros |

`CI-R028`, con Germán Rojo: 48 horas para consumibles y 30 días para reponer una tarjeta de OLT (hoy 45; cada tarjeta cuesta US$8.500) ([capítulo 31](https://aaramirez.github.io/telco-red-de-sistemas/31-g02-mantenimiento.html)). `CI-R029`, con Wilmer Acosta: cobertura de ONT y conectores de 15 días por central, con entrega en 48 horas ([capítulo 32](https://aaramirez.github.io/telco-red-de-sistemas/32-g03-instalaciones.html)). `CI-R026`, con Emilio Duarte (S03): el día 5 hábil, el gasto gestionado y los ahorros de OPEX, cada uno con sus dos facturas. Cada contrato fija un **acuerdo de nivel de servicio** (*SLA, Service Level Agreement*), un **escalamiento** (*escalation*) y una versión.

## Recursos: demanda, capacidad y presupuesto

Los **recursos** (`RESOURCES.md`) son lo que el sistema consume. La línea de G07 es de **US$50.000 al mes** en diciembre de 2026: almacenes 24, logística y fletes 18, mermas 8. A diciembre de 2027, bruto de 54 menos 4 de ahorro (compras consolidadas) es 50: **US$0,43 por cliente** frente a US$0,50. Es OPEX; el pedido de ONT y de acometida (US$171.000 al mes, 1.800 altas × US$95) es CAPEX: G07 compra solo esa parte de los US$220 de CAPEX por alta. Para evitar confusiones: el ahorro de US$4.000 es de fletes y de arriendo de bodega, no del precio de equipos.

Ni el precio ni el costo de capital son la única cuenta: un faltante de ONT hace perder visitas. Con la base de diciembre de 2026 (2.400 visitas al mes), un 2 % de visitas perdidas por material son unas 48 al mes; cada una cuesta una visita de US$104 más el retraso de una alta. Esos 2 puntos son los que G03 recuperó en 2027 con una revisión manual semanal de Celia y Wilmer; G07 la vuelve permanente.

El segundo laboratorio compara dos ofertas con su tasa de falla.

> **Laboratorio interactivo: Precio contra costo total**
>
> Compara la ONT A-210 (US$62, falla de 3 %) con la C-120 (US$54, falla de 9 %). Mueve el precio, el flete, la tasa de falla y el costo de una falla de cada una. Mira cuál tiene el costo total más bajo y a qué tasa de falla se igualan. Después baja la falla de la C-120 al 3 % y mira cuánto más barata sale; luego deja la falla en 9 % y baja su precio a US$50. ¿A qué precio vale la pena arriesgar?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/36-g07-abastecimiento.html#36-lab-2

Con los supuestos de hoy, la A-210 cuesta US$68,44 por ONT instalada y la C-120 US$68,91: la «más barata» sale US$0,47 más cara, unos US$846 al mes con 1.800 ONT (base de diciembre de 2026). Si la C-120 bajara su falla al 3 %, costaría US$8 menos. El punto de equilibrio está cerca del 8,7 % de falla; a US$50, la C-120 ahorra US$3,53 por ONT aun con el 9 % de falla. Por eso G07 pide a los proveedores una tasa de falla por lote, no una promesa.

## Decisiones y autonomía: qué decide quién

La **autonomía acotada** (*bounded autonomy*) dice qué puede hacer cada nivel sin pedir permiso (los cuatro niveles, en el [capítulo 12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html)):

| Nivel | Quién | Qué decide |
|---|---|---|
| 1 Automático | `ag-g07-observador` | Calcular cobertura y marcar una central bajo 15 días; el cotizador propone el pedido y no lo emite |
| 2 Operativo | Joaquín Medrano y Teresa Gallardo | Emitir órdenes hasta US$10.000; recibir y devolver |
| 3 Dueña | Celia Bustos | Compras hasta US$50.000; cambiar de proveedor precalificado; excepción a la regla de dos ofertas |
| 4 Gobierno | D03, D01, D02 | Compras mayores; cambiar el objetivo de cobertura (capital); riesgo de un proveedor único; cambiar la meta |

Están **prohibidas** las acciones que maquillan el resultado: dividir una compra para eludir un tope, elegir un proveedor sin declarar un conflicto de interés, diferir una compra necesaria para bajar el capital del mes o registrar una falla como «mal uso». Si falta el dato, el estado es «desconocido», no verde.

## Observabilidad: ver el suministro antes del faltante

La **observabilidad** (*observability*) es poder ver el estado del sistema con indicadores que llevan a una decisión:

| Indicador | Tipo | Fórmula y fuente | Alerta y acción |
|---|---|---|---|
| `KPI.G07.COSTO_TOTAL_ONT` | Resultado (rezagado) | Precio + flete + capital + falla × costo; ERP y fallas, mensual | Sobre US$67,00: revisión con D02 |
| `KPI.G07.COBERTURA_ONT_DIAS` | Adelantado | ONT en bodega ÷ altas por día, por central; inventario, diaria | Bajo 15 días: pedido sugerido |
| `KPI.G07.OTIF_COMPRA` | Salud | Entregas a tiempo y completas ÷ total; recepciones, mensual | Bajo 80 %: plan al proveedor |
| `KPI.G07.CAPITAL_INMOVILIZADO` | Límite | Valor del inventario; ERP, semanal | Sube más del 15 %: decisión de D03 |

Un **indicador adelantado** (*leading indicator*) avisa antes (la cobertura anticipa los faltantes); uno **rezagado** (*lagging indicator*) confirma después. La práctica calcula la cobertura de las ocho centrales.

### Práctica (en la terminal): Cobertura de ONT por central

Vas a correr un script de Python (solo la biblioteca estándar) que, con la base de diciembre de 2026 (1.800 altas al mes), calcula los días de cobertura de las ocho centrales, marca las que están bajo el mínimo de 15 días del contrato y calcula el pedido para llegar a 20 días y el capital inmovilizado. Guárdalo como `cobertura_ont.py`.

```
import math

# Cobertura de ONT por central: ¿qué bodegas están por debajo de los 15 días del contrato CI-R029?
PRECIO = 60          # US$ por ONT
MINIMO, OBJETIVO = 15, 20   # días de cobertura: mínimo del contrato y objetivo al reponer
# central: (altas al mes, ONT en la bodega)
CENTRALES = {
    "Centro": (330, 150), "Norte": (225, 140), "Sur": (240, 90), "Este": (210, 120),
    "Oeste": (200, 60), "Puerto": (220, 130), "Lago": (190, 70), "Valle": (185, 95),
}
print(f"Altas al mes de las ocho centrales: {sum(a for a, _ in CENTRALES.values())}")
pedir_total = 0
for nombre, (altas, stock) in CENTRALES.items():
    por_dia = altas / 30
    cobertura = stock / por_dia
    estado = "BAJO EL MÍNIMO" if cobertura < MINIMO else "ok"
    pedir = max(0, math.ceil(OBJETIVO * por_dia - stock)) if cobertura < MINIMO else 0
    pedir_total += pedir
    print(f"{nombre:<8}{por_dia:5.1f} ONT/día  {stock:4d} en bodega  {cobertura:5.1f} días  {estado:<15}{('pedir ' + str(pedir)) if pedir else ''}")
print(f"Pedido para subir las centrales bajo el mínimo a {OBJETIVO} días: {pedir_total} ONT = US${pedir_total * PRECIO:,}")
inmovilizado = sum(s for _, s in CENTRALES.values()) * PRECIO
print(f"Capital inmovilizado hoy en las bodegas: US${inmovilizado:,}")
```

```
# Windows
python cobertura_ont.py

# macOS y Linux
python3 cobertura_ont.py
```

1. Corre el script. Debe marcar cuatro centrales bajo el mínimo (Centro 13,6 días, Sur 11,2, Oeste 9,0 y Lago 11,1), un pedido de 271 ONT por US$16.260 y un capital inmovilizado de US$51.300. (Python escribe el punto decimal y la coma de miles; en el caso se escriben al revés.)
2. Cambia `OBJETIVO` a 25: ¿cuántas ONT más hay que pedir?
3. Mueve 40 ONT de Norte a Oeste en el diccionario: ¿se resuelve algo sin comprar?

**Qué observar:** la cobertura total parece sana (Norte, Este y Puerto pasan de 17 días) y aun así cuatro centrales están bajo el mínimo. Un promedio esconde la falta de material donde se necesita; por eso el contrato de G03 es por central. El pedido de 271 ONT cuesta US$16.260, el 32 % del capital que ya está en las bodegas.

## Evaluación: cómo se prueba que una compra mejor funcionó

La **evaluación** (`EVALUATION.md`) responde si una intervención produjo el cambio. Que el costo por ONT baje un mes no prueba nada: el lote, la mezcla de marcas y la tasa de falla cambian. G07 evalúa cada intervención con su propia comparación. Las **compras consolidadas** se piloteán en cuatro centrales (Centro, Norte, Sur y Este) con las otras cuatro (Oeste, Puerto, Lago y Valle) como **grupo de control** (*control group*), durante ocho semanas, mirando fletes por ONT y entregas a tiempo. La **evaluación de proveedores** compara la tasa de falla por lote: el mismo fabricante en lotes distintos.

- **Tamaño:** la tasa de falla a un año de 4 % sobre 1.800 ONT al mes son unas 72 fallas; la diferencia de un punto (18 al mes) se distingue del azar solo con tres meses de datos.
- **Regla escrita antes:** escalar si los fletes por ONT bajan 25 % sin que baje la cobertura; pivotar entre 10 % y 25 %; detener si una central cae bajo 12 días.
- **Limitación:** ocho centrales, sin azar; el piloto se hace donde el flete es más caro. El informe lo dirá.

La **atribución** (*attribution*) tiene una regla propia: el ahorro de fletes lo verifica S03 con dos facturas; la reducción de fallas se atribuye a G07 solo si el proveedor cambió y la causa no es la instalación (G03). Si no, habría **doble conteo** (*double counting*).

## Aprendizaje y gobierno: qué cambia cuando se aprende

El **aprendizaje** (`LEARNING.md`) es lo que se cambia con lo que se midió. Cada hallazgo queda como `APR-G07-NNN` y pasa a T08 ([capítulo 45](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html)). `APR-G07-001`: los 2 puntos de «materiales a tiempo» que G03 contó en 2027 salieron de una revisión semanal manual de Celia y Wilmer, y no de ningún sistema; sin una regla de cobertura, vuelven a caer. `APR-G07-002`: comparar solo por precio habría elegido a la C-120. `APR-G07-003`: en septiembre G07 declaró US$2.000 de ahorro en suministros de sede que G08 ya contaba ([capítulo 21](https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html)): esos suministros son de la línea de administración y su ahorro lo declara G08; G07 declara solo fletes. La **retroalimentación** (*feedback*) cierra un ciclo mensual con G03 y G02 (qué faltó) y con S03 (qué se ahorró).

El **gobierno** (`GOVERNANCE.md`) fija quién cambia qué. `CR-G07` se versiona; cambiar la meta o un límite exige a D02. Las **decisiones** quedan en el registro:

- `DEC-G07-001` (lunes 20 de septiembre de 2027): el resultado es el costo total por ONT instalada, no el precio de compra.
- `DEC-G07-002` (martes 19 de octubre de 2027): la evaluación de proveedores usa precio, falla, OTIF y servicio, y toda compra declara conflictos de interés; quien crea al proveedor no aprueba su pago.
- `DEC-G07-003` (pendiente; propuesta del lunes 22 de noviembre de 2027): subir la cobertura objetivo a 20 días en las cuatro centrales bajo el mínimo, con unos US$16.260 de capital; decide D03.

Una vez al año D05 ([capítulo 52](https://aaramirez.github.io/telco-red-de-sistemas/52-d05-evaluacion-y-adaptacion.html)) revisa si el sistema debe dividirse en compras y almacenes.

## Cómo se implementa, paso a paso: las ocho etapas

El método de ocho etapas (el [capítulo 10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) es su dueño) se aplicó a G07 así. G07 es de la ola 3 (agosto a octubre de 2027):

| Etapa | Qué se hace y quién | Cuánto | Criterio que la cierra |
|---|---|---|---|
| 1 Definir | Dueña, línea base de US$67,85 y `CR-G07 v1` (Celia Bustos, Alicia Ferrán) | 5 semanas | Contrato firmado con línea base, meta y límites |
| 2 Modelar | Clasificar proveedores, medir cobertura y visitas perdidas, modelo causal | 6 semanas | Hipótesis con evidencia y lo que no se sabe |
| 3 Diseñar | Cuatro intervenciones, tres contratos, reglas de ética y matriz de decisiones | 7 semanas | Modelo operativo y contratos aprobados |
| 4 Instrumentar | Cobertura y falla por lote calculadas solas, agente en sombra, alertas | 9 semanas | Indicadores calculados solos y alertas probadas |
| 5 Implementar | Procedimientos de pedido, capacitación, piloto de compras consolidadas | 12 semanas | Piloto operando con reversión escrita |
| 6 Validar | Comparar fletes y entregas; revisar límites; decidir | 4 semanas | Decisión escalar, pivotar o detener |
| 7 Operar | Cadencia semanal y mensual; seis meses con costo en 65,00 | Continuo y 6 meses | Meta sostenida sin faltantes |
| 8 Evolucionar | Lecciones, proveedores y revisión anual | 1 mes y anual | Mejoras versionadas |

**Estado en diciembre de 2027:** las etapas 1 a 3 están cerradas (el modelo operativo se aprobó el miércoles 17 de noviembre). La 4 está empezada: las alertas están definidas, pero la cobertura por central todavía se calcula a mano cada semana. Faltan la 5 a la 8.

*Diagrama: **G07 en diciembre de 2027.** Las ocho etapas del método: tres cerradas (verde), una en curso (naranja) y cuatro sin empezar (discontinuas). Una etapa se cierra solo cuando todos sus pasos están cumplidos.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/36-g07-abastecimiento.html#36-diagrama-4))

El **tercer laboratorio** es la lista de implantación: marca los pasos y mira qué etapa alcanza el sistema.

> **Laboratorio interactivo: La lista de implantación de G07**
>
> Marca los pasos cumplidos y mira en qué etapa está G07, qué falta y quién debe hacerlo. Empieza con «Diciembre de 2027» (tres etapas cerradas y la cuarta a medias) y desmarca la regla de ética de la etapa 3: ¿qué pasa con las etapas posteriores? Después marca solo el piloto de la etapa 5 sin las anteriores y comprueba que no adelanta al sistema.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/36-g07-abastecimiento.html#36-lab-3

## La tecnología que lo sostiene

G07 se apoya en herramientas, que no son el sistema:

- **ERP:** SAP S/4HANA, Odoo u Oracle NetSuite, con órdenes de compra, recepciones, inventario y proveedores (ejemplos públicos del mercado a diciembre de 2026).
- **Portal de compras y evaluación:** Coupa, SAP Ariba o un módulo del ERP, con ofertas y calificación de proveedores.
- **Almacén:** códigos de barras o **RFID** (*Radio Frequency Identification*, identificación por radiofrecuencia) para ONT por número de serie, que enlaza la falla con el lote.
- **Datos y tablero:** la plataforma de T01 con cobertura diaria y falla por lote.
- **Agentes:** la plataforma de T03, con registro de cada llamada.

Ninguna trae la regla de costo total ni el vínculo con G03. El [capítulo 55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html) reúne la lista completa. La matriz de Kraljic ([resumen](https://en.wikipedia.org/wiki/Kraljic_matrix)) ayuda a clasificar proveedores por riesgo y por impacto en el gasto; el modelo de cantidad económica de pedido (*economic order quantity*, [resumen](https://en.wikipedia.org/wiki/Economic_order_quantity)) es el punto de partida del inventario.

## Traspaso: decisiones, pendientes y el expediente para descargar

**Decisiones tomadas:** `DEC-G07-001` y `DEC-G07-002`, arriba.

**Pendientes:** `DEC-G07-003` (cobertura de 20 días); cobertura por central calculada sola; registro de falla por lote; negociación del precio de ONT en el primer trimestre de 2028 (CAPEX, fuera del puente de OPEX); piloto de compras consolidadas.

**Supuestos:** las cifras son las del caso; la tasa de falla de la C-120 es una estimación; el costo de una falla usa 5 % de baja por falla repetida; el costo de capital es el de la deuda del operador.

**Solicitudes a otros sistemas:** a I05 y al plan comercial, el pronóstico de altas por central cada mes (sin contrato en el registro); a G03, el registro de fallas por número de serie; a G08, que no pague a un proveedor nuevo hasta que otro apruebe; a S03, registrar el ahorro de fletes con dos facturas; a T03, el agente de cobertura.

La idea clave: **lo que se compra se paga dos veces, una en la factura y otra en lo que cuesta que no funcione o que no llegue, y el resultado es la suma de las dos.**

### Pruébate

- **¿Por qué la ONT C-120, US$8 más barata, sale más cara que la A-210?**
  Respuesta: Porque falla el 9 % y no el 3 %, y cada falla cuesta unos US$141 de visita, garantía y bajas; el costo total de la C es US$68,91 y el de la A, US$68,44.
- **¿Por qué un ahorro en el precio de las ONT no aparece en el puente de ahorros de S03?**
  Respuesta: Porque es CAPEX, no OPEX: el puente solo registra gasto operativo. En 2027 el ahorro de OPEX de G07 son los fletes consolidados.
- **Una cobertura promedio de 15 días, ¿garantiza que ninguna cuadrilla se quede sin ONT?**
  Respuesta: No: cuatro de las ocho centrales están bajo 15 días aunque el promedio sea sano. El contrato con G03 es por central.
- **¿Por qué quien crea un proveedor no puede aprobar su pago?**
  Respuesta: Es la segregación de funciones: crear al proveedor y pagarle en una misma persona permite un fraude con un proveedor falso.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Cómo se calcula el costo de capital de mantener inventario y qué tasa se usa?
   Pista: busca «inventory carrying cost rate».
2. ¿Cómo se calcula el stock de seguridad con la variabilidad de la demanda y del plazo?
   Pista: busca «safety stock formula lead time variability».
3. ¿Cómo se lee una etiqueta RFID sin verla y qué alcance y límites tiene frente al código de barras?
   Pista: busca «RFID vs barcode range limitations».
4. ¿Qué es un conflicto de interés en compras y cómo se declara?
   Pista: busca «procurement conflict of interest policy».
5. ¿Qué es la trazabilidad por lote de fabricación y por número de serie y qué datos debe llevar una ONT?
   Pista: busca «lot traceability serial number recall».

### Para saber más

- [Total cost of ownership](https://en.wikipedia.org/wiki/Total_cost_of_ownership) · artículo de referencia
- [Safety stock](https://en.wikipedia.org/wiki/Safety_stock) · artículo de referencia
- [Kraljic matrix](https://en.wikipedia.org/wiki/Kraljic_matrix) · artículo de referencia
- [Gestión por resultados con IA: beneficios comprobados](https://aaramirez.github.io/gestion-por-resultados/12-beneficios-comprobados.html) · curso
