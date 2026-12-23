---
titulo: "T04 Innovación"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 41 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/41-t04-innovacion.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# T04 Innovación

*En diciembre de 2026, Fibra Ejemplo tiene dos pilotos abiertos desde hace más de un año, que han costado US$33.000 y de los que nadie ha decidido nada: ni seguir, ni cambiar, ni cerrar. Nadie fue negligente: nadie escribió, antes de empezar, qué tenía que pasar para que valiera la pena. T04 es el sistema que existe para que eso no vuelva a ocurrir. No promete ideas geniales ni mide cuántas se generan: mide si cada apuesta termina en una decisión, con evidencia, a tiempo y dentro de su presupuesto. Este capítulo es el expediente completo de T04, el más joven del caso: todavía no tiene un solo resultado propio, y eso es parte de lo que enseña. Harás tres laboratorios (el tercero, la lista de implantación) y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/41-t04-innovacion.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

Este capítulo es un expediente: los documentos que describen un sistema de Fibra Ejemplo de punta a punta. Fibra Ejemplo es un operador ficticio, la historia ocurre entre enero de 2027 y marzo de 2028 (hoy es el 20 de diciembre de 2026) y todas las cifras son ilustrativas. Lo que sigue es una **propuesta**, no una norma: el modelo de 35 sistemas, la ficha de 12 componentes, los 13 documentos y las 8 etapas son una forma de organizar un telco por resultados ([capítulo 9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html) y [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html)). El [capítulo 17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html) explica cómo recorrer un expediente.

## La idea con una analogía, y qué no es este sistema

> **Imagínalo así.** Un inversionista de riesgo no compra una empresa: compra una serie de opciones pequeñas. Antes de poner dinero, escribe qué tendría que ocurrir en seis meses para poner más y qué ocurriría para cerrar. Si llegado el plazo la señal no apareció, cierra, sin discutir si «una vez más» podría funcionar. Casi todas las opciones se pierden, y eso es lo esperado: lo que hace bueno al inversionista no es que acierte, sino que pierde poco cuando se equivoca y gana mucho cuando acierta.

