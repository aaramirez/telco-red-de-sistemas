---
titulo: "G04 Atención al Cliente"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 33 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/33-g04-atencion-al-cliente.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# G04 Atención al Cliente

*El lunes 1 de febrero de 2027, a las 9:00, empieza el piloto de retención y la cola de Fibra Ejemplo en Contacto Uno cambia una regla: el cliente que dice «me quiero ir» ya no se transfiere, ni se anota para que lo llamen después. Lucía lo atiende en la misma llamada, con la oferta delimitada y el diagnóstico de su falla a la vista. Detrás de ese cambio hay un sistema con dueña, Lidia Paz, y con una idea simple y difícil: medir si el problema del cliente se resolvió y no solo si el caso se cerró. Este capítulo es el expediente de G04, con sus cifras, su modelo causal, su asistente de inteligencia artificial y su estado en diciembre de 2027. Harás dos laboratorios, la lista de implantación y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/33-g04-atencion-al-cliente.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El lunes 1 de febrero de 2027, a las 9:00, empieza el piloto de retención de **Fibra Ejemplo**, un operador de fibra **ficticio**: su historia, sus personas y todas sus cifras están inventadas para enseñar, y lo que sigue ocurre entre enero de 2027 y marzo de 2028. En la central Sur, un cliente llama por tercera vez en diez días por una lentitud que nadie le explica y dice la frase que hasta ayer se perdía: «si esto sigue así, me doy de baja». **Lucía**, agente de la cola de Fibra Ejemplo en **Contacto Uno**, el centro de contacto que atiende a la empresa, ya no tiene que transferirlo. El sistema de atención marca la mención, la llamada pasa a la cola de retención sin cortarse y **Mónica**, la supervisora, mira el tablero con una cifra nueva: casos que volvieron por lo mismo. La dueña del cambio es **Lidia Paz**, gerente de atención, que administra el contrato con Contacto Uno.

Este es el expediente de **G04, Atención al Cliente**, uno de los 35 sistemas de la propuesta del caso, y como todos los de la parte 6 sigue la misma anatomía: la ficha de arquitectura del sistema (el capítulo [9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html) la explica) con sus 13 documentos, que aquí son las secciones. Para entender cómo se lee un expediente, ve el capítulo [17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html).

## La idea con una analogía, y qué no es este sistema

> **Imagínalo así.** Una sala de urgencias que se mide por los minutos que cada paciente pasa en el consultorio. El médico aprende rápido a despachar: receta, firma y siguiente. La sala se ve eficiente y el costo por paciente baja. Tres días después, la mitad de los pacientes vuelve por lo mismo, ahora más enojados y con la enfermedad más avanzada. Se cerraron muchas consultas y se curaron pocas. Una buena sala de urgencias se mide por los pacientes que no vuelven, y para eso a veces gasta más minutos en el paciente difícil y menos en el resfriado.

G04 es esa segunda sala. Es un **sistema orientado a resultados** (*outcome-oriented system*): un conjunto de personas, agentes de **IA** (*Artificial Intelligence*, inteligencia artificial), reglas e interfaces con un **resultado** (*outcome*) propio, una dueña y un ciclo cerrado de medir, decidir, intervenir y aprender. Su resultado no es atender llamadas, que sería una **actividad** (*activity*), ni cerrar tickets, que es un **entregable** (*output*). Es que el problema del cliente se resuelva y no regrese. Cerrar es lo que hace la cola; resolver es lo que logra el sistema.

Qué **no** es G04, con la prueba del capítulo [6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html):

