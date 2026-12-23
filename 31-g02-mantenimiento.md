---
titulo: "G02 Mantenimiento: arreglar una vez, no cuatro"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 31 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/31-g02-mantenimiento.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# G02 Mantenimiento: arreglar una vez, no cuatro

*El viernes 8 de octubre de 2027 a las 16:00, Rosario Pinto, la planificadora de mantenimiento de Fibra Ejemplo, envía la primera lista semanal a Víctor Montoya: 61 activos de la red que fallaron dos o más veces en 30 días, cada uno con la causa que se sospecha y la cuadrilla que lo va a arreglar. El lunes a las 8:00 el NOC (*Network Operations Center*, centro de operaciones de red) la cruzará con la lista de clientes con fallas recurrentes. Este capítulo es el expediente de G02, el sistema que mantiene la planta y los equipos al menor costo sostenible: su resultado, su modelo causal, sus intervenciones, sus roles, sus contratos con los vecinos y el camino de ocho etapas que a diciembre de 2027 lo dejó observable pero todavía sin efecto probado. Harás dos laboratorios (preventivo contra correctivo, y el repuesto que no está en la bodega), la lista de implantación y una práctica en Python.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/31-g02-mantenimiento.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El viernes 8 de octubre de 2027, a las 16:00, **Rosario Pinto** aprieta «enviar». Es la planificadora de mantenimiento de **Fibra Ejemplo** (el operador ficticio de fibra óptica de este caso: unos 100.000 clientes en tres ciudades al empezar 2027; la historia y todas las cifras son **ilustrativas**). El correo lleva 61 activos de la red (cajas NAP, *Network Access Point*, la caja de la calle donde se reparte la fibra a las casas; puertos, tarjetas, fuentes) que fallaron dos o más veces en 30 días, con la causa que se sospecha y la cuadrilla que los va a arreglar. Es la primera vez que **Víctor Montoya**, el gerente de operaciones de red, la recibe sin pedirla: el lunes su NOC la cruzará con los clientes que sufrieron tres o más fallas, y donde coincidan habrá un cliente a punto de irse y una causa que se puede quitar.

Hasta julio, mantenimiento cerraba 1.200 correctivas al mes, pero casi una de cada tres repetía una falla ya «arreglada». Este es el expediente de **G02 Mantenimiento**. Sigue la anatomía común de los 35 sistemas (la ficha de 12 componentes y los 13 documentos del [capítulo 9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html); cómo leerlo, en el [capítulo 17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html)). **Es una propuesta de diseño, no una norma:** la ficha, los documentos y las etapas son convenciones de este caso.

## La idea con una analogía, y qué no es este sistema

> **Imagínalo así.** Piensa en el mecánico de confianza de tu taxi. Un mal taller cambia la bombilla fundida y te cobra cada vez que se funde. Un buen taller se pregunta por qué se funde (un cable pelado, una humedad) y cambia la causa una vez. Además, no espera a que el taxi se quede parado en la avenida: revisa los frenos antes del viaje largo y guarda en el garaje las dos piezas que, si faltan, dejan el taxi parado diez días. Y nunca dice «este mes gastamos poco» porque dejó sin arreglar el ruido del motor.

G02 es ese buen taller para la red de Fibra Ejemplo. Su propósito: **mantener los activos fiables al menor costo sostenible**. Lo que importa no son las órdenes cerradas, sino los activos que dejan de fallar. Una **actividad** (*activity*) es lo que se hace (reparar una caja NAP); un **entregable** (*output*), lo que se produce (la orden cerrada); un **resultado** (*outcome*), el cambio que importa (que esa caja no vuelva a fallar en 30 días y el cliente no lo note). G02 se gestiona por lo tercero.

Qué **no** es G02, según la prueba del [capítulo 6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html):

- **No es el departamento de mantenimiento.** Es un **sistema orientado a resultados** (*outcome-oriented system*): resultado propio, dueño y ciclo cerrado de medir, decidir, intervenir y aprender. Germán Rojo sigue siendo jefe de su equipo; además es el dueño del sistema, que cruza a gente de G01, G07 y T01.
- **No es un software.** El sistema de gestión del mantenimiento (CMMS, *Computerized Maintenance Management System*) es una herramienta de G02, no G02.
- **No es G01 ni G03.** G01 opera la red hoy (alarmas, incidentes, NOC); G02 mantiene lo que la red *es*, para que mañana falle menos. Las visitas por un problema dentro de la casa del cliente son de G03 y G04.

## Ficha ejecutiva: lo esencial en una hoja

La **ficha ejecutiva** (`FAS_EXEC.md`) resume el expediente en una página. Datos de G02 a diciembre de 2027:

| Campo | Contenido |
|---|---|
| Resultado | Reincidencia de fallas a 30 días (`KPI.G02.REINCIDENCIA_30D`; **KPI**, *Key Performance Indicator*, indicador clave de desempeño) |
| Dueño | Germán Rojo, jefe de mantenimiento |
| Línea base (dic. 2026) | 1.200 correctivas, 372 repetidas (31 %); MTTR (*Mean Time To Repair*, tiempo medio de reparación) 6,5 horas; línea de US$200.000 al mes |
| Situación (dic. 2027) | 1.380 correctivas, 400 repetidas (29 %); línea de US$215.000, sin ahorro verificado (US$1,86 por cliente) |
| Brecha | 14 puntos porcentuales (pp) contra la meta del contrato (15 %); sin efecto probado todavía |
| Decisión pendiente | `DEC-G02-003`: cuatro tarjetas de OLT (*Optical Line Terminal*, el equipo de la central que atiende los puertos de fibra) de repuesto (**CAPEX**, *capital expenditure*, inversión: US$34.000), que decide D03 |
| Etapa cerrada | 4 de 8: observable (ola 3, agosto a octubre de 2027) |
| Próximo criterio | Piloto de causa raíz en la central Sur: reincidencia al menos 8 pp menor que en la de comparación |

