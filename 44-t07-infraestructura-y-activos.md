---
titulo: "T07 Gestión de Infraestructura y Activos"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 44 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/44-t07-infraestructura-y-activos.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# T07 Gestión de Infraestructura y Activos

*En octubre de 2027, 38 clientes de la central Puerto esperaron una instalación porque no había un puerto libre, aunque el inventario decía que sobraban. La tarjeta se pidió tarde y el inventario no mostraba que los puertos libres estaban en cajas llenas. Este capítulo es el expediente de T07, el sistema que sabe qué hay en la red, dónde está, en qué condición y cuánto le queda: una exactitud del inventario de 96 %, una regla de ocupación del 80 % que adelanta el pedido de cada tarjeta, la lista de equipos que ya pasaron su vida útil y la cuenta que separa depreciación, EBITDA y caja. Harás dos laboratorios, la lista de implantación y una práctica con datos del caso.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/44-t07-infraestructura-y-activos.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

## La idea con una analogía, y qué no es este sistema

Piensa en el catálogo de una biblioteca. Sirve si el libro está donde dice la ficha. Si cuatro de cada cien no están, el lector pierde su tiempo y el bibliotecario compra ejemplares de más porque no ve los que ya tiene. Un catálogo exacto no se nota: se nota la compra que no hubo que hacer.

**T07 Gestión de Infraestructura y Activos** es el catálogo vivo de la red de Fibra Ejemplo: sus **OLT** (*Optical Line Terminal*, el equipo de la central que da la fibra a un barrio), los puertos **PON** (*Passive Optical Network*, la red óptica pasiva: cada puerto sirve a varias casas por un mismo hilo), las cajas **NAP** (*Network Access Point*, la caja de la calle de donde sale la acometida a cada casa), la fibra y los armarios. Es un **sistema orientado a resultados** (*outcome-oriented system*): personas, agentes de **IA** (*Artificial Intelligence*, inteligencia artificial: programas que leen datos y proponen o hacen tareas acotadas), reglas e interfaces con un **resultado** (*outcome*) propio, un dueño y un ciclo cerrado. Su resultado es que el inventario diga la verdad y que la inversión llegue antes de que la capacidad se acabe. Una **actividad** (*activity*), en cambio, es lo que se hace para lograrlo: contar cajas, levantar planos, conciliar listas. Las actividades son medios; el sistema se gobierna por el resultado.

Tres cosas que T07 **no** es, según el criterio del [capítulo 6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html):

