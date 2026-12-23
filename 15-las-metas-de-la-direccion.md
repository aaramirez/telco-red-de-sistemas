---
titulo: "Las metas de la dirección: un límite, un ritmo y un pendiente"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 15 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/15-las-metas-de-la-direccion.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Las metas de la dirección: un límite, un ritmo y un pendiente

*El lunes 4 de enero de 2027, el comité de dirección de Fibra Ejemplo fija tres metas para los quince meses que vienen: un churn mensual estrictamente menor a 0,5 %, un MRR que crece un 5 % cada mes hasta diciembre de 2027 y un EBITDA al que todavía no se le pone número. Este capítulo toma esas tres frases y las pone a prueba: qué quiere decir «estrictamente menor», por qué una meta compuesta se vuelve más exigente con cada mes, cuánto cuesta cada punto que se promete y qué hace una empresa con una meta que no puede fijar. Con dos laboratorios y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/15-las-metas-de-la-direccion.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El comité de dirección de **Fibra Ejemplo** se sentó el lunes 4 de enero de 2027 a decidir hacia dónde quería llevar la empresa; al día siguiente, el martes 5, **Amalia Cortés**, la directora financiera, y **Alicia Ferrán**, la gerente de gestión de resultados, dibujaron el árbol del capítulo anterior, y este capítulo pone las tres metas sobre ese árbol. Presidía **Alberto Lugo**, el director general, y estaban los demás directores. En una hora salieron tres frases, y ninguna cabía en un renglón de presupuesto. Una era un **límite** (no pasar de cierta cifra), otra era un **ritmo** (crecer una cantidad fija cada mes) y la tercera era una **ausencia** (una meta que todavía no se podía fijar). Las tres son metas legítimas, pero cada una se mide, se exige y se discute distinto. Este capítulo enseña a distinguirlas.

Unas siglas que vuelven: el **MRR** (*monthly recurring revenue*, ingreso mensual recurrente con impuesto), el **EBITDA** (*earnings before interest, taxes, depreciation and amortization*, resultado operativo antes de intereses, impuestos, depreciación y amortización), el **OPEX** (*operating expenditure*, gasto operativo) y el **churn** (la tasa de bajas: bajas del mes ÷ clientes al inicio del mes).