**T04 Innovación** hace lo mismo con un presupuesto pequeño. Un **sistema orientado a resultados** (*outcome-oriented system*) es un conjunto de personas, agentes de inteligencia artificial (IA), reglas, datos y tecnología organizado para producir un **resultado** (*outcome*): un cambio verificable, no una lista de **actividades** (*activities*) ni de **entregables** (*outputs*). El resultado de T04 es que cada apuesta que se abre termine en una **decisión con evidencia**: escalar (llevarla a producción), pivotar (cambiarla) o detener (cerrarla). Es un **sistema habilitador**: entrega candidatos a [I07](https://aaramirez.github.io/telco-red-de-sistemas/28-i07-desarrollo-de-productos.html) y modelos de negocio a [I06](https://aaramirez.github.io/telco-red-de-sistemas/27-i06-desarrollo-de-mercados.html), y no suma ingresos al puente: si una idea valida, los ingresos son de quien la lanza.

Qué **no** es T04 (el capítulo [6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html) lo explica con más detalle):

- **No es un laboratorio de ideas.** No mide cuántas ideas se generan ni cuántas reuniones de creatividad se hacen: eso es actividad. Si midiera ideas, produciría ideas.
- **No es un área con presupuesto propio para «lo que parezca bien».** Cada apuesta tiene un tope de gasto, un plazo y un criterio de parada, y el presupuesto de T04 lo aprueba D03 por trimestre.
- **No lanza productos.** Desarrollar un producto es de I07 y de I06; T04 reduce la incertidumbre antes de que ellos inviertan.
- **No es un piloto sin fecha.** Un piloto sin plazo ni criterio de parada es el problema que T04 viene a resolver.
- **No toca la red.** Una prueba nunca modifica la red en producción ni expone a más de 1.000 clientes, y exige consentimiento.

## Ficha ejecutiva

| Elemento | En T04 |
|---|---|
| Propósito | Reducir la incertidumbre sobre nuevas ofertas y modelos de negocio con pruebas pequeñas, baratas y con final. |
| Resultado | Cada apuesta termina en una decisión con evidencia, a tiempo y en presupuesto. |
| Línea base | Diciembre de 2026: 0 de 2 pilotos heredados con decisión; US$33.000 gastados. |
| Meta | 80 % de las apuestas con plazo vencido en el trimestre, decididas con evidencia. |
| Real en diciembre de 2027 | «Desconocido»: 0 de 0. Los primeros plazos vencen en marzo de 2028. |
| Decisión pendiente | `DEC-T04-003`: presupuesto de US$36.000 para el primer trimestre de 2028, en manos de D03. |
| Dueña | Sara Fajardo, líder de innovación. |
| Límites | Hasta 1.000 clientes por prueba; nunca la red en producción; consentimiento expreso; tope de gasto por apuesta. |
| Estado | Etapa 2 cerrada («modelado»). Es el sistema más atrasado del caso, a propósito. |

El valor de diciembre de 2027 es el dato más honesto del capítulo: **no se sabe**. Con el indicador definido como proporción de decisiones sobre apuestas vencidas, y sin apuestas vencidas, el denominador es cero. T04 no lo pinta de verde ni lo reemplaza por «ideas en el embudo»: lo publica como «desconocido» ([capítulo 38](https://aaramirez.github.io/telco-red-de-sistemas/38-t01-inteligencia-empresarial.html)).

## Identidad y límites

T04 queda **dentro**: el formato de apuesta (hipótesis, presupuesto máximo, plazo, criterio de parada), el portafolio, la investigación del cliente, las pruebas pequeñas y la decisión de escalar, pivotar o detener. Queda **fuera**: desarrollar y lanzar el producto (de I07), evaluar un mercado nuevo en detalle (de I06) y decidir la estrategia (de D01).

Sus **vecinos** son dos, y las dos relaciones son de habilitación y salen del sistema: **R043** entrega a I07 hasta tres candidatos de producto por trimestre, con hipótesis y evidencia mínima; **R044** entrega a I06 modelos de negocio nuevos con hipótesis y costo. T04 no recibe ninguna: igual que T02, lee del registro común.

*Diagrama: **Los vecinos de T04.** El sistema está a la izquierda; no entra ninguna flecha. A la derecha salen dos, naranjas por ser habilitación: R043 a I07 (candidatos de producto) y R044 a I06 (modelos de negocio nuevos).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/41-t04-innovacion.html#41-diagrama-1))

Hay una tercera relación que **todavía no existe**. La autoinstalación guiada, la apuesta más grande del portafolio, depende de [G03](https://aaramirez.github.io/telco-red-de-sistemas/32-g03-instalaciones.html), el sistema que instala. Se propone como relación nueva en la revisión transversal ([capítulo 53](https://aaramirez.github.io/telco-red-de-sistemas/53-la-revision-transversal.html)), pero aún no tiene contrato. Una prueba que necesita a otro sistema sin contrato es una apuesta con una dependencia sin firmar: se anota como riesgo.

## Contrato de resultados

El **contrato de resultados** (*outcome contract*) dice qué se debe lograr, cómo se mide y dentro de qué **límites** (*guardrails*). Cada indicador lleva un identificador que empieza por **KPI** (*Key Performance Indicator*, indicador clave de desempeño). La forma completa está en [«Gestión por resultados con IA»](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html). El de T04 es `CR-T04 v1`.

| Campo | Contenido |
|---|---|
| Indicador principal | `KPI.T04.DECISIONES_CON_EVIDENCIA`: apuestas con decisión a tiempo y con evidencia, sobre las apuestas con plazo vencido en el trimestre. |
| Fórmula | Apuestas con decisión (escalar, pivotar o detener) con criterio escrito antes, a tiempo y en presupuesto ÷ apuestas con plazo vencido en el trimestre. |
| Universo | Todas las apuestas abiertas con plazo; las ideas sin apuesta no cuentan. |
| Fuente | Registro de apuestas en el registro **ESM** (*Enterprise System Management*, gestión de sistemas empresariales: las prácticas de este caso; su plataforma es el [capítulo 55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html)) y las cuentas de S03. |
| Frecuencia | Trimestral. |
| **Línea base** (*baseline*) | Diciembre de 2026: 0 de 2 (los dos pilotos heredados: TV por aplicación, US$21.000, y oferta a edificios, US$12.000). |
| **Meta** (*target*) | 80 %. |
| Umbrales | Verde 80 % o más; ámbar de 60 % a menos de 80 %; rojo por debajo de 60 %. Con denominador cero: «desconocido». |
| Límites | 1) Hasta 1.000 clientes por prueba. 2) Nunca la red en producción. 3) Consentimiento expreso. 4) Ninguna apuesta sin criterio de parada escrito antes de gastar. |

Por qué se mide así y no por «cantidad de ideas» o «ingresos de lo innovado»: las dos medidas se pueden inflar. Un sistema que se premia por ideas genera ideas; un sistema que se premia por ingresos de lo innovado se queda con lo seguro. Medir la **calidad del proceso de decidir** (la decisión con evidencia, a tiempo) es lo único que no empuja al sistema a algo no deseado. Es la **ley de Goodhart** (cuando una medida se vuelve objetivo, deja de ser buena medida) al revés: se escoge una medida cuya optimización es el propósito.

