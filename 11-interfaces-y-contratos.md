---
titulo: "Interfaces y contratos entre sistemas: los cinco tipos de relación"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 11 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Interfaces y contratos entre sistemas: los cinco tipos de relación

*El lunes 8 de marzo de 2027, a las 6:10, una tarjeta de la central Norte empieza a fallar. Víctor Montoya, dueño de la operación de red, la repara antes del mediodía. Pero a Renata Silva, dueña de la retención, lo que le importa es otra cosa: saber cuáles de sus clientes llevan tres fallas en un mes y están por irse. Entre los dos sistemas hay una relación, y de cómo esté escrita depende si esa información llega a tiempo. Este capítulo explica los cinco tipos de relación del mapa de 35 sistemas y cómo se convierte una en contrato. Harás dos laboratorios y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El lunes 8 de marzo de 2027, a las 6:10, una tarjeta de la central Norte de **Fibra Ejemplo** (el operador ficticio de fibra óptica (FTTH, *Fiber To The Home*, fibra hasta el hogar) de este caso, con unos 100.000 clientes; la historia y sus cifras son **ilustrativas**) empieza a fallar. **Víctor Montoya**, el dueño de la operación de red (el sistema **G01**), la repara antes del mediodía. Para él, el trabajo está hecho: la red volvió. Pero **Renata Silva**, dueña de la retención de clientes (el sistema **I02**), necesita otra cosa: saber cuáles de sus clientes ya sufrieron tres fallas en treinta días, porque son los que más se dan de baja.

Esa información está en la red, no en retención. Para que llegue a tiempo, entre los dos sistemas tiene que haber algo más que buena voluntad: una relación escrita, con dueños, plazos y calidad. Eso es una **interfaz** (*interface*): el punto donde un sistema entrega algo a otro. Y su versión escrita es el **contrato de interfaz** (*interface contract*).