La brecha dice algo incómodo: el sistema se **construyó** en 2027, pero todavía no **mejoró** el resultado. Es lo esperable en la etapa 4: el problema ya se *ve* día a día, pero aún no se lo ha tocado.

## Identidad y límites: qué queda dentro, qué fuera y quiénes son los vecinos

**Dentro de G02:** el mantenimiento correctivo y preventivo de la planta externa (cajas NAP, cables de distribución, armarios, empalmes), de los equipos activos (OLT, tarjetas, agregación, fuentes y baterías de las centrales) y de la energía de respaldo; el análisis de causa raíz de las fallas que se repiten; el plan de repuestos críticos; el costo de todo eso (la línea de US$200.000 al mes: repuestos y materiales 70, cuadrillas de reparación y planta externa 80, soporte de fabricantes y licencias de equipos 50).

**Fuera:** operar la red y atender los incidentes mayores (G01); instalar y activar clientes (G03, [capítulo 32](https://aaramirez.github.io/telco-red-de-sistemas/32-g03-instalaciones.html)); comprar (G07 compra, G02 define qué hace falta); mantener el inventario de activos (T07, G02 lo consume); las fallas dentro de la casa del cliente y el Wi-Fi (G04 y las visitas de G03).

La figura 1 muestra al sistema con sus vecinos. Recibe dos habilitaciones, `R028` (materiales y repuestos, de G07) y `R050` (inventario de activos, de T07), y entrega dos contribuciones operativas: `R015` (confiabilidad de activos, a G01) y `R021` (costos de mantenimiento, a S03).

*Diagrama: **Los vecinos de G02.** Al centro, el sistema y su resultado. A la izquierda lo que recibe, en rojo porque son habilitaciones: los repuestos de G07 (`R028`) y el inventario de activos de T07 (`R050`). A la derecha lo que entrega, en verde porque son contribuciones operativas: la confiabilidad de activos que usa G01 (`R015`) y los costos de mantenimiento que consolida S03 (`R021`). Cada flecha lleva su identificador de relación; el color es el del tipo de relación.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/31-g02-mantenimiento.html#31-diagrama-1))

## Contrato de resultados: la reincidencia a 30 días, con sus límites

El **contrato de resultados** (*outcome contract*, `OUTCOMES.md`) fija qué se logra, cómo se verifica y qué no se puede degradar (la mecánica general, en «[Gestión por resultados con IA](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html)»). Este es `CR-G02 v1`, aprobado por Alicia Ferrán (D02) en agosto de 2027, tras `DEC-G02-001`:

| Campo | Contenido |
|---|---|
| Fórmula | Correctivas que repiten una falla del mismo activo en los 30 días anteriores ÷ correctivas del mes |
| Universo y fuente | Fallas de planta y equipos con activo identificado, sin las visitas dentro de la casa; órdenes del OSS (*Operations Support System*, sistema de soporte a las operaciones) conciliadas con el inventario de T07; cierre el día 8 hábil |
| **Línea base** (*baseline*) | Diciembre de 2026: 372 ÷ 1.200 = **31 %** |
| **Meta** (*target*) | **15 %** (207 repetidas con 1.380 correctivas), sostenida seis meses |
| Umbrales | Verde hasta 18 %; ámbar de 18 a 25 %; rojo por encima (hoy: 29 %, rojo) |
| Relacionados | MTTR de 6,5 a 5,0 horas; costo por cliente US$2,00 (dic. 2026) y US$1,86 (dic. 2027: 215.000 ÷ 115.376) |

¿Por qué la reincidencia y no el costo? Porque con «bajar el gasto» la manera más barata de cumplir un mes sería dejar de arreglar. La **ley de Goodhart** (cuando una medida se vuelve meta, deja de ser buena medida; Charles Goodhart, 1975, en la formulación de Marilyn Strathern, 1997; [resumen](https://en.wikipedia.org/wiki/Goodhart%27s_law)) describe eso. Por eso el resultado es lo que el cliente notaría, y el costo entra como indicador relacionado, con **límites** (*guardrails*) que impiden maquillarlo:

1. **Deuda de fallas:** las correctivas abiertas hace más de 7 días no pasan del 5 % (hoy 4 %). Es el límite contra «diferir fallas para maquillar el costo del mes».
2. **Disponibilidad de G01:** no baja de 99,93 % (el piso del contrato de G01) por una decisión de mantenimiento ([capítulo 30](https://aaramirez.github.io/telco-red-de-sistemas/30-g01-operacion-de-red.html)).
3. **Repuestos críticos:** al menos dos tarjetas de OLT en bodega (hoy una: límite incumplido, ver `DEC-G02-003`).
4. **Seguridad:** cero trabajos en altura, en postes o en energía sin permiso.

La meta de 15 % **no estaba** entre las tres de la dirección: la propone G02 y la aprobó D02. En el mes de la línea base, las 372 repetidas costaron unos US$55.100 (372 × US$148,15), el 27,6 % de la línea.

## Modelo causal: qué hace que una falla vuelva

El **modelo causal** (*causal model*, `CAUSAL_MODEL.md`) explica qué mueve el resultado y con qué rezago. Es un conjunto de hipótesis, no un hecho: el piloto las prueba. Los factores son seis: la edad y condición del activo, el clima y las obras de terceros, el plan preventivo, la calidad de la reparación, los repuestos y la criticidad.

*Diagrama: **El modelo causal de G02.** Seis factores a la izquierda, dos intermedios y el resultado a la derecha. Cada flecha lleva su signo (verde sube el resultado, rojo lo baja) y su rezago. Contorno sólido: control directo de G02; discontinuo: influenciable; tenue: externo. La reincidencia sube con las fallas del mes y con el tiempo de reparación; baja con la calidad de la reparación; el plan preventivo actúa de forma indirecta, bajando las fallas con dos o tres meses de rezago.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/31-g02-mantenimiento.html#31-diagrama-2))

La evidencia es desigual. **Alta:** el clima (las cajas con humedad fallan en lluvias) y los repuestos (la caída de la tarjeta 5 de la `OLT-NORTE-1`, 340 minutos y unos 410 servicios, `PS-3108`). **Media:** la edad (hay año de instalación del 91 % de los activos) y la calidad de la reparación (conectores sucios o mal empalmados repiten; el caso de Hugo, [capítulo 32](https://aaramirez.github.io/telco-red-de-sistemas/32-g03-instalaciones.html)). **Baja:** el efecto del plan preventivo, que en Fibra Ejemplo nunca se midió.

**Lo que no se sabe:** cuánto de las 372 repetidas es una causa no resuelta y cuánto es mala suerte (dos fallas independientes en la misma caja). No se atribuye ningún porcentaje: es la primera pregunta del piloto. **Cuello de botella:** las 5.000 horas de técnico al mes (31 técnicos: 18 propios y 13 de Cuadrillas del Valle). Con 1.200 correctivas de 3,5 horas y 150 preventivas de 2 horas se usan 4.500, el 90 %; con la cola así, un incidente mayor deja la planificación en el suelo.

## Intervenciones y modo de operación: cuatro palancas

Una **palanca** (*lever*) es lo que G02 puede mover; una **intervención** (*intervention*) es la acción concreta que la mueve, con su disparador, costo, efecto esperado y manera de revertirla:

| ID | Qué se hace (disparador) | Costo | Efecto esperado | Reversión |
|---|---|---|---|---|
| `INT-G02-01` Plan preventivo por criticidad | De 150 a 250 preventivas al mes, primero los activos críticos (calendario y estado del activo) | +US$12.000 al mes, compensados con unas 85 correctivas menos | Correctivas de 1.200 a unas 1.115 en tres meses; reincidencia −3,6 pp | Si en tres meses no bajan al menos 40, volver a 150 |
| `INT-G02-02` Causa raíz de reincidentes | Proponer la causa, repararla de raíz y verificar a los 30 días (activo con 2 o más fallas en 30 días) | US$9.000 al mes, del programa de US$60.000 | Reincidencia de 31 % a unos 18 % a los seis meses de operar | Si más del 30 % de las causas se refutan a los 30 días, volver a la reparación simple |
| `INT-G02-03` Cuadrillas por criticidad | Reparaciones críticas primero (orden o incidente nuevo) | Neutro | MTTR de 6,5 a 5,0 horas | Volver al orden de llegada |
| `INT-G02-04` Repuestos mínimos | Mínimo y máximo por pieza con G07, más la tarjeta de OLT (stock bajo el mínimo) | CAPEX US$34.000 (cuatro tarjetas de US$8.500) | Evitar caídas de 12 días | Liberar el stock si el mínimo no se usa en un año |

Cada una se mide contra la **alternativa de no actuar**: lo que pasa hoy (31 % y una tarjeta de repuesto). En modo de alerta (incidente mayor de G01, activo con tres fallas, tarjeta sin repuesto) la prioridad cambia. La regla escrita (`DEC-G02-002`, martes 12 de octubre de 2027): **el incidente mayor pasa antes que el preventivo**, y si dos sistemas se disputan la misma cuadrilla, resuelve D04 en su reunión de los lunes a las 9:00 ([capítulo 51](https://aaramirez.github.io/telco-red-de-sistemas/51-d04-coordinacion-y-conflictos.html)).

La figura 3 muestra el flujo de la causa raíz, de la falla repetida a la lista semanal que recibe G01.

*Diagrama: **El flujo de la causa raíz.** Siete pasos, de izquierda a derecha en la fila de arriba y de derecha a izquierda en la de abajo. Azul: se detecta y se marca (agentes en modo recomendación). Rojo: se propone la causa (la parte que más se equivoca). Verde: se hace el trabajo, que es de personas. Negro: se entrega y se aprende. Si en el paso 6 el activo repite, la causa se declara mal propuesta y se vuelve al paso 3.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/31-g02-mantenimiento.html#31-diagrama-3))

El **primer laboratorio** deja mover el presupuesto entre preventivo y correctivo y ver qué significa «maquillar el mes».

> **Laboratorio interactivo: Preventivo o correctivo**
>
> Mueve las órdenes preventivas al mes y mira las correctivas, la reincidencia, el MTTR y el costo del mes; el costo total suma las bajas que dejan las fallas repetidas (cada baja vale US$504 de ingreso anual). Luego sube «fallas diferidas» al 25 % («Maquillar el mes») y compara: ¿el costo del mes baja? ¿Qué le pasa a la reincidencia, al MTTR y a las bajas? Finalmente busca con el deslizador el número de preventivas que minimiza el costo total y compáralo con las 250 que propone `INT-G02-01`.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/31-g02-mantenimiento.html#31-lab-1

Con 250 preventivas el gasto casi no cambia (US$199.000), pero las correctivas bajan a unas 1.115, la reincidencia a 27 % y el costo total, con las bajas, de unos US$290.000 a unos US$274.000. Diferir el 25 % baja el costo del mes a unos US$154.000 y el MTTR a 4,6 horas, pero la reincidencia pasa de 40 % y se acumulan 900 fallas pendientes en tres meses: la cifra bonita se paga después.

## Capacidades: lo que G02 sabe hacer, lo que le falta y quién se lo presta

Una **capacidad** (*capability*) es algo que el sistema debe poder hacer para que sus intervenciones funcionen. Se derivan de las intervenciones, no de los cargos:

- **Humanas:** reparar y empalmar (31 técnicos, 5.000 horas al mes, de Fibra Ejemplo y de Cuadrillas del Valle); planificar (Rosario Pinto, sin suplente formado todavía); diagnóstico de red de segundo nivel (la comunidad de red de G01; Carlos Medina la presta desde su 10 % de comunidad de red).
- **De datos:** el historial de fallas por activo. Hoy el 91 % de las órdenes trae el activo identificado; el 9 % no, y esa es una brecha que cierran T07 y T01.
- **De tecnología y agentes:** órdenes en el OSS, pero sin un lugar único para planes y repuestos (T09 y G06); dos agentes en modo sombra, a cargo de T03 (Iván Carrasco).
- **Servicio de otros sistemas:** repuestos (G07) e inventario (T07), hoy sin contrato escrito.

Pesan dos brechas: sin activo identificado no se sabe si algo se repite (**datos**), y una reparación sin causa registrada no enseña nada (**hábito**: le toma al técnico dos minutos que hoy no tiene).

## Roles: el dueño, la planificadora, los técnicos y los agentes

Un **rol** es un contrato: qué aporta, con qué autoridad y con cuánta dedicación. G02 es una pieza de la doble estructura que el [capítulo 8](https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html) explica: cada persona tiene un jefe funcional que cuida su oficio y un dueño del sistema que decide en qué contribuye.

| Rol | Quién | Dedicación | Autoridad |
|---|---|---|---|
| Dueño del resultado (*outcome owner*) | Germán Rojo, jefe de mantenimiento | 60 % | Prioridades, plan preventivo y causas aceptadas (nivel 3) |
| Planificadora | Rosario Pinto | 100 % | Cuadrillas y ventanas, dentro de la política (nivel 2) |
| Técnicos | Ernesto (propio) y los equipos de Hugo y Ramón (Cuadrillas del Valle) | 5.000 horas al mes | Cierran la orden y registran la causa real |
| Diagnóstico de red | Carlos Medina (comunidad de red de G01) | Sin dedicación propia: sale de su 10 % de comunidad de red | Valida las causas que tocan la red activa |
| Datos y evaluación | El analista que T01 asigna | 10 % | Calcula la reincidencia y evalúa el piloto |
| Agentes | `ag-g02-observador` y `ag-g02-causa-raiz` | Continuo | Marcan y proponen; nunca cierran una orden |

Carlos Medina reparte su tiempo en 60 % para G01, 30 % para I02 y 10 % para la comunidad de red; a G02 no le dedica tiempo propio: lo que aporta sale de ese 10 % de comunidad. Los agentes son **roles dentro del sistema**, nunca un sistema aparte, y sus límites los fijan personas.

## Interfaces: lo que recibe de G07 y T07, y lo que entrega a G01 y S03

Un **contrato de interfaz** (*interface contract*) dice qué se entrega entre dos sistemas, cuándo, con qué calidad y a quién se escala si falla (los tipos y colores, en el [capítulo 11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html)). Las cuatro de G02 son exactamente las del registro:

| Relación | Con quién | Tipo | Qué fluye |
|---|---|---|---|
| `R028` | G07 Abastecimiento y Proveedores → G02 | Habilitación | Materiales y repuestos |
| `R050` | T07 Gestión de Infraestructura y Activos → G02 | Habilitación | Inventario de activos |
| `R015` | G02 → G01 Operación de Red | Contribución operativa | Confiabilidad de activos |
| `R021` | G02 → S03 Eficiencia de Gastos Operativos | Contribución operativa | Costos de mantenimiento |

El más importante es `CI-R015`, el que G02 le debe a G01 (el espejo de `CI-R014`, el diagnóstico en 4 horas que G01 le debe a I02). Lo firman Germán Rojo y Víctor Montoya, v1, en octubre de 2027: **qué**, la lista semanal de activos con dos o más fallas en 30 días y su plan (causa probable, acción, cuadrilla, fecha); **cuándo**, cada viernes a las 16:00, para que G01 la cruce el lunes a las 8:00; **capacidad**, hasta 70 activos por semana (el mes de la práctica tiene 263: unos 65 por semana); **calidad**, 90 % de los activos con causa probable; **si falla**, escala a D04 el lunes.

`CI-R028` fija 48 horas para consumibles y 30 días para reponer una tarjeta de OLT (hoy, 45); `CI-R050`, a lo sumo un 2 % de activos con ubicación dudosa; `CI-R021`, el costo por orden y por sublínea el día 8 hábil.

## Recursos: demanda, capacidad y presupuesto

Los **recursos** (`RESOURCES.md`) son lo que el sistema consume. La línea de G02 son US$200.000 al mes en diciembre de 2026: repuestos y materiales 70, cuadrillas de reparación y planta externa 80, soporte de fabricantes y licencias de equipos 50 (1.350 órdenes: US$148,15 por orden). Con el crecimiento por clientes llega a **215** en diciembre de 2027: US$1,86 por cliente (215.000 ÷ 115.376), contra US$2,00. S03 no le descuenta ningún ahorro: G02 propone uno de US$5.000 al mes (un contrato de soporte renegociado y la compra consolidada de conectores), pero todavía no tiene dos facturas consecutivas y un solo dueño, que es la regla de S03, así que es **propuesto** y no se resta. La compra de conectores se declara en G07 ([capítulo 36](https://aaramirez.github.io/telco-red-de-sistemas/36-g07-abastecimiento.html)). Esa línea es **OPEX** (*operating expenditure*, gasto operativo). Las tarjetas de OLT de repuesto son CAPEX: US$8.500 cada una. No afectan el **EBITDA** (*Earnings Before Interest, Taxes, Depreciation and Amortization*, resultado antes de intereses, impuestos, depreciación y amortización), porque la depreciación se excluye de esa cuenta; sí salen de la caja.

La capacidad es la de las cuadrillas: 5.000 horas al mes, 90 % usadas. Con `INT-G02-01` se usan 4.400 horas (250 preventivas y 1.115 correctivas), el 88 %: hay margen. Lo que falta es la tarjeta de repuesto.

> **Laboratorio interactivo: El repuesto crítico**
>
> Una tarjeta de OLT falla y deja sin servicio a unos 410 clientes. Mueve cuántas tarjetas tiene Fibra Ejemplo en la bodega y cuántos días tarda en reponer una usada. Mira el costo anual esperado: lo que cuesta tener las tarjetas guardadas contra lo que cuestan las caídas cuando no hay repuesto. ¿Cuántas tarjetas minimizan el costo con los supuestos de hoy? ¿Y si la reposición tarda 90 días? Compara con la propuesta de `DEC-G02-003` (cinco tarjetas en total).
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/31-g02-mantenimiento.html#31-lab-2

Con los supuestos del caso, no tener ninguna tarjeta cuesta unos US$167.000 al año en caídas esperadas; tener una, unos US$114.000; con cinco, el mínimo, unos US$16.000. Si la reposición tarda 90 días, hacen falta seis. Cuatro tarjetas más (US$34.000, una sola vez) se pagan con dos caídas sin repuesto, que cuestan unos US$19.000 cada una y que hoy se esperan unas ocho o nueve al año.

## Decisiones y autonomía: qué decide quién

La **autonomía acotada** (*bounded autonomy*) dice qué puede hacer cada nivel sin pedir permiso (los cuatro niveles, en el [capítulo 12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html)):

| Nivel | Quién | Qué decide |
|---|---|---|
| 1 Automático | `ag-g02-observador` | Marcar un activo reincidente y avisar a la planificadora; no abre ni cierra órdenes |
| 2 Operativo | Rosario Pinto | Cuadrilla, ventana y repuesto de una orden; mover un preventivo si hay incidente mayor |
| 3 Dueño | Germán Rojo | Aceptar o refutar una causa raíz; cambiar el plan preventivo; usar al contratista fuera de ventana; hasta el techo de su línea (el CAPEX no) |
| 4 Gobierno | D03, D04, D02, D01 | CAPEX de las tarjetas (D03); cuadrillas en disputa con G01 (D04); cambiar la meta (D02); riesgo mayor (D01) |

Los agentes leen el OSS y el inventario, no ven contratos ni pagos, **nunca** cierran una orden ni cambian sus límites, y todo queda registrado. Están **prohibidas** las acciones que maquillan el resultado: marcar «sin falla» un activo sin verificarlo, mover una orden vencida de fecha sin decisión humana o reclasificar una correctiva como preventiva. Si falta el dato, el estado es «desconocido», no verde.

## Observabilidad: ver la reincidencia todos los días

La **observabilidad** (*observability*) es poder ver el estado del sistema con indicadores que llevan a una decisión. El diccionario de G02:

| Indicador | Tipo | Fórmula | Alerta y acción |
|---|---|---|---|
| `KPI.G02.REINCIDENCIA_30D` | Resultado (rezagado) | Repetidas ÷ correctivas, mes móvil; OSS y T07, diaria | Más de 25 %: revisar los activos con más repeticiones |
| `KPI.G02.ACTIVOS_2_FALLAS` | Adelantado | Activos con 2 o más fallas en 30 días; OSS, diaria | Más de 80 por semana: pedir cuadrilla a D04 |
| `KPI.G02.DEUDA_FALLAS` | Límite | Correctivas abiertas con más de 7 días ÷ correctivas; OSS, diaria | Más de 5 %: decisión del dueño ese día |
| `KPI.G02.COBERTURA_REPUESTOS` | Capacidad | Tarjetas de OLT en bodega; almacén de G07, semanal | Menos de 2: solicitud a G07 y a D03 |

Un **indicador adelantado** (*leading indicator*) avisa antes: los activos con dos fallas anticipan la reincidencia del mes. Uno **rezagado** (*lagging indicator*) confirma después. El 9 % de las órdenes sin activo se muestra como «desconocido» y se descuenta antes de calcular; nunca se cuenta como éxito.

La **práctica** siguiente calcula la reincidencia y la lista semanal con una muestra simulada de las 1.200 correctivas.

### Práctica (en la terminal): Calcular la reincidencia y la lista de CI-R015

Vas a correr un script de Python (solo la biblioteca estándar, sin instalar nada) que simula las 1.200 correctivas de un mes sobre 1.600 cajas NAP, calcula qué fracción es repetición y arma la lista de activos con dos o más fallas. Guárdalo como `reincidencia.py`.

```
import random
from collections import defaultdict

VENTANA = 30          # días: una falla es repetida si el mismo activo ya falló en los N días anteriores
CORRECTIVAS = 1200
PREVENTIVAS = 150
LINEA_MES = 200_000   # dólares al mes de la línea de mantenimiento

CENTRALES = ["CEN", "NOR", "SUR", "EST", "OES", "PUE", "LAG", "VAL"]
activos = [f"NAP-{c}-{n:03d}" for c in CENTRALES for n in range(1, 201)]   # 1.600 activos
pesos = [3 if i % 10 == 0 else 1 for i in range(len(activos))]            # un 10 % falla tres veces más
azar = random.Random(2027)
ordenes = sorted((azar.randint(1, 30), azar.choices(activos, pesos)[0]) for _ in range(CORRECTIVAS))

por_activo = defaultdict(list)
for dia, activo in ordenes:
    por_activo[activo].append(dia)

repetidas = sum(1 for dias in por_activo.values() for i in range(1, len(dias)) if dias[i] - dias[i - 1] <= VENTANA)
print(f"Correctivas: {len(ordenes)}  repetidas: {repetidas}  reincidencia: {100 * repetidas / len(ordenes):.1f} %")

lista = sorted(((len(d), a) for a, d in por_activo.items() if len(d) >= 2), reverse=True)
print(f"Activos con 2 o más fallas: {len(lista)} (la lista semanal que G02 entrega a G01)")
for n, a in lista[:3]:
    print(f"  {a}: {n} fallas")

costo_orden = LINEA_MES / (CORRECTIVAS + PREVENTIVAS)
print(f"Costo medio por orden: US${costo_orden:,.2f}")
print(f"Las {repetidas} repetidas cuestan unos US${repetidas * costo_orden:,.0f} al mes ({100 * repetidas * costo_orden / LINEA_MES:.0f} % de la línea)")
```

```
# Windows
python reincidencia.py

# macOS y Linux
python3 reincidencia.py
```

1. Corre el script. Debe imprimir `Correctivas: 1200 repetidas: 378 reincidencia: 31.5 %` y, debajo, `Activos con 2 o más fallas: 263`, con `NAP-VAL-115` (7 fallas) a la cabeza. (Python escribe el punto decimal; en el caso se escribe con coma.)
2. Cambia `VENTANA = 30` por `VENTANA = 7` y vuelve a correr: la reincidencia baja a 18.4 %. Con `VENTANA = 3` baja a 10.3 %.
3. Cambia `3 if i % 10 == 0` por `1 if i % 10 == 0` (todos los activos fallan igual) y mira cuánto baja la reincidencia y cuántos activos quedan en la lista.

**Qué observar:** la muestra da 378 repetidas, cerca de las 372 de diciembre de 2026, y cuestan unos US$56.000 al mes, el 28 % de la línea: plata que se gasta en arreglar una segunda vez. El paso 2 muestra por qué la ventana está en el contrato: sin fijarla, dos personas obtienen 31 %, 18 % o 10 % de la misma red. El paso 3, que sin los activos «difíciles» la reincidencia bajaría: por eso la causa raíz empieza por la cola de la lista.

## Evaluación: cómo se prueba que la causa raíz funcionó

La **evaluación** (`EVALUATION.md`) responde si una intervención produjo el cambio. Que la reincidencia baje no prueba nada: en diciembre de 2027 bajó dos puntos sin ninguna intervención. El piloto de `INT-G02-02` arrancó el lunes 6 de diciembre de 2027 y dura 13 semanas, hasta el domingo 5 de marzo de 2028:

- **Comparación:** la central Sur (con la causa raíz) contra la central Oeste, de tamaño y antigüedad parecidos, que sigue como hoy. Oeste es el **grupo de control** (*control group*): lo que habría pasado sin intervenir. Se compara el antes y el después en las dos («[Analítica de datos para el negocio](https://aaramirez.github.io/analitica-de-negocio/)» explica el método).
- **Tamaño:** cada central produce unas 150 correctivas al mes, 450 en las 13 semanas. Con 31 % de reincidencia el error típico de una central es 2,2 pp y el de la diferencia entre dos, 3,1 pp. Por eso la meta del piloto es una diferencia de **8 pp o más**: menos que eso no se distingue del azar.
- **Regla escrita antes:** escalar con 8 pp o más sin violar límites; pivotar entre 4 y 8 pp; detener con menos de 4 pp o con un límite violado.
- **Limitaciones:** dos centrales, sin azar y con lluvia distinta; el informe lo dirá.

La **atribución** (*attribution*) se cuida con una regla: la reducción de bajas que logre el piloto no se cuenta en G02 y en I02 a la vez; el **doble conteo** (*double counting*) lo evita S03 con un puente único ([capítulo 21](https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html)).

## Aprendizaje y gobierno: qué cambia cuando se aprende

El **aprendizaje** (`LEARNING.md`) es lo que se cambia con lo que se midió: el plan preventivo, los mínimos, la causa raíz y los agentes. Cada hallazgo queda como `APR-G02-NNN` y pasa a T08 ([capítulo 45](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html)); el primero es `APR-G02-001`: «una reparación sin la causa registrada no se puede evaluar». Con G01 hay una **retroalimentación** (*feedback*): lo que el NOC aprende de las alarmas llega a G02 como causa probable, y lo que G02 corrige reduce las alarmas, en un **ciclo cerrado** (*closed loop*) de cadencia semanal.

El **gobierno** (`GOVERNANCE.md`) fija quién cambia qué. El contrato `CR-G02` se versiona: cambiar la meta o un límite exige a D02 (v2, con fecha y razón; la v1 se conserva). Una vez al año D05 ([capítulo 52](https://aaramirez.github.io/telco-red-de-sistemas/52-d05-evaluacion-y-adaptacion.html)) revisa si G02 y T07 deben fusionarse, porque viven del mismo inventario. Y la regla de oro: un sistema que logra su meta pasa a mantenimiento, no se desmantela.

## Cómo se implementa, paso a paso: las ocho etapas

El método de ocho etapas (el [capítulo 10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) es su dueño) se aplicó a G02 así. Las cuatro primeras tomaron unas 32 semanas de trabajo parcial entre mayo y octubre de 2027: G02 es de la ola 3 y se especificó después de que I02 mostró que las fallas recurrentes eran la mayor causa de bajas.

| Etapa | Qué se hace y quién | Cuánto | Criterio que la cierra |
|---|---|---|---|
| 1 Definir | Dueño, línea base y `CR-G02 v1` (Germán Rojo, Alicia Ferrán) | 6 semanas | Contrato firmado con línea base, meta y límites |
| 2 Modelar | Clasificar correctivas, modelo causal, «activo crítico» con G01 (Rosario Pinto, Carlos Medina y el analista de T01) | 7 semanas | Hipótesis con evidencia y lo que no se sabe |
| 3 Diseñar | Intervenciones, cuatro contratos, dedicaciones y matriz de decisiones | 10 semanas | Modelo operativo y contratos aprobados |
| 4 Instrumentar | Reincidencia diaria sin manos, agente en modo sombra, alertas (T01, T03) | 9 semanas | Indicadores calculados solos, alertas probadas |
| 5 Implementar | Procedimientos, capacitar cuadrillas, piloto en la central Sur | 18 semanas | Piloto operando con reversión escrita |
| 6 Validar | Comparar contra Oeste, revisar límites, decidir | 4 semanas tras el piloto | Diferencia de 8 pp o más sin violar límites |
| 7 Operar | Cadencia diaria, semanal (`CI-R015`) y mensual | Continuo y 6 meses | Meta sostenida sin deuda de fallas |
| 8 Evolucionar | Cambiar plan, mínimos y modelo; revisar con D05 | 1 mes y anual | Mejoras versionadas |

**Estado en diciembre de 2027:** las etapas 1 a 4 están cerradas. La 5 está empezada: los procedimientos están escritos y el piloto de la central Sur arrancó el 6 de diciembre, pero falta capacitar a las cuadrillas y todavía no produce datos. Faltan la 6, la 7 y la 8; dos pasos dependen de otros: los repuestos de G07 (`DEC-G02-003`) y el 9 % de órdenes sin activo de T07.

*Diagrama: **G02 en diciembre de 2027.** Las ocho etapas del método: cuatro cerradas (verde), una en curso (naranja) y tres sin empezar (discontinuas). La barra de abajo resume el estado; el texto recuerda que una etapa se cierra solo cuando todos sus pasos están cumplidos.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/31-g02-mantenimiento.html#31-diagrama-4))

El **tercer laboratorio** es la lista de implantación: marca los pasos y mira qué etapa alcanza el sistema.

> **Laboratorio interactivo: La lista de implantación de G02**
>
> Marca los pasos cumplidos y mira en qué etapa está G02, qué falta y quién debe hacerlo. Empieza con «Diciembre de 2027» (cuatro etapas cerradas y la quinta a medias) y desmarca un paso de la etapa 3: ¿qué pasa con las etapas posteriores? Después marca solo el piloto de la etapa 5 sin las anteriores y comprueba que no adelanta al sistema.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/31-g02-mantenimiento.html#31-lab-3

## La tecnología que lo sostiene

G02 vive en sistemas de software que son herramientas del sistema y no el sistema:

- **OSS y NMS** (*Network Management System*, sistema de gestión de red): alarmas, órdenes de trabajo e historial por activo (ver «[Arquitectura de los sistemas de un telco](https://aaramirez.github.io/arquitectura-de-sistemas-telco/)»).
- **Sistema de gestión del mantenimiento (CMMS):** planes preventivos y repuestos por activo; ejemplos públicos del mercado, a diciembre de 2026: [Odoo, módulo de mantenimiento](https://odoo.com/app/maintenance) y ServiceNow.
- **Planta, inventario y OLT:** OZMap para la planta, el registro de T07 para el inventario y SmartOLT para el estado de tarjetas y puertos.
- **Almacén y compras:** el **ERP** (*Enterprise Resource Planning*, el sistema de contabilidad y compras) del operador (SAP S/4HANA, Odoo), con los mínimos de `CI-R028`.
- **Datos, tablero y agentes:** PostgreSQL, dbt y Grafana para la reincidencia diaria; LangGraph o Strands Agents para los agentes, con el registro de cada llamada.

El [capítulo 55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html) reúne la lista completa. Las ideas de fondo son antiguas: el **mantenimiento centrado en la confiabilidad** (*reliability-centered maintenance*, de la aviación civil; [resumen](https://en.wikipedia.org/wiki/Reliability-centered_maintenance)) y el **mantenimiento productivo total** (*total productive maintenance*, de la industria japonesa; [resumen](https://en.wikipedia.org/wiki/Total_productive_maintenance)). G02 toma de ambos mantener según la criticidad y buscar la causa.

## Traspaso: decisiones, pendientes y el expediente para descargar

**Decisiones tomadas:** `DEC-G02-001` (jueves 12 de agosto de 2027): medir G02 por la reincidencia a 30 días, no por costo ni por órdenes cerradas. `DEC-G02-002` (martes 12 de octubre de 2027): el incidente mayor pasa antes que el preventivo y D04 resuelve las disputas por cuadrillas. `DEC-G02-004` (lunes 6 de diciembre de 2027): piloto de causa raíz en la central Sur, con Oeste de control, 13 semanas. Y la de I02, `DEC-I02-004` (julio de 2027): priorizar el diagnóstico de fallas recurrentes con G01 y G02.

**Pendientes:** `DEC-G02-003` (propuesta del lunes 29 de noviembre de 2027): cuatro tarjetas de OLT, CAPEX US$34.000, que decide D03. Capacitar a las cuadrillas en el registro de la causa. Cerrar el 9 % de órdenes sin activo. Pasar los agentes de sombra a recomendación.

**Supuestos:** las cifras son las del caso y se ajustan con las órdenes reales cuando se conecten; los signos y rezagos del modelo causal son hipótesis hasta el piloto.

**Solicitudes a otros sistemas:** a G07, mínimos y máximos por pieza y reposición de tarjetas en 30 días (`R028`); a T07, un inventario con a lo sumo 2 % de ubicaciones dudosas (`R050`); a G01, la lista de activos críticos y los clientes con tres o más fallas cada lunes (`R015`); a G07, que la compra consolidada de conectores se declare allí, con sus dos facturas, antes de que S03 la registre como ahorro; a T03, los agentes en modo recomendación desde marzo de 2028.

**El expediente:** esta página se descarga en Markdown con el enlace «Descargar en Markdown» del pie. Es el expediente de G02, versión 1.

La idea clave: **un mantenimiento se mide por lo que deja de fallar, no por las órdenes que cierra, y por eso el costo del mes nunca puede ser la meta.**

### Pruébate

- **¿Por qué el resultado de G02 es la reincidencia a 30 días y no el costo de mantenimiento?**
  Respuesta: Porque el costo se puede bajar un mes dejando de arreglar fallas (ley de Goodhart); la reincidencia mide lo que el cliente nota, y el costo queda como indicador relacionado con límites.
- **En el laboratorio, diferir el 25 % de las correctivas baja el costo del mes y mejora el MTTR. ¿Por qué es una mala señal?**
  Respuesta: Porque se atiende menos: la reincidencia sube, se acumulan fallas pendientes y el costo se paga después, con bajas de clientes. El límite de deuda de fallas lo impide.
- **¿Qué contrato le debe G02 a G01 y qué dice?**
  Respuesta: `CI-R015`: cada viernes a las 16:00, la lista de activos con dos o más fallas en 30 días y su plan (causa probable, acción, cuadrilla, fecha), con capacidad de 70 activos por semana.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es el MTBF (tiempo medio entre fallas) y cómo se relaciona con el MTTR y la disponibilidad de un equipo?
   Pista: busca «MTBF MTTR disponibilidad fórmula».
2. ¿Qué es un análisis de modos y efectos de falla (FMEA) y para qué sirve antes de diseñar un plan preventivo?
   Pista: busca «FMEA análisis de modos y efectos de falla».
3. ¿Cómo se calcula el stock de seguridad de un repuesto cuando el tiempo de reposición es variable?
   Pista: busca «safety stock lead time variability».
4. ¿Cómo se calcula el intervalo de confianza de la diferencia entre la reincidencia de dos centrales de 450 correctivas cada una?
   Pista: busca «confidence interval difference of two proportions».

### Para saber más

- [Reliability-centered maintenance](https://en.wikipedia.org/wiki/Reliability-centered_maintenance) · artículo de referencia
- [Root cause analysis](https://en.wikipedia.org/wiki/Root_cause_analysis) · artículo de referencia
- [Goodhart's law](https://en.wikipedia.org/wiki/Goodhart%27s_law) · artículo de referencia
- [Gestión por resultados con IA: el contrato de resultados](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html) · curso
