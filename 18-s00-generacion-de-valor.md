---
titulo: "S00 Generación de Valor Empresarial"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 18 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/18-s00-generacion-de-valor.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# S00 Generación de Valor Empresarial

*El lunes 20 de septiembre de 2027, a las 9:00, Osvaldo Reyes tiene sobre la mesa de la reunión de bloqueos dos pedidos para las mismas 40 jornadas de cuadrilla de la semana siguiente: instalar 160 altas pendientes o reparar a 120 clientes con fallas recurrentes. La primera deja más valor en dólares; la segunda protege un límite del que depende todo el año. Para decidir sin que gane el que grita más, hace falta un criterio que viva por encima de cada sistema: el de S00, el sistema que cuida el valor sostenible de la empresa y no solo su EBITDA. Este capítulo es su expediente, con una advertencia: a diciembre de 2027 todavía no tiene una meta de valor aprobada, y aquí se dice por qué y cómo se fija. Harás dos laboratorios, la lista de implantación y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/18-s00-generacion-de-valor.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El lunes 20 de septiembre de 2027, a las 9:00, **Osvaldo Reyes**, director de operaciones de **Fibra Ejemplo**, abre la reunión semanal de bloqueos entre sistemas. Fibra Ejemplo es un operador de fibra **ficticio**: su historia, sus personas y todas sus cifras están inventadas para enseñar, y lo que sigue ocurre entre enero de 2027 y marzo de 2028. Sobre la mesa hay dos pedidos para las mismas 40 jornadas de cuadrilla de la semana siguiente. **Mariana Lozano**, jefa de marketing, quiere instalar 160 altas que están pendientes: son US$6.720 de **MRR** (*Monthly Recurring Revenue*, ingreso recurrente mensual) nuevo al mes (160 × US$42). **Renata Silva**, líder de retención, quiere reparar a 120 clientes con fallas recurrentes, de los que unos 24 se darían de baja si nadie los atiende. Las dos tienen razón y las dos tienen un contrato firmado. Faltan cuadrillas para ambos.

Osvaldo no decide por simpatía ni por volumen de voz. Decide con un criterio de dos pasos que todavía es un borrador: lo escribieron Alicia Ferrán y Silvana Ocampo en la ola 2 para las reuniones de D04, y seis semanas después, el lunes 1 de noviembre, pasó a ser el centro de un sistema con nombre propio: **S00, Generación de Valor Empresarial**. Este es su expediente. Como todos los de la parte 4 sigue la anatomía de la **ficha de arquitectura del sistema** (*FAS, System Architecture Sheet*; la sigla FAS se usa como nombre propio del modelo; el capítulo [9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html) la explica): cada sección es uno o más de los 13 documentos y todo se puede descargar en Markdown. Para saber cómo se lee un expediente, ve el capítulo [17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html).

## La idea con una analogía, y qué no es este sistema

> **Imagínalo así.** El dueño de un restaurante cierra el mes con la mayor ganancia de su historia. No pagó el mantenimiento de la cocina, no cambió los extintores, despidió al cocinero que sabía hacer el plato estrella y dejó de renovar la vajilla. El contador aplaude. Seis meses después, la cocina se descompone, los clientes fieles se van y el local pierde más de lo que ahorró. Ganar dinero este mes no es lo mismo que tener un negocio que valga más el mes que viene. Quien cuida eso no es el contador ni el cocinero: es el dueño, que mira a la vez la ganancia, la caja, los clientes, los riesgos y la cocina.

S00 es ese dueño mirando todo a la vez. Es un **sistema orientado a resultados** (*outcome-oriented system*): personas, agentes de **IA** (*artificial intelligence*, inteligencia artificial), reglas e interfaces con un **resultado** (*outcome*) propio, un dueño y un **ciclo cerrado** (*closed loop*). Su resultado es el **valor económico sostenible** de Fibra Ejemplo: no solo el EBITDA (*Earnings Before Interest, Taxes, Depreciation and Amortization*, resultado antes de intereses, impuestos, depreciación y amortización) del mes, sino ese EBITDA **junto con** la caja que deja, la calidad con que se obtiene, el riesgo que se asume y la continuidad de la planta.

Qué **no** es S00, con la prueba del capítulo [6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html):

