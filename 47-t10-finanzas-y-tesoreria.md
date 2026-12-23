---
titulo: "T10 Gestión Financiera y Tesorería"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 47 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/47-t10-finanzas-y-tesoreria.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# T10 Gestión Financiera y Tesorería

*El miércoles 10 de febrero de 2027, a las 8:00, Esther Campos firma el primer cierre conciliado de Fibra Ejemplo, el de enero, en el día 8 hábil, y a las 9:00 la directora financiera publica el cierre de rentabilidad: antes el cierre salía hacia el día 15. El sistema de facturación decía que enero había facturado US$3.688.000 y el libro mayor decía US$3.663.000, y esa diferencia bruta de US$25.000 no se tapa: se explica partida por partida (14.000 de impuesto mal separado, 8.000 de notas de crédito sin registrar y 3.000 de bajas del último día). Este capítulo es el expediente de T10, el sistema que cuida que el ingreso, la factura y la caja cuenten la misma historia: su contrato con el cierre del día 8 hábil, el modelo causal de la caja, la factura de Carmen seguida del mes a la cuenta del banco, el pronóstico a trece semanas y la regla que detiene un cierre. Harás dos laboratorios, la lista de implantación y una práctica con datos del caso.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/47-t10-finanzas-y-tesoreria.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

## La idea con una analogía, y qué no es este sistema

Piensa en el cierre de la caja de una tienda al final del día. La cajera cuenta los billetes del cajón y los compara con la cinta de la registradora; si no coinciden, no se va a casa hasta saber por qué: un vuelto mal dado, una devolución sin anotar, un billete de más. No es desconfianza: una diferencia pequeña que nadie explica hoy es una diferencia grande dentro de un año. En una empresa de miles de clientes, la registradora es el sistema de facturación, el cajón es el libro contable y el banco es la prueba final.

**T10 Gestión Financiera y Tesorería** es el **sistema orientado a resultados** (*outcome-oriented system*) que hace esa conciliación todos los meses y que, además, mira hacia adelante: cuánta plata habrá en el banco dentro de tres meses. Un **resultado** (*outcome*) es un cambio verificable en el valor de la empresa; aquí es la confianza financiera: un cierre que sale a tiempo, sin correcciones, y una caja que no sorprende. Una **actividad** (*activity*) es lo que se hace para lograrlo: contabilizar, cobrar, pagar. Las actividades son medios; el sistema se gobierna por el resultado.

Tres cosas que T10 **no** es, según el criterio del [capítulo 6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html):

- **No es el departamento de finanzas.** Esther Campos dirige contabilidad, tesorería y cartera, pero el sistema también depende de quien factura, de quien atiende reclamos y de los dueños del presupuesto. El organigrama sigue igual.
- **No es un software.** El **ERP** (*Enterprise Resource Planning*, el sistema de contabilidad y compras) y el **BSS** (*Business Support System*, el sistema que factura) son herramientas. El software de un telco se cuenta en «Arquitectura de los sistemas de un telco» ([curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/)).
- **No es S01, I08 ni D03.** S01 explica el margen; I08 busca fugas de ingreso; D03 decide cuánto se asigna a cada sistema. T10 **mide** y concilia: no decide cuánto se invierte ni qué se cobra.

*Una propuesta, no una norma.* El modelo de 35 sistemas, la ficha de 12 componentes y las 8 etapas son una propuesta de este caso. Fibra Ejemplo es ficticia y su historia (enero de 2027 a marzo de 2028) es ficción: las cifras son ilustrativas.

## Ficha ejecutiva

| Campo | T10 en Fibra Ejemplo |
|---|---|
| Propósito | Que el ingreso, la factura y la caja cuenten la misma historia, y que la caja no sorprenda |
| Resultado | Cierre conciliado: libros el día 3, cierre firmado el día 8 hábil y ninguna corrección en los dos meses siguientes |
| Brecha en diciembre de 2027 | Cierre al día 8 en 11 de 11 meses, pero el error del pronóstico de caja es de 6,2 % contra una meta de 5 % o menos |
| Dueña | Esther Campos, contralora y tesorera |
| Límites | Segregación de funciones; ningún asiento hecho por un agente; caja nunca bajo el piso de liquidez propuesto (US$2,3 millones); una diferencia sin explicar de más de US$10.000 detiene el cierre |
| Decisión pendiente | `DEC-T10-005`: aprobar el piso de liquidez de US$2,3 millones, hoy una propuesta |
| Próximos criterios | El cierre de diciembre (se publica el 12 de enero de 2028); error de pronóstico de 5 % o menos; planes de pago antes del corte, con grupo de control (*control group*: clientes parecidos que no reciben el plan, para comparar) |

## Identidad y límites

