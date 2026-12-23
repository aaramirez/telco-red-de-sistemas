---
titulo: "Qué no es un sistema: actividad, proceso, proyecto, departamento, software, automatización y agente"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 06 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Qué no es un sistema: actividad, proceso, proyecto, departamento, software, automatización y agente

*En la primera semana de 2027, Alicia Ferrán recibe más de cincuenta propuestas de «sistemas» para registrar: el BSS, la campaña de diciembre, el bot de WhatsApp, el NOC, el proyecto de Los Robles. Para decidir cuáles lo son, escribe una prueba de cinco preguntas. Este capítulo la presenta, la aplica a diez cosas que se confunden con un sistema y termina con veinte frases de Fibra Ejemplo para que la uses tú. Harás dos laboratorios y una práctica en la terminal.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

**Caso de estudio ficticio.** Fibra Ejemplo y todo lo que se cuenta de ella son inventados para enseñar. El miércoles 6 de enero de 2027, **Alicia Ferrán**, la nueva gerente de gestión de resultados (el sistema D02), abre su correo y encuentra cincuenta y tantas propuestas. Después de la reunión de la dirección, cada gerente quiere que su tema se registre como un «sistema» del nuevo modelo: el **BSS** (*Business Support Systems*, el software de clientes, órdenes y facturación), el **NOC** (*Network Operations Center*, el centro de operaciones de red), el bot de WhatsApp, la campaña de diciembre, el proyecto de Los Robles, el robot de cobranza, el agente predictor de **IA** (*inteligencia artificial*, *artificial intelligence*), el comité de resultados. Todas suenan importantes. Si las acepta todas, el modelo será un catálogo de cosas con nombre bonito y ningún resultado. Si las rechaza sin criterio, tendrá cincuenta gerentes enojados.

Alicia necesita una regla que cualquiera pueda aplicar con un sí o un no. Esa regla es **la prueba de los cinco rasgos**, y es el centro de este capítulo. Es una propuesta del caso, no una norma: se apoya en ideas con antecedentes, como la de Donella Meadows (*Thinking in Systems*, 2008) de que un sistema se define por sus elementos, sus conexiones y su propósito, y en la gestión por objetivos de Peter Drucker (*The Practice of Management*, 1954), que ya proponía dirigir por los resultados esperados y no por las tareas. Los 35 sistemas del mapa (el capítulo [16](https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html) los lista) son los que superan esta prueba cuando están completos; en diciembre de 2027 varios todavía se completan. Todo lo demás sigue existiendo y siendo útil, solo que como pieza de un sistema.

## La prueba de los cinco rasgos: resultado propio, dueño, modelo causal, ciclo cerrado e interfaces con contrato

Para que algo cuente como sistema en este caso tiene que contestar que sí a cinco preguntas. Se llaman **rasgos** y se numeran del 1 al 5. Cada expediente de los 35 sistemas empieza citando que la pasó.

