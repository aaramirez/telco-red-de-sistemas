---
titulo: "I06 Desarrollo de Mercados"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 27 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/27-i06-desarrollo-de-mercados.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# I06 Desarrollo de Mercados

*El martes 12 de octubre de 2027, en el comité de resultados, Samuel Ponce pone sobre la mesa una pregunta que parece comercial y es de ingeniería: Los Robles tiene 231 registros entre una lista de espera y una preventa, ¿se construye la red? Samuel responde con una regla en vez de una corazonada: se construye una zona si al menos el 30 % de sus casas ha demostrado querer el servicio y si la inversión se recupera en 48 meses o menos. Este capítulo es el expediente de I06, el sistema que decide dónde crece la red de Fibra Ejemplo: su contrato, su modelo causal, sus intervenciones, sus personas y agentes, sus vecinos, su estado en diciembre de 2027 y cómo se implanta. Harás dos laboratorios sobre el retorno de una zona y sobre la diferencia entre potencial e ingreso, una práctica con Python y el laboratorio de implantación.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/27-i06-desarrollo-de-mercados.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El **martes 12 de octubre de 2027**, en el comité de resultados de **Fibra Ejemplo** (un operador de fibra hasta el hogar, **FTTH**, *Fiber To The Home*, **ficticio**; la historia, las personas y las cifras de este caso están inventadas para enseñar y ocurren entre enero de 2027 y marzo de 2028), **Samuel Ponce**, gerente de expansión de red, presenta tres barrios: Los Robles, Villa Sol y El Mirador (los dos últimos se terminan de construir y tienen muchas casas vacías). Samuel no pide permiso para construir: pide que el comité apruebe una regla para decidir (`DEC-I06-001`, la primera decisión de este sistema).

