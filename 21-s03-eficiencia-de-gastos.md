---
titulo: "S03 Eficiencia de Gastos Operativos"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 21 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# S03 Eficiencia de Gastos Operativos

*El jueves 7 de octubre de 2027, día 5 hábil, Emilio Duarte recibe de los dueños de los sistemas de gestión los ahorros de septiembre: suman US$68.000 al mes. Cuando los cruza con las facturas, solo US$48.000 se pueden demostrar. Los otros US$20.000 son el mismo dinero, que dos dueños se atribuyen. S03 es el sistema que abre el OPEX en sus líneas, mide el costo por cliente y cuenta cada ahorro una sola vez. Este capítulo es su expediente, con la apertura del gasto y los ahorros. Harás dos laboratorios, la lista de implantación y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El jueves 7 de octubre de 2027 es el día 5 hábil del mes. **Emilio Duarte**, controller de **Fibra Ejemplo**, recibe tres cosas: la apertura del **OPEX** (*operating expenditure*, gasto operativo) de septiembre por línea de cuentas, el costo por cliente y la lista de ahorros que los dueños de los sistemas de gestión declaran para el mes. Fibra Ejemplo es un operador de fibra **ficticio**: su historia, sus personas y todas sus cifras están inventadas para enseñar, y lo que sigue ocurre entre enero de 2027 y marzo de 2028. Los dueños declaran diez ahorros que suman US$68.000 al mes. Emilio los cruza con las facturas: siete son distintos y tres están repetidos. Las rutas de las cuadrillas las cuentan G03 y G05 (la productividad); los contactos escalados a la mesa externa, G04 y G05; y los suministros de la sede, G07 y G08. Quitando lo repetido quedan US$48.000. Emilio no dice que alguien miente: dice que el mismo dinero no puede ahorrarse dos veces.

Este es el expediente de **S03, Eficiencia de Gastos Operativos**. Como todos los de la parte 4, sigue la anatomía de la **ficha de arquitectura del sistema** (*FAS, System Architecture Sheet*; la sigla FAS se usa como nombre propio del modelo; el capítulo [9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html) la explica): cada sección es uno o más de los 13 documentos y todo se puede descargar en Markdown. Cómo se lee un expediente está en el capítulo [17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html).

## La idea con una analogía, y qué no es este sistema

> **Imagínalo así.** El presupuesto de una casa. Hay gastos fijos que no cambian aunque la familia crezca (la hipoteca), gastos que crecen con cada persona (comida) y gastos que dependen de las mudanzas (fletes). Un mes la familia dice «ahorramos 200»: el padre cuenta que compró la comida al mayor, la madre que usó cupones en la misma compra, y el hijo que dejó de pedir comida a domicilio. Si se suman los tres, parece que ahorraron 200; las facturas dicen 120. Quien lleva las cuentas no pregunta quién tiene razón: abre la factura y cuenta cada peso una vez. S03 es esa persona.

S03 es un **sistema orientado a resultados** (*outcome-oriented system*): personas, agentes de **IA** (*artificial intelligence*, inteligencia artificial), reglas e interfaces con un **resultado** (*outcome*) propio, un dueño y un **ciclo cerrado** (*closed loop*). Su resultado es el OPEX abierto en sus líneas y el **costo por cliente**: cuánto cuesta atender a cada cliente cada mes, y cómo cambian esas cifras con las decisiones de eficiencia.

Qué **no** es S03, con la prueba del capítulo [6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html):

