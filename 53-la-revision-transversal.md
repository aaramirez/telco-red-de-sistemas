---
titulo: "La revisión transversal: que los números, las personas y los contratos cuadren"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 53 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/53-la-revision-transversal.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# La revisión transversal: que los números, las personas y los contratos cuadren

*El miércoles 13 de octubre de 2027, con la ola 3 a punto de cerrar, Alicia Ferrán hace algo que ningún expediente hizo por sí solo: sentar a todos los dueños frente a una misma pantalla y sumar. Suma los ahorros, y 68 declarados son 48 reales. Suma los ingresos, y lo que cuentan los sistemas es casi el doble de lo que dice el libro. Suma las dedicaciones de las personas, y tres pasan del 100 %. Cada sistema estaba bien diseñado; el conjunto, no cuadraba. Este capítulo es esa revisión de tres semanas: el puente de EBITDA contra la contabilidad, los dobles conteos, la capacidad compartida, los contratos de las 77 relaciones, las metas que chocan y el informe que firmó el comité. Hay dos laboratorios y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/53-la-revision-transversal.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El miércoles 13 de octubre de 2027, **Alicia Ferrán**, la gerente de gestión de resultados de **Fibra Ejemplo**, abrió una sala de trabajo con una regla simple: no se revisaría ningún sistema por separado. Ya lo habían hecho los capítulos 18 a 52, uno por uno, y cada expediente cuadraba consigo mismo. Lo que faltaba era la pregunta de **conjunto**: ¿suman las partes lo que dice el todo? Fibra Ejemplo es un operador de fibra **ficticio**: su historia, sus personas y todas sus cifras están inventadas para enseñar, y lo que sigue ocurre entre enero de 2027 y marzo de 2028. El modelo de 35 sistemas es **una propuesta de este caso, no una norma**, y esta revisión es la prueba más dura que se le puede hacer.

