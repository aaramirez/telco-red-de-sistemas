---
titulo: "Personas, capacidades y roles: la doble estructura"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 08 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Personas, capacidades y roles: la doble estructura

*Carlos Medina es ingeniero de red. Su jefe de oficio es Víctor Montoya, pero desde enero de 2027 dedica el 30 % de su tiempo a retención, donde manda otra persona. Este capítulo explica cómo se organiza una empresa donde las personas pertenecen a una comunidad profesional y, a la vez, contribuyen a sistemas de valor: el rol como contrato de ocho campos, los cuatro tipos de dueño, la dedicación que no pasa del 100 % y los agentes de IA como roles con dueño humano. Harás dos laboratorios y una práctica en la terminal.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

**Caso de estudio ficticio.** Fibra Ejemplo y sus personas son inventadas para enseñar. **Carlos Medina** es ingeniero de red en el equipo de **Víctor Montoya** (G01, Operación de Red). En diciembre de 2026 le llegan dos mensajes el mismo día. Uno de Víctor: «Necesito tu turno de guardia el jueves». Otro de **Renata Silva**, dueña de retención (I02): «Necesito que el jueves revises la lista de clientes con tres fallas». Los dos tienen razón y los dos dependen de él. En una empresa que solo tiene organigrama, Carlos resolvería el choque llamando a su jefe, y el jefe decidiría por costumbre. En el modelo del caso, el choque estaba previsto: Carlos pertenece a la **comunidad** de ingeniería de red y dedica **el 30 % de su tiempo a I02, con una ventana protegida**. Este capítulo muestra cómo se organiza eso. Es una propuesta del caso, no una norma; se apoya en antecedentes como la gestión matricial (*matrix management*), los «capítulos» y «gremios» del modelo de Spotify (Kniberg e Ivarsson, 2012), las comunidades de práctica de Etienne Wenger y los *Team Topologies* de Skelton y Pais (2019).

## Dos estructuras a la vez: comunidades profesionales y sistemas de valor

Una empresa necesita dos cosas que se piden distintas. Necesita **oficio**: gente que sabe de redes ópticas, de datos, de atención o de finanzas, con estándares, formación y carrera. Y necesita **resultado**: que la retención baje, que la instalación llegue a tiempo. Una sola estructura no da las dos, y el organigrama clásico solo da la primera.

Por eso el modelo mantiene **dos estructuras**:

