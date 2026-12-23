---
titulo: "Críticas y límites del modelo: cuándo no conviene"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 57 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/57-criticas-y-limites.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Críticas y límites del modelo: cuándo no conviene

*El jueves 20 de enero de 2028, Alicia Ferrán se hace una pregunta que ningún tablero responde: ¿valió la pena? El churn cumple desde septiembre y el EBITDA se explica mes a mes, pero el crecimiento de 5 % mensual no se cumplió (+20,8 % contra +79,6 %), el programa costó US$660.000 y el modelo tiene treinta y cinco sistemas, setenta y siete contratos y un registro que cada dueño debe mantener. Este capítulo es la parte honesta del caso: lo que costó, dónde el modelo puede dañar (burocracia, matriz encubierta, metas que se vuelven trampa, vigilancia, agentes sin control, sistemas de más) y cuándo no conviene usarlo. Hay un laboratorio y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/57-criticas-y-limites.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

Un curso que solo enseña lo que funciona no enseña a decidir. El caso de **Fibra Ejemplo**, un operador de fibra **ficticio** (la historia y todas las cifras son inventadas y corren de enero de 2027 a marzo de 2028), ha mostrado hasta aquí un modelo de 35 sistemas con muchas ventajas. Este capítulo hace lo contrario: busca dónde el modelo falla, qué cuesta y para quién no sirve. Todo lo que sigue es **una propuesta de este caso, no una norma**, y las críticas también: son las que este caso considera más serias, no las únicas posibles.

### El balance de 2027, sin adornos

La dirección fijó tres metas el lunes 4 de enero de 2027. A diciembre, el resultado es este:

| Meta | ¿Se cumplió? | Cifra |
|---|---|---|
| **Churn** (tasa de bajas) bajo el límite | **Sí, desde septiembre** | Cuatro meses seguidos (535, 522, 521 y 531 bajas contra límites de 545, 555, 565 y 576); el criterio de seis meses se cumpliría en febrero de 2028 si se sostiene |
| Crecer 5 % al mes | **No** | El **MRR** (*Monthly Recurring Revenue*, ingreso recurrente mensual) de diciembre +20,8 % sobre la base, contra +79,6 % de la meta compuesta |
| **EBITDA** (*Earnings Before Interest, Taxes, Depreciation and Amortization*, resultado antes de intereses, impuestos, depreciación y amortización) explicable cada mes | **Sí, con reservas** | El puente cuadra contra el libro con un residuo de redondeo de US$400; quedan 31 relaciones sin la cadena completa y dos metas por definir |

*Diagrama: **El balance de las tres metas.** Tres filas. Churn bajo el límite: sí, desde septiembre (cuatro meses seguidos; el criterio pide seis). Crecer 5 % al mes: no, +20,8 % contra +79,6 %, con una brecha mensual que se estabilizó en unos 140 mil dólares de MRR. EBITDA explicable: sí, con reservas (el puente cuadra con un residuo de redondeo de US$400; faltan 31 relaciones y dos metas). Una nota dice: dos de tres, y la tercera con reservas.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/57-criticas-y-limites.html#57-diagrama-1))

