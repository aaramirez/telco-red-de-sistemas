---
titulo: "Gobierno, decisiones y autonomía acotada: cuatro niveles y una cadencia"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 12 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Gobierno, decisiones y autonomía acotada: cuatro niveles y una cadencia

*El viernes 6 de agosto de 2027, el tablero preliminar de I02 muestra que julio cerró con 613 bajas contra una meta interna de 475. Nadie convoca una reunión extraordinaria: Renata Silva ya sabe qué hacer con esa brecha, qué parte puede decidir sola y qué parte debe llevar al comité del martes. Este capítulo explica quién decide qué en un telco hecho de sistemas: cuatro niveles de decisión, los cinco sistemas de gobierno, la autonomía de los agentes de inteligencia artificial, la cadencia de revisión y la regla que evita la burocracia. Harás dos laboratorios y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El viernes 6 de agosto de 2027, el tablero preliminar de **I02**, el sistema de retención de **Fibra Ejemplo** (el operador ficticio de fibra óptica (FTTH, *Fiber To The Home*, fibra hasta el hogar) de este caso, con unos 100.000 clientes; la historia y sus cifras son **ilustrativas**), muestra que julio cerró con **613 bajas contra una meta interna de 475**. Nadie convoca una reunión extraordinaria. **Renata Silva**, su dueña, ya sabe qué parte de esa brecha puede decidir sola, qué parte tiene que compartir con otro sistema y qué parte llevará al comité de resultados del martes 10.