1. **Resultado propio** (*own outcome*). ¿Hay un **resultado** (*outcome*), un cambio verificable de valor con **línea base** (*baseline*, el punto de partida) y **meta** (*target*), que este sistema y solo este produce? «Hacer campañas» no lo es. «Bajar las bajas mensuales de 1,5 % a menos de 0,5 %» sí.
2. **Dueño** (*outcome owner*). ¿Una persona responde por ese resultado y tiene autoridad sobre las prioridades y los recursos que se comprometen? Una persona, no un área, no un comité.
3. **Modelo causal** (*causal model*). ¿Se sabe, con evidencia y diciendo lo que no se sabe, qué factores mueven el resultado, con qué signo y con qué demora? Es la diferencia entre «creemos que el precio afecta» y «las bajas por precio fueron 330 en diciembre».
4. **Ciclo cerrado** (*closed loop*). ¿El sistema mide el resultado, lo compara con la meta, decide, interviene, evalúa y aprende, una y otra vez? El capítulo [7](https://aaramirez.github.io/telco-red-de-sistemas/07-el-sistema-orientado-a-resultados.html) lo desarrolla.
5. **Interfaces con contrato** (*interface contracts*). ¿Lo que recibe de otros sistemas y lo que les entrega está pactado, con un dueño en cada extremo? Por ejemplo, el contrato `CI-R014`: G01 diagnostica en cuatro horas hábiles las fallas recurrentes que le señala I02.

Un resultado sin dueño es una aspiración. Un dueño sin resultado es un cargo. Un resultado con dueño pero sin ciclo es un informe que se lee y no corrige. Y todo eso, sin interfaces, es un sistema que no sabe de qué depende. Por eso los cinco van juntos.

*Diagrama: **La prueba de los cinco rasgos.** Cinco preguntas en fila: resultado propio, dueño, modelo causal, ciclo cerrado e interfaces con contrato (los rasgos 1, 2 y 4, en azul, son los que no pueden faltar). Debajo, tres veredictos: cinco sí es un sistema; sí en los rasgos 1, 2 y 4 pero falta el 3 o el 5 es un sistema incompleto, que se completa; no en el 1, el 2 o el 4 es una pieza de un sistema.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html#06-diagrama-1))

El veredicto tiene tres salidas, no dos, porque en la vida real casi todo sistema nace incompleto:

- **Sistema**: cumple los cinco.
- **Sistema incompleto**: tiene resultado propio, dueño y ciclo cerrado, pero le falta el modelo causal o el contrato de interfaz. Se **completa**, no se rehace.
- **Pieza de un sistema**: le falta el resultado propio, el dueño o el ciclo cerrado. Es útil, pero su valor está en el sistema al que sirve.

*Diagrama: **Diez cosas contra los cinco rasgos.** Una fila por cosa (una actividad, un proceso, un proyecto, un departamento, un software, una automatización, un agente de IA, un indicador o comité, una capacidad y, abajo, un sistema) y una columna por rasgo, con una marca de sí, en parte o no. Solo la fila de la retención (I02) cumple los cinco; las demás son piezas útiles, que se verán una por una en las secciones que siguen.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html#06-diagrama-2))

Una advertencia: la prueba mira lo que **existe**, no lo que está dibujado. Una empresa que tiene la ficha del sistema llena y nadie que mida mes a mes no pasa la prueba. En el capítulo [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) hay una forma de verificar, con pruebas, que lo escrito funciona.

## Actividad, tarea y entregable: lo que se hace y lo que se produce no son el resultado

> **Imagínalo así.** En un restaurante, cocinar es la actividad; el plato servido, el entregable; el cliente que vuelve la semana siguiente, el resultado. Un cocinero puede cocinar sin parar y vaciar el local. Contar platos servidos no dice si la gente volvió.

Una **actividad** (*activity*) es algo que alguien hace: llamar a un cliente, visitar una casa, enviar un **SMS** (*Short Message Service*, mensaje de texto). Una **tarea** (*task*) es una actividad concreta y acotada. Un **entregable** (*output*) es lo que esa actividad produce: la llamada hecha, la **ONT** (*Optical Network Terminal*, el equipo óptico de la casa) instalada, el mensaje enviado. El **resultado** es lo que cambia por haberlo hecho: el cliente se queda, el ingreso no se pierde.

Ninguna de las tres cumple el rasgo 1. El piloto de retención de febrero a mayo de 2027 lo muestra bien: se llamó y se ofreció algo a **4.800** clientes con riesgo alto y se gastaron **US$38.000** en intervenciones (actividad y entregable). El resultado fue otra cosa: a 90 días, las bajas fueron del **6,0 %** en los tratados contra el **9,5 %** en un **grupo de control** (*control group*: clientes parecidos a los tratados, a los que no se llamó) de 1.200 clientes, **3,5 puntos porcentuales (pp)** menos. Si hubieran medido solo llamadas, habrían reportado éxito aunque nadie se quedara.

*Diagrama: **Tres escalones y un solo logro.** La actividad (llamar a un cliente con riesgo alto), el entregable (4.800 clientes tratados, 4.800 llamadas, US$38.000 en intervenciones) y el resultado (bajas a 90 días de 6,0 % contra 9,5 % del grupo de control: 3,5 pp menos). Solo el tercero cuenta como logro; los dos primeros dicen cuánto se trabajó.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html#06-diagrama-3))

Esto no es un argumento contra la actividad: es el medio. Es un argumento contra medirla como si fuera el fin. Las metas de «volumen de actividad» (llamadas por hora, tickets cerrados, visitas por día) premian trabajar, no lograr. Los capítulos [8](https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html) y [12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html) vuelven sobre el daño que hacen.

## Proceso y flujo de trabajo: la secuencia de pasos es una pieza del sistema, no el sistema

Un **proceso** (*process*) es una secuencia repetible de pasos que transforma una entrada en una salida: el **alta** de un cliente, de la venta a la activación, tiene ocho pasos (pedido, factibilidad, agenda, instalación, activación en la **OLT** (*Optical Line Terminal*, terminal de línea óptica: el equipo de la central al que se conecta la casa), alta en el **RADIUS** (*Remote Authentication Dial-In User Service*, el servidor que autentica la conexión del cliente), verificación y factura). Un **flujo de trabajo** (*workflow*) es ese mismo proceso ejecutado en un programa que mueve la tarea de una persona a otra. Se modela con notaciones como **BPMN** (*Business Process Model and Notation*, notación para modelar procesos de negocio) y se ejecuta en motores de flujo; a diciembre de 2026, y solo como ejemplos del mercado, están Camunda, Temporal y n8n. La figura siguiente dibuja ese alta como flujo.

*Diagrama: **El alta de un cliente, de la venta a la primera factura.** Arriba están los participantes (el cliente, el BSS, la cuadrilla de instalación, la OLT y el RADIUS); de cada uno baja una línea de vida y el tiempo corre hacia abajo. Las flechas numeradas ①–⑦ son los pasos (factibilidad y agenda comparten la flecha ②) y a la derecha están las tres fases: venta, instalación y servicio. El proceso termina cuando hay servicio y factura, no cuando el cliente se queda.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html#06-diagrama-4))

El proceso tiene un dueño de proceso, tiene interfaces entre pasos y suele medirse (tiempo de ciclo, errores). Pero no tiene un resultado de negocio propio: el alta termina cuando el servicio está activo, no cuando el cliente se queda. Esa es la diferencia. Mejorar el proceso puede **no mejorar el resultado**: si instalar es la restricción de 1.800 altas al mes, acelerar el paso de factibilidad deja el total igual (la teoría de restricciones de Goldratt, que se ve en el capítulo [4](https://aaramirez.github.io/telco-red-de-sistemas/04-gestion-por-resultados-y-estructuras.html)). El sistema de adquisición (I01) contiene el proceso del alta y además responde por cuántos de los clientes nuevos siguen activos a los 90 días.

La regla práctica: **el proceso es una pieza del sistema**. Se diseña, se mejora y se automatiza dentro de un sistema que sabe para qué sirve.

## Proyecto, programa e iniciativa: tienen fin; el sistema sigue después de lograr la meta

> **Imagínalo así.** Construir una casa es un proyecto; vivir en ella es otra cosa. El proyecto termina cuando se entrega la llave. La casa sigue necesitando arreglos, calefacción y alguien que pague las cuentas.

Un **proyecto** (*project*) es un esfuerzo temporal con principio, fin, presupuesto y un entregable. Un **programa** (*program*) es un conjunto de proyectos coordinados. Una **iniciativa** (*initiative*) es un proyecto o programa con intención estratégica. Los tres tienen dueño y a veces una meta clara, pero comparten una propiedad: **terminan**. Sin ciclo cerrado permanente, no cumplen el rasgo 4.

Fibra Ejemplo tiene dos ejemplos a la vista. **El proyecto de Los Robles** es construir la red de un barrio vecino: se acaba cuando las casas están pasadas con fibra y el primer cliente se instala. Lo que sigue (decidir si el barrio vale la pena, cuántas casas, con qué retorno, qué hacer con la demanda) es el sistema I06, Desarrollo de Mercados, que no se acaba. Y **el programa de implantación de 2027**, de enero a diciembre, cuesta **US$60.000 al mes desde febrero** (personas, registro y plataforma) y busca que los 35 sistemas operen. Cuando lo logre, el programa se cierra y los sistemas continúan.

Hay una consecuencia importante para I02. Cuando el **churn** (*churn rate*, la tasa de bajas) lleve seis meses seguidos por debajo de 0,5 %, no se desmonta el sistema de retención: pasa al modo de mantenimiento y sigue vigilando. Si se desmonta, las bajas vuelven. Un sistema no se desmantela al lograr la meta, y eso lo distingue de un proyecto (el capítulo 7 lo llama las **fases de vida** del sistema).

## Departamento, área y gerencia: la unidad del organigrama no es la unidad de valor; un sistema cruza varias

El **departamento** (*department*), el **área** y la **gerencia** son cajas del organigrama. Agrupan personas con un mismo oficio y un mismo jefe: sirven para contratar, formar, evaluar y repartir el presupuesto. Tienen dueño (un gerente), pero lo que gestiona ese gerente son **funciones**, no un resultado de negocio.

El resultado de un sistema atraviesa varias cajas. Para bajar las bajas por fallas de 450 a 90 hay que tocar, como mínimo, cinco gerencias:

- **Red** (Víctor Montoya), que diagnostica y repara.
- **Atención** (Lidia Paz), que escucha el reclamo y lo clasifica.
- **Precios y producto** (Fabián Mora), que define las compensaciones.
- **Cobranza** (Esther Campos), que decide si se cobra o se espera.
- **Datos** (Lorenzo Gil), que calcula quién está en riesgo.

El organigrama de Fibra Ejemplo no cambió el 4 de enero ni cambiará: el modelo no borra el organigrama, le agrega los sistemas. Lo que cambia es que las gerencias dejan de ser la unidad con que se habla del resultado. Una persona puede ser **a la vez** gerente de un área y dueña de un sistema: Lidia Paz es la gerente de atención y también la dueña de G04, Atención al Cliente. Pero son dos cosas distintas: la gerencia es una caja y G04 es un resultado («resolver el problema en el primer contacto»), con sus contratos con retención y con ingresos.

La relación contraria, un sistema por cada departamento, es la tentación habitual, y produce 35 cajas más con otros nombres. Por eso la primera sección del capítulo [16](https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html) se titula «Por qué 35 sistemas no son 35 departamentos».

## El «sistema» como software: BSS, OSS, CRM y ERP son herramientas que los sistemas usan

En informática, «sistema» quiere decir otra cosa: un programa o un conjunto de programas. Se dice «el sistema de facturación», «el sistema de gestión de red». Son **herramientas**. En un telco, los más conocidos son:

- El **BSS** (*Business Support Systems*, sistemas de soporte del negocio): clientes, productos, órdenes, facturación y cobros.
- El **OSS** (*Operations Support Systems*, sistemas de soporte de operaciones) y el **NMS** (*Network Management System*, sistema de gestión de red): inventario, alarmas y estado de la red.
- El **CRM** (*Customer Relationship Management*, gestión de la relación con el cliente): contactos, casos, campañas y ventas.
- El **ERP** (*Enterprise Resource Planning*, planificación de recursos empresariales): contabilidad, compras, nómina.

Ninguno tiene un resultado de negocio propio ni un dueño del resultado: tiene un administrador. Y cada sistema del caso usa varios de ellos, mientras que cada herramienta sirve a varios sistemas. **Los «sistemas» de software y los sistemas de este caso son cosas distintas**, y confundirlos es la fuente más común de malentendidos: una empresa puede comprar el mejor CRM y no tener un sistema de retención.

*Diagrama: **Cuatro sistemas, cinco herramientas.** A la izquierda, los sistemas del caso (retención I02, adquisición I01, operación de red G01 y rentabilidad S01); a la derecha, el software del operador (CRM, BSS, OSS y NMS, ERP y plataforma de datos). Las líneas muestran qué herramientas usa cada sistema. Un sistema usa varias herramientas y una herramienta sirve a varios sistemas.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html#06-diagrama-5))

El software que habilita cada sistema se describe en su expediente (en la sección «La tecnología que lo sostiene»). El software del operador, con sus funciones y flujos, se explica a fondo en [«Arquitectura de los sistemas de un telco»](https://aaramirez.github.io/arquitectura-de-sistemas-telco/).

## Automatización, regla y robot de software: ejecutan, no deciden qué resultado perseguir

Una **regla** (*rule*) es una condición y una acción: «si la factura cumple 15 días de vencida, suspende el servicio parcial». Una **automatización** (*automation*) ejecuta reglas sin una persona. Un **robot de software** (*robotic process automation*, RPA) repite en pantalla las acciones que haría una persona. En Fibra Ejemplo hay muchas: el aviso de cobranza tres días antes del vencimiento, el mensaje de texto al día siguiente, el WhatsApp al séptimo día.

Hacen su trabajo y lo hacen bien. Pero **no deciden qué resultado perseguir, no miden si funcionó y no se corrigen solos**. Si el guion del SMS convence a pocos, el robot lo sigue mandando igual. El laboratorio siguiente toma el robot de cobranza y le agrega una a una las piezas que le faltan para volverse parte de un sistema.

> **Laboratorio interactivo: De la automatización al sistema**
>
> Parte de «Solo el robot»: manda los mismos avisos todos los meses y las bajas por mora siguen en 225. Agrega una a una las cinco piezas (resultado, dueño, medición, decisión y aprendizaje) y mira cuáles son suficientes por sí solas y cuáles solo funcionan juntas. Después activa «Casi sistema» y «Sistema completo» y compara los seis meses. Fíjate que el robot no cambia nunca: lo que cambia es lo que hay alrededor.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html#06-lab-2

## Agente de IA, modelo y plataforma: un agente es un rol digital dentro de un sistema, no un sistema

Hay tres palabras que se mezclan. Un **modelo** (*model*) es un programa que aprendió de datos a predecir o a generar: calcula el riesgo de baja de un cliente o redacta una respuesta. Un **agente de IA** (*AI agent*) es un programa que usa un modelo y herramientas para actuar hacia un objetivo, por ejemplo consultar el CRM, proponer una oferta y registrar lo hecho. Una **plataforma de agentes** (*agent platform*) es lo que los hospeda, les da permisos, los prueba y los vigila.

Nada de eso tiene un resultado de negocio propio. En el caso, un agente es un **rol dentro de un sistema**, igual que una persona: tiene un nombre (`ag-i02-predictor`), un propósito, permisos limitados y un dueño humano que responde por lo que hace. El predictor calcula el riesgo de cada cliente; el resultado «menos bajas» sigue siendo de I02 y de Renata Silva. La plataforma que lo hospeda, con sus pruebas y sus controles, es la capacidad que presta **T03** (Inteligencia Artificial y Automatización) a todos los sistemas: la relación **R041** (T03 → I02) es de habilitación.

Dos reglas del caso que valen para cualquier agente. Pasan primero por **modo sombra** (*shadow mode*): calculan y dejan registro, pero no actúan, y se compara lo que habrían hecho con lo que pasó. Después, por **recomendación con aprobación**: proponen y una persona acepta. Solo cuando eso funciona ejecutan, y solo acciones acotadas. Y un agente nunca cambia sus propios límites ni decide algo irreversible sin aprobación humana. El capítulo 8 desarrolla los siete roles de agente; el 12, los niveles de autonomía.

*Diagrama: **El agente es un rol del sistema.** Dentro del marco de I02, tres roles humanos (la dueña Renata Silva, el analista y el coordinador) y un rol digital, `ag-i02-predictor`, que pasa de modo sombra a recomendación con aprobación y a ejecución acotada. A la izquierda, T03 le presta la plataforma, los permisos y las pruebas (R041). A la derecha, el recuadro recuerda que el dueño humano responde por lo que hace el agente.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html#06-diagrama-6))

En la biblioteca hay dos cursos para profundizar: [«Agentes de IA para operadores»](https://aaramirez.github.io/agentes-de-ia-para-operadores/) (agentes de retención, ventas y activaciones en un telco) y [«Gestión por resultados con IA»](https://aaramirez.github.io/gestion-por-resultados/14-agentes-y-autonomia.html) (autonomía y niveles).

## Indicador, tablero y comité: el sensor, la pantalla y la reunión son partes del ciclo

Tres piezas se confunden con un sistema porque «tienen que ver con el resultado». Pero cada una es solo un paso del ciclo.

- El **indicador** (*indicator*), o **KPI** (*Key Performance Indicator*, indicador clave de desempeño), es el sensor: una medida con nombre, fórmula y fuente. El de retención es `KPI.I02.CHURN_MENSUAL`: las bajas del mes divididas por los clientes activos al inicio del mes. Puede ser **rezagado** (*lagging*: llega tarde, como el churn del mes cerrado) o **adelantado** (*leading*: avisa antes, como la lista de clientes con tres o más fallas).
- El **tablero** (*dashboard*) es la pantalla: muestra el indicador, la meta y la brecha. Para qué sirve un buen tablero se ve en [«Tableros de indicadores»](https://aaramirez.github.io/tableros-de-indicadores/).
- El **comité** (*committee*) es la reunión donde se decide con lo que muestra el tablero. En Fibra Ejemplo, el comité de resultados de D02 se reúne el segundo martes de cada mes.

Las tres son **partes** de «observar» y «decidir». Ninguna interviene, evalúa ni aprende; ninguna tiene un resultado propio ni un dueño que responda por él. Cuidado con algo más: cuando el indicador se convierte en la meta de alguien sin que haya un sistema que entienda lo que mide, se corrompe. La **ley de Goodhart** (Charles Goodhart, 1975; en la formulación de Marilyn Strathern, 1997: «cuando una medida se convierte en un objetivo, deja de ser una buena medida») lo describe: si la meta es «reducir las bajas registradas», alguien dificultará la baja en lugar de resolver su causa. Por eso, entre los límites de I02 está **no obstaculizar las cancelaciones**.

*Diagrama: **Sensor, pantalla y reunión.** El indicador `KPI.I02.CHURN_MENSUAL` mide las bajas del mes entre los clientes del inicio del mes; el tablero muestra el indicador, la meta de 0,45 %, el límite de 499 bajas y la brecha por causa; el comité de resultados de D02, el segundo martes de cada mes, decide con lo que ve. Son dos pasos del ciclo cerrado (observar y decidir); faltan intervenir, evaluar y aprender, y un dueño que responda.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html#06-diagrama-7))

## Capacidad y servicio compartido: lo que un sistema presta a otros

Una **capacidad** (*capability*) es algo que la organización sabe hacer y puede ofrecer a varios sistemas: el diagnóstico de fallas de red, el análisis de datos, la plataforma de agentes, el oficio de un ingeniero de red. Un **servicio compartido** (*shared service*) es una capacidad que se presta como servicio a varias áreas.

Una capacidad tiene dueño y suele tener interfaces, pero **no tiene un resultado de negocio propio**: se mide por cuánto y qué tan bien presta, no por el churn ni por el **EBITDA** (*Earnings Before Interest, Taxes, Depreciation and Amortization*, resultado antes de intereses, impuestos, depreciación y amortización). Por eso la ingeniería de red, con sus personas y sus estándares, no es un sistema: es una **comunidad profesional** (*community of practice*, o *chapter*, la palabra que popularizó el modelo de Spotify en 2012) que presta personas con oficio a G01, a I02 y a otros sistemas. Se verá en el capítulo 8.

Aquí hay un caso que importa. Cuando un sistema necesita algo que otro puede dar, la tentación es crear un sistema nuevo. La respuesta del caso es otra: **un contrato nuevo, no un sistema nuevo**. Si I02 necesita saber qué clientes están afectados por una falla, no se crea «el sistema de alertas de falla»: se firma una interfaz con G01 (el capítulo [11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html) lo desarrolla).

> **En Fibra Ejemplo.** En marzo de 2027, Alicia Ferrán revisa las cincuenta y tantas propuestas con la prueba de los cinco rasgos. De la lista salen tres tipos de respuesta. Las que son **piezas** (el BSS, el bot de WhatsApp, el robot de cobranza, el NOC, el tablero) se anotan en la sección «La tecnología que lo sostiene» o «Roles» del sistema al que sirven, y su dueño sigue siendo el mismo. Las que son **incompletas** (precios, cobranza) se aceptan como sistemas con una lista de lo que les falta. Y la que ya pasa los cinco, retención (ya con piloto), se registra; instalaciones y atención están por completarse. Nadie pierde su cargo; lo que gana el modelo es un lugar para cada cosa. La historia es ficticia.

## Diez frases de Fibra Ejemplo: ¿sistema o no?

Aplicada la prueba, esto es lo que sale con diez frases del operador. En la columna de la derecha está lo que le falta.

| La frase | Veredicto | Lo que le falta |
|---|---|---|
| «La retención de clientes (I02), cuya dueña responde por bajar el churn a menos de 0,5 %» | Sistema | Nada |
| «El BSS, el software que factura y activa» | Pieza (herramienta) | Resultado, dueño de resultado, modelo causal y ciclo |
| «La campaña de diciembre» | Pieza (proyecto) | Resultado propio, ciclo cerrado |
| «El bot de WhatsApp» | Pieza (automatización) | Resultado, dueño, modelo y ciclo |
| «El NOC» | Pieza (equipo) | Resultado propio (es de G01), ciclo |
| «El proyecto de Los Robles» | Pieza (proyecto) | Ciclo cerrado permanente |
| «El robot de cobranza» | Pieza (automatización) | Todo menos las interfaces |
| «La gerencia de atención» | Pieza (departamento) | Resultado propio; el resultado es de G04 |
| «Atención al Cliente (G04): resolver en el primer contacto» | Sistema | Nada |
| «Precios y planes hoy: Fabián Mora mide el **MRR** (*Monthly Recurring Revenue*, ingreso recurrente mensual) y ajusta cada mes» | Sistema incompleto | Modelo causal y contrato con retención |

Tres de las diez son sistemas o casi, y siete son piezas. En el laboratorio tienes veinte frases; en la práctica, la misma prueba escrita como un programa.

> **Laboratorio interactivo: ¿Sistema o no?**
>
> Veinte frases de Fibra Ejemplo, una por una. Para cada una elige si es un sistema, un sistema incompleto o una pieza de un sistema. Después del veredicto verás cuáles de los cinco rasgos cumple y por qué, y la matriz de las veinte se va llenando. Cuando termines, mira en cuáles dudaste: casi siempre es entre «pieza» y «casi».
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html#06-lab-1

### Práctica (en la terminal): Aplicar la prueba de los cinco rasgos con un programa

Vas a escribir la prueba como un programa corto de Python (solo la biblioteca estándar, sin instalar nada) y a probarla con tus propios ejemplos. Necesitas Python 3. Guarda este script como `cinco_rasgos.py`:

```
# La prueba de los cinco rasgos. 1 = lo cumple, 0 = no lo cumple.
RASGOS = ["resultado propio", "dueño", "modelo causal", "ciclo cerrado", "interfaces con contrato"]

candidatos = {
    "Retención de clientes (I02)":   [1, 1, 1, 1, 1],
    "El BSS (software de facturación)": [0, 0, 0, 0, 1],
    "La campaña de diciembre":       [0, 1, 0, 0, 0],
    "El robot de cobranza":          [0, 0, 0, 0, 1],
    "Precios y planes hoy":          [1, 1, 0, 1, 0],
    "Mi área (cámbiame)":            [0, 1, 0, 0, 0],
}

def veredicto(v):
    resultado, dueno, causal, ciclo, interfaces = v
    if all(v):
        return "SISTEMA"
    if resultado and dueno and ciclo:
        return "SISTEMA INCOMPLETO"
    return "PIEZA DE UN SISTEMA"

for nombre, v in candidatos.items():
    faltan = [r for r, x in zip(RASGOS, v) if not x]
    print(f"{nombre:34} {veredicto(v):20} falta: {', '.join(faltan) or 'nada'}")
```

Después ejecútalo:

```
# Windows
python cinco_rasgos.py

# macOS y Linux
python3 cinco_rasgos.py
```

1. Debe imprimir seis líneas: la retención como `SISTEMA`, «Precios y planes hoy» como `SISTEMA INCOMPLETO` (le faltan el modelo causal y las interfaces) y las otras cuatro como `PIEZA DE UN SISTEMA`.
2. Cambia la última línea de la lista por un proceso o un equipo de tu área. Pon un 1 solo donde puedas mostrar la evidencia: un resultado con línea base y meta, una persona que responde, causas con datos, una revisión periódica y un acuerdo con quien depende de ti.
3. Cambia `[1, 1, 1, 1, 1]` de la retención a `[1, 1, 1, 0, 1]` (sin ciclo) y mira el veredicto.

**Qué observar:** con el ciclo cerrado apagado, la retención deja de ser un sistema aunque tenga todo lo demás: es un informe con dueño. Y casi todo lo que existe en una empresa, incluido casi todo lo de tu área, es una pieza. No es un defecto: significa que el valor de esa pieza se mide por lo que aporta al sistema del que forma parte.

> **En la práctica.** En el registro de sistemas del caso (capítulo 55) la prueba de los cinco rasgos es el **primer control de calidad**: no se registra un sistema que no pueda contestar sí a los cinco, y lo que no pasa se anota como pieza dentro de la ficha del sistema al que sirve. Los datos de cada respuesta vienen de las plataformas donde de verdad existen las cosas: el resultado y su línea base, del BSS y del ERP; el dueño, del registro de personas; el ciclo, de las reuniones y decisiones registradas; las interfaces, de los contratos firmados. A diciembre de 2026, y solo como ejemplos del mercado, los motores de flujo suelen ser Camunda, Temporal o n8n; los catálogos de «cosas con dueño», Backstage; los agentes, LangGraph o Strands Agents.

La idea clave: **Si no tiene resultado propio, dueño y ciclo cerrado, no es un sistema: es una pieza de uno.**

### Pruébate

- **¿Cuáles son los cinco rasgos de la prueba y cuáles no pueden faltar nunca?**
  Respuesta: Resultado propio, dueño, modelo causal, ciclo cerrado e interfaces con contrato. No pueden faltar el resultado propio, el dueño y el ciclo cerrado; si falta el modelo causal o las interfaces, es un sistema incompleto que se completa.
- **¿Por qué el piloto de retención de 4.800 clientes tratados no demuestra nada si solo se cuentan las llamadas?**
  Respuesta: Porque las llamadas son actividad y entregable. El resultado es la diferencia de bajas a 90 días contra el grupo de control (6,0 % contra 9,5 %, 3,5 pp menos).
- **¿Por qué el proyecto de Los Robles no es un sistema pero I06 sí?**
  Respuesta: Porque el proyecto termina cuando la red está construida; I06 tiene un resultado permanente (mercados viables), un dueño y un ciclo que sigue midiendo, decidiendo y aprendiendo después.
- **Lidia Paz es la gerente de atención y la dueña de G04. ¿Son lo mismo?**
  Respuesta: No. La gerencia es una caja del organigrama que agrupa personas; G04 es un sistema con un resultado («resolver en el primer contacto») que cruza varias áreas. Una persona puede tener ambos papeles.
- **¿Un agente de IA es un sistema? ¿Quién responde por lo que hace?**
  Respuesta: No: es un rol digital dentro de un sistema, como `ag-i02-predictor` en I02. Responde su dueño humano, en este caso Renata Silva; el agente no cambia sus propios límites.
- **¿Qué dice la ley de Goodhart y qué límite protege a I02 de ella?**
  Respuesta: Que una medida convertida en objetivo deja de ser buena medida. En I02, el límite es no obstaculizar las cancelaciones: así no se baja el churn dificultando la baja.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es la notación DMN (*Decision Model and Notation*) y en qué se diferencia de BPMN?
   Pista: busca «DMN decision model and notation».
2. ¿Qué diferencia hay entre una regla de negocio y un modelo de aprendizaje automático?
   Pista: busca «rule-based vs machine learning».
3. ¿Qué es la automatización robótica de procesos (RPA) y qué la diferencia de una integración por **API** (*Application Programming Interface*, interfaz de programación de aplicaciones)?
   Pista: busca «RPA vs API integration».
4. ¿Qué es una prueba A/A y para qué sirve antes de una prueba A/B?
   Pista: busca «A/A test before A/B test».
5. ¿Qué es la teoría de restricciones y qué es el «tambor, amortiguador y cuerda»?
   Pista: busca «theory of constraints drum buffer rope».

### Para saber más

- [Teoría de sistemas: tabla de contenido](https://aaramirez.github.io/teoria-de-sistemas/temario.html) · curso de la biblioteca
- [Arquitectura de los sistemas de un telco](https://aaramirez.github.io/arquitectura-de-sistemas-telco/) · curso de la biblioteca
- [Agentes de IA para operadores](https://aaramirez.github.io/agentes-de-ia-para-operadores/) · curso de la biblioteca
- [Ley de Goodhart (Wikipedia)](https://en.wikipedia.org/wiki/Goodhart%27s_law) · artículo
