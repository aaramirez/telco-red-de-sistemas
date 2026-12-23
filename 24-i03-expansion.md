---
titulo: "I03 Expansión de Clientes"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 24 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/24-i03-expansion.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# I03 Expansión de Clientes

*El lunes 12 de abril de 2027, Arturo León, jefe de clientes residenciales de Fibra Ejemplo, envía por WhatsApp la primera oferta de «Sube a 500» a 2.200 clientes de Hogar 200 que usan casi toda su velocidad. Es una primera tanda, acotada por los puertos, de los 9.509 clientes que cumplen las cinco condiciones: no puede ofrecer más velocidad a quien no la usa, a quien no dio permiso, a quien debe una factura, a quien lleva menos de tres meses ni a quien comparte un puerto lleno. Este capítulo es el expediente de I03, el sistema que aumenta el valor de los clientes que ya están: su contrato de US$63.000 de MRR (*Monthly Recurring Revenue*, ingreso recurrente mensual) de expansión por mes, la cuenta que muestra que la meta apenas cabe, y solo en teoría, con subidas de plan, la regla que lo separa de I05 y su estado en diciembre de 2027, con la validación todavía pendiente. Harás tres laboratorios y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/24-i03-expansion.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

**Caso de estudio ficticio.** Fibra Ejemplo, sus cifras y las personas de este capítulo son inventadas para enseñar; la historia transcurre entre enero de 2027 y marzo de 2028. El modelo de 35 sistemas, la ficha de 12 componentes, los 13 documentos y las 8 etapas son **una propuesta de este caso**, no una norma.

**Arturo León** sabe quién es su cliente ideal: alguien con Hogar 200 que ya usa casi toda su velocidad, que pagó a tiempo, que lleva más de tres meses con el servicio, que aceptó recibir ofertas y que cuelga de un puerto con espacio. Son menos de una de cada cinco personas de su base. Esa cuenta, y no el entusiasmo de la oferta, decide cuánto puede crecer **I03**.

## La idea con una analogía, y qué no es este sistema

Piensa en el sastre del barrio. Un cliente viene por un arreglo y, mientras mide, el sastre ve que el saco le quedó chico y le ofrece uno a su talla. No insiste al que viene de paso ni al que dijo que no quiere publicidad, y no le vende un traje de gala a quien necesita una camisa. La expansión es lo mismo: **vender más a quien ya es cliente, cuando le sirve**. En inglés, ofrecerle una mejora de lo que ya tiene es *upselling* y ofrecerle algo complementario es *cross-selling*; I03 hace sobre todo lo primero. Venderle algo que no usa produce una devolución, o una baja.

**I03 Expansión de Clientes** busca un resultado: que el ingreso mensual por cliente suba porque los clientes existentes **compran más valor y lo mantienen**. Qué **no** es:

- **No es el área comercial.** Arturo es jefe de clientes residenciales, pero el sistema incluye a producto, tiendas, atención, analítica y datos e inteligencia artificial (IA), que no le reportan.
- **No es una campaña.** «Enviar la oferta a 2.200 clientes» es una actividad; I03 responde por el MRR que se queda.
- **No es el precio.** Subir el precio de lista a todos es de I05; I03 cuenta lo que el cliente **decide** comprar.
- **No es una venta forzada.** Una mejora sin uso es una baja futura; por eso el contrato mide a 90 días.

## Ficha ejecutiva: lo que hay que saber en una página

| Campo | Contenido |
|---|---|
| Propósito | Aumentar el valor recurrente de los clientes existentes con productos adecuados |
| Resultado | MRR de expansión: subidas de Hogar 200 a Hogar 500 del mes × US$15 |
| Línea base | Diciembre de 2026: unas 300 subidas, US$4.500 |
| Meta | US$63.000 por mes: 4.200 subidas (parte del puente de +US$210.000) |
| Brecha | 3.900 subidas, US$58.500 |
| Dueño del resultado | Arturo León, jefe de clientes residenciales |
| Estado en diciembre de 2027 | Etapa 5 cerrada; la 6 (validar) sigue pendiente. 1.400 subidas, US$21.000: un tercio de la meta |
| Decisión pendiente | `DEC-I03-003`: medir el mix completo de productos (voz, IP fija o dirección de internet que no cambia, malla, TV) en un contrato v2 |
| Límites | Consentimiento, bajadas de plan, quejas por oferta, margen y puerto con holgura |
| Próximo criterio de aceptación | Comparación con grupo sin oferta, con asignación al azar, y límites respetados |

La meta de US$63.000 trae un problema aritmético que se ve en la sección del contrato: **apenas cabe solo con subidas**, y solo en teoría.

## Identidad y límites: aumentar valor de clientes existentes