Los demás indicadores: `KPI.T04.TIEMPO_A_DECISION` (meta de 12 semanas o menos), `KPI.T04.APUESTAS_SIN_CRITERIO` (debe ser 0), `KPI.T04.EXPOSICION_CLIENTES` (hasta 1.000 por prueba) y `KPI.T04.VALOR_VALIDADO`, un **memo** que registra el **MRR** (*Monthly Recurring Revenue*, ingreso recurrente mensual) que una apuesta validada estima a 12 meses; **no suma** al puente, porque el ingreso, si llega, es de I07 o de I06.

## Modelo causal

El **modelo causal** (*causal model*) dice qué factores producen el resultado, con qué signo y con cuánta demora.

*Diagrama: **El modelo causal de T04.** Cinco factores: criterio de parada escrito antes (positivo), pruebas baratas y rápidas (positivo), conocimiento del cliente (positivo), costo hundido y apego a la idea (negativo, en naranja) y generación de ideas, que aparece con un cero porque no mueve el resultado. Todos llegan a la caja de apuestas con decisión y de ahí al resultado, menos incertidumbre antes de invertir.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/41-t04-innovacion.html#41-diagrama-2))

| Factor | Signo | Rezago | Grado de control | Evidencia |
|---|---|---|---|---|
| Criterio de parada escrito antes | + | Inmediato | Directo | Los dos pilotos heredados no lo tenían y llevan más de un año abiertos |
| Pruebas pequeñas, baratas y rápidas | + | 4 a 12 semanas | Directo | Una prueba de US$6.000 a US$15.000 reduce la incertidumbre antes de una inversión de cientos de miles |
| Conocimiento del cliente | + | 1 a 3 meses | Influenciable: depende de T05 | La voz del cliente es el insumo de los tres candidatos de 2027 |
| Costo hundido y apego a la idea | − | Inmediato | Influenciable | Es lo que mantuvo vivos los dos pilotos de 2026 |
| Generación de ideas (cantidad) | 0 | n. a. | Directo | Hay 11 ideas pendientes; ninguna tiene criterio |

La fila de la **cantidad de ideas** vale cero a propósito. Sobran las ideas: lo escaso es el criterio para elegir y el coraje para cerrar. Y la fila del **costo hundido** (*sunk cost*) merece su nombre: lo ya gastado no debería influir en la decisión de seguir, porque no se recupera; lo único que importa es cuánto falta gastar y qué se espera aprender con ese dinero. Es difícil en la práctica: cada reunión de revisión empieza diciendo «ya llevamos US$21.000».

La **laguna**: la probabilidad de cada apuesta es un juicio, no una medida. El sistema las anota para poder compararlas después con lo que pasó: con los años, el cociente entre lo que se esperaba y lo que ocurrió es la calibración de quien apuesta.

## Intervenciones y modo de operación

Una **intervención** (*intervention*) es un mecanismo de acción con disparador, costo, efecto esperado y forma de revertirlo. T04 tiene cuatro (`INT-T04-NN`).

| ID | Intervención | Disparador | Costo | Efecto esperado | Criterio de reversión |
|---|---|---|---|---|---|
| `INT-T04-01` | Formato de apuesta: hipótesis, presupuesto máximo, plazo, criterio de parada | Cualquier idea que pida dinero | Medio día de Sara y del dueño | Ninguna apuesta sin final | No aplica |
| `INT-T04-02` | Investigación del cliente | Una hipótesis sin evidencia | US$4.800 en 2027 (el gasto total del sistema) | Saber quién tiene el problema | Se corta si no cambia ninguna decisión |
| `INT-T04-03` | Prueba pequeña acotada | Apuesta aprobada | Entre US$6.000 y US$15.000 | Evidencia contra el criterio | Se detiene al llegar al plazo o al tope |
| `INT-T04-04` | Decisión de portafolio trimestral | Cierre de trimestre | Una reunión | Escalar, pivotar o detener | La decide el dueño destinatario |

El **modo de operación** es *normal* (portafolio trimestral y revisión semanal de cada prueba) o de *alerta*: una prueba que toca más de 1.000 clientes o que gasta más del tope se detiene sola.

