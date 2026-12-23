---
titulo: "Cómo se implementa un sistema: el método paso a paso"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 10 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Cómo se implementa un sistema: el método paso a paso

*El lunes 1 de febrero de 2027, a las 9:00, Renata Silva repasa con Alicia Ferrán una lista de cinco pruebas antes de lanzar el piloto de retención: el contrato firmado, las dos interfaces críticas, el procedimiento de la oferta, la forma de revertir y el grupo de control sorteado. Las cinco pasan, y esa tarde 6.000 clientes de riesgo alto empiezan a repartirse entre tratados y control. Este capítulo recorre el método que llevó hasta ese lunes: ocho pasos, los primeros noventa días semana por semana y los errores que dejan a un sistema en el papel. Harás dos laboratorios y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El lunes 1 de febrero de 2027, **Renata Silva**, la líder de retención de **Fibra Ejemplo** (el operador ficticio de fibra óptica de este caso, con unos 100.000 clientes; la historia y sus cifras son **ilustrativas**), tiene delante una lista corta. Es la última revisión antes de lanzar el piloto: ¿el contrato de resultados está firmado?, ¿están los acuerdos con red y con atención?, ¿existe el procedimiento de la oferta?, ¿se sabe cómo deshacer cada intervención?, ¿el **grupo de control** (*control group*, clientes parecidos a los tratados a los que no se les hace nada) está sorteado? Cinco preguntas, cinco respuestas con evidencia. Esa tarde empieza el piloto.

