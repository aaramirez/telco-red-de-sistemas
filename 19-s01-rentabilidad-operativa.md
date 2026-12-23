---
titulo: "S01 Rentabilidad Operativa"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 19 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/19-s01-rentabilidad-operativa.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# S01 Rentabilidad Operativa

*El miércoles 10 de febrero de 2027, día 8 hábil, Amalia Cortés publica el primer cierre conciliado de Fibra Ejemplo. El sistema de facturación decía que enero había dejado US$3.688.000 de ingresos; el libro mayor, US$3.663.000. Esos US$25.000 de diferencia tuvieron tres causas y una por una se explicaron antes de publicar nada. Esa es la promesa de S01: un EBITDA que se pueda explicar línea por línea, de dónde viene cada dólar de más o de menos entre un mes y otro. Este capítulo es el expediente de S01, dueño del puente de EBITDA conciliado, con las cifras de diciembre de 2026 a diciembre de 2027. Harás dos laboratorios, la lista de implantación y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/19-s01-rentabilidad-operativa.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El miércoles 10 de febrero de 2027 es el día 8 hábil del mes. A las 9:00, **Amalia Cortés**, directora financiera de **Fibra Ejemplo**, publica el primer cierre conciliado con el método del caso. Fibra Ejemplo es un operador de fibra **ficticio**: su historia, sus personas y todas sus cifras están inventadas para enseñar, y lo que sigue ocurre entre enero de 2027 y marzo de 2028. Hasta enero, el EBITDA se publicaba hacia el día 15 y se corregía dos veces por trimestre. Esta vez, antes de firmar, **Mariela**, analista de finanzas, cruzó el sistema de facturación con el libro mayor y encontró una diferencia de US$25.000. La explicó una por una: US$14.000 de impuesto mal separado en los planes «+ Voz», US$8.000 de notas de crédito que atención aplicó y nadie registró, y US$3.000 de cuentas dadas de baja el último día que el sistema aún facturaba. Después corrigió, y solo entonces se publicó.

Este es el expediente de **S01, Rentabilidad Operativa**. Como todos los de la parte 4 sigue la anatomía de la **ficha de arquitectura del sistema** (*FAS, System Architecture Sheet*; la sigla FAS se usa como nombre propio del modelo; el capítulo [9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html) la explica): cada sección es uno o más de los 13 documentos y todo se puede descargar en Markdown. Cómo se lee un expediente está en el capítulo [17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html).

## La idea con una analogía, y qué no es este sistema

> **Imagínalo así.** El estado de cuenta de una tarjeta. Dice cuánto gastaste y cuánto pagaste, pero la pregunta de verdad es otra: ¿por qué este mes gasté 200 más que el anterior? Si el estado trae un renglón que nadie reconoce, no lo firmas hasta entender qué es. S01 es quien no firma el EBITDA del mes hasta poder decir de dónde vino cada dólar de diferencia contra el mes anterior, renglón por renglón, y que la suma cuadre con el libro mayor.