La **identidad** de I03 es *aumentar el valor recurrente de los clientes existentes con productos adecuados*. Queda **dentro**: decidir a quién ofrecer qué, ofrecerlo con consentimiento, activar y comprobar el uso, y medir cuántos se quedan. Queda **fuera**: crear productos (I07), fijar precios de lista y descuentos (I05), vender a quien no es cliente (I01), retener a quien se va (I02), recuperar a quien ya se fue (I04) y reparar la red (G01 y G02).

La **frontera con I05** es la delicada, porque un cliente de Hogar 200 que sube a 500 paga más por dos razones: el precio de lista y su decisión. La regla (`DEC-I03-002`, lunes 15 de marzo de 2027) es una: un cambio de plan decidido por el cliente cuenta en I03 por la diferencia de precio de lista del plan de origen (US$15) y **sale de la base de la subida de precio de I05**. Si una cuenta que recibió el alza de US$2 de abril sube de plan en mayo, I03 suma US$15 e I05 deja de contar los US$2 de esa cuenta: el MRR de la cuenta es el mismo; cambia solo quién lo cuenta.

*Diagrama: **Los vecinos de I03.** En el centro, I03 Expansión de Clientes (dueño: Arturo León). A la izquierda, lo que recibe: R010 de I07 (productos comercializables) y R019 de G04 (oportunidades de expansión), ambos de contribución operativa (verde), y dos propuestas que todavía no están en el registro, T01 (datos de uso por puerto) y T03 (agentes de recomendación), de habilitación. A la derecha, lo que entrega: R006 a S02 (más ingreso por cliente, o ARPU, *Average Revenue Per User*, verde).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/24-i03-expansion.html#24-diagrama-1))

Las dos propuestas son un ejemplo de método: I03 necesita datos de uso por puerto y un agente de recomendación, que no están en las 77 relaciones. En vez de pedirlos «por pasillo», los deja **propuestos** al registro, sin identificador, hasta que D04 los apruebe.

## Contrato de resultados: el indicador principal y sus límites

El **contrato de resultados** (*outcome contract*, `CR-I03`) tiene un indicador principal, `KPI.I03.MRR_EXPANSION`:

| Campo | Definición |
|---|---|
| Fórmula | Subidas de Hogar 200 a Hogar 500 del mes × US$15 |
| Universo | Clientes activos de Hogar 200 al inicio del mes (51.000 en la línea base) |
| Cuenta | Solo si la cuenta sigue activa al cierre y el cambio lo decidió el cliente con consentimiento |
| Fuente | BSS (*Business Support System*, que factura y cobra; cambios de plan) y CRM (*Customer Relationship Management*, la base de clientes), conciliados el día 8 hábil |
| Línea base | Diciembre de 2026: unas 300 subidas, US$4.500 |
| Meta | US$63.000 al mes: 4.200 subidas |
| Versión | v1: solo mide subidas de 200 a 500 |

El **contrato v1** deja fuera tres cosas: los adicionales (voz, IP fija, malla, TV), las subidas de 500 a 1000 y los cambios de otros planes. No es que no importen: es que se miden con otra fórmula y hay que fijarlas antes de contarlas. Ampliarlo es la decisión pendiente `DEC-I03-003`.

**La meta apenas cabe.** 4.200 subidas por mes durante doce meses son **50.400 subidas**, y Hogar 200 tiene **51.000 clientes**. En cifras cabe (98,8 %), pero solo si casi todo Hogar 200 subiera una vez, y nadie sube de plan por obligación. Eso no invalida la meta del puente (que salió de repartir +US$210.000), pero obliga a decir qué falta: más adicionales en el mix, subidas de 500 a 1000 o nuevos clientes de Hogar 200 que entran a la base. Aquí aparece la **ley de Goodhart** (1975; en la formulación de Marilyn Strathern, 1997: cuando una medida se vuelve objetivo, deja de ser buena medida): si se ofrece a la fuerza para cumplir 4.200, se mueve el indicador y se rompe el resultado.

Los **límites** (*guardrails*) no se pueden degradar para lograr la meta:

| ID | Límite | Valor |
|---|---|---|
| L1 | Consentimiento comercial vigente en cada oferta | 100 % |
| L2 | Bajadas de plan a 90 días de quienes subieron | Hasta 9 % |
| L3 | Quejas por oferta | Hasta 5 por cada 1.000 ofertas |
| L4 | Margen incremental de cada oferta | Mayor que 0 |
| L5 | Puerto de acceso (PON, *Passive Optical Network*, red óptica pasiva) con ocupación | No más de 80 % tras la subida |

## Modelo causal: qué explica la expansión

El **modelo causal** (*causal model*) dice qué factores mueven el resultado. Cinco empujan hacia arriba y uno, la cancelación posterior, tira hacia abajo.