Ese lunes es el resultado de cuatro semanas de trabajo en paralelo y de un método. Este capítulo lo cuenta. **Una propuesta, no una norma:** los ocho pasos, sus nombres y sus criterios son el método que propone este caso; no los exige ningún estándar. Lo que sí tiene respaldo es la idea de pasar de una etapa a otra con puertas de revisión: es la lógica de los procesos por etapas y puertas (*stage-gate*, ver [«Phase-gate process»](https://en.wikipedia.org/wiki/Phase-gate_process)) y de las fases de vida de los sistemas de ingeniería que describe la guía de ingeniería de sistemas de la NASA ([NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/)). Cómo es la ficha que cada paso va llenando, lo explica el [capítulo 9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html).

## Antes de empezar: el resultado, el patrocinador y el dueño humano

Construir una casa empieza antes del primer ladrillo: hay que saber qué casa se quiere, quién paga y quién dirige la obra. Con un sistema pasa igual. Antes del paso 1 hay tres preguntas, y si una no tiene respuesta, no se empieza.

1. **¿Qué resultado y por qué ahora?** El resultado sale del [árbol de valor](https://aaramirez.github.io/telco-red-de-sistemas/14-el-arbol-de-valor.html) y de las metas de la dirección. En enero de 2027, la que más brecha tiene es el **churn** (la tasa de bajas): 1,5 % mensual contra un límite estricto de menos de 0,5 %.
2. **¿Quién es el patrocinador?** El **patrocinador** (*sponsor*) es quien consigue recursos y desbloquea conflictos: no hace el trabajo, lo hace posible. En I02 es **Alberto Lugo**, el director general.
3. **¿Quién es el dueño humano?** El **dueño del resultado** (*outcome owner*) es una persona, no un área ni un comité: **Renata Silva**, un rol nuevo. No es la jefa de todos los que contribuyen; necesita derechos efectivos sobre los recursos que se le comprometen. Una persona puede ser dueña de más de un sistema (Alberto lo es de S00 y D01; Mariana Lozano, de I01 e I04).

Con esas respuestas queda el orden: no se empieza por todos los sistemas a la vez. La prioridad que usa Fibra Ejemplo, como una secuencia de diseño y no como dependencias de inicio y fin, es D02, S01, S02, I02, I01, S03, T01 y D03. Se eligió I02 como primer sistema operativo por cuatro razones: tiene la brecha mayor, su resultado se mide cada mes, sus causas se pueden separar y el efecto de sus intervenciones se puede probar con un grupo de control. El método de este capítulo se aplica a cada sistema cuando le toca su ola, y el plan de implantación completo, con sus cinco olas, es del [capítulo 54](https://aaramirez.github.io/telco-red-de-sistemas/54-la-hoja-de-ruta.html).

*Diagrama: **Los ocho pasos, con quién y con qué prueba.** Ocho cajas en dos filas de cuatro, una por paso. Paso 1, definir: el contrato de resultados, con la dueña y D02; se cierra con línea base y fuente. Paso 2, modelar: las causas, con T01; se cierra con evidencia y dudas marcadas. Paso 3, diseñar: intervenciones, roles y contratos; se cierra con contratos firmados por ambos extremos. Paso 4, instrumentar: indicadores y agentes en sombra; se cierra con datos que cuadran. Paso 5, implementar: el piloto; se cierra con procedimientos y reversión. Paso 6, validar: el efecto contra control; se cierra con límites respetados. Paso 7, operar: la cadencia; se cierra con excepciones decididas. Paso 8, evolucionar: lo aprendido; se cierra con un cambio versionado.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html#10-diagrama-1))

Una aclaración sobre los plazos que verás en cada paso: son **plazos de esfuerzo** (en I02, 4 semanas para definir, 5 para modelar, 8 para diseñar, 8 para instrumentar, 16 para implementar y 4 para validar), es decir, el trabajo que lleva cada paso sumando a las personas que participan, y **no semanas de calendario**. Las etapas corren en paralelo mientras no dependan una de otra: por eso los primeros pasos caben en las 13 semanas de calendario de más abajo.

## Paso 1, definir: el contrato de resultados con su línea base y su fuente

**Qué se hace.** Se escribe el **contrato de resultados** (*outcome contract*, `OUTCOMES.md`): qué resultado se compromete, cómo se calcula, desde dónde se parte, hasta dónde se llega y qué no puede empeorar. **Quién:** la dueña, con D02 (gestión de resultados) y con T01 (datos), que revisa que el número se pueda calcular. **Cuánto tarda:** cuatro semanas de esfuerzo en I02, dos de ellas para la línea base. **Dónde vive:** el cálculo, en la plataforma de datos; el contrato, en el **registro ESM** (de *Enterprise System Management*, gestión de sistemas empresariales, la plataforma del [capítulo 55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html)).

La **línea base** (*baseline*) es el punto de partida con su fecha y su fuente. En I02 es el churn de diciembre de 2026: **1.500 bajas ÷ 100.000 clientes activos al inicio del mes = 1,5 %**. La fórmula parece obvia, pero tiene cuatro decisiones escondidas. ¿Se cuenta como baja una mudanza que se queda con el servicio en el domicilio nuevo? ¿Y el cliente que se va y vuelve en el mismo mes? ¿El denominador es la base al inicio o al final? ¿De dónde sale el dato, de BSS (pedidos de baja) o de CRM (motivos)? Las respuestas son parte del contrato: bajas del mes ÷ clientes activos al inicio del mes (la base se congela el día 1), una baja por cliente y motivo principal único. Las bajas salen del **BSS** (*Business Support Systems*, los sistemas de pedidos, productos y facturación) y los motivos del **CRM** (*Customer Relationship Management*, el sistema de la relación con el cliente), conciliados.

La **meta** (*target*) es estrictamente menor al 0,5 %: con 100.000 clientes, el máximo de bajas es 499, no 500; la meta interna de 0,45 % da 450. Los **límites** (*guardrails*) fijan lo que no se puede degradar: el margen por cliente retenido y las quejas por contacto. Y el contrato dice cuándo es éxito: seis meses seguidos bajo el 0,5 % sin deteriorar el margen.

**Se cierra** cuando la dueña aceptó el contrato, D02 validó la fórmula y la línea base tiene su fuente. **Error típico:** fijar la meta antes de comprobar que el dato existe. Si nadie puede calcular el churn de ayer, la meta es un deseo.

*Diagrama: **La línea base de I02 con su fórmula y su fuente.** A la izquierda, dos fuentes: el BSS, que aporta las bajas del mes, y el CRM, que aporta el motivo principal de cada baja; ambas se concilian. En el centro, la fórmula: 1.500 bajas del mes dividido entre 100.000 clientes activos al inicio del mes, igual a 1,5 %. A la derecha, el contrato: meta estrictamente menor al 0,5 % (máximo 499 bajas), meta interna 0,45 % y los límites de margen y de quejas.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html#10-diagrama-2))

## Paso 2, modelar: las causas, con su evidencia y lo que no se sabe

**Qué se hace.** Se explica qué mueve el resultado: el **modelo causal** (*causal model*, `CAUSAL_MODEL.md`) lista las causas con su signo, su **rezago** (*lag*, el tiempo que tarda un cambio en notarse), su grado de control y su evidencia, y marca lo que no se sabe. **Quién:** la dueña con T01; en I02, la analista Victoria Solís clasifica las bajas. **Cuánto tarda:** cinco semanas de esfuerzo. **Dónde vive:** CRM, tickets y cartera para clasificar; la plataforma de datos para el análisis.

El primer trabajo es contar bien: las 1.500 bajas de diciembre se clasifican por **causa principal, una por baja**, para que la suma cuadre. Salen seis causas: fallas recurrentes **450**, precio y competencia **330**, atención **255**, mora y desconexión **225**, mudanzas **150** y otras **90**. Un tercio de esas bajas era evitable con lo que Fibra Ejemplo ya tenía; la meta pide más (1.050 evitadas, el 70 %), y por eso hacen falta intervenciones nuevas. Con eso se escribe el modelo y se **propone la meta por causa**: fallas 90, precio 100, atención 60, mora 90, mudanza 80 y otras 30, que suman las 450 bajas de la meta interna (1.050 evitadas frente a la base). Todavía es una propuesta: el contrato las incorpora en `CR-I02 v2` (mayo, tras el piloto); la `v1` de enero solo trae «churn menor que 0,5 %».

| Causa | Bajas en diciembre de 2026 | Meta propuesta por causa | A evitar |
|---|---|---|---|
| Fallas recurrentes | 450 | 90 | 360 |
| Precio y competencia | 330 | 100 | 230 |
| Atención | 255 | 60 | 195 |
| Mora y desconexión | 225 | 90 | 135 |
| Mudanzas | 150 | 80 | 70 |
| Otras | 90 | 30 | 60 |
| **Total** | **1.500** | **450** | **1.050** |

Lo valioso del paso está en lo que se admite que no se sabe. Una mudanza o una oferta de la competencia pesan más que cualquier acción de Fibra Ejemplo; por eso esas dos metas son las más modestas. Y la relación de las causas con el resultado es una hipótesis hasta que se pruebe: el modelo no es un grafo de causas inventadas, sino una lista de apuestas con su evidencia y su duda.

**Se cierra** cuando las causas principales tienen signo, rezago y evidencia, y lo desconocido está marcado. **Error típico:** copiar un modelo de otra empresa sin datos propios.

*Diagrama: **De las 1.500 bajas de diciembre a la meta propuesta por causa.** Seis filas con dos barras cada una: las bajas de diciembre de 2026 y la meta propuesta por causa. Fallas recurrentes, de 450 a 90. Precio y competencia, de 330 a 100. Atención, de 255 a 60. Mora y desconexión, de 225 a 90. Mudanzas, de 150 a 80. Otras, de 90 a 30. El total baja de 1.500 a 450 y se evitan 1.050 bajas.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html#10-diagrama-3))

## Paso 3, diseñar: intervenciones, capacidades, roles, decisiones y contratos con los vecinos

**Qué se hace.** Para cada causa que se quiere mover, se diseña una **intervención** (*intervention*, una acción sobre una palanca) con su disparador, su costo, su efecto esperado y su criterio de reversión; luego se derivan las **capacidades** (*capabilities*) que hacen falta, los roles, las decisiones y los contratos con los sistemas vecinos. **Quién:** el diseñador de intervenciones del núcleo de I02, la dueña, los gerentes funcionales y los dueños de G01 (operación de red), G04 (atención al cliente), I05 (monetización), T01 (inteligencia empresarial) y T03 (inteligencia artificial y automatización). **Cuánto tarda:** ocho semanas de esfuerzo, repartidas entre varias personas.

I02 diseña cinco intervenciones: detectar el riesgo (`INT-I02-01`), corregir el servicio (`INT-I02-02`), ofrecer una oferta delimitada (`INT-I02-03`), dar facilidades de pago (`INT-I02-04`) y hacer seguimiento y experimentos (`INT-I02-05`). Las personas llegan con una dedicación acordada con su jefe funcional: la red aporta el 30 %, la automatización el 30 %, los precios el 25 %, la experiencia el 50 %, la cobranza el 25 % y los datos y la IA el 50 %. **Carlos Medina**, ingeniero de red, es el ejemplo de la **doble estructura**: su jefe funcional cuida su oficio y sus estándares, y Renata decide en qué aporta a retención durante el 30 % de su tiempo, con una ventana protegida. La dedicación no puede pasar del 100 % entre todos los sistemas; el [capítulo 8](https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html) lo desarrolla.

Los contratos con los vecinos son lo más lento. Cada uno es un **contrato de interfaz** (*interface contract*, ver el [capítulo 11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html)) con sus dos firmas: el de G01 exige un diagnóstico de fallas recurrentes en 4 horas hábiles; el de G04 manda a todo cliente que menciona la baja a la cola de retención en el mismo contacto. Y la **matriz de decisiones** dice qué decide el agente, qué decide el operador, qué decide la dueña y qué sube al gobierno (capítulo 12).

**Se cierra** cuando intervenciones, roles, decisiones y contratos están aprobados **por ambos extremos** y la carga es factible. **Error típico:** firmar un contrato con un vecino que no estuvo en la mesa. Un acuerdo que solo conoce una de las partes es una petición.

## Paso 4, instrumentar: datos, indicadores, alertas y agentes en modo sombra

**Qué se hace.** Se construye lo que permite ver: que los indicadores se calculen solos, con su fuente y su calidad; que las alertas terminen en una decisión; y que los **agentes de inteligencia artificial** (IA, *AI agents*, roles digitales de un sistema) corran primero en modo sombra. El **modo sombra** (*shadow mode*) es probar al agente con datos reales sin dejar que actúe: calcula, registra, y sus resultados se comparan con lo que luego ocurre. **Quién:** el equipo de T01 y T03. **Cuánto tarda:** ocho semanas de esfuerzo. **Dónde vive:** plataforma de datos y herramientas de **BI** (*Business Intelligence*, inteligencia de negocios) para los indicadores; plataforma de agentes con registro de cada llamada.

En I02, el churn diario y por causa se calcula sin intervención manual con tres semanas de trabajo del equipo de **Lorenzo Gil**. El agente predictor (`ag-i02-predictor`, de **Iván Carrasco**) arranca en modo sombra en enero: calcula cada noche el riesgo de baja de cada cliente y no actúa. Las alertas se definen de modo que terminen en una decisión: una zona con fallas repetidas, una mora temprana, un reclamo que se repite. Una alerta que solo informa es ruido.

Cuatro reglas de la instrumentación: la dato faltante se muestra como **desconocido**, no como cumplido; el indicador se concilia con la fuente oficial (si el churn y la contabilidad discrepan, se investiga antes de seguir); cada agente deja registro de lo que hace; y ningún agente cambia sus propios límites. La calidad del dato es el tema de [«Definir indicadores»](https://aaramirez.github.io/definicion-de-indicadores/10-calidad-del-dato.html).

**Se cierra** cuando el indicador se calcula solo y cuadra, y alguna alerta ya terminó en una decisión. **Error típico:** armar un tablero a mano una vez y llamarlo instrumentación.

## Paso 5, implementar: el piloto acotado, los procedimientos, la capacitación y la reversión

**Qué se hace.** Se pone a funcionar una versión pequeña, con las personas capacitadas y la forma de deshacerlo. Un **piloto** (*pilot*) acotado limita el riesgo: pocos clientes, dos centrales, una fecha de fin. **Quién:** la dueña y quienes ejecutan: la cola de retención en Contacto Uno (el centro de contacto tercerizado), con **Lucía** y la supervisora **Mónica**; **Paloma Ríos** capacita. **Cuánto tarda:** 16 semanas de esfuerzo: el piloto dura 13, más dos de capacitación y una para escribir cómo se revierte.

El piloto de I02 va del **lunes 1 de febrero al domingo 2 de mayo de 2027**, en las centrales Norte y Sur. El agente predictor, todavía en sombra, entrega la lista de **6.000 clientes con riesgo alto**. Se sortean al azar **4.800 tratados y 1.200 de control**: los primeros reciben las intervenciones y los segundos no, para comparar después. Los tratados reciben contacto en 48 horas, la oferta delimitada (un descuento del 20 % por seis meses, dentro de los límites de I05) o el diagnóstico de la falla con G01.

La **reversión** (*rollback*) se escribe antes de empezar, intervención por intervención: cómo se apaga, quién puede apagarla y cuánto tarda. Una oferta que se puede retirar en un día es un experimento; una que se anunció a toda la base, no. Y la capacitación no es una charla: la cola de retención tiene un procedimiento escrito con lo que puede ofrecer y lo que debe escalar. Además, el sistema nunca obstaculiza una baja legítima: retener no es impedir.

**Se cierra** cuando el piloto corre con procedimientos, capacitación y reversión ensayada. **Error típico:** lanzar a toda la base «porque ya está listo».

*Diagrama: **El diseño del piloto de I02.** De izquierda a derecha: 6.000 clientes de riesgo alto según el agente predictor en modo sombra, del lunes 1 de febrero al domingo 2 de mayo de 2027, en las centrales Norte y Sur. Se sortean al azar en 4.800 tratados y 1.200 de control. A los 90 días, las bajas son 288 entre los tratados (6,0 %) y 114 entre los de control (9,5 %): una diferencia de 3,5 puntos porcentuales. Abajo, el costo de las intervenciones: US$38.000.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html#10-diagrama-4))

## Paso 6, validar: el efecto con grupo de comparación y los límites respetados

**Qué se hace.** Se pregunta si lo que se hizo produjo el cambio, y la respuesta se compara con lo que habría pasado sin hacerlo. **Quién:** un evaluador del sistema con Victoria Solís, y S01 (Amalia Cortés) para los límites de margen. **Cuánto tarda:** cuatro semanas de esfuerzo en I02, que empiezan durante el piloto. **Dónde vive:** `EVALUATION.md` y la plataforma de datos.

El problema es que un antes y un después no prueban nada: el churn puede bajar por una buena temporada o un competidor que sube precios. Por eso el piloto trae un grupo de control: clientes elegidos al azar, parecidos a los tratados, a los que no se les hizo nada. La diferencia entre ambos es el efecto atribuible.

En I02, a 90 días, **6,0 % de los tratados se dio de baja contra 9,5 % del control**: una diferencia de **3,5 puntos porcentuales** (pp). Como la muestra es finita, ese número tiene un margen de error: el **intervalo de confianza del 95 %** va de **1,7 a 5,3 pp**. Como el intervalo no incluye el cero, es **evidencia, no ruido**. Con las cuentas: 3,5 pp de 4.800 tratados son 168 bajas evitadas; el piloto costó US$38.000 en intervenciones, así que cada baja evitada costó unos **US$226**. Cada cliente retenido deja US$36,52 de ingreso reconocido al mes (US$42 de **ARPU**, *Average Revenue Per User*, ingreso promedio por cliente, con impuesto, divididos entre 1,15): 168 clientes son unos US$6.100 al mes, y el costo se recupera en poco más de seis meses si esos clientes se quedan. Es una cuenta simple del ingreso, no del margen.

Además se comprueban los límites: el margen por cliente retenido y las quejas por contacto. Una mejora que viola un límite no es éxito. El **lunes 10 de mayo**, con esa evidencia, Renata decide ampliar el piloto a las ocho centrales (`DEC-I02-002`). Cómo se prueba un efecto sin experimento está en [«Analítica de datos para el negocio»](https://aaramirez.github.io/analitica-de-negocio/) y cómo se comprueban los beneficios, en el [capítulo 12 de «Gestión por resultados con IA»](https://aaramirez.github.io/gestion-por-resultados/12-beneficios-comprobados.html).

### Práctica (en la terminal): Medir el efecto de un piloto con su intervalo de confianza

Vas a calcular con Python (solo la biblioteca estándar, sin instalar nada) la diferencia entre tratados y control del piloto de I02, su intervalo de confianza del 95 % y el costo por baja evitada. Guarda el script como `piloto.py`:

```
from math import sqrt

def comparar(n_t, bajas_t, n_c, bajas_c):
    p_t, p_c = bajas_t / n_t, bajas_c / n_c
    dif = p_c - p_t
    error = sqrt(p_t * (1 - p_t) / n_t + p_c * (1 - p_c) / n_c)
    return p_t, p_c, dif, dif - 1.96 * error, dif + 1.96 * error

p_t, p_c, dif, bajo, alto = comparar(4800, 288, 1200, 114)
print(f"Tratados {p_t:.1%} y control {p_c:.1%}")
print(f"Diferencia {dif * 100:.1f} pp, intervalo de 95 %: de {bajo * 100:.1f} a {alto * 100:.1f} pp")
evitadas = dif * 4800
print(f"Bajas evitadas: {evitadas:.0f}; costo por baja evitada: US$ {38000 / evitadas:.0f}")
print("Hay evidencia de efecto" if bajo > 0 else "Puede ser ruido")
```

```
# Windows
python piloto.py

# macOS y Linux
python3 piloto.py
```

1. Ejecuta el script. Debes ver 6,0 % y 9,5 %, una diferencia de 3,5 pp con un intervalo de 1,7 a 5,3 pp, 168 bajas evitadas y un costo de US$226 por baja evitada.
2. Cambia las bajas del control de `114` a `90` (7,5 %). La diferencia baja a 1,5 pp y el intervalo ya incluye el cero.
3. Vuelve a `114` y reduce el piloto a un cuarto de clientes: `comparar(1200, 72, 300, 28.5)`. La diferencia es la misma, pero el intervalo se ensancha.

**Qué observar:** el efecto es el mismo número, pero lo que cambia la decisión es el intervalo. Con pocos clientes, 3,5 pp pueden ser ruido; con 6.000 son evidencia. Por eso el piloto se dimensiona antes de lanzarlo. Las cifras del script usan punto decimal porque así imprime Python; en la página se escriben con coma.

**Se cierra** cuando el efecto se probó contra una comparación y los límites se respetaron. **Error típico:** celebrar que el churn bajó sin preguntar contra qué se compara.

## Paso 7, operar: la cadencia, las excepciones y las decisiones registradas

**Qué se hace.** Se pasa del piloto a la rutina: el sistema se mide, se revisa y se corrige con una **cadencia** (*cadence*) fija, y cada **excepción**, una brecha que se sale de lo esperado, termina en una decisión registrada. **Quién:** la dueña y su núcleo de cinco roles. **Cuánto tarda:** continuo; en I02, la prueba final son seis meses seguidos bajo el 0,5 %. **Dónde vive:** el tablero del sistema y el registro de decisiones.

La cadencia de I02 es diaria para las señales, semanal para la brecha por causa, y mensual para el cierre y el comité de resultados de D02; el [capítulo 12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html) la fija para todos. Lo que distingue al paso 7 del piloto es una disciplina: **cada brecha con una decisión registrada**, con su dueña y su horizonte. Cuando el tablero de julio mostró 613 bajas contra una meta interna de 475, el exceso de 138 estaba sobre todo en fallas recurrentes (180 contra 95). La decisión quedó escrita como `DEC-I02-004`: priorizar el diagnóstico de fallas con G01 y G02.

El paso 7 todavía no es éxito. A diciembre de 2027, I02 lleva cuatro meses seguidos bajo el 0,5 % (septiembre a diciembre), pero el criterio de seis solo se cumpliría en febrero de 2028; por eso la etapa 7 sigue abierta. **Error típico:** declarar éxito al primer mes bueno.

## Paso 8, evolucionar: lo aprendido cambia procesos, políticas, modelos y el propio sistema

**Qué se hace.** Lo aprendido vuelve a cambiar algo: una regla, un modelo, una oferta, un contrato o el propio sistema. **Quién:** la dueña, el evaluador, T08 (aprendizaje y mejora) y D05 (adaptación de la arquitectura). **Cuánto tarda:** trimestral. **Dónde vive:** `LEARNING.md` y el control de versiones.

Un **aprendizaje** (`APR-I02-001`) se escribe con su evidencia, su cambio propuesto, su dueño y su verificación futura. Ejemplo ilustrativo: la oferta del 20 % retiene bien a quienes se quejan del precio, pero casi no a quienes tienen fallas recurrentes; en ellos retiene el diagnóstico en 4 horas. Eso cambia la política de ofertas (con I05) y versiona el modelo causal. A diciembre de 2027, I02 ya pasó a T08 la evidencia de sus intervenciones (relación R073), pero no ha cerrado el cambio de política ni la revisión con D05 sobre si el sistema debe dividirse o fusionarse con otro: por eso la etapa 8 sigue abierta.

Un sistema que alcanza su meta **no se desmantela**: pasa a modo de mantenimiento. Si I02 llega al 0,45 % sostenido, sigue operando, porque el churn vuelve a subir cuando se deja de cuidar.

**Error típico:** escribir lecciones aprendidas que nadie aplica. Si el aprendizaje no cambió nada, no es aprendizaje: es un acta.

> **En Fibra Ejemplo.** En una de las primeras semanas del piloto, un agente de la cola de retención ofreció el descuento a un cliente que llamaba por una falla recurrente. El cliente aceptó, y tres semanas después se dio de baja igual. El control de calidad de Mónica lo detectó en la revisión semanal: la oferta tapaba una causa que no era de precio. Desde entonces, el procedimiento pide primero consultar si el cliente tiene tres o más fallas en 30 días (la lista que entrega G01) y, si la tiene, escalar el diagnóstico antes de ofrecer nada.

## Los primeros 90 días de un sistema en Fibra Ejemplo, semana por semana

Los noventa días no son «los noventa días para terminar el sistema»: son los que lleva dejarlo **operativo en piloto**, con las etapas 1 a 4 al día y la 5 en marcha. Así fueron los de I02, del lunes 4 de enero (el día en que la dirección fijó las metas) al domingo 4 de abril de 2027. Casi todo corre en paralelo; lo que no puede paralelizarse se ve en la tabla.

| Semana | Del… al… | Qué pasa | Quién |
|---|---|---|---|
| 1 | 4 al 10 de enero | Se nombra a la dueña; arranca la línea base y la clasificación de las bajas de diciembre | Alberto Lugo, Renata Silva, Victoria Solís |
| 2 | 11 al 17 de enero | Línea base cerrada (1,5 %); clasificación cerrada; el predictor empieza en sombra; arranca el churn diario; comienzan los contratos con los vecinos | Renata, Lorenzo Gil, Iván Carrasco |
| 3 | 18 al 24 de enero | Se firma `CR-I02` v1 (solo con la meta de churn); modelo causal y diseño de las cinco intervenciones; se acuerdan las dedicaciones; se capacita a la cola | Renata, Alicia Ferrán, Paloma Ríos |
| 4 | 25 al 31 de enero | Quedan firmados `CI-R014` y `CI-R018`; matriz de decisiones y reversión escritas; sorteo de tratados y control | Renata, Víctor Montoya (G01), Lidia Paz (G04) |
| 5 | 1 al 7 de febrero | **Lunes 1 de febrero: arranca el piloto**; metas por causa propuestas y alertas | Renata, Lucía y la cola en Contacto Uno |
| 6 | 8 al 14 de febrero | Martes 9: primer comité de resultados (con el cierre preliminar de enero); miércoles 10: cierre de enero conciliado, 1,50 % | Alicia Ferrán, Amalia Cortés |
| 7 a 9 | 15 de febrero al 7 de marzo | El piloto corre; lectura semanal de la brecha por causa; los contratos con I05, T01 y T03 pasan de versión mínima a completa | Renata y el núcleo |
| 10 | 8 al 14 de marzo | Miércoles 10: cierre de febrero conciliado, 1,30 % (1.304 bajas); primera mejora del procedimiento | Renata, Mónica |
| 11 a 13 | 15 de marzo al 4 de abril | El piloto sigue (semana 9 de 13 al terminar); se prepara la evaluación; día 90 | Renata, Victoria Solís |

Dos cosas se aprenden de la tabla. Primero, que el lanzamiento no esperó a que todo estuviera cerrado: los contratos críticos (con G01 y con G04), la reversión y el grupo de control sí tenían que estar; los de I05, T01 y T03 se firmaron en versión mínima y se completaron con el piloto en marcha. Y segundo, que el calendario es apretado: Renata está al 90 y al 95 % de su tiempo en las semanas 3 y 4, que es justo la ventana donde el plan no admite un solo imprevisto. El laboratorio de abajo reproduce ese plan y deja moverlo.

La evaluación, el paso 6, no espera a que termine el piloto: empieza durante él (desde mediados de abril, a cuatro semanas de la decisión) con la preparación de la comparación y la revisión de límites, y las bajas a 90 días de cada cohorte (tratados y control) se leen cuando se cumplen, hasta el domingo 2 de mayo. La decisión de ampliarlo se toma el lunes 10.

*Diagrama: **Los primeros 90 días de I02 en 13 semanas.** Un calendario de las semanas 1 a 13 (del 4 de enero al 4 de abril de 2027) con barras por trabajo: nombrar a la dueña (semana 1), línea base y clasificación de bajas (semanas 1 y 2), contrato (semana 3), modelo causal y diseño (semanas 3 y 4), contratos con los vecinos (semanas 2 a 4), churn diario (semanas 2 a 4), predictor en sombra (semanas 2 a 5), capacitación (semanas 3 y 4), matriz de decisiones y reversión (semana 4) y el piloto, desde la semana 5. Una marca vertical indica el lanzamiento del lunes 1 de febrero.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html#10-diagrama-5))

> **Laboratorio interactivo: El plan de 90 días**
>
> Elige un sistema (I02, I01 o S03) y mira su plan de referencia en 13 semanas. Mueve el inicio de cada paso con su deslizador: un borde punteado con un signo de exclamación marca un paso que arranca antes de que termine el que necesita, y la carga de cada persona se pinta de naranja suave cuando pasa del 80 % de su tiempo y de naranja fuerte cuando pasa del 100 %. Prueba «Todo en la semana 1» y después busca un plan sin conflictos.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html#10-lab-1

## Los errores que lo dejan en el papel: documentar en vez de operar, nombrar un comité en vez de un dueño, automatizar antes de medir

Casi todos los sistemas que fracasan lo hacen por una de tres razones, y las tres se pueden detectar con una pregunta.

**Documentar en vez de operar.** Los trece documentos están completos, bien escritos y aprobados, y ninguno de los indicadores se calcula solo. Es el error más cómodo, porque el avance se ve (hay archivos) y la gente lo celebra. La pregunta: **¿qué dato se calculó solo la semana pasada y qué decisión terminó con él?** Si no hay respuesta, el sistema está en el papel.

**Nombrar un comité en vez de un dueño.** Cuando un resultado «es de todos», es de nadie: las decisiones esperan la reunión y nadie responde por la brecha. Un comité puede asesorar, pero el dueño es una persona. La pregunta: **¿quién pierde el sueño si el churn de este mes sube?** Si la respuesta es «el comité», no hay dueño.

**Automatizar antes de medir.** Se pone un agente o una regla a actuar sobre una situación que nadie midió. Si el predictor de abandono contacta a miles de clientes sin que nadie sepa cuántos se habrían quedado igual, lo único que se sabe es que se hicieron contactos. La pregunta: **¿qué grupo de comparación dirá si sirvió?** Por eso los agentes pasan por modo sombra y luego por recomendación con aprobación, antes de ejecutar algo acotado.

A estos se suman dos más frecuentes en un telco: **crear un departamento por sistema** (el caso no borra el organigrama: le agrega los sistemas) y **sobrecargar a las mismas personas** (si las mismas diez personas son el 30 % de siete sistemas, nadie hace bien ninguno). El segundo se mide con una suma: cada persona tiene un 100 % y todos los compromisos tienen que caber.

*Diagrama: **Tres errores y la pregunta que los detecta.** Tres filas. «Documentar en vez de operar»: trece documentos completos y ningún indicador que se calcule solo; pregunta: qué dato se calculó solo la semana pasada y qué decisión terminó con él. «Nombrar un comité en vez de un dueño»: el resultado es de todos; pregunta: quién pierde el sueño si el churn de este mes sube. «Automatizar antes de medir»: un agente que contacta clientes sin grupo de comparación; pregunta: qué grupo de comparación dirá si sirvió.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html#10-diagrama-6))

> **Laboratorio interactivo: ¿Implantado o documentado?**
>
> Marca las pruebas que hay de un sistema (doce, en cuatro grupos: se mide solo, se decide, se corrige y se sostiene) y mira si opera de verdad. Compara tres casos de Fibra Ejemplo: un expediente copiado de la plantilla, I02 y G05 en diciembre de 2027, y arma el tuyo.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html#10-lab-2

> **En la práctica.** El método no necesita una herramienta nueva para empezar: un repositorio de **Git** con los documentos en Markdown, una hoja de ruta de 13 semanas y una reunión semanal bastan. Lo que sí necesita es una plataforma de datos que calcule el indicador solo. Ejemplos públicos del mercado a diciembre de 2026: **PostgreSQL** como almacén, **dbt** para transformar los datos, **Apache Airflow** para programar el cálculo diario, **Metabase** o **Power BI** para el tablero, **n8n** o **Camunda** como motores de flujo para las alertas que terminan en una tarea, y **LangGraph** o **Strands Agents** para ejecutar los agentes con registro de cada llamada. Los contratos, el modelo causal, las decisiones y las evaluaciones viven en el registro ESM del [capítulo 55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html). Para un caso con más detalle sobre el piloto de 90 días en general, ve [«Gestión por resultados con IA»](https://aaramirez.github.io/gestion-por-resultados/16-el-piloto-de-90-dias.html).

La idea clave: **Un sistema está implantado cuando opera, se mide y se corrige solo, no cuando su documento está completo.**

### Pruébate

- **¿Por qué la dueña de un sistema tiene que ser una persona y no un comité?**
  Respuesta: Porque un comité asesora, pero no responde: cuando la brecha aparece nadie decide. La dueña es quien pierde el sueño si el resultado se desvía y tiene derechos efectivos sobre los recursos comprometidos.
- **¿Por qué un «antes y después» no prueba que la intervención funcionó?**
  Respuesta: Porque el resultado pudo cambiar por otras causas (temporada, competencia, precios). El grupo de control comparte esas causas y solo se diferencia en que no recibió la intervención.
- **En el piloto de I02, 3,5 pp de diferencia sobre 4.800 tratados, ¿cuántas bajas se evitaron?**
  Respuesta: 0,035 × 4.800 = 168 bajas en 90 días, con un costo de US$38.000, es decir unos US$226 por baja evitada.
- **¿Por qué el lanzamiento del piloto no esperó a que todos los contratos estuvieran firmados?**
  Respuesta: Porque los críticos (con G01 y G04), la reversión y el grupo de control sí estaban; los demás se completaron con el piloto en marcha, en versión mínima. Las etapas se cierran en orden, pero se trabajan en paralelo.
- **¿Qué le pasa a un agente en modo sombra y por qué se empieza así?**
  Respuesta: Calcula y registra lo que haría, pero no actúa. Así se mide su acierto con datos reales sin riesgo para los clientes.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es el intervalo de confianza de una diferencia de proporciones y por qué se usa 1,96?
   Pista: busca «intervalo de confianza diferencia de proporciones 1,96».
2. ¿Qué es la asignación estratificada y cuándo conviene sortear por central o por plan en vez de sortear a todos juntos?
   Pista: busca «stratified random assignment experiment».
3. ¿Qué es el poder estadístico de una prueba y cómo se calcula cuántos clientes hacen falta antes de lanzar un piloto?
   Pista: busca «sample size calculation two proportions power».
4. ¿Qué es el límite de trabajo en curso (WIP, *work in progress*) y por qué ayuda a no sobrecargar a las personas?
   Pista: busca «work in progress limit kanban».

### Para saber más

- [Phase-gate process](https://en.wikipedia.org/wiki/Phase-gate_process) · concepto
- [NASA Systems Engineering Handbook](https://www.nasa.gov/reference/systems-engineering-handbook/) · manual
- [Gestión por resultados con IA: el piloto de 90 días](https://aaramirez.github.io/gestion-por-resultados/16-el-piloto-de-90-dias.html) · curso
- [Analítica de datos para el negocio](https://aaramirez.github.io/analitica-de-negocio/) · curso