Este capítulo explica cómo se conectan los sistemas del caso. **Una propuesta, no una norma:** los cinco tipos de relación y los campos del contrato son la convención que propone este caso; no los exige ningún estándar. La idea de acordar un servicio con su dueño y su medida tiene antecedentes públicos (los acuerdos de nivel de servicio, o [SLA](https://en.wikipedia.org/wiki/Service-level_agreement) (*Service Level Agreement*), y los objetivos de nivel de servicio (SLO, *Service Level Objective*) de la [ingeniería de confiabilidad](https://sre.google/sre-book/service-level-objectives/)), y esa lógica se aplica aquí entre áreas de una misma empresa. Cada sistema tiene una ficha con una sección de interfaces, que se explicó en el [capítulo 9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html), y el mapa completo, con sus 77 relaciones, se recorre en el [capítulo 16](https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html).

## Cinco tipos de relación y qué fluye por cada uno

Una ciudad también tiene redes distintas que se cruzan: calles, tuberías, cables, correo. No fluye lo mismo por todas, y confundirlas lleva a errores. En el mapa de Fibra Ejemplo, cada una de las **77 relaciones** entre los 35 sistemas es de uno de cinco tipos, según lo que fluye.

| Tipo | Qué fluye | Cuántas | Ejemplo | Color en las figuras |
|---|---|---|---|---|
| **Financiera** | Dinero: ingresos que suman, gastos que restan | 2 | S02 (ingresos) y S03 (gastos operativos) hacia S01 (rentabilidad): R001 y R002 | Acento (azul) |
| **Contribución operativa** | Un resultado concreto que otro sistema necesita para el suyo | 25 | G01 (disponibilidad de la red) hacia I02 (retención): R014 | Verde |
| **Habilitación** | Una capacidad (*capability*): personas, datos, plataformas, materiales | 31 | T01 (datos) hacia I02: inteligencia de abandono, R036 | Naranja |
| **Gobierno** | Una decisión, una prioridad o un límite | 12 | D01 (dirección) hacia D02 (resultados): objetivos empresariales, R059 | Tinta (negro) |
| **Retroalimentación y evaluación** | Evidencia de lo que pasó, que vuelve a quien decide | 7 | I02 hacia T08 (aprendizaje): evidencia de intervenciones, R073 | Gris, línea punteada |

Las cuentas suman 2 + 25 + 31 + 12 + 7 = **77**. Una forma de distinguirlas es preguntar qué se mueve. En la **financiera**, un valor en dólares. En la **contribución**, un resultado: cuando G01 evita fallas, I02 tiene menos clientes con ganas de irse. En la **habilitación**, la posibilidad de hacer algo: los datos de T01 no producen retención por sí solos, pero sin ellos I02 no puede saber a quién llamar. En la de **gobierno**, una orden o una autoridad: D01 fija prioridades y D03 asigna recursos. Y en la **retroalimentación**, un hecho que vuelve atrás: lo que I02 mide sobre sus intervenciones llega a quienes aprenden y a quienes deciden.

Cuatro de los cinco tipos van «hacia delante» (de quien produce a quien usa); el quinto cierra el lazo. Por eso el mapa tiene una forma de red con realimentación y no un árbol. Cuántos tipos de relación tiene un modelo de sistemas, y cómo se agrupan, es un tema del curso de [teoría de sistemas](https://aaramirez.github.io/teoria-de-sistemas/temario.html).

*Diagrama: **Los cinco tipos de relación del mapa, con su color y su cuenta.** Cinco filas, una por tipo, cada una con una muestra de la línea que se usa en las figuras del caso. Financiera: línea azul continua, 2 relaciones (R001 y R002). Contribución operativa: línea verde continua, 25 relaciones (R003 a R027). Habilitación: línea naranja continua, 31 relaciones (R028 a R058). Gobierno: línea negra continua, 12 relaciones (R059 a R069 y R077). Retroalimentación y evaluación: línea gris punteada, 7 relaciones (R070 a R076). El total es 77.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html#11-diagrama-1))

El tipo no depende del tamaño de lo que fluye ni de lo importante que sea: depende de **qué clase de cosa** pasa de un sistema a otro. Las relaciones de gobierno (D01 hacia D02, D05 hacia D04) casi no mueven dinero, pero sin ellas nadie sabe qué priorizar. Y una relación de habilitación (como la de T03, que opera los agentes de inteligencia artificial (IA), hacia I02) puede ser lo que decide si un piloto sale o no, aunque no figure en ninguna cuenta de resultados. Una advertencia: las 77 relaciones son una propuesta por validar; en un caso real, cada una se confirma con los dos dueños antes de volverse contrato.

## El contrato de interfaz: servicio, calidad, capacidad, tiempo, dueños, excepciones y escalamiento

No todas las 77 relaciones se escriben con el mismo rigor. Una relación es **crítica** cuando, si falla, el resultado de otro sistema no se cumple. Esas se convierten en un contrato. Pensemos en un contrato de servicio entre dos empresas: sin él, cada una cree que la otra hace algo distinto, y el desacuerdo se descubre cuando ya hay un cliente enojado. Un contrato de interfaz es eso mismo, entre dos sistemas de una misma empresa, y se identifica como `CI-R014`: la letra R y el número de la relación que formaliza.

Un contrato tiene nueve campos. Los primeros seis son los del temario; los últimos tres lo hacen operable.

| Campo | Qué dice | Si falta |
|---|---|---|
| **Servicio o dato** | Qué se entrega, exactamente | El consumidor recibe algo que no sirve y nadie lo nota |
| **Calidad** | Qué condiciones cumple (completo, correcto, actual) | Llegan datos que no se pueden usar |
| **Capacidad** (*capacity*: volumen por período, no la *capability* de un sistema) | Cuánto se puede entregar por período | Se promete más de lo que se puede dar |
| **Tiempo de respuesta** | En cuánto tiempo, y en qué horario | Lo urgente espera igual que lo trivial |
| **Dueños de los dos extremos** | Una persona con nombre de cada lado | Nadie responde cuando falla |
| **Excepciones** | Qué pasa cuando no se puede cumplir | Cada falla se discute desde cero |
| **Escalamiento** (*escalation*) | A quién se recurre si no se resuelve y en cuánto tiempo | Los conflictos se acumulan sin salida |
| **Medición** | Cómo se sabe si se cumplió | Todos creen que se cumple |
| **Versión y vigencia** | Desde cuándo rige y cuándo se revisa | Se sigue un acuerdo que ya no existe |

El contrato lo firman los dos dueños. Que lo firmen los dos es la regla que más se rompe en la práctica: un contrato que solo conoce el proveedor es una promesa unilateral, y uno que solo conoce el consumidor es un deseo. En el paso 3 del [método de implantación](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html), el criterio de cierre es que los contratos estén aprobados **por ambos extremos**.

La idea de que el consumidor defina qué necesita y el proveedor se obligue a cumplirlo tiene un nombre en el desarrollo de software: **contratos dirigidos por el consumidor** (*consumer-driven contracts*, ver [el artículo de Ian Robinson en martinfowler.com](https://martinfowler.com/articles/consumerDrivenContracts.html)). En un telco, quien mejor sabe qué dato le sirve es quien lo va a usar.

*Diagrama: **La anatomía de un contrato de interfaz.** Dos cajas, el proveedor a la izquierda y el consumidor a la derecha, unidas por una flecha que lleva el título «servicio o dato». Debajo de la flecha, siete etiquetas: calidad, capacidad, tiempo de respuesta, excepciones, escalamiento, medición, versión y vigencia. Encima de cada caja, el dueño de ese extremo, con nombre y apellido. El ejemplo es el contrato `CI-R014`: proveedor G01 con Víctor Montoya, consumidor I02 con Renata Silva.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html#11-diagrama-2))

## El ejemplo de red a retención: los clientes afectados por una falla y el diagnóstico en pocas horas

Volvamos al lunes 8 de marzo. La relación **R014** va de G01 a I02 y es de **contribución operativa**: lo que G01 entrega es un resultado que I02 usa para el suyo. El contrato `CI-R014` dice, en lenguaje simple:

- **Servicio:** una lista semanal de los clientes con tres o más fallas en los últimos treinta días y el **diagnóstico de cada causa** probable (una caja, un puerto, un enlace o un domicilio).
- **Calidad:** la lista sale del registro de incidentes de red, conciliada con el cliente del **CRM** (*Customer Relationship Management*, el sistema de la relación con el cliente); si el cliente no está identificado, no cuenta.
- **Capacidad:** hasta 120 diagnósticos por semana. Se hace uno por **causa**, no por cliente: una semana típica trae unos 310 clientes nuevos en la lista, que se agrupan en unas 74 causas, así que la capacidad alcanza con holgura.
- **Tiempo de respuesta:** el diagnóstico de una causa, en **4 horas hábiles** desde que I02 lo pide; la lista, los lunes a las 8:00.
- **Dueños:** Víctor Montoya (G01) y Renata Silva (I02).
- **Excepciones:** si hay una caída masiva, G01 atiende primero la restauración y avisa a I02 con un plazo nuevo; las causas que no se diagnostiquen en la semana pasan a la siguiente con prioridad.
- **Escalamiento:** si el plazo se incumple dos veces seguidas, el conflicto sube a D04 (coordinación) el lunes siguiente a las 9:00, donde decide **Osvaldo Reyes**.
- **Medición:** porcentaje de diagnósticos entregados dentro de las 4 horas hábiles (la meta es el 95 %), medido por T01.

Veamos qué cambia con el contrato en ese lunes de marzo. A las 6:10 falla la tarjeta. A las 8:00, G01 entrega la lista semanal: trae 1.180 clientes con tres o más fallas en 30 días, de los cuales unos 310 son nuevos esta semana, **entre ellos los de la tarjeta que acaba de fallar** (ya con dos fallas previas). Renata pide primero el diagnóstico de la causa de esa tarjeta y, a medida que la cola los necesita, los de las otras causas nuevas (unas 74 por semana); G01 entrega el de la tarjeta antes de las 13:00, dentro de las 4 horas hábiles. Con eso, la cola de retención llama a esos clientes con un mensaje distinto: no una oferta, sino la explicación de la causa y la fecha de la reparación definitiva. Es la intervención que el [capítulo 10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) mostró en el piloto.

Si falta un campo, pasa algo concreto. Sin **tiempo de respuesta**, el diagnóstico llega el jueves, cuando los clientes ya recibieron la oferta equivocada. Sin **calidad**, la lista incluye clientes que ya no existen. Sin **capacidad**, G01 promete 200 diagnósticos y entrega 30. Sin **escalamiento**, el incumplimiento se discute en el pasillo. Sin **dueño** de un extremo, nadie atiende. Y el valor del contrato se puede estimar con la cuenta del capítulo anterior, con una cautela. Las cifras del piloto (9,5 % de bajas a 90 días en el grupo de control contra 6,0 % en el tratado) son las de los clientes de riesgo alto con el **protocolo completo**: contacto en 48 horas, diagnóstico de la falla y oferta delimitada. El diagnóstico a tiempo es una parte de ese protocolo, no su único efecto. Si el protocolo completo rindiera lo mismo con los 1.180 clientes de esta lista (un supuesto ilustrativo), los 3,5 puntos porcentuales serían unas **41 bajas evitadas** (0,035 × 1.180). Un diagnóstico tardío pierde buena parte de ese valor.

*Diagrama: **El lunes 8 de marzo de 2027, hora por hora, con el contrato CI-R014.** Una línea de tiempo con cinco marcas. 6:10, falla una tarjeta de la central Norte. 8:00, G01 entrega la lista semanal: 1.180 clientes con tres o más fallas en 30 días. Antes de las 9:00, I02 pide los diagnósticos. Antes de las 13:00, G01 entrega el de la tarjeta, dentro de las 4 horas hábiles. Por la tarde, la cola de retención llama a los clientes con la explicación de la causa. Debajo, la regla de escalamiento: dos incumplimientos seguidos suben a D04 el lunes siguiente a las 9:00.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html#11-diagrama-3))

> **Laboratorio interactivo: Arma un contrato**
>
> Completa los campos del contrato de G01 a I02 con los valores que quieras (o deja campos vacíos) y mira qué pasa en el lunes 8 de marzo de 2027: cuántos clientes se atienden a tiempo, cuántas bajas se evitan de las 41 posibles (3,5 pp de 1.180 clientes, si el protocolo completo rindiera lo mismo con ellos) y qué falla primero. Prueba «Completo», «Sin tiempo» y «Solo el servicio».
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html#11-lab-1

> **Imagínalo así.** Piensa en el contrato entre una panadería y un restaurante. El restaurante pide cada mañana el pan de la cena: cuánto, a qué hora, de qué calidad, qué pasa si el horno falla ese día y a quién llamar si el pan no llega. Si todo eso solo vive en la cabeza de cada uno, el primer sábado con el horno roto termina en una pelea. Si está escrito y los dos dueños lo conocen, el sábado se resuelve con una llamada. Un contrato de interfaz es el pan de la cena entre dos áreas de una empresa.

### Práctica (en la terminal): Validar un contrato de interfaz con Python

Vas a escribir un validador (solo con la biblioteca estándar, sin instalar nada) que revisa si un contrato tiene los nueve campos y si sus dos extremos tienen dueño. El campo de dueños se revisa por extremo, así que la lista del script tiene diez entradas. Guarda el script como `contrato.py`:

```
CAMPOS = ["servicio", "calidad", "capacidad", "tiempo",
          "dueño_proveedor", "dueño_consumidor",
          "excepciones", "escalamiento", "medicion", "version"]

def revisar(c):
    problemas = []
    for campo in CAMPOS:
        if not str(c.get(campo, "")).strip():
            problemas.append(f"falta {campo}")
    prov, cons = c.get("dueño_proveedor", ""), c.get("dueño_consumidor", "")
    if prov and prov == cons:
        problemas.append("los dos extremos tienen el mismo dueño")
    return problemas

R014 = {
    "servicio": "Lista semanal de clientes con 3 o más fallas y diagnóstico por causa",
    "calidad": "Conciliada con el CRM; sin cliente identificado no cuenta",
    "capacidad": "120 diagnósticos por semana (uno por causa)",
    "tiempo": "4 horas hábiles; lista los lunes a las 8:00",
    "dueño_proveedor": "Víctor Montoya (G01)",
    "dueño_consumidor": "Renata Silva (I02)",
    "excepciones": "Caída masiva: primero la restauración; plazo nuevo avisado",
    "escalamiento": "Dos incumplimientos seguidos suben a D04 el lunes",
    "medicion": "% de diagnósticos entregados en 4 horas hábiles (T01)",
    "version": "v1, vigente desde el 25 de enero de 2027",
}

sin_tiempo = {k: v for k, v in R014.items() if k not in ("tiempo", "escalamiento")}
CASOS = [("CI-R014 completo", R014),
         ("CI-R014 sin tiempo ni escalamiento", sin_tiempo),
         ("Un contrato firmado por una sola parte", {**R014, "dueño_consumidor": ""})]
for nombre, contrato in CASOS:
    problemas = revisar(contrato)
    print(nombre + ":", "OK" if not problemas else "; ".join(problemas))
```

```
# Windows
python contrato.py

# macOS y Linux
python3 contrato.py
```

1. Ejecuta el script. Verás tres líneas: el contrato completo da OK, el segundo dice «falta tiempo; falta escalamiento» y el tercero «falta dueño_consumidor».
2. Agrega un cuarto caso donde los dos dueños sean el mismo nombre y mira el mensaje.
3. Agrega una revisión: que el campo `tiempo` contenga un número y la palabra «horas». Piensa qué otros campos se podrían validar con una regla.

**Qué observar:** el validador no sabe si el contrato es bueno, solo si está completo. Esa es la primera revisión: antes de discutir si 4 horas es mucho o poco, hay que tener un plazo escrito. En un registro de contratos real (el que describe el capítulo 55, más abajo), esta revisión corre sola cada vez que alguien guarda un contrato.

## El proveedor no depende jerárquicamente del consumidor

Una confusión frecuente: «si I02 necesita algo de G01, entonces G01 tiene que obedecer a I02». No es así, y la diferencia es lo que hace funcionar al caso. **Víctor Montoya** sigue reportando a su jefe funcional; **Renata Silva** no es su superiora. Lo que cambia es que Víctor se **comprometió con un contrato** a entregar algo a Renata, con un plazo y una calidad.

La razón es práctica. Si cada consumidor pudiera dar órdenes a sus proveedores, G01 recibiría instrucciones de I02, I01, I03 y de otros veinte sistemas, todas urgentes y contradictorias. Con contratos, G01 conoce lo que se comprometió a entregar a cada uno, con su capacidad, y cuando hay conflicto hay una vía: el escalamiento a D04, que decide con visión del conjunto. La alternativa de dar órdenes directas es lo que lleva a la «matriz de comités» que el [capítulo 12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html) pide evitar.

Esto responde a una observación antigua sobre las organizaciones: las empresas tienden a producir sistemas que copian su propia estructura de comunicación, lo que se conoce como la [ley de Conway](https://www.melconway.com/Home/Conways_Law.html). Si el contrato entre G01 e I02 no existe, la información entre red y retención fluirá como fluye hoy entre las dos gerencias: por correo, cuando alguien se acuerda. El libro *Team Topologies* describe esa idea de forma práctica, con [interacciones y servicios entre equipos](https://teamtopologies.com/key-concepts) acordados y medidos, en lugar de dependencias vagas.

Cuatro reglas completan el principio:

1. **El proveedor tiene su propio resultado.** G01 no existe solo para servir a I02: tiene sus propias metas, y el contrato las respeta. Por eso la capacidad es un campo del contrato.
2. **El consumidor no puede exigir fuera del contrato.** Si necesita algo más, negocia una versión nueva.
3. **La medición es de los dos.** Si el plazo se incumple porque I02 pidió el doble de lo acordado, el incumplimiento no es de G01.
4. **El dueño de cada extremo es una persona.** Un contrato entre «el área de red» y «el área comercial» no tiene a quién llamar.

*Diagrama: **El organigrama frente a los contratos.** A la izquierda, un organigrama con tres cajas apiladas (gerencia de red, gerencia comercial, gerencia de atención) bajo la dirección general: las flechas van de arriba abajo y no hay ninguna entre las gerencias. A la derecha, los mismos nombres con flechas laterales entre G01, I02 y G04: `CI-R014` de G01 a I02 y `CI-R018` de G04 a I02, cada una con sus dos dueños. Una frase une las dos mitades: el organigrama dice quién manda; el contrato dice quién le debe qué a quién.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html#11-diagrama-4))

## El mapa no es causal ni se suma: atribución exclusiva y doble conteo

El mapa de 35 sistemas y 77 relaciones es tentador: parece un diagrama de causa y efecto donde se puede sumar lo que aporta cada sistema. No lo es, y usarlo así lleva a errores caros.

**No es un modelo causal.** Una flecha del mapa dice «este sistema entrega algo a este otro», no «este sistema causa tal efecto sobre tal indicador». Que G01 entregue una lista a I02 no prueba que cada baja evitada se deba a G01. Las relaciones causales se prueban con evidencia, como el grupo de control (*control group*) del piloto de I02 (capítulo 10), y viven en el **modelo causal** (*causal model*) de cada ficha, que es otro documento.

**No se suma.** Si cada sistema reclama por su cuenta lo que aportó, la suma supera la realidad, porque el mismo dólar lo reclaman varios. Esto es el **doble conteo** (*double counting*). La solución es la **atribución** (*attribution*) **exclusiva**: cada dólar de cambio en el resultado se le asigna a un solo sistema, el que tiene el control principal de la palanca; los demás sistemas, aunque hayan contribuido, no lo reclaman en su resultado.

Veamos la cuenta con el ingreso mensual recurrente (el **MRR**, *Monthly Recurring Revenue*). El MRR de Fibra Ejemplo en diciembre de 2026 es de US$4,20 millones (100.000 clientes por US$42 de **ARPU**, *Average Revenue Per User*, el ingreso promedio por cliente). El plan de 2027 lo lleva a US$4,41 millones: un **puente de +US$210.000** al mes, que se arma así:

| Sistema | Aporte al puente (US$ por mes) |
|---|---|
| I01 Adquisición de clientes | +126.000 |
| I03 Expansión (más servicios a clientes actuales) | +63.000 |
| I04 Reactivación de clientes | +21.000 |
| I05 Monetización | +33.600 |
| Bajas que quedan: 450 × US$42 (I02) | −18.900 |
| Contracción por cambios de plan | −14.700 |
| **Puente neto** | **+210.000** |

Si en cambio **cada sistema reclama su aporte completo**, aparece una suma muy distinta. I01 reclama sus 126.000. I02 reclama el ingreso que preservó, y retener 1.050 clientes al mes (las 1.500 bajas de la base menos las 450 que quedan) a US$42 es de **US$44.100** brutos. I03 reclama 63.000, I04 21.000 y I05 33.600. I06 (desarrollo de mercados) reclama 25.200 de potencial (600 casas de Los Robles × US$42; el capítulo 27 insiste en que el potencial no es ingreso) por las zonas que ayudó a elegir, I07 (desarrollo de productos) 12.000 por las ofertas nuevas, e I08 (aseguramiento de ingresos) 3.360 por las fugas que evitó. La suma de lo reclamado es **US$328.260**, contra los 210.000 del puente. Los **118.260 de diferencia** se explican por tres cosas:

- **US$40.560** vienen de I06, I07 e I08, que habilitan a otros: su aporte ya está dentro del resultado de I01, I03 o S02, y reclamarlo otra vez lo cuenta dos veces (25.200 + 12.000 + 3.360).
- **US$63.000** vienen de I02. Su reclamo bruto es +44.100 (los 1.050 clientes que no se van), pero el puente solo resta las **450 bajas que quedan** (450 × US$42 = −18.900), porque el puente parte de la base actual y solo resta lo que se pierde. La diferencia, 44.100 − (−18.900) = 63.000, es lo que se cuenta de más si I02 reclama el bruto además de ese −18.900.
- **US$14.700** son la contracción por cambios de plan, que ningún sistema reclama porque no tiene dueño propio: el puente la resta y la suma de reclamos no.

Entonces, 40.560 + 63.000 + 14.700 = 118.260, y 328.260 − 118.260 = 210.000. Las cuentas cuadran, y la lección es que cada sistema debe reportar su aporte **bajo atribución exclusiva** y que la suma de todos los aportes debe cuadrar con el puente. El valor de I06, I07 e I08 no desaparece: se ve en el resultado de los sistemas a los que habilitan, y en su propia ficha se mide con sus indicadores de servicio. Sobre este problema de atribución, el curso de [árboles de valor](https://aaramirez.github.io/arboles-de-valor/) muestra cómo se construye un árbol que no cuenta dos veces, y el [capítulo 14 de este caso](https://aaramirez.github.io/telco-red-de-sistemas/14-el-arbol-de-valor.html) lo aplica a Fibra Ejemplo. Hay también una advertencia vieja para quien mide: cuando un indicador se convierte en meta, deja de ser buen indicador (la [ley de Goodhart](https://en.wikipedia.org/wiki/Goodhart%27s_law)); si cada sistema se juzga por su cuenta de contribución, los sistemas empiezan a pelear por la cuenta en lugar de colaborar.

*Diagrama: **El puente de US$210.000 y la suma de los reclamos.** A la izquierda, la cascada del puente neto: I01 +126.000, I03 +63.000, I04 +21.000, I05 +33.600, bajas que quedan (450 × US$42) −18.900, contracción −14.700, que llegan a +210.000. A la derecha, una pila con la suma de lo que reclama cada sistema por su cuenta: I01 126.000, I02 44.100, I03 63.000, I04 21.000, I05 33.600, I06 25.200 (potencial), I07 12.000, I08 3.360, que suman 328.260. Entre las dos, una brecha de 118.260, descompuesta en 40.560 de habilitación contada dos veces, 63.000 de I02 (reclama 44.100 bruto y el puente solo resta las 450 bajas restantes), y 14.700 de contracción sin dueño.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html#11-diagrama-5))

> **Laboratorio interactivo: ¿Se suma o no?**
>
> Marca qué sistemas reclaman su aporte completo a la mejora del ingreso mensual y mira cuánto se cuenta dos veces frente al puente de US$210.000. Después activa la atribución exclusiva y verifica que las cuentas cuadren.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html#11-lab-2

## Cuando falta un servicio: contrato nuevo, no sistema nuevo

Cuando algo no funciona entre dos áreas, la reacción habitual es crear un equipo nuevo para coordinarlas. Esa es la salida más cara. Antes de eso hay una pregunta más barata: ¿lo que falta es un **servicio** que ya existe en un sistema, pero que no está acordado? Si es así, se escribe un contrato; si no existe en ningún lado, entonces sí se estudia un sistema nuevo.

Un ejemplo: durante el piloto de I02, Renata descubre que las ofertas de retención solo llegan a clientes con la fibra activa, y que los clientes en mora desconectados quedan sin tratamiento. La gestión de la mora es de cobranza, un área que ya existe. No hace falta un sistema de «retención de morosos»: hace falta un contrato nuevo entre I02 y quien gestiona la cartera, que defina qué clientes en mora temprana entran a la lista y qué facilidades de pago se pueden ofrecer. Un sistema nuevo habría duplicado la cobranza y dividido el churn en dos dueños.

El árbol de decisión es corto:

1. **¿El servicio ya existe en algún sistema?** Si sí, es un contrato nuevo o una versión nueva de uno existente.
2. **¿Existe pero no tiene capacidad?** Es un cambio de recursos, que decide D03 (asignación de recursos), no un sistema nuevo.
3. **¿No existe en ningún sistema?** Se evalúa si es una función de un sistema actual (ampliar el alcance) o una necesidad estable que justifica uno nuevo. Esa pregunta no se contesta en un pasillo: la analiza D05 (adaptación de la arquitectura) y la aprueba la dirección.

Un sistema nuevo se justifica con tres pruebas: tiene un resultado propio medible, ese resultado no cabe en ningún sistema actual sin deformarlo y alguien con nombre puede ser su dueño. Si no se cumple una, es un contrato. El [capítulo 56](https://aaramirez.github.io/telco-red-de-sistemas/56-un-ano-de-operacion.html) muestra los pocos cambios de arquitectura que hubo en el año de operación, y casi todos fueron contratos.

*Diagrama: **Contrato nuevo o sistema nuevo.** Un árbol de decisión de arriba abajo. Pregunta 1: ¿el servicio ya existe en algún sistema? Si sí, contrato nuevo o versión nueva. Si no, pregunta 2: ¿existe pero no alcanza la capacidad? Si sí, cambio de recursos decidido por D03. Si no, pregunta 3: ¿tiene resultado propio, no cabe en ningún sistema y hay un dueño? Si las tres respuestas son sí, D05 lo analiza y la dirección lo aprueba como sistema nuevo. Si alguna es no, se amplía el alcance de un sistema actual.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html#11-diagrama-6))

> **En Fibra Ejemplo.** Un operador FTTH de la región tenía un problema repetido: los clientes con fallas frecuentes llamaban a atención, recibían un descuento y se iban igual a los dos meses. El equipo de retención y el de red se reunieron durante un trimestre sin resultado, hasta que alguien preguntó qué recibía exactamente retención de red y cuándo. La respuesta fue «un informe mensual, a veces». Escribieron un acuerdo de una página con una lista semanal, un plazo de diagnóstico y un dueño por lado, y al tercer mes las llamadas a clientes con fallas ya llevaban la causa y la fecha de reparación. No crearon un área nueva.

> **En la práctica.** Los contratos viven en el **registro ESM** (de *Enterprise System Management*, gestión de sistemas empresariales) que describe el [capítulo 55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html), con su identificador y su estado. La medición de cada uno sale de la plataforma de datos y se muestra en el tablero del sistema consumidor. El intercambio técnico del dato (la lista semanal) puede ser un archivo en un repositorio, una tabla compartida o una **API** (*Application Programming Interface*, una puerta por donde un programa pide algo a otro). Ejemplos públicos del mercado a diciembre de 2026: **OpenAPI** para describir una API, **Kafka** para mover eventos entre sistemas, **dbt** y **Great Expectations** para comprobar la calidad de una tabla que otro sistema consume. El contrato no depende de la herramienta: es un acuerdo entre dos personas con una medida.

La idea clave: **Cada relación crítica es un contrato con dos dueños; el mapa muestra dependencias, no sumas.**

### Pruébate

- **¿Cuántos tipos de relación tiene el mapa y cuántas relaciones suman en total?**
  Respuesta: Cinco tipos: financiera (2), contribución operativa (25), habilitación (31), gobierno (12) y retroalimentación y evaluación (7), que suman 77.
- **¿Por qué un contrato de interfaz lo firman los dos dueños y no solo el proveedor?**
  Respuesta: Porque un contrato que solo conoce el proveedor es una promesa unilateral, y uno que solo conoce el consumidor, un deseo. Con las dos firmas hay un compromiso medible y alguien a quien llamar de cada lado.
- **¿Qué significa que el proveedor no dependa jerárquicamente del consumidor?**
  Respuesta: Que G01 sigue reportando a su jefe funcional y no recibe órdenes de I02: se comprometió a entregar algo con un plazo y una calidad. Los conflictos entre contratos se escalan a D04, no se resuelven por órdenes directas.
- **¿Por qué no se pueden sumar los aportes que cada sistema reclama?**
  Respuesta: Porque varios reclaman el mismo dólar (doble conteo). En el ejemplo, los reclamos suman US$328.260 contra un puente neto de US$210.000: 118.260 se cuentan de más o no tienen dueño.
- **Falta un servicio entre dos áreas: ¿qué se prueba antes de crear un sistema nuevo?**
  Respuesta: Si el servicio ya existe en algún sistema (entonces es un contrato nuevo), si existe pero sin capacidad (es un cambio de recursos) y solo si no existe en ninguno y cumple tres pruebas (resultado propio, no cabe en otro, tiene dueño) se estudia un sistema nuevo.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es un acuerdo de nivel de servicio y en qué se diferencia de un objetivo de nivel de servicio?
   Pista: busca «SLA vs SLO vs SLI» (acuerdo, objetivo e indicador de nivel de servicio).
2. ¿Qué es un indicador de nivel de servicio (SLI, *Service Level Indicator*) y por qué un percentil 95 del tiempo de respuesta cuenta mejor la historia que un promedio?
   Pista: busca «SLI percentile latency».
3. ¿Qué es OpenAPI y cómo ayuda a que dos equipos acuerden la forma exacta de un dato antes de programarlo?
   Pista: busca «OpenAPI specification qué es».
4. ¿Qué es una arquitectura de eventos (por ejemplo, con Apache Kafka) y cuándo conviene a un proveedor que entrega datos a varios consumidores?
   Pista: busca «event-driven architecture Kafka».

### Para saber más

- [Service-level agreement](https://en.wikipedia.org/wiki/Service-level_agreement) · concepto
- [Service Level Objectives (ingeniería de confiabilidad de Google)](https://sre.google/sre-book/service-level-objectives/) · libro
- [Consumer-Driven Contracts (Ian Robinson, en martinfowler.com)](https://martinfowler.com/articles/consumerDrivenContracts.html) · artículo
- [Conway's Law](https://www.melconway.com/Home/Conways_Law.html) · artículo original