*Diagrama: **Modelo causal de I03.** Seis factores a la izquierda determinan el MRR de expansión: elegibilidad (inmediato), oferta (0 a 1 semana), conversión (1 a 7 días), mix (inmediato) y adopción y uso (1 a 3 meses) suman; la cancelación posterior, bajada de plan o baja dentro de 90 días (1 a 3 meses), resta. El color de cada recuadro indica el control: directo, influenciable o externo.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/24-i03-expansion.html#24-diagrama-2))

| Factor | Qué es | Signo y rezago | Control | Evidencia |
|---|---|---|---|---|
| Elegibilidad | Plan, consentimiento, mora, uso y holgura del puerto | + · inmediato | Parcial (datos de T01) | Cuenta de la base (más abajo) |
| Oferta | Mejora adecuada al uso del cliente | + · 0 a 1 semana | Directo | Aceptación observada, sin control aún |
| Conversión | De oferta a cambio aceptado | + · 1 a 7 días | Directo | 20 % de supuesto de trabajo |
| Mix | Qué producto se vende | + · inmediato | Parcial (I07) | Fuera del contrato v1 |
| Adopción y uso | El cliente usa lo que contrató | + · 1 a 3 meses | Influenciable | Consumo por puerto |
| Cancelación posterior | Bajada de plan o baja a 90 días | − · 1 a 3 meses | Influenciable | 6 %, 9 % o 14 % según cómo se ofrece |

**Quién es elegible.** Los 51.000 de Hogar 200 se filtran en cinco pasos: 70 % con consentimiento (35.700), 94 % al corriente (33.558), 92 % con más de 90 días (30.873), 35 % con uso alto sostenido (10.806) y 88 % en un puerto con holgura (9.509). Con 20 % de aceptación, **1.902 subidas = US$28.527** en una oleada.

*Diagrama: **¿Quién puede recibir la oferta de subir de 200 a 500?** De 51.000 clientes de Hogar 200 quedan 35.700 con consentimiento comercial vigente (70 %), 33.558 al corriente de pago (94 %), 30.873 con más de 90 días de antigüedad (92 %), 10.806 con uso alto sostenido (35 %) y 9.509 en un puerto PON con holgura (88 %). Con 20 % de aceptación, 9.509 × 20 % = 1.902 subidas × US$15 = US$28.527 de MRR, en una oleada.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/24-i03-expansion.html#24-diagrama-3))

Las ofertas masivas, entonces, llegan a menos del 19 % de la base, y la selección más estricta es el **uso**: el 65 % de Hogar 200 no usa su velocidad lo bastante como para sentir una mejora.

> **Laboratorio interactivo: ¿Quién es elegible?**
>
> Activa y desactiva los filtros (consentimiento, mora, antigüedad), sube o baja el umbral de uso y la ocupación máxima del puerto, y mira cuántos clientes quedan y cuánto MRR incremental se puede esperar. Empieza con «Diciembre de 2026». ¿Qué filtro saca más clientes? ¿Y si aceptas puertos con 90 % de ocupación?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/24-i03-expansion.html#24-lab-1

La misma cuenta, con la meta y el tamaño de la prueba, se puede ejecutar en una terminal:

### Práctica (en la terminal): Calcular la elegibilidad, la meta y el tamaño de la prueba

Un script de Python (solo la biblioteca estándar) filtra la base de Hogar 200, prueba si la meta cabe en doce meses, calcula cuánto MRR queda tras las bajadas de plan y estima cuántos clientes por grupo necesita la prueba. Guárdalo como `expansion.py`:

```
import math

SUBIDA = 15   # US$ de MRR por subir de Hogar 200 a Hogar 500

def m(x):
    return f"{x:,.0f}".replace(",", ".")

# 1. Quien puede recibir la oferta (diciembre de 2026)
base = 51000
filtros = [("consentimiento comercial", 0.70),
           ("al corriente de pago", 0.94),
           ("mas de 90 dias de antiguedad", 0.92),
           ("uso alto sostenido", 0.35),
           ("puerto con holgura", 0.88)]
n = base
print("Hogar 200:", m(n))
for nombre, tasa in filtros:
    n = round(n * tasa)
    print("  con", nombre + ":", m(n))
subidas = n * 0.20
print("Con 20 % de aceptacion:", m(subidas), "subidas = US$" + m(subidas * SUBIDA), "de MRR")

# 2. La meta apenas cabe solo con subidas
meta_mes = 4200
print("\n12 meses a", m(meta_mes), "subidas:", m(12 * meta_mes), "contra", m(base), "clientes de Hogar 200")

# 3. Cuanto queda despues de las bajadas de plan a 90 dias
subidas_mes = 1400
for nombre, bajan in [("oferta por uso real", 0.06), ("mezcla de hoy", 0.09), ("campana con descuento", 0.14)]:
    quedan = subidas_mes * (1 - bajan)
    print(nombre + ": bajan", round(bajan * 100), "%, quedan", m(quedan), "subidas = US$" + m(quedan * SUBIDA))

# 4. Cuantos clientes por grupo para una prueba con asignacion al azar
def n_por_grupo(p0, p1, z=1.96 + 0.84):
    return math.ceil(z ** 2 * (p0 * (1 - p0) + p1 * (1 - p1)) / (p1 - p0) ** 2)

p_control = 300 / 51000 * 2   # subidas espontaneas en dos meses, aprox.
print(f"\nSube sola, en dos meses: {p_control * 100:.1f} %")
for efecto in (0.05, 0.02, 0.01):
    print(f"  para ver {efecto * 100:.0f} pp de mas: {m(n_por_grupo(p_control, p_control + efecto))} clientes por grupo")
```