> **Laboratorio interactivo: El portafolio de apuestas**
>
> Cinco apuestas posibles para el primer trimestre de 2028, cada una con el costo de su prueba mínima, su probabilidad de validar y su valor. Entre ellas hay un plan para pymes (pequeñas y medianas empresas) con **IP fija** (*Internet Protocol*, una dirección de internet que no cambia) y **SLA** (*Service Level Agreement*, acuerdo de nivel de servicio: tiempos de respuesta garantizados), y un paquete Hogar 500 (un plan de 500 Mbps) con Wi-Fi en **malla** (*mesh*, varios puntos que cubren toda la casa). Elige cuáles hacer dentro del presupuesto y mira el valor esperado y la probabilidad de que ninguna valide. Prueba «La mejor combinación con el presupuesto» y recorta el presupuesto.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/41-t04-innovacion.html#41-lab-1

*Diagrama: **Del dato débil a la decisión.** Cinco pasos: una señal débil (un cliente, un dato), una hipótesis escrita, un piloto acotado con criterio de parada, una decisión (escalar, pivotar o detener) y la entrega a I07 o I06. Una flecha punteada vuelve de la decisión a la señal: lo aprendido, también lo que se detuvo, alimenta la siguiente apuesta.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/41-t04-innovacion.html#41-diagrama-3))

> **En Fibra Ejemplo.** En noviembre de 2027, T04 entrega a I07 tres candidatos: «Respaldo de energía» (un equipo que mantiene el servicio durante un corte de luz), «Hogar 300» (un plan de 300 Mbps) y «Línea fija con app». Cada uno llega con hipótesis, evidencia mínima y una recomendación. I07 responde el martes 9 de noviembre (`DEC-I07-002`): el primero pasa a prototipo, el segundo se pivota para ofrecerse solo a clientes nuevos y el tercero se detiene. El tercero es lo valioso: se cerró en semanas, con US$0 de inversión, y quedó registrado qué se aprendió. Antes de T04, esa idea habría vivido otro año.

## Capacidades

Una **capacidad** (*capability*) es lo que el sistema necesita saber o poder hacer, sin importar quién lo haga.

| Capacidad | Tipo | Existe | Falta | Quién la presta |
|---|---|---|---|---|
| Escribir una apuesta con criterio de parada | Humana | Sara Fajardo | Un segundo facilitador | T04 |
| Investigar al cliente | Humana | Un investigador de producto | Un panel de clientes dispuestos | T04 con T05 |
| Diseñar una prueba con grupo de comparación | Humana | Parcial | Formación | T01 |
| Medir el costo de cada apuesta | Datos | Cuentas de S03 | Código de costo por apuesta | S03 |
| Evaluar el riesgo de exponer a clientes | Humana | T06 | Lista de verificación | T06 |

## Roles

| Persona | Rol en T04 | Dedicación |
|---|---|---|
| Sara Fajardo | Dueña del resultado | 50 % (más 5 % a I07, ya contado en ese expediente) |
| Tobías Vera | Investigador de producto | 100 % |
| Paloma Ríos (T05) | Voz del cliente | 10 % |
| Analista de T01 | Diseño de la evaluación | 10 % |
| Finanzas (S03) | Costo de cada apuesta | 10 % |
| T09 | Datos y plataforma de pruebas | 20 % |
| `ag-t04-observador` | Vigila apuestas, plazos y gasto | Continuo |
| `ag-t04-analista` | Resume la evidencia de una apuesta | Bajo demanda |
| `ag-t04-evaluador` | Compara lo observado con el criterio | Al cierre de cada prueba |

Suman 2,0 **FTE** (*Full-Time Equivalent*, equivalente a tiempo completo; 0,5 + 1,0 + 0,1 + 0,1 + 0,1 + 0,2). Una regla sobre los agentes: **ninguno lanza ni detiene una apuesta**. Observan, resumen y comparan; escalar, pivotar o detener lo decide una persona, con su nombre en el registro.

## Interfaces

Una **interfaz** (*interface*) es el punto donde un sistema le da algo a otro. Su **contrato de interfaz** (*interface contract*) escribe qué se entrega, con qué calidad, cuándo y quién responde en cada extremo.

| Relación | Con | Tipo | Qué fluye | Contrato |
|---|---|---|---|---|
| `R043` | T04 → I07 | Habilitación | Candidatos de producto | `CI-R043`: cada trimestre, hasta tres candidatos con hipótesis y evidencia mínima; I07 responde en 15 días hábiles |
| `R044` | T04 → I06 | Habilitación | Modelos de negocio nuevos | `CI-R044`: modelos con hipótesis y costo; I06 evalúa en 30 días |