T10 existe para que la contabilidad, la facturación y el banco coincidan y para que la dirección sepa cuánto efectivo tendrá. Dentro quedan la contabilidad y el **cierre mensual** (*month-end close*), la **conciliación** (*reconciliation*) del BSS contra el **libro mayor** (*general ledger*), la tesorería (pagos, cobros y el **pronóstico de caja**, *cash flow forecast*), las **cuentas por cobrar** y la cobranza (*accounts receivable*, *collections*), el control presupuestario por línea y el informe de recursos disponibles. Quedan fuera el cálculo del margen (S01), la fuga de ingreso en facturación (I08), la asignación de presupuesto (D03), el precio (I05) y la operación del ERP (G06).

El caso de frontera: una nota de crédito que atención aplicó y nadie registró. Encontrarla es de I08 si es una fuga recurrente; contabilizarla y explicarla en la conciliación es de T10.

*Diagrama: **Los vecinos de T10.** El sistema al centro y tres entregas a la derecha: conciliación financiera a I08 (R056), disponibilidad presupuestaria a D03 (R057) y medición contable a S01 (R058). Las tres flechas son naranjas: son habilitaciones, en las que T10 mide y los demás deciden con esa medida. A la izquierda no hay relaciones de entrada en el registro; I02 pide una nueva, de planes de pago antes del corte, que es una propuesta sin identificador.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/47-t10-finanzas-y-tesoreria.html#47-diagrama-1))

## Contrato de resultados