```
# Windows
python expansion.py

# macOS y Linux
python3 expansion.py
```

1. Mira la lista de filtros: ¿cuál deja menos clientes, y cuánto MRR da una oleada?
2. Cambia el 0.35 de «uso alto» por 0.15 y vuelve a ejecutar: ¿cuánto baja el MRR de la oleada?
3. Cambia `meta_mes` por 3000: ¿cabe en doce meses?
4. Cambia la aceptación 0.20 por 0.10: ¿qué pasa con la oleada?

**Qué observar:** el filtro de uso alto es el más estricto (de 30.873 a 10.806) y deja 9.509 elegibles; con 20 % de aceptación, una oleada da 1.902 subidas y US$28.527. Paso 2: con un umbral de uso que deje solo 15 %, quedan 4.075 elegibles y la oleada baja a 815 subidas y US$12.225, menos de la mitad. Paso 3: con 4.200 por mes, doce meses piden 50.400 subidas contra 51.000 clientes: en cifras caben, pero solo si el 98,8 % de Hogar 200 subiera una vez; con 3.000, doce meses son 36.000, que caben holgados (el 70,6 % de la base). Paso 4: con 10 % de aceptación, la oleada baja a 951 subidas y US$14.264, la mitad. Con 6 %, 9 % y 14 % de bajadas, las 1.400 subidas dejan US$19.740, US$19.110 y US$18.060 de MRR de los US$21.000 iniciales.

## Intervenciones y modo de operación: cuatro palancas con disparador, costo y reversión

Una **intervención** (*intervention*) es la acción concreta que mueve un factor; cada una lleva un identificador `INT-I03-NN`, un disparador, un costo, un efecto esperado y un **criterio de reversión**.

| ID | Intervención | Disparador | Costo | Efecto esperado | Criterio de reversión |
|---|---|---|---|---|---|
| `INT-I03-01` | Recomendar la mejora a quien la usaría: oferta de «Sube a 500» por WhatsApp | Lista semanal de elegibles | US$0,12 por mensaje: 4.400 ofertas = US$528 al mes | 20 % de aceptación | Quejas sobre 5 por 1.000 ofertas |
| `INT-I03-02` | Venta asistida: tiendas y atención ofrecen la mejora cuando el cliente se queja de lentitud | Consulta o queja por velocidad (`CI-R019`) | US$3 por subida asistida: 520 al mes = US$1.560 | Más conversión que el mensaje frío | Si sube la queja por presión de venta |
| `INT-I03-03` | Pruebas: comparar mensajes, momentos y ofertas con un grupo sin oferta | Cada oleada | Horas de analítica (30 %) | Saber qué cambia de verdad | No se vuelve a probar lo ya probado |
| `INT-I03-04` | Activar y comprobar el uso a los 30 días; devolver al plan anterior sin costo durante 30 días | Cada subida aceptada | US$1,50 por comprobación: 1.400 = US$2.100 | Menos bajadas de plan a 90 días | Si la comprobación misma produce quejas |

Los **bundles** (paquetes con adicionales) esperan el contrato v2: no se miden todavía, así que no se ofrecen con meta. El costo directo mensual de diciembre de 2027 es 528 + 1.560 + 2.100 = **US$4.188**, unos US$3 por subida, contra US$15 de MRR cada mes: se recupera en menos de un mes. Es un costo marginal; el equipo no se cuenta aquí.

**Un martes de oferta.** En mayo de 2027 el agente de recomendación marca una tanda de 2.200 clientes, limitada por los puertos con más holgura entre los 9.509 elegibles. Arturo revisa la lista y quita 140 con una queja abierta por falla, porque ofrecerles una mejora de plan antes de reparar el servicio ya existente es un riesgo. La oferta sale a 2.060. A los 30 días un agente llama a una muestra para preguntar si notó la diferencia.

Los modos de operación: **normal** (lista semanal), **alerta** (un puerto pasa del 80 % y se suspende la oferta en esa caja) y **contingencia** (si el dato de uso no llega, no se ofrece: no hay oferta a ciegas).