- **No es un departamento ni una hoja de cálculo.** Depende de quienes instalan, empalman y reparan, que ven la verdad en la calle.
- **No es un software.** Un **GIS** (*Geographic Information System*, el mapa de la planta), una **CMDB** (*Configuration Management Database*, la base que guarda qué equipos hay y cómo se relacionan) y un **ERP** (*Enterprise Resource Planning*, el sistema donde viven las compras y los activos contables) son herramientas que T07 usa. Aquí «sistema» es un resultado con dueño ([curso de arquitectura](https://aaramirez.github.io/arquitectura-de-sistemas-telco/)).
- **No es G01 ni G02.** G01 opera la red; G02 la mantiene. T07 sabe qué hay y cuánto cabe, y se lo entrega a los dos. Tampoco decide el presupuesto: propone la inversión con una regla y D03 la aprueba.

*Una propuesta, no una norma.* El modelo de 35 sistemas, la ficha de 12 componentes y las 8 etapas son una propuesta de este caso. Fibra Ejemplo es ficticia y su historia (enero de 2027 a marzo de 2028) es ficción: las cifras son ilustrativas.

## Ficha ejecutiva

La ficha ejecutiva (`FAS_EXEC`) cabe en una tabla. Es lo primero que lee quien llega al expediente.

| Campo | T07 en Fibra Ejemplo |
|---|---|
| Propósito | Saber qué hay en la red, dónde está y cuánto le queda, y pedir la capacidad antes de que falte |
| Resultado | Exactitud del inventario por puerto y por caja: de 96 % a 99 % o más |
| Brecha en diciembre de 2027 | 97,2 %: faltan 1,8 puntos porcentuales (pp); la exactitud sube un poco por trimestre |
| Dueño | Gustavo Lema, jefe de activos e inventario de red |
| Límites | No se compra una tarjeta que la regla de ocupación no pide ni se retrasa una que sí pide; una verificación en terreno cuesta menos que una visita perdida; ningún activo sin una ubicación válida |
| Decisión pendiente | `DEC-T07-003`: renovar las tres OLT que pasaron su vida útil de 8 años (unos US$114.000) |
| Próximos criterios | Cerrar la etapa 4 (exactitud medida sola cada mes y ocupación por puerto calculada cada día) y decidir `DEC-T07-003` |

## Identidad y límites

T07 existe para que la red de Fibra Ejemplo tenga un inventario en el que se pueda confiar y una regla para crecer a tiempo. Dentro quedan el **registro de activos** (cada OLT, tarjeta, puerto, caja, empalme y tramo de fibra con su ubicación y estado), la ocupación por puerto, la lista de equipos por vencer, la regla de pedido de capacidad y la auditoría por muestra. Quedan fuera operar la red (G01), mantenerla (G02), comprar (G07), instalar (G03) y decidir cuánto invertir (D03). Para dar escala: Fibra Ejemplo tiene 100.000 clientes, 48 OLT, unos 3.850 puertos PON y unas 15.400 cajas NAP (cuatro por puerto). Con el criterio de planificación de 40 clientes por puerto (cada puerto podría atender hasta 64 casas, pero se deja margen), la red cabe unos 154.000 clientes; al 80 % de ocupación son unos 123.000, compatible con el tope de unos 125.000 del [capítulo 21](https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html).

T07 no recibe ninguna relación en el registro: los datos de instalaciones y reparaciones llegan como cambios al registro, no como un contrato del mapa. Entrega dos habilitaciones: infraestructura disponible a Operación de red (R049) e inventario de activos a Mantenimiento (R050).

*Diagrama: **Los vecinos de T07.** El sistema al centro. A la izquierda, en un recuadro punteado, lo que no tiene: el registro no le asigna ninguna relación de entrada. A la derecha lo que entrega, las dos de habilitación (naranja): R049, infraestructura disponible, a Operación de red (G01), y R050, inventario de activos, a Mantenimiento (G02).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/44-t07-infraestructura-y-activos.html#44-diagrama-1))

## Contrato de resultados

El **contrato de resultados** (*outcome contract*, `OUTCOMES.md`) fija qué se logra y dentro de qué límites («Definir indicadores»: [la ficha técnica](https://aaramirez.github.io/definicion-de-indicadores/03-la-ficha-tecnica.html); «Gestión por resultados con IA»: [capítulo 4](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html)). El de T07, `CR-T07 v1`, tiene un indicador principal y cuatro de apoyo.

**El indicador principal: exactitud del inventario.** Las 15.400 cajas no pueden auditarse enteras cada mes: se recorrerían en años. Por eso se mide con una **muestra aleatoria** (*random sample*) de 400 cajas al mes, que un equipo verifica en terreno contra el registro (puerto, cliente, estado y ubicación). Una caja está bien si todos los datos coinciden.

`KPI.T07.EXACTITUD_INVENTARIO` = cajas de la muestra con todos sus datos correctos ÷ cajas de la muestra. La fuente es la verificación en terreno, cruzada con el registro de activos. En diciembre de 2026 la **línea base** (*baseline*, el punto de partida), medida con la primera muestra de 400 cajas, es de **96 %**; la **meta** (*target*, el valor que se quiere alcanzar) es **99 % o más** y la alerta, **menos de 95 %**. En diciembre de 2027 es de **97,2 %**: 389 de 400 cajas, con un margen de ±1,6 pp (95,6 % a 98,8 %). No se distingue de 96 %, pero tampoco llega a 99 %: importa la tendencia.

| Indicador | Fórmula en palabras | Base (dic. 2026) | Meta | Alerta |
|---|---|---|---|---|
| `KPI.T07.EXACTITUD_INVENTARIO` | Cajas de la muestra con todos los datos correctos ÷ 400 | 96 % | ≥ 99 % | < 95 % |
| `KPI.T07.ORDENES_CON_ACTIVO` | Órdenes de trabajo con el activo identificado ÷ órdenes totales | 91 % | ≥ 98 % | < 90 % |
| `KPI.T07.OCUPACION_PUERTOS` | Clientes ÷ (puertos × 40), por central | por central | tarjeta en servicio antes de llegar a 80 % | 80 % proyectado en menos de 3 meses sin pedido |
| `KPI.T07.CAPEX_PLANTA_EJECUTADO` | **CAPEX** (*capital expenditure*, inversión) de planta ejecutado ÷ aprobado | no existía | ≥ 75 % | < 75 % |
| `KPI.T07.EQUIPOS_FUERA_DE_VIDA` | OLT con más años de uso que su vida útil de 8 años | 3 de 48 | 0 sin plan | cualquiera sin plan |

A diciembre de 2027, el 94 % de las órdenes llevan un activo (meta de 98 %), la inversión en planta está ejecutada al 100 % (el **piso** que S00 le pide a T07 y T10, el mínimo que no pueden dejar de entregar, es 75 %; [capítulo 18](https://aaramirez.github.io/telco-red-de-sistemas/18-s00-generacion-de-valor.html)) y 3 de las 48 OLT pasaron su vida útil: una es una OLT antigua de Sur, con firmware `A-4.8`.

Los **límites** (*guardrails*) son lo que no se puede degradar para llegar a la meta. Son cuatro: no se retrasa una tarjeta que la regla pide para ahorrar CAPEX (la inversión de planta tiene un piso de 75 %); no se baja la muestra de 400 cajas para mejorar el número; ningún activo se retira sin que G01 confirme que no tiene clientes; y toda corrección deja su rastro (quién, cuándo, de qué a qué).

La meta de 99 % la propuso Gustavo y la aprobó D02 el martes 14 de septiembre de 2027 (`CR-T07 v1`, `DEC-T07-001`, que fijó también la medición por muestra y no por conteo completo).

## Modelo causal

El **modelo causal** (*causal model*) dice qué determina el resultado. Cada **palanca** (*lever*) del sistema empuja uno de los factores de la tabla.

| Factor | Signo sobre la exactitud | Rezago | Control | Evidencia |
|---|---|---|---|---|
| Inventario actualizado | + | 1 mes | Directo | Cada instalación, reparación y mudanza cambia una caja |
| Condición de los equipos | + | Años | Influenciable | 3 de 48 OLT pasaron su vida útil de 8 años |
| Capacidad disponible | + sobre el servicio | 3 meses | Directo | Puerto cruzó 80 % en octubre de 2027 |
| Ubicación correcta | + | Inmediato | Parcial | G01 dice que el 4 % de las ubicaciones tienen un dato dudoso |
| Amortización y vida útil | contexto | Años | Contable | La depreciación no mueve el EBITDA pero sí la utilidad |
| Demanda de altas | − | 0 a 12 meses | Externo | De +300 a +2.269 altas netas al mes durante 2027 |

La demanda de altas es el factor externo que más pesa: cada alta consume un puerto y cada baja lo libera, y las dos pasan por una caja que T07 debería conocer.

*Diagrama: **El modelo causal de T07.** Seis factores a la izquierda determinan la exactitud del inventario por puerto y por caja: el inventario actualizado, la condición de los equipos y la capacidad disponible (en verde, mejoran el resultado); la ubicación correcta y la amortización (de contexto); y la demanda de altas, en naranja, que lo presiona. Cada caja dice su signo, rezago y grado de control. A la derecha, las dos entregas (R049 y R050); la flecha punteada devuelve lo medido a las causas.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/44-t07-infraestructura-y-activos.html#44-diagrama-2))

**Un hecho que cuesta: la ocupación de Puerto.** Con 430 puertos y 40 clientes por puerto, Puerto cabe 17.200 clientes; tenía 12.000 en diciembre de 2026 (69,8 %) y recibe el 15 % de las altas netas de la red. Con las altas de 2027 su ocupación pasa de 76,2 % en julio a **85,2 %** en diciembre.

*Diagrama: **La ocupación de los puertos de Puerto en 2027.** Seis barras, de julio a diciembre: 76,2 %, 77,7 %, 79,5 %, 81,3 %, 83,2 % y 85,2 %. La línea de 80 % es el umbral para pedir una tarjeta; la barra de octubre es la primera que la cruza. Con un plazo de 12 semanas, la tarjeta tenía que estar pedida desde julio para estar en servicio en octubre.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/44-t07-infraestructura-y-activos.html#44-diagrama-3))

**La regla de ocupación.** Una tarjeta PON de 16 puertos cuesta US$9.600 y tarda 12 semanas en llegar, instalarse y activarse. Si se pide con la central llena, hay clientes esperando; si se compra al 70 %, se compra de más. La propuesta de T07: la tarjeta debe estar en servicio antes de que la central llegue a 80 %; como tarda tres meses, el pedido sale cuando la proyección dice que el 80 % llega dentro de tres meses, y se compra lo necesario para volver a 70 % a los doce meses. Retro-aplicada a 2027:

| Central | Ocupación al final de 2027 | Cruza 80 % en | Tarjetas para volver a 70 % | Costo |
|---|---|---|---|---|
| Puerto | 85,2 % | octubre | 6 | US$57.600 |
| Centro | 82,0 % | noviembre | 7 | US$67.200 |
| Sur | 80,6 % | diciembre | 5 | US$48.000 |
| Las otras cinco | de 69,7 % a 74,4 % | no cruzan | 0 | 0 |
| **Total** |  |  | **18** | **US$172.800** |

Son US$172.800 de los US$1,8 millones de CAPEX anual de planta (US$150.000 al mes). No tenerlas costó, en octubre, 38 órdenes de Puerto en espera: cada una, una alta pospuesta y un cliente que puede irse.

> **Laboratorio interactivo: La ocupación de puertos PON**
>
> Mueve las altas netas por central y mira cuándo cada una cruza el 80 % de ocupación, en qué mes hay que pedir la tarjeta (tres meses antes) y cuántas necesita para volver a 70 %. Parte de «Diciembre de 2026: +300 al mes en la red», pasa a «Diciembre de 2027: +2.269 al mes» y elige después Puerto: ¿qué mes de pedido sale, y qué pasa con la central que ya cruzó el 80 %?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/44-t07-infraestructura-y-activos.html#44-lab-1

### Práctica (en la terminal): Calcula la ocupación de cada central, el mes en que cruza 80 %, cuándo pedir y el costo de las tarjetas

Vas a aplicar la regla de ocupación a las ocho centrales de Fibra Ejemplo con las altas netas de 2027, y a medir cuánto margen tiene una exactitud de inventario medida con una muestra de 400 cajas. Solo necesitas Python 3 (la biblioteca estándar, sin instalar nada). Guarda este programa como `ocupacion.py`:

```
from math import ceil, sqrt

CLIENTES_POR_PUERTO = 40   # criterio de planificación (de 64 casas posibles)
PEDIR_A = 0.80             # la tarjeta debe estar en servicio antes de llegar a 80 %
PLAZO_MESES = 3            # la compra tarda 12 semanas
VOLVER_A = 0.70            # la compra devuelve la ocupación a 70 %
PUERTOS_POR_TARJETA = 16
COSTO_TARJETA = 9_600      # US$

# (central, puertos PON, clientes a 31-12-2026, parte de las altas netas)
CENTRALES = [
    ("Centro", 600, 16_500, 0.18), ("Norte", 500, 12_500, 0.12),
    ("Sur", 480, 13_000, 0.14), ("Este", 460, 11_500, 0.11),
    ("Oeste", 440, 11_000, 0.10), ("Puerto", 430, 12_000, 0.15),
    ("Lago", 440, 11_500, 0.09), ("Valle", 500, 12_000, 0.11),
]
# altas netas de la red en cada mes de 2027 (altas menos bajas)
NETAS = [300, 546, 811, 1105, 1340, 1534, 1687, 1831, 1965, 2078, 2179, 2269]
MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"]

def usd(x):
    return "US$" + f"{x:,.0f}".replace(",", ".")

def pct(x):
    return f"{100 * x:.1f}".replace(".", ",") + " %"

print("OCUPACIÓN AL FINAL DE 2027 Y MES EN QUE CRUZA 80 %")
total_tarjetas = 0
for nombre, puertos, clientes, parte in CENTRALES:
    capacidad = puertos * CLIENTES_POR_PUERTO
    cruza = "no cruza"
    pedir = "-"
    acumulado = clientes
    for i, (mes, netas) in enumerate(zip(MESES, NETAS)):
        acumulado += netas * parte
        if acumulado / capacidad >= PEDIR_A and cruza == "no cruza":
            cruza = mes
            pedir = MESES[i - PLAZO_MESES] if i >= PLAZO_MESES else "ya tarde"
    ocup = acumulado / capacidad
    # puertos necesarios para volver a 70 %
    necesarios = ceil(acumulado / (CLIENTES_POR_PUERTO * VOLVER_A))
    tarjetas = max(0, ceil((necesarios - puertos) / PUERTOS_POR_TARJETA)) if ocup >= PEDIR_A else 0
    total_tarjetas += tarjetas
    print(f"  {nombre}: {pct(ocup)}, cruza 80 % en: {cruza}, pedir en: {pedir}, tarjetas para volver a 70 %: {tarjetas}")
print(f"  Tarjetas: {total_tarjetas}, costo {usd(total_tarjetas * COSTO_TARJETA)} de los US$1.800.000 de CAPEX anual de planta")

print()
print("EXACTITUD DEL INVENTARIO (muestra de 400 cajas)")
n, buenas = 400, 389
p = buenas / n
margen = 1.96 * sqrt(p * (1 - p) / n)
print(f"  Exactitud medida: {pct(p)} +/- {str(round(100 * margen, 1)).replace('.', ',')} puntos")
print("  ¿Llega a la meta de 99 %? " + ("sí" if p - margen >= 0.99 else "no"))
```

```
# Windows
python ocupacion.py

# macOS y Linux
python3 ocupacion.py
```

1. Mira qué tres centrales cruzan 80 %, cuándo y cuándo había que pedir.
2. Cambia `PEDIR_A` de `0.80` a `0.75`: ¿qué cambia? ¿Cuál queda a punto de cruzar?
3. Cambia `buenas = 400, 389` por `399`: ¿se llega a la meta de 99 %? ¿Qué margen tiene?
4. Duplica `NETAS`: ¿qué centrales cruzan y cuántas tarjetas pide la regla?

**Qué observar:** cruzan 80 % tres centrales: Puerto en octubre (había que pedir en julio), Centro en noviembre (agosto) y Sur en diciembre (septiembre). Para volver a 70 % hacen falta 18 tarjetas, US$172.800, el 9,6 % del CAPEX anual de planta. La exactitud de 389 cajas buenas es 97,2 % con un margen de ±1,6 puntos: no llega a 99 % y tampoco se distingue de 96 %. Con 399 buenas sí supera la meta. Una muestra de 400 sirve para ver una tendencia, no para decidir con un mes. Con 75 % cruzan las mismas tres, antes, y Lago (74,4 %) queda a un paso.

## Intervenciones y modo de operación

Cada causa prioritaria necesita una **intervención** (*intervention*): una acción con disparador, costo, efecto esperado y forma de revertirla (`OPERATING_MODEL.md`). T07 tiene cuatro, con identificadores `INT-T07-NN`.

| ID | Qué hace | Disparador | Costo | Efecto esperado | Reversión |
|---|---|---|---|---|---|
| `INT-T07-01` Inventariar | Conciliar cuatro fuentes (GIS, OLT, órdenes de G03 y reparaciones de G02) y auditar 200 cajas al mes en terreno | Cada mes, con el cierre | 1,25 **FTE** (*Full-Time Equivalent*, equivalente a tiempo completo: una persona con todo su tiempo) prestado por G02 en las visitas: US$7.500 al mes | Subir la exactitud 0,5 pp por trimestre | Se baja la auditoría si dos trimestres seguidos pasan de 99 % |
| `INT-T07-02` Planificar inversiones | Aplicar la regla de ocupación y preparar la lista de compras | Un puerto, central o zona al 80 % | Medio planificador de capacidad (US$3.000 al mes) | Cero clientes esperando por falta de puerto | Se corrige la regla si pide tarjetas que se quedan al 50 % |
| `INT-T07-03` Optimizar utilización | Reubicar clientes entre puertos y liberar los de bajas, para usar lo que ya hay | Una central al 78 % y otra al 65 % | Horas de cuadrilla de G02 | Aplazar una tarjeta uno o dos meses | Se detiene si sube el tiempo de visita |
| `INT-T07-04` Renovar y dar de baja | Identificar equipos que pasaron su vida útil y proponer su renovación | Un equipo supera 8 años de uso | US$38.000 por OLT: US$114.000 las tres | Menos fallas por edad y mantenimiento más barato | Se aplaza si la tasa de fallas del equipo es baja |

**Modo de operación.** En modo normal corren la conciliación mensual y el recuento semanal de ocupación (lunes); en modo **alerta** (una central se proyecta al 80 % en menos de tres meses sin pedido, o la exactitud baja de 95 %) decide Gustavo; si dos intervenciones chocan, manda D04.

**De dónde sale el inventario.** El GIS, las OLT (con las **ONT**, *Optical Network Terminal*, el equipo del cliente, que reportan), las órdenes de G03 y las reparaciones de G02 cuentan lo mismo. Si no coinciden, manda la verificación en terreno; T07 las concilia cada noche.

*Diagrama: **De cuatro fuentes a un registro único.** El GIS, las OLT, las órdenes de G03 y las reparaciones de G02 alimentan el registro de activos. De ahí salen tres entregas: la infraestructura disponible con ocupación por puerto a G01 (R049), el inventario de activos a G02 (R050) y la lista de ubicaciones dudosas, que va a verificarse en terreno. Cada corrección vuelve al registro con su rastro.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/44-t07-infraestructura-y-activos.html#44-diagrama-4))

## Capacidades

Una **capacidad** (*capability*) es algo que el sistema sabe o puede hacer, con independencia de quién lo haga. Las de T07:

| Tipo | Capacidad | Existe / falta | Quién la presta |
|---|---|---|---|
| Humana | Conciliar el inventario y planificar capacidad | G01 pide una persona dedicada a planificar capacidad ([capítulo 30](https://aaramirez.github.io/telco-red-de-sistemas/30-g01-operacion-de-red.html)); T07 propone compartirla 50/50 mientras se contrata | La decisión sigue pendiente |
| Humana | Verificar cajas en terreno | Existe | 1,25 FTE prestados por G02 (técnicos con la caja abierta) |
| Datos | Registro de activos con ocupación por puerto y condición | Se construye en la etapa 4 | T07 con T01 |
| Datos | Muestra aleatoria de 400 cajas al mes | Existe | T01 |
| Tecnología | GIS de la planta, gestor de redes y registro de activos | Existe | G06 y T09 |
| Agentes de IA | `ag-t07-conciliador` (compara las cuatro fuentes y propone correcciones) y `ag-t07-capacidad` (calcula la ocupación y avisa) | En **modo sombra** (*shadow mode*: el agente propone y no actúa) desde octubre de 2027 | T03 |

## Roles

El **dueño del resultado** (*outcome owner*) es una persona: **Gustavo Lema**. G01 sigue operando la red y G02 reparando; Gustavo no dirige ninguna cuadrilla, dirige el resultado.

| Rol | Quién | Dedicación a T07 | Decide |
|---|---|---|---|
| Dueño del resultado | Gustavo Lema | 70 % | Prioridades, regla de ocupación, qué se renueva |
| Planificador de capacidad | Una persona, compartida con G01 mientras se contrata | 50 % a T07 y 50 % a G01 | Cuándo se pide una tarjeta |
| Analista de inventario | Una persona del equipo | 100 % | Correcciones al registro |
| Verificadores en terreno | Técnicos de G02 (1,25 FTE) | Según la muestra | Qué dice la caja que se abre |
| Analista de evaluación | El analista de evaluación que T01 asigna (equipo de evaluación de T01) | 10 % | La muestra y su margen |
| Agentes de IA | `ag-t07-conciliador`, `ag-t07-capacidad` | Continua | Solo el nivel 1 |

El 30 % restante de Gustavo es de su **comunidad profesional** (*chapter*), que cuida el oficio de planta.

## Interfaces

Una **interfaz** (*interface*) es lo que un sistema le entrega a otro; el **contrato de interfaz** (*interface contract*) escribe cuánto, cuándo, con qué calidad y a quién se escala (el [capítulo 11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html) es el dueño de los tipos). Las de T07 son las del registro: ninguna de entrada y dos de salida.

| ID | Sentido | Tipo | Qué fluye | Contrato |
|---|---|---|---|---|
| R049 | De T07 a G01 | Habilitación | Infraestructura disponible | `CI-R049`: 99 % de exactitud, ocupación por puerto cada lunes y cambios de la red en un día hábil |
| R050 | De T07 a G02 | Habilitación | Inventario de activos | `CI-R050`: como máximo 2 % de ubicaciones dudosas y al menos 98 % de órdenes con activo |

**El contrato `CI-R049`.** G01 mide hoy la calidad del inventario en 96 % y pide 99 % ([capítulo 30](https://aaramirez.github.io/telco-red-de-sistemas/30-g01-operacion-de-red.html)); además necesita la ocupación de cada puerto para planificar enlaces (`DEC-G01-005`, del 11 de octubre de 2027, los planifica con ocupación al 80 %). T07 se lo entrega cada lunes. Si T07 no entrega un lunes, G01 sigue con el dato anterior y lo marca como antiguo. G01 devuelve los cambios que ve en la red (un puerto que no responde, una OLT nueva) y T07 los incorpora en un día hábil.

**El contrato `CI-R050`.** Mantenimiento necesita saber qué equipo repara y dónde está. G02 pide como máximo 2 % de ubicaciones dudosas y que el 98 % de sus órdenes de trabajo lleve el activo identificado ([capítulo 31](https://aaramirez.github.io/telco-red-de-sistemas/31-g02-mantenimiento.html)); hoy es 91 %. A cambio, G02 presta los 1,25 FTE para la auditoría en terreno: un acuerdo de doble sentido, para que ninguno pague solo.

## Recursos

Los **recursos** son lo que el sistema necesita para operar: demanda, capacidad y costo.

| Recurso | Demanda / capacidad | Costo |
|---|---|---|
| Personas propias | 2,2 FTE: Gustavo 0,7, planificador 0,5, analista 1,0 | US$13.200 al mes (2,2 × US$6.000 de costo cargado), ya en las líneas de su área |
| Verificación en terreno | 200 cajas por auditoría y 400 por muestra al mes: 600 × 20 minutos = 200 horas, 1,25 FTE prestados por G02 | US$7.500 al mes (1,25 × US$6.000), en la línea de mantenimiento |
| Registro y GIS | Licencias y alojamiento | US$2.800 al mes, en la línea de tecnología (G06) |
| Agentes | Dos agentes | US$800 al mes |
| CAPEX de planta | US$150.000 al mes (US$1,8 millones al año) | Gobernado por D03 |

**Demanda y capacidad.** El cuello de botella es la verificación en terreno: cada caja abierta cuesta unos 20 minutos entre el viaje y la comprobación, y de las 5.000 horas de técnico que G02 tiene al mes solo quedan unas 500 libres. Las 200 de la verificación caben; 4.000 cajas (1.333 horas) no. Por eso la muestra es de 400. El CAPEX de planta tiene un piso de 75 %: de los US$1,8 millones, T07 propone en qué se gasta, y G01, G02 y D03 deciden. Para 2027, la regla habría pedido 18 tarjetas (US$172.800, el 9,6 %) y las 3 OLT vencidas piden US$114.000 (el 6,3 %). El resto va a fibra, cajas y rutas (la ruta de Este y Puerto, `DEC-G01-006`, está en G01 y D03).

Una distinción que usa el laboratorio 2: la compra de una tarjeta es CAPEX, no un gasto del mes. No baja el **EBITDA** (*Earnings Before Interest, Taxes, Depreciation and Amortization*, la ganancia operativa antes de intereses, impuestos, depreciación y amortización): lo que baja la utilidad en los años siguientes es su **depreciación** (*depreciation*), el reparto contable del costo en los años de vida útil. La caja, en cambio, baja el día de la compra.

## Decisiones y autonomía

La **autonomía acotada** (*bounded autonomy*) deja cada decisión en el nivel más bajo que no pone en riesgo el resultado. El [capítulo 12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html) explica los cuatro niveles.

| Nivel | Quién | Qué decide en T07 |
|---|---|---|
| 1. Automático | Los agentes | Conciliar las cuatro fuentes, marcar una ubicación como dudosa, avisar de una central al 78 % |
| 2. Operativo | El analista y el planificador | Corregir una caja con evidencia, pedir una verificación en terreno, preparar una orden de compra |
| 3. Dueño | Gustavo Lema | Cuándo se pide una tarjeta (por la regla), reubicar clientes, aplazar un equipo |
| 4. Gobierno | D03, D02, D04 | La compra de una OLT o de una ruta (D03); cambiar la meta (D02); un choque entre sistemas (D04) |

Las **acciones prohibidas** para un agente: cambiar un puerto o una caja a «libre» sin evidencia de terreno, dar de baja un equipo, hacer un pedido de compra y cambiar su propia regla de ocupación. El **escalamiento** (*escalation*) sube un nivel si una central llega a 85 % sin tarjeta en camino, si la exactitud baja de 95 % o si se pide dar de baja un equipo con clientes.

> **Laboratorio interactivo: Depreciación no es EBITDA**
>
> Invierte en red cada mes y mira qué cambia en el EBITDA, en la utilidad y en la caja. Parte de «Sin inversión adicional» (EBITDA de 1.352, CAPEX de 546, caja de 806, en miles de US$), pasa a «Tarjetas PON de 2027: 8 años» y luego a «Más fibra: 20 años». Mueve la vida útil y el mes que lees: ¿qué línea cambia más rápido, y cuál nunca cambia?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/44-t07-infraestructura-y-activos.html#44-lab-2

## Observabilidad

La **observabilidad** (*observability*) es poder ver el estado del sistema y sus causas con datos confiables. El diccionario de indicadores está en el contrato; cada alerta debe terminar en una decisión.

| Alerta | Umbral | Responsable | Decisión |
|---|---|---|---|
| Ocupación de una central | Se proyecta llegar a 80 % en menos de 3 meses sin pedido | Planificador de capacidad | Pedir la tarjeta y avisar a D03 |
| Exactitud del inventario | Menos de 95 % en la muestra del mes | Gustavo | Ampliar la verificación en terreno |
| Ubicaciones dudosas | Más de 2 % | Analista de inventario | Verificar en terreno y corregir |
| Equipo fuera de vida útil | Un equipo con más de 8 años sin plan | Gustavo | Proponer renovación a D03 |

Un dato ausente se muestra como desconocido, nunca como bueno: una caja sin verificar en un año está «sin verificar», no «correcta» ([calidad del dato](https://aaramirez.github.io/definicion-de-indicadores/10-calidad-del-dato.html)). El tablero (Metabase o Grafana, como ejemplos) muestra la ocupación por central y por puerto, la exactitud de la muestra y la lista de equipos por vencer.

## Evaluación

La **evaluación** (`EVALUATION.md`) responde si una intervención funcionó, no solo si el resultado mejoró. En diciembre de 2027 T07 está en la etapa 3 y **no tiene evaluación propia**: solo evidencia observacional.

- **La exactitud de 96 % a 97,2 %** es una mejora de 1,2 pp con un margen de ±1,6 por muestra: es una dirección, no un efecto probado. La explicación probable es la conciliación mensual de `INT-T07-01`; otra causa solo se descarta si las siguientes muestras lo confirman.
- **La retro-aplicación de la regla de ocupación** es un **contrafactual** (*counterfactual*, lo que habría pasado con otra regla), no un resultado. Con las altas netas reales, la regla habría pedido la tarjeta de Puerto en julio, para tenerla al cruzar el 80 % en octubre; las 38 órdenes en espera son el costo de no tenerla. No prueba que la regla funcione: es una simulación, y parte de esas esperas tiene otra causa, los puertos libres que el inventario no mostraba.
- **No hay un grupo de control** (*control group*): la regla se aplica a todas las centrales a la vez.

Para el diseño de pruebas, véase «Analítica de datos para el negocio» ([experimentos A/B](https://aaramirez.github.io/analitica-de-negocio/12-experimentos-ab.html)).

## Aprendizaje y gobierno

El **aprendizaje** (`LEARNING.md`) cambia cómo se opera. T07 registra tres, que viajan a T08 ([capítulo 45](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html)):

- `APR-T07-001`: sin muestra aleatoria el inventario parece mejor de lo que es (el conteo de una zona cómoda daba 99 %). Cambio: se mide solo con la muestra de 400.
- `APR-T07-002`: la capacidad se acaba antes de lo que dice la fecha de compra (12 semanas de plazo). Cambio: la tarjeta debe estar en servicio antes del 80 %, no del 95 %.
- `APR-T07-003`: la depreciación se confunde con el costo. Cambio: toda propuesta de inversión muestra EBITDA, utilidad y caja.

El **gobierno** (`GOVERNANCE.md`) fija cuándo se revisa y cuándo se rediseña: el contrato se versiona (`CR-T07 v1`, el 14 de septiembre de 2027) y se revisa cada trimestre con D05. ¿Deben fusionarse T07 y G02? Hoy no: un sistema que mide su propia reparación pierde independencia.

## Cómo se implementa, paso a paso

**Estado en diciembre de 2027.** T07 cerró la **etapa 3, diseñar**: el contrato, el modelo causal, las cuatro intervenciones y los contratos `CI-R049` y `CI-R050` están aprobados. Falta la etapa 4, **instrumentar**: la muestra de 400 cajas se hace a mano y la ocupación por puerto no se calcula sola; falta también `DEC-T07-003` (renovar las tres OLT). T07 está en la ola 3 y arrancó el miércoles 1 de septiembre de 2027.

Las **ocho etapas** del método, con lo que se hace en T07 (el [capítulo 10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) es el dueño del método):

| Etapa | Qué se hace | Quién | Plazo | Criterio que la cierra |
|---|---|---|---|---|
| 1. Definir | Línea base de 96 %, contrato y dueño | Gustavo Lema, Alicia Ferrán | 3 semanas | `CR-T07 v1` firmado |
| 2. Modelar | Modelo causal y primera muestra de 400 cajas | Gustavo, analista de evaluación que T01 asigna | 6 semanas | Seis factores con signo, rezago y evidencia |
| 3. Diseñar | Cuatro intervenciones, roles y contratos CI-R049 y CI-R050 | Gustavo, Víctor Montoya, Germán Rojo | 6 semanas | Modelo operativo y contratos aprobados |
| 4. Instrumentar | Conciliación diaria, ocupación por puerto y agentes en sombra | T01, Iván Carrasco | 8 semanas | Indicadores solos y alertas probadas |
| 5. Implementar | Regla de ocupación y primeras compras con la regla | Gustavo, planificador, D03 | 12 semanas | La regla corre y se puede revertir |
| 6. Validar | Medir exactitud y ocupación contra el contrato | Evaluador, analista de evaluación que T01 asigna | 6 semanas | Exactitud probada y límites respetados |
| 7. Operar | Cadencia semanal, excepciones y exactitud en meta | Gustavo | Continuo | 99 % tres meses seguidos |
| 8. Evolucionar | Pasar lecciones, versionar, revisar con D05 | Gustavo, Silvana Ocampo | Trimestral | Mejoras verificadas y versionadas |

> **Laboratorio interactivo: La lista de implantación de T07**
>
> Marca los pasos cumplidos de T07 y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Parte de «Diciembre de 2027» (etapa 3 cerrada) y desmarca un paso de la etapa 2: mira cómo el sistema retrocede aunque haya pasos cumplidos más adelante.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/44-t07-infraestructura-y-activos.html#44-lab-3

## La tecnología que lo sostiene

Dónde vive cada pieza (las marcas son ejemplos públicos del mercado, a diciembre de 2026, nunca una recomendación):

- **GIS y planos de planta:** el mapa de postes, ductos, cajas y empalmes: OZMap (de uso común en operadores **FTTH**, *Fiber To The Home*, fibra hasta la casa) o un GIS abierto como QGIS.
- **Gestión de red de acceso:** SmartOLT u otro gestor de OLT dicen qué ONT hay en cada puerto.
- **CMDB e inventario:** el registro de activos con sus relaciones (una caja depende de una OLT), en un gestor como Jira Service Management o ServiceNow, o en el registro **ESM** (*Enterprise System Management*, gestión de sistemas empresariales; el capítulo 55 lo describe).
- **ERP:** compras y activos contables, con su vida útil y depreciación (SAP S/4HANA, NetSuite u Odoo, como ejemplos).
- **Plataforma de datos y agentes:** el cruce de las cuatro fuentes (dbt o Apache Airflow) y los agentes `ag-t07-conciliador` y `ag-t07-capacidad` (LangGraph o Strands Agents).

Antecedentes públicos: la serie de normas de gestión de activos [ISO 55000](https://en.wikipedia.org/wiki/ISO_55000) y el estándar [ITU-T G.984](https://www.itu.int/rec/T-REC-G.984.1) de la red óptica pasiva (la *International Telecommunication Union* es la unión internacional de telecomunicaciones).

## Traspaso

El **traspaso** es lo que queda dicho para quien lea el expediente después.

- **Decisiones tomadas:** `DEC-T07-001` (martes 14 de septiembre de 2027): la exactitud se mide con una muestra aleatoria de 400 cajas y la meta es 99 %. `DEC-T07-002` (martes 12 de octubre): la tarjeta debe estar en servicio antes de que la central llegue a 80 % de ocupación; con 12 semanas de plazo, se pide tres meses antes de la fecha proyectada.
- **Pendientes:** `DEC-T07-003` (renovar las tres OLT con más de 8 años, unos US$114.000, a D03); `DEC-T07-004` (dejar la auditoría en terreno como práctica permanente); si el planificador de capacidad se contrata dedicado, como pide G01, o se comparte 50/50; las 18 tarjetas de la regla en el plan de 2028; la segunda ruta de Este y Puerto, que sigue en G01 y D03 (`DEC-G01-006`).
- **Supuestos:** el criterio de 40 clientes por puerto, el plazo de 12 semanas y el costo de US$9.600 por tarjeta son del caso; el reparto de las altas netas entre centrales es una estimación.
- **Solicitudes a otros sistemas:** a G02, los 1,25 FTE para la verificación; a G03, registrar el puerto y la caja en cada instalación; a G01, avisar de cambios de red en un día hábil; a T01, la muestra aleatoria y la conciliación diaria; a T08, registrar `APR-T07-001` a `003`.
- **El expediente para descargar:** el enlace «Descargar en Markdown» al pie de la página.

La idea clave: **la red crece con lo que se sabe de ella: un inventario con una exactitud medida por muestra y una regla de ocupación que pide la tarjeta al 80 % evitan que se agote la capacidad antes de que llegue la compra.**

### Pruébate

- **¿Por qué la exactitud del inventario se mide con una muestra de 400 cajas y no con un conteo completo?**
  Respuesta: Porque las 15.400 cajas no se recorren cada mes; una muestra aleatoria da un margen de unos ±1,6 puntos, suficiente para ver una tendencia.
- **¿Cuándo se pide una tarjeta PON y por qué no al 100 %?**
  Respuesta: Tres meses antes de que la central llegue a 80 %, porque la tarjeta tarda 12 semanas; si se espera a estar llena, ya hay clientes sin puerto.
- **Compra una tarjeta de US$9.600: ¿cómo cambian el EBITDA, la utilidad y la caja?**
  Respuesta: El EBITDA no cambia (es CAPEX); la utilidad baja poco a poco por la depreciación; la caja baja los US$9.600 el día de la compra.
- **¿Qué central cruzó 80 % primero en 2027 y cuántas órdenes esperaron?**
  Respuesta: Puerto, en octubre (81,3 %); 38 órdenes esperaron un puerto libre.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es el inventario de la planta externa (*outside plant*) y por qué es más difícil mantenerlo exacto que el de los equipos de una central?
   Pista: busca «outside plant inventory accuracy».
2. ¿Cómo se calcula el tamaño de una muestra para estimar una proporción con un margen dado?
   Pista: busca «sample size proportion margin of error».
3. ¿Qué es la vida útil contable y por qué un equipo puede funcionar después de depreciado?
   Pista: busca «useful life depreciation straight-line».
4. ¿Cuánta luz pierde un divisor óptico 1:64 y cómo se arma el presupuesto de potencia de un enlace GPON?
   Pista: busca «GPON optical power budget splitter loss».
5. ¿Qué es el costo total de propiedad de un activo de red?
   Pista: busca «total cost of ownership network assets».

### Para saber más

- [ISO 55000 (Wikipedia)](https://en.wikipedia.org/wiki/ISO_55000) · gestión de activos
- [Passive optical network (Wikipedia)](https://en.wikipedia.org/wiki/Passive_optical_network) · cómo funciona una red óptica pasiva
- [ITU-T G.984.1 (GPON)](https://www.itu.int/rec/T-REC-G.984.1) · el estándar de la red de acceso
- [Depreciación (Wikipedia)](https://en.wikipedia.org/wiki/Depreciation) · cómo se reparte el costo de un activo