- La **comunidad profesional** (*community of practice*, o *chapter*) agrupa personas del mismo oficio. Su jefe contrata, forma, evalúa el oficio, fija estándares y reparte el presupuesto de su área. Es la jerarquía que ya existe, y sigue (capítulo [7](https://aaramirez.github.io/telco-red-de-sistemas/07-el-sistema-orientado-a-resultados.html)).
- El **sistema de valor** (*value system*) agrupa los roles que producen un resultado, vengan de la comunidad que vengan. Su dueño fija prioridades y responde por lo logrado.

Una persona pertenece a **una** comunidad y contribuye a **uno o varios** sistemas. No hay mezcla: el oficio y la carrera se cuidan en la comunidad; el resultado y las prioridades, en el sistema.

*Diagrama: **La doble estructura.** En filas, cuatro comunidades profesionales (ingeniería de red, datos y analítica, atención y experiencia, finanzas); en columnas, cuatro sistemas (G01 operación de red, I02 retención, T01 datos, G04 atención). Cada punto verde es una persona o un agente que contribuye. El oficio se cuida a lo largo de la fila; el resultado, a lo largo de la columna.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html#08-diagrama-1))

¿Por qué no basta con una sola? Si solo existe la comunidad, cada área optimiza lo suyo y el resultado que cruza áreas no tiene a nadie: es lo que ocurrió con las fallas recurrentes antes de 2027, que red cerraba como tickets y atención como quejas, y retención veía como bajas sin causa. Si solo existen los sistemas, el oficio se dispersa: cada sistema contrata a su propio ingeniero, los estándares se multiplican y la carrera de cada persona depende de un proyecto. La doble estructura conserva lo bueno de cada una, y su costo es que cada persona tiene que entender qué le pide cada lado. Por eso la primera conversación de una persona con su comunidad y con su sistema es sobre el contrato del rol, no sobre las tareas.

El diseño tiene un riesgo conocido: la **matriz** (*matrix*) mal hecha, con dos jefes que se pisan y personas con el doble de reuniones. Para evitarlo hay tres reglas, que los apartados siguientes desarrollan: cada jefe decide **cosas distintas**, el rol es un **contrato** escrito, y la dedicación **suma 100 %** con alguien que decide los conflictos.

## Carlos y sus dos jefes: quién decide qué

Carlos Medina tiene dos jefes, pero cada uno decide algo diferente:

| Decide | Víctor Montoya (comunidad y G01) | Renata Silva (I02) |
|---|---|---|
| Cómo se hace el oficio (estándares, herramientas) | Sí | No |
| Contratación, formación y evaluación del oficio | Sí | Aporta su opinión |
| Qué trabajo del 30 % de I02 es prioritario | No | Sí |
| Qué tarea de G01 se pospone | Sí | No |
| El resultado de I02 | No | Sí |
| El turno de guardia | Sí | No |

El mecanismo es sencillo. El 30 % de Carlos para I02 tiene una **ventana protegida**: los martes y jueves de 8:00 a 14:00, durante los cuales G01 no le asigna tareas. Renata decide en qué usarlo. Si ella necesita más, no se lo pide a Carlos: lo plantea a **D03**, que mira la capacidad de las personas y los equipos, y si hay choque de prioridades entre sistemas, a **D04**, que las ordena. El primer dato práctico: el tiempo de Carlos está **planificado**, no es una discusión semanal.

*Diagrama: **Carlos con dos jefes.** Arriba, Víctor Montoya (oficio) y Renata Silva (resultado de I02) apuntan a Carlos Medina. Abajo, la barra de su tiempo en la planificación de enero de 2027: 10 % comunidad, 60 % operación de red (G01) y 30 % retención (I02), con la ventana protegida los martes y jueves de 8:00 a 14:00. Si hay conflicto de prioridades decide D04; si es de capacidad, D03.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html#08-diagrama-2))

Esto no es teoría. El 30 % de Carlos se ve en el expediente de I02: el sistema de retención recibe 2,10 equivalentes de tiempo completo (**FTE**, *full-time equivalent*) repartidos entre seis comunidades (red 30 %, automatización 30 %, precios 25 %, experiencia 50 %, cobranza 25 %, datos e **IA**, *inteligencia artificial*, 50 %) y un **núcleo** de cinco roles propios: la dueña, el analista, el diseñador de intervenciones, el coordinador y el evaluador. La mayoría de las personas que trabajan en I02 son de otra comunidad.

> **Laboratorio interactivo: La matriz de dedicación**
>
> Cinco personas de Fibra Ejemplo repartidas entre su comunidad y cinco sistemas (G01, G02, I02, T05 y G04), con el plan de enero de 2027. Elige una persona y mueve su dedicación: la barra sube y baja, y la línea del 100 % no se puede pasar. Prueba «Sobrecarga de Carlos», que le suma 20 puntos de I02 sin quitarle nada, y mira cómo queda el equipo. Fíjate en qué pasa con los equivalentes de tiempo completo de I02 cuando una persona se sobrecarga.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html#08-lab-1

## El rol como contrato: propósito, contribución, capacidades, autoridad, interfaces, recursos, límites y evaluación

Un **rol** (*role*) no es un cargo ni una descripción de funciones. Es un **contrato** entre una persona (o un agente) y el sistema al que sirve. En el modelo tiene ocho campos, y un rol al que le falta alguno es una promesa vaga.

1. **Propósito** (*purpose*): para qué existe el rol. «Entender qué vive el cliente que quiere irse y por qué».
2. **Contribución** (*contribution*): qué entrega. «Un informe mensual de la experiencia del cliente por causa de baja».
3. **Capacidades** (*capabilities*): qué necesita saber hacer. «Estadística, consultas a bases de datos (SQL, *Structured Query Language*) y datos de clientes».
4. **Autoridad** (*authority*): qué puede decidir solo. «Proponer cambios al guion y al aviso; no ofrecer descuentos».
5. **Interfaces** (*interfaces*): con quién se coordina y bajo qué contrato. «Los datos, de T05 y G04; el informe, al diseñador y a la dueña».
6. **Recursos** (*resources*): con qué cuenta. «El 50 % de Natalia Ferrer, analista de T05, y acceso a la plataforma de datos».
7. **Límites** (*limits*): qué no puede hacer. «Usar datos sensibles; tomar decisiones irreversibles».
8. **Evaluación** (*evaluation*): cómo se sabe que lo hace bien. «Propuestas que el diseñador adopta y bajas que evitan».

*Diagrama: **El rol como contrato.** Ocho campos, ilustrados con el rol de analista de experiencia en I02, que desempeña Natalia Ferrer al 50 %: propósito, contribución, capacidades, autoridad, interfaces, recursos, límites y evaluación. Un rol con los ocho campos escritos puede ser asumido por una persona o, parcialmente, por un agente; sin ellos, es una promesa.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html#08-diagrama-3))

Un rol bien escrito permite tres cosas. Contratar o asignar a alguien sin preguntar «¿y qué hago?». Evaluar sin discutir qué se esperaba. Y reemplazar a la persona, o parte de su trabajo por un agente, sin perder el hilo. Los límites y la evaluación son los campos que más se olvidan y los que más ayudan.

### Capacidades: lo que la empresa sabe hacer, separado de quién lo hace

Una **capacidad** (*capability*) es algo que la organización sabe hacer de forma repetible, sin importar quién lo haga ese día: diagnosticar fallas de la red óptica, analizar datos de clientes, diseñar una oferta, operar una plataforma de agentes. Se distingue del cargo porque una capacidad la sostienen **varias personas y herramientas**, y se distingue del sistema porque **no tiene un resultado de negocio propio** (capítulo [6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html)).

Para el diseño, la capacidad tiene tres usos. Primero, es la **unidad de dotación**: cuando I02 pide «30 % de red», pide una capacidad, no a Carlos; si Carlos se enferma, otra persona de la misma comunidad la cubre. Segundo, es la **unidad de formación**: la comunidad de red mantiene a varias personas capaces de diagnosticar, y no solo a la más experta. Tercero, es la **unidad de medición de riesgo**: si una capacidad la tiene una sola persona, hay una dependencia crítica (la prueba de resiliencia del capítulo [5](https://aaramirez.github.io/telco-red-de-sistemas/05-que-es-un-sistema.html)).

El mapa de Fibra Ejemplo registra qué sistemas necesitan cada capacidad y con cuánta dedicación. Así, cuando alguien propone un sistema nuevo, la primera pregunta es de capacidad y no de organigrama: ¿tenemos gente que sepa hacer esto, y con qué tiempo? Es lo que hace D03 cuando arbitra la capacidad.

Un ejemplo breve. En febrero de 2027 el piloto pide análisis de causa de las 62 zonas con tres o más fallas. La capacidad «analizar datos de clientes» la sostienen Lorenzo Gil y su equipo: Victoria Solís está al 100 % en I02, y Natalia Ferrer, analista de experiencia de T05, dedica a I02 el 50 % de su tiempo. Si el piloto pidiera dos analistas más a tiempo completo, D03 mostraría que el 100 % de la comunidad de datos ya está asignado y tendría que decidir entre contratar, reordenar sistemas (con D04) o recortar el alcance. Eso no pasa por la jerarquía de Lorenzo ni por la de Renata: pasa por las dos reglas de dedicación del siguiente apartado.

## Dueño del resultado, de la capacidad, del dato y de la decisión

Un sistema tiene muchos dueños, y cada uno responde por algo diferente. Confundirlos es la causa de la mayoría de las discusiones sobre «quién es el responsable».

- El **dueño del resultado** (*outcome owner*) responde por lo que el sistema logra: Renata Silva, por el **churn** (*churn rate*, la tasa de bajas) de I02.
- El **dueño de la capacidad** (*capability owner*) responde por lo que la organización sabe hacer y presta: Víctor Montoya, por el diagnóstico de fallas.
- El **dueño del dato** (*data owner*) responde por una fuente de información y su calidad: Lorenzo Gil, por la baja con su causa en el registro.
- El **dueño de la decisión** (*decision owner*) responde por una decisión concreta, según el nivel de autonomía: el operador, por ofrecer el descuento dentro del tope.

Una persona puede ser dueña de varias cosas, pero **una misma cosa no puede tener dos dueños**. Y un agente de IA nunca es dueño de nada: ejecuta, propone, pero responde su dueño humano. Cuando una pregunta no tiene un dueño humano claro («¿quién arregla el dato de baja?»), esa pregunta es el hallazgo.

*Diagrama: **Los cuatro dueños.** Del resultado (Renata Silva, el churn), de la capacidad (Víctor Montoya, el diagnóstico de fallas), del dato (Lorenzo Gil, la baja con su causa) y de la decisión (el operador, el descuento dentro del tope). Un agente no figura en la lista: no es dueño de nada.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html#08-diagrama-4))

## La dedicación no pasa del 100 %: quién decide cuando hay conflicto

La regla más simple y la más violada: **la suma de lo que una persona dedica a todas sus comunidades y sistemas no pasa del 100 %**. Cuando se rompe, alguien trabaja de noche, algún sistema recibe menos de lo prometido y nadie lo ve en el tablero.

Para que no pase se registra la dedicación de cada persona, con valores que suman 100 %, y se tienen dos árbitros. **D03** (Asignación de Recursos) decide los conflictos de **capacidad**: «¿hay personas suficientes?». **D04** (Coordinación y Resolución de Conflictos) decide los de **prioridad**: «¿qué va primero?». La dedicación se revisa en el comité mensual y cada vez que cambia el plan.

| Persona | Comunidad | G01 | G02 | I02 | T05 | G04 | Total |
|---|---|---|---|---|---|---|---|
| Carlos Medina (red) | 10 | 60 | 0 | 30 | 0 | 0 | 100 |
| Noelia (red) | 10 | 20 | 70 | 0 | 0 | 0 | 100 |
| Rodrigo (red) | 0 | 100 | 0 | 0 | 0 | 0 | 100 |
| Natalia Ferrer (experiencia) | 0 | 0 | 0 | 50 | 50 | 0 | 100 |
| Mónica (atención) | 0 | 0 | 0 | 25 | 0 | 75 | 100 |
| **I02, en FTE** |  |  |  | **1,05** |  |  |  |

Es un extracto de cinco personas del plan de enero de 2027. Noelia y Rodrigo son también ingenieros de red: Noelia reparte su tiempo entre G01 y G02 (Mantenimiento), y Rodrigo hace los turnos de 12 horas de G01 y no trabaja para I02. Natalia Ferrer es analista de experiencia: reparte su tiempo por mitades entre I02 (donde es la especialista en experiencia del expediente) y T05, Experiencia del Cliente. Mónica es supervisora en Contacto Uno, el proveedor de atención: no pertenece a una comunidad de la empresa y su tiempo lo contrata G04; por eso el capítulo 23 no la cuenta entre las personas prestadas de la empresa, sino dentro del contrato de atención (`CI-R018`). Las 1,05 FTE de I02 de la última fila son solo de estas cinco personas; el equipo completo de I02 está en el capítulo 23, donde Victoria Solís está al 100 % como analista del núcleo.

### Práctica (en la terminal): Sumar la dedicación de cada persona y avisar si pasa del 100 %

Vas a escribir un script corto de Python (solo la biblioteca estándar, sin instalar nada) que suma la dedicación de cada persona, avisa si pasa del 100 % y calcula los FTE de I02. Necesitas Python 3. Guarda este script como `dedicacion.py`:

```
# Dedicación de cinco personas (porcentaje de su tiempo): comunidad, G01, G02, I02, T05, G04
columnas = ["comunidad", "G01", "G02", "I02", "T05", "G04"]
plan = {
    "Carlos Medina": [10, 60, 0, 30, 0, 0],
    "Noelia":        [10, 20, 70, 0, 0, 0],
    "Rodrigo":       [0, 100, 0, 0, 0, 0],
    "Natalia Ferrer": [0, 0, 0, 50, 50, 0],
    "Mónica":        [0, 0, 0, 25, 0, 75],
}

for nombre, fila in plan.items():
    total = sum(fila)
    marca = "SOBRECARGA" if total > 100 else "ok"
    print(f"{nombre:14} total {total:3} %  {marca}")

fte_i02 = sum(fila[3] for fila in plan.values()) / 100
print(f"\nDedicación a I02 de estas cinco personas: {fte_i02:.2f} FTE".replace(".", ","))

# Prueba: Carlos recibe 20 puntos más de I02 sin quitarle nada a otro lado
plan["Carlos Medina"][3] += 20
print("\nCarlos con 20 puntos más para I02:", sum(plan["Carlos Medina"]), "%")
```

Después ejecútalo:

```
# Windows
python dedicacion.py

# macOS y Linux
python3 dedicacion.py
```

1. Debe mostrar a las cinco personas con 100 % y `ok`, y una dedicación a I02 de 1,05 FTE.
2. En la última línea se le suman 20 puntos de I02 a Carlos sin quitarle nada: el total de Carlos debe imprimir 120 %. Esa es una sobrecarga.
3. Repite la prueba después de quitarle 20 puntos a G01 de Carlos (pon `plan["Carlos Medina"][1] -= 20`) y mira qué pasa con el total.

**Qué observar:** el script no decide quién pierde tiempo cuando alguien se pasa; solo lo muestra. Esa decisión es de D04 (prioridades) y D03 (capacidad), y por eso tiene dos árbitros. Sin una regla de suma, la sobrecarga se ve tarde, cuando un entregable falla.

## Los agentes de IA como roles digitales: observador, predictor, analista causal, diseñador, ejecutor, evaluador y aprendizaje

Un **agente de IA** (*AI agent*) es un programa que usa un modelo de lenguaje o de predicción y herramientas para actuar hacia un objetivo. En este modelo no es una persona ni un sistema: es un **rol digital** dentro de un sistema, con el mismo contrato de ocho campos y un **dueño humano** que responde por él. El capítulo [6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html) lo explica desde la prueba de los cinco rasgos.

Un sistema como I02 tiene hasta siete roles de agente, uno por cada paso del ciclo (el paso «observar» se reparte entre dos roles: el que vigila y el que predice). Los nombres siguen el patrón `ag-<id del sistema>-<rol>`, sin tildes:

| Agente | Qué hace | Paso del ciclo | Dueño humano |
|---|---|---|---|
| `ag-i02-observador` | Vigila el tablero y las alertas | Observar | Coordinador |
| `ag-i02-predictor` | Calcula el riesgo de cada cliente | Observar | Analista |
| `ag-i02-analista-causal` | Explica el exceso por causa | Diagnosticar | Analista |
| `ag-i02-disenador` | Propone la intervención | Decidir | Diseñador |
| `ag-i02-ejecutor` | Lanza la acción acotada | Intervenir | Coordinador |
| `ag-i02-evaluador` | Compara con el control | Evaluar | Evaluador |
| `ag-i02-aprendizaje` | Propone cambios al umbral o al guion | Aprender | Dueña |

Cada agente pasa por tres etapas, **en orden y con su propio registro**. En **modo sombra** (*shadow mode*) calcula y deja constancia, pero no actúa; su resultado se compara con lo que pasó. En **recomendación con aprobación** propone y una persona acepta o rechaza. Solo después ejecuta, y únicamente **acciones acotadas**: dentro de los topes del nivel de autonomía, sin tocar lo irreversible. Y un agente nunca modifica sus propios límites ni decide quién lo supervisa. El capítulo [12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html) detalla los niveles.

*Diagrama: **Los siete roles de agente de I02.** Cada uno con su nombre (`ag-i02-observador`, `-predictor`, `-analista-causal`, `-disenador`, `-ejecutor`, `-evaluador` y `-aprendizaje`), su paso del ciclo y su dueño humano. Abajo, las tres etapas por las que pasa todo agente: modo sombra, recomendación con aprobación y ejecución acotada.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html#08-diagrama-5))

> **Laboratorio interactivo: Un equipo de personas y agentes**
>
> Ocho decisiones de retención (marcar riesgo, avisar a una zona, ofrecer el descuento del 20 %, cambiar el umbral, ampliar el piloto, medir contra el control, pedir diagnóstico y proponer una causa nueva) y doce roles: cinco de persona y siete de agente. Activa los que quieras y mira cuáles decisiones quedan con dueño humano, cuáles solo con agente y cuáles sin nadie. Prueba primero «Solo agentes» y después «Equipo mixto».
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html#08-lab-2

## Lo que no se hace: vigilancia invasiva, metas de volumen de actividad y agentes sin dueño humano

El modelo tiene tres prohibiciones, escritas porque son las que más tentación tienen y más daño hacen.

1. **Vigilancia invasiva** (*invasive surveillance*). La dedicación sirve para planificar la capacidad, no para espiar. No se miden teclas ni capturas de pantalla ni tiempos por tarea de una persona. Se mide el resultado del sistema y la carga del equipo. Medir a las personas de cerca, además de injusto, destruye la confianza que necesita el **ciclo cerrado** (*closed loop*: medir, decidir, intervenir y aprender una y otra vez).
2. **Metas de volumen de actividad** (*activity-volume targets*). Llamadas por hora, tickets cerrados por día o visitas por técnico premian trabajar, no lograr. Si un indicador se vuelve la meta de una persona, se corrompe (ley de Goodhart, capítulo [6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html)). Las metas son resultados, con límites que protegen al cliente.
3. **Agentes sin dueño humano** (*agents without a human owner*). Un agente sin persona que responda es un sistema que nadie gobierna. Cada agente tiene un dueño, un registro de lo que hace y un límite de autonomía que él no puede cambiar.

> **En Fibra Ejemplo.** En marzo de 2027, un gerente propone medir a los operadores de retención por llamadas por hora. En el comité de resultados, Renata Silva muestra dos datos del piloto: los operadores con más llamadas eran los que menos clientes retenían, y la llamada que retuvo al cliente dura el doble que la que lo perdió. La propuesta se descarta y la meta de los operadores queda en clientes que siguen activos a 90 días, con un límite que protege al cliente: no se puede dificultar la baja. Quien no esté de acuerdo con la meta puede pedir cambiarla en el siguiente comité. La historia es ficticia.

> **En la práctica.** La dedicación y los roles viven en el registro de personas y capacidades que el comité mantiene (el capítulo 55 del caso y el sistema D03). A diciembre de 2026, y solo como ejemplos del mercado, los directorios de personas se llevan en un sistema de talento como Workday o BambooHR, los catálogos de equipos y dueños en Backstage, y la planificación de capacidad en herramientas como Jira o Asana. El software de la empresa no decide la dedicación: la propone la persona, la aprueba su jefe de comunidad y la dueña del sistema, y la arbitran D03 y D04. En la biblioteca, [«Equipos de alto desempeño»](https://aaramirez.github.io/equipos-de-alto-desempeno/temario.html) trata cómo se arma un equipo así y [«Adopción de IA»](https://aaramirez.github.io/adopcion-de-ia/), cómo se introducen los agentes sin romper la confianza.

La idea clave: **Las personas pertenecen a una comunidad profesional y contribuyen a sistemas de valor; los agentes son roles con dueño.**

### Pruébate

- **¿Qué decide el jefe de la comunidad y qué decide la dueña del sistema, en el caso de Carlos Medina?**
  Respuesta: El jefe de la comunidad (Víctor Montoya) decide el oficio, la formación, la evaluación del oficio, el turno de guardia y qué tarea de G01 se pospone. La dueña de I02 (Renata Silva) decide qué trabajo del 30 % es prioritario y responde por el resultado.
- **¿Para qué sirve la ventana protegida del 30 % de Carlos?**
  Respuesta: Para que el tiempo de I02 no se pierda cuando G01 se llena de tareas: son los martes y jueves de 8:00 a 14:00, sin asignaciones de G01.
- **¿Cuáles son los ocho campos de un rol?**
  Respuesta: Propósito, contribución, capacidades, autoridad, interfaces, recursos, límites y evaluación.
- **¿En qué se diferencian el dueño del resultado, el de la capacidad, el del dato y el de la decisión?**
  Respuesta: Cada uno responde por algo distinto: lo que se logra, lo que se sabe hacer, la fuente de información y una decisión concreta. Un agente nunca es dueño de nada.
- **Si Carlos suma 20 puntos más de I02 sin quitarle nada a otro lado, ¿qué pasa y quién decide?**
  Respuesta: Pasa a 120 %, una sobrecarga. Decide D04 qué sistema pierde tiempo (prioridad) y D03 si hay capacidad suficiente.
- **¿Por qué un agente de IA pasa por modo sombra antes de actuar?**
  Respuesta: Para comparar lo que habría hecho con lo que pasó, sin riesgo para el cliente, y solo después recomendar con aprobación y por último ejecutar acciones acotadas.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es una comunidad de práctica según Etienne Wenger y en qué se parece al «capítulo» de Spotify?
   Pista: busca «communities of practice Wenger».
2. ¿Qué dice *Team Topologies* sobre equipos alineados al flujo y equipos de plataforma?
   Pista: busca «team topologies stream-aligned platform team».
3. ¿Qué es una matriz RACI (quién ejecuta, responde, es consultado e informado) y qué problema intenta resolver?
   Pista: busca «RACI matrix responsible accountable».
4. ¿Qué es el modelo de roles RAPID (recomendar, estar de acuerdo, decidir, ejecutar y dar insumos) y en qué se diferencia de RACI?
   Pista: busca «RAPID decision model Bain».
5. ¿Qué es la ley de Conway y qué relación tiene con la estructura de los equipos?
   Pista: busca «Conway's law».

### Para saber más

- [Team Topologies](https://teamtopologies.com/) · sitio del libro de Skelton y Pais
- [Spotify Engineering Culture (PDF de Kniberg e Ivarsson)](https://blog.crisp.se/wp-content/uploads/2012/11/SpotifyScaling.pdf) · documento
- [Wenger-Trayner: comunidades de práctica](https://www.wenger-trayner.com/) · sitio
- [Gestión matricial (Wikipedia)](https://en.wikipedia.org/wiki/Matrix_management) · artículo