*Diagrama: **Subidas de 200 a 500 por mes, 2027.** Doce barras, cada una suma US$15 de MRR: 500 en enero, 550, 600, 700, 800, 900, 1.000, 1.100, 1.200, 1.300, 1.350 y 1.400 en diciembre, contra la meta de 4.200 subidas (US$63.000). Doce meses a 4.200 serían 50.400 subidas, casi las 51.000 cuentas de Hogar 200: la meta, solo con subidas de plan, apenas cabe en teoría.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/24-i03-expansion.html#24-diagrama-4))

De las 1.400 subidas de diciembre, 520 son a pedido del cliente y 880 por oferta. Con una aceptación de 20 %, esas 880 salieron de unas **4.400 ofertas**.

## Capacidades: lo que I03 necesita y quién se la presta

Una **capacidad** (*capability*) es algo que el sistema necesita saber o poder hacer.

| Capacidad | Tipo | Estado | Quién la presta |
|---|---|---|---|
| Calcular la elegibilidad cada semana | Datos | Falta; se construyó en el piloto | T01 |
| Consumo por puerto y holgura | Datos y tecnología | Existe, sin uso comercial | G01 |
| Recomendar a quién ofrecer qué | Agentes | Falta; modo sombra | T03 |
| Ofrecer con consentimiento y con tope | Humana y reglas | Falta | Arturo y T06 (consentimiento) |
| Ofrecer en tienda y atención | Humana | Existe, sin guion | Paloma Ríos (T05) y Contacto Uno |
| Comprobar uso a los 30 días | Humana y datos | Falta | Analítica de I03 |

## Roles: un dueño, un núcleo pequeño y capacidades prestadas

El **dueño del resultado** (*outcome owner*) es **Arturo León**. El **núcleo** de tiempo completo son tres roles: el dueño, un analista de datos comerciales de T01 y un coordinador. Se suman personas **prestadas**:

| Rol | Procedencia | Dedicación |
|---|---|---|
| Producto | Precios y producto (I05, I07) | 20 % |
| Tiendas y comercial | Ventas | 25 % |
| Atención | Atención (G04 y Contacto Uno) | 20 % |
| Analítica | Analítica | 30 % |
| Datos e IA | T01 y T03 | 40 % |

La cuenta: 3 + 0,20 + 0,25 + 0,20 + 0,30 + 0,40 = **4,35 equivalentes de tiempo completo** (FTE, *full-time equivalent*). Son personas de la nómina, reasignadas en parte; las dedicaciones las acordó D03.

Los **agentes de IA** son roles dentro del sistema, no sistemas. En I03 hay tres, todos en modo sombra hasta la validación: `ag-i03-recomendador` (elige a quién ofrecer qué; no envía), `ag-i03-ejecutor` (envía solo con aprobación y consentimiento) y `ag-i03-evaluador` (compara con el grupo sin oferta). Ningún agente puede ofrecer a quien no dio consentimiento, ni más de una oferta por cliente por mes, ni cambiar el plan de un cliente sin que lo pida.

## Interfaces: los tres contratos de I03

| Relación | Proveedor → consumidor | Tipo | Qué se compromete |
|---|---|---|---|
| R010 | I07 → I03 | contribución | Ficha del producto (precio, elegibilidad, guion, condiciones de retiro) 30 días antes del lanzamiento; I03 devuelve la adopción cada semana |
| R019 | G04 → I03 | contribución | Lista semanal de clientes que consultaron por una mejora de plan, con consentimiento |
| R006 | I03 → S02 | contribución | MRR de expansión en cada cierre: subidas × US$15, ya sin lo que cuenta I05 |

Son pocos contratos, pero muestran los dos tipos de dependencia: de un lado, las **entradas** de producto y de la cola de atención; del otro, la **salida** a S02. Faltan los datos de uso y los agentes, que son habilitaciones propuestas (T01 y T03), todavía sin identificador. Mientras no se firmen, I03 los obtiene con acuerdos informales: en el expediente eso se escribe como **riesgo**, no como contrato.

## Recursos: demanda y capacidad, personas, herramientas y presupuesto

La **demanda** de I03 es la lista de elegibles: 9.509 por oleada con las reglas actuales. La **capacidad** no es de ventas sino de **red**: cada subida de 200 a 500 aumenta la velocidad contratada y puede llenar el puerto. Por eso L5 pone el techo del 80 % de ocupación, y por eso G01 es el proveedor silencioso de este sistema.

El presupuesto directo de diciembre de 2027 es de **US$4.188 al mes**, es decir, unos US$3 por subida. Las personas son 4,35 FTE de la nómina. No hay **CAPEX** (*capital expenditure*, inversión) propio: lo que se invierte en puertos es de G01 y G02. El gasto de I03 es **OPEX** (*operating expenditure*, gasto operativo).