Esa claridad no es un talento personal: es un diseño. En una empresa con 35 sistemas y 77 relaciones, la pregunta «¿quién decide esto?» tiene que tener una respuesta antes de que llegue la urgencia. **Una propuesta, no una norma:** los cuatro niveles, los cinco sistemas de gobierno y la cadencia de este capítulo son la convención que propone este caso, y no los exige ningún estándar. Tiene antecedentes en cómo se gestionan los riesgos y la confiabilidad ([la lógica del presupuesto de error de la ingeniería de confiabilidad de Google](https://sre.google/sre-book/embracing-risk/)) y en las prácticas de [gestión por objetivos](https://en.wikipedia.org/wiki/Management_by_objectives). Cómo se decide el **contrato de resultados** (*outcome contract*) se estudió en el [capítulo 7](https://aaramirez.github.io/telco-red-de-sistemas/07-el-sistema-orientado-a-resultados.html), y cómo se conectan los sistemas, en el [capítulo 11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html).

## Cuatro niveles de decisión: automático, operativo, dueño del resultado y gobierno

Una cocina profesional no consulta al dueño del restaurante cuando hay que ajustar la sal, ni lo deja decidir solo cuándo cerrar el local. Cada decisión tiene su lugar. En el caso, las decisiones se ordenan en **cuatro niveles**, del más bajo al más alto, con un principio: **se decide en el nivel más bajo que tiene la información y la autoridad**.

| Nivel | Quién decide | Qué decide | Ejemplo en I02 | Qué se registra |
|---|---|---|---|---|
| **1. Automático** | Una regla o un agente de inteligencia artificial (IA), dentro de límites (*guardrails*) escritos | Lo repetitivo y reversible, con criterio claro | Calcular cada noche el riesgo de baja de cada cliente; poner en la lista a quien tiene tres fallas en 30 días | El registro de lo que hizo el agente |
| **2. Operativo** | La persona que ejecuta, dentro del procedimiento | Cómo aplicar el procedimiento al caso | Un agente de la cola de retención ofrece el descuento del 20 % a un cliente de riesgo alto que lo pide | El contacto, en el CRM (*Customer Relationship Management*, el sistema de clientes) |
| **3. Dueño del resultado** (*outcome owner*) | La dueña del sistema (Renata Silva) | Cómo cumplir el contrato de resultados con lo que tiene | Priorizar fallas antes que precio; ampliar el piloto de dos a ocho centrales | Una decisión `DEC-I02-NNN` |
| **4. Gobierno** | D01, D02, D03 o D04 | Lo que excede la autoridad de la dueña | Cambiar la fórmula del churn; pedir más personas; resolver un conflicto con G01 | Una decisión del sistema de gobierno |

Las decisiones **suben** (**escalamiento**, *escalation*) cuando se cumple alguna de cuatro condiciones, y cada una tiene un destino fijo:

- **Cambia el resultado comprometido** (la meta o *target*, la fórmula, los límites): sube a **D02**, gestión de resultados.
- **Exige recursos que el dueño no tiene** (dinero, personas, tiempo de otro sistema): sube a **D03**, asignación de recursos.
- **Hay conflicto con otro sistema** y los dos dueños no se ponen de acuerdo: sube a **D04**, coordinación y conflictos.
- **Cambia la estrategia o la arquitectura** (una meta de la empresa, un sistema nuevo): sube a **D01**, dirección estratégica. Los cambios de arquitectura los recomienda **D05**, evaluación y adaptación, y los aprueba D01.

Y hay una regla que no sube ni baja: **un agente nunca cambia sus propios límites ni decide algo irreversible sin aprobación humana**. Si un agente propone subirse a sí mismo el tope de contactos diarios, la decisión es de la dueña, con la revisión de riesgos de T06, nunca del agente.

El principio del nivel más bajo tiene un fundamento en la teoría de sistemas: quien está más cerca del problema tiene la información de detalle, y si todo se decide arriba, el sistema se satura. La idea se relaciona con la [ley de la variedad requerida](https://en.wikipedia.org/wiki/Law_of_requisite_variety) (un controlador necesita tanta variedad como lo que controla) y con el principio de subsidiariedad de la teoría política, y es una de las bases del [modelo de sistema viable](https://en.wikipedia.org/wiki/Viable_system_model); el curso de [teoría de sistemas](https://aaramirez.github.io/teoria-de-sistemas/temario.html) la desarrolla.

*Diagrama: **Los cuatro niveles de decisión.** Una escalera de cuatro peldaños que sube de izquierda a derecha. Nivel 1, automático: reglas y agentes dentro de límites. Nivel 2, operativo: la persona que ejecuta. Nivel 3, dueño del resultado: la dueña del sistema. Nivel 4, gobierno: D01 a D04. Arriba a la izquierda, cuatro condiciones de subida: si cambia el resultado comprometido, sube a D02; si faltan recursos, a D03; si hay conflicto, a D04; si cambia la estrategia o la arquitectura, a D01. Abajo, el aviso de que un agente nunca cambia sus propios límites y el principio: se decide en el nivel más bajo que tiene la información y la autoridad.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html#12-diagrama-1))

Una cuenta aproximada muestra por qué el principio importa. Si las 20 decisiones típicas de un mes de I02 subieran todas a un comité, el comité de resultados (una hora al mes) tendría tres minutos por decisión. En la práctica, unas cuatro son automáticas, tres operativas, cinco de la dueña y ocho de gobierno, de las cuales solo dos llegan a la dirección. El laboratorio de abajo reparte esas veinte decisiones.

### Práctica (en la terminal): Enrutar decisiones al nivel que les toca

Vas a escribir con Python (solo biblioteca estándar, sin instalar nada) una función que recibe las características de una decisión y devuelve el nivel donde se toma. Guarda el script como `niveles.py`:

```
def nivel(d):
    if d.get("cambia_estrategia"):
        return "4 · gobierno (D01)"
    if d.get("conflicto_con_otro_sistema"):
        return "4 · gobierno (D04)"
    if d.get("necesita_recursos_que_no_tiene"):
        return "4 · gobierno (D03)"
    if d.get("cambia_meta_o_formula"):
        return "4 · gobierno (D02)"
    if d.get("agente_cambia_sus_limites") or d.get("irreversible"):
        return "3 · dueño del resultado"
    if d.get("rutinaria") and d.get("dentro_de_limites"):
        return "1 · automático" if d.get("lo_hace_un_agente") else "2 · operativo"
    return "3 · dueño del resultado"

CASOS = [
    ("Calcular el riesgo de baja cada noche", {"rutinaria": True, "dentro_de_limites": True, "lo_hace_un_agente": True}),
    ("Ofrecer el descuento del 20 % a un cliente que lo pide", {"rutinaria": True, "dentro_de_limites": True}),
    ("Ampliar el piloto de dos a ocho centrales", {}),
    ("Un agente propone subirse el tope de contactos", {"agente_cambia_sus_limites": True}),
    ("Cambiar la fórmula del churn", {"cambia_meta_o_formula": True}),
    ("G01 e I02 discuten la prioridad de un diagnóstico", {"conflicto_con_otro_sistema": True}),
    ("Cambiar la meta de churn de la empresa", {"cambia_estrategia": True}),
]
for texto, datos in CASOS:
    print(f"{texto:<56} -> {nivel(datos)}")
```

```
# Windows
python niveles.py

# macOS y Linux
python3 niveles.py
```

1. Ejecuta el script y comprueba que cada decisión cae donde esperas.
2. Cambia el orden de las dos primeras reglas (la de estrategia y la de conflicto) y piensa qué pasaría si una decisión cumple ambas: ¿qué instancia debería verla primero?
3. Agrega un caso: «mover dos personas de G05 a I02 por seis meses», con `necesita_recursos_que_no_tiene`. Debe terminar en D03.

**Qué observar:** el orden de las reglas es una decisión de diseño. Aquí las condiciones que suben más alto se revisan primero, porque una decisión que cambia la estrategia no se puede resolver en un nivel inferior aunque también sea rutinaria. La función es un resumen: en la práctica, cada regla tendría su propia excepción y su registro.

> **Laboratorio interactivo: ¿Quién decide?**
>
> Veinte decisiones de Fibra Ejemplo y siete lugares donde se pueden tomar: automático, operativo, dueño, y los cuatro sistemas de gobierno (D02, D03, D04 y D01). Ubica cada una, mira la explicación y revisa cuántas llegan a la dirección.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html#12-lab-1

## Los cinco sistemas de gobierno: dirección, resultados, recursos, coordinación y adaptación

El nivel 4 no es «la gerencia»: son cinco sistemas, **D01 a D05**, que son parte del mapa como cualquier otro, con su ficha, su dueño, sus contratos y su cadencia. Cada uno tiene una pregunta propia.

| Sistema | Dueño | Pregunta que contesta | Cadencia |
|---|---|---|---|
| **D01** Dirección estratégica | Alberto Lugo | ¿Hacia dónde va la empresa y qué límites no se cruzan? | Trimestral |
| **D02** Gestión de resultados | Alicia Ferrán | ¿Los contratos de resultados se cumplen y son los correctos? | Mensual: comité el segundo martes |
| **D03** Asignación de recursos | Amalia Cortés | ¿Dónde se usan el dinero y las personas para el mayor resultado? | Mensual, con el cierre |
| **D04** Coordinación y conflictos | Osvaldo Reyes | ¿Cómo se resuelven las dependencias y los conflictos entre sistemas? | Semanal: lunes a las 9:00 |
| **D05** Evaluación y adaptación | Silvana Ocampo | ¿Lo aprendido cambia la arquitectura y las reglas? | Trimestral |

Las relaciones entre ellos están en el mapa como relaciones de **gobierno** (12 de las 77, en negro en las figuras): D01 fija objetivos y prioridades a D02 y a D03 (R059 y R060) y el rumbo de la empresa a S00 (R061); D02 llega a S01, S02 y S03 (R062 a R064) y D03 a S02 y S03 (R065 y R066), es decir, a los sistemas que cierran el resultado financiero; D04 llega a I01, I02 y G01 (R067 a R069) para resolver los conflictos de sus contratos; y D05 propone a D04 los cambios de coordinación que la evaluación recomienda (R077). La flecha de D05 a D01 (R076) es de evaluación, no de gobierno: va punteada. El resto de los sistemas no recibe una relación de gobierno directa: se gobierna por su contrato de resultados y por la cadencia. Un detalle de diseño: **D05 recomienda y D01 aprueba**. Quien evalúa la arquitectura no puede ser quien la cambia sin mirar, porque evaluaría su propio trabajo.

Cada sistema de gobierno tiene su propio resultado medible. D02, por ejemplo, tiene como indicador que los contratos de resultados estén vigentes y que las brechas tengan decisión; D04, que los conflictos entre sistemas se cierren en una semana. El gobierno que no se mide termina siendo un ritual. El [curso de gestión por resultados](https://aaramirez.github.io/gestion-por-resultados/06-gestion-por-excepcion.html) trata la lógica del comité de resultados con más detalle.

*Diagrama: **Los cinco sistemas de gobierno y qué decide cada uno.** D01 dirección estratégica, con Alberto Lugo, arriba. Debajo, cuatro cajas: D02 gestión de resultados con Alicia Ferrán, D03 asignación de recursos con Amalia Cortés, D04 coordinación y conflictos con Osvaldo Reyes y D05 evaluación y adaptación con Silvana Ocampo. Flechas negras de D01 a D02 y a D03 (objetivos y prioridades) y a S00; de D02 y D03 a S01, S02 y S03; de D04 a I01, I02 y G01. Una flecha de D05 a D04 (cambios de coordinación). Una flecha punteada de D05 a D01 con la leyenda «recomienda; D01 aprueba». Debajo, a la izquierda, S01, S02 y S03 reciben de D02 y D03; a la derecha, I01, I02 y G01 reciben de D04. D01 llega además a S00. Los demás sistemas no reciben una relación de gobierno directa.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html#12-diagrama-2))

## La autonomía se diseña, no se supone: límites, aprobaciones, reversión y kill switch

La **autonomía acotada** (*bounded autonomy*) es dar a un agente de IA solo la libertad que sus límites escritos permiten. Cuando un agente de IA (un programa que percibe, decide y actúa con alguna autonomía) hace parte de un sistema, la pregunta ya no es «¿quién decide?», sino «¿cuánto puede decidir sin preguntar?». La respuesta no se supone: se diseña. Una cuenta a favor del diseño: un agente con demasiada libertad en un solo día puede contactar a miles de clientes; una persona, a decenas.

Cada agente del caso tiene un nombre con una forma fija, `ag-<sistema>-<rol>` (por ejemplo, `ag-i02-predictor`), y un rol de una lista de siete: **observador** (mide y avisa), **predictor** (estima lo que va a pasar), **analista causal** (investiga por qué), **diseñador** (propone intervenciones), **ejecutor** (aplica una acción), **evaluador** (mide el efecto) y de **aprendizaje** (convierte lo aprendido en cambios propuestos). Un mismo sistema puede tener varios, pero un agente nunca es juez de su propio trabajo: el ejecutor no es quien evalúa.

La autonomía de cada uno se escribe en cuatro cosas:

1. **Límites**: lo que puede hacer, a cuántos, con qué tope y qué no puede tocar. El ejecutor de I02 puede enviar la oferta delimitada hasta un tope diario de contactos y nunca cambia precios.
2. **Aprobaciones** (*approvals*): qué acciones necesitan una persona antes de ejecutarse. Todo lo irreversible, todo lo que cambie sus propios límites y todo lo que toque a un cliente de forma nueva.
3. **Reversión** (*rollback*): cómo se deshace lo que hizo. Una oferta se retira en un día; un mensaje enviado no se retira, por eso los mensajes nuevos pasan por aprobación.
4. **Interruptor de apagado** (*kill switch*): una forma inmediata de detener al agente que cualquier dueño del sistema o el responsable de riesgos (T06) puede activar sin pedir permiso.

Y se gana la autonomía en una escalera de cuatro peldaños, con evidencia, igual que en el [capítulo 40](https://aaramirez.github.io/telco-red-de-sistemas/40-t03-ia-y-automatizacion.html): primero el **diseño**, donde el agente se describe pero no corre; después el **modo sombra**, donde calcula y registra pero no actúa, durante al menos cuatro semanas; luego **recomienda con aprobación**, donde actúa una persona que lo acepta o lo rechaza, durante al menos ocho semanas; y por último **ejecuta acotado**, dentro de límites y con registro. Pasar de un peldaño a otro requiere una prueba: en I02, el predictor corrió en sombra desde enero de 2027, y solo cuando su lista coincidió con los clientes que de verdad se fueron pasó a recomendar. Esta progresión sigue la lógica de la gestión de riesgos de IA que propone el [marco del instituto de estándares de Estados Unidos](https://www.nist.gov/itl/ai-risk-management-framework) y responde al riesgo de «agencia excesiva» (darle a un agente más permisos o libertad de los que necesita) que recoge la [lista de riesgos de OWASP (*Open Worldwide Application Security Project*)](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/).

*Diagrama: **La escalera de la autonomía.** Cuatro peldaños de izquierda a derecha. Diseño: el agente se describe y no corre. Modo sombra (al menos cuatro semanas): calcula y registra, no actúa; se sube cuando su resultado coincide con lo que ocurre. Recomendar con aprobación (al menos ocho semanas): una persona acepta o rechaza cada propuesta; se sube cuando la tasa de aceptación y el efecto lo justifican. Ejecutar acotado: el agente actúa dentro de límites escritos, con registro. Debajo de los cuatro peldaños, una banda que los atraviesa con las cuatro salvaguardas: límites, aprobaciones, reversión e interruptor de apagado. Un cartel recuerda: un agente nunca cambia sus propios límites.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html#12-diagrama-3))

Un ejemplo ilustrativo, con límites escritos para el agente ejecutor de I02:

| Pregunta | Respuesta del diseño |
|---|---|
| ¿Qué puede hacer? | Enviar la oferta delimitada y la explicación de la causa a los clientes de la lista que la dueña aprobó |
| ¿Cuánto? | Hasta un tope diario de contactos, fijado por Renata |
| ¿Qué no puede hacer? | Cambiar precios, dar descuentos distintos de la oferta, contactar a clientes fuera de la lista |
| ¿Qué necesita aprobación? | Cualquier mensaje con un texto nuevo; cualquier cambio de su tope |
| ¿Cómo se revierte? | La oferta se retira en un día; el agente se apaga con el interruptor |
| ¿Quién lo vigila? | Un agente evaluador distinto y la dueña, semanalmente |

> **Imagínalo así.** Piensa en un practicante de piloto. Primero mira desde el asiento trasero (modo sombra), luego vuela con el instructor que puede tomar los controles (recomendar con aprobación) y, solo después de muchas horas, vuela solo en condiciones acotadas: buen clima, un aeropuerto conocido, un plan de vuelo aprobado. Nadie lo deja cambiar su propio plan de vuelo en pleno aire. Con un agente digital pasa lo mismo: la autonomía se otorga por tramos y con evidencia, y se puede retirar.

## La cadencia: alertas diarias, revisión semanal, cierre mensual y revisión trimestral

Un tablero que nadie mira es un adorno, y uno que se mira todo el tiempo es una distracción. La **cadencia** (*cadence*) es la frecuencia con que se revisa cada cosa. En Fibra Ejemplo hay cuatro ritmos, y cada uno tiene una pregunta propia.

| Ritmo | Cuándo | Qué se mira | Quién | Qué sale |
|---|---|---|---|---|
| **Continuo** | Todos los días, sin reunión | Alertas de los indicadores y de los agentes | Las dueñas, solo si hay excepción | Una acción de nivel 1, 2 o 3 |
| **Semanal** | Cada lunes | La brecha por causa de cada sistema; D04, a las 9:00, los conflictos entre sistemas | Dueños y D04 (Osvaldo Reyes) | Decisiones registradas; conflictos cerrados |
| **Mensual** | Cierre el día 8 hábil; comité de resultados el segundo martes | Los resultados del mes contra los contratos, con el cierre conciliado | D02 (Alicia Ferrán), D03 y las dueñas | Ratificaciones, ajustes y pedidos de recursos |
| **Trimestral** | Al cerrar el trimestre | La estrategia, las metas, la arquitectura y lo aprendido | D01 (Alberto Lugo) y D05 (Silvana Ocampo) | Cambios de metas, de contratos o de sistemas |

La cadencia mensual tiene una **tensión** que conviene mirar de frente. El dato conciliado del mes (el que cuadra con la contabilidad) se cierra el día 8 hábil, pero el comité de D02 se fija el segundo martes. En 2027, sin contar feriados, el segundo martes cae **antes** del día 8 hábil en seis de los doce meses (febrero, marzo, mayo, junio, agosto y noviembre), coincide en dos (enero y octubre) y cae después en cuatro (abril, julio, septiembre y diciembre).

| Mes de 2027 | Día 5 hábil (lectura preliminar) | Segundo martes (comité) | Día 8 hábil (cierre conciliado) |
|---|---|---|---|
| Febrero | viernes 5 | martes 9 | miércoles 10 |
| Marzo | viernes 5 | martes 9 | miércoles 10 |
| Mayo | viernes 7 | martes 11 | miércoles 12 |
| Junio | lunes 7 | martes 8 | jueves 10 |
| Agosto | viernes 6 | martes 10 | miércoles 11 |
| Noviembre | viernes 5 | martes 9 | miércoles 10 |

La solución del caso es sencilla y evita mover el comité cada mes: el comité trabaja con la **lectura preliminar** (que sale el día 5 hábil, con las bajas y la brecha por causa) y D02 **ratifica por escrito el día 8 hábil** lo que dependa del dato conciliado. Lo que no depende del dato final (priorizar un diagnóstico, resolver un conflicto) se decide en el comité; lo que sí (declarar cumplida o incumplida una meta del mes) se ratifica después. Así, la cadencia no espera al contable, y la contabilidad no queda atrás.

*Diagrama: **La cadencia de un mes de Fibra Ejemplo, en agosto de 2027.** Una línea de tiempo de agosto con las reuniones de D04 y tres fechas de cierre. Cada lunes (2, 9, 16, 23 y 30), a las 9:00: reunión de D04 con los conflictos de los contratos. Viernes 6, día 5 hábil: sale la lectura preliminar de julio. Martes 10, segundo martes: comité de resultados de D02 con la lectura preliminar. Miércoles 11, día 8 hábil: cierre conciliado y ratificación escrita de D02. Debajo, una banda continua con las alertas diarias y, a la derecha, un recuadro trimestral con la revisión de D01 y D05 al cerrar el trimestre.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html#12-diagrama-4))

La cadencia no se elige por costumbre: se elige según **qué tan rápido cambia el dato** y **qué tan caro es llegar tarde**. Una brecha de churn crece a un ritmo de unas 4,5 bajas diarias de exceso (como en julio); revisarla una vez al mes significa enterarse, en promedio, 15 días tarde, o sea unas 70 bajas más. En cambio, revisar a diario un gasto que la contabilidad cierra una vez al mes no mejora nada: hay una reunión sin dato nuevo. El segundo laboratorio de este capítulo reproduce esas dos fuerzas.

> **Laboratorio interactivo: La cadencia**
>
> Mueve la frecuencia de revisión de I02, S02 y S03 y mira dos cosas a la vez: cuánto tarda en detectarse una brecha y cuántas horas de reunión cuesta. Busca la frecuencia que no revisa de más ni de menos.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html#12-lab-2

## Gestión por excepción: cada brecha con una decisión registrada

Los tableros no sirven si todo es una alerta. La **gestión por excepción** (*management by exception*) es la práctica de actuar solo cuando algo se sale de lo esperado: mientras un indicador esté dentro de su banda, nadie interviene; cuando se sale, **la brecha** (la distancia entre lo real y lo esperado) **termina siempre en una decisión registrada**, nunca en un comentario.

Veamos la brecha de julio de 2027, de punta a punta:

1. **La señal.** La lectura preliminar del viernes 6 de agosto muestra 613 bajas contra una meta interna de 475: un exceso de **138 bajas**. El límite estricto es el 0,5 % de la base (528 bajas con 105.636 clientes al inicio de julio), así que se superó también el límite, no solo la meta interna.
2. **La causa.** La brecha por causa muestra que el exceso está sobre todo en las fallas recurrentes: 180 bajas contra una meta de 95. Es información del nivel 3.
3. **La decisión en el nivel más bajo posible.** Renata puede decidir sola priorizar los diagnósticos de fallas con las lecturas semanales de G01. Pero para eso necesita horas de G01 y de mantenimiento (G02) que superan lo acordado en `CI-R014`: eso cruza a otro sistema, y la parte que necesita acuerdo la lleva al comité.
4. **El comité.** El martes 10 de agosto, el comité de resultados de D02 trabaja con la lectura preliminar. Alicia Ferrán acepta la propuesta y pide dos cosas: que D04 confirme con G01 y G02 las horas adicionales el lunes siguiente, y que la brecha se revise de nuevo en septiembre.
5. **La ratificación y el registro.** El miércoles 11, con el cierre conciliado (que confirma las 613 bajas), D02 ratifica por escrito y el resultado queda como **`DEC-I02-004`**: priorizar el diagnóstico de fallas con G01 y G02, con dueña, plazo y fecha de revisión.

Una decisión registrada lleva siempre cinco cosas: **qué** se decidió, **quién** decidió (y en qué nivel), la **evidencia** que se usó, las **alternativas** que se descartaron y **cuándo se vuelve a mirar**. Para la forma de escribir una decisión de arquitectura existe un formato conocido, el [registro de decisiones de arquitectura (ADR, *Architecture Decision Record*)](https://adr.github.io/), que inspira el del caso. Cuando la decisión depende de saber si una intervención funcionó, la evidencia incluye su **atribución** (*attribution*): cuánto del cambio se debe a la intervención y no a otras causas, como se midió con el grupo de control del piloto en el [capítulo 10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html). Con ello, un año después se puede responder por qué se hizo lo que se hizo.

*Diagrama: **Una excepción de punta a punta: julio de 2027.** Cinco cajas de izquierda a derecha. Viernes 6 de agosto: la lectura preliminar muestra 613 bajas contra 475, un exceso de 138. Causa: las fallas recurrentes aportan 180 contra 95. Nivel 3: Renata Silva decide priorizar el diagnóstico de fallas y necesita horas de G01 y G02. Martes 10: el comité de D02 acepta y D04 confirma las horas. Miércoles 11: el cierre conciliado confirma y D02 ratifica; queda registrado como `DEC-I02-004`, con revisión en septiembre.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html#12-diagrama-5))

> **En Fibra Ejemplo.** Un operador FTTH de la región tenía un comité semanal de retención con doce asistentes y un orden del día de veinte puntos. Después de tres meses, nadie recordaba qué se había decidido. Lo reemplazó por una regla: el comité solo trata las brechas que salieron de su banda, y cada una termina con una decisión escrita de una línea con dueño y fecha. La reunión bajó de dos horas a treinta minutos y la lista de decisiones abiertas se podía leer en una pantalla. Lo que más ayudó fue algo simple: si una decisión era de la dueña del resultado, ya no entraba al comité.

## Evitar la burocracia: no reemplazar la jerarquía por una matriz de comités

El riesgo de un modelo de sistemas es que cada sistema termine con su comité, cada relación con su reunión y cada contrato con su revisión. En unos meses, una persona que participa en tres sistemas puede pasar un tercio de su semana **en reuniones**. Ese es el modo en que un sistema de gobierno se vuelve lo que venía a reemplazar. Cinco reglas lo evitan.

1. **Decide la persona, no el comité.** El comité aconseja o ratifica; la decisión tiene un nombre al lado.
2. **Sin dato nuevo, no hay reunión.** Si el indicador no cambió desde la última vez, se cancela.
3. **Una reunión que dos veces seguidas no produce una decisión** se cancela o se rediseña.
4. **El nivel más bajo primero.** Lo que puede decidir la dueña no sube; lo que sube lleva una propuesta, no una pregunta.
5. **La jerarquía no desaparece.** El caso no reemplaza el organigrama: agrega los sistemas encima. Los jefes funcionales siguen cuidando su oficio; los dueños de sistemas cuidan los resultados. Cuando hay conflicto entre ambos, lo resuelve D04, no una reunión nueva.

Una forma de verificarlo es contar las horas. Si el compromiso de reuniones de una persona supera, por ejemplo, el 15 % de su semana, algo está mal. El [curso de equipos de alto desempeño](https://aaramirez.github.io/equipos-de-alto-desempeno/temario.html) trata cómo diseñar ritmos de trabajo que no se conviertan en ritual, y el [curso sobre agentes de IA para operadores](https://aaramirez.github.io/agentes-de-ia-para-operadores/) cubre los controles de autonomía con más detalle. La organización que no puede contestar «¿quién decide esto?» tiene demasiados comités; la que contesta «el comité» también.

> **En la práctica.** Las decisiones y sus niveles viven en el **registro ESM** (de *Enterprise System Management*, gestión de sistemas empresariales) del [capítulo 55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html): cada `DEC-<ID>-NNN` con su nivel, su dueño, su evidencia y su fecha de revisión. Los indicadores y las alertas salen de la **plataforma de datos**, y los agentes (con sus límites, su registro de cada llamada y su interruptor de apagado) corren en una **plataforma de agentes**, como se estudia en [«Plataforma agéntica empresarial»](https://aaramirez.github.io/plataforma-agentica-empresarial/). Ejemplos públicos del mercado a diciembre de 2026: **LangGraph** y **Strands Agents** para orquestar agentes con puntos de aprobación humana, **Camunda** o **n8n** para los flujos de escalamiento, **Metabase** o **Power BI** (herramientas de *Business Intelligence*, inteligencia de negocios) para el tablero de excepciones y una wiki o un repositorio de **Git** para el registro de decisiones. Un error frecuente es empezar por la herramienta: la regla «quién decide qué» se puede escribir en una hoja y empezar a usar hoy.

La idea clave: **Se decide en el nivel más bajo que tiene la información y la autoridad; se escala solo la excepción.**

### Pruébate

- **¿Cuáles son los cuatro niveles de decisión y quién decide en cada uno?**
  Respuesta: Nivel 1, automático (una regla o un agente dentro de límites); nivel 2, operativo (la persona que ejecuta); nivel 3, el dueño del resultado; nivel 4, gobierno (D01 a D04, según el caso).
- **Una decisión exige recursos que el dueño no tiene, ¿a quién sube?**
  Respuesta: A D03, asignación de recursos. Si cambia la meta o la fórmula sube a D02; si hay conflicto con otro sistema, a D04; si cambia la estrategia o la arquitectura, a D01 (D05 recomienda y D01 aprueba).
- **¿Por qué un agente nunca cambia sus propios límites?**
  Respuesta: Porque sería juez y parte: un agente que se sube el tope escapa del control para el que se diseñó. La decisión es de la dueña del resultado, con la revisión de riesgos de T06.
- **¿Qué cuatro peldaños recorre un agente antes de actuar solo?**
  Respuesta: Diseño (se describe, no corre), modo sombra (calcula y registra durante al menos cuatro semanas), recomendar con aprobación (una persona acepta o rechaza, al menos ocho semanas) y ejecutar acotado (dentro de límites escritos y con registro).
- **¿Cómo se resuelve que el comité mensual caiga antes del cierre conciliado?**
  Respuesta: El comité trabaja con la lectura preliminar (día 5 hábil) y D02 ratifica por escrito, el día 8 hábil, lo que dependa del dato conciliado.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Cómo se fijan las bandas de una gestión por excepción (por ejemplo, con gráficos de control) para que no suenen alarmas por simple ruido?
   Pista: busca «control chart limits sigma».
2. ¿Cómo se enlazan las decisiones cuando una reemplaza a otra (estado «reemplazada por», *superseded*) en un registro de decisiones?
   Pista: busca «ADR status superseded».
3. ¿Qué es el principio de subsidiariedad y se parece al «nivel más bajo que tiene la información»?
   Pista: busca «principio de subsidiariedad organizaciones».
4. ¿Qué es un «human in the loop» y cuándo es obligatorio en sistemas de IA?
   Pista: busca «human in the loop AI oversight» (supervisión humana de la inteligencia artificial).

### Para saber más

- [Marco de gestión de riesgos de IA del instituto de estándares de EE. UU.](https://www.nist.gov/itl/ai-risk-management-framework) · marco
- [Agencia excesiva, lista de riesgos de aplicaciones con IA](https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) · riesgo
- [Law of requisite variety](https://en.wikipedia.org/wiki/Law_of_requisite_variety) · concepto
- [Gestión por resultados con IA: agentes y autonomía](https://aaramirez.github.io/gestion-por-resultados/14-agentes-y-autonomia.html) · curso