Un recordatorio: Fibra Ejemplo es una empresa **ficticia** y toda esta historia, de enero de 2027 a marzo de 2028, es inventada. Las cifras de partida son las del [capítulo 13](https://aaramirez.github.io/telco-red-de-sistemas/13-fibra-ejemplo-hoy.html); el árbol que las descompone es el del [capítulo 14](https://aaramirez.github.io/telco-red-de-sistemas/14-el-arbol-de-valor.html).

> **Imagínalo así.** Piensa en una familia que decide mejorar su salud en 2027. Tres decisiones, tres tipos de meta. «No pasar de 100 de colesterol» es un **límite**: no importa cómo se llegue, lo que importa es no pasarse, y 100 exactos ya es pasarse. «Correr cada mes un 5 % más que el mes pasado» es un **ritmo**: parece poco, pero compuesto durante un año casi duplica la distancia, y el último mes duele. «Bajar de peso, pero no sabemos cuánto» es una **meta pendiente**: hay que averiguar primero cuánto es sano, y mientras, no se promete lo que no se puede cumplir.

## Tres metas, tres formas: límite, ritmo y pendiente

Las tres metas que el comité fijó, con las palabras que quedaron en el acta:

| Meta | Frase | Forma | Quién responde |
|---|---|---|---|
| **Churn** | «Estrictamente menor a 0,5 % mensual, sostenido durante seis meses seguidos.» | Límite | Retención (I02) |
| **MRR** | «Crecimiento compuesto de 5 % mensual hasta diciembre de 2027.» | Ritmo | Crecimiento de ingresos (S02) |
| **EBITDA** | «Sin meta numérica hasta que finanzas y dirección aprueben la política de qué cuenta.» | Pendiente | Dirección estratégica (D01) |

¿Por qué importa la forma? Porque define **cómo se verifica**. Un límite se cumple o no se cumple cada mes, sin discusión. Un ritmo se cumple si la curva sigue una trayectoria, y fallar un mes obliga a compensar en los siguientes. Un pendiente no se verifica nunca, y esa es su peligrosidad: si nadie lo asigna, se queda para siempre en «lo vemos después».

Estas tres metas tienen otra cosa en común: **no son metas de área**. No son «el área de atención atiende el 80 % en 20 segundos» (eso es una meta de un área, que vimos en el capítulo 13). Son metas del **resultado de la empresa** y obligan a varias áreas a colaborar. Para eso sirve el resto del caso.

Antes de abrirlas una por una, un vocabulario mínimo. Una **meta** (*target*) es el valor que se quiere alcanzar; un **indicador** (**KPI**, *Key Performance Indicator*, indicador clave de desempeño) es lo que se mide; una **línea base** (*baseline*) es el valor de hoy contra el que se compara; y un **límite** (*guardrails*) es un tope que ninguna mejora puede romper. A fondo, con ejemplos de cada una, se enseña en [«Definición de indicadores»](https://aaramirez.github.io/definicion-de-indicadores/03-la-ficha-tecnica.html) y en [«Definición de objetivos»](https://aaramirez.github.io/definicion-de-objetivos/04-smart-y-variantes.html).

*Diagrama: **Tres metas, tres formas.** Tres columnas. Churn: un límite, con una línea horizontal en 0,5 % y la zona por debajo marcada «cumple» y la de arriba «no cumple»; el 0,50 exacto cae fuera. MRR: un ritmo, con una curva que sube cada mes un 5 % sobre el anterior, de 4,20 millones en diciembre de 2026 a 7,54 millones en diciembre de 2027. EBITDA: un pendiente, con un signo de interrogación y una flecha que dice «lo fija la dirección cuando apruebe la política». Cada columna dice cómo se verifica.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/15-las-metas-de-la-direccion.html#15-diagrama-1))

## La meta de churn: un límite estricto

La primera meta suena simple, pero esconde tres decisiones de redacción.

**«Estrictamente menor a 0,5 %».** Significa que 0,50 % **no** cumple. Con 100.000 clientes, 0,5 % son 500 bajas; 500 bajas **no** cumple, 499 sí. Esa diferencia de una sola baja parece una exageración hasta que se necesita decidir si un mes cumplió o no; con una regla clara no hay discusión. La regla es: el límite en clientes es **la mitad de un centésimo de la base** (0,005 × base), redondeada hacia arriba, menos uno. Con 100.000 clientes, 0,005 × 100.000 = 500, y el límite es **499**. Con 105.000 serían 525 y el límite, **524**.

**«Mensual».** La base cambia cada mes, y el límite se mueve con ella. Si la base crece, el límite en clientes sube: con 108.000 clientes, 0,5 % son 540, y el máximo es 539. Por eso la meta se expresa en porcentaje, no en un número fijo de bajas.

**«Seis meses seguidos».** Es la condición que evita que un mes bueno pase por un resultado. Un mes aislado puede deberse a que justo no hubo corte de energía, o a que se cerró una campaña de retención. Seis meses seguidos dicen que el sistema (el conjunto de personas, reglas y datos que se ocupan de retener) está en otro nivel.

**La meta interna: 0,45 %.** Para tener margen, retención se fijó su propia meta, **0,45 %** (450 bajas con 100.000 clientes), más estricta que el límite de la dirección. Eso deja un colchón de 50 bajas por mes frente a un mes malo. Cuando una meta es un límite, conviene operar con una meta interna más exigente: el que apunta justo al borde se pasa la mitad de los meses.

De hoy a la meta hay camino: el churn es de 1,5 % (1.500 bajas al mes) y la meta interna es 450. Hay que **evitar 1.050 bajas por mes**.

> **Laboratorio interactivo: El límite estricto**
>
> Cambia la base de clientes y las bajas del mes y mira cuál es el límite en clientes, cuánto falta o sobra y si el mes cumple. Prueba el caso del borde: 100.000 clientes con 500 bajas, que son exactamente el 0,50 %. ¿Cumple? Luego carga los meses de 2027 de la historia ficticia y mira cuáles quedaron bajo el límite.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/15-las-metas-de-la-direccion.html#15-lab-1

## De dónde saldrán las bajas que hay que evitar

No se puede bajar el churn de golpe; hay que atacar las causas, una por una. El análisis de causas del mes de diciembre de 2026 reparte las 1.500 bajas así, con la meta que se fijó para cada una:

| Causa | Hoy | Meta | Se evita | Palanca |
|---|---|---|---|---|
| Fallas de servicio | 450 | 90 | −360 | Disponibilidad (G01, G02) |
| Precio | 330 | 100 | −230 | Retención con ofertas (I02) |
| Atención | 255 | 60 | −195 | Resolución (G04) |
| Mora (falta de pago) | 225 | 90 | −135 | Cobranza (T10, I02) |
| Mudanza | 150 | 80 | −70 | Traslado de servicio (I02) |
| Otras | 90 | 30 | −60 | Varias |
| **Total** | **1.500** | **450** | **−1.050** |  |

Dos lecturas útiles. **Primero**, la meta no se alcanza con una palanca: las fallas son el 30 % del problema, pero eliminarlas por completo solo daría 450 de las 1.050 bajas a evitar. Hace falta atacar las seis causas, y cada causa tiene un dueño distinto. **Segundo**, con lo que ya existe (las alertas de falla, un descuento puntual, mejores respuestas) se evitaría **apenas un tercio**, unas 500 bajas, lo que lleva el churn a 1,0 %. El resto exige cosas que hoy no existen: un modelo que prediga quién se irá, ofertas personalizadas, procesos de cobranza distintos. Ahí entra el piloto del capítulo 17.

Una advertencia que ya viste en el capítulo 14: estas causas son relaciones **causales**, no de fórmula. Que 450 bajas tengan «falla» como causa no significa que, resueltas las fallas, esos clientes se queden; muchos se irían por otra razón. La meta por causa es una **hipótesis de trabajo** que cada mes se revisa con las bajas reales.

*Diagrama: **De 1.500 bajas a 450.** Seis barras horizontales dobles, una por causa. Cada una muestra su valor de hoy (barra llena) y su meta (barra rayada): fallas 450 a 90, precio 330 a 100, atención 255 a 60, mora 225 a 90, mudanza 150 a 80, otras 90 a 30. A la derecha, la reducción de cada una: −360, −230, −195, −135, −70 y −60. Abajo, un marcador del total: 1.500 a 450, con 1.050 bajas por evitar.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/15-las-metas-de-la-direccion.html#15-diagrama-2))

## La meta de MRR: un ritmo compuesto

La segunda meta es de otra naturaleza. **«5 % compuesto cada mes»** significa que cada mes el MRR crece un 5 % **sobre el mes anterior**, no sobre el de diciembre de 2026. Con 4,20 millones al inicio:

| Mes | MRR (millones US$) |
|---|---|
| Diciembre de 2026 | 4,20 |
| Enero de 2027 | 4,41 |
| Marzo de 2027 | 4,86 |
| Junio de 2027 | 5,63 |
| Septiembre de 2027 | 6,52 |
| **Diciembre de 2027** | **7,54** |

La fórmula es **MRR(m) = 4,20 × 1,05^m**, donde *m* es el número de meses desde diciembre de 2026. En doce meses el resultado es 4,20 × 1,05¹² = 4,20 × 1,796 = **7,54 millones: +79,6 %**.

Fíjate en esa cifra. La dirección dijo «5 % al mes», que suena a poco, y se comprometió a un crecimiento de casi **80 % al año**. Tres formas de leer lo mismo ayudan a no equivocarse:

- **Compuesto (5 % sobre el mes anterior):** +79,6 % en el año, 7,54 millones.
- **Lineal (5 % del MRR inicial cada mes, siempre los mismos US$210.000):** +60 %, 6,72 millones.
- **Una sola vez (+5 % y listo):** 4,41 millones.

Las tres son «5 %». La diferencia entre la lineal y la compuesta es de US$820.000 al mes al final del año. El interés compuesto lo ven todos con una cuenta de ahorros, pero en una empresa significa que **el esfuerzo del mes 12 es mucho mayor que el del mes 1**: en enero hay que sumar US$210.000 de MRR; en diciembre, **US$359.000**. Y este es un desafío con un nombre propio: la meta es **exponencial** y la capacidad de la empresa es **lineal**.

*Diagrama: **Compuesto, lineal y una sola vez.** Un gráfico de líneas, de diciembre de 2026 a diciembre de 2027, con el MRR en millones de dólares. La curva compuesta sube de 4,20 a 7,54 (+79,6 %), cada vez más empinada. La recta lineal sube de 4,20 a 6,72 (+60 %). La línea plana de «una sola vez» queda en 4,41. Una flecha en diciembre marca la diferencia entre la compuesta y la lineal: unos US$820.000 al mes.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/15-las-metas-de-la-direccion.html#15-diagrama-3))

## Lo que exige el ritmo: cuántas altas hacen falta

¿Qué hace falta para crecer 5 % en un mes? Una cuenta de bajo nivel, con los movimientos del **puente de MRR** (*MRR bridge*: la cuenta que lleva el MRR de un mes al siguiente, del capítulo 14) responde. Primero se necesita **más MRR bruto**: crecer el 5 % del MRR del mes anterior **y** reponer lo que se pierde por bajas y por **contracción** (clientes que bajan de plan o reciben descuentos). Después se traduce a clientes. La aproximación que usa el caso es que cada dólar nuevo de MRR de nuevas altas pesa 0,6 en esa cuenta (el resto viene de reactivación, expansión y precio):

**Altas necesarias en el mes m ≈ 0,6 × 5 % × MRR(m−1) ÷ US$42**

Con el MRR de diciembre (4,20 millones), en enero se necesitarían 0,6 × 0,05 × 4.200.000 ÷ 42 = **3.000 altas**. La capacidad de instalación es de **1.800**. Ya en el primer mes **faltan 1.200 altas**, unos US$50.400 de MRR. Y en cada mes siguiente la necesidad crece (porque el MRR base crece) mientras que la capacidad no se mueve si nadie la amplía.

Esa diferencia, 1.200 altas que no caben, es el hilo de la sección «¿Son alcanzables?».

## El puente: de hoy a la meta

La mejor forma de ver el ritmo es el puente de MRR del capítulo 14 puesto dos veces, con la misma estructura: **lo que ocurre hoy** y **lo que habría que lograr en un mes** para crecer 5 % (US$210.000). Los seis movimientos, en dólares de MRR al mes:

| Movimiento | Hoy | Meta | Diferencia |
|---|---|---|---|
| Nuevas altas (1.700 hoy; 3.000 en la meta) | +71.400 | +126.000 | +54.600 |
| Expansión (500 subidas hoy; 4.200 en la meta) | +7.500 | +63.000 | +55.500 |
| Reactivación (100 hoy; 500 en la meta) | +4.200 | +21.000 | +16.800 |
| Precio (monetización) | 0 | +33.600 | +33.600 |
| Bajas (1.500 hoy; 450 en la meta) | −63.000 | −18.900 | +44.100 |
| Contracción | −8.000 | −14.700 | −6.700 |
| **Neto** | **+12.100** | **+210.000** | **+197.900** |

La última fila es la que debe quedar en la memoria: hoy se crece **0,29 %** al mes y se pide **5 %**. Hay que cerrar una brecha de **US$197.900 por mes**, y lo interesante es que **ninguna palanca sola la cierra**. La retención aporta US$44.100, adquisición, US$54.600, expansión US$55.500 y el precio US$33.600. Hay una cifra incómoda: la contracción **empeora** (−6.700), porque subir el precio y vender más planes grandes deja más clientes con descuentos y bajadas de plan.

*Diagrama: **El puente de MRR: hoy y a la meta.** Dos columnas de seis barras horizontales cada una, con la misma escala. A la izquierda, «hoy»: +71.400, +7.500, +4.200, 0, −63.000, −8.000, neto +12.100. A la derecha, «a la meta»: +126.000, +63.000, +21.000, +33.600, −18.900, −14.700, neto +210.000. Entre las dos, la brecha de cada movimiento, y abajo el total: faltan US$197.900 de MRR al mes.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/15-las-metas-de-la-direccion.html#15-diagrama-5))

### La práctica: el límite estricto y el puente a la meta

### Práctica (en la terminal): Calcular el límite, verificar un mes y armar el puente

Con Python de la biblioteca estándar vas a calcular el límite estricto de churn para varias bases, comprobar qué meses cumplen, proyectar la meta compuesta y armar el puente. Guarda el script como `metas.py`.

```
import math

def limite_bajas(base, tasa=0.005):
    """Máximo de bajas que cumple 'estrictamente menor a la tasa'."""
    return math.ceil(base * tasa) - 1

for base in (100_000, 100_300, 105_000, 108_000):
    print(f"base {base:>7,}: límite {limite_bajas(base)} bajas (tasa {limite_bajas(base)/base:.3%})")

print("\n--- ¿Cumple el mes? ---")
for base, bajas in ((100_000, 500), (100_000, 499), (105_636, 613), (109_154, 535)):
    ok = bajas <= limite_bajas(base)
    print(f"{base:,} clientes, {bajas} bajas = {bajas/base:.3%} -> {'cumple' if ok else 'NO cumple'}")

print("\n--- Meta compuesta de MRR (5 % mensual) ---")
mrr0 = 4_200_000
compuesto = mrr0 * 1.05 ** 12
lineal = mrr0 * (1 + 0.05 * 12)
print(f"Diciembre de 2027: compuesto {compuesto:,.0f} (+{compuesto/mrr0-1:.1%}); lineal {lineal:,.0f} (+{lineal/mrr0-1:.0%})")
altas_enero = 0.6 * 0.05 * mrr0 / 42
print(f"Altas necesarias en enero: {altas_enero:,.0f} contra 1.800 de capacidad -> faltan {altas_enero-1800:,.0f}")

print("\n--- Puente a la meta (US$ de MRR) ---")
hoy = {"altas": 71_400, "expansión": 7_500, "reactivación": 4_200, "precio": 0, "bajas": -63_000, "contracción": -8_000}
meta = {"altas": 126_000, "expansión": 63_000, "reactivación": 21_000, "precio": 33_600, "bajas": -18_900, "contracción": -14_700}
for k in hoy:
    print(f"{k:13} hoy {hoy[k]:>8,}  meta {meta[k]:>8,}  brecha {meta[k]-hoy[k]:>8,}")
print(f"Neto hoy {sum(hoy.values()):,} ({sum(hoy.values())/mrr0:.2%}); neto meta {sum(meta.values()):,} ({sum(meta.values())/mrr0:.2%})")
```

```
# Windows
python metas.py

# macOS y Linux
python3 metas.py
```

1. Confirma que con 100.000 clientes, 500 bajas **no** cumple y 499 sí.
2. Cambia la tasa del límite a `0.0045` (la meta interna) y mira los nuevos límites.
3. Cambia el crecimiento de 5 % a 3 % y mira cuánto da en doce meses.

**Qué observar:** el límite es siempre **uno menos** que el redondeo hacia arriba de la tasa, por eso 0,5 % de 100.000 son 500 bajas pero el límite es 499. El crecimiento compuesto da casi 80 % en un año aunque cada mes «solo» sea 5 %, y la brecha entre hoy (+12.100) y la meta (+210.000) es de unos US$198.000 de MRR por mes: eso es lo que las ocho palancas tienen que llenar juntas.

> **Laboratorio interactivo: La meta compuesta**
>
> Elige el ritmo mensual de crecimiento (de 0 a 8 %), la forma de contarlo (compuesto, lineal o una sola vez) y la capacidad de instalación, y mira a qué cifra llega el MRR en diciembre de 2027 y qué mes se queda sin capacidad. Con el 5 % compuesto, ¿cuántas altas necesitas en enero? ¿Y en diciembre? ¿Cuánto crecimiento anual te da un 3 % mensual?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/15-las-metas-de-la-direccion.html#15-lab-2

## Tres números del mismo mes: MRR, ingreso reconocido y caja

Una de las discusiones más largas del comité fue sobre **qué contar**. La meta habla de MRR, pero ese no es el número que va a los estados financieros. Para un mismo mes hay tres cifras distintas, y las tres son correctas:

| Cifra | Qué es | Cuándo se cuenta |
|---|---|---|
| **MRR** (*monthly recurring revenue*, ingreso mensual recurrente) | Lo que se factura cada mes a los clientes activos, con impuesto | A fin de mes, sobre quienes siguen activos |
| **Ingreso reconocido** (*recognized revenue*) | Lo que se devengó en el mes por días de servicio, sin impuesto | Día a día, conforme se presta el servicio |
| **Caja** (*cash*) | Lo que efectivamente se cobró | Cuando el cliente paga, que puede ser semanas después |

Un ejemplo con una sola alta. Un cliente Hogar 500 (US$45 con impuesto, US$39,13 sin impuesto) se activa el **20 de enero**. En el MRR de enero entra completo, pues a fin de mes está activo. En el **ingreso reconocido** de enero cuenta 12 de los 31 días: unos US$15. En **caja**, si paga a los 15 días de la factura de febrero, entra a mediados de febrero o más tarde. Tres cifras de un mismo cliente, tres meses distintos.

Para un mes completo del operador, la relación que conviene recordar: **ingreso reconocido ≈ MRR de cierre ÷ 1,15** (se quita el 15 % de impuesto). Con el MRR de diciembre de 2026, 4.200.000 ÷ 1,15 = **3.652.000**: la cifra que el capítulo 13 puso como ingreso del mes.

Por qué importa para las metas: una meta de MRR se **cumple antes** de lo que se refleja en el estado de resultados, y se puede cumplir con clientes que luego no pagan. El comité dejó esa discusión como una **decisión pendiente** (DEC-D01-001: si la meta oficial es de MRR o de ingreso reconocido) y mientras tanto fijó la meta en MRR, que se mide más rápido y es la que gobierna las acciones del mes. Cada vez que veas una cifra de ingresos en este caso, pregunta primero: ¿cuál de las tres es?

*Diagrama: **Tres números del mismo mes.** Una línea de tiempo de enero y febrero con un cliente que se activa el 20 de enero. Primera fila, MRR: el cliente entra completo en enero (US$45 con impuesto). Segunda fila, ingreso reconocido: 12 de 31 días en enero (unos US$15) y el mes completo en febrero. Tercera fila, caja: el cobro cae a mediados de febrero. Debajo, la regla: ingreso reconocido ≈ MRR de cierre ÷ 1,15, con 4,20 millones y 3,652 millones como ejemplo de diciembre.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/15-las-metas-de-la-direccion.html#15-diagrama-6))

## La meta de EBITDA: cuando todavía no hay número

La tercera meta es una **ausencia**. El comité dijo: «aún no ponemos una cifra de EBITDA». Parece una falta de decisión; en realidad es una decisión con razones.

**Qué cuenta como gasto operativo todavía no está firmado.** El EBITDA de 1.352 miles se calculó con una política provisional: el programa de implantación (el trabajo de poner los 35 sistemas) ¿es un gasto o una inversión? ¿Las licencias de la plataforma **ESM** (*Enterprise System Management*, gestión de sistemas empresariales) se capitalizan o pasan por OPEX? Mientras las reglas no estén aprobadas, cualquier meta de EBITDA se puede cumplir o incumplir solo por cómo se clasifica un gasto.

**Una meta de EBITDA mal puesta empuja a recortar lo que no debe.** Con una meta numérica en el aire, la reacción más rápida es recortar atención o mantenimiento, justo lo que sostiene la retención. Ya viste que el árbol dice que los ingresos pesan seis veces más que cualquier renglón de costos.

**El crecimiento y el EBITDA compiten por la misma plata.** Crecer 5 % al mes cuesta (cada alta se paga unos US$304 de OPEX antes de que dé un dólar). Cuanto más rápido se crece, **menos** EBITDA se ve al principio. Fijar las dos metas a la vez sin entender la relación es pedir dos cosas opuestas.

Mientras tanto, la empresa trabaja con un **escenario de referencia**, que no es una meta. Un escenario ilustrativo: si los ingresos crecen 5 % en un periodo y el OPEX, 2 %, el EBITDA pasa de 1.352 a **1.489 miles** y el margen, de 37,0 % a **38,8 %**. Es una cuenta para tener una idea del orden de magnitud, no un compromiso. La cuenta: 3.652 × 1,05 = 3.835; 2.300 × 1,02 = 2.346; 3.835 − 2.346 = 1.489, y 1.489 ÷ 3.835 = 38,8 %.

El tratamiento correcto de un pendiente es **ponerle dueño, fecha y condición**: lo resuelve la dirección estratégica (D01), con finanzas (T10), cuando la política contable esté firmada. Anotado así, no es una omisión: es una promesa de decidir. Un pendiente sin dueño sí lo es.

> **En la práctica.** **Cómo se escribe una meta que se puede verificar.** Una meta bien escrita responde cinco preguntas: ¿cuál es el indicador y cómo se calcula?, ¿cuál es el valor de hoy?, ¿cuál es el valor a alcanzar y cuándo?, ¿quién responde? y ¿qué límites no se pueden romper? Sobre los límites, la meta de churn de Fibra Ejemplo tiene cuatro: que el margen siga sano (no se retiene regalando el servicio), que se respete la privacidad del cliente, que dar de baja siga siendo fácil y legítimo, y que **nunca se demore una baja** para mejorar la cifra. Esa última existe porque una meta de churn tiene una trampa: la manera más barata de bajar el churn es hacer más difícil irse. El riesgo de las metas que hacen daño, y cómo evitarlo, está en [«Definición de objetivos»](https://aaramirez.github.io/definicion-de-objetivos/03-cuando-las-metas-hacen-dano.html).

## ¿Son alcanzables? La capacidad de instalación como restricción

Una meta bien escrita pasa tres pruebas: tiene **definición** (qué se cuenta y de dónde sale), **fórmula** (cómo se calcula, para que dos personas obtengan el mismo número) y **factibilidad** (si los recursos de hoy alcanzan para llegar). Las dos primeras se vieron meta por meta; la tercera es la que casi nadie hace.

| Meta | Definición | Fórmula | ¿Es factible hoy? |
|---|---|---|---|
| Churn | Clara: bajas ÷ clientes al inicio | Límite = ⌈0,005 × base⌉ − 1 | Un tercio (unas 500 bajas) con lo que existe; el resto exige capacidades nuevas |
| MRR | Pendiente: MRR o ingreso reconocido (`DEC-D01-001`) | MRR(m) = 4,20 × 1,05^m | No: se piden 3.000 altas y caben 1.800 |
| EBITDA | Pendiente: la política de qué cuenta como gasto | Sin fórmula de meta | No se puede juzgar sin número |

La **restricción** (*constraint*) es el eslabón que limita el rendimiento de toda la cadena: la idea es de Eliyahu Goldratt (*La meta*, 1984). En Fibra Ejemplo ese eslabón es la capacidad de instalación, no las ventas ni la red. Por eso las tres palancas del capítulo 14 (adquisición, capacidad y retención) no se pueden tratar por separado. Con 3.000 altas necesarias y 1.800 instalables, no hay campaña de ventas que alcance; hace falta capacidad. Y con 1.500 bajas, la mitad del esfuerzo de las altas se gasta en reponer lo que se fue.

Hay otra cuenta que cambia la mirada. El **embudo** hacia 3.000 altas, con los porcentajes de hoy: 15.000 prospectos calificados (hoy son 8.000) × 25 % de conversión = 3.750 pedidos × 80 % de activación (hoy es 90 %; la meta usa un número más conservador) = **3.000 altas**. Eso implica casi **duplicar los prospectos**, y es un costo: cada alta adicional cuesta unos **US$304** de OPEX (el CAC de US$164,7, que es el gasto comercial entre las altas nuevas, más US$139 de instalar) y unos US$220 de **CAPEX** (*capital expenditure*, inversión en equipos y acometida). Esos US$304 se recuperan en unos **8,3 meses**, pero eso es **sobre el ingreso, sin costo variable ni CAPEX**; con ambos son unos 16 meses, como cuenta el [capítulo 20](https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html). Es decir, crecer al 5 % mensual consume caja durante el año aunque el EBITDA sea positivo.

*Diagrama: **Las altas que pide el ritmo contra las que caben.** Un embudo a la izquierda: 15.000 prospectos, 25 % de conversión, 3.750 pedidos, 80 % de activación, 3.000 altas. A la derecha, dos barras verticales: «capacidad de instalación» de 1.800 y «altas necesarias en enero» de 3.000; la diferencia de 1.200 se marca en rojo («faltan 1.200 altas, US$50.400 de MRR»). Debajo, el costo de cada alta nueva: US$304 de OPEX, que se recuperan en unos 8,3 meses de ingreso, sin costo variable ni CAPEX.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/15-las-metas-de-la-direccion.html#15-diagrama-4))

### De las metas a los sistemas

Las tres metas dan el encargo a los sistemas que vienen. **La meta de churn** es de la retención (I02), con las palancas de disponibilidad (G01), resolución (G04) y cobranza (T10). **La meta de MRR** es del crecimiento de ingresos (S02), que reparte la brecha de US$197.900 entre adquisición (I01), expansión (I03), reactivación (I04), monetización (I05) y retención, y que depende de capacidad de instalación (G03). **La meta de EBITDA** es de la dirección estratégica (D01), con la eficiencia de gastos (S03) y la rentabilidad (S01) que la miden.

Hay un punto delicado. Las metas llegan arriba del árbol y bajan, pero también chocan: más altas (meta de MRR) piden más instalaciones, que cuestan, y eso presiona el EBITDA, que no tiene meta. Más descuentos de retención bajan el margen. Un sistema de **gobierno** (D01 a D05) existe para resolver estos choques con reglas conocidas y no con quien grite más fuerte. El capítulo 12 lo contó; el capítulo 16 muestra dónde está cada pieza en el mapa.

Una última cosa, hacia delante. En marzo de 2028 se podrá mirar lo que pasó. La historia ficticia que cuenta el [capítulo 56](https://aaramirez.github.io/telco-red-de-sistemas/56-un-ano-de-operacion.html) da este resultado: el MRR de diciembre de 2027 creció **20,8 %** en lugar de los 79,6 % que pedía la meta compuesta, y el churn estuvo por debajo de 0,5 % **desde septiembre de 2027**, con lo que el criterio de seis meses seguidos se cumpliría en febrero de 2028. Una meta de límite se alcanzó con trabajo; una meta de ritmo resultó demasiado ambiciosa para la capacidad de la empresa. La lección no es que el comité se equivocó, sino que **las tres formas de meta fallan de forma distinta**, y por eso conviene verlas por separado.

> **En Fibra Ejemplo.** En la reunión del 4 de enero, **Alberto Lugo** preguntó a **Renata Silva**, la líder de retención, si el 0,5 % era posible. Renata contestó con una cuenta en la servilleta: «si no hacemos nada nuevo, nos quedamos en 1 %; para llegar a 0,5 % necesito ver quién se va antes de que se vaya». Alberto le preguntó cuánto tiempo necesitaba para probar esa idea en pequeño. Renata dijo que un piloto de tres meses, con un grupo que recibe la intervención y otro que no, para saber si funciona de verdad. Esa respuesta es el comienzo del expediente que se lee en el capítulo 17.

La idea clave: **Una meta sin definición, sin fórmula y sin factibilidad no es un contrato: es un deseo.**

### Pruébate

- **¿Por qué 500 bajas con 100.000 clientes no cumple «estrictamente menor a 0,5 %»?**
  Respuesta: Porque 500 ÷ 100.000 es exactamente 0,50 %, que no es menor que 0,5 %. El máximo que cumple es 499.
- **¿Por qué se fijó una meta interna de 0,45 % si la de la dirección es 0,5 %?**
  Respuesta: Para tener colchón: si se opera justo en el borde, la mitad de los meses se pasa del límite por azar. Con 0,45 % hay 50 bajas de margen.
- **¿Qué significa que la meta de MRR es «compuesta» y por qué +5 % al mes es +79,6 % al año?**
  Respuesta: Que cada mes crece 5 % sobre el mes anterior y no sobre el inicial: 4,20 × 1,05¹² = 7,54 millones, casi 80 % más.
- **¿Por qué la meta de EBITDA se dejó sin número?**
  Respuesta: Porque la política de qué cuenta como gasto operativo no está firmada y una meta numérica empujaría a recortar lo que sostiene la retención. Es un pendiente con dueño (D01 con finanzas) y condición, no una omisión.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es una meta de dirección (subir o bajar, sin un valor fijado de antemano) y cuándo conviene en lugar de un límite o un ritmo?
   Pista: busca «OKR directional vs committed key results».
2. ¿Qué es la ley de Goodhart y qué tiene que ver con una meta de churn que se puede mejorar dificultando la baja?
   Pista: busca «Goodhart's law».
3. ¿Qué es el ARR (*annual recurring revenue*) y cuándo conviene reportarlo en vez del MRR?
   Pista: busca «ARR vs MRR when to use».
4. ¿Cómo se calcula una tasa de crecimiento mensual compuesta a partir de una cifra anual?
   Pista: busca «CMGR compound monthly growth rate».

### Para saber más

- [Definición de objetivos: SMART y variantes](https://aaramirez.github.io/definicion-de-objetivos/04-smart-y-variantes.html) · cómo se escribe una meta que se pueda verificar
- [Definición de indicadores: la ficha técnica](https://aaramirez.github.io/definicion-de-indicadores/03-la-ficha-tecnica.html) · la ficha del indicador detrás de cada meta
- [Churn rate](https://en.wikipedia.org/wiki/Churn_rate) · la definición general del churn
- [Compound interest](https://en.wikipedia.org/wiki/Compound_interest) · por qué el 5 % compuesto crece tanto