A diciembre de 2027 los dos contratos están en **borrador v0.1, sin firmar**: se firman en la etapa 3, entre enero y marzo de 2028. Es una excepción que se acepta por una razón concreta: los candidatos de noviembre fueron un ensayo; nadie quiere firmar un contrato antes de haber visto cómo funciona. El resto de los sistemas, que firmaron en la etapa 3, no tuvo ese lujo.

## Recursos

| Recurso | Demanda | Costo mensual |
|---|---|---|
| Personas | 2,0 FTE | US$12.000 (2,0 × US$6.000 de costo cargado) |
| Presupuesto de pruebas (propuesto, primer trimestre de 2028) | US$36.000 al trimestre | US$12.000 |
| **Total OPEX propuesto** (*operating expenditure*, gasto operativo) |  | **US$24.000** |
| **CAPEX** (*capital expenditure*, inversión) |  | **0** |

La cuenta: 12.000 + 12.000 = US$24.000 al mes, pendiente de D03 (`DEC-T04-003`). En 2027, el gasto fue mucho menor: US$4.800 de investigación del cliente. Para tener una vara, US$36.000 por trimestre son US$144.000 al año, un 0,5 % del OPEX anual de US$27,6 millones (US$2,30 millones × 12): lo que cuesta saber, con pruebas, qué no hacer antes de invertir cientos de miles en CAPEX. Para comparar, la sola inversión (CAPEX) de Los Robles (capítulo [27](https://aaramirez.github.io/telco-red-de-sistemas/27-i06-desarrollo-de-mercados.html)) compromete US$201.600.

## Decisiones y autonomía

| Nivel | Quién decide | Qué decide |
|---|---|---|
| 1. Automático | Agente o regla, con registro | Alertar de una apuesta sobre su tope o su plazo; detener una prueba que supera 1.000 clientes |
| 2. Operativo | Investigador o analista | Ajustar el diseño de una prueba dentro del presupuesto aprobado |
| 3. Dueña | Sara Fajardo | Abrir una apuesta; escalar, pivotar o detener, según el criterio escrito |
| 4. Gobierno | D03, D04, D02 o D01 | D03: presupuesto trimestral; D04: choque con un sistema que tiene la idea; D01: apuestas que cambian la estrategia |

Un agente de T04 nunca decide sobre una apuesta ni cambia su criterio de parada: el criterio se escribe **antes**, y cambiarlo durante la prueba es hacer trampa a uno mismo. Las dos decisiones del año son `DEC-T04-001` (lunes 16 de agosto de 2027: toda apuesta tiene hipótesis, presupuesto máximo, plazo y criterio de parada antes de gastar) y `DEC-T04-002` (martes 12 de octubre: se entregan hasta tres candidatos por trimestre).

## Observabilidad

La **observabilidad** (*observability*) es saber, con datos confiables, cómo va el sistema. Un indicador **rezagado** (*lagging*) confirma lo que ya pasó; uno **adelantado** (*leading*) avisa antes.

| Indicador | Qué mide | Fuente | Frecuencia | Tipo |
|---|---|---|---|---|
| `KPI.T04.DECISIONES_CON_EVIDENCIA` | Apuestas decididas a tiempo y con evidencia | Registro de apuestas | Trimestral | Rezagado |
| `KPI.T04.TIEMPO_A_DECISION` | Semanas desde que se abre una apuesta hasta su decisión | Registro | Trimestral | Adelantado |
| `KPI.T04.APUESTAS_SIN_CRITERIO` | Apuestas abiertas sin criterio de parada | Registro | Semanal | Límite (debe ser 0) |
| `KPI.T04.EXPOSICION_CLIENTES` | Clientes expuestos por prueba | Plataforma de pruebas | Semanal | Límite (hasta 1.000) |
| `KPI.T04.VALOR_VALIDADO` | MRR a 12 meses de las apuestas validadas (memo) | Registro | Trimestral | Informativo |

| Alerta | Dispara | Decisión |
|---|---|---|
| Apuesta abierta sin criterio | Registro | No se gasta hasta escribirlo (nivel 1) |
| Gasto sobre 80 % del tope | Cuentas de S03 | Sara decide detener o pedir más a D03 (nivel 3) |
| Prueba con más de 1.000 clientes | Plataforma de pruebas | Se detiene sola (nivel 1) |
| Plazo vencido sin decisión | Registro | Se decide en una semana o se detiene por defecto |

La última alerta contiene una regla incómoda: **si no hay decisión a tiempo, se detiene**. Es lo opuesto a lo que hizo la empresa con los pilotos de 2026, que por defecto se mantuvieron.

## Evaluación

T04 todavía no puede probar que su método funciona. Es lo más importante que dice este apartado.

**Lo que hay.** Tres cosas pequeñas: los tres candidatos de noviembre llegaron con una recomendación y I07 los decidió en la fecha comprometida; en 2027 se gastaron US$4.800 y ninguna apuesta rebasó su tope; y una idea se cerró sin inversión. Esto es **evidencia de proceso** (se siguió el método), no **evidencia de resultado** (el método produce mejores decisiones).

**Lo que falta, y cómo se mediría.** Que las apuestas decididas con criterio escrito rindan más que las que no lo tenían. La comparación posible es entre las apuestas de 2028 y los dos pilotos heredados, aunque con muy pocos casos (siete o diez apuestas en un año) cualquier conclusión será frágil. La declaración honesta es: «los datos de 2028 darán una indicación, no una prueba».

**La calibración.** T04 anota la probabilidad de cada apuesta y, al cierre, si validó. Si las apuestas con 30 % validan alrededor de 3 de cada 10, el juicio está bien calibrado; si validan 1 de cada 10, se está siendo optimista. Es una evaluación que mejora con los años y que ayuda a decidir el tamaño del portafolio.

> **Laboratorio interactivo: Detener a tiempo**
>
> El piloto del plan pyme dura 12 semanas y cuesta US$1.000 por semana. Elige cuán bien funciona en realidad, en qué semana revisas y a partir de qué avance lo detienes. Mira el gasto esperado y el riesgo de detener un piloto bueno. Prueba «No funciona», «Dudoso» y «Funciona».
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/41-t04-innovacion.html#41-lab-2

El laboratorio muestra una tensión real: revisar pronto ahorra dinero si el piloto no funciona, pero la señal es ruidosa y se puede cerrar por error un piloto bueno; revisar tarde da una señal clara pero se gasta más. No hay semana perfecta, y por eso el criterio y la semana se escriben antes, cuando todavía nadie quiere defender la idea.

*Diagrama: **El portafolio de apuestas del primer trimestre de 2028.** Cinco filas, una por apuesta, con el costo de su prueba mínima (barra naranja) y su valor esperado en MRR a 12 meses (barra verde): autoinstalación guiada, US$15.000 y US$6.804; edificios mayoristas, US$9.000 y US$5.040; plan pyme con IP fija y SLA, US$12.000 y US$3.150; paquete Hogar 500 con malla, US$6.000 y US$3.000; garantía de 4 horas, US$8.000 y US$1.620. Resaltadas en verde, las tres de la mejor combinación con US$36.000: valor esperado de 14.994 y 25 % de probabilidad de que nada valide. Abajo, la alternativa más segura, con US$30.000: valor esperado de 14.844 y 19 % de que nada valide.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/41-t04-innovacion.html#41-diagrama-4))

### Práctica (en la terminal): Elige el portafolio de apuestas

Vas a escribir un script de Python (solo la biblioteca estándar) que prueba todas las combinaciones de apuestas, descarta las que superan el presupuesto y muestra las tres de mayor valor esperado. Necesitas Python 3.

Guarda este código como `apuestas.py`:

```
from itertools import combinations

# nombre, costo de la prueba mínima (US$), probabilidad de validar, valor si valida (MRR a 12 meses, US$)
apuestas = [
    ("Autoinstalación guiada", 15000, 0.30, 22680),
    ("Edificios mayoristas", 9000, 0.45, 11200),
    ("Plan pyme con IP fija y SLA", 12000, 0.35, 9000),
    ("Paquete Hogar 500 + malla", 6000, 0.50, 6000),
    ("Garantía de 4 horas", 8000, 0.30, 5400),
]
presupuesto = 36000

def fmt(v):
    """Formato con punto de miles."""
    return f"{v:,.0f}".replace(",", ".")

mejores = []
for n in range(1, len(apuestas) + 1):
    for combo in combinations(apuestas, n):
        costo = sum(a[1] for a in combo)
        if costo > presupuesto:
            continue
        esperado = sum(a[2] * a[3] for a in combo)
        nada = 1.0
        for a in combo:
            nada *= 1 - a[2]
        mejores.append((esperado, costo, nada, [a[0] for a in combo]))

mejores.sort(reverse=True)
for esperado, costo, nada, nombres in mejores[:3]:
    print(f"US${fmt(costo)} de pruebas, valor esperado US${fmt(esperado)}, "
          f"probabilidad de que nada valide {nada * 100:.0f} %: {', '.join(nombres)}")
```

Ejecútalo:

```
# Windows
python apuestas.py

# macOS y Linux
python3 apuestas.py
```

1. Cambia `presupuesto = 36000` por `presupuesto = 30000`.
2. Vuelve a 36000 y cambia la probabilidad de la autoinstalación de `0.30` a `0.15`.

**Qué observar:** con US$36.000 la mejor combinación es autoinstalación, edificios y plan pyme: valor esperado US$14.994 y 25 % de probabilidad de que nada valide. Con US$30.000 queda como mejor una combinación distinta (autoinstalación, edificios y paquete Hogar), con un valor esperado casi igual (US$14.844) y solo 19 % de que nada valide, a US$6.000 menos: gastar todo el presupuesto no es lo mismo que invertirlo bien. En el paso 2, con una probabilidad de 15 % para la autoinstalación, la mejor combinación pasa a ser cuatro apuestas pequeñas sin ella (valor esperado US$12.810 y 13 % de que nada valide): una sola apuesta grande e incierta desplaza a varias pequeñas, y por eso la probabilidad hay que revisarla con cada prueba.

## Aprendizaje y gobierno

| ID | Qué se aprendió | Qué cambió |
|---|---|---|
| `APR-T04-001` | Los pilotos heredados no tenían criterio de parada y por eso no tenían final | Formato de apuesta con criterio escrito antes (`DEC-T04-001`) |
| `APR-T04-002` | Entregar tres candidatos y recibir una decisión de cada uno fue más útil que entregar diez | Tope de tres candidatos por trimestre (`DEC-T04-002`) |
| `APR-T04-003` | Un candidato detenido rápido es un resultado, no un fracaso | Registro de lo detenido, también como aprendizaje, hacia T08 |

La evidencia pasa a [T08](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html). El **gobierno** dice cuándo se rediseña el sistema: si en cuatro trimestres menos del 60 % de las apuestas se decide a tiempo, o si el presupuesto no se usa dos trimestres seguidos. La revisión es trimestral con [D05](https://aaramirez.github.io/telco-red-de-sistemas/52-d05-evaluacion-y-adaptacion.html), que decidirá si T04 sigue como sistema o se integra con I07.

## Cómo se implementa, paso a paso

T04 pertenece a la **ola 3** (agosto a octubre de 2027), pero con la intención de ir lento: un sistema de innovación con presupuesto y sin disciplina sería otro piloto sin fin.

| Etapa | Qué se hace | Quién | Cuánto | Criterio que la cierra |
|---|---|---|---|---|
| 1 Definir | Nombrar a la dueña, línea base de 0 de 2, firmar `CR-T04` | Alberto Lugo, Sara Fajardo, Alicia Ferrán | 2 semanas | Contrato con línea base, meta, límites y dueña aceptada |
| 2 Modelar | Inventario de pilotos y de ideas pendientes, modelo causal, regla de decisión | Sara Fajardo, Tobías Vera | 3 semanas | Los factores tienen signo, rezago y evidencia |
| 3 Diseñar | Formato de apuesta, presupuesto con D03, contratos `CI-R043` y `CI-R044`, matriz de decisiones | Sara Fajardo, Amalia Cortés, Fabián Mora, Samuel Ponce | 6 semanas | Modelo operativo y contratos aprobados |
| 4 Instrumentar | Registro de apuestas, cálculo de tiempos y gasto, alertas | Tobías Vera, T01 | 4 semanas | Los indicadores se calculan solos y las alertas llevan a una decisión |
| 5 Implementar | Primer ciclo de pilotos acotados y taller de apuestas | Sara Fajardo y los dueños | 12 semanas | Piloto con procedimientos y forma de detener |
| 6 Validar | Comparar con el criterio y los límites; decidir | Tobías Vera y el analista de evaluación que T01 asigna | 3 semanas | Efecto probado y límites respetados |
| 7 Operar | Cadencia semanal por piloto y trimestral de portafolio | Sara Fajardo | 12 meses | Cuatro trimestres con el 80 % decidido a tiempo |
| 8 Evolucionar | Aprender, versionar, revisar con D05 | Sara Fajardo, D05 | Trimestral | Lo aprendido cambia el sistema |

**Estado en diciembre de 2027.** T04 cerró la **etapa 2, «modelado»** y es, junto con I06 e I07, el sistema más joven del mapa del capítulo [16](https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html). Falta cerrar la etapa 3: el presupuesto de US$36.000 con D03 y la firma de los dos contratos, entre enero y marzo de 2028.

> **Laboratorio interactivo: La lista de implantación de T04**
>
> Marca los pasos que ya están cumplidos y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Parte de «Diciembre de 2027» o de «Empezar de cero».
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/41-t04-innovacion.html#41-lab-3

## La tecnología que lo sostiene

| Pieza | Dónde vive |
|---|---|
| Registro de apuestas (hipótesis, presupuesto, plazo, criterio, decisión) | Registro ESM |
| Pruebas con clientes (consentimiento, muestra, comparación) | **CRM** (*Customer Relationship Management*, gestión de la relación con clientes) y plataforma de datos |
| Cálculo de tiempos y gasto | Plataforma de datos y **BI** (*Business Intelligence*, inteligencia de negocio; de T01) |
| Costo por apuesta | **ERP** (*Enterprise Resource Planning*, planificación de recursos empresariales; código de costo por apuesta, de S03) |
| Agentes del sistema | Plataforma de agentes (de T03) |

> **En la práctica.** A diciembre de 2026, algunos ejemplos públicos del mercado: para la gestión de experimentos, plataformas como Optimizely o herramientas de código abierto como GrowthBook; para entrevistas y síntesis de clientes, Dovetail o una simple carpeta compartida; para el método, el libro *The Lean Startup* de Eric Ries. Lo importante es la propiedad: cada apuesta tiene su criterio escrito antes y fechado, y el sistema que registra no permite editarlo después.

## Traspaso

**Decisiones tomadas:**

- `DEC-T04-001` (lunes 16 de agosto de 2027): toda apuesta tiene hipótesis, presupuesto máximo, plazo y criterio de parada antes de gastar.
- `DEC-T04-002` (martes 12 de octubre): hasta tres candidatos por trimestre.

**Pendientes:**

- `DEC-T04-003` (propuesta a D03): presupuesto de US$36.000 para el primer trimestre de 2028.
- Firmar `CI-R043` y `CI-R044` (hoy en borrador v0.1).
- Decidir sobre la relación propuesta con G03 para la autoinstalación guiada.
- Cerrar los dos pilotos heredados (TV por aplicación y oferta a edificios) con una decisión y su criterio, aunque sea tardío.

**Supuestos:** las probabilidades de cada apuesta son juicios y se anotan para calibrarlos; el MRR a 12 meses de cada apuesta es una estimación; el costo cargado es US$6.000 al mes por persona.

**Solicitudes a otros sistemas:** a S03, un código de costo por apuesta; a T05, el panel de clientes dispuestos a probar; a T06, la lista de verificación de exposición de clientes; a T01, el diseño de evaluación con grupo de comparación; a D03, el presupuesto del trimestre.

La idea clave: **innovar no es tener ideas: es poder cerrar a tiempo lo que no funciona, con las reglas escritas antes de gastar.**

### Pruébate

- **¿Por qué T04 no mide cuántas ideas se generan?**
  Respuesta: Porque lo que se mide se produce: un sistema premiado por ideas produce ideas, y lo escaso es el criterio para elegir y el coraje para cerrar.
- **Un piloto lleva US$21.000 gastados. ¿Cuenta eso para decidir si sigue?**
  Respuesta: No: es costo hundido. Importa cuánto falta gastar y qué se espera aprender con ello.
- **¿Por qué el criterio de parada se escribe antes de empezar?**
  Respuesta: Porque después de gastar nadie quiere defender un cierre; antes, la decisión es de principio y no de apego.
- **¿Por qué el indicador de T04 es «desconocido» en diciembre de 2027?**
  Respuesta: Porque no hay apuestas con plazo vencido: el denominador es cero. Publicar «0 %» o «100 %» sería inventar un dato.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué son las opciones reales y por qué sirven para pensar una apuesta pequeña que puede crecer?
   Pista: busca «real options valuation».
2. ¿Qué es un producto mínimo viable y en qué se diferencia de un prototipo?
   Pista: busca «minimum viable product Lean Startup».
3. ¿Qué es el sesgo del superviviente y cómo distorsiona lo que se aprende de las apuestas que sí llegaron a producción?
   Pista: busca «survivorship bias».
4. ¿Qué es el «valor esperado» y por qué no basta para decidir con apuestas pequeñas y raras?
   Pista: busca «expected value risk of ruin».

### Para saber más

- [Costo hundido (Wikipedia)](https://es.wikipedia.org/wiki/Costo_hundido) · artículo
- [Analítica de datos para el negocio: experimentos A/B](https://aaramirez.github.io/analitica-de-negocio/12-experimentos-ab.html) · curso
- [Gestión por resultados con IA: beneficios comprobados](https://aaramirez.github.io/gestion-por-resultados/12-beneficios-comprobados.html) · curso
