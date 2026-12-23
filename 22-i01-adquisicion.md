---
titulo: "I01 Adquisición de Clientes"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 22 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/22-i01-adquisicion.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# I01 Adquisición de Clientes

*El lunes 3 de mayo de 2027, Mariana Lozano abre a las 9:30 la capacidad que G03 acaba de publicar y la cola de pedidos, y descubre que la campaña de la semana siguiente llevaría la cola a cuatro semanas de capacidad. Vender más no era el problema: lo era instalar. Este capítulo es el expediente de I01, el sistema que convierte la demanda en clientes activos que pagan en Fibra Ejemplo: su contrato de 3.000 altas nuevas por mes, su embudo, la restricción de instalación que comparte con G03, su prueba A/B (dos grupos formados al azar, uno con la novedad y otro sin ella) del puntaje de prospectos y el estado en diciembre de 2027. Harás tres laboratorios y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/22-i01-adquisicion.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

**Caso de estudio ficticio.** Fibra Ejemplo, sus cifras y las personas de este capítulo son inventadas para enseñar; la historia transcurre entre enero de 2027 y marzo de 2028. El modelo de 35 sistemas, la ficha de 12 componentes, los 13 documentos y las 8 etapas son **una propuesta de este caso**, no una norma.

El lunes 3 de mayo de 2027, **Mariana Lozano**, jefa de marketing, abre dos pantallas antes de aprobar la campaña de la semana siguiente: la cola de pedidos sin instalar y la capacidad que G03 acaba de publicar. La cola ya tiene 1.250 pedidos y la campaña traería unos 700 más: casi cuatro semanas de espera, cuando el límite es de dos. Mariana no aprueba. Un buen mes de ventas no es un buen mes de clientes si el cliente espera un mes una fibra que ya compró: vuelve a llamar, se enoja y a veces se va antes de pagar la primera factura. **I01** existe para que esa decisión no dependa de la intuición de una persona.

## La idea con una analogía, y qué no es este sistema

Piensa en un restaurante con una cocina de 60 platos por hora. El salón puede llenarse con 200 comensales y el cartel de afuera puede atraer a 300, pero el negocio sirve 60. Si el dueño sigue invirtiendo en cartel, la cola da la vuelta a la cuadra, la comida llega fría y la gente no vuelve. La **teoría de las restricciones** (*theory of constraints*, de Eliyahu Goldratt, en *La meta*, 1984) dice que el rendimiento de un sistema lo fija su eslabón más estrecho: primero se encuentra, después se aprovecha, después se subordina todo lo demás a él y solo al final se amplía. En Fibra Ejemplo la cocina es la **instalación** y el cartel es la venta.

**I01 Adquisición de Clientes** es el sistema orientado a un resultado: que cada mes lleguen más clientes nuevos que **estén activos y facturando**, no solo que firmen un contrato. Qué **no** es:

- **No es el área de ventas ni de marketing.** Mariana es la jefa de marketing, pero el sistema incluye a tiendas, ventas de puerta a puerta, factibilidad, datos, instalaciones y facturación, que no le reportan.
- **No es el CRM ni el embudo.** El CRM (*Customer Relationship Management*, la base de prospectos y clientes) y el embudo son piezas, igual que el BSS (*Business Support System*, que factura y cobra) y el OSS (*Operations Support System*, que activa y vigila la red). Se explican en [«Arquitectura de los sistemas de un telco»](https://aaramirez.github.io/arquitectura-de-sistemas-telco/).
- **No es una lista de tareas.** «Lanzar la campaña de abril» es una actividad; I01 responde por las altas activas y facturables.
- **No instala.** Instalar es de G03: I01 le pide capacidad con un contrato y se obliga a no vender por encima de ella.

## Ficha ejecutiva: lo que hay que saber en una página

| Campo | Contenido |
|---|---|
| Propósito | Convertir la demanda en clientes activos y facturables |
| Resultado | MRR (*Monthly Recurring Revenue*, ingreso recurrente mensual) de nuevas altas: altas nuevas activas y facturables × ARPU (*Average Revenue Per User*, ingreso promedio por cliente: US$42) |
| Línea base | Diciembre de 2026: 1.700 altas nuevas, US$71.400 de MRR |
| Meta | 3.000 altas nuevas por mes, US$126.000 de MRR (parte del puente de +US$210.000) |
| Brecha | 1.300 altas (US$54.600) contra la línea base; 1.200 (US$50.400) contra la capacidad de 1.800 |
| Dueña del resultado | Mariana Lozano, jefa de marketing; también dueña de I04 |
| Estado en diciembre de 2027 | Etapa 6 cerrada, ola 2. 2.580 altas nuevas (US$108.360): faltan 420 altas (US$17.640) |
| Decisión pendiente | `DEC-I01-005`: ampliar la capacidad de G03 a 3.000 altas, con D03 (es `DEC-G03-005`) |
| Límites | Costo de adquisición (CAC, *Customer Acquisition Cost*: gasto comercial ÷ altas nuevas), churn temprano, cola de pedidos, caídas del pedido y consentimiento |
| Próximo criterio de aceptación | Tres meses seguidos en la trayectoria sin romper un límite |

La restricción manda, y no es una debilidad de I01: lo que puede vender por encima de la capacidad de instalación no es ingreso, es cola.

## Identidad y límites: convertir demanda en clientes activos y facturables

La **identidad** de I01 es una frase: *convertir demanda en clientes activos y facturables*. Queda **dentro** calificar prospectos, vender, verificar la factibilidad en el momento de la venta, ordenar los pedidos y orquestar la entrega con G03 hasta la activación y la primera factura. Queda **fuera** instalar (G03), cobrar (T10), fijar el precio (I05), crear el producto (I07), descubrir mercados (I06) y la retención del cliente que ya llegó (I02).

La **frontera con I04** es la que más se discute. Un ex cliente que vuelve es una *reactivación* si regresa dentro de la ventana de inactividad de 12 meses (decidida en I04); fuera de ella, es una alta nueva y cuenta aquí. Mariana es dueña de los dos sistemas, y por eso la ventana la fijó D02: una dueña no debería decidir sola qué movimiento le conviene contar.

*Diagrama: **Los vecinos de I01.** En el centro, I01 Adquisición de Clientes (dueña: Mariana Lozano). A la izquierda, lo que recibe: R009 de I06 (mercados y demanda potencial) y R011 de I07 (nuevas ofertas), de contribución operativa (verde); R016 de G03 (capacidad de activación), la restricción, también verde; R038 de T02 (capacidades comerciales) y R040 de T03 (agentes de adquisición), de habilitación (naranja); y R067 de D04 (resolución de dependencias), de gobierno (oscuro). A la derecha, lo que entrega: R004 a S02 (ingresos de nuevas altas, verde) y R074 a T08 (efectividad de adquisición, retroalimentación punteada).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/22-i01-adquisicion.html#22-diagrama-1))

Ocho relaciones, cada una con un identificador que no cambia.

## Contrato de resultados: el indicador principal y sus límites

Un **contrato de resultados** (*outcome contract*) fija qué se logra, hasta dónde y con qué límites; se identifica como `CR-I01`. Su indicador principal (KPI, *Key Performance Indicator*, indicador clave de desempeño) es `KPI.I01.MRR_NUEVAS_ALTAS`:

| Campo | Definición |
|---|---|
| Fórmula | Altas nuevas activas y facturables del mes × ARPU de US$42 |
| Alta | Servicio activado (OSS) **más** cuenta de facturación abierta **más** primera factura programada. Se cuenta en el mes de la activación |
| Universo | Clientes nuevos, o ex clientes que regresan después de 12 meses de inactividad |
| Fuente | CRM y órdenes del BSS, conciliados con el OSS el día 8 hábil |
| Línea base | Diciembre de 2026: 1.700 altas, US$71.400 |
| Meta | 3.000 altas, US$126.000 por mes |
| Umbral | Alerta si el mes queda bajo 95 % de la trayectoria del puente |

La **definición de alta** es el corazón del contrato (`DEC-I01-001`, lunes 11 de enero). Un pedido firmado no es un alta, y una instalación hecha tampoco: sin cuenta de facturación y sin primera factura, el cliente existe en la red pero no en los ingresos. Contar solo lo que ya paga evita que un mismo cliente aparezca como venta en marketing, instalación en G03 y alta en finanzas. Es el MRR del puente, con impuesto incluido, y no el ingreso contable (US$36,52 por cliente sin impuesto).

Los **límites** (*guardrails*) no se pueden degradar para lograr la meta:

| ID | Límite | Valor |
|---|---|---|
| L1 | Costo comercial por alta nueva (CAC) | Hasta US$164,7 (línea base: 280.000 ÷ 1.700) |
| L2 | Churn temprano: bajas dentro de los 90 días de la alta | Hasta 5,0 % (la línea base) |
| L3 | Cola de pedidos sin instalar | Hasta 2 semanas de capacidad publicada |
| L4 | Pedidos que se caen antes de activar (*fallout*: pedido aceptado que no llega a servicio) | Hasta 10 % (la línea base) |
| L5 | Contacto comercial solo con consentimiento vigente | 100 % |

Aquí el **churn temprano** funciona como termómetro de la calidad de lo vendido: un cliente que se va en 90 días suele haber comprado algo que no se le pudo instalar a tiempo, o que no entendió. Esa es la **ley de Goodhart** (1975; en la formulación de Marilyn Strathern, 1997: cuando una medida se vuelve objetivo, deja de ser buena medida) en versión comercial: si solo se mide la venta, se venden pedidos imposibles. Por eso la meta y los límites viajan juntos.

## Modelo causal: qué explica las altas

El **modelo causal** (*causal model*) dice qué factores mueven el resultado, con qué signo y con qué demora. El de I01 es una cadena, no un abanico: las altas nacen de la demanda, pasan por la venta, la factibilidad, la agenda y la activación, y se valoran por el plan con el que entran.

*Diagrama: **Modelo causal de I01.** Seis factores a la izquierda empujan el MRR de nuevas altas a la derecha, con el signo (todos suman) y su rezago: demanda calificada (1 a 2 semanas), conversión (0 a 2 semanas), factibilidad (inmediata), agenda y capacidad (1 a 4 semanas), activación (1 a 3 semanas) y ARPU de la alta (inmediato). El color de cada recuadro dice cuánto control tiene I01: directo (azul), influenciable (naranja) o externo (punteado).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/22-i01-adquisicion.html#22-diagrama-2))

| Factor | Qué es | Signo y rezago | Control | Evidencia |
|---|---|---|---|---|
| Demanda calificada | Prospectos con cobertura e interés real | + · 1 a 2 semanas | Influenciable (I06, campañas) | Medición del embudo por cohorte |
| Conversión | De prospecto a venta cerrada | + · 0 a 2 semanas | Directo | Prueba A/B de junio (más abajo) |
| Factibilidad | Hay cobertura y puerto libre cuando se vende | + · inmediato | Influenciable (T01, G03) | Antes y después: *fallout* de 10 % a unos 7 % (débil) |
| Agenda y capacidad | Cupos de instalación publicados | + · 1 a 4 semanas | Externo (G03) | Cola y espera medidas semanalmente |
| Activación | Pedido que llega a servicio y primera factura | + · 1 a 3 semanas | Influenciable | Conciliación CRM, BSS y OSS |
| ARPU de la alta | Plan y promoción con que entra | + · inmediato | Parcial (I05) | Mezcla de planes del mes |

**Cómo se lee la cadena con los números.** El embudo de la meta es: **15.000 prospectos** calificados × 25 % de conversión = 3.750 ventas; × 80 % que llega a alta activa y facturable = **3.000 altas** × US$42 = US$126.000. En diciembre de 2026 era: 8.500 × 25 % × 80 % = **1.700 altas**. El 80 % resume lo que se cae entre la venta y el cliente que paga (sin cobertura, sin puerto, sin cupo a tiempo, desistimiento, *fallout*): visto desde G03, es el 10 % de caída sobre 2.000 pedidos aceptados que deja 1.800 altas, entre nuevas y reactivaciones.

*Diagrama: **El embudo de la meta, en un mes.** De 15.000 prospectos calificados salen 3.750 ventas cerradas (25 %) y 3.000 altas activas y facturables (80 %). A la derecha, la restricción: G03 puede instalar 1.800 altas, que se reparten con las reactivaciones de I04. La meta pide 3.000 altas por US$126.000; lo que cabe es 1.800 por US$75.600; faltan 1.200 altas, US$50.400 de MRR. La restricción es G03, no la venta.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/22-i01-adquisicion.html#22-diagrama-3))

El resultado es la **restricción**: la meta de 3.000 altas no cabe porque G03 instala 1.800. Los factores de arriba de la cadena (más prospectos, mejor conversión) solo agregan cola.

> **Laboratorio interactivo: El embudo hasta la activación**
>
> Mueve los prospectos, la conversión, la activación, la capacidad de G03 y las reactivaciones, y mira el MRR nuevo contra la meta de US$126.000. Empieza con «Diciembre de 2026» y llega a la meta subiendo solo los prospectos: ¿cuántos hacen falta? ¿Cuántas de esas altas caben en el cupo de G03?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/22-i01-adquisicion.html#22-lab-1

La cuenta del embudo, la cola y la prueba del puntaje (esta última se explica en «Evaluación», más abajo) se puede ejecutar:

### Práctica (en la terminal): Calcular el embudo, la cola y la prueba del puntaje

Un script de Python (solo la biblioteca estándar) calcula el MRR de tres embudos, simula seis meses de cola contra un cupo de instalación y estima el intervalo de confianza de la prueba del puntaje. Guárdalo como `embudo.py`:

```
import math

ARPU = 42
META = 3000

def embudo(prospectos, conversion, activacion):
    ventas = prospectos * conversion
    return ventas, ventas * activacion

print("Escenario        prospectos  ventas   altas   MRR (US$)  brecha a 3.000")
for nombre, p, c, a in [("dic 2026", 8500, 0.25, 0.80),
                        ("dic 2027", 11950, 0.27, 0.80),
                        ("meta", 15000, 0.25, 0.80)]:
    v, altas = embudo(p, c, a)
    print(f"{nombre:<15}  {p:>9}  {v:>6.0f}  {altas:>6.0f}  {altas * ARPU:>9,.0f}  {META - altas:>8.0f}".replace(",", "."))

capacidad = 1800
reactivaciones = 100
cupo = capacidad - reactivaciones
print("\nVenta mensual de altas nuevas contra un cupo de", cupo)
cola = 0
for mes in range(1, 7):
    pedidos = 2550
    instaladas = min(pedidos + cola, cupo)
    cola = pedidos + cola - instaladas
    espera = cola / cupo * 4.33
    print(f"mes {mes}: pedidos {pedidos}, instaladas {instaladas}, cola {cola}, espera {espera:.1f} semanas")

n = 6000
p1, p0 = 0.27, 0.25
d = p1 - p0
se = math.sqrt(p1 * (1 - p1) / n + p0 * (1 - p0) / n)
lo, hi = d - 1.96 * se, d + 1.96 * se
print(f"\nPuntaje: diferencia {d * 100:.1f} pp, IC 95 %: de {lo * 100:.1f} a {hi * 100:.1f} pp")
extra = d * 15000 * 0.80
print(f"Con 15.000 prospectos al mes: {extra:.0f} altas mas = US${extra * ARPU:,.0f} de MRR si hay cupo".replace(",", "."))
```

```
# Windows
python embudo.py

# macOS y Linux
python3 embudo.py
```

1. Mira la tabla de embudos: ¿cuántos prospectos hacen falta para llegar a 3.000 altas con 25 % y 80 %?
2. Cambia `pedidos = 2550` por `1700` y vuelve a ejecutar: ¿qué pasa con la cola?
3. Cambia `capacidad = 1800` por `2800` y deja `pedidos = 2550`: ¿cuántas semanas de espera quedan?
4. Cambia `n = 6000` por `600`: ¿qué pasa con el intervalo del puntaje?

**Qué observar:** con 25 % y 80 % hacen falta 15.000 prospectos; en diciembre de 2027 los 11.950 con 27 % dan unas 2.580 altas y dejan una brecha de unas 420. Con 2.550 pedidos contra un cupo de 1.700, la cola crece 850 por mes y la espera llega a 13 semanas en el mes 6; con pedidos iguales al cupo (paso 2), la cola se queda en cero. Con capacidad 2.800 el cupo es 2.700 y los 2.550 pedidos caben: la cola queda en 0 y la espera en 0 semanas. Con 600 prospectos por grupo, el intervalo incluye el cero: el mismo efecto con diez veces menos datos no se distingue del azar.

## Intervenciones y modo de operación: cuatro palancas con disparador, costo y reversión

Una **intervención** (*intervention*) es la acción concreta que mueve un factor; una **palanca** (*lever*) es el factor movido. Cada una tiene un identificador `INT-I01-NN`, un disparador, un costo, un efecto esperado y un **criterio de reversión**: la condición que obliga a pararla.

| ID | Intervención | Disparador | Costo | Efecto esperado | Criterio de reversión |
|---|---|---|---|---|---|
| `INT-I01-01` | Calificar prospectos: ordenar el contacto por puntaje del agente | Cada prospecto nuevo | US$5.000 al mes (datos e inteligencia artificial, IA) | Conversión de 25 % a 27 % | Si el puntaje no supera al azar en la prueba, se vuelve al orden de llegada |
| `INT-I01-02` | Mejorar el embudo: verificar cobertura y puerto libre al vender | Cada consulta en tienda, web o puerta a puerta | US$3.000 al mes (consulta en CRM) y una capacitación | Menos caídas: de 10 % a unos 7 % | Si el vendedor tarda más de 3 minutos por consulta, se pasa a verificación automática |
| `INT-I01-03` | Orquestar instalaciones: dosificar campañas con la capacidad publicada | Cada lunes, con `CI-R016` | Sin costo incremental; ahorra campañas | Cola dentro de 2 semanas | Si la capacidad queda libre dos semanas, se reactivan campañas |
| `INT-I01-04` | Priorizar la oferta viable: vender solo planes con cobertura | Prospecto con puerto casi lleno | Sin costo incremental | Menos pedidos que fallan | Si baja la conversión más de 2 puntos porcentuales (pp) sin mejorar activación |

La tercera palanca es la más importante y la más barata: una **regla**, no un software. `DEC-I01-002` (lunes 3 de mayo) dice que no se lanza una campaña si, con lo que se espera vender, la cola de pedidos pasaría de dos semanas de capacidad publicada. No frena la venta: la reparte en el tiempo.

**Un lunes de capacidad.** El 3 de mayo de 2027 G03 publica 2.100 cupos para el mes (unos 485 por semana) y la cola ya acumula 1.250 pedidos: 2,6 semanas. Mariana ve que la campaña apunta a la central Norte, de las de menor cupo, y la mueve a la central Este. En vez de apagar la venta, apaga la **venta que no se puede instalar**. En el modelo tradicional, éxito era el pedido firmado; aquí es el cliente que paga.

El modo normal es la cadencia semanal (capacidad, cola, brecha). En **alerta**, cuando la cola pasa de dos semanas, se frenan campañas; en **contingencia**, si los datos de capacidad no llegan, rige el último valor publicado y se vende con el 90 % de él.

## Capacidades: lo que I01 necesita y quién se la presta

Una **capacidad** (*capability*) es algo que el sistema necesita saber o poder hacer, partiendo de las intervenciones. Tabla breve:

| Capacidad | Tipo | Estado | Quién la presta |
|---|---|---|---|
| Vender y asesorar en tienda, web y puerta a puerta | Humana | Existe | Ventas y tiendas |
| Verificar cobertura y puerto libre en el momento de la venta | Datos y tecnología | Falta; se construyó en el piloto | T01 y G03 |
| Contar cada alta una sola vez (CRM, BSS, OSS) | Datos | Falta; se construyó en enero | T01 |
| Calificar prospectos con un puntaje | Agentes | Falta; modo sombra de enero a abril | T03 |
| Conocer la capacidad de G03 por central y semana | Datos | Se creó con `CI-R016` en febrero | G03 |
| Orquestar la entrega de pedidos | Humana y reglas | Existe, sin ordenar | I01 y G03 |

## Roles: una dueña, un núcleo y capacidades prestadas

La **dueña del resultado** (*outcome owner*) es **Mariana Lozano**. Su autoridad cubre los recursos comprometidos al sistema, no a todo el personal de las áreas. El **núcleo** de tiempo completo son cuatro roles: la dueña, un analista de datos comerciales (de T01), un diseñador de intervenciones y un coordinador. Se suman personas **prestadas**:

| Rol | Procedencia | Dedicación |
|---|---|---|
| Jefe comercial de canales | Ventas y tiendas | 30 % |
| Responsable de factibilidad | Tecnología | 25 % |
| Responsable de activación | Instalaciones (G03) | 20 % |
| Ingeniero de datos e IA | Datos e IA (T01 y T03) | 40 % |

La cuenta es 4 + 0,30 + 0,25 + 0,20 + 0,40 = **5,15 equivalentes de tiempo completo** (FTE, *full-time equivalent*). Mariana se cuenta aquí completa: en I04 solo se le suman 0,2, y el resto de su tiempo va en este sistema. Las personas siguen en nómina. La carga de Mariana, dueña de **dos sistemas**, es una decisión de D03: I01 es el mayor y I04 es mucho menor; el criterio es que si el trabajo de I04 le quita más de un día por semana a I01, se revisa con D05.

Los **agentes de IA** son roles, no sistemas. En I01 hay tres: `ag-i01-calificador` (ordena prospectos por puntaje), `ag-i01-observador` (vigila cola, *fallout* y capacidad) y `ag-i01-evaluador` (mide conversión y costo). Pasan por **modo sombra** (calcula y recomienda, no actúa), después por recomendación con aprobación humana, y nunca contactan a nadie sin consentimiento.

## Interfaces: los ocho contratos de I01

| Relación | Proveedor → consumidor | Tipo | Qué se compromete |
|---|---|---|---|
| R009 | I06 → I01 | contribución | Mercados priorizados y demanda potencial por central, cada trimestre |
| R011 | I07 → I01 | contribución | Ficha de cada oferta nueva 30 días antes de lanzarla |
| R016 | G03 → I01 | contribución | Capacidad publicada cada lunes, por central, para las 4 semanas siguientes; I01 no vende ni promete fechas por encima de lo publicado |
| R038 | T02 → I01 | habilitación | Capacitación comercial y guion, cada trimestre |
| R040 | T03 → I01 | habilitación | Agentes de adquisición con registro de cada acción |
| R067 | D04 → I01 | gobierno | Resolución de dependencias, los lunes a las 9:00 |
| R004 | I01 → S02 | contribución | Ingresos de nuevas altas en cada cierre: altas × ARPU |
| R074 | I01 → T08 | retroalimentación | Efectividad de cada intervención, cada trimestre |

El `CI-R016` es el contrato que importa. G03 publica cada lunes antes de las 9:00 los cupos por central, con un error de ±5 % en la primera semana ([capítulo 32](https://aaramirez.github.io/telco-red-de-sistemas/32-g03-instalaciones.html)). A cambio, I01 comparte semanalmente su pronóstico de pedidos. Un **acuerdo de nivel de servicio** (*SLA, Service Level Agreement*) sin responsable en los dos lados no es un contrato; aquí lo son Mariana y Wilmer Acosta. Si I01 e I04 piden el mismo cupo, resuelve D04 ([capítulo 51](https://aaramirez.github.io/telco-red-de-sistemas/51-d04-coordinacion-y-conflictos.html)).

## Recursos: demanda y capacidad, personas, herramientas y presupuesto

La **demanda** de I01 es el número de prospectos calificados que llegan: 8.500 en diciembre de 2026, unos 11.950 en diciembre de 2027 y 15.000 para la meta. La **capacidad** es la de G03: 1.800 altas al mes en enero y 2.800 en diciembre. Los dos números nunca se miran por separado.

El presupuesto comercial es de **US$280.000 al mes**: 150.000 de comisiones y 130.000 de campañas, es decir, **US$164,7 por alta nueva** (280.000 ÷ 1.700, la definición de S02). Como ejemplo de diciembre de 2027, con un gasto comercial de US$335.000 y 2.580 altas nuevas, el CAC es 335.000 ÷ 2.580 ≈ **US$129,8**. El gasto subió un 20 % y las altas un 52 %: la baja viene de dosificar campañas con la capacidad, no de pagar menos comisión.

La cuenta que sostiene la restricción: cada alta cuesta US$139 de instalación (250.000 ÷ 1.800) y se recupera rápido; cada alta de más aporta US$42 de MRR. Ampliar G03 cuesta más que lo que ahorra I01 en campañas, y esa decisión es de D03 (`DEC-I01-005`). Todo el gasto de I01 es **OPEX** (*operating expenditure*, gasto operativo); la inversión en cuadrillas y equipos (**CAPEX**, *capital expenditure*) es de G03.

## Decisiones y autonomía: qué decide quién

La **autonomía acotada** (*bounded autonomy*) es el espacio en el que se decide sin pedir permiso. Cuatro niveles:

| Nivel | Quién | Qué decide en I01 |
|---|---|---|
| 1 Automático | `ag-i01-calificador` | Ordenar la lista de prospectos del día por puntaje |
| 2 Operativo | Jefe comercial de canales | Mover una campaña de una central a otra; pausar un canal con *fallout* alto |
| 3 Dueña | Mariana Lozano | Frenar campañas por la cola; extender el puntaje a un canal; priorizar centrales |
| 4 Gobierno | D02, D03, D04 | D02: meta y límites; D03: capacidad de G03; D04: choques con I04 o con otros |

Ningún agente de I01 puede cambiar sus propios límites, vender un plan sin cobertura comprobada, contactar a alguien sin consentimiento ni prometer una fecha por encima de la capacidad publicada. El **escalamiento** (*escalation*) sube a Mariana en un día hábil si se rompe un límite, a D02 si la brecha queda fuera del pronóstico dos meses, y de inmediato si hay un incidente de datos.

## Observabilidad: el diccionario de indicadores y el tablero

La **observabilidad** (*observability*) es poder ver el sistema con datos que alguien definió y cuida. Un **indicador adelantado** (*leading indicator*) avisa antes de que cambie el resultado; uno **rezagado** (*lagging indicator*) lo confirma después.

| Indicador | Tipo | Fórmula | Fuente | Alerta |
|---|---|---|---|---|
| `KPI.I01.MRR_NUEVAS_ALTAS` | Rezagado | Altas × 42 | BSS, mensual | Menos de 95 % de la trayectoria |
| `KPI.I01.PROSPECTOS_CALIFICADOS` | Adelantado | Prospectos con cobertura e interés | CRM, semanal | Cae más de 10 % en una central |
| `KPI.I01.CONVERSION` | Adelantado | Ventas ÷ prospectos | CRM, semanal | Cae 2 pp |
| `KPI.I01.COLA_PEDIDOS` | Adelantado | Pedidos sin instalar ÷ capacidad semanal | BSS y `CI-R016`, semanal | Más de 2 semanas (L3) |
| `KPI.I01.FALLOUT` | Adelantado | Pedidos que se caen ÷ aceptados | BSS, semanal | Más de 10 % (L4) |
| `KPI.I01.CHURN_TEMPRANO` | Rezagado | Bajas a 90 días ÷ altas | BSS, mensual | Más de 5,0 % (L2) |

Cada alerta termina en una decisión con responsable y plazo. Si falta un dato, el indicador muestra **desconocido**, no verde.

**El año 2027 en el tablero.** Las altas nuevas subieron de 1.700 en enero a 2.580 en diciembre porque G03 amplió su capacidad y I01 vendió dentro de ella:

*Diagrama: **Altas nuevas activas y facturables por mes, 2027.** Doce barras: 1.700 en enero, 1.740, 1.780, 1.860, 1.950, 2.040, 2.130, 2.220, 2.310, 2.400, 2.490 y 2.580 en diciembre, contra la meta de 3.000 altas (US$126.000). En diciembre, 2.580 × US$42 = US$108.360 de MRR de nuevas altas; faltan 420 altas, US$17.640.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/22-i01-adquisicion.html#22-diagrama-4))

En septiembre, por ejemplo, 2.310 altas nuevas aportan 97.020 de los US$126.000. La brecha de diciembre (420 altas) es mayor que la de capacidad de G03 (200 de las 2.800 que instala), porque G03 también instala las reactivaciones de I04. Los dos números son verdad: el sistema avanza mientras la restricción se mueve.

> **Laboratorio interactivo: La restricción manda**
>
> Sube la venta mensual sin subir el cupo de G03 y mira cómo se acumulan los pedidos en seis meses y cuántas semanas de espera resultan. Compara «Hoy», «Vender 50 % más, sin capacidad» y «Vender 50 % más, con capacidad». ¿Por qué parte de la gente cancela cuando espera más tiempo?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/22-i01-adquisicion.html#22-lab-2

## Evaluación: cómo se prueba que una intervención funcionó

Una venta que sube después de una campaña no prueba que la campaña la subió. La **evaluación** (`EVALUATION.md`) mide el **efecto incremental**: lo que cambió por encima de lo que habría ocurrido sin la intervención, comparando con un **grupo de control** (*control group*).

**La prueba A/B del puntaje.** Del lunes 7 de junio al domingo 1 de agosto de 2027 (8 semanas), 12.000 prospectos calificados se repartieron al azar: 6.000 se contactaron por puntaje y 6.000, en el orden de llegada. La conversión fue de **27,0 %** contra **25,0 %**: **2,0 puntos porcentuales** de diferencia, con **intervalo de confianza (IC)** del 95 % de **0,4 a 3,6 pp**. El error estándar es √(0,27 × 0,73 ÷ 6.000 + 0,25 × 0,75 ÷ 6.000) ≈ 0,80 pp, y 2,0 ± 1,96 × 0,80 da de 0,4 a 3,6. Si el IC no incluye el cero, es evidencia y no ruido. Los experimentos A/B se estudian en [«Analítica de datos para el negocio»](https://aaramirez.github.io/analitica-de-negocio/12-experimentos-ab.html).

El efecto vale 2,0 pp × 15.000 prospectos × 80 % ≈ **240 altas, US$10.080 de MRR**, pero **solo si hay cupo**: con la cola llena, el puntaje mueve gente dentro de la cola y no agrega ingreso. Por eso la decisión (`DEC-I01-003`, lunes 9 de agosto) fue extender el puntaje a todos los canales y **condicionarlo a que la cola esté bajo dos semanas**.

La **factibilidad en la venta** se evaluó con un antes y después: el *fallout* bajó de 10 % a unos 7 %. Es evidencia **débil**: no hubo control y en esos meses G03 mejoró sus tasas de instalación. Por eso `DEC-I01-004` (lunes 11 de octubre) la extendió a todos los canales por su bajo costo y su reversibilidad, y no por una prueba concluyente.

**Limitaciones.** La prueba mide la conversión de prospectos calificados en dos de ocho centrales con cupo libre; no mide el churn temprano de las altas extra, que se ve a 90 días. Se define de antemano la regla: extender si el IC no incluye cero y no se rompe L2; revertir si L2 o L3 se rompen.

> **Laboratorio interactivo: La lista de implantación de I01**
>
> Marca los pasos cumplidos de las ocho etapas y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Carga «Diciembre de 2027» para ver el estado del caso y desmarca un paso de la etapa 4 para ver qué pasa con las siguientes.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/22-i01-adquisicion.html#22-lab-3

## Aprendizaje y gobierno: lo que cambia cuando se aprende

El **aprendizaje** (`LEARNING.md`) registra lo que se supo y lo que cambió, con su `APR-I01-NNN` y su evidencia:

- `APR-I01-001`: vender sin mirar la capacidad llena la cola y sube el churn temprano. En las semanas de mayo con cola de más de cuatro semanas, el 7,1 % de las altas se fue antes de 90 días; con cola corta, el 4,2 %. Evidencia **exploratoria** (no hubo asignación al azar), que se volvió la regla de `DEC-I01-002`.
- `APR-I01-002`: el puntaje ordena mejor a los prospectos del primer contacto que a los que llegan por recomendación. Se registró para reentrenar.

Los cambios se **versionan**: `CR-I01` pasó de `v1` (enero: 3.000 altas, sin regla de capacidad) a `v2` (mayo: regla de cola y límites L1 a L5). D05 revisa cada trimestre la arquitectura; una vez al año decide si I01 e I04 deben seguir separadas, porque comparten dueña, ex clientes y cupos. I01 no desaparece al alcanzar la meta: pasa a mantenimiento.

## Cómo se implementa, paso a paso

Las **ocho etapas** del método ([capítulo 10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html)) llevan al sistema de «propuesta» a «adaptativo». Un documento o un software funcionando **no prueban impacto**: cada etapa se cierra con un criterio verificable.

| Etapa | Qué se hace | Quién | Cuánto tarda | Criterio que cierra la etapa |
|---|---|---|---|---|
| 1 Definir | Nombrar a la dueña; definir «alta»; firmar `CR-I01` | Alberto Lugo, Mariana Lozano, Alicia Ferrán | 4 semanas | Contrato con línea base, fuente, meta, límites y dueña aceptado |
| 2 Modelar | Embudo por cohorte; modelo causal; brecha con G03 | Analista de T01, Wilmer Acosta | 6 semanas | Seis factores con evidencia; brecha de US$50.400 documentada |
| 3 Diseñar | Cuatro intervenciones; dedicaciones; contratos; regla de campañas | Mariana y los dueños vecinos | 9 semanas | Modelo operativo y contratos críticos aprobados |
| 4 Instrumentar | Conciliar CRM, BSS, OSS; agente en sombra; alertas | T01, Iván Carrasco | 9 semanas | Alta contada una sola vez; alertas probadas |
| 5 Implementar | Capacidad semanal; factibilidad en la venta; puntaje en un grupo | Ciro Bermúdez, Nicolás Mena (administrador del CRM), Julia Herrera | 18 semanas | Procedimientos y forma de revertir |
| 6 Validar | Prueba A/B; límites; decidir extender | Evaluador, Amalia Cortés | 8 semanas o más | Efecto comparado; límites respetados |
| 7 Operar | Cadencia diaria, semanal y mensual; sostener la brecha | Mariana, Wilmer Acosta | 3 meses | Tres meses seguidos en la trayectoria |
| 8 Evolucionar | Evidencia a T08; reentrenar el puntaje; revisar con D05 | Iván Carrasco, Silvana Ocampo | Trimestral y anual | Mejoras verificadas y versionadas |

**Estado en diciembre de 2027.** Las **seis primeras etapas están cerradas**: I01 está *efectivo*. Falta la 7, que pide cerrar la brecha de 3.000 altas por mes y sostenerla tres meses: depende de `DEC-I01-005`, o sea de que D03 apruebe ampliar la capacidad de G03. De la etapa 8 solo se pasó a T08 la evidencia de las pruebas. I01 y G03 entraron juntos en la ola 2 (mayo a julio); la definición de alta (11 de enero) ya se había fijado en la ola 0, y la prueba A/B (7 de junio a 1 de agosto) duró 8 semanas, más que el plazo de esfuerzo de la etapa 6.

## La tecnología que lo sostiene

Dónde vive cada pieza. Las marcas son **ejemplos públicos del mercado, a diciembre de 2026**, no recomendaciones:

| Pieza | Qué hace en I01 | Ejemplos del mercado |
|---|---|---|
| CRM y *funnel* | Prospectos, etapas del embudo, consentimiento, campañas | Salesforce, HubSpot, Microsoft Dynamics 365 |
| GIS (*Geographic Information System*, mapa digital) y cobertura | Mapa de cobertura y puertos libres por domicilio | QGIS, OZMap |
| Órdenes del BSS | Pedido, alta, cuenta y primera factura | El sistema de facturación del operador |
| OSS | Activación del servicio y estado del puerto | SmartOLT y el NMS (*Network Management System*) del NOC (*Network Operations Center*, centro de operación de la red) |
| Plataforma de datos y BI (*Business Intelligence*, inteligencia de negocio) | Embudo por cohorte, cola, tablero | dbt, Apache Airflow, PostgreSQL; Power BI, Metabase |
| Plataforma de agentes | Calificador y observador, con registro | LangGraph, Strands Agents |
| Registro ESM (*Enterprise System Management*, gestión de sistemas empresariales) | El expediente: contrato, decisiones y versiones | La plataforma del capítulo [55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html) |

Lo difícil es **conciliar**: el pedido del CRM, la orden del BSS y el puerto del OSS deben hablar del mismo cliente. Los agentes de adquisición se tratan en [«Agentes de IA para operadores»](https://aaramirez.github.io/agentes-de-ia-para-operadores/03-motor-de-decision-comercial.html).

## Traspaso: lo que se entrega a los demás

El **traspaso** (*handoff*) es lo que otra persona necesita para continuar sin llamar a Mariana.

- **Decisiones tomadas:** `DEC-I01-001` (lunes 11 de enero: definición de alta); `DEC-I01-002` (lunes 3 de mayo: campañas según capacidad publicada, cola de hasta 2 semanas); `DEC-I01-003` (lunes 9 de agosto: extender el puntaje, condicionado a la cola); `DEC-I01-004` (lunes 11 de octubre: factibilidad a todos los canales).
- **Pendientes:** `DEC-I01-005`, ampliar la capacidad de G03 a 3.000 altas con D03; reentrenar el puntaje; revisar con D05 la frontera con I04.
- **Supuestos:** que el efecto de dos centrales se parece al de las ocho; que la caída de *fallout* se mantiene.
- **Solicitudes a otros sistemas:** a G03, el pronóstico de cupos a 4 semanas con su error; a I06, mercados priorizados por central; a I07, la ficha de cada oferta 30 días antes; a T01, la conciliación diaria de altas.
- **El expediente:** este capítulo se descarga en Markdown con el enlace «Descargar en Markdown».

La idea clave: **I01 no vende pedidos: entrega clientes que ya pagan, y por eso mira la cola de instalación antes de lanzar la campaña.**

### Pruébate

- **¿Por qué un pedido firmado no cuenta como alta?**
  Respuesta: Porque el contrato exige servicio activado, cuenta de facturación abierta y primera factura programada: sin eso el cliente existe en la red pero no en los ingresos.
- **La meta pide 3.000 altas y G03 instala 1.800. ¿Qué conviene hacer primero, vender más o ampliar la capacidad?**
  Respuesta: Ampliar la capacidad o dosificar la venta: con la restricción en la instalación, vender más solo agrega cola y churn temprano.
- **¿Por qué el efecto de 2,0 pp del puntaje vale US$10.080 «solo si hay cupo»?**
  Respuesta: Porque 240 altas extra necesitan cupo de instalación; con la cola llena solo reordenan a los que ya esperan.
- **¿Por qué la evidencia de la factibilidad en la venta se llama «débil»?**
  Respuesta: Porque fue un antes y después sin grupo de control, y en esos meses G03 también mejoró.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es el método tambor-amortiguador-cuerda (*drum-buffer-rope*) de la teoría de las restricciones y cómo se aplicaría a una cola de instalaciones?
   Pista: busca «drum buffer rope theory of constraints».
2. ¿Qué es un embudo de ventas (*purchase funnel*) y qué errores comete quien lo mide sin cohortes?
   Pista: busca «sales funnel conversion cohort analysis».
3. ¿Qué es el costo de adquisición de clientes y por qué se compara con el valor de vida del cliente?
   Pista: busca «customer acquisition cost lifetime value».
4. ¿Qué relación hay entre una cola larga y la cancelación de pedidos?
   Pista: busca «queueing theory abandonment».

### Para saber más

- [Theory of constraints](https://en.wikipedia.org/wiki/Theory_of_constraints) · lectura
- [Sales process](https://en.wikipedia.org/wiki/Sales_process) · lectura
- [Analítica de datos para el negocio: cohortes y embudos](https://aaramirez.github.io/analitica-de-negocio/10-cohortes-embudos-canasta.html) · curso
- [Documentación del módulo statistics de Python](https://docs.python.org/3/library/statistics.html) · documentación