- **No es Contacto Uno.** Contacto Uno es un tercero que presta una capacidad (personas con turno, telefonía, supervisión). El sistema es de Fibra Ejemplo y decide qué se le pide y cómo se le paga.
- **No es el CRM ni el software de tickets.** El **CRM** (*Customer Relationship Management*, gestión de la relación con el cliente) y el software de tickets son herramientas que G04 usa. Sobre el mapa del software del operador, véase «[Arquitectura de los sistemas de un telco](https://aaramirez.github.io/arquitectura-de-sistemas-telco/)»; los «sistemas» de software no son los sistemas de este caso.
- **No es el asistente de IA.** El asistente es un rol digital dentro del sistema, con su límite de autonomía. Los agentes de IA para un operador se tratan en «[Agentes de IA para operadores](https://aaramirez.github.io/agentes-de-ia-para-operadores/)».
- **No es el departamento de atención.** Lidia Paz sigue siendo gerente funcional; el sistema cruza con red, instalaciones, retención y finanzas.
- **No es la experiencia del cliente completa.** Eso es T05, que fija los estándares; G04 los cumple en cada contacto.

Una advertencia que se repite en cada expediente: el modelo de 35 sistemas, la ficha de 12 componentes y las 8 etapas de implantación son **una propuesta de este caso, no una norma**.

*Diagrama: **Cerrar no es resolver.** Un mes de atención en diciembre de 2026: 70.000 contactos producen 50.000 casos cerrados. De ellos, 35.500 se resuelven de verdad (el cliente no vuelve por lo mismo en siete días) y 14.500 reaparecen; de esos, 255 terminan en baja, el 1,76 %. Abajo, el costo del mes (US$300.000) dividido de dos maneras: por caso cerrado, US$6,00; por caso resuelto, US$8,45.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/33-g04-atencion-al-cliente.html#33-diagrama-1))

## Ficha ejecutiva

| Campo | Valor |
|---|---|
| Sistema | G04 Atención al Cliente (`SYSTEM.md`, `FAS_EXEC`) |
| Propósito | Resolver las necesidades de los clientes de forma eficaz, preservando la experiencia y la retención |
| Dueña del resultado | Lidia Paz, gerente de atención |
| Resultado principal | `KPI.G04.RESOLUCION_EFECTIVA` (**KPI**, *Key Performance Indicator*, indicador clave de desempeño): 71 % en diciembre de 2026; meta del 90 % sostenida |
| Brecha en diciembre de 2027 | 88 % contra 90 %: 2 puntos porcentuales (pp), unos 970 casos al mes |
| Decisión pendiente | Cuánto subir el tope de contención del asistente (hoy 35 % de los casos) y si Contacto Uno cobra por resolución en todo el contrato |
| Límites | Satisfacción, nivel de servicio, costo por caso resuelto, datos personales |
| Ola e hito | Ola 1 a 3: la cola de retención en febrero de 2027, el asistente de mayo a septiembre |
| Estado | Etapa 6 cerrada (efectivo); falta sostener el 90 % tres meses seguidos |

**Próximos criterios de aceptación:** tres meses seguidos con resolución efectiva del 90 % o más, satisfacción sin caer y costo por caso resuelto que se mantiene en US$7,50 o menos.

## Identidad y límites

El propósito es resolver necesidades de manera eficaz sin perder al cliente en el camino. G04 recibe cualquier contacto del cliente con la empresa (voz, WhatsApp, web, correo, redes y tienda), lo clasifica por motivo, lo resuelve o lo escala y verifica que no vuelva.

| Dentro de G04 | Fuera de G04 |
|---|---|
| Contacto Uno, tiendas y canales digitales | La red que falla (G01) y su mantenimiento (G02) |
| El asistente de IA y el autoservicio | La instalación en el domicilio (G03) |
| El guion, el conocimiento y la calidad | La oferta de retención y su precio (I02, I05) |
| La mezcla de casos y su tipificación | Los estándares de experiencia (T05) |
| El costo por caso y el contrato con el tercero | La capacidad de las personas para hacerlo mejor (G05) |

Los vecinos están en la figura 2. G04 recibe dos habilitaciones, la productividad de atención (R033, de G05) y los estándares de experiencia (R046, de T05), y entrega tres contribuciones: la resolución de problemas a I02 (R018), las oportunidades de expansión a I03 (R019) y los costos de atención a S03 (R023). La línea de cuentas que gobierna es la de atención: **US$300.000 al mes** en diciembre de 2026, repartidos en Contacto Uno (210) y tiendas y canales digitales (90).

*Diagrama: **Los vecinos de G04.** G04 al centro. A la izquierda lo que recibe: R033, productividad de atención (de G05) y R046, estándares de experiencia (de T05), ambas de habilitación (naranja). A la derecha lo que entrega, de contribución operativa (verde): R018, resolución de problemas (a I02); R019, oportunidades de expansión (a I03) y R023, costos de atención (a S03).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/33-g04-atencion-al-cliente.html#33-diagrama-2))

## Contrato de resultados

El **contrato de resultados** (*outcome contract*, `OUTCOMES.md`) fija qué se logra y dentro de qué límites; la fórmula completa de un contrato está en «[Gestión por resultados con IA](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html)». El de G04 es `CR-G04 v2`.

| Campo | Valor |
|---|---|
| Indicador | `KPI.G04.RESOLUCION_EFECTIVA` |
| Fórmula | casos cerrados del mes sin recontacto por el mismo motivo en 7 días ÷ casos cerrados del mes |
| Universo | todos los casos de clientes activos en cualquier canal; un caso agrupa los contactos por lo mismo |
| Fuente | CRM y tickets, conciliados con la telefonía de Contacto Uno |
| **Línea base** (*baseline*) | 71 % en diciembre de 2026 (35.500 de 50.000 casos) |
| **Meta** (*target*) | 90 % o más, sostenida tres meses seguidos |
| Umbrales | verde ≥ 90 %; amarillo de 85 % a 89,9 %; rojo < 85 % |
| Cadencia | diaria (preliminar), semanal (por motivo), mensual (cierre) |

Los **límites** (*guardrails*) son lo que no se puede degradar para lograr la meta:

| Límite | Valor | Por qué |
|---|---|---|
| Satisfacción tras el caso (CSAT, *Customer Satisfaction Score*, de 1 a 5) | ≥ 4,0; hoy 3,9, objetivo 4,2 | Resolver a la fuerza no sirve si el cliente se va molesto |
| Nivel de servicio | 80 % de las llamadas contestadas en 30 s | No ocultar el problema dejando sin atender |
| Costo por caso resuelto | ≤ US$8,45 (la base), objetivo ≤ US$7,50 | Que resolver mejor no se pague con un gasto desbordado |
| Casos cerrados sin resolver a propósito | 0 | Cerrar para mejorar la cifra es trampa |
| Incidentes de datos personales | 0 | Protección de datos |

Un **indicador rezagado** (*lagging indicator*) como la resolución efectiva llega siete días después del hecho; por eso hay **indicadores adelantados** (*leading indicators*): resolución al primer contacto, recontactos de la semana y casos abiertos con más de 48 horas. Dos cuentas hacen visible por qué importa. Cada vez que el cliente vuelve, el contacto cuesta; y cada caso no resuelto termina en baja el **1,76 %** de las veces: 14.500 casos por 1,76 % son las **255 bajas por atención** de diciembre de 2026. La meta de I02 para esa causa es 60 con 100.000 clientes: G04 aporta resolviendo, y la cola de retención en el mismo contacto aporta salvando.

## Modelo causal

El **modelo causal** (*causal model*, `CAUSAL_MODEL.md`) dice qué mueve al resultado. Una **palanca** (*lever*) es un factor sobre el que el sistema puede actuar.

| Factor | Signo | Rezago | Control | Evidencia |
|---|---|---|---|---|
| Casos por fallas de red y cobros erróneos | + mezcla compleja | inmediato | externo (G01, S01) | tipificación de 50.000 casos: fallas y facturas son el 50 % del volumen |
| Mezcla de casos complejos | − resolución al primer contacto | inmediato | influenciable | en la práctica de este capítulo, las fallas se resuelven el 59 % de las veces y los cambios de plan el 87 % |
| Presión por un tiempo de llamada corto | − resolución al primer contacto | inmediato | directo | laboratorio 1 y recontactos de la cola en 2026 |
| Calidad de la respuesta y del conocimiento | + resolución al primer contacto | 1 mes | influenciable | auditorías de Paula |
| Casos rutinarios al asistente | + resolución, libera tiempo | 1 mes | directo | prueba de junio de 2027 |
| Escalamiento a tiempo | + resolución efectiva | 1 semana | influenciable | tiempos de espera del especialista |
| Resolución al primer contacto | + resolución efectiva | 7 días | influenciable | recontactos a 7 días |

El **tiempo medio de atención** (**AHT**, *Average Handling Time*, tiempo medio de manejo de cada contacto) en diciembre de 2026 es de 320 segundos, como en la llamada de Héctor Salinas del [curso de call center](https://aaramirez.github.io/call-center/temario.html). Fibra Ejemplo había puesto como meta bajarlo; lo que pasó se llama **ley de Goodhart**: cuando una medida se vuelve meta, deja de ser una buena medida. Los agentes cerraban más rápido y los clientes volvían más. La relación entre el número de contactos y los casos es contable: contactos = casos × (1 + 1,38 × fracción no resuelta). Con 50.000 casos y 29 % sin resolver salen los 70.000 contactos de la base, 1,4 por caso.

*Diagrama: **Modelo causal de G04.** Los factores a la izquierda y los intermedios en el centro llevan a la resolución efectiva, a la derecha. Verde sube el resultado y naranja lo baja; cada flecha lleva su rezago. Las fallas de red y los cobros erróneos aumentan los casos complejos; la presión por un AHT corto baja la resolución al primer contacto; la calidad y los casos rutinarios derivados al asistente la suben. El trazo indica el control: directo, influenciable o externo.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/33-g04-atencion-al-cliente.html#33-diagrama-3))

> **Laboratorio interactivo: Cerrar no es resolver**
>
> Mueve la meta de tiempo de llamada y mira qué pasa con la resolución efectiva, el costo por caso, el costo por caso resuelto y las bajas por atención. Parte de «Diciembre de 2026» y baja la meta a 240 s: el costo por caso mejora y todo lo demás empeora. Después prueba «Julio de 2027» con la cola de retención activa y mira cuántas bajas salva.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/33-g04-atencion-al-cliente.html#33-lab-1

### Práctica (en la terminal): Resolución efectiva contra costo por caso

Con Python de la biblioteca estándar (sin instalar nada) vas a medir, sobre 2.000 casos simulados, la diferencia entre cerrar y resolver, y qué motivos fallan más.

Guarda este script como `resolucion.py`:

```
import random
from datetime import date, timedelta

random.seed(33)
# motivo: (peso entre los casos, probabilidad de volver por lo mismo dentro de 7 días)
MOTIVOS = {"falla": (30, 0.45), "factura": (20, 0.20), "wifi": (15, 0.25),
           "orden": (15, 0.15), "plan": (10, 0.12), "baja": (10, 0.30)}
N = 2000
CONTACTO = 3.00      # US$ por contacto en Contacto Uno
FIJO = 1.80          # US$ por caso de tiendas y canales digitales (90.000 / 50.000)

contactos = []       # (caso, fecha, motivo)
for caso in range(N):
    motivo = random.choices(list(MOTIVOS), [v[0] for v in MOTIVOS.values()])[0]
    dia = date(2027, 7, 1) + timedelta(days=random.randrange(24))
    contactos.append((caso, dia, motivo))
    if random.random() < MOTIVOS[motivo][1]:                    # vuelve dentro de 7 días
        contactos.append((caso, dia + timedelta(days=random.randint(1, 7)), motivo))
        if random.random() < 0.35:                              # y a veces una vez más
            contactos.append((caso, dia + timedelta(days=random.randint(2, 9)), motivo))
    elif random.random() < 0.05:                                # vuelve tarde: ya no cuenta
        contactos.append((caso, dia + timedelta(days=random.randint(10, 20)), motivo))

por_caso = {}
for caso, dia, motivo in contactos:
    por_caso.setdefault(caso, []).append((dia, motivo))

resueltos = 0
primer_contacto = 0
por_motivo = {m: [0, 0] for m in MOTIVOS}
for caso, lista in por_caso.items():
    lista.sort()
    d0, motivo = lista[0]
    vuelve = any((d - d0).days <= 7 and m == motivo for d, m in lista[1:])
    por_motivo[motivo][0] += 1
    if len(lista) == 1:
        primer_contacto += 1
    if not vuelve:
        resueltos += 1
        por_motivo[motivo][1] += 1

casos = len(por_caso)
costo = len(contactos) * CONTACTO + casos * FIJO
print(f"casos {casos}, contactos {len(contactos)} ({len(contactos)/casos:.2f} por caso)")
print(f"resolución al primer contacto (un solo contacto): {primer_contacto/casos:.1%}")
print(f"resolución efectiva (sin volver por lo mismo en 7 días): {resueltos/casos:.1%}")
print(f"costo por caso cerrado: US${costo/casos:.2f}")
print(f"costo por caso resuelto: US${costo/resueltos:.2f}")
print()
print("motivo     casos  efectiva")
for m, (n, r) in sorted(por_motivo.items(), key=lambda kv: kv[1][1] / kv[1][0]):
    print(f"{m:<9} {n:>6}  {r/n:>7.1%}")
```

```
# Windows
python resolucion.py

# macOS y Linux
python3 resolucion.py
```

1. Ejecuta el script y anota la resolución efectiva (debe salir cerca del 73,7 %) y los dos costos (cerca de US$5,95 y US$8,08).
2. Cambia en `MOTIVOS` la probabilidad de `falla` de 0.45 a 0.20, que es lo que hace una solución de raíz en G01, y ejecútalo otra vez.
3. Cambia `random.seed(33)` por otro número y ejecuta de nuevo: ¿cuánto se mueven las cifras?

**Qué observar:** el costo por caso resuelto es siempre mayor que el costo por caso cerrado, y la diferencia es el costo de lo que vuelve. Los motivos con menor resolución efectiva (aquí, las fallas) son los que más contactos generan; al bajar la probabilidad de volver en las fallas, la resolución efectiva sube más que con cualquier mejora del guion. Con otra semilla las cifras cambian unas décimas: es una simulación, no los datos de Fibra Ejemplo.

## Intervenciones y modo de operación

Una **intervención** (*intervention*, `OPERATING_MODEL.md`) es una acción diseñada con disparador, costo, efecto esperado y criterio de reversión. G04 tiene cuatro, y el **ciclo cerrado** (*closed loop*) del sistema (figura 4) las recorre.

| ID | Intervención | Disparador | Costo | Efecto esperado | Se revierte si |
|---|---|---|---|---|---|
| `INT-G04-01` | **Autoservicio** y asistente en WhatsApp y web para casos rutinarios | caso tipificado como rutinario (saldo, factura, contraseña del Wi-Fi, orden) | US$26.000 al mes de plataforma | 22 % de los casos contenidos a US$0,60 | más del 12 % de mal resueltos |
| `INT-G04-02` | **Asistencia de IA** al agente: resumen del caso, diagnóstico de red y respuesta sugerida | todo contacto humano | incluido en la plataforma | más resolución al primer contacto | los agentes la ignoran más del 40 % |
| `INT-G04-03` | **Solución de raíz**: los motivos repetidos se mandan a G01, G03 y T05 | motivo con más de 300 recontactos al mes | tiempo de analista | menos casos por falla y cobro | no hay dueño del motivo en 30 días |
| `INT-G04-04` | **Seguimiento y escalamiento**: aviso al cliente y especialista | caso sin cierre a 48 horas, o mención de baja | tiempo de especialista | menos reaperturas | la espera del especialista supera 4 h |

Además, con I02 existe `CI-R018`: **todo cliente que menciona la baja pasa a la cola de retención en el mismo contacto**. El **modo sombra** (*shadow mode*) es la manera de entrar: el asistente primero calcula lo que haría sin actuar, después recomienda con aprobación humana y solo al final ejecuta, y solo lo rutinario. El modo de operación tiene tres estados: normal, alerta (cola mayor a 300 llamadas por hora, o recontacto por encima de 33 %) y contingencia, cuando una falla mayor de red sube la cola a 900 llamadas por hora y el asistente pone el aviso de la falla antes de la cola.

*Diagrama: **El flujo de un contacto.** El cliente entra por voz, WhatsApp, web o tienda y se tipifica el motivo. Si es rutinario, lo resuelve el asistente (US$0,60); si no, lo atiende un agente de Contacto Uno con el historial y el diagnóstico de red. Si menciona la baja, pasa a retención en el mismo contacto (CI-R018). Si no se resuelve, se escala al especialista y se hace seguimiento. A los siete días se verifica si volvió; la causa raíz va a G01, G03, T05 y T08.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/33-g04-atencion-al-cliente.html#33-diagrama-4))

## Capacidades

Una **capacidad** (*capability*, `CAPABILITIES.md`) es lo que el sistema necesita saber o poder hacer. G04 las deriva de sus intervenciones, no de los cargos.

| Tipo | Capacidad | Quién la presta | Estado en diciembre de 2027 |
|---|---|---|---|
| Humana | Atención por voz y chat: 62 personas con turno, 43 agentes a las 9:00 del lunes | Contacto Uno | existe |
| Humana | Retención en la llamada con oferta delimitada | Lucía y su cola, con I02 | existe desde febrero |
| Humana | Especialistas de segundo nivel (red, facturación) | G01, S03 | existe; la espera supera 4 h en picos |
| Datos | Tipificación por motivo y recontacto a 7 días | T01 | existe |
| Tecnología | CRM, tickets, omnicanal y telefonía | T09 y Julián (Contacto Uno) | existe |
| Agentes | Asistente, observador y evaluador | T03 | asistente y observador operativos; evaluador, en sombra |
| Conocimiento | Base de conocimiento con diagnóstico de red | T05 y G01 | falta una versión por central |

## Roles

El **dueño del resultado** (*outcome owner*) es una persona: Lidia Paz. Los demás son roles con una dedicación, como en el capítulo [8](https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html).

| Rol | Persona o agente | Dedicación |
|---|---|---|
| Dueña del resultado | Lidia Paz | 100 % |
| Supervisión de la cola | Mónica (Contacto Uno) | 100 % de la cola de Fibra Ejemplo |
| Planificación de turnos (WFM, *Workforce Management*) | Sergio (Contacto Uno) | 60 % |
| Calidad y auditoría | Paula (Contacto Uno) | 50 % |
| Tecnología de la plataforma | Julián (Contacto Uno) | 20 % |
| Agentes de retención | Lucía y su cola | 100 % |
| Estándares de experiencia | Paloma Ríos (T05) | 10 % |
| Productividad de atención | Elisa Navarro (G05) | 10 % |
| Datos y analítica | El analista que T01 asigna | 20 % |
| Agentes de IA | `ag-g04-asistente` (ejecutor), `ag-g04-observador`, `ag-g04-evaluador` | las 24 horas, bajo los límites de DECISIONS |

Los agentes de IA son **roles dentro del sistema, nunca sistemas**. Los gerentes funcionales siguen existiendo: Lidia es la jefa de Mónica solo en la medida del contrato, y a las personas no se las mide por el tiempo de sus llamadas sino por lo que controlan: la calidad y la resolución de lo que atienden.

## Interfaces

Una **interfaz** (*interface*) es una relación entre dos sistemas, y un **contrato de interfaz** (*interface contract*) dice qué se entrega, con qué calidad y quién responde. El capítulo [11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html) lista los cinco tipos; aquí se aplican con los ID del registro.

| Relación | Sentido | Tipo | Qué fluye | Contrato |
|---|---|---|---|---|
| R033 | de G05 | habilitación | productividad de atención | G05 entrega cada mes una lista de mejoras de proceso que no reducen la resolución |
| R046 | de T05 | habilitación | estándares de experiencia | T05 fija el estándar de satisfacción y de tono; G04 lo audita |
| **R018** | a I02 | contribución | resolución de problemas | **`CI-R018`**: todo cliente que menciona la baja pasa a la cola de retención en el mismo contacto |
| R019 | a I03 | contribución | oportunidades de expansión | lista semanal de clientes con consultas de mejora de plan, con consentimiento |
| R023 | a S03 | contribución | costos de atención | costo por caso y por caso resuelto, el día 8 hábil |

Un **acuerdo de nivel de servicio** (SLA, *Service Level Agreement*) fija la medida. En `CI-R018` el SLA es del 98 % de las menciones transferidas en el mismo contacto y respuesta de retención en menos de 60 segundos. El diagnóstico que G01 entrega a I02 en el contrato `CI-R014` (capítulo [30](https://aaramirez.github.io/telco-red-de-sistemas/30-g01-operacion-de-red.html), cuyo dueño es G01) también se publica en el CRM, de modo que el agente de G04 lo ve cuando el cliente llama por una falla y no se le vuelve a preguntar lo que la red ya sabe. No es una relación de G04 en el registro: G04 es consumidor de un dato.

## Recursos

| Recurso | Dic. 2026 | Dic. 2027 |
|---|---|---|
| Casos al mes | 50.000 | 48.500 |
| Contactos al mes | 70.000 | 56.500 |
| Clientes al inicio del mes | 100.000 | 115.376 |
| Contacto Uno (tarifa por contacto) | 210.000 (US$3,00) | 186.000 (US$3,30) |
| Tiendas y canales digitales | 90.000 | 100.000 |
| Plataforma del asistente | 0 | 26.000 |
| **Línea de atención** | **300.000** | **312.000** |
| Costo por caso | US$6,00 | US$6,43 |
| Costo por caso resuelto | US$8,45 | US$7,31 |

La cuenta de diciembre de 2027: 56.500 contactos × US$3,30 ≈ US$186.000; 186 + 100 + 26 = US$312.000. La línea habría llegado a US$330.000 con el crecimiento de clientes y sin las intervenciones; la diferencia, **US$18.000 al mes**, es un ahorro recurrente que S03 registra una sola vez y que G05 no vuelve a contar. La tarifa subió a US$3,30 en julio de 2027 por la indexación del contrato. El costo por caso resuelto baja de 8,45 a 7,31 (312.000 ÷ 42.680 casos resueltos, el 88 % de 48.500) aunque el costo por caso suba, porque más casos se resuelven. Todo es **OPEX** (*operating expenditure*, gasto operativo); la plataforma de datos y de agentes del programa de implantación se financia aparte. La capacidad liberada por el asistente no es ahorro de caja hasta que el contrato con Contacto Uno la reduzca.

## Decisiones y autonomía

La **autonomía acotada** (*bounded autonomy*) reparte las decisiones en cuatro niveles (capítulo [12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html)).

| Nivel | Qué decide | Ejemplos de G04 |
|---|---|---|
| 1 Automático | Un agente o regla, con registro | el asistente responde un caso rutinario y abre el ticket; el observador marca una mención de baja y la envía a retención |
| 2 Operativo | Una persona dentro del guion | el agente concede un ajuste pequeño de factura; la supervisora reasigna la cola |
| 3 Dueña | Lidia Paz | cambiar el guion, subir el tope de contención, cambiar un indicador del contrato con Contacto Uno |
| 4 Gobierno | D02, D03, D04 o D01 | D03: presupuesto del asistente; D04: conflicto entre productividad (G05) y resolución |

Un agente **nunca** cambia sus propios límites, no decide algo irreversible (cerrar una cuenta, devolver dinero fuera de política) ni habla de la baja sin pasar al humano. El **escalamiento** (*escalation*) tiene reglas: caso sin cierre a 48 horas, cliente que pide supervisor o queja regulatoria. Las decisiones del sistema:

| ID | Decisión |
|---|---|
| `DEC-G04-001` | Cambiar la meta de la cola de Contacto Uno, del AHT a la resolución efectiva (enero de 2027; `CR-G04 v2` la formalizó en febrero) |
| `DEC-G04-002` | El asistente atiende solo casos rutinarios y su tope es el 35 % (junio de 2027) |
| `DEC-G04-003` | Pagar el 30 % del contrato con Contacto Uno por resolución efectiva (acordado en marzo de 2027, vigente desde agosto) |

## Observabilidad

La **observabilidad** (*observability*) es poder ver el estado del sistema y actuar. El diccionario de indicadores (`OBSERVABILITY.md`):

| Indicador | Tipo | Fuente | Frecuencia | Umbral y acción |
|---|---|---|---|---|
| `KPI.G04.RESOLUCION_EFECTIVA` | resultado | CRM y telefonía | mensual | < 85 %: rojo, decisión de Lidia |
| `KPI.G04.RESOLUCION_PRIMER_CONTACTO` | adelantado | CRM | diaria | < 65 %: revisar guion del motivo |
| `KPI.G04.RECONTACTO_7D` | adelantado | CRM | diaria | > 15 %: alerta y análisis |
| `KPI.G04.COSTO_CASO_RESUELTO` | eficiencia | S03 y telefonía | mensual | > US$8,45: revisar mezcla |
| `KPI.G04.CSAT` | límite | encuesta tras el caso | semanal | < 4,0: pausar el cambio |
| `KPI.G04.CONTENCION_ASISTENTE` | capacidad | plataforma de agentes | diaria | > 35 %: pausa automática |
| `KPI.G04.NIVEL_SERVICIO` | límite | telefonía | por intervalo | < 80 % en 30 s: refuerzo de turno |

Si una fuente falla (el CRM no carga las encuestas, la telefonía no entrega audio), el tablero muestra **desconocido**, no verde. Cada alerta termina en una decisión: la alerta de recontacto la revisa Mónica en la reunión del día y la sube a Lidia si dura tres días. Por eso el tablero de la cola dejó de mostrar el tiempo de llamada y muestra los recontactos.

## Evaluación

La **evaluación** prueba que una intervención funcionó con una comparación. Un **grupo de control** (*control group*) es el grupo que no recibe la intervención. El asistente se probó en junio de 2027 durante cuatro semanas con 12.000 casos rutinarios, a la mitad por número de cliente par y a la mitad por impar, **al azar**: recontacto a 7 días del **10,4 %** con el asistente y **9,6 %** con agentes humanos; la diferencia de 0,8 pp tiene un intervalo de confianza del 95 % de **−0,3 a 1,9 pp**, es decir, sin diferencia detectable, a US$0,60 contra US$6,00 por caso. El diseño de un experimento y sus trampas están en «[Analítica de datos para el negocio](https://aaramirez.github.io/analitica-de-negocio/12-experimentos-ab.html)».

Para la cola de retención no hay grupo de control propio: se evalúa con el piloto de I02. Para la solución de raíz solo hay un antes y un después, y se dice con sus límites. Reglas de decisión fijadas antes de empezar: **escalar** si el recontacto no empeora y el CSAT no baja de 4,0; **pivotar** si el mal resuelto pasa de 12 %; **detener** si hay un incidente de datos.

> **Laboratorio interactivo: El autoservicio**
>
> Sube la contención del asistente y mira el costo del mes, los casos mal resueltos y el ingreso perdido por las bajas. Mueve el deslizador hasta el 35 % y después hasta el 60 %: el gasto deja de bajar y el costo total, con el ingreso perdido, sube. Compara los tres escenarios de partida.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/33-g04-atencion-al-cliente.html#33-lab-2

## Aprendizaje y gobierno

Aprender es cambiar algo, no archivar un informe. En 2027 G04 registró estos aprendizajes (`LEARNING.md`):

| ID | Aprendizaje | Cambio |
|---|---|---|
| `APR-G04-001` | Medir el AHT hacía cerrar rápido y volver más | el tablero de la cola dejó de mostrar el AHT (enero) |
| `APR-G04-002` | Pagar por contacto premia que el cliente vuelva | el 30 % del pago a Contacto Uno depende de la resolución (vigente desde agosto) |
| `APR-G04-003` | El asistente falla fuera de lo rutinario | tope del 35 % y pausa automática |

Esos aprendizajes se comparten con **T08** y con **T05**. El **gobierno** (`GOVERNANCE.md`) es versionado: `CR-G04 v1` (enero de 2027) fijaba la meta de AHT; en enero mismo `DEC-G04-001` decidió cambiarla, y `v2` (febrero) formalizó la resolución efectiva y agregó los límites. El sistema se revisa cada trimestre con D05: la pregunta abierta es si G04 y T05 deben fusionarse, y la respuesta es hoy que no, porque sus resultados se pueden medir por separado. Al llegar a la meta, G04 no desaparece: pasa a modo mantenimiento.

## Cómo se implementa, paso a paso

El método de **ocho etapas** (capítulo [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html)) para G04, con quién, cuánto y qué cierra cada una.

| Etapa | Qué se hace | Quién | Cuánto | Criterio que cierra |
|---|---|---|---|---|
| 1 Definir | Nombrar a la dueña, la línea base del 71 % y el contrato | Alberto Lugo, Lidia Paz, Alicia Ferrán | 4 semanas | contrato firmado con límites |
| 2 Modelar | Tipificar 50.000 casos, modelo causal y costo de un caso no resuelto | Analista de T01, Lidia, Mónica | 6 semanas | causas con evidencia |
| 3 Diseñar | Cuatro intervenciones, contrato con Contacto Uno y `CI-R018` | Lidia, Julián, Emilio Duarte | 13 semanas | modelo operativo aprobado |
| 4 Instrumentar | Resolución efectiva y recontacto sin intervención manual; agente observador | Lorenzo Gil, Iván Carrasco | 9 semanas | tablero con datos conciliados |
| 5 Implementar | Cola de retención, asistente en sombra, nuevo guion | Lidia, Mónica, Julián | 24 semanas | piloto con reversión |
| 6 Validar | Prueba aleatoria del asistente, límites y tope de contención | Evaluador, equipo de evaluación de T01 | 6 semanas | evidencia y decisión |
| 7 Operar | Cadencia y 90 % sostenido tres meses | Lidia | 3 meses | desempeño bajo control |
| 8 Evolucionar | Subir el tope, versionar el modelo y revisar con D05 | Lidia, Iván Carrasco, Silvana Ocampo | anual | mejoras versionadas |

**Estado en diciembre de 2027:** G04 cerró la etapa 6 (efectivo). La resolución efectiva es del **88 %**, la satisfacción es de 4,1, el asistente contiene el 22 % y las bajas por atención son unas 61 (48.500 × 12 % × 1,76 % × 0,6), por debajo de su meta interna de unas 69 para ese mes (60 por 100.000 clientes ajustado a 115.376). En julio, en cambio, las bajas por atención fueron 79 contra una meta de 63 (49.700 × 15 % × 1,76 % × 0,6). Falta la etapa 7: sostener el 90 % tres meses, porque a diciembre todavía hay 2 pp de diferencia.

> **Laboratorio interactivo: La lista de implantación de G04**
>
> Marca los pasos cumplidos y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Empieza con «Diciembre de 2027» y desmarca un paso de la etapa 5 para ver que la etapa 6 deja de contar.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/33-g04-atencion-al-cliente.html#33-lab-3

## La tecnología que lo sostiene

Dónde vive cada pieza, con ejemplos del mercado, «a diciembre de 2026» y nunca como recomendación:

- **CRM y tickets:** el historial del cliente y de cada caso (por ejemplo Salesforce, Microsoft Dynamics 365 y HubSpot para CRM; ServiceNow y Jira Service Management para tickets).
- **Omnicanal y telefonía:** voz, WhatsApp y web en una sola bandeja; la plataforma de Contacto Uno entrega el audio y el tiempo de cada contacto.
- **Encuestas:** la satisfacción tras el caso, enlazada al caso.
- **BSS y OSS:** el **BSS** (*Business Support Systems*) da el plan, la factura y las órdenes; el **OSS** (*Operations Support Systems*) y el **NMS** (*Network Management System*) dan el diagnóstico de red que ve el agente (de G01).
- **Plataforma de datos y BI:** la resolución efectiva y el recontacto se calculan con una plataforma de datos (por ejemplo dbt, PostgreSQL) y se ven en un tablero de **BI** (*Business Intelligence*, inteligencia de negocios; por ejemplo Metabase o Power BI).
- **Plataforma de agentes:** el asistente se construye con un marco de agentes (por ejemplo LangGraph o Strands Agents), con registro de cada llamada y los permisos mínimos.
- **Registro de sistemas (ESM):** donde viven `CR-G04`, los indicadores y las decisiones; el capítulo [55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html) es el dueño de la lista.

## Traspaso

**Decisiones tomadas:** `DEC-G04-001`, `DEC-G04-002` y `DEC-G04-003` (sección de decisiones).

**Pendientes:**

- Sostener el 90 % de resolución efectiva tres meses seguidos (la etapa 7).
- Decidir si el tope de contención del asistente sube del 35 %; hoy la evidencia no lo apoya.
- Una versión de la base de conocimiento con el diagnóstico de red por cada central.
- Extender al resto del contrato con Contacto Uno el pago por resolución, que hoy cubre el 30 %.

**Supuestos:** el 1,76 % de bajas por caso no resuelto se mantiene; el cliente no distingue entre el asistente y un agente si el resultado es bueno; los datos de encuestas son representativos.

**Solicitudes a otros sistemas:** a G01, el diagnóstico de red en cada contacto (R014, que es de G01); a G05, la mejora de procesos sin bajar la resolución (R033); a T05, el estándar de satisfacción de 4,2 (R046); a T08, que recoja los aprendizajes `APR-G04-001` a `003` (G04 no tiene un contrato de interfaz propio con T08: se pide aquí).

**El expediente para descargar:** este capítulo se descarga en Markdown con el enlace «Descargar en Markdown» de la página, y sirve de plantilla para otro operador. Recuerda que el modelo es una propuesta de este caso y no una norma; las cifras son ilustrativas.

La idea clave: **G04 se mide por los clientes cuyo problema no vuelve, no por los casos que cierra.**

### Pruébate

- **¿Por qué el costo por caso resuelto (US$8,45) es mayor que el costo por caso cerrado (US$6,00) en diciembre de 2026?**
  Respuesta: Porque 14.500 de los 50.000 casos vuelven por lo mismo: solo 35.500 se resolvieron, y los US$300.000 se reparten entre menos casos útiles (300.000 ÷ 35.500).
- **¿Qué pasa si la meta es bajar el AHT de 320 a 240 segundos?**
  Respuesta: El costo por caso baja, pero la resolución efectiva cae, aumentan los contactos y las bajas por atención, y el costo por caso resuelto sube. Es la ley de Goodhart aplicada a la atención.
- **¿Por qué el asistente tiene un tope del 35 % de los casos?**
  Respuesta: Porque ese es el porcentaje de casos rutinarios. Más allá entra en casos complejos y los resuelve mal: el gasto ya no baja y el ingreso perdido por las bajas sube.
- **¿Qué dice el contrato `CI-R018`?**
  Respuesta: Que todo cliente que menciona la baja pasa a la cola de retención en el mismo contacto, de G04 a I02, con el SLA del 98 % y respuesta en menos de 60 segundos.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Cuántos agentes exige el nivel de servicio 80/30 con 300 llamadas por hora y 320 segundos por llamada (26,7 erlangs de carga), según la fórmula de Erlang C?
   Pista: busca «Erlang C calculator service level».
2. ¿Cómo se pronostica el volumen de llamadas por intervalos de media hora, con su estacionalidad semanal, para armar los turnos?
   Pista: busca «call volume forecasting contact center intervals».
3. ¿Qué son el análisis de los «cinco porqués» y el diagrama de Ishikawa para encontrar la causa raíz de un problema repetido?
   Pista: busca «5 whys root cause analysis».
4. ¿Qué diferencia hay entre CSAT, NPS y CES como medidas de satisfacción?
   Pista: busca «CSAT NPS CES differences».

### Para saber más

- [Ley de Goodhart (Wikipedia)](https://en.wikipedia.org/wiki/Goodhart%27s_law) · artículo
- [Resolución en la primera llamada (Wikipedia)](https://en.wikipedia.org/wiki/First_call_resolution) · artículo
- [Agentes de IA para operadores](https://aaramirez.github.io/agentes-de-ia-para-operadores/) · curso
- [Gestión por resultados con IA: el contrato de resultados](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html) · capítulo