Algunas siglas, con su traducción. El **EBITDA** (*Earnings Before Interest, Taxes, Depreciation and Amortization*) es el resultado antes de intereses, impuestos, depreciación y amortización. El **OPEX** (*operating expenditure*) es el gasto operativo y el **CAPEX** (*capital expenditure*) es la inversión. El **MRR** (*Monthly Recurring Revenue*) es el ingreso recurrente mensual con impuesto, y el **ingreso reconocido** es el contable, sin impuesto: los separa el capítulo [15](https://aaramirez.github.io/telco-red-de-sistemas/15-las-metas-de-la-direccion.html). El **libro mayor** (*general ledger*) es el registro contable donde se anota cada movimiento de dinero. Y el **doble conteo** (*double counting*) es contar el mismo dinero, la misma hora o el mismo ahorro en dos lugares.

> **Imagínalo así.** Piensa en un edificio terminado. El ascensor pasó su prueba, la electricidad pasó la suya y el agua también. Pero el día de la inspección final alguien abre todas las llaves, enciende todas las luces y llama los ascensores a la vez, y se descubre que el tablero eléctrico no aguanta lo que cada piso prometía por separado. Ninguna instalación estaba mal; lo que fallaba era la suma. La revisión transversal es esa inspección final: se hace después de que cada sistema funciona y antes de declarar que la empresa funciona.

La revisión duró tres semanas, del miércoles 13 al viernes 29 de octubre, con los datos de septiembre (el último mes cerrado: el cierre conciliado sale el día 8 hábil, el martes 12 de octubre). Participaron los dueños de los tres sistemas económicos, **Amalia Cortés** (S01 y también D03, el sistema de recursos), **Ciro Bermúdez** (S02) y **Emilio Duarte** (S03), el director de operaciones **Osvaldo Reyes** (D04), la arquitecta **Silvana Ocampo** (D05) y los dueños que cada prueba pedía. Se hicieron ocho pruebas, que el informe numera del 1 al 8 y que este capítulo reparte en cinco secciones, y un informe de aceptación que el comité de resultados firmó el martes 9 de noviembre. Todo lo que se dice del método sirve para cualquier operador; las cifras son las de Fibra Ejemplo.

## El puente de EBITDA conciliado: la suma de los sistemas contra el libro mayor

La primera prueba es la más sencilla de enunciar y la más dura de pasar: **la suma de lo que dicen los sistemas debe ser igual a lo que dice el libro mayor**. El EBITDA de Fibra Ejemplo sale de una resta (ingreso reconocido menos OPEX elegible, capítulo [19](https://aaramirez.github.io/telco-red-de-sistemas/19-s01-rentabilidad-operativa.html)), pero cada término es la suma de movimientos que gobiernan sistemas distintos. Si los movimientos no suman lo que dice el libro, alguien cuenta de más o de menos.

Se tomó el cambio de diciembre de 2026 a septiembre de 2027, en miles de dólares al mes:

| Concepto | Diciembre de 2026 | Septiembre de 2027 | Cambio |
|---|---|---|---|
| Ingreso reconocido | 3.652 | 4.142 | +490 |
| OPEX | 2.300 | 2.518 | +218 |
| **EBITDA** | **1.352** | **1.624** | **+272** |

El libro dice que el EBITDA subió 272. Ahora, ¿qué dicen los sistemas? Del lado de los ingresos, S02 arma el **puente de MRR** con seis movimientos que no se pisan entre sí (la regla `DEC-S02-001`, capítulo [20](https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html)). Acumulados de enero a septiembre, y convertidos de MRR (con impuesto) a ingreso reconocido dividiendo entre 1,15:

| Movimiento | Sistema | MRR acumulado (miles de US$) | Ingreso reconocido (miles de US$) |
|---|---|---|---|
| Altas nuevas | I01 | +744,7 | +647,6 |
| Reactivaciones | I04 | +55,4 | +48,2 |
| Expansión (subidas de plan) | I03 | +110,2 | +95,8 |
| Precio (abril, una vez) | I05 | +60,0 | +52,2 |
| Bajas, al ingreso medio por cliente (ARPU, *Average Revenue Per User*) del inicio de cada mes | I02 | −335,3 | −291,6 |
| Contracción | S02 | −72,0 | −62,6 |
| **Neto** |  | **+563,1** | **+489,6** |

Del lado del gasto, S03 abre el OPEX en tres partes (capítulo [21](https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html)): crecimiento con clientes y altas **+206**, programa de implantación **+60** y ahorros verificados **−48**, que suman **+218**. Entonces: 489,6 − 218 = **271,6** contra los 272 del libro. Queda un **residuo de redondeo** de 0,4 (US$400), que se explica solo: sale de convertir MRR a ingreso. No es la diferencia de US$100 que S01 concilia en septiembre entre la facturación y el libro mayor (capítulos [19](https://aaramirez.github.io/telco-red-de-sistemas/19-s01-rentabilidad-operativa.html) y [54](https://aaramirez.github.io/telco-red-de-sistemas/54-la-hoja-de-ruta.html)): aquella compara dos fuentes de un mismo ingreso; este residuo compara dos maneras de armar el EBITDA. S01 detiene el cierre con una diferencia sin explicar de más de **US$10.000** (`DEC-S01-002`), así que esta pasa con holgura.

*Diagrama: **El puente del EBITDA contra el libro mayor.** Una cascada de seis barras, en miles de dólares al mes. Parte de 1.352 (diciembre de 2026); los ingresos suman 490 (verde); el gasto que crece con clientes y altas resta 206 y el programa de implantación resta 60 (naranja); los ahorros verificados suman 48 (verde); y llega a 1.624 (septiembre de 2027), igual al libro. Una nota dice que los sistemas suman 1.623,6 y que el residuo de 0,4 es redondeo.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/53-la-revision-transversal.html#53-diagrama-1))

Pasar esta prueba no fue gratis. La primera vez que se hizo, en la reunión del 14 de octubre, **no cuadró**: los sistemas sumaban una cifra muy distinta de 272 porque cada dueño trajo lo que *su* sistema creía haber aportado. Es la razón de ser del laboratorio siguiente: tienes la lista de lo que los sistemas declararon, marcas lo que cuentas, y miras cuándo la suma se acerca al libro.

> **Laboratorio interactivo: El cuadre**
>
> Quince declaraciones de sistemas, todas verdaderas desde su punto de vista. Suma todas y compara con el EBITDA contable (272). Después desmarca las que son el mismo dinero visto desde otro lado hasta que la diferencia baje de US$10.000, el umbral que detiene el cierre. ¿Cuántas quedaron fuera y por qué?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/53-la-revision-transversal.html#53-lab-1

Una regla práctica nace de aquí. La **conciliación** (*reconciliation*) no se hace al final de un año contable sino en cada cierre, y compara dos fuentes que deberían decir lo mismo: lo que suman los sistemas y lo que dice el libro. Cuando dicen cosas distintas, la pregunta no es quién se equivoca sino **qué dinero se está contando dos veces o no se está contando**.

## Ingresos y ahorros que se cuentan dos veces: I06 e I07 contra I01 e I03, G05 contra G03 y G04, G07 contra G08

El laboratorio muestra la causa de casi toda diferencia: el **doble conteo**. En Fibra Ejemplo aparece de cuatro formas, y la revisión las encontró todas.

**1. Una cosa vista desde dos sistemas.** I07 (desarrollo de productos) lanzó TV y Wi-Fi en malla y declara el MRR de esos productos: US$52.000 (36.000 de TV y 16.000 de malla). Pero ese dinero ya estaba en la base de diciembre de 2026 (capítulo [26](https://aaramirez.github.io/telco-red-de-sistemas/26-i05-monetizacion.html)), así que no es crecimiento entre las dos fechas; y lo que se haya vendido de esos productos desde enero ya cuenta como **expansión** (I03: un cliente que ya tenía fibra y agrega la TV) o como **adquisición** (I01: una alta nueva que incluye la TV). Si I07 declarara ese MRR como suyo, el mismo dólar estaría en tres lugares y, además, se presentaría como crecimiento un ingreso que ya existía. La regla `DEC-I07-001` (capítulo [28](https://aaramirez.github.io/telco-red-de-sistemas/28-i07-desarrollo-de-productos.html)) lo resuelve: el MRR se cuenta una vez, en el movimiento que trae el dinero, y I07 mide la **adopción**, no suma ingreso. Con I06 pasa algo parecido: Los Robles tiene 600 casas y, a una penetración del 60 % y US$42 de ARPU, representaría unos US$15.120 de MRR potencial. Es **potencial**, no ingreso; por eso el acuerdo provisional entre I06 e I01 (el futuro contrato `CI-R009`: I06 todavía no cierra su etapa de diseño y ese contrato no está firmado) dice que la lista que I06 entrega dice «potencial» o «demanda comprobada», nunca «ingreso» (capítulo [27](https://aaramirez.github.io/telco-red-de-sistemas/27-i06-desarrollo-de-mercados.html)).

**2. Un contrafactual que se suma como si fuera un hecho.** Un **contrafactual** (*counterfactual*) es lo que habría pasado sin la intervención. I02 puede decir con razón que, frente a la base del 1,5 %, evitó 6.046 bajas acumuladas a septiembre, que a US$36,52 de ingreso por cliente son unos **US$220.800** al mes. Pero ese dinero **no apareció en ninguna factura**: es lo que habría pasado sin la retención. En el puente real ya está dentro del neto de bajas (las bajas reales son menores que las de la base, y por eso el renglón de bajas resta menos). Sumarlo otra vez sería contar el mismo cliente dos veces.

**3. Una categoría que va aparte.** I08 (aseguramiento de ingresos) recupera dinero que se fugaba entre la red y la factura: en su piloto, US$5.712 de MRR. Es real, pero no es ninguno de los seis movimientos del puente. Por eso `DEC-S02-002` la declara como **categoría separada**, con su evidencia, y no la suma ni la resta de otra palanca (capítulo [29](https://aaramirez.github.io/telco-red-de-sistemas/29-i08-aseguramiento-de-ingresos.html)).

**4. Un ahorro reclamado por dos dueños.** Es el caso de S03: diez ahorros declarados que suman US$68.000, de los cuales tres son repeticiones. G05 declara las mismas rutas de cuadrillas que ya cuenta G03 (8) y el mismo primer contacto resuelto que ya cuenta G04 (10); y G07 declara los mismos suministros de la sede que ya cuenta G08 (2). Ninguno mintió: G05 mide la mejora de los procesos que toca, y esos procesos son los de G03 y G04; G07 y G08 compran lo mismo desde dos lados. Cada par mira el mismo dinero desde su lado. La regla de S03 (`DEC-S03-002`) es que un ahorro entra **con dos facturas consecutivas y un solo dueño**: el dueño de la **línea de cuentas** donde baja la factura. Verificados: **48**. Repetidos: **20** (18 de G05 y 2 de G07).

*Diagrama: **Lo declarado contra lo que cuenta.** Arriba, los ahorros de septiembre: los dueños declaran 68 mil dólares al mes, de los cuales 48 son únicos y 20 están repetidos (rutas, primer contacto y sede); abajo, los verificados, 48. Más abajo, el cambio del ingreso reconocido: si cada sistema de ingresos suma lo que tocó, parece 773,7; contado una vez por movimiento, son 489,6 y el libro dice 490. Una nota lista lo que sobra: I02, 220,8; I07 (MRR que ya estaba en la base), 45,2; I06, 13,1; I08, 5,0.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/53-la-revision-transversal.html#53-diagrama-2))

Detrás de las cuatro formas hay una sola idea: **cada dólar tiene un movimiento y un dueño**, y quien lo ve desde otro ángulo lo anota como información, no como suma. Es el principio de **atribución** (*attribution*) que se estudia a fondo en «[Árboles de valor](https://aaramirez.github.io/arboles-de-valor/11-escenarios-y-atribucion.html)». La revisión lo dejó escrito en tres lugares: en los contratos de interfaz (la cláusula de `CI-R009`, hoy en su acuerdo provisional), en los contratos de resultados (el caso de G05, que mide mejoras de procesos, está en el capítulo [34](https://aaramirez.github.io/telco-red-de-sistemas/34-g05-productividad.html)) y en la apertura mensual de S03, que ahora cruza cada ahorro contra el libro antes de publicarlo.

Una advertencia de honestidad: el doble conteo es la trampa más cómoda, porque nadie la comete con mala intención. Cada dueño informa lo que su sistema hizo y eso es lo que se le pide. El conjunto necesita un contador único; en Fibra Ejemplo es S03 para los gastos y S02 para el puente de MRR, con S01 firmando la suma.

## Capacidad compartida: nadie por encima del 100 %

La tercera prueba mira personas. En los capítulos 18 a 33 cada expediente fijó la dedicación de sus personas por separado, y ninguna era absurda. La prueba suma **por persona**, a través de todos los sistemas donde aparece, incluida la parte de su función de siempre. Es el principio del capítulo [8](https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html): las dedicaciones se acuerdan entre el gerente funcional y el dueño del resultado, y su suma no puede pasar del 100 % de la persona.

Quien lo detectó primero fue T02 (capítulo [39](https://aaramirez.github.io/telco-red-de-sistemas/39-t02-desarrollo-del-talento.html)): en agosto de 2027, con su primera corrida del cálculo de carga, hecha a mano cruzando expedientes, de las **64 personas** con asignaciones en dos o más sistemas, **14** pasaban del 85 % y **5** pasaban del 100 %. En octubre, la revisión transversal repitió la suma con los datos del registro, ya con lo que se había decidido en agosto y septiembre. Los cinco casos que pasaron del 100 % durante 2027 son estos, con la fecha en que se midieron y cómo quedaron:

| Persona | Qué suman los expedientes | Total | Cómo quedó |
|---|---|---|---|
| Victoria Solís (T01), agosto | I02 100; I05, I07, I08 y G04, 20 cada uno; I06 15; S00, G02 y G03, 10 cada uno | **225 %** | `DEC-T01-003`, 13 de septiembre: queda en 100 % en I02 |
| Carlos Medina (red), agosto | comunidad 10; G01 60; I02 30; G02 10 | **110 %** | `DEC-D03-004`, 9 de agosto: pausa su comunidad tres meses; queda en 100 % |
| Wilmer Acosta (G03), octubre | G03 y su función 100; comunidad de campo 10 | **110 %** | D03, 26 de octubre: pausa su comunidad en la ola 4; queda en 100 % |
| Lidia Paz (G04), octubre | G04 y su función 100; comunidad de atención 10 | **110 %** | D03, 26 de octubre: pausa su comunidad en la ola 4; queda en 100 % |
| Fabián Mora (I05 e I07), octubre | su función 40; I05 35; I07 25; S02 5 | **105 %** | Pendiente de D03 |

*Diagrama: **La red de dedicaciones de cinco personas.** Una barra horizontal por persona, partida en sus asignaciones, con el mes en que se midió: Victoria Solís suma 225 % en nueve sistemas (agosto), Carlos Medina 110 % (agosto), Wilmer Acosta 110 % (octubre), Lidia Paz 110 % (octubre) y Fabián Mora 105 % (octubre). Dos líneas verticales marcan el tope sostenible de 85 % (naranja, punteada) y el tope duro de 100 % (oscura, punteada). Debajo de cada barra, el detalle de la suma.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/53-la-revision-transversal.html#53-diagrama-3))

Los cinco casos tienen causas distintas y la revisión los separó, porque cada una pide una solución distinta:

- **Victoria Solís: un nombre que esconde un equipo (agosto).** Cada dueño escribió «un analista de T01» y casi todos escribieron el mismo nombre. Sumadas, eran 2,25 personas de tiempo completo escritas con una sola persona. La decisión `DEC-T01-003` (lunes 13 de septiembre) creó una **célula de evaluación** de tres analistas, Teodoro Bravo, Rocío Mena y un tercero: cada uno toma 42 puntos de evaluación en otros sistemas y conserva 43 de su trabajo propio en T01, es decir 85 %, el tope sostenible. Victoria queda al 100 % en I02, y los 125 puntos que tenía fuera de I02 caben en 3 × 42 = 126. La revisión de octubre solo comprobó que el registro ya reflejaba esa decisión.
- **Wilmer y Lidia: la comunidad que se suma al sistema (hallazgo propio de octubre).** Ambos son dueños de su sistema y sus funciones y sistemas suman el 100 % (es su gerencia, no una dedicación extra; lo que reportan a S02, S03 u otro sistema va dentro de ese 100 %). Pero además lideran su comunidad profesional con un 10 % (capítulo 39), y la suma da 110 %. Ningún expediente se equivocó: nadie sumaba la comunidad con el sistema. El martes 26 de octubre, D03 decidió pausar su comunidad durante la ola 4 y los dos quedaron en 100 %. La regla que se mantiene es que lo que un dueño reporta a otro sistema se agenda *dentro* de su 100 % y lo prepara el agente observador de su propio sistema.
- **Carlos Medina: tres jefes sin saberlo (agosto).** Su 100 % estaba repartido por el capítulo 8 (10 % comunidad, 60 % G01, 30 % I02), y G02 le pidió 10 % más para validar causas de red. La suma, 110 %, no la hizo nadie porque la primera dedicación se acordó en enero y la última en agosto. La solución fue de **D03** (`DEC-D03-004`, lunes 9 de agosto): pausar por tres meses su 10 % de comunidad, con acuerdo de su jefe de oficio. Quedó en 60 % G01, 30 % I02 y 10 % G02, que son 100 %, y la **ventana protegida** de los martes y jueves, de 8:00 a 14:00, sigue para I02.
- **Fabián Mora: dueño de dos sistemas (pendiente).** Paga una doble función: 35 % en I05 más 25 % en I07 suman 60 % de su tiempo «en sistemas»; con su jefatura de precios y producto (40 %) y 5 % de reporte a S02, llega a 105 %. La propuesta es pasar el 5 % de reporte al agente observador de S02, que ya arma el puente con los datos del **BSS** (*Business Support System*, facturación y clientes). D03 todavía no la decide: es el único caso de la revisión que sigue abierto.

Así queda el registro al cerrar la revisión: nadie sobre el 100 %, salvo Fabián Mora. Hay un límite que esta revisión no resuelve y que es de T02: el **tope sostenible de 85 %** (`DEC-T02-002`), que T02 propuso el martes 12 de octubre, un día antes de empezar esta revisión, y que D03 aprobó el martes 19, durante ella. No nació de la revisión, aunque esta lo usa. Pasar del 100 % es imposible; vivir al 100 % durante un año es otra forma de romper. De las 14 personas sobre el 85 %, la revisión de D03 y D04 dejó a cuatro en seis semanas, y se declara como **evidencia observacional** (*observational evidence*: se ve el cambio, no se descarta que bajara el volumen de trabajo).

Los **agentes de inteligencia artificial** (*artificial intelligence*, IA) también consumen capacidad, aunque no sean personas: tienen una cuota de la plataforma. La revisión comprobó que 30 de los 32 agentes en uso tenían la ficha completa (los otros dos quedaron con fecha) y que ninguno compartía credencial con otro (capítulo [40](https://aaramirez.github.io/telco-red-de-sistemas/40-t03-ia-y-automatizacion.html)).

> **Laboratorio interactivo: La red de dedicaciones**
>
> Elige a una de las cinco personas y mueve sus porcentajes por sistema. Mira cuándo pasa del tope sostenible de 85 % y del duro de 100 %. Empieza con «Como estaba» y pasa a «Después de las decisiones». En el caso de Victoria, mide cuántos analistas necesitas para repartir los puntos que tiene fuera de I02 si cada uno ya tiene 43 puntos de trabajo propio: ¿por qué tres y no dos?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/53-la-revision-transversal.html#53-lab-2

## Contratos con dos extremos: las 77 relaciones revisadas

Una relación entre dos sistemas es un **contrato de interfaz** (*interface contract*) con dos firmantes: el que entrega y el que recibe (capítulo [11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html)). La cuarta prueba revisó **las 77** con cinco preguntas encadenadas, y una relación solo pasa a la siguiente si cumplió la anterior:

1. ¿Los dos extremos existen y son sistemas distintos?
2. ¿Hay un dueño humano en cada extremo, y son dos personas distintas?
3. ¿Hay un contrato escrito con qué se entrega, con qué calidad, a qué ritmo y qué pasa si falla?
4. ¿Lo firmaron los dos extremos?
5. ¿Alguien lo mide, con un indicador y una fuente?

El resultado, el 29 de octubre: **77, 75, 66, 58 y 46**. Es decir, 46 de las 77 relaciones tenían la cadena completa.

*Diagrama: **Las 77 relaciones, cinco preguntas encadenadas.** Cinco barras horizontales en cadena: los dos extremos existen, 77; con dos dueños distintos, 75; con contrato escrito, 66; firmado por los dos extremos, 58; medido con indicador y fuente, 46. Al lado de cada una, lo que se encontró en esa prueba.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/53-la-revision-transversal.html#53-diagrama-4))

Lo que apareció en cada paso fue distinto y casi siempre explicable:

- **Prueba 2, dos relaciones con la misma persona en ambos lados.** R052 (T08 → G05, mejoras operativas) y R061 (D01 → S00, dirección del valor). Elisa Navarro es dueña de G05 y de T08; Alberto Lugo, de S00 y de D01. Un contrato con uno mismo es una promesa, no un contrato. Se resolvió con un **segundo firmante**: Alicia Ferrán (D02) firma esos dos como testigo y quien recibe.
- **Prueba 3, nueve sin escribir.** Casi todas tocan un sistema de la ola 3, que aún no había cerrado la etapa de diseño; no es una falla sino un orden de trabajo, y se anotaron con fecha.
- **Prueba 4, ocho firmadas por un solo lado.** Aquí está el riesgo real: el proveedor escribió su compromiso y el consumidor nunca lo vio. Una por una se citó a las dos partes en la semana del 25 de octubre.
- **Prueba 5, doce sin medir.** El contrato existe y está firmado, pero nadie calcula si se cumple: es un compromiso de plazo que figura en el papel y no en ningún tablero. La corrección es la misma para las doce: cada contrato lleva su indicador de cumplimiento en el tablero del proveedor. El de `CI-R014` (G01 → I02, diagnóstico de fallas en cuatro horas hábiles) ya lo tenía y en diciembre marca 96 % (capítulo [30](https://aaramirez.github.io/telco-red-de-sistemas/30-g01-operacion-de-red.html)).

Una cuenta que conviene tener presente: en diciembre de 2027 las relaciones firmadas subieron a 64 y las medidas a 50. Los 13 que faltan para completar las 77 son las que tocan sistemas que aún no cerraron la etapa 3 (diseñar): S00, D01, D05, I06, I07 y T04. No se puede exigir un contrato firmado a quien todavía no lo diseñó.

**Las entradas que faltan.** El capítulo [16](https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html) dejó una pregunta: diez sistemas no reciben ninguna relación (I05, G07, G08, T02, T04, T05, T06, T07, T09 y T10). La revisión los miró uno por uno y respondió con la regla de que una relación nueva existe si lo que se pide **se pide con regularidad y con calidad comprometida**; si es ocasional, es un servicio. El resultado:

| Sistema sin entradas | Qué se encontró | Decisión |
|---|---|---|
| I05 Monetización | Usa cada mes la elasticidad que calcula T01; hoy la pide por correo | Relación propuesta **T01 → I05** (datos de elasticidad), con contrato |
| T09 Tecnología y datos | Usa los servicios de nube y respaldo que opera G06 sin contrato | Relación propuesta **G06 → T09** (servicios de operación de la plataforma de datos) |
| T02, T07, T10 | Reciben lo que necesitan del registro común y del libro mayor, no de otro sistema | Se confirman sin entradas |
| G07, G08 | Sus reglas vienen de afuera, no de otros sistemas | Se confirman sin entradas |
| T04, T05, T06 | Reciben consultas ocasionales (innovación, experiencia del cliente, riesgos), no un servicio regular | Se confirman sin entradas, con una revisión en un año |

Las dos relaciones nuevas **no se agregan a mano** al registro: el mapa solo cambia en la revisión trimestral de D05, con su procedimiento. Quedan en estudio y, hasta entonces, las dos partes trabajan con un acuerdo escrito. El registro oficial sigue en 77 relaciones. Y la regla de T01, que se dice en su expediente (capítulo [38](https://aaramirez.github.io/telco-red-de-sistemas/38-t01-inteligencia-empresarial.html)), es la misma: **lo regular y comprometido pasa a contrato; lo ocasional se atiende como servicio**.

## Metas en conflicto: crecer 5 % al mes y bajar costos al mismo tiempo

La quinta prueba no mide nada: **busca metas que no pueden cumplirse a la vez**. Es el caso del capítulo [12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html): ningún sistema está mal, pero dos metas apuntan en sentidos opuestos. En Fibra Ejemplo hay tres, y se enfrentan de a pares:

- **Crecer 5 % al mes** (S02) pide más altas, y cada alta cuesta US$271 de OPEX (US$132 de gasto comercial por alta nueva, el **CAC**, *Customer Acquisition Cost*, costo de adquirir un cliente, en la definición de S02, más US$139 de instalación) y US$220 de CAPEX (capítulo [20](https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html)).
- **Gastar menos por cliente** (S03) mira el costo unitario, que sube en el mes en que entra una alta y baja después.
- **Retener** (I02) puede pedir descuentos, que bajan el ingreso por cliente.

La forma de ver el conflicto es llevarlo a una cuenta. En septiembre de 2027 el MRR creció US$92.106 (1,97 %) contra una meta de US$233.550: **brecha de US$141.444**. Para cerrarla en un solo mes harían falta 141.444 ÷ 42 = **3.368 altas más**, además de las 2.500 que ya se activaron. Costarían 3.368 × 271 = **US$913.000 de OPEX** y 3.368 × 220 = **US$741.000 de CAPEX**. El resultado:

- El EBITDA bajaría de 1.624 a **711** (miles de US$: 1.624 − 913), con un margen de **17,2 %** (711 ÷ 4.142), muy por debajo del piso propuesto de 35 % de S00.
- La **caja libre** (*free cash flow*: el EBITDA menos el CAPEX) pasaría de 924 a **−730**: 711 − (700 + 741).

*Diagrama: **Cerrar la brecha de septiembre en un solo mes.** Tres paneles, cada uno con dos barras (septiembre real en verde y el mes que cierra la brecha en naranja): el EBITDA baja de 1.624 a 711 miles de dólares; el margen, de 39,2 % a 17,2 %, bajo el piso propuesto de 35 %; y la caja libre, de 924 a −730. Una nota recuerda que S00 detendría el cambio si sus pisos estuvieran aprobados y que ningún piso se compensa con otro.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/53-la-revision-transversal.html#53-diagrama-5))

La cuenta ni siquiera cuenta el ingreso nuevo, que llegaría después. Aun así dice lo esencial: **la brecha no se cierra con más voluntad sino con capacidad, y la capacidad cuesta tiempo y plata**. Por eso la restricción de instalación (G03) no es un obstáculo menor sino la regla que ordena el resto: S02 no puede prometer más altas que las que G03 publica cada lunes (`CI-R016`).

¿Quién decide cuando dos metas chocan de verdad? La regla del modelo tiene tres escalones. **D04** resuelve los choques de prioridad entre sistemas (el lunes 20 de septiembre arbitró las cuadrillas: 19 jornadas a reparar y 21 a instalar, `DEC-S00-002`). **D03** decide los de recursos (a quién se le asigna la persona o el dinero). Y **D01** decide los de estrategia, siempre dentro de los **pisos propuestos** de S00 (`DEC-S00-001`, todavía sin aprobar por D01): margen de 35 % o más, caja libre sobre EBITDA de 50 % o más, bajas bajo el límite, cero hallazgos graves de riesgo e inversión en planta de al menos US$112.500; y ningún piso se compensa con otro (`DEC-S00-003`, capítulo [18](https://aaramirez.github.io/telco-red-de-sistemas/18-s00-generacion-de-valor.html)).

## El informe de aceptación del conjunto

La revisión termina en un documento corto con una tabla de pruebas, el estado de cada una y quién responde. Se redactó con una idea: **no marcar «aprobado» por la mera existencia de un documento**. Cada fila dice qué se probó, con qué evidencia y qué quedó pendiente.

| Prueba | Resultado | Evidencia | Pendiente |
|---|---|---|---|
| 1. Puente de EBITDA contra el libro | Pasa | Residuo de redondeo de US$400 (0,4 miles), bajo el umbral de US$10.000 | Ninguno |
| 2. Ahorros contados una vez | Pasa, tras corregir | 68 declarados, 48 verificados | Cruzar cada ahorro con el libro antes de publicar |
| 3. Ingresos contados una vez | Pasa, tras corregir | Seis movimientos que no se pisan; I02, I06, I07 e I08 como información | Decidir si I08 abre fila (`DEC-I08-002`) |
| 4. Capacidad de personas | Corregida, con un caso abierto | Cinco casos sobre el 100 % en 2027; cuatro resueltos y Fabián Mora (105 %) pendiente | Fabián Mora (D03); cuatro personas sobre el 85 % (T02) |
| 5. Contratos de las 77 relaciones | Parcial | 46 con la cadena completa | 31 sin completar; 2 relaciones nuevas en estudio |
| 6. Entradas faltantes | Parcial | 10 sistemas sin entradas revisados | La revisión de D05 en marzo de 2028 |
| 7. Metas en conflicto | Pasa con reglas | Arbitraje de D04, pisos propuestos de S00 | `DEC-D01-001`: si el 5 % es de MRR o de ingreso reconocido |
| 8. Calidad del dato | Pasa | **Churn** (tasa de bajas) con el denominador del inicio del mes y bajas por fecha de solicitud | Cerrar la meta de EBITDA (`DEC-S01-004`) |

Las pruebas 1 a 3 corresponden a las dos primeras secciones, la 4 a la capacidad, la 5 y la 6 a los contratos y las entradas, y la 7 a las metas en conflicto. La **prueba 8**, calidad del dato, comprueba que todos los sistemas usen las mismas definiciones de la ola 0: el churn se calcula con los clientes del inicio del mes como denominador y las bajas se fechan cuando el cliente las solicita, no cuando se procesan. Es la que menos hallazgos dio, porque esas definiciones se firmaron en enero.

El comité de resultados la firmó el **martes 9 de noviembre de 2027**, el segundo martes del mes, con una calificación honesta: **aceptado con tres reservas**. La primera, que 31 relaciones aún no tenían la cadena completa de pruebas. La segunda, que la revisión comprueba que las cuentas cuadran, no que las metas sean las correctas: la definición del 5 % y la meta de EBITDA siguen pendientes. La tercera, que la lista de pendientes tiene dueño y fecha, pero la fecha la pone cada dueño y no hay hoy una forma de forzarla. Firmaron Alicia Ferrán (D02), Amalia Cortés (S01 y D03), Osvaldo Reyes (D04) y Silvana Ocampo (D05).

Es también el día en que empieza la ola 4 en serio (capítulo [54](https://aaramirez.github.io/telco-red-de-sistemas/54-la-hoja-de-ruta.html)): el sistema de gobierno adaptativo se alimenta de este informe. Y es el primer documento que dice, sin adornos, que **el modelo puede estar bien diseñado y aun así fallar en la suma**.

### La práctica: cuadra el conjunto con código

### Práctica (en la terminal): Conciliar el puente, la carga de las personas y los contratos

Con Python de la biblioteca estándar vas a repetir en pequeño tres de las ocho pruebas de la revisión: la 1 (el puente contra el libro, de la primera y la segunda sección), la 4 (la carga de cada persona, de la tercera) y la 5 (cuántos contratos pasan la cadena, de la cuarta). Guarda el script como `revision.py`.

```
# Revisión transversal en pequeño (miles de US$ al mes; septiembre de 2027 contra diciembre de 2026)
LIBRO = 272.0
UMBRAL = 10.0   # una diferencia sin explicar de más de 10 detiene el cierre

# (declaración, monto, ¿es un movimiento propio, no repetido?)
DECLARADO = [
    ("I01 altas nuevas", 647.6, True), ("I04 reactivación", 48.2, True),
    ("I03 expansión", 95.8, True), ("I05 precio de abril", 52.2, True),
    ("Bajas al ARPU del inicio de cada mes", -291.6, True), ("S02 contracción", -62.6, True),
    ("S03 crecimiento del gasto", -206.0, True), ("Programa de implantación", -60.0, True),
    ("Ahorros verificados", 48.0, True),
    ("I02 bajas evitadas contra la base", 220.8, False), ("I07 MRR de TV y malla que ya estaba en la base", 45.2, False),
    ("I06 potencial de Los Robles", 13.1, False), ("I08 fugas recuperadas (aparte)", 5.0, False),
    ("G05 ahorros que ya cuenta G03 y G04", 18.0, False), ("G07 suministros que ya cuenta G08", 2.0, False),
]
todo = sum(m for _, m, _ in DECLARADO)
propio = sum(m for _, m, ok in DECLARADO if ok)
print(f"Suman todos los sistemas: {todo:.1f}  (libro {LIBRO}: sobran {todo - LIBRO:.1f})")
print(f"Sin lo repetido:          {propio:.1f}  (diferencia {propio - LIBRO:+.1f}, {'pasa' if abs(propio - LIBRO) <= UMBRAL else 'DETIENE EL CIERRE'})")

# Carga por persona: la suma de todos los sistemas, no de uno solo
PERSONAS = {
    "Victoria (agosto)": {"I02": 100, "I05": 20, "I07": 20, "I08": 20, "G04": 20, "I06": 15, "S00": 10, "G02": 10, "G03": 10},
    "Carlos (agosto)": {"comunidad": 10, "G01": 60, "I02": 30, "G02": 10},
    "Wilmer (octubre)": {"G03 y su función": 100, "comunidad": 10},
    "Lidia (octubre)": {"G04 y su función": 100, "comunidad": 10},
    "Fabián (octubre)": {"su función": 40, "I05": 35, "I07": 25, "S02": 5},
}
print()
for nombre, asig in PERSONAS.items():
    total = sum(asig.values())
    estado = "pasa del 100 %" if total > 100 else ("sobre el 85 %" if total > 85 else "ok")
    print(f"{nombre:18} {total:4d} %  {estado}")

# La célula de T01: los puntos de Victoria fuera de I02, entre analistas que ya tienen 43 de trabajo propio
fuera = sum(PERSONAS["Victoria (agosto)"].values()) - 100
cupo = 85 - 43
print(f"\nVictoria: {fuera} puntos fuera de I02; cada analista aguanta {cupo} más; hacen falta {-(-fuera // cupo)}.")

# Contratos: las cinco pruebas en cadena (cuántas relaciones pasan cada una)
cadena = [("extremos que existen", 77), ("dos dueños distintos", 75), ("contrato escrito", 66),
          ("firmado por los dos", 58), ("medido con fuente", 46)]
print()
anterior = 77
for prueba, n in cadena:
    print(f"{prueba:22} {n:3d}   (caen {anterior - n})")
    anterior = n
print(f"Con la cadena completa: {cadena[-1][1]} de 77")
```

```
# Windows
python revision.py

# macOS y Linux
python3 revision.py
```

1. Confirma que todos los sistemas suman 575,7 y que, sin lo repetido, quedan 271,6 contra los 272 del libro.
2. Marca como `True` la declaración de I02 («bajas evitadas contra la base») y mira cuánto se desvía el puente y si detiene el cierre.
3. En la lista de Carlos, pon `comunidad` en 0 (la pausa de `DEC-D03-004`) y confirma que queda en 100 %. Haz lo mismo con la comunidad de Wilmer y de Lidia (la decisión del 26 de octubre).
4. Cambia `cupo` a 30 y mira cuántos analistas harían falta si cada uno tuviera más trabajo propio.

**Qué observar:** los sistemas, sumados sin cuidado, dicen que el EBITDA subió 575,7 cuando el libro dice 272: casi el doble. Sin lo repetido, la diferencia es de 0,4 y pasa con holgura el umbral. Las cinco personas pasan del 100 %, Victoria Solís llega a 225 y con 42 puntos por analista la célula necesita tres. Al poner la comunidad en 0, Carlos, Wilmer y Lidia quedan en 100; Fabián sigue en 105. Y de los 77 contratos solo 46 completan la cadena: la prueba que más relaciones elimina es la última, la que nadie hace sola (medir).

> **En Fibra Ejemplo.** Un operador FTTH (*Fiber To The Home*, fibra hasta el hogar) de la región tuvo durante dos trimestres un informe de «fugas recuperadas» del área de aseguramiento de ingresos y otro de «clientes retenidos» de retención, y los dos terminaban en la misma línea del tablero de ingresos. Nadie había mentido: el área de aseguramiento encontraba servicios activos sin factura y los facturaba; retención los contaba como clientes que no se fueron. Al sumarlos en una reunión de dirección, el crecimiento parecía mayor que el que mostraba la contabilidad. Desde entonces el tablero lleva una columna de «de quién es este dinero» y cada dólar de mejora tiene un solo dueño; el otro sistema lo anota como contribución.

La idea clave: **Un sistema bien diseñado puede romper el conjunto; por eso se revisa el todo.**

### Pruébate

- **Los sistemas declaran contribuciones que suman casi el doble del cambio del libro mayor. ¿Qué hacer primero?**
  Respuesta: No discutir quién se equivoca: buscar qué dinero se cuenta dos veces. Se separan los movimientos propios (altas, reactivación, expansión, precio, bajas, contracción) de los que son información: un contrafactual, un potencial o una categoría aparte.
- **¿Por qué se dice que Victoria Solís tenía «un equipo escrito con un solo nombre»?**
  Respuesta: Porque cada expediente pidió «un analista» y casi todos escribieron su nombre: 225 % son 2,25 personas de tiempo completo. La solución fue una célula de tres analistas más Victoria al 100 % en I02, no pedirle más a una persona.
- **¿Por qué un contrato firmado por un solo lado no pasa la prueba?**
  Respuesta: Porque un contrato tiene dos dueños: el proveedor puede escribir su compromiso, pero si el consumidor nunca lo vio, nadie sabe qué espera de él ni qué pasa si falla.
- **Cerrar la brecha de crecimiento de septiembre en un solo mes dejaría el margen en 17,2 %. ¿Qué dice eso de la restricción?**
  Respuesta: Que la capacidad de instalación manda: más altas cuestan OPEX y CAPEX inmediatos y el ingreso llega después. Una meta de ritmo no se persigue rompiendo los pisos propuestos de S00.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es un puente (*waterfall chart*) de EBITDA y cómo lo arman las áreas de finanzas?
   Pista: busca «EBITDA bridge» y «waterfall chart».
2. ¿Qué es la segregación de funciones y por qué quien registra un gasto no debería aprobarlo?
   Pista: busca «segregation of duties».
3. ¿Qué es la nivelación de recursos y qué problema resuelve?
   Pista: busca «resource leveling».
4. ¿Cómo se planifica la capacidad de un equipo y qué utilización se considera sostenible?
   Pista: busca «capacity planning» y «utilization rate».

### Para saber más

- [Capítulo 11: interfaces y contratos](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html) · los cinco tipos de relación y el contrato de cada una
- [Capítulo 39: T02 Desarrollo del talento](https://aaramirez.github.io/telco-red-de-sistemas/39-t02-desarrollo-del-talento.html) · la carga de las personas y el tope sostenible
- [Árboles de valor: escenarios y atribución](https://aaramirez.github.io/arboles-de-valor/11-escenarios-y-atribucion.html) · cómo repartir un resultado sin contarlo dos veces
- [Resource leveling](https://en.wikipedia.org/wiki/Resource_leveling) · la nivelación de recursos, en términos generales