- **No es el departamento de costos.** Emilio Duarte es el controller y jefe de costos, pero S03 es un resultado que cruza red, mantenimiento, instalación, atención, tecnología, administración y abastecimiento.
- **No es cada iniciativa de ahorro.** Esas viven en los sistemas de gestión G01 a G08; S03 las recibe y las cuenta una vez.
- **No es un recorte.** Un gasto que baja deteriorando el servicio no es eficiencia: la compuerta de S00 lo detendría (capítulo [18](https://aaramirez.github.io/telco-red-de-sistemas/18-s00-generacion-de-valor.html)).
- **No es el ERP** (*Enterprise Resource Planning*, planificación de recursos empresariales). Es una herramienta que usa. Sobre el software del operador, véase «[Arquitectura de los sistemas de un telco](https://aaramirez.github.io/arquitectura-de-sistemas-telco/)»; los «sistemas» de software no son los sistemas de este caso.
- **No es el EBITDA** (*Earnings Before Interest, Taxes, Depreciation and Amortization*, resultado antes de intereses, impuestos, depreciación y amortización). El EBITDA es de S01. S03 le entrega el gasto, no el margen.

Una advertencia que se repite: el modelo de 35 sistemas, la ficha de 12 componentes y las 8 etapas son **una propuesta de este caso, no una norma**.

## Ficha ejecutiva

| Campo | Valor |
|---|---|
| Sistema | S03 Eficiencia de Gastos Operativos (`SYSTEM.md`, `FAS_EXEC`) |
| Propósito | Reducir el costo de operar sin degradar el servicio, y contar cada ahorro una sola vez |
| Dueño del resultado (*outcome owner*) | Emilio Duarte, controller y jefe de costos |
| Resultado principal | `KPI.S03.OPEX_MENSUAL` y `KPI.S03.COSTO_POR_CLIENTE` |
| Línea base (*baseline*) | OPEX de US$2.300.000 al mes y costo de US$23,00 por cliente (diciembre de 2026) |
| Meta (*target*) | **Sin meta de OPEX aprobada.** La dirección no la fijó; se propone una referencia de US$22,00 por cliente sin el programa |
| Real | Septiembre: 2.518 y US$23,07 (22,52 sin el programa). Diciembre: 2.592 y US$22,47 (21,95 sin el programa) |
| Ahorros | Septiembre: US$48.000 al mes verificados. Diciembre: US$72.000 |
| Decisión pendiente | `DEC-S03-001`: aprobar la referencia de costo por cliente |
| Límites | Un ahorro cuenta con dos facturas consecutivas; ninguno degrada un piso de S00 |
| Ola e hito | Ola 1; primera apertura publicada el viernes 5 de febrero de 2027 (el cierre de S01 se publica el 10) |
| Estado | Etapa 6 cerrada (efectivo); falta la etapa 7 (operar) |

**Próximos criterios de aceptación:** referencia de costo por cliente aprobada; tres cierres seguidos sin ahorros contados dos veces; la regla de las dos facturas cumplida en todos los ahorros del trimestre.

**La brecha:** no hay una meta numérica de OPEX, y S03 no la inventa. La brecha que mide es otra: la que hay entre lo declarado y lo verificado (US$20.000 en septiembre). También mide una brecha de decisión: el OPEX crece más que los ahorros, y quien necesita saber por qué es el comité de resultados.

## Identidad y límites

El propósito de S03 es reducir el costo de operar sin degradar el servicio. «Sin degradar» es la mitad de la definición: un ahorro que rompe un piso de S00 no es un ahorro, es un costo que se pagará más adelante.

| Dentro de S03 | Fuera de S03 |
|---|---|
| La apertura del OPEX en diez líneas | El EBITDA y el margen (S01) |
| El costo por cliente y por alta | El crecimiento de los ingresos (S02) |
| El registro de ahorros y su verificación | Cada iniciativa de ahorro (G01 a G08) |
| La separación de ahorro, costo evitado y capacidad liberada | Los contratos con los proveedores (cada dueño) |

Los vecinos de S03 están en la primera figura. Recibe once relaciones: las de los ocho sistemas de gestión G01 a G08 (**contribución operativa**: R020 a R027), la de datos de T01 (R035, analítica de costos, **habilitación**), y las dos de gobierno de D02 y D03 (R063, contrato de eficiencia, y R066, presupuesto operativo). Entrega dos: R002, los gastos operativos, a S01 (**financiera**), y R072, gastos y brechas, a D02 (**retroalimentación**).

*Diagrama: **Los vecinos de S03.** S03 al centro. A la izquierda lo que recibe: ocho relaciones de contribución operativa (verde) de G01 a G08; R035, analítica de costos (de T01, habilitación, naranja); R063 y R066, contrato de eficiencia y presupuesto operativo (de D02 y D03, gobierno, negro). A la derecha lo que entrega: R002, gastos operativos (a S01, financiera, azul) y R072, gastos y brechas (a D02, retroalimentación, punteada). Abajo, la leyenda de los cinco tipos.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html#21-diagrama-1))

## Contrato de resultados

El **contrato de resultados** (*outcome contract*) de S03, `CR-S03 v1`. En la tabla, **CAPEX** (*capital expenditure*, inversión) es lo que se compra para durar años y no entra al OPEX:

| Campo | `KPI.S03.OPEX_MENSUAL` | `KPI.S03.COSTO_POR_CLIENTE` |
|---|---|---|
| Fórmula | Suma de las diez líneas elegibles | OPEX del mes ÷ clientes al inicio del mes |
| Universo | Fibra óptica residencial, mes calendario cerrado | Igual |
| Fuente | Libro mayor del ERP, abierto por línea | Libro mayor y **BSS** (*Business Support Systems*, sistemas de apoyo al negocio: facturación y clientes) |
| Línea base | US$2.300.000 | US$23,00 (100.000 clientes) |
| Meta | **No aprobada** | **No aprobada**; referencia propuesta de US$22,00 sin el programa |
| Umbrales | Amarillo: +3 % sobre el pronóstico | Amarillo: más de US$23,50 |
| Límites | Sin CAPEX ni depreciación; una línea cambia solo con una decisión | Igual |

**La apertura del OPEX.** La base de diciembre de 2026 tiene diez líneas, nueve de operación y una, desde febrero de 2027, del programa de implantación (personas, registro de la **gestión de sistemas empresariales** (*ESM, Enterprise System Management*) y plataformas de datos y agentes, US$60.000 al mes que S03 no desglosa: los capítulos [54](https://aaramirez.github.io/telco-red-de-sistemas/54-la-hoja-de-ruta.html) y [55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html) lo hacen).

| Línea (miles de US$ al mes) | Dic. 2026 | Sep. 2027 | Dic. 2027 | Crece con |
|---|---|---|---|---|
| Red y transporte | 550 | 557 | 558 | Clientes y planta |
| Mantenimiento | 200 | 210 | 215 | Clientes |
| Instalaciones | 250 | 339 | 377 | Altas (neto de ahorros) |
| Atención | 300 | 318 | 312 | Clientes |
| Tecnología | 220 | 224 | 227 | Clientes |
| Comercial y marketing | 280 | 305 | 335 | Altas |
| Administración | 300 | 298 | 297 | Mayormente fijo |
| Abastecimiento | 50 | 50 | 50 | Mayormente fijo |
| Otros | 150 | 157 | 161 | Mixto |
| Programa de implantación | 0 | 60 | 60 | Decisión de D03 |
| **Total** | **2.300** | **2.518** | **2.592** |  |

Instalaciones es neta de ahorros: 2.500 altas × US$139 = 347,5, menos 8 de ahorro en rutas de G03, da los 339 de septiembre; en diciembre, 2.800 × 139 = 389, menos 12, da 377. Administración y abastecimiento son mayormente fijos: el modelo de abajo les da una parte variable pequeña (30 y 15).

El OPEX sube 218 de diciembre a septiembre. Esa cifra tiene tres partes: crecimiento con clientes y altas, **+206**; el programa, **+60**; y los ahorros, **−48**. Es la misma que S01 usa en su puente (capítulo [19](https://aaramirez.github.io/telco-red-de-sistemas/19-s01-rentabilidad-operativa.html)): S03 es el dueño de este desglose, S01 lo suma.

*Diagrama: **La apertura del OPEX, diciembre de 2026 contra septiembre de 2027.** Una fila por línea, en miles de dólares: red 550 a 557, mantenimiento 200 a 210, instalaciones 250 a 339, atención 300 a 318, tecnología 220 a 224, comercial 280 a 305, administración 300 a 298, abastecimiento 50 a 50, otros 150 a 157, programa 0 a 60. A la derecha, el cambio de cada línea. Instalaciones es la que más crece (+89); administración baja 2.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html#21-diagrama-3))

**El costo por cliente.** US$23,00 en diciembre de 2026 (2.300 ÷ 100.000). En septiembre de 2027, 2.518 ÷ 109.154 clientes = **US$23,07**; sin el programa, 22,52. En diciembre, 2.592 ÷ 115.376 = **US$22,47**; sin el programa, 21,95. La referencia de **US$22,00 sin el programa** se propone y está pendiente (`DEC-S03-001`). Aun así, el costo por cliente es una medida con trampa: baja cuando entran clientes (el costo fijo se reparte) aunque no se ahorre nada. Por eso S03 lo lee junto con los ahorros y no por sí solo.

**Por qué el OPEX es lo que es.** Un modelo simple lo explica casi todo. El OPEX tiene tres partes:

- **Fijo:** US$1.245.000 al mes, no cambia con los clientes ni con las altas (oficinas, administración, parte de la red).
- **Variable con los clientes:** US$6,55 por cliente al mes (US$655.000 con 100.000): atención 240, mantenimiento 100, red 140, tecnología 40, administración 30, abastecimiento 15 e incobrables 90.
- **Variable con las altas:** US$222 por alta (US$400.000 con 1.800): instalación 139 y comisión 83.

La suma da 1.245 + 655 + 400 = 2.300. Para septiembre de 2027, el modelo da 1.245 + 715 + 556 + 60 − 48 = **2.528**, contra los 2.518 reales (0,4 % de diferencia). Para diciembre, 2.611 contra 2.592.

**La saturación.** La red actual aguanta 125.000 clientes. Más allá, hace falta una OLT (*Optical Line Terminal*, el equipo de cabecera de la red de fibra) nueva por cada 2.600 clientes, y cada una suma US$1.500 al mes de OPEX (el CAPEX de la OLT es aparte). A un ritmo de unos 2.300 a 2.500 clientes netos al mes (en diciembre de 2027, 2.800 altas menos 531 bajas son 2.269), la red cruza los 125.000 entre marzo y abril de 2028. Es un escalón de costo que la curva no muestra hasta que llega.

> **Laboratorio interactivo: El costo por cliente**
>
> Mueve los clientes, las altas, el costo fijo y el variable, y mira cuánto cuesta cada cliente al mes. Parte de diciembre de 2026 o del volumen de diciembre de 2027. Pasa de 125.000 clientes y mira el escalón de la OLT.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html#21-lab-1

## Modelo causal

El **modelo causal** (*causal model*) de S03 tiene una **identidad**: OPEX = fijo + variable con clientes + variable con altas + escalones de planta + programa − ahorros. Las **hipótesis** explican por qué cada pieza vale lo que vale y qué se puede mover.

| Factor | Efecto en el OPEX | Rezago | Control | Evidencia |
|---|---|---|---|---|
| Costo unitario de los insumos (energía, enlaces, licencias) | − al bajar el precio | 1 a 6 meses | influenciable | energía +3 % en vez de +9 % |
| Volumen: clientes, altas y contactos | + | 0 a 1 mes | externo | US$6,55 por cliente y US$222 por alta |
| Mix de gasto (propio contra contratistas) | ± | 3 a 6 meses | influenciable | **hipótesis** |
| Capacidad: saturación de la red y de las cuadrillas | + por escalones | 6 a 12 meses | influenciable | una OLT cada 2.600 clientes sobre 125.000, US$1.500 al mes |
| Productividad (G05): menos horas por tarea | − | 3 a 6 meses | influenciable | ahorros de US$48.000 en septiembre, US$72.000 en diciembre |
| Parte fija y parte variable del costo | + | estructura | directo | fijo de US$1.245.000 al mes |

**Tres palabras que no son sinónimos.** Un **ahorro realizado** es un gasto que bajó y se ve en dos facturas consecutivas. Un **costo evitado** es un gasto que iba a subir y no subió (se compara contra un pronóstico, y por eso hay que firmar el pronóstico antes). Una **capacidad liberada** son horas o equipos que quedan libres pero que aún se pagan: no es caja hasta que el contrato cambia.

| Tipo | Ejemplo de septiembre | Monto | ¿Cuenta como ahorro? |
|---|---|---|---|
| Realizado | Enlaces y tránsito IP (*IP transit*, la salida contratada a internet) renegociados (G01) | US$12.000 al mes | Sí, con dos facturas |
| Costo evitado | Energía +3 % en vez de +9 % por horario (G01) | US$11.000 al mes | Aparte, contra un pronóstico firmado |
| Capacidad liberada | 420 horas-agente que el asistente libera en atención (G04); no son los contactos escalados de la tabla de abajo, que sí bajaron la factura | sin caja | No, hasta que cambie el contrato |

La energía es un ejemplo útil: el tablero muestra US$3.000 de ahorro realizado (lo que bajó contra el mes anterior) y US$11.000 de costo evitado (lo que habría subido). Los dos son verdaderos y distintos; sumarlos sería contar el mismo kilovatio dos veces.

*Diagrama: **Tres tipos de ahorro y qué se hace con cada uno.** Tres preguntas en cadena. ¿Bajó la factura del mes contra la base ajustada? Sí: ahorro realizado, cuenta en el OPEX y en el puente del EBITDA (septiembre: US$48.000 al mes). No: ¿se evitó un aumento ya anunciado o firmado? Sí: costo evitado, se reporta aparte (energía +3 % y no +9 %: US$11.000 al mes). No: ¿se liberó tiempo o capacidad sin que cambie ningún pago? Sí: capacidad liberada, no es caja hasta que cambie el contrato (420 horas-agente al mes). Solo el ahorro realizado, con dos facturas seguidas, entra al puente de S01.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html#21-diagrama-4))

*Diagrama: **El modelo causal de S03.** Seis factores llevan al OPEX y al costo por cliente: costo unitario de los insumos, volumen de clientes y altas (control externo), mix de gasto (efecto mixto), capacidad (escalones cuando se satura la red o las cuadrillas), productividad (baja el costo) y la proporción de costo fijo y variable. El OPEX total es una suma contable; las relaciones causales son hipótesis.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html#21-diagrama-2))

## Intervenciones y modo de operación

S03 opera cuatro **intervenciones** (*interventions*). La **palanca** (*lever*) del sistema es la regla de que ningún ahorro entra al puente sin dos facturas.

| ID | Intervención | Disparador | Costo | Efecto esperado | Reversión |
|---|---|---|---|---|---|
| `INT-S03-01` | **Abrir el OPEX** en diez líneas y publicar el costo por cliente a S01 | Día 5 hábil de cada mes | 8 horas del analista y del agente | Una apertura que cuadra con el libro mayor | Corregir el mes anterior en el siguiente |
| `INT-S03-02` | **Verificar los ahorros** declarados contra dos facturas y quitar los repetidos | Día 5 hábil | 4 horas del analista | Una lista única, con un dueño por ahorro | Reabrir la lista si llega una factura nueva |
| `INT-S03-03` | **Investigar una línea** que sube más del 3 % sobre el pronóstico | Alerta del tablero | 2 a 4 horas | Una causa documentada | Cerrar sin acción si es un error de dato |
| `INT-S03-04` | **Pedir una decisión** a D03 cuando el costo de un escalón de planta o de una línea lo exige | Alerta de saturación | 2 horas de comité | Una decisión de recursos con el costo a la vista | Retirar la solicitud |

**Los ahorros de septiembre, uno por uno.** Los ahorros verificados crecen US$8.000 por mes desde abril: 8, 16, 24, 32, 40 y 48 en septiembre. Se reparten así:

| Ahorro | Línea | Dueño | Miles de US$ al mes |
|---|---|---|---|
| Enlaces y tránsito IP renegociados | Red | G01 Víctor Montoya | 12 |
| Energía por horario | Red | G01 Víctor Montoya | 3 |
| Rutas de cuadrillas | Instalaciones | G03 Wilmer Acosta | 8 |
| Menos contactos escalados a la mesa externa (contrato variable por contacto) | Atención | G04 Lidia Paz | 10 |
| Licencias y nube | Tecnología | G06 Lisandro Neira | 7 |
| Arriendos y sede | Administración | G08 Norma Ugarte | 5 |
| Compras consolidadas | Abastecimiento | G07 Celia Bustos | 3 |
| **Total verificado** |  |  | **48** |

En diciembre los ahorros suman 72: Red 22, Instalaciones 12, Atención 18, Tecnología 9, Administración 7 y Abastecimiento 4. Atención coincide con lo que el capítulo [33](https://aaramirez.github.io/telco-red-de-sistemas/33-g04-atencion-al-cliente.html) registra para G04: US$18.000 recurrentes en diciembre, que S03 cuenta **una sola vez**.

**Qué pasó con los US$20.000.** G05 (productividad) declaró las mismas rutas de cuadrillas (8) y los mismos contactos escalados (10) que G03 y G04, porque su programa mide la mejora de esos procesos; y G07 declaró 2 de suministros de sede que G08 ya contaba. Ninguno mintió: cada uno miró el mismo dinero desde su lado. S03 se queda con una declaración por ahorro y la asigna al dueño de la línea. El segundo laboratorio reproduce el cruce. La figura siguiente muestra el camino completo de un ahorro, de la declaración a la lista que recibe S01.

*Diagrama: **La verificación de los ahorros de un mes, paso a paso.** Cuatro participantes arriba (los dueños de G01 a G08, S03, T10 y S01), cada uno con su línea de vida; las flechas numeradas se leen de arriba abajo y las fases están a la derecha. ① Los dueños declaran sus ahorros a S03: en septiembre, diez por US$68.000. ② S03 los cruza con el libro mayor y las dos facturas consecutivas que T10 tiene. ③ Quita lo repetido: tres ahorros, de 68 a 48. ④ Clasifica cada uno en realizado, evitado o liberado. ⑤ Entrega a S01 la lista única el día 5 hábil; solo el ahorro realizado entra al puente del EBITDA.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html#21-diagrama-5))

> **Laboratorio interactivo: Los ahorros que no se suman**
>
> Diez ahorros declarados suman US$68.000. Marca cuáles se repiten y mira cuánto quedaría realmente. Prueba contar solo los que tienen dos facturas, o solo los de un dueño por línea.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html#21-lab-2

> **En Fibra Ejemplo.** Episodio de Fibra Ejemplo. A mediados de 2027, el asistente de primer contacto liberó unas 420 horas-agente al mes en atención. El área valoró esas horas en unos US$10.000 y quiso sumarlos a la lista. El contrato con el proveedor de la mesa de atención seguía igual y se seguía pagando por la misma cantidad de horas, así que en el libro mayor no apareció nada. Los US$10.000 que sí están verificados en septiembre son otra cosa: los contactos que dejaron de escalarse a la mesa externa, que se paga por contacto. La capacidad estaba liberada, pero no era caja. Desde ese mes la lista distingue tres columnas (realizado, evitado y liberado) y solo la primera entra al puente de EBITDA. La liberada pasó a ser una razón para renegociar el contrato en la renovación.

### Práctica (en la terminal): Abrir el OPEX y quitar los ahorros repetidos

Vas a correr un script de Python (solo la biblioteca estándar, sin instalar nada) que comprueba que la apertura del OPEX cuadra con los totales, suma los ahorros que declaran los dueños, quita lo repetido y calcula el costo por cliente. Guarda el script como `apertura_opex.py`.

```
# La apertura del OPEX y los ahorros de septiembre de 2027 (miles de US$ al mes)
LINEAS = {
    "Red y transporte": (550, 557),
    "Mantenimiento": (200, 210),
    "Instalaciones": (250, 339),
    "Atención": (300, 318),
    "Tecnología": (220, 224),
    "Comercial y marketing": (280, 305),
    "Administración": (300, 298),
    "Abastecimiento": (50, 50),
    "Otros": (150, 157),
    "Programa de implantación": (0, 60),
}
base = sum(a for a, _ in LINEAS.values())
fin = sum(b for _, b in LINEAS.values())
print(f"OPEX diciembre de 2026: {base}   septiembre de 2027: {fin}   cambio: {fin - base:+d}")
assert base == 2300 and fin == 2518, "la apertura no cuadra con el total"

# Ahorros declarados: (descripción, miles, grupo de dinero, quién lo declara)
DECLARADOS = [
    ("Enlaces y tránsito IP", 12, "enlaces", "G01"),
    ("Energía por horario", 3, "energia", "G01"),
    ("Rutas de cuadrillas", 8, "rutas", "G03"),
    ("Rutas de cuadrillas", 8, "rutas", "G05"),
    ("Contactos escalados", 10, "contacto", "G04"),
    ("Contactos escalados", 10, "contacto", "G05"),
    ("Licencias y nube", 7, "licencias", "G06"),
    ("Arriendos y suministros", 5, "sede", "G08"),
    ("Compras consolidadas", 3, "compras", "G07"),
    ("Suministros de sede", 2, "sede", "G07"),
]
suma = sum(m for _, m, _, _ in DECLARADOS)
unico = {}
for _, monto, grupo, _ in DECLARADOS:
    unico[grupo] = max(unico.get(grupo, 0), monto)   # el mismo dinero, una sola vez
verificado = sum(unico.values())
print(f"Suman los dueños: {suma}   ahorro realizado único: {verificado}   contado dos veces: {suma - verificado}")

clientes = 109_154
print(f"Costo por cliente: {fin * 1000 / clientes:.2f}   sin el programa: {(fin - 60) * 1000 / clientes:.2f}")
```

```
# Windows
python apertura_opex.py

# macOS y Linux
python3 apertura_opex.py
```

1. Corre el script y comprueba que el OPEX pasa de 2.300 a 2.518.
2. Cambia el 557 de «Red y transporte» a 600 y vuelve a correr: el `assert` detiene el script.
3. Agrega un undécimo ahorro de grupo `"sede"` con monto 6 y mira cuánto queda como único.

**Qué observar:** el OPEX sube 218; los dueños declaran 68 y el ahorro único es 48, así que 20 estaban contados dos veces. El costo por cliente es 23,07 con el programa y 22,52 sin él: el programa cuesta 0,55 por cliente al mes. En el segundo paso, el `assert` hace lo que haría S03 con una apertura que no cuadra: detiene el cierre y pide la causa antes de publicar.

## Capacidades

Las **capacidades** (*capabilities*) de S03 salen del modelo causal y de las intervenciones, no de cargos.

| Capacidad | Tipo | Existe hoy | Quién la presta | Brecha |
|---|---|---|---|---|
| Plan de cuentas abierto en diez líneas | Datos | Sí | T10 | Ninguna |
| Costo por cliente y por alta | Datos | Sí | S03 | Ninguna |
| Registro único de ahorros con dueño | Datos y proceso | Sí, desde abril | S03 | Cierra con G05 en la ola 3 |
| Verificación con dos facturas | Humana y IA | Sí | Analista y agente | Casos con una sola factura |
| Modelo de costo (fijo, clientes, altas, planta) | Conocimiento | Sí | S03 y T01 | Recalibrar cada trimestre |
| Pronóstico firmado para el costo evitado | Conocimiento | Parcial | S03 | Falta para tres líneas |
| Reunión mensual con los dueños de ahorros | Humana | Sí | Emilio Duarte | Ninguna |

## Roles

El dueño del resultado es una persona: **Emilio Duarte**. Los dueños de los ahorros siguen en sus sistemas de gestión y no le reportan a Emilio.

| Rol | Persona o agente | Dedicación | Hace |
|---|---|---|---|
| Dueño del resultado | Emilio Duarte | 25 % | Firma la apertura y la lista de ahorros; preside la reunión mensual |
| Dueños de los ahorros | Víctor Montoya (G01), Germán Rojo (G02), Wilmer Acosta (G03), Lidia Paz (G04), Elisa Navarro (G05), Lisandro Neira (G06), Celia Bustos (G07), Norma Ugarte (G08) | 5 % cada uno | Declaran y demuestran sus ahorros |
| Analista de costos | Persona de S03 | 50 % | Cruza facturas, quita lo repetido |
| Contralora y tesorera | Esther Campos (T10) | 5 % | Cierra los libros el día 3; abre las cuentas por línea |
| Datos | Lorenzo Gil (T01) | 5 % | Mantiene el modelo de costo |
| Observador | `ag-s03-observador` | Continuo | Abre el OPEX y cruza los ahorros el día 5 |
| Analista causal | `ag-s03-analista` | Bajo demanda | Simula el costo con las hipótesis |
| Evaluador | `ag-s03-evaluador` | Mensual | Compara ahorros previstos con realizados |

Los agentes están en modo **recomienda con aprobación**. Un agente nunca cambia un contrato con un proveedor, aprueba un ahorro ni mueve una línea de cuentas.

## Interfaces

Las **interfaces** (*interfaces*) de S03 son trece. Cada una tiene un **contrato de interfaz** (*interface contract*) con dos dueños. El capítulo [11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html) explica los cinco tipos.

| Relación | Sentido | Con | Tipo | Qué fluye | Contrato y compromiso |
|---|---|---|---|---|---|
| R020 | Entra | G01 Operación de red | Contribución operativa | Ahorros de enlaces y energía; costo de red | `CI-R020`: costo de red y ahorros con factura, día 5 hábil |
| R021 | Entra | G02 Mantenimiento | Contribución operativa | Costo de mantenimiento por línea | `CI-R021`: costo por línea, día 5 hábil |
| R022 | Entra | G03 Instalaciones | Contribución operativa | Costo por alta; ahorro de rutas | `CI-R022`: costo por alta y ahorro de rutas con dos facturas |
| R023 | Entra | G04 Atención al cliente | Contribución operativa | Costo de atención; ahorro de contactos escalados | `CI-R023`: costo por contacto y ahorro con dos facturas |
| R024 | Entra | G05 Productividad | Contribución operativa | Mejoras de proceso, sin repetir los ahorros ajenos | `CI-R024`: no declarar ahorros de otro dueño |
| R025 | Entra | G06 Tecnología | Contribución operativa | Ahorro de licencias y nube | `CI-R025`: ahorro con dos facturas |
| R026 | Entra | G07 Abastecimiento | Contribución operativa | Compras consolidadas | `CI-R026`: ahorro con dos facturas |
| R027 | Entra | G08 Administración | Contribución operativa | Arriendos y sede | `CI-R027`: ahorro con dos facturas |
| R035 | Entra | T01 | Habilitación | Analítica de costos y modelo de costo | `CI-R035`: modelo recalibrado cada trimestre |
| R063 | Entra | D02 | Gobierno | Contrato de eficiencia | `CI-R063`: se revisa cada trimestre |
| R066 | Entra | D03 | Gobierno | Presupuesto operativo | `CI-R066`: respuesta a un pedido de escalón de planta en 10 días hábiles |
| R002 | Sale | S01 | Financiera | Gastos operativos y ahorros | `CI-R002`: día 5 hábil; los ahorros, con dos facturas |
| R072 | Sale | D02 | Retroalimentación | Gastos y brechas | `CI-R072`: mensual |

Cada contrato fija el plazo y la regla de la evidencia. El de los ahorros, por ejemplo: un ahorro entra a la lista solo con dos facturas consecutivas, y un solo dueño lo declara.

## Recursos

S03 no tiene línea propia en el OPEX: el trabajo del analista y del agente va dentro de la línea de Administración (US$300.000 al mes en diciembre de 2026). Lo que sí gobierna es el **costo del sistema que lo mide** y la restricción que no se ve:

| Concepto | Demanda mensual | Capacidad | Brecha |
|---|---|---|---|
| Apertura y costo por cliente (día 5) | 8 horas de analista y agente | 3 días hábiles | Ninguna |
| Verificación de ahorros | 4 horas | 4 horas | Ninguna |
| Investigación de líneas | 2 a 4 horas por línea | 8 horas | Ninguna |
| Escalón de planta por saturación | 0 hoy; 1 OLT desde ~125.000 clientes | Decisión de D03 | A decidir antes de marzo de 2028 |

El escalón de planta es el recurso al que hay que mirar: el costo de operar se mantiene casi plano mientras la red tenga holgura y sube por escalones cuando se acaba.

## Decisiones y autonomía

Los cuatro niveles de autonomía (capítulo [12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html)) quedan así. **Escalamiento** (*escalation*) es subir la decisión al nivel que tiene la autoridad.

| Nivel | Quién | Qué decide |
|---|---|---|
| 1. Automático | `ag-s03-observador` | Abre el OPEX; cruza facturas; marca ahorros repetidos |
| 2. Operativo | Analista de costos | Quita un ahorro repetido; clasifica en realizado, evitado o liberado |
| 3. Dueño | Emilio Duarte | Aprueba la lista del mes; cambia una definición menor |
| 4. Gobierno | D02, D03, D01 | D02: el contrato de eficiencia. D03: un escalón de planta o una línea. D01: la referencia de costo por cliente |

**Lo que un agente nunca hace:** cambiar un contrato con un proveedor, dar por bueno un ahorro sin factura, mover una línea de cuentas o decidir una inversión en planta.

## Observabilidad

La **observabilidad** (*observability*) de S03 es la apertura del OPEX con un semáforo por línea.

| Indicador | Tipo | Fuente | Frecuencia | Alerta |
|---|---|---|---|---|
| `KPI.S03.OPEX_MENSUAL` | Resultado | Libro mayor | Mensual | +3 % sobre el pronóstico |
| `KPI.S03.COSTO_POR_CLIENTE` | Resultado | Libro mayor y BSS | Mensual | Más de US$23,50 |
| `KPI.S03.AHORRO_VERIFICADO` | Causal | Registro de ahorros | Mensual | Menos de lo previsto en el plan |
| `KPI.S03.AHORRO_REPETIDO` | Salud | Registro de ahorros | Mensual | Más de 0 al publicar |
| `KPI.S03.CAPACIDAD_LIBERADA_SIN_CONTRATO` | Salud | G04, G06 | Mensual | Más de 3 meses sin cambio de contrato |
| `KPI.S03.CLIENTES_VS_SATURACION` | Causal | BSS y planta | Mensual | A menos de 8 % de 125.000 |
| `KPI.S03.DIFERENCIA_SIN_EXPLICAR` | Salud | Conciliación | Mensual | Más de US$10.000 |

Cada alerta termina en una decisión con dueño: la de saturación abre `INT-S03-04`. Una fuente caída no se muestra en verde: dice «sin dato». Los principios de las fichas de los indicadores están en «[Definir indicadores](https://aaramirez.github.io/definicion-de-indicadores/03-la-ficha-tecnica.html)».

## Evaluación

¿Cómo se prueba que S03 mejora algo? Tres pruebas. **Antes y después:** el costo por cliente pasó de US$23,00 a 22,47 en diciembre; pero cae sola cuando entran clientes, así que no prueba nada por sí sola. **Contra el modelo:** el modelo de costo predice el OPEX con un error de 0,4 % en septiembre; la diferencia entre el modelo y el real es lo que se atribuye a lo que el modelo no sabe (ahorros nuevos, errores). **Contra las facturas:** cada ahorro se prueba con dos facturas, y esa es la evidencia más fuerte.

Los **límites de la evaluación**: un ahorro que degrada un piso de S00 (por ejemplo, recortar el mantenimiento y ver subir las bajas) no cuenta. Y S03 **no se atribuye** el ahorro de un sistema de gestión: es de G01 a G08; lo que sí es de S03 es haberlo contado una sola vez, con su factura. Es una regla de **atribución** (*attribution*) para evitar el **doble conteo** (*double counting*).

## Aprendizaje y gobierno

`APR-S03-001`: dos dueños pueden declarar el mismo dinero sin mala fe, porque lo miran desde procesos distintos; desde abril hay un solo registro, con un dueño por ahorro. `APR-S03-002`: la capacidad liberada no es caja hasta que cambie el contrato; desde junio es una columna aparte. Cada cambio se versiona: el contrato pasó de `CR-S03 v1` a `v1.1` en junio.

El **gobierno** de S03: revisión trimestral con D05, y criterios de rediseño: si tres meses seguidos la diferencia entre lo declarado y lo verificado supera US$10.000, se revisa la regla; si el costo por cliente nunca se mueve, se revisa si S03 está midiendo lo que importa.

## Cómo se implementa, paso a paso

El capítulo [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) explica el método de ocho etapas. S03 cerró seis.

| Etapa | Qué se hace | Quién | Cuánto tarda | Criterio que cierra |
|---|---|---|---|---|
| 1. Definir | Nombrar dueño; línea base 2.300 y US$23,00; contrato `CR-S03` | Emilio Duarte, Alicia Ferrán | 3 semanas | Contrato con dueño y fuente |
| 2. Modelar | Modelo de costo (fijo, clientes, altas, planta); tres tipos de ahorro | Emilio Duarte, Lorenzo Gil | 3 semanas | Resultado comprendido |
| 3. Diseñar | Intervenciones, roles y contratos con G01 a G08 y D02, D03 | Emilio Duarte | 4 semanas | Modelo operativo aprobado |
| 4. Instrumentar | Apertura por línea; registro de ahorros; agentes en **modo sombra** (*shadow mode*: calculan, sin recomendar en producción) | T01, T10, T03 | 8 semanas | Observable |
| 5. Implementar | Primera apertura y primera lista única de ahorros | Emilio Duarte | 4 semanas | Operativo |
| 6. Validar | Comparar el modelo con el libro mayor; verificar con facturas | Analista, `ag-s03-evaluador` | 3 meses | Efectivo |
| 7. Operar | Apertura mensual; escalones de planta decididos a tiempo | Emilio Duarte | continuo | Bajo control |
| 8. Evolucionar | Cambiar la referencia y las reglas con lo aprendido | D05, D01 | anual | Adaptativo |

La columna «Cuánto tarda» da el calendario de cada etapa con sus pasos en paralelo; los plazos de cada paso en el laboratorio de abajo no se suman uno tras otro.

> **Laboratorio interactivo: La lista de implantación de S03**
>
> Marca los pasos cumplidos y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Parte de «Diciembre de 2027» y verás por qué S03 cerró seis etapas: la que sigue es operar con la saturación de la red a la vista.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html#21-lab-3

## La tecnología que lo sostiene

| Pieza | Dónde vive | Ejemplos del mercado, a diciembre de 2026 |
|---|---|---|
| Libro mayor y plan de cuentas en diez líneas | ERP | SAP S/4HANA, Oracle NetSuite, Odoo |
| Facturas de proveedores y contratos | Módulo de compras del ERP | los mismos ERP |
| Clientes y altas | BSS y **CRM** (*Customer Relationship Management*, gestión de la relación con el cliente) | el BSS del operador; Salesforce, HubSpot |
| Modelo de costo y registro de ahorros | Plataforma de datos | dbt y Apache Airflow sobre PostgreSQL o Snowflake |
| Estado de la planta | **OSS** (*Operations Support Systems*, sistemas de soporte de las operaciones) y **NMS** (*Network Management System*, sistema de gestión de la red) | gestores de OLT como SmartOLT; planta en OZMap |
| Tablero de la apertura | **BI** (*Business Intelligence*, inteligencia de negocio) | Power BI, Tableau, Metabase, Apache Superset |
| Registro de decisiones | Registro ESM (definido arriba) | capítulo [55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html) |
| Agentes | Plataforma de agentes | LangGraph, Strands Agents |

Las marcas son ejemplos públicos, no una recomendación. La atribución de ahorros sin doble conteo se trata a fondo en «[Árboles de valor](https://aaramirez.github.io/arboles-de-valor/)».

## Traspaso

**Decisiones tomadas:** `DEC-S03-002` (un ahorro entra a la lista con dos facturas consecutivas y un solo dueño); `DEC-S03-003` (el ahorro realizado, el costo evitado y la capacidad liberada se registran en columnas distintas y solo el primero entra al puente de S01).

**Pendientes:** `DEC-S03-001`, aprobar la referencia de US$22,00 por cliente sin el programa (D01); decidir el escalón de planta antes de marzo de 2028 (D03); desglosar el programa de implantación (capítulos 54 y 55 lo desglosan, S03 no).

**Supuestos:** el modelo de costo (fijo 1.245, 6,55 por cliente y 222 por alta) es una aproximación calibrada con diciembre de 2026; el costo de una OLT nueva (US$1.500 al mes de OPEX) y la saturación de 125.000 clientes son del caso.

**Solicitudes a otros sistemas:** a los dueños de G01 a G08, las facturas con el ahorro declarado; a G05, no repetir los ahorros de G03, G04 ni G08; a T10, la apertura en diez líneas el día 3; a G04, el cambio de contrato que convierta las 420 horas liberadas en ahorro.

**El expediente para descargar:** al pie está el enlace «Descargar en Markdown», con este capítulo como plantilla de los 13 documentos.

La idea clave: **un ahorro solo existe cuando lo prueban dos facturas y un solo dueño lo cuenta; todo lo demás es una intención, un pronóstico o una capacidad que todavía se paga.**

### Pruébate

- **Los dueños declaran 68 de ahorro y el único son 48. ¿Qué pasó con los 20?**
  Respuesta: Son los mismos ahorros declarados por dos dueños (rutas, primer contacto y suministros de sede): se cuentan una vez.
- **¿Por qué 420 horas-agente liberadas no son un ahorro de caja?**
  Respuesta: Porque el contrato con el proveedor sigue igual y se siguen pagando las mismas horas: es capacidad liberada hasta que el contrato cambie.
- **El costo por cliente baja de 23,00 a 22,47. ¿Es prueba de que S03 ahorró?**
  Respuesta: No por sí sola: baja también cuando entran clientes y el costo fijo se reparte entre más. Hay que leerla con los ahorros verificados.
- **¿Qué cambia en el costo cuando la red pasa de 125.000 clientes?**
  Respuesta: Se necesita una OLT más por cada 2.600 clientes y cada una suma US$1.500 al mes: el costo sube por escalones.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es el presupuesto base cero (*zero-based budgeting*) y cuándo conviene?
   Pista: busca «zero-based budgeting pros and cons».
2. ¿Qué es el costo marginal y por qué sirve para decidir si conviene una alta más?
   Pista: busca «marginal cost vs average cost».
3. ¿Qué es un generador de costos (*cost driver*)?
   Pista: busca «cost driver activity-based costing».
4. ¿Qué es el costo total de propiedad (*TCO, total cost of ownership*) y cómo ayudaría a comparar una OLT nueva con ampliar la existente?
   Pista: busca «total cost of ownership TCO».

### Para saber más

- [Presupuesto base cero](https://en.wikipedia.org/wiki/Zero-based_budgeting) · artículo de referencia
- [Contabilidad de costos](https://en.wikipedia.org/wiki/Cost_accounting) · artículo de referencia
- [Generador de costos](https://en.wikipedia.org/wiki/Cost_driver) · artículo de referencia
- [Árboles de valor](https://aaramirez.github.io/arboles-de-valor/) · curso