El **contrato de resultados** (*outcome contract*, `OUTCOMES.md`) fija qué se logra y dentro de qué límites; la ficha de cada indicador está en «Definir indicadores» ([la ficha técnica](https://aaramirez.github.io/definicion-de-indicadores/03-la-ficha-tecnica.html)) y el contrato mismo, en «Gestión por resultados con IA» ([capítulo 4](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html)). El de T10, `CR-T10 v1`, se firmó el 2 de febrero de 2027, antes del primer cierre.

**El indicador principal.** `KPI.T10.CIERRE_CONCILIADO`: un mes cuenta como bueno si los libros se cerraron el día 3 hábil, el cierre conciliado se firmó el día 8 hábil y no hubo ninguna corrección en los dos meses siguientes. La fuente es el calendario del cierre y el registro de asientos del ERP.

**Diferencia bruta y diferencia sin explicar.** La **bruta** es lo que dice el BSS menos lo que dice el libro mayor: US$25.000 en enero de 2027. La **sin explicar** es lo que queda después de restar las partidas que tienen causa: en enero fue 0, porque las tres partidas sumaron los US$25.000. El indicador y la regla de los US$10.000 miden la segunda; la primera muestra cuánto trabajo de explicación hubo.

La **línea base** (*baseline*) de diciembre de 2026: cierre hacia el día 15 y ocho correcciones en el año. La **meta** (*target*) es el cierre al día 8 hábil y cero correcciones. En 2027, 11 de 11 cierres (enero a noviembre) salieron a tiempo; de los nueve que ya cumplieron sus dos meses de espera (enero a septiembre), ninguno tuvo correcciones. El cierre de diciembre se publica el miércoles 12 de enero de 2028.

| Indicador | Fórmula en palabras | Base | Meta | Alerta | Diciembre de 2027 |
|---|---|---|---|---|---|
| `KPI.T10.CIERRE_CONCILIADO` | Meses con libros el día 3, cierre el día 8 y 0 correcciones | Día 15; 8 correcciones | 100 % | Un mes fuera | 11 de 11 a tiempo |
| `KPI.T10.DIFERENCIA_SIN_EXPLICAR` | Diferencia bruta (BSS menos libro mayor) menos partidas explicadas | Sin medir (el cierre del día 15 no explicaba por partidas) | ≤ US$10.000 | > US$10.000 detiene | 0 en enero (bruta de US$25.000, explicada completa); US$100 en septiembre |
| `KPI.T10.ERROR_PRONOSTICO_CAJA` | Error medio del pronóstico a 4 semanas | Sin medir; método ingenuo: 11,4 % | ≤ 5 % | > 8 % | 6,2 % |
| `KPI.T10.COBRO_EN_PLAZO` | Facturado cobrado dentro del plazo | 88,0 % | ≥ 90 % | < 87 % | 90,5 % |
| `KPI.T10.INCOBRABLES` | Cartera castigada ÷ facturado, mensual | 1,3 % (US$54.000) | ≤ 1,2 % | > 1,4 % | 1,1 % (unos US$56.000) |

Los **límites** (*guardrails*) son lo que no se puede degradar para llegar a la meta. Son cinco: la **segregación de funciones** (*segregation of duties*: quien paga no aprueba, quien contabiliza no concilia); ningún asiento lo hace un agente; el saldo de caja no baja del piso de liquidez propuesto (US$2,3 millones, un mes de gasto operativo); una diferencia sin explicar de más de US$10.000 detiene el cierre; y ninguna cobranza fuera de la escalera aprobada. Que el cierre salga el día 8 **forzando** una diferencia a cero con un ajuste sin explicación no es un éxito: es un fracaso con buen aspecto.

Los datos de la cartera, para dimensionarla: la facturación del mes es de US$4,20 millones con el impuesto del 15 %; en diciembre de 2026 las cuentas que llegan al día +15 de mora (suspensión parcial) son 3.800 al mes y las bajas por mora, 225; en diciembre de 2027, 3.100 y unas 95. La dirección no fijó una meta de cierre: el día 8 hábil es la propuesta de Esther, aprobada por D02 (`DEC-T10-001`).

## Modelo causal

El **modelo causal** (*causal model*) dice qué determina el resultado. Para el cierre hay una cadena: **cierre a tiempo = facturación completa en el ERP × conciliación sin partidas sin explicar × libros cerrados el día 3.** Para la caja, la identidad es más simple: **caja final = caja inicial + cobros − pagos − inversión.**

| Factor | Signo sobre el cierre y la caja | Rezago | Control | Evidencia |
|---|---|---|---|---|
| Facturación completa (del BSS al ERP) | + | 1 ciclo | Influenciable | El impuesto mal separado en «+ Voz» dio US$14.000 de diferencia en enero |
| Conciliación automática y calidad del asiento | + | Mismo mes | Directo | La diferencia bruta pasó de US$25.000 en enero a US$100 en septiembre; la sin explicar, de 0 a US$100 |
| Cobranza y mora | + | 1 a 2 meses | Influenciable | Un 88 % paga en plazo; el resto llega con 1 a 2 meses |
| Calendario de pagos a proveedores | + | Inmediato | Directo | 60 % del gasto en efectivo son proveedores a 30 días |
| Control presupuestario por línea | + | 1 mes | Directo | Cada línea tiene saldo y dueño |
| Inversión en altas y planta (**CAPEX**, *capital expenditure*, inversión) | − sobre la caja | Inmediato | De D03 | US$220 por alta más US$150.000 al mes de planta |

El **rezago** (*lag*) importa: una mejor cobranza hoy mejora la caja entre uno y dos meses después, y un pago adelantado la empeora en el mismo mes. Por eso el pronóstico mira trece semanas y no una.

*Diagrama: **El modelo causal de T10.** Seis causas alimentan un resultado doble: cierre conciliado y liquidez. Cinco empujan a favor (facturación completa, conciliación automática, cobranza y mora, calendario de pagos, control presupuestario) y una resta sobre la caja: la inversión en altas y planta, que decide D03. T10 mide y concilia; no decide cuánto se invierte ni qué se cobra.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/47-t10-finanzas-y-tesoreria.html#47-diagrama-2))

> **Laboratorio interactivo: Ingreso, factura y caja**
>
> Sigue la factura de Carmen del mes a la cuenta del banco. Su plan «Hogar 500 + Voz» cuesta US$52,00 con impuesto; emitida el 8 de julio de 2026, vence el 23. Mueve el día de pago entre −3 y +200 y mira cuándo se reconoce el ingreso, cuándo entra la caja y cuánto sigue en cartera. Parte de «Carmen paga el 1 de agosto (+9)» y compara con «Paga el día +20» y «No paga nunca».
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/47-t10-finanzas-y-tesoreria.html#47-lab-1

*Diagrama: **Los tres relojes de la factura de Carmen.** Una línea de tiempo con la factura emitida el 8 de julio de 2026, el vencimiento el 23 y el pago el 1 de agosto (día +9). El ingreso reconocido, US$45,22 sin impuesto, se reparte por días de servicio: US$35,01 en julio y US$10,21 en agosto. El impuesto, US$6,78, no es ingreso: se remite al cobrar. La caja recibe US$52,00 en agosto. Abajo, la escalera de cobranza: aviso en el día −3, mensaje de texto en +1, WhatsApp en +7, llamada preventiva, suspensión parcial en +15, corte total en +60 y castigo en +180.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/47-t10-finanzas-y-tesoreria.html#47-diagrama-3))

## Intervenciones y modo de operación

Cada causa prioritaria necesita una **intervención** (*intervention*): una acción con disparador, costo, efecto esperado y forma de revertirla (`OPERATING_MODEL.md`). T10 tiene cuatro, con identificadores `INT-T10-NN`.

| ID | Qué hace | Disparador | Costo | Efecto esperado | Reversión |
|---|---|---|---|---|---|
| `INT-T10-01` Conciliar | Cruzar BSS, libro mayor y banco; explicar cada partida | Día 3 hábil (libros), día 7 con S01, día 8 (firma) | Parte de seis personas de contabilidad y un agente | Diferencia bruta de US$25.000 a US$100, con cada partida explicada | Volver a conciliar a mano si el agente falla |
| `INT-T10-02` Pronosticar caja y mora | Pronóstico a trece semanas con rezagos de cobro y calendario de pagos | Cada lunes | Tres personas de tesorería y un agente | Error de 11,4 % a 6,2 % | Volver al método de repetir el último mes |
| `INT-T10-03` Controlar el presupuesto | Saldo por línea y por sistema; aviso a D03 al pasar el 100 % | Cada gasto y cada día 5 | Una persona de contabilidad | Un solo saldo vigente | Revisar la línea a mano |
| `INT-T10-04` Informar recursos | Disponibilidad presupuestaria y de caja a D03 en dos días hábiles | Cada pedido de D03 | Parte del tiempo de Esther | Decisiones de recursos con saldo real | No aplica |

La **cobranza** (*collections*) sigue una escalera con tiempos fijos: aviso en el día −3, SMS (mensaje de texto) en el +1, WhatsApp en el +7, una llamada preventiva (de Contacto Uno, el proveedor de atención) hacia el +8, suspensión parcial en el +15, corte total en el +60 y castigo en el +180. Su meta es que el cliente pague, no que llegue al corte. Los planes de pago de I02 (`INT-I02-04`, desde el día +15, 210 acuerdos con un costo de US$12 cada uno) usan esa escalera; T10 aporta la cartera y el cobro.

Un mes de cierre, día por día: el día 1 el BSS y el ERP cortan; el día 3, Sonia Arrieta cierra los libros; el día 5 llegan las aperturas de S02 y S03; el día 7, S01 cruza todo y Sonia explica cada diferencia; el día 8, Esther firma el cierre y D02 ratifica. El comité de resultados de D02 se reúne el segundo martes: cuando cae antes del día 8, trabaja con la lectura preliminar del día 5.

*Diagrama: **Los cruces de la conciliación de enero de 2027.** Tres fuentes: el BSS con US$3.688.000 de ingresos, el libro mayor con US$3.663.000 y el banco. El cruce 1, BSS contra mayor, dio US$25.000 de diferencia bruta, explicada completa antes de publicar (sin explicar: 0): US$14.000 de impuesto mal separado en los planes «+ Voz», US$8.000 de notas de crédito sin registrar y US$3.000 de cuentas dadas de baja el último día que el BSS aún facturaba. El cruce 2, mayor contra banco, no cierra a cero porque la caja no es el ingreso. El cruce 3, BSS contra cartera, deja lo por cobrar. Una diferencia sin explicar de más de US$10.000 detiene el cierre; en septiembre fue de US$100 (redondeo).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/47-t10-finanzas-y-tesoreria.html#47-diagrama-4))

> **Laboratorio interactivo: El pronóstico de caja**
>
> Mueve la cobranza y los pagos y mira la caja de los próximos tres meses. Parte del 31 de diciembre de 2026 (saldo de US$2,8 millones) con 88 % de cobro en plazo y 30 días de pago a proveedores. Baja la cobranza a 78 % y luego acorta los pagos a cero días: mira cuándo el saldo cruza el piso de US$2,3 millones y cuánto tiempo tendría T10 para avisar.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/47-t10-finanzas-y-tesoreria.html#47-lab-2

**Modo de operación.** En modo normal corren el cierre mensual y el pronóstico de los lunes. En modo **alerta** (la caja proyectada baja del piso, una diferencia pasa de US$10.000) decide Esther. En **contingencia** (el banco rechaza una nómina, un cierre se reabre) Esther coordina con Amalia Cortés y el procedimiento corre por escrito. Si dos sistemas piden el mismo presupuesto, decide D03; si chocan dos intervenciones, D04 los lunes a las 9:00.

## Capacidades

Una **capacidad** (*capability*) es algo que el sistema sabe o puede hacer, con independencia de quién lo haga. Las de T10:

| Tipo | Capacidad | Existe / falta | Quién la presta |
|---|---|---|---|
| Humana | Contabilidad y cierre | Existe: Sonia Arrieta y cinco personas | T10 |
| Humana | Tesorería y pronóstico | Existe: Rodolfo Pineda y dos personas | T10 |
| Humana | Cartera y cobranza | Existe: Gonzalo Vargas y cuatro personas | T10 |
| Datos | Libro mayor con diez líneas de **OPEX** (*operating expenditure*, gasto operativo) | Existe | T10 |
| Datos | Facturación y cobros del BSS con el impuesto separado | Corregido en febrero de 2027 | T09 y G06 |
| Tecnología | ERP, extractos bancarios y conciliación automática | Existe | G06 y T09 |
| Agentes de **IA** (*artificial intelligence*, inteligencia artificial) | `ag-t10-observador`, `ag-t10-predictor` y `ag-t10-evaluador` | Operativos desde abril de 2027 | T03 |

## Roles

La **dueña del resultado** (*outcome owner*) es **Esther Campos**, una persona. No sustituye a los gerentes funcionales. Aporta el 10 % de su tiempo a S01 y el 5 % a S03: el resto es de T10.

| Rol | Quién | Dedicación a T10 | Decide |
|---|---|---|---|
| Dueña del resultado | Esther Campos | 85 % | Firmar el cierre, reabrir un cierre, pagos de US$10.000 a US$50.000, castigar cartera |
| Jefa de contabilidad | Sonia Arrieta | 100 % (seis personas) | Cerrar los libros el día 3, asientos de ajuste |
| Jefe de tesorería | Rodolfo Pineda | 100 % (tres personas) | Pagos hasta US$10.000, el calendario de pagos |
| Analista de cartera y cobranza | Gonzalo Vargas | 100 % (cinco personas) | Planes de pago, castigos bajo el tope |
| Analista de finanzas | Mariela (S01) | 50 % a S01; apoya el cruce del día 7 | Explicar una diferencia |
| Agentes de IA | `ag-t10-observador`, `ag-t10-predictor`, `ag-t10-evaluador` | Continua | Solo el nivel 1 |

Son unas 14 personas, a US$6.000 de costo cargado cada una: US$84.000 al mes, que ya están en la línea de Administración que gobierna G08. **Mariela** tiene la doble estructura: aporta la mitad de su tiempo a S01, que decide en qué trabaja; su jefa funcional es Esther. Si chocan, decide D04.

## Interfaces

Una **interfaz** (*interface*) es lo que un sistema le entrega a otro; el **contrato de interfaz** (*interface contract*) escribe cuánto, cuándo, con qué calidad y a quién se escala (el [capítulo 11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html) es el dueño de los tipos). T10 no recibe relaciones y entrega tres:

| ID | Sentido | Tipo | Qué fluye | Contrato |
|---|---|---|---|---|
| R056 | De T10 a I08 | Habilitación | Conciliación financiera | `CI-R056`: cierre conciliado BSS contra ERP el día 8 hábil y lista semanal de cobros, notas de crédito y ajustes |
| R057 | De T10 a D03 | Habilitación | Disponibilidad presupuestaria | `CI-R057`: respuesta en 2 días hábiles; saldo por sistema el día 5 |
| R058 | De T10 a S01 | Habilitación | Medición contable | `CI-R058`: libros cerrados el día 3 hábil; política contable por escrito |

**El contrato `CI-R058`.** Es el que da sentido al sistema ante S01: sin libros el día 3, S01 no cruza el día 7 y el comité de D02 se queda con una lectura preliminar. Dice: qué entrega T10 (libros cerrados el día 3 hábil y la política que dice qué es ingreso reconocido, OPEX elegible y caja); cuánto (el 100 % de los meses); y qué pasa si falla: un cierre fuera de plazo se explica ante D02 en el comité siguiente, y dos seguidos suben a D04.

**Una interfaz que falta.** I02 pide a T10 una relación nueva, **planes de pago antes del corte**: poner el plan de pago antes del +15 para evitar la suspensión parcial. Todavía no tiene identificador ni contrato: es una propuesta (`DEC-T10-006`) que se probará con un grupo de control. Además, T01 pidió una conciliación diaria con el libro mayor; T10 solo puede ofrecer una semanal, porque el mayor no se cierra a diario.

## Recursos

Los **recursos** son lo que el sistema necesita para operar: demanda, capacidad y costo.

| Recurso | Demanda / capacidad | Costo |
|---|---|---|
| Personas | 14 personas: contabilidad 6, tesorería 3, cartera y cobranza 5 | US$84.000 al mes, en la línea de Administración |
| Cobranza (OPEX) | Mensajería, llamadas y gestores de terceros | US$36.000 al mes |
| Incobrables | 1,1 % de la facturación | Unos US$56.000 al mes |
| Agentes | Tres agentes sobre la plataforma de agentes de T03 | Cuota de uso de los modelos, a cargo de T10 ([capítulo 40](https://aaramirez.github.io/telco-red-de-sistemas/40-t03-ia-y-automatizacion.html)) |
| Caja de partida | Saldo del 31 de diciembre de 2026 | US$2,8 millones |

En la línea «Otros» de US$150.000 del OPEX, los incobrables y la cobranza suman US$90.000: US$54.000 de incobrables y US$36.000 de costos de terceros; seguros (US$20.000) y regulatorio (US$40.000) son de T06. El saldo de caja y la línea de cobranza no se suman dos veces: el incobrable es un gasto del mes, no una caída de caja adicional.

## Decisiones y autonomía

La **autonomía acotada** (*bounded autonomy*) deja cada decisión en el nivel más bajo que no pone en riesgo el resultado. El [capítulo 12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html) explica los cuatro niveles.

| Nivel | Quién | Qué decide en T10 |
|---|---|---|
| 1. Automático | Los agentes | Cruzar BSS, mayor y banco, explicar una partida con regla, enviar el aviso o el SMS de la escalera, publicar el pronóstico de los lunes |
| 2. Operativo | Sonia, Rodolfo, Gonzalo | Asientos de ajuste con respaldo, pagos hasta US$10.000, un plan de pago dentro de la política |
| 3. Dueña | Esther Campos | Firmar el cierre, reabrir un cierre, pagos de US$10.000 a US$50.000, castigar cartera, congelar una línea |
| 4. Gobierno | Esther y Amalia; D03; D04 | Pagos de más de US$50.000 (Esther y Amalia juntas); recursos (D03); un conflicto entre sistemas (D04) |

La **segregación de funciones** es la regla de fondo: quien aprueba un pago no lo ejecuta, y ningún agente crea un asiento ni mueve un peso. `ag-t10-predictor` lee los datos y publica un pronóstico; no puede pagar. El **escalamiento** (*escalation*) sube un nivel si una diferencia pasa de US$10.000, si la caja proyectada baja del piso o si un pago pide una excepción.

## Observabilidad

La **observabilidad** (*observability*) es poder ver el estado del sistema y sus causas con datos confiables. Cada alerta debe terminar en una decisión.

| Alerta | Umbral | Responsable | Decisión |
|---|---|---|---|
| Diferencia sin explicar | Más de US$10.000 | Sonia | Detener el cierre y buscar partidas |
| Caja proyectada | Bajo US$2,3 millones en las 13 semanas | Rodolfo | Avisar a D03 y proponer una acción |
| Cobro en plazo | Bajo 87 % | Gonzalo | Reforzar la escalera; avisar a I02 |
| Línea de presupuesto | Sobre el 100 % del saldo | Esther | Congelar compras y avisar a D03 |
| Libros sin cerrar | Día 3 hábil sin cierre | Sonia | Avisar a S01 y a D02 |

Un dato ausente se muestra como desconocido, nunca como bueno. Las fuentes son el BSS, el ERP, los extractos del banco y el registro de cobranza; el tablero del sistema muestra el cierre del mes, la caja de las próximas 13 semanas y la cartera por tramo de mora.

### Práctica (en la terminal): Concilia el BSS contra el libro mayor

Vas a explicar partida por partida la diferencia de enero de 2027 y a decidir si el cierre sigue o se detiene. Solo necesitas Python 3 (la biblioteca estándar, sin instalar nada). Guarda este programa como `conciliacion.py`:

```
# Conciliación de enero de 2027: lo que dice el BSS contra lo que dice el libro mayor (US$)
BSS = 3_688_000
MAYOR = 3_663_000
LIMITE = 10_000   # más de esto sin explicar detiene el cierre

# Partidas que explican la diferencia: (descripción, cantidad, valor unitario)
PARTIDAS = [
    ("Impuesto mal separado en el plan «+ Voz»", 1, 14_000),
    ("Notas de crédito no registradas en el mayor", 160, 50),
    ("Bajas del último día facturadas por el BSS", 75, 40),
]

def num(n):
    return f"{n:,}".replace(",", ".")

dif = BSS - MAYOR
explicado = sum(c * v for _, c, v in PARTIDAS)
print(f"BSS {num(BSS)}  mayor {num(MAYOR)}  diferencia bruta {num(dif)}")
for d, c, v in PARTIDAS:
    print(f"  {d}: {c} x {num(v)} = {num(c * v)}")
sin_explicar = dif - explicado
print(f"Explicado {num(explicado)}  sin explicar {num(sin_explicar)}")
if abs(sin_explicar) > LIMITE:
    print("DETIENE EL CIERRE")
else:
    print("El cierre sigue: la diferencia sin explicar está bajo el límite")
```

```
# Windows
python conciliacion.py

# macOS y Linux
python3 conciliacion.py
```

1. Mira cuánto explica cada partida y cuánto queda sin explicar (cero).
2. Borra la primera partida (el impuesto): la diferencia sin explicar sube a US$14.000 y el cierre se detiene. Es lo que habría pasado si nadie hubiera encontrado el error de «+ Voz».
3. Cambia las notas de crédito de 160 a 100: quedan US$3.000 sin explicar. Mira que, aun así, el cierre sigue; pero la regla de Sonia es explicar todo, no solo lo que supera el límite.
4. Agrega una cuarta partida de redondeo de US$100 y deja las demás igual: la diferencia sin explicar queda negativa. Mira por qué un cierre «cuadrado» con partidas inventadas es peor que uno con una diferencia pequeña y honesta.

**Qué observar:** la diferencia bruta de US$25.000 es el 0,7 % de la facturación, pequeña frente al total, pero cada partida tiene una causa distinta y un dueño distinto: el impuesto lo corrige el BSS, las notas de crédito las registra contabilidad y las bajas del último día son una regla de corte. Una diferencia que se explica una vez deja de repetirse: por eso en septiembre fue de US$100. La regla de los US$10.000 no es un permiso para dejar US$9.999 sin explicar: es el punto en el que el cierre se detiene.

## Evaluación

La **evaluación** (`EVALUATION.md`) responde si una intervención funcionó, no solo si el resultado mejoró. Un resultado que mejora no prueba nada: pudo ser el calendario.

- **Conciliación (`INT-T10-01`).** Es un antes y después: el cierre pasó del día 15 al día 8 hábil, y la diferencia bruta de US$25.000 en enero a US$100 en septiembre (la sin explicar fue 0 y US$100), tras corregir en el origen el impuesto de «+ Voz» y el registro de notas de crédito. No hay grupo de control (todos los meses se cierran), y por eso se muestra la causa de cada corrección, no solo el resultado.
- **Pronóstico (`INT-T10-02`).** Se comparó con un método ingenuo, repetir el flujo de las últimas cuatro semanas: el error medio a cuatro semanas fue de 6,2 % contra 11,4 %. No llega a la meta de 5 %.
- **Cobranza.** El cobro en plazo subió de 88,0 % a 90,5 % tras poner el aviso del día −3 y el WhatsApp del +7 en todas las cuentas. Como todas lo recibieron, no hay comparación y no se le atribuye todo el cambio. Los **planes de pago antes del corte** se probarán con un grupo de control: un ciclo de facturación con el plan y otro sin él.

Se **escala, pivota o detiene** con umbrales fijados antes: el pronóstico pasa de «recomienda» a «alimenta el presupuesto» solo si el error baja de 5 % durante tres meses seguidos.

## Aprendizaje y gobierno

El **aprendizaje** (`LEARNING.md`) cambia cómo se opera. T10 registra cuatro:

- `APR-T10-001`: una diferencia siempre tiene causa; se explica partida por partida y no se esconde en un ajuste.
- `APR-T10-002`: el impuesto se separa en el origen, el BSS, y no en el libro mayor.
- `APR-T10-003`: caja, ingreso y factura son tres relojes; hay que decir cuál se está mirando.
- `APR-T10-004`: un pronóstico simple con rezagos de cobro le gana al ingenuo; uno más complicado, todavía no.

Cada cierre difícil deja una lección que viaja a T08 por R075 en cinco días hábiles. El **gobierno** (`GOVERNANCE.md`) fija cuándo se revisa y cuándo se rediseña: el contrato se revisa cada trimestre con D05 y se versiona; la política contable se revisa cada año, y en 2028 con la norma de ingresos de contratos con clientes (la **NIIF** 15, de las Normas Internacionales de Información Financiera, *IFRS*) a la vista, por la capitalización de comisiones (`DEC-S01-003`). Si T10 y S01 llegan a cambiar las mismas decisiones, D05 revisará si se fusionan.

## Cómo se implementa, paso a paso

**Estado en diciembre de 2027.** T10 cerró la **etapa 7, operar** (bajo control): seis cierres seguidos a tiempo y sin correcciones, las alertas corren y los límites se respetaron. Falta la etapa 8, **evolucionar**: versionar la política contable con la norma de ingresos y revisar con D05 si T10 y S01 deben seguir separados. El pronóstico de caja todavía no llega a su meta (6,2 % contra 5 %).

Las **ocho etapas** del método, con lo que se hace en T10 (el [capítulo 10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) es el dueño del método). Los plazos son semanas de esfuerzo de cada etapa, no fechas seguidas: las etapas se solapan y se reparten entre varias personas, y por eso las 30 semanas de esfuerzo de las etapas 2 a 4 no se suman en el calendario. El primer cierre conciliado, el 10 de febrero, llegó ocho días después de firmar el contrato porque Sonia y Mariela lo hicieron con el cruce todavía a mano; la conciliación automática (etapa 4) y la comparación del antes y el después (etapa 6) siguieron en los meses siguientes.

| Etapa | Qué se hace | Quién | Plazo (esfuerzo) | Criterio que la cierra |
|---|---|---|---|---|
| 1. Definir | Línea base, contrato y dueña | Esther Campos, Alicia Ferrán | 4 semanas | El contrato firmado (`CR-T10 v1`, 2 de febrero de 2027) |
| 2. Modelar | Medir los pasos del cierre y escribir el modelo causal | Esther, Sonia, Rodolfo | 8 semanas | Seis causas con signo, rezago y evidencia |
| 3. Diseñar | Cuatro intervenciones, roles y contratos R056 a R058 | Esther, Amalia Cortés | 7 semanas | Modelo operativo y contratos aprobados |
| 4. Instrumentar | Conciliación automática, pronóstico en sombra, alertas | T01, T09, Rodolfo | 15 semanas | Indicadores solos, alertas probadas |
| 5. Implementar | El primer cierre conciliado (10 de febrero de 2027), con el cruce todavía manual | Esther, Amalia | 7 semanas | El cierre corre y se puede reabrir |
| 6. Validar | Comparar el antes y el después y comprobar límites | Evaluador y Mariela | 18 semanas | Efecto probado y límites respetados |
| 7. Operar | Cadencia, excepciones y seis cierres a tiempo | Esther | Continuo | Seis cierres seguidos a tiempo y sin correcciones |
| 8. Evolucionar | Pasar lecciones, versionar, revisar con D05 | Esther, Silvana Ocampo | Trimestral | Mejoras verificadas y versionadas |

> **Laboratorio interactivo: La lista de implantación de T10**
>
> Marca los pasos cumplidos de T10 y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Parte de «Diciembre de 2027» (etapa 7 cerrada) y desmarca un paso de la etapa 4: mira cómo el sistema retrocede aunque haya pasos cumplidos más adelante.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/47-t10-finanzas-y-tesoreria.html#47-lab-3

## La tecnología que lo sostiene

Dónde vive cada pieza (las marcas son ejemplos públicos del mercado, a diciembre de 2026, nunca una recomendación):

- **BSS:** factura, cobra y registra las bajas; el impuesto se separa en el origen.
- **ERP:** libro mayor, cuentas por cobrar y por pagar y presupuesto por línea, con sistemas como Odoo o SAP.
- **Banco:** extractos por archivo o por API (*Application Programming Interface*, la puerta por la que un sistema le pide datos a otro), que se cruzan contra el libro de caja.
- **Plataforma de datos:** la conciliación diaria y el pronóstico (dbt, Apache Airflow y PostgreSQL, como ejemplos) con las mismas pruebas de T09.
- **Plataforma de agentes:** hospeda a `ag-t10-observador`, `ag-t10-predictor` y `ag-t10-evaluador`, sin permiso de escritura en el ERP.
- **Registro ESM** (*Enterprise System Management*, gestión de sistemas empresariales): guarda el contrato, el modelo causal y las decisiones; el capítulo 55 lo describe.

## Traspaso

El **traspaso** es lo que queda dicho para quien lea el expediente después.

- **Decisiones tomadas:** `DEC-T10-001` (14 de enero de 2027): el cierre se publica el día 8 hábil y una diferencia sin explicar de más de US$10.000 lo detiene. `DEC-T10-002` (11 de febrero): el impuesto se separa en el BSS y el ingreso reconocido se reparte por días de servicio. `DEC-T10-003` (10 de mayo): el pronóstico a 13 semanas se publica cada lunes, en modo recomendación. `DEC-T10-004` (14 de septiembre): límites de aprobación de pagos y segregación de funciones.
- **Pendientes:** `DEC-T10-005` (piso de liquidez de US$2,3 millones); `DEC-T10-006` (planes de pago antes del corte, con grupo de control); el cierre de diciembre (12 de enero de 2028); error de pronóstico de 5 %.
- **Supuestos:** el saldo inicial de US$2,8 millones, el piso, los rezagos de cobro del pronóstico, la parte de incobrables y la fecha de las decisiones son del caso, no medidos.
- **Solicitudes a otros sistemas:** a T09, la carga del BSS con el impuesto separado; a I08, la lista de notas de crédito de cada semana; a D03, el piso de liquidez aprobado; a I02, el diseño del grupo de control de los planes de pago; a T01, la conciliación diaria queda como semanal.
- **El expediente para descargar:** al pie de la página, el enlace «Descargar en Markdown» entrega este expediente completo como plantilla.

La idea clave: **el ingreso, la factura y la caja son tres relojes distintos: T10 los concilia cada mes, explica cada diferencia partida por partida y mira la caja trece semanas hacia adelante para que ninguna sorpresa llegue sin aviso.**

### Pruébate

- **¿Por qué el ingreso reconocido de la factura de Carmen no coincide con lo que entra al banco el 1 de agosto?**
  Respuesta: Porque son relojes distintos: el ingreso (US$45,22 sin impuesto) se reparte por días de servicio entre julio y agosto, el impuesto de US$6,78 no es ingreso y la caja recibe US$52,00 el día que paga.
- **¿Qué explicó la diferencia bruta de US$25.000 de enero de 2027 entre el BSS y el libro mayor?**
  Respuesta: Tres cosas: US$14.000 de impuesto mal separado en los planes «+ Voz», US$8.000 de notas de crédito sin registrar y US$3.000 de bajas del último día. Los tres tenían dueño y se corrigieron en el origen.
- **¿Cuándo se detiene un cierre y por qué no basta con un ajuste que lo deje en cero?**
  Respuesta: Cuando la diferencia sin explicar pasa de US$10.000. Un ajuste sin causa esconde el error y vuelve a aparecer; la regla es explicar cada partida.
- **¿Qué dice `CI-R058` y qué pasa si T10 no lo cumple?**
  Respuesta: Libros cerrados el día 3 hábil y política contable por escrito. Un cierre fuera de plazo se explica ante D02 y dos seguidos suben a D04.
- **Un agente encuentra que falta un asiento y quiere crearlo. ¿Lo hace?**
  Respuesta: No: un asiento lo hace una persona de T10. El agente marca la diferencia y propone la explicación.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es una conciliación bancaria y qué partidas suelen aparecer entre el libro y el extracto?
   Pista: busca «bank reconciliation outstanding checks deposits in transit».
2. ¿Qué controles compensatorios se usan cuando una empresa pequeña no puede separar del todo las funciones, y cuándo bastan?
   Pista: busca «compensating controls segregation of duties small business».
3. ¿Qué es el ciclo de conversión de efectivo y cómo se relaciona con el pronóstico de caja?
   Pista: busca «cash conversion cycle».
4. ¿Qué dice la NIIF 15 sobre cuándo se reconoce el ingreso de un contrato con clientes?
   Pista: busca «IFRS 15 revenue recognition five steps».
5. ¿Qué métricas se usan para medir el error de un pronóstico (error absoluto medio, error porcentual medio, sesgo) y cuándo engaña cada una?
   Pista: busca «forecast accuracy error metrics bias».

### Para saber más

- [Conciliación bancaria (Wikipedia)](https://en.wikipedia.org/wiki/Bank_reconciliation) · artículo
- [Segregación de funciones (Wikipedia)](https://en.wikipedia.org/wiki/Separation_of_duties) · artículo
- [NIIF 15: ingresos de contratos con clientes](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/) · norma
- [Ciclo de conversión de efectivo (Wikipedia)](https://en.wikipedia.org/wiki/Cash_conversion_cycle) · artículo