S01 es un **sistema orientado a resultados** (*outcome-oriented system*): personas, agentes de **IA** (*artificial intelligence*, inteligencia artificial), reglas e interfaces con un **resultado** (*outcome*) propio, un dueño y un **ciclo cerrado** (*closed loop*). Su resultado es el **EBITDA** (*Earnings Before Interest, Taxes, Depreciation and Amortization*, resultado antes de intereses, impuestos, depreciación y amortización) y su margen, **conciliados**: es decir, que cuadran con la contabilidad ([qué es el EBITDA](https://en.wikipedia.org/wiki/EBITDA)).

Qué **no** es S01, con la prueba del capítulo [6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html):

- **No es el departamento de finanzas.** Amalia Cortés sigue dirigiéndolo; S01 es un resultado que cruza ingresos, costos y contabilidad.
- **No es el cierre contable.** El cierre lo hace T10 (la contabilidad y la tesorería). S01 lo recibe y lo explica.
- **No es el ERP** (*Enterprise Resource Planning*, planificación de recursos empresariales) **ni el sistema de facturación.** Son herramientas que S01 usa: el ERP lleva la contabilidad. Sobre el mapa del software, véase «[Arquitectura de los sistemas de un telco](https://aaramirez.github.io/arquitectura-de-sistemas-telco/)»; los «sistemas» de software no son los sistemas de este caso.
- **No es el valor de la empresa.** El EBITDA no es caja ni valor total: de eso se ocupa S00 (capítulo [18](https://aaramirez.github.io/telco-red-de-sistemas/18-s00-generacion-de-valor.html)).
- **No decide el crecimiento ni el gasto.** Los resultados de ingresos y de gastos son de S02 y S03; S01 los suma, los concilia y avisa cuando algo no cuadra.

Una advertencia que se repite en cada expediente: el modelo de 35 sistemas, la ficha de 12 componentes y las 8 etapas son **una propuesta de este caso, no una norma**.

## Ficha ejecutiva

| Campo | Valor |
|---|---|
| Sistema | S01 Rentabilidad Operativa (`SYSTEM.md`, `FAS_EXEC`) |
| Propósito | Integrar ingresos y gastos operativos reconciliados para evaluar la rentabilidad |
| Dueña del resultado (*outcome owner*) | Amalia Cortés, directora financiera (**CFO**, *Chief Financial Officer*) |
| Resultado principal | `KPI.S01.EBITDA_MENSUAL` y `KPI.S01.MARGEN_EBITDA` |
| Línea base (*baseline*) | EBITDA de US$1.352.000 al mes y margen del 37,0 % (diciembre de 2026) |
| Meta (*target*) | **Sin meta numérica aprobada.** La dirección pidió que el EBITDA se pueda explicar; no fijó una cifra |
| Real | Septiembre de 2027: 1.624 y 39,2 %. Diciembre de 2027: 1.819 y 41,2 % |
| Decisión pendiente | `DEC-S01-004`: proponer a D01 una meta de margen y su método |
| Límites | Margen de 35 % o más (propuesto); diferencia sin explicar de US$10.000 o menos |
| Ola e hito | Ola 1; primer cierre conciliado el 10 de febrero de 2027 |
| Estado | Etapa 7 cerrada (bajo control); falta la etapa 8 (evolucionar) |

**Próximos criterios de aceptación:** meta de margen aprobada por D01; revisión de la política de comisiones (`DEC-S01-003`); doce cierres seguidos sin que se detenga la publicación.

**La brecha:** al no haber meta, no hay una brecha contra una cifra. La brecha que S01 mide es otra: la **diferencia sin explicar** entre el puente y el libro mayor. En enero de 2027 fue de US$25.000; en septiembre, de US$100 (por redondeo). Y hay una cuenta que el comité de dirección pide cada mes: de los US$272.000 que subió el EBITDA entre diciembre de 2026 y septiembre de 2027, ¿cuánto vino de los ingresos y cuánto del gasto? Es el puente de la figura «El puente del EBITDA», más abajo.

## Identidad y límites

El propósito de S01 es integrar ingresos y gastos operativos **reconciliados** para evaluar la rentabilidad: ni el EBITDA que sale del sistema comercial ni el del presupuesto, sino el que cuadra.

| Dentro de S01 | Fuera de S01 |
|---|---|
| La definición del EBITDA y del margen | La depreciación, los intereses y los impuestos |
| El puente mensual de ingresos y gastos | El crecimiento de ingresos (S02) y el gasto (S03) |
| La conciliación con el libro mayor | Los asientos contables y el cierre (T10) |
| La regla de publicación del cierre | El dinero en caja y el valor total (S00) |

Los vecinos de S01 están en la primera figura. Recibe cuatro relaciones: **R001** (los ingresos, de S02) y **R002** (los gastos operativos, de S03), las dos **financieras** (las únicas del mapa); **R058** (la medición contable, de T10), de habilitación; y **R064** (el contrato de rentabilidad, de D02), de gobierno. Entrega dos: **R003** (rentabilidad operativa, a S00) y **R070** (desempeño económico observado, a D05, de retroalimentación).

*Diagrama: **Los vecinos de S01.** S01 al centro. A la izquierda lo que recibe: R001, ingresos (de S02) y R002, gastos operativos (de S03), financieras (azul); R058, medición contable (de T10, habilitación, naranja); y R064, contrato de rentabilidad (de D02, gobierno, negro). A la derecha lo que entrega: R003, rentabilidad operativa (a S00, contribución operativa, verde) y R070, desempeño económico observado (a D05, retroalimentación, punteada). Abajo, la leyenda de los cinco tipos.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/19-s01-rentabilidad-operativa.html#19-diagrama-1))

## Contrato de resultados

El **contrato de resultados** (*outcome contract*) de S01, `CR-S01 v2` (la versión 2 corrigió en febrero la definición de ingreso), fija las dos fórmulas. Dos siglas que aparecen en la tabla: **OPEX** (*operating expenditure*, gasto operativo), lo que cuesta operar cada mes, y **CAPEX** (*capital expenditure*, inversión), lo que se compra para durar años.

| Campo | `KPI.S01.EBITDA_MENSUAL` | `KPI.S01.MARGEN_EBITDA` |
|---|---|---|
| Fórmula | Ingreso reconocido − OPEX elegible | EBITDA ÷ ingreso reconocido |
| Universo | Fibra óptica residencial, mes calendario cerrado | Igual |
| Fuente | Libro mayor del ERP, conciliado con el **BSS** (*Business Support Systems*, sistemas de apoyo al negocio: facturación y clientes) | Igual |
| Línea base | US$1.352.000 (diciembre de 2026) | 37,0 % |
| Meta | **No aprobada** | **No aprobada** |
| Umbrales | Amarillo: baja más del 3 % contra el mes anterior sin causa explicada | Amarillo: menos de 36 %; rojo: menos de 35 % |
| Límites | Sin depreciación, intereses ni impuestos; sin CAPEX en el OPEX | Igual |

Tres definiciones, cada una con su cuenta:

- **Ingreso reconocido:** lo que se gana en el mes, **sin el impuesto**. Fibra Ejemplo tiene 100.000 clientes y un ARPU (*Average Revenue Per User*, ingreso promedio por cliente) de US$42 con el impuesto incluido. Su MRR (*Monthly Recurring Revenue*, ingreso recurrente mensual) es de US$4,20 millones; como el impuesto es del 15 %, el ingreso es 4.200 ÷ 1,15 = **US$3.652.000**. El caso trata el ingreso recurrente de fibra y deja fuera los no recurrentes; el MRR es el stock al cierre y el ingreso es lo contable, y no son lo mismo (el capítulo [20](https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html) lo explica).
- **OPEX elegible:** el OPEX de las diez líneas de cuentas, sin lo que es inversión. Dic. de 2026: US$2.300.000.
- **El margen:** 1.352 ÷ 3.652 = 37,0 %.

**Sin meta, con método.** La dirección no fijó un EBITDA objetivo, y S01 no lo inventa. Propone fijarlo así: (1) tomar doce cierres conciliados como línea base; (2) correr los escenarios de S02 y S03 con sus hipótesis; (3) fijar una meta de margen con su trayectoria, no un monto suelto; (4) comprobar que respeta los pisos de S00. Es `DEC-S01-004`, pendiente.

La diferencia entre OPEX y CAPEX es la que más cambia el EBITDA sin cambiar la caja. El laboratorio siguiente lo muestra con diez partidas de septiembre de 2027.

> **Laboratorio interactivo: ¿OPEX o CAPEX?**
>
> Clasifica diez gastos de septiembre de 2027 como gasto o inversión. Mira cómo cambia el EBITDA con cada partida mal clasificada y comprueba que la caja libre no se mueve. Empieza con «Todo es gasto» y después con «Todo es inversión», y compara con tu propia clasificación.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/19-s01-rentabilidad-operativa.html#19-lab-2

## Modelo causal

El **modelo causal** (*causal model*) de S01 tiene dos capas. La primera es una **identidad**: EBITDA = ingreso reconocido − OPEX elegible. No hay que probarla, hay que contarla bien. La segunda son las **hipótesis**: qué hace que el ingreso y el OPEX sean lo que son.

| Factor | Efecto en el EBITDA | Rezago | Control | Evidencia |
|---|---|---|---|---|
| Ingresos reconocidos (S02) | + | 0 a 1 mes | influenciable | identidad; +490 de dic. 2026 a sep. 2027 |
| OPEX elegible (S03) | − | 0 a 1 mes | influenciable | identidad; +218 en el mismo periodo |
| Mix de planes (Hogar 200, 500 y 1000) | + | 1 a 3 meses | influenciable | **hipótesis**: las subidas de 200 a 500 suman US$13 sin impuesto por cliente |
| Productividad (costo por alta y por cliente) | + | 3 a 6 meses | influenciable | costo por alta de US$139 en diciembre de 2026 |
| Ajustes contables (notas de crédito, impuestos, bajas tardías) | − | mismo mes | directo | US$25.000 en enero; US$100 en septiembre |

Una cuenta que sorprende: de cada dólar nuevo de ingreso entre diciembre de 2026 y septiembre de 2027 (490), solo 44,5 centavos fueron a OPEX (218), así que el **margen incremental** es del 55,5 % (272 ÷ 490), por encima del 37,0 % de partida. Por eso el margen sube de 37,0 % a 39,2 %: el OPEX crece, pero menos que el ingreso. El **algebra** de la regla es esta: ΔEBITDA = ΔIngreso − ΔOPEX; crecer ingresos solo mejora el EBITDA si el gasto que se agrega es menor que lo que se agrega al ingreso.

*Diagrama: **El modelo causal de S01.** Cinco factores llevan al EBITDA y su margen: ingresos reconocidos (+, 0 a 1 mes), OPEX elegible (−, 0 a 1 mes), mix de planes (+, 1 a 3 meses), productividad (+, 3 a 6 meses) y ajustes contables (−, mismo mes, control directo). Los dos primeros son una identidad contable; los demás son hipótesis con evidencia parcial.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/19-s01-rentabilidad-operativa.html#19-diagrama-2))

> **Laboratorio interactivo: El puente del EBITDA**
>
> Parte de diciembre de 2026 o de septiembre de 2027 y mueve el ingreso, la red, la atención y las instalaciones. Mira cómo se arma el puente y cuándo el margen toca el piso de 35 %. Prueba bajar el ingreso un 5 %, partiendo de diciembre de 2026.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/19-s01-rentabilidad-operativa.html#19-lab-1

## Intervenciones y modo de operación

S01 opera cuatro **intervenciones** (*interventions*) sobre el puente. La **palanca** (*lever*) del sistema no es un departamento: es la regla de que el cierre no se publica con una diferencia sin explicar.

| ID | Intervención | Disparador | Costo | Efecto esperado | Reversión |
|---|---|---|---|---|---|
| `INT-S01-01` | **Conciliar el puente**: cruzar los ingresos de S02, el OPEX de S03 y el libro mayor de T10 | Día 7 hábil de cada mes | 12 horas de Mariela y del agente | Diferencia sin explicar menor a US$10.000 | Volver a conciliar a mano si el agente falla |
| `INT-S01-02` | **Investigar una desviación**: abrir la línea que se movió más de lo esperado | Línea con +3 % o US$10.000 contra el pronóstico | 2 a 4 horas del analista | Causa documentada en el registro de decisiones | Cerrar sin acción si resulta ser un error de dato |
| `INT-S01-03` | **Evaluar escenarios** de ingreso y gasto con las hipótesis | Antes de cada comité de resultados | Cuota del agente analista | Una decisión con su costo a la vista | No usar el escenario |
| `INT-S01-04` | **Acordar cambios de prioridades** con D03 y D02 | Margen amarillo (menos de 36 %) | Horas de comité | Un plan con dueño | Retirar el cambio en el comité siguiente |

El flujo del cierre es la intervención central: la figura del cierre muestra cada día hábil.

*Diagrama: **Un mes de cierre, día por día.** Día 1: BSS y ERP cortan el mes. Día 3: T10 cierra los libros. Día 5: S02 entrega el puente de MRR e ingresos y S03, la apertura del OPEX. Día 7: S01 cruza todo y explica cada diferencia. Día 8: se publica el cierre firmado, y el comité de resultados de D02 se reúne el segundo martes. Abajo, la regla de publicación (una diferencia sin explicar de más de US$10.000 detiene el cierre) y el ejemplo del primer cierre.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/19-s01-rentabilidad-operativa.html#19-diagrama-4))

El resultado del trabajo de S01 es el **puente conciliado** de la figura siguiente: de diciembre de 2026 a septiembre de 2027, el EBITDA mensual sube de US$1.352.000 a US$1.624.000.

*Diagrama: **El puente del EBITDA, de diciembre de 2026 a septiembre de 2027.** Parte de 1.352 (miles de dólares al mes). Suma 696 por altas y reactivaciones, 148 por expansión y precio; resta 354 por bajas y contracción; resta 206 del OPEX que crece con los clientes y las altas y 60 del programa de implantación; suma 48 de ahorros de S03; llega a 1.624. Los ingresos aportan 490 y el OPEX resta 218: el neto es 272, sin diferencia sin explicar.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/19-s01-rentabilidad-operativa.html#19-diagrama-3))

Cada barra de ingresos viene de S02, que es dueño de ese desglose (capítulo 20), y cada barra de OPEX viene de S03 (capítulo 21). **S01 no repite sus cuentas: las suma y comprueba que cuadren.** Si S01 recalculara las altas, el mismo dólar tendría dos dueños.

> **En Fibra Ejemplo.** Episodio de Fibra Ejemplo. En febrero de 2027 el EBITDA cayó de US$1.345.000 a US$1.294.000 y el margen, de 36,7 % a 35,1 %, rozando el piso de 35 %. El comité de resultados preguntó qué había pasado. S01 lo mostró línea por línea: el ingreso subió 20, el OPEX subió 71 (60 del programa de implantación, que empezó en febrero, y 11 de crecimiento) y el EBITDA bajó 51. No hubo un recorte de emergencia: el programa estaba aprobado y la caída se había avisado en enero. Desde entonces el tablero muestra también el EBITDA **sin el programa**: 1.684 en septiembre (40,7 %).

### Práctica (en la terminal): Conciliar un puente de EBITDA y detener el cierre si no cuadra

Vas a correr un script de Python (solo la biblioteca estándar, sin instalar nada) que arma el puente de diciembre de 2026 a septiembre de 2027 con los movimientos de MRR de S02 y las tres partidas del OPEX de S03, y dice si el cierre se publica. Guarda el script como `puente_ebitda.py`.

```
# Puente del EBITDA de diciembre de 2026 a septiembre de 2027 (miles de US$ al mes)
IVA = 1.15

# Movimientos de MRR acumulados desde diciembre de 2026 (US$, con impuesto), del puente de S02
mrr = {
    "altas nuevas": 744_660,
    "reactivaciones": 55_440,
    "expansion": 110_250,
    "precio": 60_000,
    "bajas": -335_251,
    "contraccion": -72_000,
}
ingreso_base, ingreso_fin = 3652.2, 4141.8      # ingreso reconocido, sin impuesto
opex_base, opex_fin = 2300.0, 2518.0
opex = {"crecimiento con clientes y altas": 206.0, "programa de implantacion": 60.0, "ahorros de S03": -48.0}

# 1) Los ingresos: cada movimiento de MRR sin el impuesto
ingresos = {k: v / IVA / 1000 for k, v in mrr.items()}
dif_ing = (ingreso_fin - ingreso_base) - sum(ingresos.values())

# 2) El OPEX
dif_opex = (opex_fin - opex_base) - sum(opex.values())

ebitda_base = ingreso_base - opex_base
ebitda_fin = ingreso_fin - opex_fin
explicado = sum(ingresos.values()) - sum(opex.values())

print(f"EBITDA diciembre de 2026: {ebitda_base:8.1f}")
for k, v in ingresos.items():
    print(f"  ingresos  {k:34s} {v:+8.1f}")
for k, v in opex.items():
    print(f"  OPEX      {k:34s} {-v:+8.1f}")
print(f"EBITDA septiembre de 2027: {ebitda_fin:7.1f}")
print(f"Cambio real: {ebitda_fin - ebitda_base:+.1f}   explicado: {explicado:+.1f}")
print(f"Diferencia sin explicar: ingresos {dif_ing:+.1f}, OPEX {dif_opex:+.1f}")
print("Cierre:", "se publica" if abs(dif_ing) + abs(dif_opex) <= 10 else "se detiene (más de US$10.000 sin explicar)")
```

```
# Windows
python puente_ebitda.py

# macOS y Linux
python3 puente_ebitda.py
```

1. Corre el script y comprueba que el cambio real y el explicado coinciden (la diferencia de US$100 es redondeo).
2. Cambia `"ahorros de S03": -48.0` a `-20.0` y vuelve a correr.
3. Cambia `ingreso_fin` a `4100.0` y mira qué línea del puente habría que investigar.

**Qué observar:** el EBITDA sube 271,6 y el puente explica 271,7: la diferencia es de 0,1 mil dólares, y el cierre se publica. En el segundo paso, el puente ya no cuadra por 28 y el cierre se detiene: el sistema no deja pasar un ahorro que no está en las cuentas. Es la regla de S01 en doce líneas: **no se publica un EBITDA que no se pueda explicar**.

## Capacidades

Las **capacidades** (*capabilities*) de S01 salen del modelo causal y de las intervenciones, no de cargos.

| Capacidad | Tipo | Existe hoy | Quién la presta | Brecha |
|---|---|---|---|---|
| Libro mayor y plan de cuentas con las diez líneas del OPEX | Datos | Sí | T10 | Ninguna |
| Conciliación automática BSS contra libro mayor | Tecnología y IA | Sí, desde abril | T01 y T09 | Cubre el 90 % de las cuentas; el resto, a mano |
| Puente de ingresos por movimiento | Datos | Sí | S02 | Ninguna |
| Apertura del OPEX y ahorros verificados | Datos | Sí | S03 | Ninguna |
| Criterio contable (qué es OPEX elegible) | Conocimiento | Sí, `CR-S01 v2` | T10 y S01 | Revisión de comisiones (`DEC-S01-003`) |
| Simulación de escenarios | IA | Sí | T01 | Calibrar con 12 meses |
| Juicio contable | Humana | Sí | Mariela, Esther Campos | Un reemplazo cuando una de ellas falta |

La capacidad crítica es humana: el juicio para decidir si una diferencia es un error o una causa nueva. El agente la detecta; la explica una persona.

## Roles

La dueña del resultado es una persona: **Amalia Cortés**. Ella preside también el comité de recursos (D03), y esa doble función es una de las que D03 revisa para que no se sobrecargue.

| Rol | Persona o agente | Dedicación | Hace |
|---|---|---|---|
| Dueña del resultado | Amalia Cortés | 20 % | Firma el cierre; decide qué se publica con una diferencia explicada |
| Analista de rentabilidad | Mariela (finanzas) | 50 % | Concilia, investiga, escribe la explicación |
| Contralora y tesorera | Esther Campos (T10) | 10 % | Cierra los libros el día 3; aprueba asientos |
| Jefe de costos | Emilio Duarte (S03) | 5 % | Entrega la apertura del OPEX el día 5 |
| Datos | Lorenzo Gil (T01) | 5 % | Mantiene la conciliación automática |
| Observador | `ag-s01-observador` | Continuo | Concilia el puente y marca diferencias |
| Analista causal | `ag-s01-analista` | Bajo demanda | Simula escenarios con las hipótesis |
| Evaluador | `ag-s01-evaluador` | Mensual | Compara el pronóstico de EBITDA con el cierre |

Los agentes pasaron por **modo sombra** (*shadow mode*) hasta abril y desde entonces recomiendan; ninguno crea un asiento ni cambia un dato contable. Un asiento lo hace una persona de T10.

## Interfaces

Las **interfaces** (*interfaces*) son seis, y cada una tiene un **contrato de interfaz** (*interface contract*) con dos dueños. El capítulo [11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html) explica los cinco tipos.

| Relación | Sentido | Con | Tipo | Qué fluye | Contrato y compromiso |
|---|---|---|---|---|---|
| R001 | Entra | S02 | Financiera | Ingresos (+) y su puente por movimiento | `CI-R001`: día 5 hábil, con el MRR sin impuesto |
| R002 | Entra | S03 | Financiera | Gastos operativos (−): apertura de 10 líneas y ahorros | `CI-R002`: día 5 hábil; los ahorros, con dos facturas |
| R058 | Entra | T10 | Habilitación | Medición contable: libros cerrados y política | `CI-R058`: libros el día 3 hábil |
| R064 | Entra | D02 | Gobierno | Contrato de rentabilidad y criterio de evaluación | `CI-R064`: se revisa cada trimestre |
| R003 | Sale | S00 | Contribución operativa | EBITDA y margen conciliados, con el puente | `CI-R003`: día 8 hábil |
| R070 | Sale | D05 | Retroalimentación | Desempeño económico observado | `CI-R070`: trimestral |

Observa que R001 y R002 son las **únicas relaciones financieras** del mapa. Que sean financieras significa que sus montos se suman con signo (más para ingresos, menos para gastos). Las demás relaciones del caso no se suman.

## Recursos

S01 no tiene línea de OPEX propia: el trabajo de Amalia, Mariela y el agente va dentro de la línea de Administración (US$300.000 al mes en diciembre de 2026) y la plataforma del programa de implantación. Lo que sí pesa es el tiempo.

| Recurso | Demanda mensual | Capacidad | Brecha |
|---|---|---|---|
| Conciliación (días 5 a 7) | 12 horas de Mariela y del agente | 4 días hábiles de las dos | Ninguna |
| Investigación de desviaciones | 2 a 4 horas por desviación, 3 por mes | 8 horas | Ninguna |
| Comité de resultados | 1 hora de Amalia, el segundo martes | — | Ninguna |
| Cuota del agente analista | Bajo demanda | Cuota de la plataforma de agentes | Ninguna |

**OPEX y CAPEX:** S01 no genera CAPEX. Su costo es OPEX y está dentro de las cifras del caso, no encima.

## Decisiones y autonomía

Los cuatro niveles de autonomía (capítulo [12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html)) quedan así. **Escalamiento** (*escalation*) es subir la decisión al nivel que tiene la autoridad.

| Nivel | Quién | Qué decide |
|---|---|---|
| 1. Automático | `ag-s01-observador` | Concilia el puente; marca una diferencia; detiene la publicación automática |
| 2. Operativo | Mariela | Clasifica la diferencia (error o causa) y escribe la explicación |
| 3. Dueña | Amalia Cortés | Publica el cierre con una diferencia explicada de hasta US$10.000; cambia una definición menor |
| 4. Gobierno | D02, D03, D01 | D02: el contrato y su criterio. D03: mover dinero. D01: una meta de margen o un cambio de política mayor |

**Lo que un agente nunca hace:** crear o modificar un asiento contable, cambiar una definición del EBITDA o publicar un cierre que superó la tolerancia. Un asiento es de una persona de T10.

## Observabilidad

La **observabilidad** (*observability*) de S01 es el cierre mismo, con tres semáforos.

| Indicador | Tipo | Fuente | Frecuencia | Alerta |
|---|---|---|---|---|
| `KPI.S01.EBITDA_MENSUAL` | Resultado | Libro mayor | Mensual | −3 % sin causa explicada |
| `KPI.S01.MARGEN_EBITDA` | Resultado | Libro mayor | Mensual | Menos de 36 % |
| `KPI.S01.INGRESO_RECONOCIDO` | Causal | BSS y libro mayor | Mensual | Diferencia entre ambos |
| `KPI.S01.OPEX_ELEGIBLE` | Causal | ERP y S03 | Mensual | +3 % sobre el pronóstico |
| `KPI.S01.DIFERENCIA_SIN_EXPLICAR` | Salud | Conciliación | Mensual | Más de US$10.000: detiene el cierre |
| `KPI.S01.DIAS_DE_CIERRE` | Salud | Registro del cierre | Mensual | Más de 8 días hábiles |
| `KPI.S01.EBITDA_SIN_PROGRAMA` | Resultado | Libro mayor | Mensual | Informativo |

Una **alerta** es útil solo si termina en una decisión: la de «diferencia sin explicar» abre `INT-S01-02` y la de margen amarillo, `INT-S01-04`. Una fuente caída no se muestra en verde: el semáforo dice «sin dato». Los fundamentos de la ficha del indicador están en «[Definir indicadores](https://aaramirez.github.io/definicion-de-indicadores/03-la-ficha-tecnica.html)».

## Evaluación

¿Cómo se prueba que S01 mejora algo? Hay tres pruebas, de menor a mayor peso. **Antes y después, con sus límites:** el EBITDA se publicaba el día 15 y se corregía dos veces por trimestre; ahora sale el día 8 y no se ha corregido desde febrero. Pero no hay un grupo de control (*control group*): es una sola empresa. **Calidad del puente:** la diferencia sin explicar bajó de US$25.000 (enero) a US$100 (septiembre). **Calidad del pronóstico:** el agente analista pronostica el EBITDA del mes siguiente con el ingreso de S02 y el OPEX de S03; entre abril y septiembre, su error medio fue del 1,1 % (un dato ilustrativo del caso).

Los **límites de la evaluación** son los del contrato: una reducción de diferencias lograda dejando de investigar no cuenta. Y como el margen sube por causas ajenas a S01 (S02 crece, S03 ahorra), S01 **no se atribuye** la mejora del EBITDA: se atribuye la calidad de la cuenta. Es una regla de **atribución** (*attribution*) para evitar el **doble conteo** (*double counting*): el mismo dólar de mejora no puede ser de S01, S02 y S03 a la vez.

## Aprendizaje y gobierno

Dos aprendizajes cambiaron reglas. `APR-S01-001`: el impuesto de los planes «+ Voz» se calculaba con otra tarifa en el BSS; se corrigió y se agregó una prueba automática. `APR-S01-002`: el programa de implantación escondía el avance de la operación; desde marzo se publica también el EBITDA sin programa. Cada cambio se versiona: el contrato pasó de `CR-S01 v1` a `v2` en febrero.

El **gobierno** de S01: revisión trimestral con D05, que recibe el desempeño económico observado (R070); y criterios de rediseño: si la diferencia sin explicar supera US$10.000 en dos cierres seguidos, se revisa la conciliación; si el sistema no cambia ninguna decisión en un año, se fusiona con T10.

## Cómo se implementa, paso a paso

El capítulo [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) explica el método de ocho etapas. S01 cerró siete.

| Etapa | Qué se hace | Quién | Cuánto tarda | Criterio que cierra |
|---|---|---|---|---|
| 1. Definir | Nombrar dueña; línea base 1.352 y 37,0 %; contrato `CR-S01` | Amalia Cortés, Alicia Ferrán | 3 semanas | Contrato con dueña y fuente |
| 2. Modelar | Identidad y cinco factores; qué no se sabe | Amalia Cortés, Mariela | 3 semanas | Resultado comprendido |
| 3. Diseñar | Intervenciones, roles, límites y contratos con S02, S03, T10, D02 | Amalia Cortés | 4 semanas | Modelo operativo aprobado |
| 4. Instrumentar | Conciliación automática; indicadores; agentes en modo sombra | T01, T09, T03 | 8 semanas | Observable |
| 5. Implementar | Cierre conciliado con regla de publicación | Amalia Cortés, Esther Campos | 4 semanas | Operativo |
| 6. Validar | Comparar puente y libro mayor; revisar límites | Mariela, `ag-s01-evaluador` | 3 meses | Efectivo |
| 7. Operar | Cierre mensual día 8; excepciones registradas | Amalia Cortés | continuo | Bajo control |
| 8. Evolucionar | Cambiar política y metas con lo aprendido | D05, D01 | anual | Adaptativo |

La columna «Cuánto tarda» da el calendario de cada etapa con sus pasos en paralelo; los plazos de cada paso en el laboratorio de abajo no se suman uno tras otro.

> **Laboratorio interactivo: La lista de implantación de S01**
>
> Marca los pasos cumplidos y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Parte de «Diciembre de 2027» y verás por qué S01 cerró siete etapas: lo que falta es lo que se aprende con un año de operación.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/19-s01-rentabilidad-operativa.html#19-lab-3

## La tecnología que lo sostiene

| Pieza | Dónde vive | Ejemplos del mercado, a diciembre de 2026 |
|---|---|---|
| Libro mayor y plan de cuentas | ERP | SAP S/4HANA, Oracle NetSuite, Odoo |
| Ingresos por cliente y plan | BSS (facturación) | el BSS del operador; véase «[Arquitectura de los sistemas de un telco](https://aaramirez.github.io/arquitectura-de-sistemas-telco/)» |
| Plan financiero y escenarios | Hoja versionada o módulo del ERP | los mismos ERP |
| Conciliación y puente | Plataforma de datos | dbt y Apache Airflow sobre PostgreSQL o Snowflake |
| Tablero del cierre | **BI** (*Business Intelligence*, inteligencia de negocio) | Power BI, Tableau, Metabase, Apache Superset |
| Registro de explicaciones y decisiones | Registro de la **gestión de sistemas empresariales** (*ESM, Enterprise System Management*) | capítulo [55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html) |
| Agentes | Plataforma de agentes | LangGraph, Strands Agents |

Las marcas son ejemplos públicos, no una recomendación. El árbol de valor y la atribución sin doble conteo se tratan a fondo en «[Árboles de valor](https://aaramirez.github.io/arboles-de-valor/)».

## Traspaso

**Decisiones tomadas:** `DEC-S01-001` (el EBITDA es ingreso reconocido recurrente sin impuesto menos OPEX elegible, antes de depreciación, intereses e impuestos); `DEC-S01-002` (una diferencia sin explicar de más de US$10.000 detiene el cierre); `DEC-S01-003` (las comisiones por altas y el programa de implantación van a gasto del mes, con revisión en 2028).

**Pendientes:** `DEC-S01-004`, meta de margen y su método (D01); revisar `DEC-S01-003`, porque la norma de ingresos de contratos con clientes (**NIIF 15**, en inglés *IFRS 15*, *International Financial Reporting Standard*, norma internacional de información financiera) permite capitalizar las comisiones; la definición de ingreso (MRR contra reconocido) sigue en `DEC-D01-001`.

**Supuestos:** el ingreso reconocido se aproxima con el MRR de cierre dividido entre 1,15 (sin prorrateo); la diferencia de enero (US$25.000) y el error del pronóstico (1,1 %) son ilustrativos.

**Solicitudes a otros sistemas:** a S02, el puente por movimiento sin impuesto el día 5; a S03, los ahorros con dos facturas; a T10, el cierre el día 3 con la política contable por escrito; a D05, la revisión de la doble función de Amalia (S01 y D03).

**El expediente para descargar:** al pie está el enlace «Descargar en Markdown», con este capítulo como plantilla de los 13 documentos.

La idea clave: **un resultado financiero solo es confiable cuando cada dólar de diferencia entre un mes y el siguiente tiene una explicación, y el cierre no sale hasta que la suma cuadra.**

### Pruébate

- **¿Por qué el ingreso reconocido de diciembre de 2026 es US$3.652.000 si el MRR es US$4.200.000?**
  Respuesta: Porque el MRR incluye el impuesto del 15 %: 4.200 ÷ 1,15 = 3.652. El ingreso contable no lo incluye.
- **El EBITDA subió 272 de diciembre de 2026 a septiembre de 2027 y el ingreso, 490. ¿Cuánto fue el OPEX y cuánto es el margen incremental?**
  Respuesta: El OPEX subió 218 (490 − 272); el margen incremental es 272 ÷ 490 = 55,5 %.
- **¿Qué pasa si el puente explica 261 y el EBITDA cambió 272?**
  Respuesta: Hay 11 sin explicar, más de US$10.000: el cierre se detiene hasta encontrar la causa.
- **Un agente encuentra un asiento mal registrado. ¿Lo corrige?**
  Respuesta: No: un asiento lo cambia una persona de T10. El agente marca la diferencia y la explica.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué diferencia hay entre el ingreso reconocido y el ingreso facturado, y por qué un operador de telecomunicaciones los ve distintos?
   Pista: busca «reconocimiento de ingresos NIIF 15 telecomunicaciones».
2. ¿Qué es el EBITDA ajustado y por qué algunas empresas lo publican?
   Pista: busca «adjusted EBITDA critics».
3. ¿Qué es una conciliación contable y qué diferencias típicas se encuentran?
   Pista: busca «reconciliation accounting reconciling items».
4. ¿Qué es el apalancamiento operativo y por qué hace que el margen suba cuando crece el ingreso más rápido que los costos fijos?
   Pista: busca «operating leverage explained».

### Para saber más

- [EBITDA](https://en.wikipedia.org/wiki/EBITDA) · artículo de referencia
- [NIIF 15: ingresos de contratos con clientes](https://www.ifrs.org/issued-standards/list-of-standards/ifrs-15-revenue-from-contracts-with-customers/) · norma
- [Reconocimiento de ingresos](https://en.wikipedia.org/wiki/Revenue_recognition) · artículo de referencia
- [Árboles de valor](https://aaramirez.github.io/arboles-de-valor/) · curso
