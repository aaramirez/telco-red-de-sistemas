---
titulo: "G05 Productividad: valor por hora, no horas ocupadas"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 34 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/34-g05-productividad.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# G05 Productividad: valor por hora, no horas ocupadas

*El martes 14 de septiembre de 2027, en el comité de resultados, Elisa Navarro pone sobre la mesa una cifra que nadie había pedido: de cada visita de campo de Fibra Ejemplo, 20 minutos se van en papeles y esperas. Multiplicados por 3.200 visitas al mes son 1.067 horas, casi siete personas de tiempo completo. La pregunta incómoda llega enseguida: ¿cuánto de eso es dinero? Este capítulo es el expediente de G05, el sistema que mide el trabajo de bajo valor de varios sistemas, lo elimina y decide adónde va la hora liberada, sin contarla dos veces y sin vigilar a nadie. Harás tres laboratorios y una práctica en Python.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/34-g05-productividad.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El martes 14 de septiembre de 2027, segundo martes del mes, el comité de resultados de **Fibra Ejemplo** (el operador ficticio de fibra óptica de este caso: unos 100.000 clientes en tres ciudades al empezar 2027; la historia y todas las cifras son **ilustrativas**) revisa los gastos. **Elisa Navarro**, líder de mejora operativa, no trae un ahorro: trae una medición. Durante tres semanas su analista, **Brenda Sandoval**, anotó en qué se va el tiempo de cada paso de tres flujos (la visita de campo, el contacto de atención y la orden de mantenimiento), sin mirar a ninguna persona y solo por tipo de tarea. En campo, 20 minutos de cada visita son papeleo y espera; en atención, 45 segundos de cada contacto son tipificación y búsqueda entre pantallas; en mantenimiento, 12 minutos de cada orden se van en armarla a mano. Son **1.945 horas al mes** en diciembre de 2026 y 2.079 un año después: la atención bajó (de 70.000 a 56.500 contactos al mes, 169 horas menos), pero el campo (de 2.400 a 3.200 visitas, 267 horas más) y el mantenimiento (de 1.350 a 1.530 órdenes, 36 más) crecieron más.

Alberto Lugo, el director general, pregunta lo obvio: «¿Cuántos dólares son?». Elisa responde: «Hoy, casi ninguno. Son horas que ya pagamos; se vuelven dinero solo si el contrato cambia, o clientes si alguien las usa. Mi trabajo es que cada hora tenga un destino y que nadie la cuente dos veces». Este es el expediente de **G05 Productividad**. Sigue la anatomía común de los 35 sistemas (la ficha de 12 componentes y los 13 documentos del [capítulo 9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html); cómo leerlo, en el [capítulo 17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html)). **Es una propuesta de diseño, no una norma.**

## La idea con una analogía, y qué no es este sistema

> **Imagínalo así.** Piensa en la cocina de un restaurante un sábado de noche. Si el cocinero corta la cebolla el doble de rápido, no sale ni un plato más: el horno es lo que limita. Y si un ayudante queda libre, el dueño tiene dos opciones: mandarlo a casa (ahorra su pago) o ponerlo a atender una mesa más (vende más). No puede anotar las dos cosas a la vez ni medir al ayudante por lo ocupado que parece: importa qué se hace con la hora que sobra.

G05 es el sistema de esa pregunta. Su propósito: **lograr que cada hora de capacidad de varios sistemas rinda más valor**. Una **actividad** (*activity*) es lo que se hace (llenar un formulario de cierre de visita); un **entregable** (*output*), lo que se produce (el formulario lleno); un **resultado** (*outcome*), el cambio que importa (que esa hora de técnico sirva para instalar, reparar o retener). G05 se gestiona por lo tercero: cuenta horas que no aportan nada que el cliente o un control necesite, y adónde van al liberarse.

Qué **no** es G05, según la prueba del [capítulo 6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html):