Hay una distinción útil: el **ahorro realizado** no es la **capacidad liberada**. Si una subida evita que el cliente llame más veces por lentitud, atención libera capacidad; solo es ahorro cuando alguien reduce horas.

## Decisiones y autonomía: quién decide qué

La **autonomía acotada** (*bounded autonomy*) es el espacio en el que se decide sin pedir permiso:

| Nivel | Quién | Qué decide en I03 |
|---|---|---|
| 1 Automático | `ag-i03-recomendador` | Calcular la lista semanal y marcar a quién no ofrecer |
| 2 Operativo | Tienda o agente de atención | Ofrecer la mejora cuando el cliente se queja de lentitud, con el guion |
| 3 Dueño | Arturo León | Cuántas ofertas por semana, a qué puertos, cuándo suspender una oferta |
| 4 Gobierno | D02, D03, D04 | D02: meta y versión del contrato; D04: precedencia con I05; D03: recursos |

**Ningún agente de I03 puede** ofrecer a quien no dio consentimiento, ofrecer en un puerto sobre el 80 %, cambiar un plan sin pedido del cliente ni contar como expansión lo que contó el precio. El **escalamiento** (*escalation*) sube a Arturo en un día hábil si se rompe un límite y a D02 si la brecha queda fuera del pronóstico dos meses.

## Observabilidad: el diccionario de indicadores y el tablero

La **observabilidad** (*observability*) es poder ver el sistema con datos definidos y cuidados. Un **indicador adelantado** (*leading indicator*) avisa antes de que cambie el resultado; uno **rezagado** (*lagging indicator*) lo confirma después.

| Indicador | Tipo | Fórmula | Fuente | Alerta |
|---|---|---|---|---|
| `KPI.I03.MRR_EXPANSION` | Rezagado | Subidas × 15 | BSS, mensual | Menos de 95 % de la trayectoria |
| `KPI.I03.ELEGIBLES` | Adelantado | Clientes con todos los filtros | T01, semanal | Baja más de 10 % |
| `KPI.I03.ACEPTACION` | Adelantado | Subidas por oferta ÷ ofertas | CRM, semanal | Menos de 15 % |
| `KPI.I03.BAJADAS_90D` | Rezagado | Bajadas de plan de quienes subieron ÷ subidas | BSS, mensual | Más de 9 % (L2) |
| `KPI.I03.QUEJAS_OFERTA` | Salud | Quejas ÷ ofertas × 1.000 | CRM, semanal | Más de 5 (L3) |
| `KPI.I03.OCUPACION_PUERTO` | Adelantado | Ocupación máxima del PON | OSS (*Operations Support System*, que activa y vigila la red), diaria | Más de 80 % (L5) |

Cada alerta termina en una decisión con responsable y plazo. Si falta un dato, el indicador muestra **desconocido**, no verde.

**Lo que muestra el tablero de diciembre.** Con 1.400 subidas, I03 lleva **US$21.000**, un tercio de la meta (33,3 %). Las subidas de enero (500) a diciembre (1.400) se multiplicaron por 2,8, pero la brecha con las 4.200 es de 2.800 subidas (US$42.000). Eso confirma lo que decía la aritmética: ni triplicando el ritmo se alcanza la meta solo con Hogar 200, porque doce meses a 4.200 gastarían casi toda su base.

> **Laboratorio interactivo: Subir y bajar**
>
> Mueve la proporción de clientes que vuelven a bajar de plan a los 90 días y mira cuánto de la expansión se queda. Compara «Oferta por uso real» (6 %), «Mezcla de hoy» (9 %) y «Campaña con descuento» (14 %). ¿Cuál se pasa del límite de 9 %?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/24-i03-expansion.html#24-lab-2

## Evaluación: cómo se prueba que una intervención funcionó

Aquí está la advertencia central de I03: **la validación está pendiente** (etapa 6). Se sabe que las subidas pasaron de 500 a 1.400 al mes; **no** se sabe cuántas fueron causadas por las ofertas. En el mismo período subió el precio de lista (I05), hubo campañas y la atención empezó a ofrecer. Un antes y después mezclaría todo.

La **evaluación** (`EVALUATION.md`) mide el **efecto incremental**: cuánto cambió el resultado por encima de lo que habría ocurrido sin la intervención. Se diseña así: dentro de la lista de elegibles, la mitad (asignación **al azar**) recibe la oferta y la otra mitad, un **grupo de control** (*control group*), no. A las ocho semanas se compara cuántos suben de plan en cada grupo.