Dos de tres, entonces, y una de ellas con letra chica. El capítulo [56](https://aaramirez.github.io/telco-red-de-sistemas/56-un-ano-de-operacion.html) mostró cómo se llegó a esas cifras. Aquí la pregunta es otra: ¿sirvió el modelo, y a qué precio?

> **Imagínalo así.** Piensa en un tratamiento médico que funciona: baja la presión de un paciente. El médico honesto no se queda ahí. Pregunta también por los efectos secundarios (mareos, cansancio), por el costo y por quién no debería tomarlo (alguien con otra condición, o con una presión que ya es normal). Un modelo de gestión es igual: que baje el churn es lo que se ve, y lo que falta saber son sus efectos secundarios, su costo y su contraindicación. Este capítulo es el prospecto del medicamento.

## Burocracia de contratos y documentos

La crítica más seria al modelo es la más simple: **produce papeles**. Treinta y cinco sistemas, cada uno con un contrato de resultados, un modelo causal, intervenciones, roles, decisiones y observabilidad, más 77 contratos entre sistemas, suman miles de páginas y un registro que alguien debe mantener al día. Cada documento tiene un costo de escribirlo, otro de leerlo y un tercero, el peor, de **creer que existir es funcionar**.

Es el síntoma que la sociología de las organizaciones conoce desde hace un siglo como **burocracia** (*bureaucracy*, ver [Bureaucracy](https://en.wikipedia.org/wiki/Bureaucracy)) en su mala acepción: el procedimiento sustituye al propósito. En Fibra Ejemplo hubo señales concretas:

- **Contratos firmados que nadie mide.** Doce de las 77 relaciones tenían contrato firmado y ningún indicador de cumplimiento (capítulo [53](https://aaramirez.github.io/telco-red-de-sistemas/53-la-revision-transversal.html)). Un contrato sin medición es un adorno con firma.
- **Treinta y una relaciones sin la cadena completa** a fines de octubre, y 64 de 77 con contrato firmado a diciembre. El diseño exigía 77; la realidad alcanzó 64 en un año.
- **Expedientes que se leen una vez.** Los capítulos del 18 al 52 describen cada sistema con una ficha larga. Un expediente que nadie consulta en 90 días es documentación que cuesta mantener y no decide nada.

El costo se puede poner en números, con supuestos de este caso. El programa cuesta **US$60.000 al mes** (US$660.000 en 2027). A eso se suma el tiempo de los dueños: unas 12 horas al mes por sistema (reunión de cierre, actualización del tablero, decisiones y contratos), que a US$37,5 la hora (el costo cargado de una persona, 6.000 ÷ 160 horas) son US$450 por sistema y unos **US$15.750 al mes** por los 35 (35 × 12 × 37,5). En total, **unos US$75.750 al mes** (60.000 + 15.750), el **5,6 %** del EBITDA de diciembre de 2026 (1.352) y el **4,2 %** del de diciembre de 2027 (1.819). Las cuotas de uso de los modelos de los agentes (US$8.700 en diciembre de 2027) se cargan a cada sistema que usa su agente y no están en este costo.

¿Y el beneficio? Se puede acotar. Si las bajas de 2027 se hubieran mantenido en el 1,5 % de la base, habría habido unos **9.568 clientes menos** a fin de año; esos clientes retenidos aportan, con un supuesto de **US$22 de contribución mensual por cliente** (el ingreso reconocido medio, US$36,52, menos los costos que dependen del cliente), unos US$210.000 al mes en diciembre y unos **US$1.035.000 acumulados en el año**. Frente a un costo de unos US$833.000 en el año (US$660.000 del programa más unos US$173.000 de tiempo de los dueños: 11 meses × 15.750), el beneficio **parece** mayor. (Para atribuirlo con certeza haría falta un **grupo de control** (*control group*): clientes comparables que no recibieron el modelo.)

*Diagrama: **Costo del modelo contra beneficio estimado en 2027.** Tres barras horizontales en miles de dólares: el costo del modelo, 833 (660 del programa y 173 de tiempo de los dueños); el beneficio como cota superior, 1.035 (todas las bajas evitadas contra la base de 1,5 %); y el beneficio si el modelo explicara la mitad, 518, menor que el costo. Una nota aclara que el beneficio sigue en 2028, el supuesto de contribución es del caso y no hay grupo de control a nivel de empresa.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/57-criticas-y-limites.html#57-diagrama-2))

La palabra clave es «parece». Esa cifra de 1.035 es una **cota superior**: atribuye **todas** las bajas evitadas al modelo, y no sabemos cuántas se habrían evitado igual, por estacionalidad, precio u oferta. A nivel de empresa no hay grupo de control; solo existe el del piloto de I02, y mide a 4.800 clientes, no a 100.000. Si el modelo explicara la mitad, el beneficio (518) no cubriría el costo del año. La conclusión honesta es: **el modelo probablemente se paga, pero no se puede demostrar con lo que se midió**.

Tres reglas ayudan a que la burocracia no gane:

1. **Un documento que nadie consulta se retira.** Cada trimestre, D02 revisa qué fichas y contratos se abrieron en los últimos 90 días; los que no, se archivan o se acortan.
2. **Un contrato que nadie mide se mide o se anula.** No existe el tercer estado «firmado y olvidado».
3. **Ficha corta para decidir, detalle aparte.** La ficha ejecutiva cabe en una página; el detalle operativo vive aparte, para quien lo necesita.

## La ley de Goodhart en un telco: cuando la meta de churn se vuelve trampa

En 1975, el economista Charles Goodhart observó que una medida deja de ser fiable cuando se la convierte en meta. Dicho de otra forma: **cuando una medida se vuelve un objetivo, deja de ser una buena medida** (ver [Goodhart's law](https://en.wikipedia.org/wiki/Goodhart%27s_law) y su prima [Campbell's law](https://en.wikipedia.org/wiki/Campbell%27s_law)). Es la advertencia más relevante para un modelo que gobierna por **metas**.

El churn de Fibra Ejemplo es un buen candidato a trampa. El límite es estricto: bajas menores al 0,5 % de los clientes del inicio del mes, cada mes. ¿Qué incentivo crea? Hay al menos cuatro maneras de «cumplir» sin retener a nadie:

1. **Demorar las bajas.** Una solicitud recibida el día 29 se procesa el día 2 del mes siguiente. El mes cumple; el cliente se fue igual.
2. **Reclasificar.** Una baja «por mora» se anota como «suspensión temporal», que no cuenta.
3. **Mover el denominador.** Si el churn es bajas ÷ clientes del inicio, basta agregar clientes «de papel» (líneas inactivas) al inicio para bajar el porcentaje.
4. **Cambiar la definición.** Contar como baja solo al cliente que devuelve el equipo, no al que deja de pagar.

*Diagrama: **El ciclo de Goodhart con la meta de churn.** Un ciclo de cuatro cajas naranjas unidas por flechas punteadas: meta de churn bajo el límite, presión por cumplirla cada mes, bajas demoradas o reclasificadas y, de ahí, el indicador mejora pero el cliente ya se fue; la dirección decide con un dato falso. Debajo, una franja verde con cuatro resguardos: denominador congelado al inicio del mes, definición de baja firmada (`DEC-I02-001`), medición por fecha de solicitud y auditoría trimestral de 200 bajas al azar.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/57-criticas-y-limites.html#57-diagrama-3))

Fibra Ejemplo no tiene pruebas de que algo así ocurriera, y conviene decirlo con cuidado: **no hubo intención**. Lo que hay son cuatro resguardos que se diseñaron para que la tentación no tenga por dónde entrar:

- **Denominador congelado.** El número de clientes del inicio del mes se congela con una foto de corte (capítulo [55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html)) y nadie lo modifica después.
- **Definición firmada de baja** (`DEC-I02-001`, lunes 11 de enero de 2027): qué cuenta como baja, con ejemplos de los casos dudosos.
- **Se mide por la fecha de solicitud**, no por la fecha de proceso: lo que cuenta es cuándo el cliente pidió irse.
- **Auditoría trimestral** de una muestra de 200 bajas al azar. En la primera, 9 de 200 (4,5 %) estaban mal clasificadas o con más de cinco días de demora. Nada indicó intención, sino el desorden normal de un procedimiento nuevo, y se corrigió el procedimiento.

Hay una segunda familia de trampas: las **metas mensuales** de ritmo. La propuesta `DEC-I05-004` (martes 14 de septiembre de 2027, todavía sin resolver) apunta a reemplazar la meta mensual por una meta **anual con límite de bajas**: una meta anual deja de empujar a forzar el mes y obliga a mirar la tendencia. Más allá del caso, el problema general se llama **fijación en la métrica** (*metric fixation*, ver [Metric fixation](https://en.wikipedia.org/wiki/Metric_fixation)).

### La práctica: haz trampa con el churn y descúbrela

### Práctica (en la terminal): Demorar bajas para cumplir el límite y detectarlo

Con Python de la biblioteca estándar vas a simular seis meses en los que los clientes piden más bajas que el límite, y un área que «cumple» procesando solo lo que cabe bajo el límite. Después compara las dos formas de medir y la auditoría. Guarda el script como `goodhart.py`.

```
# Goodhart en pequeño: cumplir la meta de churn demorando las bajas (Python estándar)
import random

random.seed(2027)
LIMITE = 545          # límite del mes, en bajas
MESES = ["abr", "may", "jun", "jul", "ago", "sep"]
# Bajas que los clientes piden realmente cada mes (siempre por encima del límite)
solicitadas = [random.randint(560, 600) for _ in MESES]

pendientes = 0        # bajas pedidas que "se procesan después"
procesadas_mes = []
print(f"{'mes':4} {'pedidas':>8} {'procesadas':>11} {'pendientes':>11} {'cumple (proceso)':>17} {'cumple (solicitud)':>19}")
for mes, pedidas in zip(MESES, solicitadas):
    # Truco: procesar como máximo LIMITE - 5 bajas; el resto se deja para el mes siguiente
    disponibles = pedidas + pendientes
    procesadas = min(disponibles, LIMITE - 5)
    pendientes = disponibles - procesadas
    procesadas_mes.append(procesadas)
    print(f"{mes:4} {pedidas:8d} {procesadas:11d} {pendientes:11d} {str(procesadas <= LIMITE):>17} {str(pedidas <= LIMITE):>19}")

# Auditoría trimestral: muestra de 200 bajas procesadas en el último mes, con su demora
demoras = [0] * 200
n_demoradas = round(200 * pendientes / (LIMITE - 5))   # proporción aproximada de bajas que esperaron
for i in random.sample(range(200), min(n_demoradas, 200)):
    demoras[i] = random.randint(6, 40)                  # días entre solicitud y proceso
mal = sum(1 for d in demoras if d > 5)
print(f"\nAuditoría (200 bajas al azar del último mes): {mal} con más de 5 días de demora ({mal / 2:.1f} %).")
print(f"Mora acumulada al cierre: {pendientes} bajas pedidas que todavía no cuentan.")
n_proceso = sum(1 for p in procesadas_mes if p <= LIMITE)
n_solicitud = sum(1 for p in solicitadas if p <= LIMITE)
print(f"El límite se cumple en {n_proceso} de {len(MESES)} meses por proceso y en {n_solicitud} por solicitud.")
```

```
# Windows
python goodhart.py

# macOS y Linux
python3 goodhart.py
```

1. Cambia `LIMITE - 5` por `LIMITE + 60` (el área procesa todo lo que le piden): la mora desaparece y el indicador por proceso deja de cumplir. ¿Qué significa eso? Con `LIMITE + 20` la mora baja pero no se anula (queda en 55 bajas): el truco solo funciona mientras procese menos de lo que piden.
2. Cambia el rango de `solicitadas` a `random.randint(500, 540)` y mira si la mora crece o no.
3. Agrega una condición que imprima una alarma cuando la mora acumulada pase de 100 bajas. ¿En qué mes salta?

**Qué observar:** medido por proceso, el límite se cumple los seis meses (con la línea final en «6 de 6»); medido por solicitud, no se cumple ninguno («0»). La diferencia es la mora, que crece mes a mes hasta 205 bajas pedidas que todavía no cuentan. Ninguna cifra mensual lo delata: lo delatan la comparación de las dos fechas y la auditoría. Cuando el indicador por proceso siempre cumple, hay que sospechar del indicador antes de celebrar.

## Las personas en el medio: dos jefes, sobrecarga y vigilancia

Un modelo por resultados atraviesa las jerarquías de siempre. **Carlos Medina**, ingeniero de red, es el ejemplo que el caso usa desde el capítulo [8](https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html): su jefe funcional (Víctor Montoya) cuida su oficio; la dueña del sistema de retención (Renata Silva) decide en qué problema trabaja el 30 % de su tiempo. Es una **doble estructura**, parecida a lo que la literatura llama **gestión matricial** (*matrix management*, ver [Matrix management](https://en.wikipedia.org/wiki/Matrix_management)). Y trae sus tres riesgos clásicos.

**Dos jefes sin árbitro.** La persona recibe pedidos de dos lados y los dos «son prioridad». En agosto de 2027, Carlos llegó a 110 % porque tres dueños le pidieron tiempo sin saber de los otros. El arreglo fue institucional, no personal: D03 reparte la capacidad (`DEC-D03-004`) y D04 resuelve las disputas entre sistemas.

**Sobrecarga.** Es el riesgo que más se subestima. Victoria Solís llegó a 225 % entre nueve sistemas. Una persona al 225 % no trabaja el doble: trabaja peor, o trabaja en lo urgente y deja lo importante. La respuesta fue un **tope sostenible de 85 %** (`DEC-T02-002`), una célula de tres analistas (con Victoria al 100 % en I02) y una regla que parece obvia y no lo era: la suma por persona se calcula en un solo lugar.

**Vigilancia.** El registro guarda cuánto tiempo se compromete cada persona en cada sistema. Es un dato de **carga**, pensado para repartir el trabajo. Pero el mismo dato, mal usado, es una herramienta para vigilar. La tentación es evidente: ¿cuánto rinde cada persona por hora dedicada? El modelo lo prohíbe de manera explícita en tres reglas:

1. Los datos de capacidad **se usan para repartir carga, no para evaluar personas**. El desempeño individual lo evalúa su jefe funcional con otros criterios.
2. Los agentes que observan sistemas **observan resultados, no personas**: ningún agente produce un ranking de empleados.
3. Las personas **ven sus propios datos** y pueden corregir un error en su dedicación.

*Diagrama: **Matriz encubierta contra sistema vivo.** Dos columnas de cinco filas. A la izquierda, en naranja, señales de una matriz encubierta: todo se decide en el comité; el dueño pide permiso para cada cosa; dos jefes sin árbitro; cada mes hay más reuniones; el registro se llena para el comité, no para decidir. A la derecha, en verde, las de un sistema vivo: el dueño decide dentro de su autoridad y lo registra; el comité resuelve solo conflictos entre sistemas; D03 reparte la capacidad con un tope de 85 %; las reuniones no crecen con los sistemas; el registro se consulta para decidir.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/57-criticas-y-limites.html#57-diagrama-4))

El riesgo mayor de esta sección tiene nombre propio: la **matriz encubierta**. Si los dueños no tienen autoridad real y todo termina en el comité, el modelo se vuelve una jerarquía con más reuniones: la matriz está ahí, pero escondida. La prueba es simple y se puede hacer en una tarde: ¿quién decidió la última vez, el dueño o el comité? Si siempre fue el comité, los «dueños» son mensajeros. Una advertencia afín es la **ley de Conway**: las organizaciones diseñan sistemas que copian su estructura de comunicación (ver [Conway's law](https://en.wikipedia.org/wiki/Conway%27s_law)). Un mapa de 35 sistemas que calca el organigrama no ha cambiado nada.

## Agentes sin control y autonomía mal diseñada

A diciembre de 2027 el catálogo del capítulo [40](https://aaramirez.github.io/telco-red-de-sistemas/40-t03-ia-y-automatizacion.html) tiene **41 roles de agente en 13 sistemas**: 9 en diseño, 12 en **modo sombra** (*shadow mode*: el agente calcula y registra, pero no actúa), 16 que recomiendan (con aprobación humana) y 4 que ejecutan. Los 32 en uso suman los de sombra, recomendación y ejecución. Es una fuerza de trabajo nueva y, como todo lo nuevo, con riesgos que el modelo debe nombrar:

- **Autonomía sin reversión.** Un agente que ejecuta algo irreversible (devolver dinero, desconectar un servicio, aprobar una obra) comete errores a velocidad de máquina. La regla del caso: **un agente nunca decide algo irreversible**; toda acción que ejecuta puede revertirse, y la reversión está escrita antes de empezar.
- **Agentes huérfanos.** Un agente sin dueño humano es un agente que nadie corrige. Cada rol tiene una ficha con su dueño, sus permisos, su cuota y sus límites: de los 32 en uso, 30 tenían la ficha completa en octubre.
- **Confianza ciega.** Un agente recomendador que acierta el 95 % de las veces termina siendo aprobado sin leer. Por eso se mide cuántas recomendaciones aprueba una persona sin abrirlas, y si el porcentaje sube, se baja el nivel de autonomía.
- **Costo y deriva.** Los agentes consumen cuota de plataforma y cambian cuando cambia el modelo que los sostiene. Se miden costo y desempeño cada mes, y toda actualización vuelve al modo sombra.

Y hay un riesgo de fondo: **diseñar autonomía antes de entender el proceso**. Automatizar un proceso mal diseñado lo hace más rápido y más equivocado. El orden del capítulo [54](https://aaramirez.github.io/telco-red-de-sistemas/54-la-hoja-de-ruta.html) (sombra, recomendación con aprobación, ejecución limitada) existe para eso.

## Demasiados sistemas: cuándo fusionar o no crear

Treinta y cinco sistemas son muchos. Cada uno cuesta unos US$450 mensuales de tiempo de su dueño, un contrato por relación y su espacio en el tablero. La tentación contraria es crear un sistema por cada problema nuevo. Un buen criterio de entrada, con cuatro condiciones, evita que el mapa crezca por reflejo:

1. **Un resultado propio y medible.** Si no hay un número que sea suyo, es una actividad, no un sistema.
2. **Un dueño humano con autoridad de decidir.** Un comité no es un dueño.
3. **Al menos una relación con contrato** con otro sistema: si no da ni recibe nada, no está en la red.
4. **No repetir** el resultado de otro sistema.

El caso límite más claro de Fibra Ejemplo son **G05 (productividad) y G08 (eficiencia administrativa)**. Una vez al año D05 revisa si deben fusionarse (capítulos [34](https://aaramirez.github.io/telco-red-de-sistemas/34-g05-productividad.html) y [37](https://aaramirez.github.io/telco-red-de-sistemas/37-g08-eficiencia-administrativa.html)). Los argumentos de cada lado:

| A favor de fusionarlos | En contra de fusionarlos |
|---|---|
| Los dos miden eficiencia y el doble conteo apareció a su alrededor: de 68 de ahorros declarados, 20 eran repetidos (18 de G05 con lo que ya contaban G03 y G04, y 2 de G07 con lo que ya contaba G08) | G08 tiene un esquema de **segregación de funciones** (*segregation of duties*): quien aprueba un gasto no es quien lo registra; mezclarlo con productividad lo debilitaría |
| Es una sola lógica (hacer lo mismo con menos), y dos sistemas duplican contratos y reuniones | Sus palancas son distintas: G05 mejora procesos operativos y G08 controla trámites y gastos administrativos |
| Una dueña común (Elisa Navarro ya lleva G05 y T08) simplificaría el mando | Concentrar tres sistemas en una persona repite el problema de capacidad del capítulo 53 |

A diciembre de 2027 **no hay decisión**: D05 la tomará en la revisión de marzo de 2028. La prueba que usaría: si el **doble conteo** (*double counting*: contar el mismo dinero dos veces) persiste después de la regla de «un ahorro, un dueño» (`DEC-S03-002`) y las dos mejoras se solapan, se fusionan; si cada uno aporta ahorros distintos y la segregación pesa, se quedan separados. El caso de **Elisa Navarro** ilustra otro riesgo: dueña de G05 y de T08, es proveedora y consumidora de sí misma en la relación R052 (T08 hacia G05), y el capítulo 53 tuvo que agregar un segundo firmante para que el contrato fuera un contrato.

Una regla útil: **fusionar es barato y reversible; dividir es caro**. Ante la duda, mejor un sistema menos que uno de más.

## Un operador pequeño: la versión mínima del modelo

Fibra Ejemplo tiene 100.000 clientes y puede pagar unos US$75.750 al mes por el modelo completo. Un operador de **5.000 clientes** no puede. Su ingreso reconocido es de unos US$183.000 al mes y su EBITDA (37 %), de unos **US$67.600**; el modelo completo costaría más que todo su EBITDA (112 %). Para ese operador, el modelo completo no conviene, y es una de las conclusiones más importantes del caso: **no es un modelo para todos**.

Lo que sí le sirve es una **versión mínima**, con las mismas ideas y muchos menos documentos. Con un tope de referencia del 6 % del EBITDA (6 % × 67.600 ≈ US$4.056 al mes), la cuenta es esta. Cada grupo de funciones lleva **un solo expediente reducido** (el resultado, el dueño, la definición, un indicador y la reunión mensual) que cuesta unos **US$430 al mes** de tiempo del dueño (11,5 horas a US$37,5). Desde el quinto grupo se suman **US$250 al mes de coordinación por grupo**, porque con más de cuatro mesas ya hay que coordinarlas entre sí. Es decir, costo = 430 × grupos + 250 × (grupos − 4) cuando hay más de cuatro. Con cuatro grupos: 4 × 430 = **US$1.720**, el 2,5 % del EBITDA, y caben. Con seis: 2.580 + 500 = US$3.080 (4,6 %), también caben. Con ocho: 3.440 + 1.000 = **US$4.440**, el 6,6 %, y no caben. Los cuatro grupos son:

1. **Dirección y cierre mensual**: la meta de EBITDA, el cierre conciliado y las decisiones (S00, S01, S03 y D01 a D05 en una sola mesa).
2. **Crecimiento y precio**: el puente del MRR y las altas (S02, I01, I03 a I08).
3. **Retención**: el churn con definición firmada y la lista de clientes en riesgo (I02).
4. **Instalaciones**: la capacidad que limita el crecimiento (G03).

*Diagrama: **La versión mínima para un operador de 5.000 clientes.** Tres columnas: los 35 sistemas completos cuestan unos US$75.750 al mes (112 % del EBITDA) y no caben; ocho grupos de sistemas cuestan US$4.440 (8 × 430 + 4 × 250, 6,6 %) y tampoco; cuatro grupos (dirección y cierre, crecimiento y precio, retención e instalaciones) cuestan US$1.720 (4 × 430, 2,5 %) y caben. Una nota recuerda los supuestos (un expediente reducido por grupo y US$250 de coordinación desde el quinto) y que lo demás sigue como función de siempre, sin contrato formal.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/57-criticas-y-limites.html#57-diagrama-5))

Lo que se conserva es **el método**, no el aparato: un resultado, un dueño, una definición, un indicador y una reunión mensual. Lo que se descarta es todo lo demás: los 77 contratos (se reemplazan por una hoja de acuerdos), la plataforma de registro (una hoja compartida basta), los agentes (con 5.000 clientes, una persona con buenas planillas rinde lo mismo) y la mayoría de los expedientes. Es, en realidad, lo que hizo Fibra Ejemplo en su ola 0 y su piloto, antes de crecer.

> **Laboratorio interactivo: La versión mínima**
>
> Elige cuántos grupos de funciones puede sostener un operador de 5.000 clientes. Marca y desmarca los ocho grupos, o parte de las versiones ya armadas, y mira el costo (430 por grupo, más 250 por cada grupo desde el quinto) contra el tope de 6 % del EBITDA y qué metas quedan cubiertas. Después sube los clientes hasta 100.000: ¿a qué tamaño cabe el modelo completo?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/57-criticas-y-limites.html#57-lab-1

### ¿Cuándo no conviene el modelo?

Con lo anterior se puede armar una lista de **contraindicaciones**, es decir, de situaciones donde es mejor no usarlo (o usar solo la versión mínima):

- **El operador es pequeño** y el costo del modelo pasa del 6 % del EBITDA.
- **No hay dueños con autoridad**: si todas las decisiones suben a una persona, el modelo se vuelve un comité.
- **Los resultados no se pueden medir** con una definición estable (sin **línea base**, *baseline*, el valor de partida, no hay meta).
- **La dirección no está dispuesta a decidir** con evidencia, o a oír que una meta no se cumplió.
- **La cultura castiga el error**: con metas estrictas y castigos, la ley de Goodhart gana siempre.
- **El problema es de capacidad**, no de coordinación: si faltan técnicos, más tableros no ayudan.

Y una señal para saber, con el modelo ya en marcha, que hay que simplificarlo: **cuando produce documentos y no decisiones**. Una regla simple para el comité de resultados, que este caso propone: si en un año un sistema no tomó una sola decisión registrada ni movió un número, se funde con otro o se retira del mapa.

> **En Fibra Ejemplo.** Un operador FTTH (*Fiber To The Home*, fibra hasta el hogar) de la región implantó indicadores de resultado con metas estrictas por área y premios por cumplirlas. En seis meses todos los indicadores mejoraron, pero las quejas en el regulador subieron: las áreas habían aprendido a cerrar los casos con una clasificación que no contaba en su meta. El operador no abandonó las metas; agregó una auditoría trimestral por muestra, separó quien mide de quien cumple y dejó de premiar el número mensual para premiar la tendencia del año. La mejora fue menos espectacular y más cierta.

La idea clave: **El modelo sirve mientras produce resultados; cuando produce solo documentos, hay que simplificarlo.**

### Pruébate

- **¿Por qué se dice que el beneficio de 1.035 es una cota superior?**
  Respuesta: Porque atribuye al modelo todas las bajas evitadas contra la base de 1,5 %, sin saber cuántas se habrían evitado igual. No hay grupo de control a nivel de empresa; si el modelo explicara la mitad, el beneficio (518) no cubriría el costo del año.
- **Nombra dos maneras de cumplir el límite de churn sin retener a nadie y un resguardo contra cada una.**
  Respuesta: Demorar las bajas se frena midiendo por fecha de solicitud; reclasificarlas, con una definición firmada y una auditoría de muestra. También se puede mover el denominador, que se frena congelándolo al inicio del mes.
- **¿Qué es una matriz encubierta y cómo se detecta?**
  Respuesta: Un modelo de dueños que en la práctica decide todo en el comité, de modo que los dueños son mensajeros. Se detecta preguntando quién decidió la última vez: si siempre fue el comité, el modelo no cambió la jerarquía, solo agregó reuniones.
- **¿Por qué un operador de 5.000 clientes no puede sostener los 35 sistemas?**
  Respuesta: Porque el modelo completo costaría unos US$75.750 al mes y el EBITDA de ese operador es de unos US$67.600: más del 100 % (112 %). Debe usar una versión mínima de cuatro grupos, de US$1.720 (4 × 430, el 2,5 %).

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Cómo se estima el efecto de una intervención cuando no hay grupo de control, por ejemplo con un control sintético?
   Pista: busca «synthetic control method» y «causal impact».
2. ¿Qué es la minimización de datos y qué límites pone al monitoreo del trabajo de las personas?
   Pista: busca «data minimization» y «employee monitoring privacy».
3. ¿Qué es la deriva de un modelo de IA (*model drift*) y cómo se vigila que un agente no se degrade?
   Pista: busca «model drift monitoring» y «concept drift».
4. ¿Cómo se diseña una auditoría por muestreo y qué tamaño de muestra se necesita?
   Pista: busca «audit sampling» y «tamaño de muestra proporción».

### Para saber más

- [Goodhart's law](https://en.wikipedia.org/wiki/Goodhart%27s_law) · cuando una medida se vuelve meta
- [Metric fixation](https://en.wikipedia.org/wiki/Metric_fixation) · la fijación en las métricas y sus efectos
- [Matrix management](https://en.wikipedia.org/wiki/Matrix_management) · la doble estructura y sus riesgos
- [Capítulo 40: T03, inteligencia artificial y automatización](https://aaramirez.github.io/telco-red-de-sistemas/40-t03-ia-y-automatizacion.html) · los niveles de autonomía de los agentes