- **No es un departamento ni una oficina de «eficiencia».** Es un **sistema orientado a resultados** (*outcome-oriented system*): resultado propio, dueña única y **ciclo cerrado** (*closed loop*) de medir, decidir, intervenir y aprender: lo que se mide vuelve a cambiar lo que se hace. Elisa Navarro, líder de mejora operativa, es además la dueña del sistema.
- **No es vigilancia.** Taylor (1911) puso un cronómetro sobre el trabajador; G05 mide pasos de un proceso y nunca registra pantallas, teclado, ubicación ni el tiempo de una persona (`DEC-G05-002`).
- **No es G08.** G05 mejora el trabajo operativo que toca a un cliente, un activo de red o una orden de campo; G08 ([capítulo 37](https://aaramirez.github.io/telco-red-de-sistemas/37-g08-eficiencia-administrativa.html)) mejora los procesos administrativos (facturas de proveedores, nómina, conciliaciones) y sus controles. Si un trabajo toca una factura o un permiso, es de G08; si toca una visita, un contacto o una orden, es de G05.
- **No es dueño del ahorro.** El ahorro de una línea de **OPEX** (*operating expenditure*, gasto operativo) lo declara el dueño de esa línea, una sola vez; G05 lleva el registro de las horas y su destino.

## Ficha ejecutiva: lo esencial en una hoja

La **ficha ejecutiva** (`FAS_EXEC.md`) resume el expediente en una página. Datos de G05 a diciembre de 2027:

| Campo | Contenido |
|---|---|
| Resultado | Horas de trabajo de bajo valor al mes (`KPI.G05.HORAS_BAJO_VALOR`; un **KPI**, *Key Performance Indicator*, es un indicador clave de desempeño) |
| Dueña | Elisa Navarro, líder de mejora operativa |
| Línea base (*baseline*, dic. 2026) | 1.945 horas al mes: campo 800, atención 875, mantenimiento 270 |
| Situación (dic. 2027) | 2.079 horas: más visitas y órdenes, menos contactos; ningún tiempo por unidad ha bajado |
| Brecha | 1.236 horas contra la meta (*target*) de 843 con los volúmenes de hoy; sin efecto probado |
| Decisión pendiente | `DEC-G05-004`: destino por defecto de las horas liberadas en campo, que decide D03 |
| Etapa cerrada | 3 de 8: modelo operativo aprobado (ola 3, noviembre de 2027) |
| Próximo criterio | Piloto del cierre de visita sin papel: al menos 6 minutos menos por visita que en las centrales de comparación |

La brecha es honesta: G05 **diseñó** su sistema en 2027 y no liberó ni una hora; las 2.079 son más que las 1.945 porque creció el trabajo de campo (3.200 visitas contra 2.400) y de mantenimiento, aunque atención bajó.

## Identidad y límites: qué queda dentro, qué fuera y quiénes son los vecinos

**Dentro de G05:** el inventario de pasos de bajo valor de los flujos de campo, atención y mantenimiento; la medición de minutos por unidad de trabajo; las cuatro intervenciones (eliminar desperdicio, automatizar, equilibrar la carga y reasignar capacidad); el **registro de capacidad liberada** con el destino y el dueño de cada hora. G05 no tiene línea de gasto propia (el costo de sus personas, 1,35 personas de tiempo completo, está en la línea de personal que gobierna G08).

**Fuera:** el resultado de cada flujo (altas, resolución, reincidencia: de G03, G04 y G02); el ahorro de caja de cada línea (de su dueño, con S03 como contador único); la selección de la herramienta de automatización (T03); la capacitación (T02); los procesos administrativos (G08).

La figura 1 muestra al sistema con sus vecinos. Recibe tres habilitaciones, `R037` (competencias y talento, de T02), `R042` (automatización y productividad, de T03) y `R052` (mejoras operativas, de T08). Entrega una contribución operativa, `R024` (productividad de recursos, a S03), y dos habilitaciones: `R032` (productividad de cuadrillas, a G03) y `R033` (productividad de atención, a G04).

*Diagrama: **Los vecinos de G05.** Al centro, el sistema y su resultado. A la izquierda lo que recibe, en naranja porque son habilitaciones: competencias de T02 (`R037`), automatización de T03 (`R042`) y mejoras operativas de T08 (`R052`). A la derecha lo que entrega: la productividad de recursos que consolida S03 (`R024`, en verde, contribución operativa) y, en naranja, la productividad de cuadrillas de G03 (`R032`) y de atención de G04 (`R033`). Cada flecha lleva el identificador de su relación y el color de su tipo.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/34-g05-productividad.html#34-diagrama-1))

## Contrato de resultados: horas de bajo valor, con sus límites

El **contrato de resultados** (*outcome contract*, `OUTCOMES.md`) fija qué se logra, cómo se verifica y qué no se puede degradar (la mecánica, en «[Gestión por resultados con IA (inteligencia artificial)](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html)»). Este es `CR-G05 v1`, firmado por Alicia Ferrán (D02) en octubre de 2027, y `v1.1` desde noviembre, cuando se agregó el límite de **doble conteo** (*double counting*: declarar dos veces el mismo ahorro):

| Campo | Contenido |
|---|---|
| Fórmula | Suma, en los tres flujos, de unidades de trabajo × minutos de bajo valor por unidad ÷ 60 |
| Universo y fuente | Visitas de campo (gestor de campo), contactos (**CRM**, *Customer Relationship Management*, gestión de la relación con el cliente: el sistema de atención; y telefonía) y órdenes de mantenimiento (**OSS**, *Operations Support Systems*, sistemas de soporte a las operaciones: el sistema de órdenes de red); los minutos salen de un muestreo de tres semanas por flujo, anónimo y por tipo de tarea; cierre el día 8 hábil |
| **Línea base** | Diciembre de 2026: 2.400 × 20 min + 70.000 × 45 s + 1.350 × 12 min = 800 + 875 + 270 = **1.945 horas** |
| **Meta** | Bajar los tiempos a 8 min por visita, 20 s por contacto y 4 min por orden: con los volúmenes de diciembre de 2027, **843 horas**; sostenida tres meses |
| Umbrales | Verde hasta 1.000 horas; ámbar de 1.000 a 1.500; rojo por encima (hoy 2.079, rojo) |
| Relacionados | Capacidad reasignada: horas liberadas con un destino escrito ÷ horas liberadas, meta de 80 % o más; el ahorro realizado lo mide S03 |

**Límites** (*guardrails*) que impiden maquillar el resultado:

1. **Calidad de cada flujo:** las visitas que terminan en alta, la resolución efectiva y la reincidencia no empeoran contra su línea base (75 %, 71 % y 31 %).
2. **Personas:** ninguna medición ni informe baja a nivel de persona.
3. **Controles:** una tarea de control (verificar una señal, una aprobación, una norma de seguridad) nunca cuenta como bajo valor.
4. **Un ahorro, un dueño:** G05 no declara ahorros; declara horas y destinos.

¿Por qué no medir la «utilización» (el porcentaje de horas ocupadas)? Porque la **ley de Goodhart** (cuando una medida se vuelve meta, deja de ser buena medida; Charles Goodhart, 1975, formulada por Marilyn Strathern en 1997; [resumen](https://en.wikipedia.org/wiki/Goodhart%27s_law)) hace que una cola «bien ocupada» sea una cola con trabajo de bajo valor que se llena sola. La meta de 843 horas **no estaba** entre las tres de la dirección: la propone G05 y la aprobó D02.

## Modelo causal: qué hace que una hora sea de bajo valor

El **modelo causal** (*causal model*, `CAUSAL_MODEL.md`) explica qué mueve el resultado y con qué rezago. Es un conjunto de hipótesis, no un hecho. Tiene cinco factores: los pasos sin valor (papeles, firmas, copias), las herramientas y la automatización, la carga desbalanceada entre cuadrillas y colas, las competencias del equipo y el volumen de trabajo.

*Diagrama: **El modelo causal de G05.** Cinco factores a la izquierda, un intermedio y el resultado a la derecha. Cada flecha lleva su signo (verde sube el resultado, rojo lo baja) y su rezago. Contorno sólido: control directo de G05; discontinuo: influenciable; tenue: externo. Las horas de bajo valor dependen de los minutos por unidad y del volumen; los minutos suben con los pasos sin valor y con la carga desbalanceada, y bajan con las herramientas y las competencias.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/34-g05-productividad.html#34-diagrama-2))

La evidencia es desigual. **Alta:** los pasos sin valor (11 de los 20 minutos de campo son papel y 9 son espera de la confirmación del despacho) y el volumen. **Media:** las herramientas (nunca se probó un cierre de visita automático) y la carga (las colas de Contacto Uno varían un 25 % de un turno a otro). **Baja:** el efecto de las competencias, que nunca se midió.

**Lo que no se sabe:** cuánto de los 20 minutos de campo desaparece con un formulario automático y cuánto con una regla de despacho. **Restricción:** la capacidad de instalación (2.800 altas al mes en diciembre de 2027). Liberar horas fuera de la restricción no produce más altas (segundo laboratorio).

## Intervenciones y modo de operación: cuatro palancas

Una **palanca** (*lever*) es lo que G05 puede mover; una **intervención** (*intervention*), la acción concreta, con su disparador, costo, efecto y reversión. Las horas que se esperan liberar suman 1.236 al mes con los volúmenes de diciembre de 2027:

| ID | Qué se hace (disparador) | Costo | Efecto esperado | Reversión |
|---|---|---|---|---|
| `INT-G05-01` Eliminar desperdicio | Mapa del flujo y retiro de pasos sin cliente ni control (un paso con más del 10 % del tiempo de bajo valor) | Horas de Brenda y de los dueños de flujo; sin gasto nuevo | −520 horas al mes | Si la calidad cae bajo la línea base, se restaura el paso |
| `INT-G05-02` Automatizar | Cierre de visita sin papel desde la app, tipificación asistida y armado automático de órdenes (tarea que se repite más de 500 veces al mes y tiene regla clara) | US$4.000 al mes de plataforma de flujos del programa y 80 horas de T03 | −560 horas al mes | Si los errores suben más de 2 puntos porcentuales (**pp**), se vuelve al paso manual |
| `INT-G05-03` Equilibrar la carga | Repartir visitas y contactos entre cuadrillas y colas cuando una lleva un 25 % más que la mediana | Ninguno | −156 horas al mes | Volver a la asignación por zona |
| `INT-G05-04` Liberar capacidad hacia valor | Cada hora liberada se registra con destino y dueño (retirarla del gasto o reasignarla) | 10 horas al mes de Elisa | Al menos 80 % de las horas con destino a 60 días | Una hora sin destino a 60 días vuelve al registro y la revisa D03 |

Por flujo, las 1.236 horas son: campo 640 (260 por eliminar pasos, 260 por automatizar y 120 por equilibrar), atención 392 (160, 200 y 32) y mantenimiento 204 (100, 100 y 4). La cuarta intervención no libera nada: decide **qué pasa** con lo liberado. La figura 3 muestra el árbol de esa decisión.

*Diagrama: **Adónde va una hora liberada.** Dos preguntas en orden. Primera: ¿el contrato o la plantilla cambió y se ve en dos facturas? Si sí, es un ahorro realizado que declara el dueño de la línea, una sola vez. Si no, segunda: ¿se reasignó por escrito a un resultado con un dueño que la recibe? Si sí, es una contribución que cuenta en ese resultado. Si tampoco, es capacidad sin destino: se llena sola con trabajo de bajo valor.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/34-g05-productividad.html#34-diagrama-3))

El **primer laboratorio** deja mover cuánto bajo valor se elimina por unidad y qué parte de las horas se reasigna.

> **Laboratorio interactivo: La capacidad liberada**
>
> Elige un flujo (campo, atención o mantenimiento) y mueve el tiempo de bajo valor que se elimina por unidad de trabajo y el porcentaje de horas que se reasigna. Mira tres cifras en dólares: lo que valen las horas liberadas, lo que podría ser ahorro de caja y lo que valen las horas reasignadas. Prueba «Atención: de 45 a 20 s» y después «Atención con tarifa renegociada»: ¿por qué la misma hora vale cero caja en un caso y no en el otro? Finalmente, mira la cuarta barra: ¿cuánto puede declarar G05?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/34-g05-productividad.html#34-lab-1

Con la meta de campo (de 20 a 8 minutos) se liberan 640 horas: valen US$22.400 a su costo por hora, pero con la mitad reasignada solo US$4.480 son caja (la contratista cobra por hora; el resto son técnicos propios con sueldo fijo) y las otras 320 horas equivalen a 100 altas, unos US$4.200 de **MRR** (*Monthly Recurring Revenue*, ingreso recurrente mensual). En atención se liberan 392 horas por US$14.517, pero **cero** caja: Contacto Uno cobra por contacto y no por hora. En los tres flujos juntos, de US$45.485 de capacidad liberada solo unos US$6.300 (14 %) pueden ser ahorro.

### Práctica (en la terminal): Capacidad liberada, caja y doble conteo

Un script de Python (solo biblioteca estándar) calcula las horas que libera cada flujo con las metas del contrato, qué parte puede ser caja y qué pasaría si G05 declarara los mismos ahorros que los dueños de las líneas. Guárdalo como `capacidad_liberada.py`.

```
# Capacidad liberada de G05: cuántas horas, cuánto vale en teoría, cuánto es caja y quién lo declara
FLUJOS = [
    # nombre, unidades al mes (dic. 2027), minutos de bajo valor hoy, minutos en la meta,
    # costo por hora (US$), parte del pago que el contrato permite retirar
    ("Campo", 3200, 20.0, 8.0, 35, 0.40),
    ("Atención", 56500, 45 / 60, 20 / 60, 37, 0.0),
    ("Mantenimiento", 1530, 12.0, 4.0, 42, 0.42),
]
REASIGNA = 0.5   # de las horas liberadas, la parte que se reasigna a otro resultado

print(f"{'Flujo':<14}{'liberadas':>10}{'valor teórico':>15}{'caja posible':>14}{'reasignadas':>13}")
tot = [0, 0, 0, 0]
for nombre, unidades, hoy, meta, costo, retirable in FLUJOS:
    libres = unidades * (hoy - meta) / 60
    teorico = libres * costo
    retiradas = libres * (1 - REASIGNA)
    caja = retiradas * costo * retirable
    reasignadas = libres * REASIGNA
    for i, v in enumerate((libres, teorico, caja, reasignadas)):
        tot[i] += v
    print(f"{nombre:<14}{libres:>10,.0f}{teorico:>15,.0f}{caja:>14,.0f}{reasignadas:>13,.0f}")
print(f"{'Total':<14}{tot[0]:>10,.0f}{tot[1]:>15,.0f}{tot[2]:>14,.0f}{tot[3]:>13,.0f}")
print(f"De US${tot[1]:,.0f} de capacidad liberada, solo US${tot[2]:,.0f} ({100 * tot[2] / tot[1]:.0f} %) puede ser ahorro de caja.")

# Un ahorro, un dueño: lo que declararía G05 si contara lo mismo que los dueños de las líneas
declarados = [("Rutas de cuadrillas", 8, "G03"), ("Rutas de cuadrillas", 8, "G05"),
              ("Primer contacto", 10, "G04"), ("Primer contacto", 10, "G05")]
suma = sum(m for _, m, _ in declarados)
unicos = {}
for ahorro, monto, dueno in declarados:
    if dueno != "G05":            # la regla: lo registra el dueño de la línea
        unicos[ahorro] = monto
print(f"Declarados: {suma} mil; con un dueño por ahorro: {sum(unicos.values())} mil; contado dos veces: {suma - sum(unicos.values())} mil")
```

```
# Windows
python capacidad_liberada.py

# macOS y Linux
python3 capacidad_liberada.py
```

1. Corre el script. Debe imprimir un total de 1.236 horas liberadas, US$45.485 de valor teórico y unos US$6.279 de caja posible (14 %), y al final `Declarados: 36 mil; con un dueño por ahorro: 18 mil; contado dos veces: 18 mil`.
2. Cambia `REASIGNA = 0.5` por `0.0` (todo se retira) y por `1.0` (todo se reasigna).
3. Cambia el `0.0` de atención por `0.6` (la tarifa renegociada) y vuelve a correr.

**Qué observar:** el 86 % de lo que parece dinero no es caja: son horas que ya se pagaban y siguen pagándose. En el paso 2, aun retirando todo, la caja posible llega a unos US$12.600 (28 %), porque los técnicos propios y Contacto Uno no se reducen con una hora. El doble conteo es la segunda trampa: la lista de ahorros quedaría inflada al doble.

## Capacidades: lo que G05 sabe hacer, lo que le falta y quién se lo presta

Una **capacidad** (*capability*) es algo que el sistema debe poder hacer para que sus intervenciones funcionen. Se derivan de las intervenciones, no de los cargos:

- **Humanas:** mapear un flujo de valor (Brenda Sandoval, con una metodología de mejora que enseña Elisa); conocer el trabajo real de campo (Leonor, supervisora de campo), de la cola (Mónica, supervisora en Contacto Uno) y de la planificación (Rosario Pinto, G02).
- **De datos:** los tiempos por paso. Hoy salen de un muestreo manual; la meta es que salgan solos (T01).
- **De tecnología y agentes:** un motor de flujos para el cierre de visita sin papel y la tipificación asistida (T03, con `R042`); dos agentes en **modo sombra** (*shadow mode*: el agente marca y recomienda, pero no cambia nada).
- **Servicio de otros sistemas:** competencias (T02), automatización (T03) y lecciones de mejora (T08, con la misma dueña).

Pesa una brecha de **datos**: sin tiempos por paso medidos solos, cada medición cuesta tres semanas.

## Roles: la dueña, la analista, los dueños de flujo y los agentes

Un **rol** es un contrato: qué aporta, con qué autoridad y con cuánta dedicación. G05 es una pieza de la doble estructura que el [capítulo 8](https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html) explica: cada persona tiene un jefe funcional que cuida su oficio y un dueño del sistema que decide en qué contribuye.

| Rol | Quién | Dedicación | Autoridad |
|---|---|---|---|
| Dueña del resultado (*outcome owner*) | Elisa Navarro, líder de mejora operativa | 35 % | Aprobar mejoras con el dueño de cada flujo, declarar capacidad liberada y su destino (nivel 3) |
| Analista de flujos | Brenda Sandoval | 100 % | Mapear, medir y proponer; clasificar un paso como bajo valor con el dueño del flujo (nivel 2) |
| Dueños de los flujos | Wilmer Acosta (G03), Lidia Paz (G04), Germán Rojo (G02) | 5 % cada uno | Aceptar o rechazar un cambio en su proceso |
| Automatización | Iván Carrasco (T03) | 10 % | Evaluar y construir las automatizaciones |
| Datos y evaluación | El analista que T01 asigna | 10 % | Calcular los tiempos y evaluar el piloto |
| Agentes | `ag-g05-observador` y `ag-g05-evaluador` | Continuo | Marcan y evalúan por flujo; nunca por persona |

Elisa reparte su tiempo: T08 40 %, G05 35 %, G04 10 %, D05 10 % y S03 5 %. Dueña de dos sistemas que se entregan contratos (`R052`), firma con D02 de testigo.

## Interfaces: lo que recibe de T02, T03 y T08, y lo que entrega a S03, G03 y G04

Un **contrato de interfaz** (*interface contract*) dice qué se entrega entre dos sistemas, cuándo, con qué calidad y a quién se escala si falla (los tipos y colores, en el [capítulo 11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html)). Las seis de G05 son exactamente las del registro:

| Relación | Con quién | Tipo | Qué fluye |
|---|---|---|---|
| `R037` | T02 Desarrollo del Talento → G05 | Habilitación | Competencias y talento |
| `R042` | T03 IA y Automatización → G05 | Habilitación | Automatización y productividad |
| `R052` | T08 Aprendizaje y Mejora Continua → G05 | Habilitación | Mejoras operativas |
| `R024` | G05 → S03 Eficiencia de Gastos Operativos | Contribución operativa | Productividad de recursos |
| `R032` | G05 → G03 Instalaciones | Habilitación | Productividad de cuadrillas |
| `R033` | G05 → G04 Atención al Cliente | Habilitación | Productividad de atención |

Los contratos de salida son los que más importan. `CI-R032`, con Wilmer Acosta: análisis mensual **por cuadrilla, no por persona**, con las causas de repetición ([capítulo 32](https://aaramirez.github.io/telco-red-de-sistemas/32-g03-instalaciones.html)). `CI-R033`, con Lidia Paz: cada mes, una lista de mejoras de proceso que **no reducen la resolución** ([capítulo 33](https://aaramirez.github.io/telco-red-de-sistemas/33-g04-atencion-al-cliente.html)). El tercero, `CI-R024`, con Emilio Duarte (S03): el día 5 hábil, el registro de capacidad liberada con destino y dueño; G05 **no** declara ahorros. Cada contrato fija un **acuerdo de nivel de servicio** (*SLA, Service Level Agreement*), un **escalamiento** (*escalation*) y una versión; si no se cumple, el conflicto sube a D04 los lunes a las 9:00.

## Recursos: demanda, capacidad y presupuesto

Los **recursos** (`RESOURCES.md`) son lo que el sistema consume. G05 no tiene línea de gasto propia: su costo es de unos US$8.100 al mes de personal (Elisa al 35 % y Brenda al 100 %: 1,35 personas a US$6.000 por persona al mes, la valoración común de las dedicaciones al programa), que ya están en la línea de administración de G08, más US$4.000 de plataforma de flujos del programa de implantación de US$60.000. Las horas de trabajo operativo que mide G05, en cambio, no son dedicaciones al programa: se valoran con el costo cargado de cada flujo (US$35, 37 y 42 la hora), y las administrativas de G08, a US$30 la hora (personal operativo, US$4.800 al mes por persona de 160 horas); son cuentas distintas. Es OPEX; no hay **CAPEX** (*capital expenditure*, inversión).

Aquí se cruzan dos cuentas que es fácil mezclar. Una es la **capacidad liberada**, que se mide en horas; la otra es el **ahorro realizado**, que se mide en dólares que dejaron de salir y se ven en dos facturas. El **EBITDA** (*Earnings Before Interest, Taxes, Depreciation and Amortization*, resultado antes de intereses, impuestos, depreciación y amortización) solo ve la segunda. En septiembre, G05 declaró las rutas de cuadrillas (US$8.000) y el primer contacto (US$10.000) que G03 y G04 ya habían declarado; S03 encontró US$18.000 contados dos veces ([capítulo 21](https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html)). Desde entonces G05 declara horas, no dinero.

La capacidad que importa es la del flujo, no la de cada paso:

> **Laboratorio interactivo: El cuello de botella**
>
> El flujo de una alta nueva tiene cinco pasos con su capacidad mensual. Mejora uno que no es la restricción (por ejemplo la agenda, un 20 %) y mira que el flujo total no cambia. Después mejora la instalación un 10 % y mira cuántas altas ganas. ¿En qué punto la restricción se mueve a otro paso? Compara con la meta de 3.000 altas al mes.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/34-g05-productividad.html#34-lab-2

Con las capacidades de diciembre de 2027 el flujo es de 2.800 altas: lo limita la instalación en campo. Mejorar la agenda un 20 % no cambia nada. Mejorar la instalación un 10 % da 3.080 altas, unos US$11.800 de MRR nuevo, y ahí la restricción pasa a la agenda (3.200): más allá de +14,3 % ya no rinde. Es la **teoría de las restricciones** de Eliyahu Goldratt (*La meta*, 1984; [resumen](https://en.wikipedia.org/wiki/Theory_of_constraints)): una mejora fuera de la restricción solo apila trabajo delante del paso lento. Por eso la regla de destino de G05 pone la capacidad liberada en campo primero en instalaciones (`DEC-G05-004`, pendiente).

## Decisiones y autonomía: qué decide quién

La **autonomía acotada** (*bounded autonomy*) dice qué puede hacer cada nivel sin pedir permiso (los cuatro niveles, en el [capítulo 12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html)):

| Nivel | Quién | Qué decide |
|---|---|---|
| 1 Automático | `ag-g05-observador` | Calcular minutos por paso por flujo y por cuadrilla, y marcar un paso con más del 10 % del tiempo de bajo valor; no cambia ningún proceso |
| 2 Operativo | Brenda Sandoval | Clasificar un paso como bajo valor con el dueño del flujo; proponer una mejora |
| 3 Dueña | Elisa Navarro | Aprobar una mejora con el dueño del flujo; registrar capacidad liberada y su destino (hasta 200 horas al mes entre sistemas) |
| 4 Gobierno | D03, D04, D02, D01 | Reasignar más de 200 horas al mes entre sistemas (D03); conflicto entre productividad y resolución (D04); cambiar la meta (D02); riesgo mayor (D01) |

Los agentes leen datos agregados, **nunca** de una persona. Están **prohibidas** las acciones que maquillan el resultado: reclasificar una tarea de control como bajo valor, contar una hora dos veces, medir por persona o presentar capacidad liberada como ahorro.

## Observabilidad: ver el bajo valor cada semana

La **observabilidad** (*observability*) es poder ver el estado del sistema con indicadores que llevan a una decisión. El diccionario de G05:

| Indicador | Tipo | Fórmula y fuente | Alerta y acción |
|---|---|---|---|
| `KPI.G05.HORAS_BAJO_VALOR` | Resultado (rezagado) | Unidades × minutos de bajo valor ÷ 60; órdenes, CRM y OSS, mensual | Más de 1.500: revisión del plan con D02 |
| `KPI.G05.MIN_BAJO_VALOR_CAMPO` | Adelantado | Minutos de bajo valor por visita; gestor de campo, semanal | Más de 15 min tras la automatización: revisar el paso |
| `KPI.G05.CAPACIDAD_REASIGNADA` | Salud | Horas con destino ÷ horas liberadas; registro de capacidad, mensual | Menos de 80 %: decisión de Elisa; a 60 días, D03 |
| `KPI.G05.AHORRO_DUPLICADO` | Límite | Ahorros que declaran G05 y un dueño de línea; S03, mensual | Más de 0: se corrige antes de publicar |

Un **indicador adelantado** (*leading indicator*) avisa antes (los minutos por visita anticipan las horas del mes); uno **rezagado** (*lagging indicator*) confirma después.

## Evaluación: cómo se prueba que una mejora liberó horas

La **evaluación** (`EVALUATION.md`) responde si una intervención produjo el cambio. Que las horas bajen no prueba nada: el volumen cambia cada mes. Por eso G05 mide por unidad (minutos por visita) y compara. El primer piloto, el cierre de visita sin papel (`INT-G05-02`), está planeado desde el lunes 10 de enero de 2028 por 8 semanas, hasta el domingo 5 de marzo:

- **Comparación:** las centrales Norte y Sur con el cierre automático, y Este y Oeste sin él, como **grupo de control** (*control group*): lo que habría pasado sin intervenir. Se comparan los minutos por visita antes y después en las dos.
- **Tamaño:** cada grupo son dos de las ocho centrales (unas 800 visitas al mes), así que en 8 semanas son unas 1.500 visitas por grupo; con una desviación típica de 6 minutos, cualquier diferencia de más de medio minuto se distingue del azar. La meta del piloto es de **6 minutos o más**.
- **Regla escrita antes:** escalar con 6 minutos o más sin que bajen las visitas que terminan en alta (75 %); pivotar entre 3 y 6; detener con menos de 3 o si un límite se viola.
- **Limitaciones:** cuatro centrales, sin azar; el informe lo dirá («[Analítica de datos para el negocio](https://aaramirez.github.io/analitica-de-negocio/)» explica el método).

La **atribución** (*attribution*) tiene una regla: lo que se ve en el costo de una línea es de su dueño; G05 muestra la **reducción de minutos por unidad**. Mezclarlas es el doble conteo.

## Aprendizaje y gobierno: qué cambia cuando se aprende

El **aprendizaje** (`LEARNING.md`) es lo que se cambia con lo que se midió. Cada hallazgo queda como `APR-G05-NNN` y pasa a T08 ([capítulo 45](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html)). `APR-G05-001`: de los 20 minutos de bajo valor por visita, 9 eran espera de la confirmación del despacho, no papel: la espera era del proceso de agenda y no de la cuadrilla, así que la primera mejora se pidió a G03. `APR-G05-002`: dos dueños pueden declarar el mismo dinero sin mala fe; desde octubre hay un registro de capacidad con un dueño por hora. Cada mes, G03 y G04 dicen si una mejora afectó la calidad, y G05 ajusta o revierte (**retroalimentación**, *feedback*).

El **gobierno** (`GOVERNANCE.md`) fija quién cambia qué: cambiar la meta o un límite de `CR-G05` exige a D02. Una vez al año D05 ([capítulo 52](https://aaramirez.github.io/telco-red-de-sistemas/52-d05-evaluacion-y-adaptacion.html)) revisa si G05 y G08 deben fusionarse.

## Cómo se implementa, paso a paso: las ocho etapas

El método de ocho etapas (el [capítulo 10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) es su dueño) se aplicó a G05 así. G05 es de la ola 3: las tres primeras etapas tomaron unas 15 semanas entre agosto y noviembre de 2027.

| Etapa | Qué se hace y quién | Cuánto | Criterio que la cierra |
|---|---|---|---|
| 1 Definir | Dueña, línea base de 1.945 horas y `CR-G05 v1` (Elisa Navarro, Alicia Ferrán) | 4 semanas | Contrato firmado con línea base, meta y límites |
| 2 Modelar | Mapa de flujo de campo, atención y mantenimiento; modelo causal; qué es una tarea de control | 5 semanas | Hipótesis con evidencia y lo que no se sabe |
| 3 Diseñar | Cuatro intervenciones, seis contratos, regla del destino y matriz de decisiones | 6 semanas | Modelo operativo y contratos aprobados |
| 4 Instrumentar | Tiempos por paso calculados solos; agente en modo sombra; registro de capacidad | 9 semanas | Indicadores calculados solos y alertas probadas |
| 5 Implementar | Procedimientos, capacitación y piloto de cierre sin papel | 12 semanas | Piloto operando con reversión escrita |
| 6 Validar | Comparar contra la central de control, revisar límites, decidir | 4 semanas tras el piloto | Diferencia de 6 minutos o más sin violar límites |
| 7 Operar | Cadencia semanal por flujo y mensual con S03; meta tres meses | Continuo y 3 meses | Horas por debajo de 1.000 sin perder calidad |
| 8 Evolucionar | Ajustar tiempos y reglas; revisar con D05 | 1 mes y anual | Mejoras versionadas |

Los plazos del laboratorio son de cada paso; como varios corren a la vez, la duración de una etapa no es su suma.

**Estado en diciembre de 2027:** las etapas 1 a 3 están cerradas (el modelo operativo se aprobó el viernes 26 de noviembre). La 4 está empezada: el registro de capacidad con S03 y las alertas están hechos, pero los tiempos por paso todavía salen del muestreo manual y el agente observador no está en sombra. Faltan la 5 a la 8. Dependen de otros T03 (plataforma de agentes) y T01 (cálculo automático).

*Diagrama: **G05 en diciembre de 2027.** Las ocho etapas del método: tres cerradas (verde), una en curso (naranja) y cuatro sin empezar (discontinuas). La barra de abajo resume el estado; el texto recuerda que una etapa se cierra solo cuando todos sus pasos están cumplidos.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/34-g05-productividad.html#34-diagrama-4))

El **tercer laboratorio** es la lista de implantación: marca los pasos y mira qué etapa alcanza el sistema.

> **Laboratorio interactivo: La lista de implantación de G05**
>
> Marca los pasos cumplidos y mira en qué etapa está G05, qué falta y quién debe hacerlo. Empieza con «Diciembre de 2027» (tres etapas cerradas y la cuarta a medias) y desmarca el paso de la regla del destino en la etapa 3: ¿qué pasa con las etapas posteriores? Después marca solo el piloto de la etapa 5 sin las anteriores y comprueba que no adelanta al sistema.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/34-g05-productividad.html#34-lab-3

## La tecnología que lo sostiene

G05 vive en sistemas de software que son herramientas del sistema y no el sistema:

- **Gestor de campo, CRM y OSS:** las órdenes, los casos y las visitas con sus marcas de tiempo (ver «[Arquitectura de los sistemas de un telco](https://aaramirez.github.io/arquitectura-de-sistemas-telco/)»).
- **Motor de flujos:** Camunda, Temporal o n8n, para el cierre de visita sin papel (ejemplos públicos del mercado a diciembre de 2026).
- **Datos y tablero:** PostgreSQL y dbt para los tiempos por paso; Metabase o Power BI (*Business Intelligence*) para el tablero.

El [capítulo 55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html) reúne la lista completa. El método viene del **mapa del flujo de valor** (*value-stream mapping*; [resumen](https://en.wikipedia.org/wiki/Value-stream_mapping)).

## Traspaso: decisiones, pendientes y el expediente para descargar

**Decisiones tomadas:** `DEC-G05-001` (jueves 9 de septiembre de 2027): medir por horas de bajo valor y capacidad reasignada, no por horas ocupadas. `DEC-G05-002` (lunes 4 de octubre de 2027): análisis por flujo y por cuadrilla, nunca por persona. `DEC-G05-003` (martes 12 de octubre de 2027): G05 no declara ahorros; declara horas y destinos, y S03 asigna cada ahorro a su dueño.

**Pendientes:** `DEC-G05-004` (propuesta del lunes 29 de noviembre de 2027): llevar las horas liberadas en campo primero a instalaciones, hasta unas 200 altas al mes, que decide D03 en su primer comité de 2028. Pasar el agente observador de modo sombra a recomendación. Automatizar el muestreo.

**Solicitudes a otros sistemas:** a G03, la regla de despacho que elimina la espera de la confirmación; a G04, la lista de mejoras de tipificación; a S03, registrar una sola vez cada ahorro con su dueño; a T03, el cierre de visita sin papel; a T01, el cálculo automático de tiempos; a D03, la decisión sobre las 200 altas.

La idea clave: **una hora liberada no es un ahorro ni una contribución hasta que alguien la retira del gasto o la pone a trabajar en un resultado, y solo uno de los dos la cuenta.**

### Pruébate

- **¿Por qué el resultado de G05 son las horas de bajo valor y no la utilización de las personas?**
  Respuesta: Porque una cola muy ocupada puede estar llena de trabajo que no aporta nada (ley de Goodhart); medir por persona es vigilancia y está prohibido.
- **En el laboratorio de atención se liberan 392 horas, pero la caja posible es cero. ¿Por qué?**
  Respuesta: Porque Contacto Uno cobra por contacto y no por hora: el tiempo liberado sigue pagándose hasta que la tarifa cambie. Es capacidad liberada, no ahorro.
- **¿Por qué mejorar la agenda un 20 % no agrega ninguna alta?**
  Respuesta: Porque la restricción es la instalación en campo (2.800 altas); un paso que no es la restricción solo apila trabajo.
- **¿Quién declara el ahorro de una mejora de G05 y por qué?**
  Respuesta: El dueño de la línea de gastos, una sola vez y con dos facturas; así S03 evita el doble conteo. G05 declara horas y su destino.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es la ley de Little y cómo relaciona el trabajo en curso, el flujo y el tiempo de espera?
   Pista: busca «Little's law work in progress throughput».
2. ¿Cómo se hace un mapa del flujo de valor y qué diferencia hay entre tiempo de proceso y tiempo de espera?
   Pista: busca «value stream mapping process time lead time».
3. ¿Qué son los cinco pasos de enfoque de la teoría de restricciones?
   Pista: busca «five focusing steps theory of constraints».
4. ¿Qué es el muestreo de trabajo (*work sampling*) y por qué sirve para medir tiempos sin cronometrar a nadie?
   Pista: busca «work sampling method».

### Para saber más

- [Theory of constraints](https://en.wikipedia.org/wiki/Theory_of_constraints) · artículo de referencia
- [Value-stream mapping](https://en.wikipedia.org/wiki/Value-stream_mapping) · artículo de referencia
- [Goodhart's law](https://en.wikipedia.org/wiki/Goodhart%27s_law) · artículo de referencia
- [Gestión por resultados con IA: beneficios comprobados](https://aaramirez.github.io/gestion-por-resultados/12-beneficios-comprobados.html) · curso