¿Cuántos clientes por grupo se necesitan? Depende del efecto que se quiera ver. Si sin oferta suben solos unos 1,2 % en dos meses (300 al mes sobre 51.000, durante dos meses), distinguir **5 puntos porcentuales** más necesita unos 219 clientes por grupo, **2 pp** más unos 831 y **1 pp** más, unos 2.581. Con 9.509 elegibles (4.754 por grupo), el diseño es cómodo para los dos primeros efectos y apretado para el último. Los métodos están en [«Analítica de datos para el negocio»](https://aaramirez.github.io/analitica-de-negocio/12-experimentos-ab.html).

**Qué se evaluará además:** las quejas por oferta, el margen incremental y, sobre todo, las **bajadas de plan a 90 días** (L2), porque una subida que se revierte no es expansión. Se define de antemano la regla: ampliar a las ocho centrales y agregar productos si el efecto incremental es positivo y se respetan L1 a L5; ajustar si el efecto existe pero rompe un límite; detener si no hay efecto.

> **Laboratorio interactivo: La lista de implantación de I03**
>
> Marca los pasos cumplidos de las ocho etapas y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Carga «Diciembre de 2027» para ver el estado del caso y marca los pasos de la etapa 6 para ver qué cambia.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/24-i03-expansion.html#24-lab-3

## Aprendizaje y gobierno: lo que cambia cuando se aprende

El **aprendizaje** (`LEARNING.md`) registra lo que se supo, con su `APR-I03-NNN` y su evidencia:

- `APR-I03-001`: la oferta enviada tras una consulta por lentitud se aceptó más (31 % contra 20 % del mensaje por lista). Evidencia **exploratoria**: los clientes que consultan no se asignaron al azar, así que es hipótesis, no causa. Alimentó a `INT-I03-02`.
- `APR-I03-002`: una campaña con descuento dejó **14 %** de bajadas de plan a 90 días, contra 6 % de la oferta por uso real. También exploratoria. Por eso el descuento no es parte de I03 y el límite L2 es 9 %.

El contrato se **versiona**: `CR-I03 v1` mide solo subidas de 200 a 500; el `v2` (pendiente, `DEC-I03-003`) incluiría el mix completo. D05 revisa cada trimestre la arquitectura y cada año decide si el sistema debe medir el mix de productos o si se divide por producto.

## Cómo se implementa, paso a paso

Las **ocho etapas** del método ([capítulo 10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html)) llevan el sistema de «propuesta» a «adaptativo». Un documento o un software funcionando **no prueban impacto**: cada etapa se cierra con un criterio verificable.

| Etapa | Qué se hace | Quién | Cuánto tarda | Criterio que cierra la etapa |
|---|---|---|---|---|
| 1 Definir | Nombrar al dueño; línea base de 300 subidas; firmar `CR-I03` | Alberto Lugo, Arturo León, Alicia Ferrán | 4 semanas | Contrato con línea base, fuente, meta, límites y dueño aceptado |
| 2 Modelar | Medir quién sube y vuelve a bajar; modelo causal; probar la meta contra la población | Analista de T01, Arturo | 6 semanas | Seis factores con evidencia; la meta de 4.200 probada contra 51.000 clientes |
| 3 Diseñar | Cuatro intervenciones; dedicaciones; contratos con I07 y G04; precedencia con I05 | Arturo, Fabián Mora, Alicia Ferrán | 8 semanas | Modelo operativo y contratos críticos aprobados |
| 4 Instrumentar | Elegibilidad semanal; recomendador en sombra; alertas | T01, Iván Carrasco | 9 semanas | Indicadores solos; alertas con decisión |
| 5 Implementar | Ofertas por WhatsApp; capacitar tiendas; reversión escrita | Arturo, Paloma Ríos, Mónica | 11 semanas | Procedimientos y forma de revertir |
| 6 Validar | Ofertados contra grupo sin oferta; límites; decidir ampliar | Evaluador, Amalia Cortés | 6 semanas | Efecto comparado; límites respetados |
| 7 Operar | Cadencia semanal y mensual; sostener tres meses | Arturo y su núcleo | 3 meses | MRR sobre la trayectoria tres meses seguidos |
| 8 Evolucionar | Evidencia a T08; cambiar la regla; revisar con D05 | Arturo, Fabián Mora, Silvana Ocampo | Trimestral y anual | Mejoras verificadas y versionadas |

**Estado en diciembre de 2027.** Las **cinco primeras etapas están cerradas**: I03 está *operativo*, con ofertas reales a clientes reales. La 6 sigue pendiente y es la que decide si lo hecho tiene efecto probado. Hasta entonces, las cifras de la sección de observabilidad son de **actividad**, no de causalidad. Las etapas 7 y 8 dependen de esa prueba.

## La tecnología que lo sostiene

Las marcas son **ejemplos públicos del mercado, a diciembre de 2026**, no recomendaciones:

| Pieza | Qué hace en I03 | Ejemplos del mercado |
|---|---|---|
| CRM | Consentimiento, historial, campañas y respuesta | Salesforce, HubSpot, Microsoft Dynamics 365 |
| Catálogo de productos | Planes, adicionales y sus reglas de oferta | El catálogo del BSS |
| Consumo y capacidad | Uso por cliente y ocupación del puerto | SmartOLT y el NMS (*Network Management System*) del NOC (*Network Operations Center*, centro de operación de la red) |
| BSS y facturación | Cambio de plan y MRR | El sistema de facturación del operador |
| Mensajería | Ofertas por WhatsApp con consentimiento | WhatsApp Business Platform |
| Plataforma de datos y BI (*Business Intelligence*, inteligencia de negocio) | Elegibilidad, tablero | dbt, Apache Airflow, PostgreSQL; Power BI, Metabase |
| Plataforma de agentes | Recomendador y ejecutor con registro | LangGraph, Strands Agents |

El punto delicado es la **conciliación**: el consumo del puerto, el plan del BSS y el consentimiento del CRM deben coincidir en el mismo cliente. Los agentes de recomendación se tratan en [«Agentes de IA para operadores»](https://aaramirez.github.io/agentes-de-ia-para-operadores/06-siguiente-mejor-oferta.html).

## Traspaso: lo que se entrega a los demás

El **traspaso** (*handoff*) es lo que otra persona necesita para continuar sin llamar a Arturo.

- **Decisiones tomadas:** `DEC-I03-001` (lunes 18 de enero: el contrato v1 cuenta solo subidas de 200 a 500, con consentimiento y cuenta activa); `DEC-I03-002` (lunes 15 de marzo: precedencia con I05, el cambio de plan sale de la base del alza).
- **Pendientes:** `DEC-I03-003` (contrato v2 con el mix completo); la etapa 6, la comparación con grupo sin oferta; los contratos propuestos con T01 y T03.
- **Supuestos:** 20 % de aceptación; 1,2 % de subidas espontáneas en dos meses; 6 % de bajadas de plan con oferta por uso real.
- **Solicitudes a otros sistemas:** a G04, la lista semanal con consentimiento; a I07, la ficha de cada producto 30 días antes; a I05, el calendario de alzas con 30 días de aviso; a G01, la ocupación de puertos por semana.
- **El expediente:** este capítulo se descarga en Markdown con el enlace «Descargar en Markdown».

La idea clave: **expandir es vender más a quien ya es cliente y le sirve, con permiso y sin contar dos veces; la prueba de que funcionó es la comparación con quien no recibió la oferta.**

### Pruébate

- **¿Por qué la meta de 4.200 subidas por mes es casi imposible de cumplir en doce meses?**
  Respuesta: Porque suma 50.400 subidas y Hogar 200 tiene 51.000 clientes: solo cabría si el 98,8 % de la base subiera una vez, y nadie sube por obligación; hacen falta adicionales, subidas de 500 a 1000 o clientes nuevos en la base.
- **Una cuenta recibió el alza de US$2 de I05 en abril y sube a Hogar 500 en mayo. ¿Qué cuenta cada sistema?**
  Respuesta: I03 cuenta US$15; I05 deja de contar los US$2 de esa cuenta. El MRR de la cuenta es el mismo; solo cambia quién lo cuenta.
- **¿Por qué se compara con un grupo sin oferta en lugar de mirar que las subidas pasaron de 500 a 1.400?**
  Respuesta: Porque en esos meses también cambiaron el precio, las campañas y la atención; solo el grupo de control estima lo que habría pasado sin la oferta.
- **¿Por qué la campaña con descuento rompe el límite aunque suba más clientes?**
  Respuesta: Porque 14 % de bajadas de plan a 90 días supera el 9 % permitido: lo que sube de plan y vuelve a bajar no es expansión.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué son los patrones oscuros (*dark patterns*) en una oferta digital y por qué un operador debería evitarlos?
   Pista: busca «dark patterns consent marketing».
2. ¿Qué es la *next best offer* y qué datos necesita un modelo para recomendarla?
   Pista: busca «next best action recommendation telecom».
3. ¿Qué es la potencia estadística (*statistical power*) de una prueba y por qué se suele fijar en 80 %?
   Pista: busca «statistical power 80 percent type II error».
4. ¿Qué es el consentimiento informado en marketing y qué pide la regulación de datos personales de tu país?
   Pista: busca «consent marketing data protection».

### Para saber más

- [Upselling](https://en.wikipedia.org/wiki/Upselling) · lectura
- [Randomized controlled trial](https://en.wikipedia.org/wiki/Randomized_controlled_trial) · lectura
- [Agentes de IA para operadores: la siguiente mejor oferta](https://aaramirez.github.io/agentes-de-ia-para-operadores/06-siguiente-mejor-oferta.html) · curso
- [Documentación del módulo math de Python](https://docs.python.org/3/library/math.html) · documentación