Este capítulo es el expediente de **I06 Desarrollo de Mercados**. Sigue la anatomía de los demás capítulos de sistema; compáralo con [I05 Monetización](https://aaramirez.github.io/telco-red-de-sistemas/26-i05-monetizacion.html).

## La idea con una analogía, y qué no es este sistema

> **Imagínalo así.** Piensa en quien abre una panadería. Antes de alquilar el local mira cuántas casas hay alrededor, cuánta gente ya compra pan en otra parte, cuánto cuesta el alquiler y el horno, y cuánto tardará en recuperar lo gastado. Lo que **no** hace es anotar «mil clientes potenciales» en su libro de ventas: un cliente potencial no paga el pan. **I06** hace con la red lo mismo que ese panadero con el local: decide **dónde** abrir, con evidencia, y cuenta el ingreso solo cuando alguien ya está comiendo el pan.

I06 es un **sistema orientado a resultados** (*outcome-oriented system*): un conjunto con un **resultado** (*outcome*) que se puede verificar, un dueño, un modelo de cómo se produce ese resultado y un ciclo de medir, decidir, intervenir y aprender. No es una estructura de organigrama. **Una propuesta, no una norma:** el modelo de 35 sistemas y su ficha de doce componentes son una propuesta de este caso; decidir una zona nueva por demanda y retorno antes de construir sí es práctica corriente del sector.

I06 **no es**:

- **Un departamento.** Samuel dirige un equipo de expansión, pero el sistema incluye a personas de planificación de red, de preventa, de datos y de finanzas que no le reportan. El capítulo [6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html) explica por qué.
- **Un software.** Hay un **GIS** (*Geographic Information System*, sistema de información geográfica), un **CRM** (*Customer Relationship Management*, gestión de la relación con el cliente) y una hoja de retorno, pero ninguno es el sistema. Los «sistemas» de software del operador (**BSS**, *Business Support Systems*; **OSS**, *Operations Support Systems*; CRM) no son los sistemas de este caso.
- **Una lista de tareas.** «Hacer el estudio de factibilidad» es una **actividad** (*activity*); el estudio es un **entregable** (*output*); lo que importa es el **resultado**: que la red llegue solo adonde la demanda y la cuenta lo justifican.
- **Ventas.** No vende planes ni convierte pedidos; eso es de [I01](https://aaramirez.github.io/telco-red-de-sistemas/22-i01-adquisicion.html). I06 le entrega las zonas donde vale la pena vender.

## Ficha ejecutiva

La **ficha ejecutiva** (`FAS_EXEC.md`) cabe en una página. Estas son las filas de I06 a diciembre de 2027:

| Campo | Contenido |
|---|---|
| Propósito | Elegir las zonas nuevas adonde conviene llevar la red, porque la demanda es real y la inversión se recupera a tiempo |
| Resultado | Hogares únicos con demanda comprobada, en zonas cuya inversión se recupera en 48 meses o menos |
| Línea base | Diciembre de 2026: Los Robles, 131 hogares únicos (22 % de 600 casas); ninguna zona aprobada |
| Brecha | Diciembre de 2027: Los Robles, 192 (32 %, medidos en octubre y confirmados en diciembre); falta la factibilidad detallada y el **CAPEX** (*capital expenditure*, inversión) aprobado |
| Decisión pendiente | Solicitud del CAPEX de Los Robles a D03 en el primer trimestre de 2028; Villa Sol y El Mirador esperan |
| Dueño | Samuel Ponce, gerente de expansión de red |
| Límites | Retorno de 48 meses o menos; CAPEX dentro del presupuesto más 10 %; instalaciones de zona nueva menores al 5 % de la capacidad de G03 |
| Próximos criterios de aceptación | Etapa 3: contratos de interfaz firmados, roles acordados, CAPEX aprobado |
| Estado | Etapa 2 cerrada (resultado comprendido); ola 3 |

## Identidad y límites

El propósito de I06 es **elegir las zonas y mercados nuevos adonde conviene llevar la red**. «Conviene» tiene aquí un significado preciso: hay casas que pasar, hay hogares que ya dijeron que sí con algo más que una promesa, la competencia no se les adelantó y la cuenta cierra. Un **mercado** puede ser un barrio (Los Robles), un edificio (la **Torre Acacias**, de 40 departamentos en la avenida de entrada de Las Acacias) o un segmento nuevo que propone T04.

**Qué queda dentro:** mapear zonas, medir y depurar la demanda, estimar la penetración y el retorno, pilotar con preventa, validar la factibilidad técnica y presupuestaria, y pedir el CAPEX. **Qué queda fuera:** la venta (I01), el diseño de planes y precios ([I05](https://aaramirez.github.io/telco-red-de-sistemas/26-i05-monetizacion.html)), la ejecución de la obra y la instalación en cada casa (G01 y [G03](https://aaramirez.github.io/telco-red-de-sistemas/32-g03-instalaciones.html)), y la idea de un modelo de negocio nuevo, que viene de [T04](https://aaramirez.github.io/telco-red-de-sistemas/41-t04-innovacion.html). Dos fronteras dudosas: con I01, la entrega de la lista de zonas habilitadas; con G01, I06 pide la obra y G01 decide cómo ejecutarla.

*Diagrama: **Los vecinos de I06.** Al centro, I06. A la izquierda llega por R044, de tipo habilitación (naranja), el servicio de T04 Innovación: nuevos modelos de negocio. A la derecha sale por R009, de tipo contribución operativa (verde), la entrega a I01 Adquisición: mercados y demanda potencial. Cada flecha lleva su identificador y el color de su tipo. Abajo, una nota recuerda lo que no es contrato: la capacidad de G03 y de la planta limita el ritmo, pero se pide como servicio y queda por validar.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/27-i06-desarrollo-de-mercados.html#27-diagrama-1))

## Contrato de resultados

El **contrato de resultados** (*outcome contract*, `OUTCOMES.md`) de I06 se llama `CR-I06 v1`. Sus indicadores se nombran `KPI.<sistema>.<NOMBRE>`; un **KPI** (*Key Performance Indicator*) es un indicador clave de desempeño. La advertencia más importante está en su primera línea: I06 **no suma ingresos**. Su resultado es una demanda viable y su aporte al **MRR** (*Monthly Recurring Revenue*, ingreso recurrente mensual) llega mucho después, cuando la zona está construida, vendida e instalada, y entonces cuenta en [I01](https://aaramirez.github.io/telco-red-de-sistemas/22-i01-adquisicion.html) como altas nuevas. Si I06 reportara también ese MRR habría **doble conteo** (*double counting*): un dólar contado dos veces.

| Elemento | Valor |
|---|---|
| Indicador principal | `KPI.I06.HOGARES_DEMANDA_VIABLE` |
| Fórmula | Hogares únicos con demanda comprobada (lista de espera confirmada o preventa informal de campo; la reserva reembolsable solo se abre al pasar el 30 %), dentro de zonas cuya recuperación calculada es de 48 meses o menos |
| Qué se descarta | Duplicados (en lista y en preventa a la vez) y casas fuera del polígono de la zona |
| Universo y fuente | Zonas evaluadas; CRM para la demanda, GIS para el polígono, hoja de retorno de I06 |
| **Línea base** (*baseline*) | Diciembre de 2026: Los Robles, 131 hogares únicos (22 %); ninguna zona aprobada |
| Valor a diciembre de 2027 | Los Robles, 192 hogares únicos (32 % de 600), ya medidos en octubre |
| **Meta** (*target*) | Propuesta, sin aprobar: dos zonas aprobadas para construcción antes de diciembre de 2028 |
| Umbrales | Zona viable: 30 % de demanda comprobada y recuperación de 48 meses o menos |
| **Límites** (*guardrails*) | CAPEX de la zona dentro del presupuesto más 10 %; instalaciones de la zona nueva menores al 5 % de la capacidad de G03 (90 al mes); ningún mercado cuenta como ingreso antes de activarse |

La meta está **en propuesta**: la etapa 3, donde se aprueba, aún no cierra. El método: cada trimestre se cuenta cuántas zonas pasan la regla, y D02 y D03 la aprueban cuando el modelo de retorno se haya contrastado con una zona real.

El número que más cuesta aceptar es el de «demanda depurada». Cuando el comité decidió, el 12 de octubre, Los Robles tenía **231 registros brutos**: 168 en lista de espera y 63 en preventa informal (compromisos de campo, aún sin reserva de dinero). Se quitaron **27 duplicados** (casas en las dos listas) y **12 casas fuera del polígono**, y quedaron **192 hogares únicos**: 32 % de las 600 casas. Con esa cifra votó el comité; la depuración de diciembre la confirmó. En diciembre de 2026 eran 168 registros que daban 131 únicos, el 22 %. La depuración es la diferencia entre un 38 % que ilusiona y un 32 % que se puede defender.

El segundo número que mira I06 es el de **potencial**. El potencial de Los Robles es 600 casas × US$42 (el **ARPU**, *Average Revenue Per User*, ingreso promedio por cliente, con impuesto) = **US$25.200 al mes**. Se dibuja en un mapa y **no es ingreso**: ni siquiera un buen año es el 100 % de las casas. Con la penetración de Las Acacias (40 % el primer año, 60 % al tercero), Los Robles daría **360 clientes y US$15.120 de MRR** a régimen, el 60 % del potencial, tres años después de terminada la obra. Y hoy, con la red sin tender, factura **cero**.

*Diagrama: **De potencial a MRR en Los Robles.** Cinco barras horizontales con el mismo eje. Potencial: 600 casas por US$42, US$25.200 al mes, que no es ingreso. Demanda comprobada: 192 hogares, US$8.064, que tampoco. Conectados al final del primer año: 240 clientes, US$10.080. A régimen, al tercer año: 360 clientes, US$15.120. Facturado hoy: cero, porque no hay red. Solo las dos barras de clientes activos cuentan como ingreso, y recién cuando el servicio funciona.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/27-i06-desarrollo-de-mercados.html#27-diagrama-2))

## Modelo causal

El **modelo causal** (*causal model*) es la explicación, hecha de flechas, de qué mueve el resultado. Cada factor lleva signo, **rezago** (cuánto tarda en notarse), grado de control y evidencia. Las **palancas** (*levers*) son los factores que el sistema puede mover.

| Factor | Signo sobre el resultado | Rezago | Control | Evidencia |
|---|---|---|---|---|
| Demanda comprobada | + (más hogares dispuestos, más penetración) | 3 a 12 meses | Influenciable | Lista de espera y preventa en el CRM; en Las Acacias, 40 % el primer año |
| Competencia | − (con otro operador en la zona baja la penetración) | 6 a 18 meses | Externo | Relevamiento de campo; pendiente de formalizar en la etapa 3 |
| Costo de entrada | − (más costo por casa pasada, más meses para recuperar) | Sin rezago: se paga antes | Directo | Cotizaciones de planta externa y de T07 |
| Capacidad de instalación | + (sin capacidad, los clientes esperan y se pierden) | 1 a 3 meses | Compartido con G03 | Calendario de G03: 1.800 altas al mes |
| Cobertura planificada | + (más casas pasadas, más hogares alcanzables) | 9 meses de obra | Directo | Polígonos en el GIS |

Una aclaración de método: la causalidad no se infiere de una correlación, y varias flechas son **hipótesis** marcadas como tales; por eso la preventa con reserva es una intervención y no solo un indicador.

*Diagrama: **El modelo causal de I06.** A la izquierda, cinco factores con su signo, su rezago y su grado de control. La demanda comprobada sube la penetración esperada y la competencia la baja. La penetración esperada sube el retorno; el costo de entrada lo baja y la capacidad de instalación lo sube. El retorno y la cobertura planificada determinan el resultado: hogares con demanda viable. Verde suma y rojo resta.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/27-i06-desarrollo-de-mercados.html#27-diagrama-3))

El modelo sirve para saber **dónde mirar** cuando el resultado no se mueve: si la demanda es alta y el retorno no pasa, el problema está en el costo de entrada o en la penetración, no en vender más. Pruébalo:

> **Laboratorio interactivo: ¿Vale la pena Los Robles?**
>
> Parte de Los Robles y mueve las casas, la penetración al tercer año, el costo por casa pasada y el ARPU. Mira la caja acumulada de la zona y el mes en que se recupera la inversión contra el umbral de 48 meses. Prueba bajar la penetración 5 puntos, y después compara con Villa Sol y El Mirador: ¿qué cambio las haría pasar?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/27-i06-desarrollo-de-mercados.html#27-lab-1

Con los datos del caso, Los Robles recupera su inversión en **46 meses** si llega al 60 % de penetración al tercer año, en 50 si llega al 50 % y en 56 si solo llega al 40 %. Pasa la regla por dos meses de margen y falla con una pequeña desilusión: hay que medir mejor la penetración antes de comprometer el CAPEX.

## Intervenciones y modo de operación

Las **intervenciones** (*interventions*) son lo que el sistema hace para mover las palancas. Cada una lleva un identificador `INT-I06-NN`, un disparador, un costo, un efecto esperado y un criterio para revertirla. En modo alerta (un competidor anuncia fibra en una zona) adelanta la preventa.

| ID | Intervención | Disparador | Costo | Efecto esperado | Criterio de reversión |
|---|---|---|---|---|---|
| INT-I06-01 | Mapear zonas y depurar demanda | Cada trimestre, o una solicitud nueva de vecinos | US$1.500 al mes de estudios de campo | Cartera de zonas con demanda única depurada | Se detiene si la depuración baja la demanda más del 40 % de manera repetida (señal de mala captura) |
| INT-I06-02 | Evaluar la oportunidad con el modelo de retorno | Una zona supera el 20 % de demanda | Horas de planificación (0,2 **FTE**, *Full-Time Equivalent*: la quinta parte de la jornada de una persona completa) | Recuperación en meses por zona y sensibilidad a la penetración | Se rehace si el costo por casa pasada cambia más del 10 % |
| INT-I06-03 | Pilotar con preventa de reserva reembolsable | La zona pasa el 30 % de demanda y el retorno es de 48 meses o menos | US$6.000 de campaña y de personas por zona | Demanda comprobada, no declarada | Se devuelven las reservas si la zona no se aprueba |
| INT-I06-04 | Validar factibilidad y pedir el CAPEX | Preventa de 30 % o más | US$4.000 de ruta y permisos | Estudio de factibilidad y solicitud a D03 | Se detiene si el costo real supera el cotizado más 10 % |

*Diagrama: **Del mapa a la obra.** Cinco pasos de arriba abajo: mapear zonas, evaluar la oportunidad, pilotar con preventa, validar la factibilidad y aumentar la cobertura. A la derecha, la regla `DEC-I06-001`: demanda comprobada de 30 % o más y recuperación en 48 meses o menos. Los Robles pasa (32 % y 46 meses) y sigue al estudio detallado. Villa Sol (9,8 % y 53 meses) y El Mirador (5 % y 56 meses) no pasan y se revisan cuando la ocupación llegue al 50 %.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/27-i06-desarrollo-de-mercados.html#27-diagrama-4))

El **modo de operación** de I06 es un embudo con compuertas: el pase a la fase siguiente lo da la regla, no la inercia. Una zona que no pasa es el sistema funcionando, porque cada casa pasada sin clientes es CAPEX inmovilizado.

La **Torre Acacias** muestra el otro modo: 40 departamentos dentro de la cobertura, sin obra de planta sino cableado vertical y cuarto de equipos por US$9.600 (US$240 por departamento). Gloria Ledesma lleva la oportunidad `OP-10881`, en Propuesta, por US$1.120 al mes (40 departamentos × US$28 mayorista). Con la contribución de un departamento (US$28 ÷ 1,15 − US$14,52 ≈ US$9,83), los 40 dan unos US$393 al mes y la inversión se recupera en unos **24 meses**. Pasa la regla de retorno, pero el contrato no está firmado: hoy suma **cero** al ingreso y se le entrega a I01 como oportunidad.

> **Laboratorio interactivo: Potencial no es ingreso**
>
> Elige un mercado (Los Robles, Villa Sol, El Mirador o la Torre Acacias) y mueve los meses desde el inicio. Mira cuánto del potencial llega a MRR y cuándo: la obra, la ocupación de cada barrio y la penetración retrasan el ingreso. Prueba la Torre Acacias en el mes 0: US$1.120 es una propuesta, no una factura.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/27-i06-desarrollo-de-mercados.html#27-lab-2

## Capacidades

Una **capacidad** (*capability*) es lo que el sistema necesita saber o poder hacer para correr sus intervenciones, sin importar el cargo.

| Tipo | Capacidad | Estado | Quién la presta |
|---|---|---|---|
| Humana | Planificación de red y estimación de costos de planta | Existe | Equipo de G01 y T07 |
| Humana | Preventa en campo con reserva reembolsable | Existe, sin proceso escrito | Octavio Montalbán y el equipo comercial |
| Datos | Demanda única depurada por zona | Parcial: la depuración es manual | T01 (analista de datos que T01 asigna) |
| Datos | Mapa de cobertura y de polígonos | Existe | GIS de planificación de red |
| Tecnología | Modelo de retorno versionado | Falta: hoy es una hoja de cálculo | I06 y T09 |
| Agentes | Estimar penetración por zona (`ag-i06-predictor`) | Falta | T03 |

La brecha más importante es el modelo de retorno: una hoja que cualquiera cambia sin dejar rastro no sirve para decidir CAPEX. Versionarlo es parte de la etapa 3.

## Roles

El **dueño del resultado** (*outcome owner*) de I06 es **Samuel Ponce**, una persona. El sistema no sustituye el organigrama: Samuel sigue siendo gerente de expansión de red y dedica el 40 % de su tiempo a I06; sus colaboradores mantienen a su jefe funcional y le rinden cuentas solo por lo que hacen en I06.

| Rol | Persona o agente | Dedicación | Qué decide o aporta |
|---|---|---|---|
| Dueño del resultado | Samuel Ponce | 40 % | Prioriza zonas y firma las solicitudes de CAPEX |
| Planificación de red | Equipo de Víctor Montoya (G01) | 20 % | Rutas, puertos y costos de planta |
| Preventa | Octavio Montalbán | 30 % | Demanda comprobada en campo (Los Robles, Villa Sol, El Mirador) |
| Analista de datos | El que T01 asigna | 15 % | Depuración y penetración por zona |
| Revisión financiera | Amalia Cortés (S01 y D03) | Consulta | Revisa el retorno antes de cada solicitud |
| Costos de planta | Gustavo Lema (T07) | Consulta | Cotizaciones y activos |
| Observador de demanda | `ag-i06-observador` | Continuo | Cuenta demanda y cobertura; no decide |
| Predictor | `ag-i06-predictor` | Modo sombra | Estima penetración por zona |
| Diseñador | `ag-i06-disenador` | Bajo demanda | Simula obra y retorno |

Son 1,05 personas de dedicación, a US$6.000 cargados por persona al mes. Los agentes son **roles dentro del sistema**, nunca sistemas, y siguen la **autonomía acotada** (*bounded autonomy*): modo sombra (*shadow mode*) antes de recomendar, aprobación humana antes de ejecutar, y ninguno cambia sus propios límites.

## Interfaces

Una **interfaz** (*interface*) es una relación entre dos sistemas; un **contrato de interfaz** (*interface contract*) dice qué se entrega, con qué calidad y en cuánto tiempo, y lo firman los dos dueños. Las del registro son **exactamente** estas dos:

| Relación | Sentido | Tipo | Contrato | Qué dice (propuesto, por firmar) |
|---|---|---|---|---|
| R044 | De T04 a I06 | Habilitación | `CI-R044` | T04 entrega modelos de negocio nuevos (por ejemplo, acuerdos mayoristas con edificios) con su hipótesis y su costo estimado; I06 los evalúa con la misma regla en 30 días |
| R009 | De I06 a I01 | Contribución operativa | `CI-R009` | I06 entrega la lista de zonas habilitadas con casas, demanda única y fecha de apertura prevista; I01 la convierte en campañas de venta |

En `CI-R009` hay una cláusula contra el doble conteo: la lista dice «potencial» o «demanda comprobada», nunca «ingreso»; lo que I01 venda entra a su cuenta de altas. El **acuerdo de nivel de servicio** (*SLA*, *Service Level Agreement*) es de dos días hábiles para una consulta de factibilidad de I01 y de 30 días para evaluar un modelo de T04. Un desacuerdo entre los dueños sube por **escalamiento** (*escalation*) a D04. La relación con G03 (capacidad) no está en el registro: se anota como servicio y se propone formalizarla en la [revisión transversal](https://aaramirez.github.io/telco-red-de-sistemas/53-la-revision-transversal.html).

## Recursos

Los recursos de I06 son pocos y de tres clases. **Demanda y capacidad:** Los Robles son unas 240 instalaciones en el primer año, 20 al mes, frente a 1.800 de capacidad de G03: apenas el 1,1 %: el cuello es la planta y su CAPEX, no la instalación. **Personas:** 1,05 FTE, unos US$6.300 al mes. **Herramientas:** el GIS puede ser de código abierto, el CRM y la plataforma de datos ya existen; los estudios de campo cuestan US$1.500 al mes y se cargan a campañas. I06 no abre una línea propia en el **OPEX** (*operating expenditure*, gasto operativo): sus US$7.800 al mes quedan dentro de Red y transporte y de Comercial y marketing.

El **CAPEX** (*capital expenditure*, inversión) es otra cosa. Para Los Robles: 600 casas × US$240 = **US$144.000** de planta, más US$160 por cada casa que se conecta (ONT 60 + acometida 35 + mano de obra 65); con 360 clientes son US$57.600, para un total de **US$201.600**. Los US$220 por alta del [capítulo 18](https://aaramirez.github.io/telco-red-de-sistemas/18-s00-generacion-de-valor.html) son más porque, en una zona nueva, incluyen los materiales de la caja NAP (*Network Access Point*, la caja de calle de la que sale la fibra a cada casa) y su conectorización, que en Los Robles ya están en la obra de planta (US$144.000). La contribución a régimen es de 360 × US$22 = **US$7.920 al mes**. El OPEX de la zona está incluido en el costo variable de US$14,52 por cliente.

### Práctica (en la terminal): Calcula si una zona se recupera en 48 meses

Vas a correr un script corto de Python (solo biblioteca estándar, sin instalar nada) que calcula la recuperación de tres zonas y comprueba la regla de decisión. Guarda el script como `zona.py`.

```
ARPU = 42.0              # US$ al mes con impuesto
IMPUESTO = 1.15
COSTO_VARIABLE = 14.52   # US$ por cliente al mes
CONEXION = 160           # US$ por casa conectada
OBRA = 9                 # meses de obra sin ingresos
UMBRAL = 48              # meses

def recuperacion(casas, costo_casa, pen3, arpu=ARPU):
    pen1 = pen3 * 40 / 60          # al año 1, dos tercios de la meta
    contribucion = arpu / IMPUESTO - COSTO_VARIABLE
    acumulado = -casas * costo_casa
    antes = 0
    for mes in range(1, 241):
        k = mes - OBRA
        if k <= 0:
            pen = 0
        elif k <= 12:
            pen = pen1 * k / 12
        elif k <= 36:
            pen = pen1 + (pen3 - pen1) * (k - 12) / 24
        else:
            pen = pen3
        clientes = casas * pen
        acumulado -= (clientes - antes) * CONEXION
        antes = clientes
        acumulado += clientes * contribucion
        if acumulado >= 0:
            return mes
    return None

# nombre, casas, costo por casa pasada (US$), hogares únicos con demanda comprobada
zonas = [("Los Robles", 600, 240, 192), ("Villa Sol", 420, 330, 41), ("El Mirador", 360, 360, 18)]
for nombre, casas, costo, demanda in zonas:
    print(nombre)
    for pen in (0.4, 0.5, 0.6, 0.7):
        m = recuperacion(casas, costo, pen)
        print(f"  penetración al tercer año {pen:.0%}: recuperación en {m} meses")
    m60 = recuperacion(casas, costo, 0.6)
    pct = demanda / casas
    pasa = pct >= 0.30 and m60 is not None and m60 <= UMBRAL
    print(f"  demanda comprobada {pct:.1%}, recuperación con 60 %: {m60} meses -> {'PASA' if pasa else 'NO PASA'} la regla")
```

```
# Windows
python zona.py

# macOS y Linux
python3 zona.py
```

1. Corre el script y anota para cada zona en qué penetración empieza a pasar el umbral de 48 meses.
2. Cambia `ARPU` a 46 y mira si Villa Sol pasa. Después baja el costo por casa pasada de Villa Sol a 250 en la lista `zonas`.
3. Cambia `OBRA` a 12 y observa cuánto empeora Los Robles un retraso de tres meses.

**Qué observar:** Los Robles recupera en 46 meses con 60 % de penetración y pasa la regla; con 50 % ya no. Villa Sol y El Mirador no pasan ni siquiera con 70 % (50 y 52 meses): su problema es el costo por casa pasada y la poca demanda, no la penetración.

## Decisiones y autonomía

La **matriz de decisiones** (`DECISIONS.md`) dice quién decide qué. El caso usa cuatro niveles: **1 automático** (un agente o una regla actúa y deja registro), **2 operativo** (un operador humano decide), **3 dueño** (decide Samuel) y **4 gobierno** (sube a D02, D03, D04 o D01 según el tipo de decisión).

| Decisión | Nivel | Quién | Límite |
|---|---|---|---|
| Actualizar el conteo de demanda y la cobertura | 1 | `ag-i06-observador` | Solo lectura; no cambia registros |
| Depurar duplicados y marcar casas fuera del polígono | 2 | Analista de datos que T01 asigna | Con una lista de reglas fija |
| Abrir una preventa en una zona | 3 | Samuel Ponce | Solo si pasa 30 % de demanda y retorno de 48 meses o menos |
| Aprobar un estudio de factibilidad detallado | 3 | Samuel Ponce | Costo de hasta US$4.000 |
| Pedir CAPEX para una zona | 4 | D03 (Amalia Cortés, comité de recursos) | Zona con retorno de 48 meses o menos |
| Cambiar la regla de 30 % y 48 meses | 4 | D02 | Nunca la cambia I06 sola |
| Resolver un conflicto de capacidad con G03 | 4 | D04 (Osvaldo Reyes) | Reunión de los lunes a las 9:00 |

Tres decisiones ya están tomadas. **`DEC-I06-001`** (martes 12 de octubre de 2027): una zona no se construye sin 30 % de demanda comprobada ni retorno de 48 meses o menos. **`DEC-I06-002`** (martes 9 de noviembre): Los Robles pasa a estudio de factibilidad detallado, no a obra; la solicitud de CAPEX va a D03 en el primer trimestre de 2028. **`DEC-I06-003`** (martes 14 de diciembre): Villa Sol y El Mirador se revisan cuando la ocupación llegue al 50 %. Un agente nunca decide algo irreversible: obra, CAPEX y devolución de reservas las firma una persona.

## Observabilidad

La **observabilidad** (*observability*) dice si el sistema se puede ver y controlar. Un **indicador adelantado** (*leading indicator*) avisa antes; uno **rezagado** (*lagging indicator*) confirma después. El diccionario de I06 mezcla los dos:

| Indicador | Tipo | Fórmula | Fuente | Latencia |
|---|---|---|---|---|
| `KPI.I06.HOGARES_DEMANDA_VIABLE` | Resultado | Hogares únicos con demanda comprobada en zonas con retorno de 48 meses o menos | CRM y hoja de retorno | Mensual |
| `KPI.I06.DEMANDA_UNICA_PCT` | Adelantado | Hogares únicos ÷ casas de la zona | CRM y GIS | Semanal |
| `KPI.I06.RECUPERACION_MESES` | Adelantado | Meses para recuperar el CAPEX con la penetración esperada | Hoja de retorno | Por zona |
| `KPI.I06.COSTO_CASA_PASADA` | Capacidad | CAPEX de planta ÷ casas pasadas | T07 y **ERP** (*Enterprise Resource Planning*, planificación de recursos empresariales) | Por obra |
| `KPI.I06.OCUPACION_BARRIO` | Adelantado | Casas habitadas ÷ casas del barrio | Visita de campo | Trimestral |
| `KPI.I06.CAPEX_VS_PRESUPUESTO` | Límite | CAPEX ejecutado ÷ CAPEX aprobado | ERP | Mensual |

Cada alerta termina en una decisión. **Alerta 1:** una zona sube del 30 % de demanda, y se abre una preventa o se pide la factibilidad. **Alerta 2:** el costo cotizado por casa pasada sube más del 10 %, y se recalcula el retorno antes de seguir. **Alerta 3:** la ocupación de Villa Sol o El Mirador llega al 50 %, y se revisan las dos zonas. Un indicador sin dato nuevo es **desconocido**, no verde.

La **cadencia** es semanal para la demanda por zona, mensual para el cierre (día 8 hábil) y el comité (segundo martes), y trimestral para la cartera.

## Evaluación

**Evaluar** es probar que una intervención produjo el efecto, no solo que pasó algo después. La pregunta de I06 es si la demanda comprobada de hoy se convierte en clientes activos. El contrafactual (qué habría pasado sin la intervención) es difícil: nadie construye una zona dos veces. Por eso hay dos fuentes.

La primera es **hacia atrás**: Las Acacias es un caso que ya ocurrió. Tiene 512 casas, un 40 % de penetración el primer año (unas 205 **ONT**, *Optical Network Terminal*: el equipo de fibra que queda en cada casa) y se espera el 60 % al tercero. Es la base de los supuestos, pero no los prueba para Los Robles. La segunda es **hacia adelante**: la preventa con reserva reembolsable. Si el 80 % de la demanda comprobada se activa (supuesto), los 192 hogares darían 154 clientes al abrir, contra los 240 que el modelo espera al final del primer año. Los 86 restantes deben salir de la venta de I01: una brecha que se mide, no que se supone.

Los límites se evalúan junto con la meta: una zona que pasa la regla pero supera el CAPEX en más del 10 % no es un éxito. Escalar, pivotar o detener se decide con un umbral fijado de antemano; «no construir Villa Sol» también es evidencia.

## Aprendizaje y gobierno

El **aprendizaje** cambia algo: una regla, un modelo, un supuesto. Estos son los primeros aprendizajes de I06: **`APR-I06-001`**, la depuración de demanda cambia más el resultado que la captura (de 38 % bruto a 32 % único en Los Robles); **`APR-I06-002`**, el costo por casa pasada pesa más en el retorno que el ARPU; y **`APR-I06-003`**, la ocupación de un barrio nuevo es una variable que el modelo no tenía. I06 comparte cada aprendizaje con [T08](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html) (el registro no trae esa relación; se anota para la revisión transversal) y D05 decide cada año si I06 se fusiona con la planificación de red o sigue separado.

El **gobierno** del sistema es la regla del cambio: la regla de 30 % y 48 meses solo la cambia D02 con evidencia; el modelo de retorno se versiona (`modelo-retorno v1`, hoy una hoja de cálculo) y todo cambio de supuesto se registra con fecha y razón; la revisión de la cartera es trimestral; una zona descartada se archiva con su razón. Si I06 alcanzara su meta, pasaría a modo mantenimiento y no se eliminaría.

## Cómo se implementa, paso a paso

Las **ocho etapas** del método (definir, modelar, diseñar, instrumentar, implementar, validar, operar y evolucionar) son la misma lista para los 35 sistemas; el [capítulo 10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) las explica. Esta es la versión de I06, con lo que se hace, quién, cuánto tarda y el criterio que cierra cada una:

| Etapa | Qué se hace | Quién | Plazo | Criterio de cierre | A dic. 2027 |
|---|---|---|---|---|---|
| 1 Definir | Nombrar dueño, fijar línea base, redactar el contrato | Samuel Ponce, Alberto Lugo, Alicia Ferrán | 6 semanas | Contrato con línea base, fuente, límites y dueño | Cerrada |
| 2 Modelar | Depurar la demanda, escribir el modelo causal, calcular el retorno, fijar la regla | Samuel Ponce y el analista de datos que T01 asigna | 8 semanas | Causas con signo, rezago y evidencia | Cerrada |
| 3 Diseñar | Intervenciones, roles, contratos de interfaz, solicitud de CAPEX | Samuel Ponce con G01, T04, I01 y D03 | 7 semanas y, para el CAPEX, 1 trimestre | Modelo operativo y contratos aprobados | En curso |
| 4 Instrumentar | Mapa de demanda automático, agente en modo sombra, alertas | Lorenzo Gil, Iván Carrasco | 9 semanas | Indicadores calculados solos y alertas con decisión | Pendiente |
| 5 Implementar | Preventa con reserva, entrega a I01, forma de detener una obra | Samuel Ponce y Octavio Montalbán | 11 semanas | Piloto con procedimientos y reversión | Pendiente |
| 6 Validar | Penetración real contra prevista y límites | Evaluador y el analista de datos que T01 asigna | 12 meses | Efecto probado y límites cumplidos | Pendiente |
| 7 Operar | Cadencia semanal y mensual; zonas con su razón | Samuel Ponce | Continuo | Excepciones con decisión registrada | Pendiente |
| 8 Evolucionar | Ajustar regla y modelo; revisar con D05 | Samuel Ponce, D05 | Trimestral | Cambios verificados y versionados | Pendiente |

**Estado en diciembre de 2027:** I06 cerró la **etapa 2** («resultado comprendido»). Empezó en la ola 3 (agosto a octubre de 2027) y primero necesitaba una demanda depurada y una regla de decisión. No hay obra, ni CAPEX aprobado, ni contrato de interfaz firmado; lo que falta de la etapa 3 lo muestra la lista de abajo.

> **Laboratorio interactivo: La lista de implantación de I06**
>
> Marca los pasos cumplidos de cada etapa y mira en qué etapa está I06, qué falta y quién debe hacerlo. Parte del escenario de diciembre de 2027 y después marca los pasos que faltan de la etapa 3 para ver qué cambia.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/27-i06-desarrollo-de-mercados.html#27-lab-3

## La tecnología que lo sostiene

Cada pieza de I06 vive en un sistema de software concreto. El **GIS** (*Geographic Information System*) guarda los polígonos de las zonas y la planta. El **CRM** guarda la lista de espera, la preventa y las reservas. El **OSS** (sistemas de soporte de operaciones) lleva el inventario de red y los puertos libres. El ERP lleva el CAPEX ejecutado y el presupuesto, y la **plataforma de datos** une todo para calcular la demanda única. El **registro ESM** (*Enterprise System Management*, gestión de sistemas empresariales) guarda el expediente y las decisiones.

Como **ejemplos del mercado, a diciembre de 2026**, no como recomendación: para el GIS existe [QGIS](https://qgis.org/), de código abierto; para el CRM, Salesforce, Microsoft Dynamics 365 o HubSpot; para la plataforma de datos, dbt, Apache Airflow o PostgreSQL; para el ERP, SAP S/4HANA, Oracle NetSuite u Odoo. El [capítulo 55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html) es el dueño de la lista completa.

> **En Fibra Ejemplo.** Un operador de fibra de la región abrió un barrio con mil casas porque la lista de espera tenía mil nombres. A los dos años tenía 180 clientes: la lista era de gente que quería el servicio *si era gratis y ya*. Después puso una reserva reembolsable y aprobó zonas con 30 % de reservas; la lista bajó a un tercio y quienes quedaban eran clientes.

> **En la práctica.** **Qué va al comité.** Para una zona, tres páginas: la demanda única con su depuración, el retorno con su sensibilidad (46, 50 y 56 meses) y la solicitud de CAPEX con su plan de reversión. Si falta una, la zona no se vota.

## Traspaso

El **traspaso** es lo que I06 le deja a quien lo recibe. **Decisiones tomadas:** `DEC-I06-001` (la regla), `DEC-I06-002` (Los Robles a factibilidad detallada) y `DEC-I06-003` (Villa Sol y El Mirador esperan). **Pendientes:** la solicitud de CAPEX de Los Robles a D03 en el primer trimestre de 2028; la meta de dos zonas, que se aprueba al cerrar la etapa 3; los contratos `CI-R044` y `CI-R009`; el modelo de retorno versionado. **Supuestos:** penetración del 40 % el primer año y 60 % al tercero (de Las Acacias, no probados en Los Robles); activación del 80 % de la preventa; costo variable de US$14,52 por cliente y por mes; obra de nueve meses. **Solicitudes a otros sistemas:** a G03, calendario de capacidad para Los Robles; a T07, cotización de planta de las tres zonas; a T01, depuración automática de demanda; a D03, la ventana del primer trimestre. El expediente se descarga en Markdown.

La idea clave: **I06 decide dónde crece la red con demanda comprobada y retorno calculado, y no cuenta ningún mercado como ingreso hasta que el servicio está activo.**

### Pruébate

- **¿Cuántos hogares únicos tiene Los Robles en diciembre de 2027 y por qué no son 231?**
  Respuesta: 192, el 32 % de 600 casas. De los 231 registros se quitaron 27 duplicados (casas en lista de espera y en preventa a la vez) y 12 casas fuera del polígono.
- **¿Por qué Los Robles pasa la regla y Villa Sol no?**
  Respuesta: Los Robles tiene 32 % de demanda comprobada y recupera en 46 meses con 60 % de penetración. Villa Sol tiene 9,8 % y recupera en 53 meses, porque su costo por casa pasada es mayor y su ocupación aún es baja.
- **Una zona tiene un potencial de US$25.200 al mes. ¿Cuánto cuenta como ingreso y cuándo?**
  Respuesta: Nada hasta que la red esté construida y los clientes activos. A régimen, al tercer año, con 60 % de penetración, son US$15.120 al mes, y ese ingreso se cuenta en I01.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es el valor actual neto y en qué se diferencia del plazo de recuperación que usa I06?
   Pista: busca «valor actual neto frente a periodo de recuperación».
2. ¿Qué es la **tasa interna de retorno** y cuándo conviene más que el plazo de recuperación?
   Pista: busca «TIR de un proyecto».
3. ¿Qué es la penetración de mercado y cómo se mide?
   Pista: busca «penetración de mercado».

### Para saber más

- [QGIS](https://qgis.org/) · sistema de información geográfica de código abierto
- [FTTH Council Europe](https://www.ftthcouncil.eu/) · asociación del sector de fibra hasta el hogar
- [Valor actual neto](https://es.wikipedia.org/wiki/Valor_actual_neto) · artículo
- [Gestión por resultados con IA: beneficios comprobados](https://aaramirez.github.io/gestion-por-resultados/12-beneficios-comprobados.html) · curso