- **No es la dirección general ni un departamento.** Alberto Lugo, el director general, es su dueño, pero S00 es un resultado con su criterio, no una oficina.
- **No es el comité de dirección.** Ese es D01, que decide la estrategia. S00 le da un criterio y una medida; D01 decide.
- **No es un tablero ni un software.** El tablero es una pieza del sistema. Sobre el software del operador, véase «[Arquitectura de los sistemas de un telco](https://aaramirez.github.io/arquitectura-de-sistemas-telco/)»; los «sistemas» de software no son los sistemas de este caso.
- **No es el EBITDA.** El EBITDA es el resultado de S01. S00 lo usa como uno de cinco pisos.
- **No es una lista de tareas.** No instala ni repara nada; dice cuándo conviene una cosa y cuándo otra.

Un antecedente público ayuda a ubicarlo. En su **modelo de sistema viable** (*Viable System Model*), Stafford Beer llamó «función de política» a la que equilibra el presente de la operación con el futuro de la inteligencia y fija la identidad de la organización; el capítulo [3](https://aaramirez.github.io/telco-red-de-sistemas/03-la-empresa-como-sistema-viable.html) lo cuenta. En este caso, S00 y D01 cumplen juntos esa función ([modelo de sistema viable](https://en.wikipedia.org/wiki/Viable_system_model)). Y como siempre: el modelo de 35 sistemas, la ficha de 12 componentes y las 8 etapas son **una propuesta de este caso, no una norma**.

## Ficha ejecutiva

| Campo | Valor |
|---|---|
| Sistema | S00 Generación de Valor Empresarial (`SYSTEM.md`, `FAS_EXEC`) |
| Propósito | Integrar el valor sostenible de la empresa y arbitrar los resultados que chocan entre sí |
| Dueño del resultado (*outcome owner*) | Alberto Lugo, director general |
| Resultado principal | `KPI.S00.PISOS_CUMPLIDOS`: pisos que se cumplen a la vez, de 5 |
| Línea base (*baseline*) | 4 de 5 en diciembre de 2026 (falla el piso de clientes: 1.500 bajas contra un máximo de 499) |
| Meta (*target*) | **Sin meta numérica de valor aprobada.** Meta propuesta: 5 de 5 durante seis meses seguidos |
| Real | 5 de 5 en septiembre, octubre, noviembre y diciembre de 2027 (cuatro meses) |
| Decisión pendiente | `DEC-S00-001`: aprobar los cinco pisos y la definición de «valor» |
| Límites | Ningún piso se compensa con otro; nadie decide solo lo que rompe un piso |
| Ola e hito | Ola 4; empezó el lunes 1 de noviembre de 2027 |
| Estado | Etapa 2 cerrada (resultado comprendido); falta el diseño aprobado |

**Próximos criterios de aceptación:** pisos y definición de valor aprobados por D01 (cierra la etapa 3); seis meses seguidos con 5 de 5 (se cumplirían en febrero de 2028 si se sostiene el **churn**, la tasa mensual de bajas); una decisión de arbitraje evaluada seis meses después.

Una advertencia de honestidad: S00 es el sistema donde más se nota que el caso es una propuesta. La dirección fijó tres metas el lunes 4 de enero de 2027: churn menor al 0,5 %, ingresos +5 % al mes y un EBITDA explicable. Ninguna es una meta de valor. Por eso S00 es el menos avanzado de los cuatro sistemas de resultados económicos: sabe cómo medir, pero todavía no tiene una meta de valor que la dirección haya aprobado (S01, S02 y S03 sí tienen contratos operando; la meta de EBITDA, en cambio, tampoco está fijada).

## Identidad y límites

El propósito de S00 es integrar el valor sostenible de la empresa y arbitrar los resultados conflictivos. «Arbitrar» no significa mandar sobre los demás: significa tener **un criterio escrito** para cuando rentabilidad, crecimiento y eficiencia piden cosas opuestas, de modo que la decisión no dependa de quién argumenta mejor.

| Dentro de S00 | Fuera de S00 |
|---|---|
| La definición de valor y de los cinco pisos | El cálculo del EBITDA (S01) |
| El criterio de arbitraje (compuertas, luego valor) | El crecimiento del MRR (S02) y el **OPEX** (*operating expenditure*, gasto operativo) (S03) |
| El portafolio de intervenciones y su priorización | La estrategia y el rumbo (D01) |
| La revisión trimestral de capacidad y rediseños | La asignación del dinero (D03) y la resolución de bloqueos (D04) |

Los vecinos de S00 están en la primera figura. Recibe dos relaciones: **R003**, la rentabilidad operativa que le entrega S01 (de contribución operativa), y **R061**, la dirección del valor que le fija D01 (de gobierno). **No entrega ninguna**: el registro del caso no le da relaciones de salida. Eso es un hueco que conviene decir en voz alta: el criterio de S00 llega a los demás sistemas porque D04 lo aplica cuando arbitra y D01 lo usa cuando decide, no por una relación propia. Proponer una relación de retroalimentación hacia D01 es una solicitud del traspaso, no un hecho.

*Diagrama: **Los vecinos de S00.** S00 al centro. A la izquierda lo que recibe: R003, rentabilidad operativa (de S01, contribución operativa, verde) y R061, dirección del valor (de D01, gobierno, negro). A la derecha, un recuadro punteado: S00 no tiene relaciones de salida en el registro; su criterio llega a los otros sistemas cuando D04 arbitra y D01 decide. Abajo, la leyenda de los cinco tipos de relación.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/18-s00-generacion-de-valor.html#18-diagrama-1))

## Contrato de resultados

El **contrato de resultados** (*outcome contract*) de S00, `CR-S00 v1` (versión propuesta), tiene un indicador principal que no es un monto sino un conteo: cuántos de los cinco pisos se cumplen en el mes. La razón es una advertencia vieja, la **ley de Goodhart** (1975, en la formulación de Marilyn Strathern, 1997): cuando una medida se vuelve la meta, deja de ser una buena medida ([ley de Goodhart](https://en.wikipedia.org/wiki/Goodhart%27s_law)). Si el único número del director general fuera el EBITDA, todos aprenderían a subirlo recortando lo que no se ve. Con cinco pisos, recortar el mantenimiento sube un piso y rompe otro, y eso aparece en el tablero el mismo día.

| Campo | `KPI.S00.PISOS_CUMPLIDOS` |
|---|---|
| Fórmula | Número de pisos cumplidos en el mes, de 5 |
| Universo | La empresa completa, mes calendario cerrado |
| Fuente | Cierre conciliado de S01 (día 8 hábil), bajas del **BSS** (*Business Support Systems*, sistemas de apoyo al negocio: facturación y clientes) y el **CRM** (*Customer Relationship Management*, gestión de la relación con el cliente), registro de riesgos de T06 |
| Línea base | 4 de 5 (diciembre de 2026) |
| Meta propuesta | 5 de 5, seis meses seguidos |
| Umbrales | Verde 5 de 5; amarillo 4 de 5 con plan; rojo 3 o menos, o cualquier piso roto dos meses seguidos |
| Límites | Ningún piso compensa a otro; las definiciones se congelan por versión |

**Los cinco pisos propuestos** (una propuesta de `DEC-S00-001`, todavía sin aprobar por D01):

| Piso | Indicador | Límite propuesto | Dueño del dato |
|---|---|---|---|
| Rentabilidad | Margen EBITDA | 35 % o más (la base es 37,0 %) | S01 |
| Caja | Caja libre ÷ EBITDA | 50 % o más | T10 |
| Clientes | Bajas del mes | Máximo estricto de la meta de la dirección (499 con 100.000 clientes) | I02 |
| Riesgo | Hallazgos graves abiertos de T06 | 0 | T06 |
| Continuidad | Inversión en planta de red | 75 % o más de lo planeado (US$112.500 de US$150.000 al mes) | T07 |

La **caja libre** (*free cash flow*, flujo de caja libre) que usa el caso es una simplificación: EBITDA menos CAPEX (*capital expenditure*, inversión), antes de impuestos, intereses y capital de trabajo ([flujo de caja libre](https://en.wikipedia.org/wiki/Free_cash_flow)). El CAPEX de Fibra Ejemplo es de **US$220 por alta** (ONT, router, materiales y acometida que quedan en la casa del cliente) más **US$150.000 al mes** de planta (**OLT**, *Optical Line Terminal*, terminal de línea óptica; troncal y ductos). Con las 1.800 altas de diciembre de 2026, el CAPEX es 396.000 + 150.000 = **US$546.000** y la caja libre, 1.352 − 546 = **US$806.000**, el 59,6 % del EBITDA. En septiembre de 2027, con 2.500 altas, es 550 + 150 = US$700.000 y la caja libre, 1.624 − 700 = **US$924.000** (56,9 %). Observa algo: **más altas dan más MRR y más EBITDA, pero también más CAPEX**. Crecer cuesta caja.

*Diagrama: **Los cinco pisos en septiembre de 2027.** Una barra por piso contra su límite (la raya naranja): margen EBITDA 39,2 % contra un piso de 35 %; caja libre sobre EBITDA 56,9 % contra 50 %; 535 bajas contra un máximo de 545; cero hallazgos graves de riesgo; inversión en planta de US$150.000 contra un piso de US$112.500. Los cinco cumplen. Los límites son propuestos y están pendientes de aprobación.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/18-s00-generacion-de-valor.html#18-diagrama-2))

**No hay meta numérica de valor, y no se inventa una.** El método para fijarla, que `DEC-S00-001` propone para el comité de dirección de enero de 2028, tiene cuatro pasos: (1) definir «valor» (por ejemplo, la caja libre de los próximos 12 meses con el churn y el margen vigentes); (2) fijar la línea base con 12 meses de cierres conciliados; (3) elegir la meta como una trayectoria con piso, no como un número suelto; (4) probar que cabe en los pisos con las hipótesis del modelo causal.

### Práctica (en la terminal): Contar los pisos de cada mes de 2027

Vas a correr un script de Python (solo la biblioteca estándar, sin instalar nada) que toma los datos del caso, calcula los cinco pisos mes por mes y dice cuántos se cumplen. Necesitas Python 3. Guarda el script como `cinco_pisos.py`.

```
# Los cinco pisos de S00 mes a mes (datos del caso, miles de US$)
MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"]
INGRESO = [3663, 3683, 3713, 3808, 3860, 3920, 3988, 4062, 4142, 4227, 4317, 4411]
OPEX = [2318, 2389, 2403, 2418, 2435, 2454, 2474, 2495, 2518, 2542, 2566, 2592]
ALTAS = [1800, 1850, 1900, 2000, 2100, 2200, 2300, 2400, 2500, 2600, 2700, 2800]
BAJAS = [1500, 1304, 1089, 895, 760, 666, 613, 569, 535, 522, 521, 531]
LIMITE = [499, 501, 504, 508, 513, 520, 528, 536, 545, 555, 565, 576]

CAPEX_ALTA = 0.220   # miles de US$ por alta: equipos y acometida
CAPEX_RED = 150      # miles de US$ al mes en planta
PISOS = {"margen": 35.0, "conversion de caja": 50.0, "planta": 0.75 * CAPEX_RED}

print("mes  margen  caja/EBITDA  bajas/limite  pisos")
for i, mes in enumerate(MESES):
    ebitda = INGRESO[i] - OPEX[i]
    margen = ebitda / INGRESO[i] * 100
    capex = CAPEX_ALTA * ALTAS[i] + CAPEX_RED
    conversion = (ebitda - capex) / ebitda * 100
    cumple = [
        margen >= PISOS["margen"],
        conversion >= PISOS["conversion de caja"],
        BAJAS[i] <= LIMITE[i],
        True,   # riesgo: sin hallazgos graves abiertos (dato de T06, supuesto)
        CAPEX_RED >= PISOS["planta"],
    ]
    print(f"{mes}  {margen:5.1f} %   {conversion:5.1f} %    {BAJAS[i]:4d}/{LIMITE[i]:3d}     {sum(cumple)} de 5")
```

```
# Windows
python cinco_pisos.py

# macOS y Linux
python3 cinco_pisos.py
```

1. Corre el script y mira la última columna. Anota en qué mes pasa de 4 a 5.
2. Cambia `CAPEX_ALTA` a 0.400 y vuelve a correr: mira qué piso se acerca a su límite.
3. Cambia `PISOS["margen"]` a 38.0 y observa cuántos meses cumplían.

**Qué observar:** de enero a agosto falla un solo piso, el de clientes (las bajas superan el máximo estricto), mientras la rentabilidad y la caja cumplen; desde septiembre cumplen los cinco. El margen de febrero (35,1 %) roza su piso: un EBITDA alto con una sola medida habría ocultado ese mes. Con un CAPEX por alta más caro, crecer empieza a comerse la caja: es el costo de las altas que el EBITDA no muestra.

> **Laboratorio interactivo: Valor no es EBITDA**
>
> Recorta mantenimiento y atención y aplaza inversión en planta, y mira cuatro pisos a la vez: el EBITDA del mes sube, pero el valor a 12 meses, las bajas y la continuidad cuentan otra historia. Parte de septiembre de 2027 y prueba el recorte de mantenimiento más pequeño que rompa un piso.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/18-s00-generacion-de-valor.html#18-lab-1

## Modelo causal

El **modelo causal** (*causal model*) de S00 separa lo que es una cuenta de lo que es una hipótesis. La cuenta: **caja libre = EBITDA − CAPEX**, y **EBITDA = ingreso reconocido − OPEX elegible** (el capítulo [14](https://aaramirez.github.io/telco-red-de-sistemas/14-el-arbol-de-valor.html) arma el árbol completo). Las hipótesis son las que conectan decisiones de hoy con pisos de mañana: si recorto mantenimiento, ¿cuándo suben las fallas, y con ellas las bajas?

| Factor | Efecto en el valor sostenible | Rezago | Control | Evidencia |
|---|---|---|---|---|
| Rentabilidad (EBITDA y margen) | + | 1 mes | influenciable | identidad contable; la define S01 |
| Caja libre (EBITDA − CAPEX) | + | 1 mes | influenciable | identidad contable; la mide T10 |
| Capital empleado (CAPEX por alta y planta) | − | 3 a 12 meses | directo | cuenta del caso: US$220 por alta |
| Riesgo regulatorio y financiero | − | variable | influenciable | registro de T06; sin hallazgos graves hoy |
| Satisfacción y churn | + | 2 a 3 meses | influenciable | piloto de I02 (6,0 % contra 9,5 % a 90 días) |
| Resiliencia de la planta | + | 3 a 6 meses | influenciable | **hipótesis**: 2 bajas más por cada US$1.000 menos de mantenimiento |

**Un indicador adelantado** (*leading indicator*) avisa antes: las fallas recurrentes, la lista de clientes con tres o más fallas en 30 días. **Uno rezagado** (*lagging indicator*) confirma después: el EBITDA y el churn del mes. S00 mira los dos, porque el que llega tarde es el que ya no se puede corregir. Ojo con el **valor de un cliente**: con un margen de contribución del 60 % sobre su ingreso sin impuesto (US$37,21 en septiembre) durante 36 meses, un cliente vale unos **US$804**. Es un supuesto del caso, y por eso la figura dice «hipótesis»: sirve para comparar opciones, no para prometer un resultado.

*Diagrama: **El modelo causal de S00.** Seis factores, uno por fila, llevan al valor económico sostenible: rentabilidad (+, 1 mes), caja libre (+, 1 mes), capital empleado (−, 3 a 12 meses, control directo), riesgo (−), satisfacción y churn (+, 2 a 3 meses) y resiliencia de la planta (+, 3 a 6 meses). El cuadro verde o naranja entre cada factor y el resultado dice si suma o resta. Las dos primeras flechas son identidades contables; el resto son hipótesis con evidencia parcial.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/18-s00-generacion-de-valor.html#18-diagrama-3))

## Intervenciones y modo de operación

S00 tiene cuatro **intervenciones** (*interventions*), cada una con su disparador, su costo, su efecto y la forma de revertirla. La **palanca** (*lever*) es el portafolio y el árbitro, no un proceso operativo.

| ID | Intervención | Disparador | Costo | Efecto esperado | Reversión |
|---|---|---|---|---|---|
| `INT-S00-01` | Priorizar el portafolio de intervenciones por valor, con los pisos como compuerta | Revisión trimestral de D01 | Horas de dirección (sin OPEX nuevo) | Menos pilotos sueltos; más recursos en lo que mueve el valor | Volver al orden anterior por decisión de D01 |
| `INT-S00-02` | **Arbitrar** un conflicto entre sistemas con el criterio de dos pasos | Un pedido de D04 que rompe un piso o supera su autoridad | 1 hora de D04 | Decisión registrada con las opciones descartadas | Se reabre en la reunión siguiente con evidencia nueva |
| `INT-S00-03` | Revisar la capacidad y la estrategia contra los pisos | Un piso en amarillo dos meses seguidos | Estudio de D05 | Detectar el límite antes de romperlo (p. ej. la saturación de la red) | Retirar el cambio propuesto |
| `INT-S00-04` | Decidir rediseños del propio mapa (fusionar, dividir, retirar sistemas) | Propuesta de D05 | Horas de dirección | Un mapa que sigue el valor, no el organigrama | Volver a la versión anterior del mapa |

**El criterio del árbitro, en dos pasos.** Primero, **los pisos son una compuerta**: una opción que rompe un piso no compite, por mucho dinero que ofrezca. Segundo, entre las opciones que pasan, gana la de mayor **valor a 12 meses**: lo que deja menos lo que cuesta (inversión, mano de obra y valor de los clientes que se pierden). Si ninguna opción pasa los pisos o la decisión supera la autoridad de D04, el caso sube a D01.

La decisión del 20 de septiembre, tomada con el borrador del criterio, fue así. Con 40 jornadas, cada una instala 4 altas (cada alta cuesta US$139 de mano de obra y US$220 de equipos y deja US$804 de valor) o repara a 3 clientes con fallas recurrentes (US$95 por reparación; uno de cada cinco se iría). El pronóstico de octubre sin reparar a nadie era de **566 bajas**, contra un máximo de **555**. Instalar todo vale unos US$71.000 a 12 meses; reparar todo, unos US$8.000. Solo por valor, ganaba instalar. Pero el pedido de instalar rompía el piso de clientes, y eso lo saca de la compuerta. Con la cuenta de las reparaciones (cada una evita 0,6 bajas por jornada: 566 − 0,6 × jornadas ≤ 555) hacen falta **19 jornadas de reparación como mínimo**. Osvaldo asignó 19 a reparar y 21 a instalar: unos US$41.000 de valor, US$30.000 menos que el máximo teórico, que es lo que cuesta respetar el límite. Se registró en noviembre, cuando el registro de la **gestión de sistemas empresariales** (*ESM, Enterprise System Management*) incorporó a S00, como `DEC-S00-002`.

*Diagrama: **El árbitro de S00 en cuatro pasos.** (1) Llega el conflicto a D04, el lunes a las 9:00: I01 pide 40 jornadas para instalar y G02 e I02, para reparar. (2) Se aplican los pisos: la opción que rompe uno no compite. (3) Entre las que quedan se compara el valor a 12 meses. (4) D04 decide, con el contrato de interfaz de cada extremo a la vista. Abajo, la salida: si ninguna opción cumple los pisos o se supera la autoridad de D04, el caso sube a D01. Todo queda registrado y se revisa en el comité de resultados.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/18-s00-generacion-de-valor.html#18-diagrama-4))

> **Laboratorio interactivo: El árbitro**
>
> Dos sistemas piden las mismas 40 jornadas de cuadrilla: instalar altas o reparar fallas recurrentes. Reparte las jornadas y mira qué ven S01, S02, S03 y S00. Prueba «Solo el valor», después «El criterio de S00», y compara cuánto vale cumplir el límite.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/18-s00-generacion-de-valor.html#18-lab-2

> **En Fibra Ejemplo.** Episodio de Fibra Ejemplo. Con las 19 jornadas de reparación, las bajas de octubre fueron 522 contra un máximo de 555 (otras medidas del mes, como la ampliación del piloto de retención, ayudaron). Noviembre y diciembre también cerraron por debajo. Si Osvaldo hubiera instalado las 40 jornadas, el máximo de octubre habría quedado en riesgo y, con él, el criterio de los seis meses seguidos: un año de trabajo de I02 por unos US$30.000 de valor teórico.

## Capacidades

Las **capacidades** (*capabilities*) de S00 salen del modelo causal y de las intervenciones, no de cargos.

| Capacidad | Tipo | Existe hoy | Quién la presta | Brecha |
|---|---|---|---|---|
| Cierre mensual conciliado | Datos | Sí, desde febrero de 2027 | S01 y T10 | Ninguna |
| Medición de bajas por causa y de clientes | Datos | Sí | T01 e I02 | Ninguna |
| Registro de riesgos graves | Datos | Parcial: T06 está en la ola 3 | T06 | Cierre de la ola 3 |
| Simulación de escenarios con las hipótesis del modelo | IA y datos | Prototipo en **modo sombra** (*shadow mode*: calcula, pero no recomienda en producción) | T03 y T01 | Calibrar las hipótesis con 12 meses |
| Criterio de arbitraje escrito y versionado | Conocimiento | Borrador `v0.3` | D02 | Aprobación de D01 |
| Registro de decisiones | Tecnología | Sí | Registro ESM | Ninguna |
| Revisión trimestral con D05 | Humana | Empieza en la ola 4 | D05 | Primera revisión |

La capacidad que más falta es la **calibración**: las hipótesis del modelo (dos bajas más por cada US$1.000 menos en mantenimiento, el valor de un cliente en US$804) todavía no tienen 12 meses de datos que las confirmen. Hasta entonces, el árbitro las usa con etiqueta de supuesto.

## Roles

El dueño del resultado de S00 es una persona: **Alberto Lugo**, el director general. Los demás roles contribuyen sin pasar a depender de él. El organigrama sigue igual; los sistemas se le agregan.

| Rol | Persona o agente | Dedicación | Hace |
|---|---|---|---|
| Dueño del resultado | Alberto Lugo | 10 % | Aprueba pisos y criterio; decide lo que rompe un piso |
| Dueños de los resultados económicos | Amalia Cortés (S01), Ciro Bermúdez (S02), Emilio Duarte (S03) | 5 % cada uno | Entregan su resultado y proponen compensaciones |
| Coordinación | Alicia Ferrán (D02) | 15 % | Convoca el comité de resultados y lleva la cadencia |
| Arquitectura | Silvana Ocampo (D05) | 10 % | Revisa trimestralmente el diseño |
| Resolución de bloqueos | Osvaldo Reyes (D04) | 5 % | Aplica el criterio de arbitraje |
| Analista de valor | El analista que T01 asigna | 10 % | Mantiene escenarios e hipótesis |
| Observador | `ag-s00-observador` | Continuo | Consolida los cinco pisos el día 8 hábil |
| Analista causal | `ag-s00-analista` | Bajo demanda | Simula una decisión con las hipótesis del modelo |
| Evaluador | `ag-s00-evaluador` | Mensual | Compara lo previsto con lo ocurrido a seis meses |

Los agentes están en modo sombra desde noviembre: calculan, no recomiendan en producción. Un agente nunca cambia sus propios límites ni decide algo irreversible sin aprobación humana. La suma de dedicaciones de cada persona, con sus demás sistemas, la controla D03: Amalia Cortés, por ejemplo, tiene S01 y D03.

## Interfaces

Las **interfaces** (*interfaces*) de S00 son dos, y las dos entran. El **contrato de interfaz** (*interface contract*) de cada una nombra a los dos dueños; el capítulo [11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html) explica los cinco tipos.

| Relación | De | Tipo | Qué fluye | Contrato `CI-` | Compromiso |
|---|---|---|---|---|---|
| R003 | S01 Rentabilidad Operativa | Contribución operativa | EBITDA y margen conciliados, con el puente | `CI-R003` | El día 8 hábil, con la diferencia sin explicar menor a US$10.000 |
| R061 | D01 Dirección Estratégica | Gobierno | Rumbo, prioridades y los límites que sube la dirección | `CI-R061` | Revisión trimestral; respuesta a un caso escalado en 10 días hábiles |

S00 **no entrega** ninguna relación. Es el extremo del mapa: todo lo económico llega a él y nada sale porque, en este diseño, el criterio se aplica donde se decide (D04 y D01). Una relación de retroalimentación de S00 hacia D01 («valor y pisos del mes») es una solicitud pendiente de aprobación.

## Recursos

S00 no tiene línea propia en el OPEX: se sostiene con tiempo de personas que ya existen y con el registro ESM, la plataforma de datos y los agentes que paga el programa de implantación (US$60.000 al mes en total; el capítulo [54](https://aaramirez.github.io/telco-red-de-sistemas/54-la-hoja-de-ruta.html) lo desglosa). Lo que sí gobierna es el **CAPEX** de la empresa, y por eso la tabla de recursos es sobre dinero:

| Concepto | Dic. 2026 | Sep. 2027 | Dic. 2027 |
|---|---|---|---|
| EBITDA (miles de US$) | 1.352 | 1.624 | 1.819 |
| Altas del mes | 1.800 | 2.500 | 2.800 |
| CAPEX en altas (US$220 cada una) | 396 | 550 | 616 |
| CAPEX en planta | 150 | 150 | 150 |
| **CAPEX total** | **546** | **700** | **766** |
| **Caja libre** | **806** | **924** | **1.053** |
| Caja libre ÷ EBITDA | 59,6 % | 56,9 % | 57,9 % |

La capacidad de S00 es la atención de la dirección: un comité mensual y un arbitraje de una hora por conflicto. Si los conflictos llegan a más de dos por semana, el criterio ya no alcanza y el problema es de diseño (de D05), no de agenda.

## Decisiones y autonomía

Los cuatro niveles de autonomía (el capítulo [12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html) los define) quedan así en S00. **Escalamiento** (*escalation*) es subir una decisión al nivel que tiene la autoridad.

| Nivel | Quién | Qué decide |
|---|---|---|
| 1. Automático | `ag-s00-observador` | Calcular y publicar los cinco pisos; marcar un piso en amarillo o en rojo |
| 2. Operativo | El analista de valor que T01 asigna | Actualizar escenarios; proponer una compensación dentro de los pisos |
| 3. Dueño | Alberto Lugo | Aprobar una excepción de un mes a un piso, con plan; fijar la versión del criterio |
| 4. Gobierno | D04, D03, D02, D01 | D04: arbitrar un conflicto que no rompe pisos. D03: mover dinero entre sistemas. D01: cambiar un piso, una meta o la estrategia |

**Lo que un agente nunca hace:** cambiar un piso, aplazar una inversión, recortar un presupuesto o decidir un arbitraje. Recomienda con las cuentas y las opciones descartadas; decide una persona.

## Observabilidad

La **observabilidad** (*observability*) de S00 es un tablero de cinco semáforos y un historial de decisiones. Si falta un dato, el semáforo no es verde: dice «sin dato».

| Indicador | Tipo | Fuente | Frecuencia | Alerta |
|---|---|---|---|---|
| `KPI.S00.PISOS_CUMPLIDOS` | Resultado | Cierre de S01 y los demás | Mensual | Menos de 5; o un piso roto dos meses |
| `KPI.S00.MARGEN_EBITDA` | Piso | S01 | Mensual | Menos de 36 % (aviso antes del límite) |
| `KPI.S00.CAJA_LIBRE_SOBRE_EBITDA` | Piso | T10 y S01 | Mensual | Menos de 53 % |
| `KPI.S00.BAJAS_VS_LIMITE` | Piso | BSS (bajas) y CRM | Diaria (proyección) | Proyección sobre el 98 % del máximo |
| `KPI.S00.HALLAZGOS_GRAVES` | Piso | T06 | Semanal | Más de 0 |
| `KPI.S00.INVERSION_PLANTA` | Piso | T07 y T10 | Mensual | Menos del 80 % de lo planeado |
| `KPI.S00.ARBITRAJES` | Salud | Registro ESM | Mensual | Más de 2 por semana |

Cada alerta termina en una decisión o una verificación con dueño: la de bajas, por ejemplo, abre la reunión de D04 del lunes. El tablero es la parte del sistema donde Alberto mira primero; la ficha del indicador, que fija su fórmula, su fuente y su calidad, se explica en «[Definir indicadores](https://aaramirez.github.io/definicion-de-indicadores/03-la-ficha-tecnica.html)».

## Evaluación

¿Cómo se sabe que el criterio funciona? Hay tres pruebas, y la primera es débil. **Antes y después:** desde que S00 existe, los meses en rojo bajaron; pero eso no demuestra nada, porque S01, S02 y S03 también cambiaron. **Reconstrucción:** el agente evaluador rehace cada arbitraje con las hipótesis y compara lo previsto con lo ocurrido seis meses después; el de septiembre se evaluará en marzo de 2028. **Comparación entre decisiones:** si dos conflictos parecidos se resuelven con el criterio y sin él (el segundo, por urgencia), se comparan sus resultados. No hay un **grupo de control** (*control group*) posible: la empresa es una sola. Por eso las conclusiones se escriben como «consistente con» y no como «causado por».

Los límites de la evaluación son los mismos pisos: una decisión «buena» que rompe uno no es éxito.

## Aprendizaje y gobierno

El **aprendizaje** de S00 es sobre sus propias hipótesis. `APR-S00-001`: recortar mantenimiento ahorra poco y cuesta más en clientes de lo que se creía; se mantiene como supuesto hasta tener 12 meses de datos. Cuando se aprende algo, cambia una regla: la versión del criterio (`v0.3` hoy) y los pisos se versionan, y **cambiar un piso es una decisión de nivel 4** (D01), no un ajuste del día. S00 no se retira cuando logra la meta: pasa a modo mantenimiento.

El **gobierno** del sistema: revisión trimestral con D05 (¿los cinco pisos son los correctos?, ¿S00 y D01 deberían ser uno solo?), y criterios de rediseño: si el árbitro se usa más de dos veces por semana, sobra un sistema o falta un contrato. La primera revisión es en marzo de 2028.

## Cómo se implementa, paso a paso

El capítulo [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) explica el método de ocho etapas. Así queda en S00, con el estado de diciembre de 2027: la etapa 2 cerrada, la 3 a medias.

| Etapa | Qué se hace | Quién | Cuánto tarda | Criterio que cierra | Estado |
|---|---|---|---|---|---|
| 1. Definir | Nombrar dueño; línea base de los pisos; contrato `CR-S00 v1` | Alberto Lugo, Alicia Ferrán | 4 semanas | Contrato con dueño y fuente | Cerrada |
| 2. Modelar | Modelo causal; hipótesis con evidencia; qué no se sabe | Alberto Lugo, el analista de valor que T01 asigna | 6 semanas | Resultado comprendido | Cerrada |
| 3. Diseñar | Pisos aprobados; criterio de arbitraje; roles; contratos con S01 y D01 | D01, D02, D04 | 6 semanas | Modelo operativo aprobado | **Falta** `DEC-S00-001` |
| 4. Instrumentar | Tablero de cinco semáforos; agentes en modo sombra | T01, T03 | 6 semanas | Observable | Pendiente |
| 5. Implementar | Primer arbitraje con el criterio aprobado; capacitación de D04 | D04, D02 | 4 semanas | Operativo | Pendiente |
| 6. Validar | Evaluar los primeros arbitrajes | D02, `ag-s00-evaluador` | 6 meses | Efectivo | Pendiente |
| 7. Operar | Cadencia mensual y trimestral | Alberto Lugo | continuo | Bajo control | Pendiente |
| 8. Evolucionar | Cambiar pisos y criterio con lo aprendido | D05, D01 | anual | Adaptativo | Pendiente |

La columna «Cuánto tarda» da el calendario de cada etapa con sus pasos en paralelo; los plazos de cada paso en el laboratorio de abajo no se suman uno tras otro.

> **Laboratorio interactivo: La lista de implantación de S00**
>
> Marca los pasos cumplidos y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Parte de «Diciembre de 2027» y verás por qué S00 no pasa de la etapa 2: sin pisos aprobados, el criterio es un borrador.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/18-s00-generacion-de-valor.html#18-lab-3

La ola 4 (noviembre de 2027 a marzo de 2028) incluye a D01, D05 y T08 integrados con S00. Por eso S00 es el último de los sistemas de resultados en llegar y el que menos etapas cerró.

## La tecnología que lo sostiene

S00 usa, no tiene, software. Cada pieza vive en un lugar:

| Pieza | Dónde vive | Ejemplos del mercado, a diciembre de 2026 |
|---|---|---|
| Contabilidad y libro mayor (cierre, EBITDA, CAPEX) | **ERP** (*Enterprise Resource Planning*, planificación de recursos empresariales) | SAP S/4HANA, Oracle NetSuite, Odoo |
| Tesorería y caja | ERP o módulo de tesorería | los mismos ERP |
| Bajas, clientes y facturación | BSS y CRM (definidos arriba) | Salesforce, Microsoft Dynamics 365, HubSpot |
| Estado de la planta y fallas | **OSS** (*Operations Support Systems*, sistemas de soporte de las operaciones) y **NMS** (*Network Management System*, sistema de gestión de la red) | gestores de OLT como SmartOLT, planta en OZMap |
| Tablero de los cinco pisos | **BI** (*Business Intelligence*, inteligencia de negocio) sobre la plataforma de datos | Power BI, Metabase, Apache Superset; dbt y Apache Airflow para los cálculos |
| Registro de decisiones, contratos y versiones | Registro ESM | ver el capítulo [55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html) |
| Agentes del sistema | Plataforma de agentes | LangGraph, Strands Agents |

Las marcas son ejemplos públicos, no una recomendación. Para el árbol de valor y la atribución sin doble conteo, véase «[Árboles de valor](https://aaramirez.github.io/arboles-de-valor/)».

## Traspaso

**Decisiones tomadas:** `DEC-S00-002` (arbitraje del 20 de septiembre: 19 jornadas a reparar y 21 a instalar); `DEC-S00-003` (ningún piso se compensa con otro).

**Pendientes:** `DEC-S00-001`, aprobar los cinco pisos y la definición de valor (D01, comité de enero de 2028); meta numérica de valor (el método está propuesto); relación de retroalimentación S00 → D01.

**Supuestos:** el valor de un cliente es US$804 (60 % de margen por 36 meses); 2 bajas más por cada US$1.000 menos en mantenimiento; riesgo sin hallazgos graves (dato de T06, que está en la ola 3); CAPEX de US$220 por alta y US$150.000 al mes en planta.

**Solicitudes a otros sistemas:** a S01, el CAPEX mensual junto al EBITDA en el cierre; a T10, la caja libre con la misma fecha de corte; a T06, el registro de hallazgos graves con corte semanal; a D01, revisar el rumbo cuando un piso quede amarillo dos meses.

**El expediente para descargar:** al pie de la página está el enlace «Descargar en Markdown», con este capítulo como plantilla de los 13 documentos.

La idea clave: **el valor de una empresa no se mide con un solo número: se cuida con pisos que ninguna ganancia compensa, y con un criterio escrito para cuando dos buenas ideas chocan.**

### Pruébate

- **¿Por qué el indicador de S00 es un conteo de pisos y no un monto?**
  Respuesta: Porque un solo número se puede mejorar a costa de lo que no mide (ley de Goodhart). Con cinco pisos, mejorar uno rompiendo otro se ve el mismo día.
- **La caja libre de septiembre de 2027 es US$924.000 y el EBITDA, US$1.624.000. ¿Por qué no coinciden?**
  Respuesta: Porque la caja libre del caso es EBITDA menos CAPEX: 1.624 − 700 = 924. El CAPEX son los equipos de 2.500 altas (550) más la planta (150).
- **Si el pronóstico sin reparar es de 566 bajas y el máximo es 555, ¿cuántas jornadas de reparación hacen falta como mínimo?**
  Respuesta: 19, porque cada jornada evita 0,6 bajas (3 clientes por 0,2) y 566 − 0,6 × 19 = 554,6, que ya está por debajo de 555.
- **¿Quién decide si una opción rompe un piso y aun así conviene?**
  Respuesta: Nadie en el nivel operativo: un piso roto sube a D01, que es el único que puede cambiar un piso o aceptar la excepción.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es el capital de trabajo y por qué la caja libre simplificada del caso lo deja fuera?
   Pista: busca «working capital cash flow».
2. ¿Qué es la tasa de descuento y por qué el valor de un cliente a 36 meses suele traerse a valor presente?
   Pista: busca «net present value discount rate».
3. ¿Qué es la depreciación y por qué el CAPEX no aparece de una vez en el estado de resultados?
   Pista: busca «depreciación contable método lineal».
4. ¿Qué es el valor de vida del cliente (*customer lifetime value*) y cómo se estima?
   Pista: busca «customer lifetime value fórmula».
5. ¿Qué es un cuadro de mando integral (*balanced scorecard*) y en qué se parece y se diferencia de los cinco pisos?
   Pista: busca «Kaplan Norton balanced scorecard».

### Para saber más

- [Modelo de sistema viable (Stafford Beer)](https://en.wikipedia.org/wiki/Viable_system_model) · artículo de referencia
- [Ley de Goodhart](https://en.wikipedia.org/wiki/Goodhart%27s_law) · artículo de referencia
- [Flujo de caja libre](https://en.wikipedia.org/wiki/Free_cash_flow) · artículo de referencia
- [Árboles de valor](https://aaramirez.github.io/arboles-de-valor/) · curso
