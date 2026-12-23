---
titulo: "T09 Tecnología y Datos"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 46 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/46-t09-tecnologia-y-datos.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# T09 Tecnología y Datos

*El martes 13 de abril de 2027 una actualización del sistema que guarda la ficha de cada cliente cambia el campo «motivo de la baja» de una lista de seis causas a un cuadro de texto libre. Durante seis días nadie lo nota: el tablero de bajas por causa sigue publicándose, pero la columna «otras» pasa del 6 % al 35 % y la meta por causa de Retención deja de poder evaluarse. Este capítulo es el expediente de T09, el sistema que decide cómo se conectan los datos de Fibra Ejemplo y que un indicador pueda seguirse hasta su origen: su contrato con un solo indicador principal (cuántos indicadores se pueden recalcular desde su fuente), el modelo causal de la confianza en un dato, los contratos de datos con aviso de 30 días y la frontera con G06, que opera lo que T09 diseña. Harás dos laboratorios, la lista de implantación y una práctica con datos del caso.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/46-t09-tecnologia-y-datos.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

## La idea con una analogía, y qué no es este sistema

Piensa en la trazabilidad de un alimento. Cuando un lote sale malo, un buen supermercado sabe de qué granja vino, por qué manos pasó, en qué camión viajó y a qué tiendas llegó, y retira solo ese lote. Sin esa cadena, retira todo o no retira nada. Un indicador funciona igual: el 1,5 % de clientes que se dieron de baja en un mes, tal como lo ves en un tablero, viene de una granja (el sistema que factura), pasó por manos (la ficha del cliente, una copia nocturna, una unión de tablas, una fórmula) y llegó a una tienda (el tablero). Si en alguno de esos pasos alguien cambió una receta sin avisar, el número engaña y nadie sabe dónde.

**T09 Tecnología y Datos** es el **sistema orientado a resultados** (*outcome-oriented system*) que construye y cuida esa cadena de trazabilidad. Un **resultado** (*outcome*) es un cambio verificable en el valor de la empresa; aquí es la confianza: que cualquier indicador principal pueda seguirse hasta su fuente y se pruebe cada día. Una **actividad** (*activity*) es lo que se hace para lograrla: conectar sistemas, escribir pruebas, catalogar tablas. Las actividades son medios; el sistema se gobierna por el resultado.

Tres cosas que T09 **no** es, según el criterio del [capítulo 6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html):

- **No es el departamento de TI** (tecnología de la información). Fernando, el gerente de tecnología, dirige personas de varias áreas, pero el sistema también depende de los dueños de cada fuente de datos. El organigrama no cambia.
- **No es un software.** El **BSS** (*Business Support System*, el sistema que factura), el **CRM** (*Customer Relationship Management*, la ficha del cliente) y el **ERP** (*Enterprise Resource Planning*, contabilidad y compras) son fuentes; la plataforma de datos es una herramienta. El software de un telco se cuenta en «Arquitectura de los sistemas de un telco» ([curso](https://aaramirez.github.io/arquitectura-de-sistemas-telco/)); aquí «sistema» es un resultado con dueño y ciclo cerrado.
- **No es G06 ni T01.** G06 opera los servicios (cuándo se cambia, quién respalda); T01 convierte los datos en evidencia (diccionario, tableros, modelos). T09 decide qué entra a producción y con qué contrato.

*Una propuesta, no una norma.* El modelo de 35 sistemas, la ficha de 12 componentes y las 8 etapas son una propuesta de este caso. Fibra Ejemplo es ficticia y su historia (enero de 2027 a marzo de 2028) es ficción: las cifras son ilustrativas.

## Ficha ejecutiva

| Campo | T09 en Fibra Ejemplo |
|---|---|
| Propósito | Que cada indicador principal pueda recalcularse desde su fuente, con pruebas diarias |
| Resultado | Indicadores trazables: de 0 % (diciembre de 2026) a 95 % o más |
| Brecha en diciembre de 2027 | 85,7 % (30 de 35 indicadores principales), nueve puntos bajo la meta |
| Dueño | Fernando, gerente de tecnología (Silvana Ocampo, arquitecta, en su equipo) |
| Límites | Mínimo privilegio; ningún cambio de fuente sin contrato versionado y 30 días de aviso; todo agente con registro; lo que T09 administra del programa, dentro de US$15.800 al mes |
| Decisión pendiente | `DEC-T09-005`: extender las pruebas diarias de los 22 conjuntos críticos a los demás conjuntos de datos |
| Próximos criterios | 95 % durante seis meses seguidos; revisión de accesos de los agentes; versionar la arquitectura |

## Identidad y límites

T09 existe para que un dato signifique lo mismo en la fuente y en el tablero y para que un cambio técnico no rompa a nadie sin aviso. Dentro quedan la **arquitectura de referencia** (las capas y los estándares), la **integración** de las siete fuentes (BSS, CRM, el **OSS** —*Operations Support System*, soporte a las operaciones—, el **NMS** —*Network Management System*, gestión de la red—, ERP, el **ACS** —*Auto Configuration Server*, que configura los equipos de los clientes— y el **GIS** —*Geographic Information System*, el mapa de la planta—), la **plataforma de datos** (catálogo, linaje, pruebas de calidad y modelos de datos de cliente, servicio, baja y factura), la plataforma sobre la que corren los agentes de **IA** (inteligencia artificial) y los **contratos de datos**. Quedan fuera la operación diaria de esos servicios (G06), los tableros, el diccionario de indicadores y los modelos (T01), las reglas de los agentes (T03) y el riesgo de seguridad como política (T06).

El caso de frontera: cuando el CRM se cae a las 3:00, el servicio es de G06; que el campo que cambió rompa un tablero, es de T09. La figura siguiente lo muestra como capas: T09 diseña la columna entera, G06 opera lo que está debajo.

*Diagrama: **Los vecinos de T09.** El sistema al centro y tres entregas a la derecha: datos confiables a T01 (R053), plataforma e integraciones a T03 (R054) y arquitectura tecnológica a G06 (R055). Las tres flechas son naranjas: son habilitaciones, en las que quien las presta no reporta a quien las usa. A la izquierda no hay ninguna relación de entrada en el registro: T09 usa los servicios de G06 sin contrato, y el capítulo 53 lo revisa.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/46-t09-tecnologia-y-datos.html#46-diagrama-1))

*Diagrama: **Las capas de la tecnología.** Abajo, las siete fuentes (BSS, CRM, OSS, NMS, ERP, ACS y GIS), que operan G06 y sus dueños técnicos. Encima, la integración con contratos versionados y una llave común de cliente y de servicio, y la plataforma de datos con catálogo, linaje y pruebas. Arriba, los consumidores: el **BI** (*Business Intelligence*, los tableros y análisis) de T01, la plataforma de agentes de T03 y el **registro ESM** (*Enterprise System Management*, la plataforma donde viven los contratos, los modelos y las decisiones de los 35 sistemas). A la derecha, la frontera: T09 diseña las capas, los datos y los contratos; G06 opera los servicios y el soporte.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/46-t09-tecnologia-y-datos.html#46-diagrama-2))

## Contrato de resultados

El **contrato de resultados** (*outcome contract*, `OUTCOMES.md`) fija qué se logra y dentro de qué límites; la ficha de cada indicador está en «Definir indicadores» ([la ficha técnica](https://aaramirez.github.io/definicion-de-indicadores/03-la-ficha-tecnica.html)) y el contrato mismo, en «Gestión por resultados con IA» ([capítulo 4](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html)). El de T09, `CR-T09 v1`, se firmó el 23 de febrero de 2027; la versión 2, el 5 de octubre, agregó los días de integración.

**El indicador principal: la confianza se mide por trazabilidad.** `KPI.T09.INDICADORES_TRAZABLES` = indicadores principales de los contratos vigentes que tienen **linaje** (*lineage*, el recorrido documentado de un dato desde su fuente) completo y pasan sus pruebas de calidad todos los días ÷ indicadores principales de los contratos vigentes. Un indicador cuenta solo si tiene las dos cosas: el camino escrito y la prueba diaria. La fuente es el catálogo de datos, cruzado con el registro de contratos de D02.

La **línea base** (*baseline*) de diciembre de 2026 es cero: nada estaba catalogado ni probado. La **meta** (*target*) es 95 % o más. A medida que D02 firma contratos, el denominador crece, y por eso el indicador sube con esfuerzo y no solo con el tiempo:

| Corte | Indicadores principales de los contratos | Con linaje y pruebas diarias | Indicador |
|---|---|---|---|
| Marzo de 2027 | 14 | 9 | 64,3 % |
| Junio de 2027 | 19 | 15 | 78,9 % |
| Septiembre de 2027 | 28 | 23 | 82,1 % |
| Diciembre de 2027 | 35 (34 firmados y el de S00, propuesto) | 30 | 85,7 % |

Alrededor del principal hay cinco indicadores de apoyo:

| Indicador | Fórmula en palabras | Base | Meta | Alerta | Diciembre de 2027 |
|---|---|---|---|---|---|
| `KPI.T09.PRUEBAS_DE_CALIDAD` | Pruebas diarias que pasan ÷ pruebas corridas | Sin medir | ≥ 99 % | < 97 % | 98,6 % |
| `KPI.T09.FRESCURA_DE_DATOS` | Días con las cuatro fuentes cargadas antes de las 4:00 | Sin medir | ≥ 99 % | < 95 % | 97 % (11 días tardíos en 2027) |
| `KPI.T09.DIAS_DE_INTEGRACION` | Días hábiles para conectar una fuente nueva | 25 | ≤ 10 | > 20 | 12 |
| `KPI.T09.CONTRATOS_DE_DATOS_VIGENTES` | Flujos críticos con contrato versionado ÷ flujos críticos | 0 de 24 | 24 de 24 | < 18 | 20 de 24 |
| `KPI.T09.INCIDENTES_DE_DATOS_SILENCIOSOS` | Datos incorrectos publicados sin alerta, por trimestre | 11 | ≤ 2 | > 6 | 2 (cuarto trimestre) |

Los **límites** (*guardrails*) son lo que no se puede degradar para llegar a la meta. Son cinco: el **mínimo privilegio** (cada persona y cada agente accede solo a lo que necesita, y los datos personales no salen de la plataforma); ningún cambio de una fuente sin contrato versionado y 30 días de aviso, salvo una emergencia de seguridad; todo agente con identidad propia y registro de cada llamada; ningún indicador que haya perdido sus pruebas se publica como bueno (se muestra «desconocido»); y lo que T09 administra del programa (plataforma de datos y BI, flujos de trabajo y registro ESM) dentro de US$15.800 al mes. Que la trazabilidad suba por **sacar indicadores del contrato**, en vez de probarlos, no es un éxito: es un fracaso con buen aspecto.

La dirección no fijó una meta de trazabilidad: 95 % es la propuesta de Fernando, aprobada por D02.

## Modelo causal

El **modelo causal** (*causal model*) dice qué determina el resultado. Para la confianza en un dato hay una identidad simple: **un indicador es confiable cuando se sabe de dónde viene, se prueba cada día y los cambios de su fuente se avisan antes de hacerse.** Seis factores empujan esa condición.

| Factor | Signo sobre la confianza | Rezago | Control | Evidencia |
|---|---|---|---|---|
| Arquitectura de referencia | + | 1 a 3 meses | Directo | Antes de ella, cada área conectaba su fuente a su manera; la integración tardaba 25 días |
| Calidad de datos (pruebas diarias) | + | 1 mes | Directo | Con pruebas, 3 de 11 conjuntos tuvieron un incidente silencioso; sin ellas, 9 de 11 |
| Linaje y catálogo | + | 1 a 2 meses | Directo | El corte de abril tardó seis días en encontrarse porque nadie sabía quién usaba el campo |
| Integraciones con contrato | + | 2 a 4 meses | Influenciable | Dependen de los dueños de cada fuente |
| Capacidad evolutiva (deuda técnica) | + | 6 meses o más | Influenciable | 17 de 186 componentes sin soporte, según G06 |
| Seguridad y mínimo privilegio | Límite | Inmediato | Directo | No se cruza para ganar velocidad |

El **rezago** (*lag*) importa: una prueba nueva protege desde el día siguiente, pero un contrato de datos tarda meses en cubrir a todos los consumidores. Por eso se mide la frescura con un indicador **adelantado** (*leading indicator*: las cargas a tiempo) y los incidentes silenciosos con uno **rezagado** (*lagging indicator*: cuando ya llegaron al tablero).

*Diagrama: **El modelo causal de T09.** Seis causas a la izquierda alimentan un resultado: indicadores con linaje y pruebas. Las cuatro primeras (arquitectura de referencia, calidad de datos, linaje y catálogo, integraciones con contrato) empujan a favor; la capacidad evolutiva (deuda técnica) también, pero con un rezago de seis meses o más. La seguridad y el mínimo privilegio no son una palanca sino un límite que no se cruza. Cada flecha dice su signo, su rezago y su grado de control.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/46-t09-tecnologia-y-datos.html#46-diagrama-3))

> **Laboratorio interactivo: El linaje de un indicador**
>
> Sigue el **churn** (la tasa de bajas: bajas del mes ÷ clientes al inicio del mes) desde el BSS hasta el tablero. Parte de diciembre de 2026 (1.500 bajas de 100.000 clientes) y activa una falla en cada paso: la fecha, el motivo, la copia nocturna, la unión o la base del tablero. Prueba con las pruebas de calidad activadas y sin ellas, y mira dónde se rompe el veredicto. Con agosto de 2027 (569 bajas; el límite estricto es 536) y septiembre (535; límite 545) comprueba que un error pequeño cambia el semáforo.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/46-t09-tecnologia-y-datos.html#46-lab-1

## Intervenciones y modo de operación

Cada causa prioritaria necesita una **intervención** (*intervention*): una acción con disparador, costo, efecto esperado y forma de revertirla (`OPERATING_MODEL.md`). T09 tiene cuatro, con identificadores `INT-T09-NN`.

| ID | Qué hace | Disparador | Costo | Efecto esperado | Reversión |
|---|---|---|---|---|---|
| `INT-T09-01` Diseñar plataformas | Arquitectura de referencia y decisiones de arquitectura (**ADR**, *Architecture Decision Record*), con estándares de seguridad | Una plataforma o fuente nueva; revisión anual | Parte de las personas de T09 | Una decisión en 5 días hábiles; menos duplicación | Se corrige con otra decisión de arquitectura |
| `INT-T09-02` Integrar | Conectar CRM, BSS, OSS, NMS, ERP, ACS y GIS con **APIs** (*Application Programming Interface*, la puerta por la que un sistema le pide datos a otro) y eventos, con una llave común de cliente y de servicio | Pedido de un sistema con su necesidad de datos | Dos ingenieros de integración | De 25 a 12 días por fuente nueva | Se desconecta la integración; los datos de la fuente quedan |
| `INT-T09-03` Gobernar datos | Catálogo, linaje y pruebas diarias de calidad y frescura | Cada indicador principal nuevo; cada noche | US$8.400 al mes de plataforma de datos y BI | Incidentes silenciosos de 11 a 2 por trimestre | Se apagan las pruebas; el dato vuelve a mostrarse sin garantía |
| `INT-T09-04` Entregar contratos de datos | Versión, campos, formato, aviso de 30 días y pruebas de cada consumidor | Todo cambio de una fuente crítica | Una persona de gobierno de datos | De 0 a 20 de 24 flujos con contrato | Se vuelve a la versión anterior mientras conviven |

Un cambio a una fuente sigue cinco pasos: proponer, medir el impacto, avisar, probar y migrar. El **contrato de datos** (*data contract*) es el acuerdo escrito entre quien produce un dato y quien lo usa: qué campos, en qué formato, con qué significado, con qué aviso se cambian. Es la misma idea del contrato de interfaz entre sistemas ([capítulo 11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html)), aplicada a una tabla.

*Diagrama: **El linaje del churn de diciembre de 2026.** Seis pasos de izquierda a derecha: el BSS registra la baja con la fecha del fin efectivo del servicio, el CRM anota el motivo, una extracción nocturna copia ambos, el almacén guarda las tablas, el modelo divide bajas entre clientes al inicio del mes y el tablero muestra 1,5 % (1.500 de 100.000). Debajo de cada paso, la prueba que lo vigila. El error pequeño pesa cuando el mes está cerca del límite: en septiembre de 2027, con 535 bajas contra un límite de 545, un error de 11 bajas (0,01 puntos) cambia el semáforo de verde a rojo; por eso un dato dudoso se muestra como «desconocido» y no como verde.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/46-t09-tecnologia-y-datos.html#46-diagrama-4))

*Diagrama: **Un cambio con contrato de datos.** Cinco pasos: el dueño de la fuente propone la versión nueva, el analista de T09 mide el impacto (consumidores, flujos de carga —*pipelines*— y tableros afectados), se avisa con 30 días en que conviven la versión vieja y la nueva, cada consumidor corre sus pruebas contra la nueva y, al final, se migra y se retira la vieja con el visto bueno de todos. Sin contrato, el paso 2 no existe: el cambio llega al consumidor el día que se publica.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/46-t09-tecnologia-y-datos.html#46-diagrama-5))

> **Laboratorio interactivo: Un contrato de datos**
>
> Cambia un campo del CRM y mira qué sistemas se caen. Elige uno de cuatro cambios (renombrar el motivo, partir «fallas», cambiar el formato de la fecha o quitar el identificador del servicio) y alterna con y sin contrato. Con contrato, mueve los días de aviso entre 0 y 30 y mira cuántos de los seis consumidores alcanzan a migrar.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/46-t09-tecnologia-y-datos.html#46-lab-2

**Modo de operación.** En modo normal corren las pruebas de cada noche y el aviso de cambios. En modo **alerta** (una prueba crítica falla, una carga llega después de las 4:00) decide el ingeniero de datos de guardia: reprocesa o publica «desconocido». En **contingencia** (una fuente caída o un incidente de seguridad) Fernando coordina con G06 y T06, y el procedimiento corre por escrito. Si dos intervenciones chocan (una migración y el cierre mensual), manda D04 los lunes a las 9:00.

## Capacidades

Una **capacidad** (*capability*) es algo que el sistema sabe o puede hacer, con independencia de quién lo haga. Las de T09:

| Tipo | Capacidad | Existe / falta | Quién la presta |
|---|---|---|---|
| Humana | Ingeniería de datos y de integración | Existe: Tamara Beltrán y Emiliano Ruiz lideran los equipos | T09 |
| Humana | Gobierno de datos (catálogo, definiciones, contratos) | Existe con una persona; falta respaldo | T09 |
| Datos | Catálogo con linaje de los indicadores principales | Se construyó en la etapa 4; 30 de 35 completos | T09 |
| Datos | Llave común de cliente y de servicio | Existe desde febrero de 2027 | T09 |
| Tecnología | Plataforma de datos: catálogo, linaje y pruebas (herramientas como dbt, Apache Airflow y PostgreSQL, solo ejemplos) | Existe | T09 |
| Tecnología | Integración con APIs y eventos versionados | Existe en seis de las siete fuentes | T09 y G06 |
| Agentes de IA | `ag-t09-observador`, `ag-t09-analista` y `ag-t09-evaluador` | Operativos desde abril de 2027 | T03 |

## Roles

El **dueño del resultado** (*outcome owner*) es **Fernando**, una persona. No sustituye a los gerentes funcionales: el caso le agrega los sistemas al organigrama. La **comunidad profesional** (*chapter*, *community of practice*) de datos cuida el oficio; el sistema decide en qué se aplica.

| Rol | Quién | Dedicación a T09 | Decide |
|---|---|---|---|
| Dueño del resultado | Fernando | 25 % del tiempo; el resto, gerencia de tecnología | Prioridades, **CAPEX** (*capital expenditure*, inversión) hasta US$10.000, aprobar un contrato de datos |
| Arquitecta | Silvana Ocampo | 30 % (el resto es de D05) | Decisiones de arquitectura |
| Líder de ingeniería de datos | Tamara Beltrán | 100 % (equipo de 3 personas) | Qué prueba se escribe primero |
| Líder de integración | Emiliano Ruiz | 100 % (equipo de 2 personas) | El orden de las fuentes por conectar |
| Gobierno de datos | Una persona | 100 % | Versionar un contrato dentro de la política |
| Seguridad | Irene (T06) | 20 % | Aprobar un acceso a datos personales |
| Agentes de IA | `ag-t09-observador`, `ag-t09-analista`, `ag-t09-evaluador` | Continua | Solo el nivel 1 |

En total son unas 6,75 personas equivalentes (3 + 2 + 1 más 0,2 de Irene, 0,25 de Fernando y 0,3 de Silvana), que a US$6.000 de costo cargado suman US$40.500 al mes. Ya están en la nómina. **Silvana Ocampo** tiene la doble estructura: 30 % en T09 y el resto en D05, el sistema que evalúa la organización; si chocan, decide D04.

## Interfaces

Una **interfaz** (*interface*) es lo que un sistema le entrega a otro; el **contrato de interfaz** (*interface contract*) escribe cuánto, cuándo, con qué calidad y a quién se escala (el [capítulo 11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html) es el dueño de los tipos). T09 no recibe ninguna relación del registro y entrega tres:

| ID | Sentido | Tipo | Qué fluye | Contrato |
|---|---|---|---|---|
| R053 | De T09 a T01 | Habilitación | Datos confiables | `CI-R053`: las cuatro fuentes cargadas antes de las 4:00, con prueba de frescura y disponibilidad de 99,5 %; catálogo con linaje; aviso de incidente en una hora |
| R054 | De T09 a T03 | Habilitación | Plataforma, identidades y secretos | `CI-R054`: plataforma al 99,5 %; una fuente nueva conectada en 10 días hábiles |
| R055 | De T09 a G06 | Habilitación | Arquitectura y estándares | `CI-R055`: arquitectura de referencia versionada; una decisión de arquitectura en 5 días hábiles |

**El contrato `CI-R053`.** Es el que da sentido al sistema ante T01: de él depende que la lista de los lunes de Retención se arme con datos del día. Dice: qué entrega T09 (las cuatro fuentes cargadas antes de las 4:00 con una prueba de frescura, y el catálogo con linaje); cuánto (99,5 % de disponibilidad y 99 % de los días a tiempo, hoy 97 %); a quién avisa (a T01 en una hora si una carga falla); y qué pasa si falla: dos semanas seguidas bajo el 99 % suben a D04 el lunes a las 9:00. Lo que hace T01 cuando el dato no llega, publicar «desconocido» con la última lista buena, está en su capítulo ([capítulo 38](https://aaramirez.github.io/telco-red-de-sistemas/38-t01-inteligencia-empresarial.html)).

La frontera con G06 es una convención: T09 decide qué entra a producción; G06 decide cuándo y cómo se opera ([capítulo 35](https://aaramirez.github.io/telco-red-de-sistemas/35-g06-operacion-tecnologica.html)). Hoy T09 usa los servicios de G06 sin un contrato propio; el capítulo 53 recomienda escribirlo.

## Recursos

Los **recursos** son lo que el sistema necesita para operar: demanda, capacidad y costo.

| Recurso | Demanda / capacidad | Costo |
|---|---|---|
| Personas | 6,75 personas equivalentes | US$40.500 al mes, ya en nómina |
| Plataforma de datos y BI | Catálogo, linaje y pruebas de 22 conjuntos críticos, con la revisión de accesos | US$8.400 al mes, del programa |
| Plataforma de flujos de trabajo | Integración de las siete fuentes y contratos de datos | US$4.000 al mes, del programa |
| Registro ESM | Contratos, modelos causales y decisiones de los 35 sistemas | US$3.400 al mes, del programa |
| Total que administra T09 | Tres de los seis componentes del programa | US$15.800 al mes |

El programa de implantación cuesta US$60.000 al mes (en miles: personas 30,0; datos y BI 8,4; agentes 4,2; flujos 4,0; registro ESM 3,4; gestión del cambio 10,0) y el [capítulo 54](https://aaramirez.github.io/telco-red-de-sistemas/54-la-hoja-de-ruta.html) es su dueño. De ahí T09 administra US$15.800 (8,4 + 4,0 + 3,4). La plataforma de agentes (US$4.200) es de T03, y no hay una línea de seguridad aparte: la revisión de accesos va dentro de datos. Las cuotas de uso de los modelos de los agentes se cargan a cada sistema que los usa ([capítulo 40](https://aaramirez.github.io/telco-red-de-sistemas/40-t03-ia-y-automatizacion.html)), no a T09. Las personas de T09 no suman a esos US$15.800, porque están en la línea de nómina de **OPEX** (*operating expenditure*, gasto operativo) de Administración.

## Decisiones y autonomía

La **autonomía acotada** (*bounded autonomy*) deja cada decisión en el nivel más bajo que no pone en riesgo el resultado. El [capítulo 12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html) explica los cuatro niveles.

| Nivel | Quién | Qué decide en T09 |
|---|---|---|
| 1. Automático | Los agentes | Correr las pruebas, marcar «desconocido» un indicador que falla, abrir el caso (*ticket*, la solicitud registrada en el sistema de soporte) con el linaje afectado, medir el impacto de un cambio |
| 2. Operativo | Ingenieros de guardia, Tamara y Emiliano | Reprocesar una carga, reiniciar un flujo según el procedimiento, aprobar un contrato de datos de una versión menor |
| 3. Dueño | Fernando | Una versión mayor de un contrato, CAPEX hasta US$10.000, el orden de las integraciones, una decisión de arquitectura |
| 4. Gobierno | D03, D04, T06 | CAPEX sobre US$10.000 (D03); un conflicto entre sistemas (D04); una excepción al mínimo privilegio (T06) |

Un agente nunca cambia sus propios umbrales, ni da de alta una identidad, ni aprueba un contrato de datos. `ag-t09-analista` lee el catálogo y el registro de ejecuciones y propone; no ejecuta cambios. El **escalamiento** (*escalation*) sube un nivel si una carga crítica falla dos noches seguidas o si se detecta un acceso fuera del mínimo privilegio.

## Observabilidad

La **observabilidad** (*observability*) es poder ver el estado del sistema y sus causas con datos confiables. Cada alerta debe terminar en una decisión.

| Alerta | Umbral | Responsable | Decisión |
|---|---|---|---|
| Prueba crítica falla | Una prueba de un indicador principal | Tamara | Retener la publicación o reprocesar |
| Carga tardía | Una fuente sin cargar a las 4:00 | Ingeniero de guardia | Avisar a T01 en una hora; reprocesar |
| Cambio sin contrato | Un esquema distinto al registrado | Gobierno de datos | Detener la carga y llamar al dueño de la fuente |
| Calidad del mes | Pruebas que pasan bajo 97 % | Fernando | Congelar nuevas integraciones; informar a D02 |

Un dato ausente se muestra como desconocido, nunca como bueno. Las fuentes son el catálogo, el registro de ejecuciones de cada flujo de carga y el registro de contratos; el tablero del sistema usa herramientas como OpenLineage para el linaje y pruebas de datos como las de dbt (solo ejemplos públicos a diciembre de 2026).

### Práctica (en la terminal): Valida un contrato de datos y mira qué se publica

Vas a probar diez registros de bajas contra el contrato versión 1 de la tabla `bajas`: cuatro campos, fecha en formato AAAA-MM-DD dentro del mes, motivo de una lista de seis y un servicio por baja. Solo necesitas Python 3 (la biblioteca estándar, sin instalar nada). Guarda este programa como `contrato_bajas.py`:

```
import re

# Contrato de datos "bajas" versión 1 (campos, formato y valores permitidos)
CAMPOS = ["id_cliente", "id_servicio", "fecha_baja", "motivo_baja"]
MOTIVOS = {"fallas", "precio", "atencion", "mora", "mudanza", "otras"}
MES = "2027-09"

# Registros que llegan del CRM al almacén (algunos traen defectos a propósito)
REGISTROS = [
    {"id_cliente": "C0001", "id_servicio": "S0001", "fecha_baja": "2027-09-03", "motivo_baja": "fallas"},
    {"id_cliente": "C0002", "id_servicio": "S0002", "fecha_baja": "2027-09-04", "motivo_baja": "precio"},
    {"id_cliente": "C0003", "id_servicio": "S0003", "fecha_baja": "05/09/2027", "motivo_baja": "mora"},
    {"id_cliente": "C0004", "id_servicio": "S0004", "fecha_baja": "2027-09-07", "motivo_baja": "se fue porque el internet no sirve"},
    {"id_cliente": "C0005", "id_servicio": "S0004", "fecha_baja": "2027-09-08", "motivo_baja": "atencion"},
    {"id_cliente": "C0006", "fecha_baja": "2027-09-09", "motivo_baja": "mudanza"},
    {"id_cliente": "C0007", "id_servicio": "S0007", "fecha_baja": "2027-10-02", "motivo_baja": "otras"},
    {"id_cliente": "C0008", "id_servicio": "S0008", "fecha_baja": "2027-09-12", "razon_baja": "fallas"},
    {"id_cliente": "C0009", "id_servicio": "S0009", "fecha_baja": "2027-09-14", "motivo_baja": "precio"},
    {"id_cliente": "C0010", "id_servicio": "S0010", "fecha_baja": "2027-09-15", "motivo_baja": "mora"},
]

def prueba(r, vistos):
    """Devuelve la lista de pruebas del contrato que el registro no pasa."""
    falla = []
    for c in CAMPOS:
        if c not in r:
            falla.append(f"falta el campo {c}")
    if "fecha_baja" in r:
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", r["fecha_baja"]):
            falla.append("formato de fecha")
        elif not r["fecha_baja"].startswith(MES):
            falla.append("fecha fuera del mes")
    if "motivo_baja" in r and r["motivo_baja"] not in MOTIVOS:
        falla.append("motivo fuera de la lista")
    s = r.get("id_servicio")
    if s is not None:
        if s in vistos:
            falla.append("servicio repetido")
        vistos.add(s)
    return falla

vistos, malos = set(), 0
for r in REGISTROS:
    f = prueba(r, vistos)
    if f:
        malos += 1
        print(r["id_cliente"], "->", "; ".join(f))

total = len(REGISTROS)
tasa = 100 * (total - malos) / total
print(f"Pasan {total - malos} de {total} registros: {tasa:.1f} % (meta 99 %)".replace(".", ","))
print("PUBLICA" if tasa >= 99 else "RETIENE: el tablero muestra «desconocido»")
```

```
# Windows
python contrato_bajas.py

# macOS y Linux
python3 contrato_bajas.py
```

1. Mira qué defecto detecta cada prueba y cuántos registros pasan.
2. Corrige los seis registros defectuosos uno por uno (la fecha con guiones, el motivo dentro de la lista, un servicio distinto, el campo `id_servicio`, la fecha dentro de septiembre y el campo con el nombre correcto) y vuelve a correr: mira cuándo cambia de «RETIENE» a «PUBLICA».
3. Sin tocar `MOTIVOS` (el contrato sigue en su versión 1), agrega un registro nuevo con `"motivo_baja": "cobertura"`, como si el CRM hubiera empezado a enviar un motivo nuevo sin avisar: mira que la prueba lo marca como «motivo fuera de la lista». Después agrega `"cobertura"` a `MOTIVOS` (la versión 2 del contrato) y vuelve a correr: ahora pasa, y eso es lo que habrían hecho los consumidores con 30 días de aviso, ajustar sus pruebas antes del cambio.
4. Baja la meta a 60 % y mira qué registros publicarías con un contrato demasiado flojo.

**Qué observar:** con los seis defectos pasan 4 de 10 registros (40,0 %) y el contrato retiene la publicación: eso es lo correcto, porque un tablero con 6 de 10 bajas mal clasificadas es peor que uno que dice «desconocido». Cada defecto es de un tipo distinto (formato, valor, duplicado, campo ausente, fuera del mes y campo renombrado) y cada uno corresponde a una causa real de incidente silencioso. Un contrato sirve solo si se prueba todos los días y se versiona: el registro con «cobertura» del paso 3 falla contra la versión 1 aunque el dato sea «razonable»: sin aviso, el cambio se descubre por el tablero; con aviso, por la prueba.

## Evaluación

La **evaluación** (`EVALUATION.md`) responde si una intervención funcionó, no solo si el resultado mejoró. Un resultado que mejora no prueba nada: pudo ser el calendario.

- **Pruebas diarias (`INT-T09-03`).** No había forma de comparar contra el pasado, así que se hizo un **despliegue escalonado**: de 22 conjuntos de datos críticos, elegidos al azar, 11 recibieron las pruebas diarias el 1 de marzo de 2027 (grupo A) y los otros 11, el 1 de junio (grupo B, que funcionó como **grupo de control**, *control group*). Entre marzo y mayo, 3 de los 11 conjuntos del grupo A tuvieron algún incidente silencioso, contra 9 de los 11 del grupo B: 27,3 % contra 81,8 %, una diferencia de 55 **puntos porcentuales** (pp), con un **intervalo de confianza** (*confidence interval*: el rango en el que, con ese nivel de confianza, cabe la diferencia real) del 95 % de unos 20 a 89 pp. La muestra es pequeña y el intervalo es ancho: es evidencia, no certeza. A partir del 1 de junio el grupo B también recibió las pruebas.
- **Contratos de datos (`INT-T09-04`).** Es un antes y después: los incidentes silenciosos bajaron de 11 por trimestre (antes de las pruebas) a 2 (cuarto trimestre), cuando 20 de los 24 flujos críticos ya tenían contrato. No hay control, y el trimestre también tuvo más pruebas; por eso no se le atribuye todo el cambio.
- **Integración (`INT-T09-02`).** El tiempo de conectar una fuente nueva bajó de 25 a 12 días con la arquitectura de referencia; no llegó a la meta de 10.

Se **escala, pivota o detiene** con umbrales fijados antes: las pruebas diarias se extienden si los incidentes silenciosos bajan 30 pp o más, y se extendieron al grupo B por esa regla. La extensión a todos los demás conjuntos es `DEC-T09-005`, todavía pendiente.

## Aprendizaje y gobierno

El **aprendizaje** (`LEARNING.md`) cambia cómo se opera. T09 registra cuatro:

- `APR-T09-001`: un cambio de campo sin aviso se descubre por el tablero equivocado, no por la prueba; el contrato de datos se escribe antes del cambio.
- `APR-T09-002`: el linaje se construye de atrás hacia adelante, desde los indicadores del contrato, no desde las tablas.
- `APR-T09-003`: un indicador sin dueño de la fuente no se puede arreglar: el contrato nombra a una persona.
- `APR-T09-004`: la prueba más valiosa es la comparación con el libro de bajas del BSS, no la de formato.

Cada incidente de datos deja una lección que viaja a T08 por R075 en cinco días hábiles. El **gobierno** (`GOVERNANCE.md`) fija cuándo se revisa y cuándo se rediseña: el contrato se revisa cada trimestre con D05 y se versiona; la arquitectura de referencia se revisa cada seis meses. Si el catálogo de datos crece hasta necesitar un dueño propio, D05 revisará en 2028 si debe separarse de T09.

## Cómo se implementa, paso a paso

**Estado en diciembre de 2027.** T09 cerró la **etapa 5, implementar** (operativo): el catálogo y las pruebas corren, seis de las siete fuentes están conectadas con contrato y el primer contrato de datos se publicó con 30 días de aviso. Falta la etapa 6, **validar**: la comparación de grupos está hecha, pero faltan la revisión de los accesos de los agentes y la decisión de extender las pruebas (`DEC-T09-005`). Las etapas 7 y 8 están más atrás: el 85,7 % de trazabilidad no llega a la meta de 95 %.

Las **ocho etapas** del método, con lo que se hace en T09 (el [capítulo 10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) es el dueño del método). Los plazos son semanas de esfuerzo de cada etapa, no fechas seguidas: las etapas se solapan, y por eso las 55 semanas de las etapas 1 a 5 no se suman en el calendario. Solo el contrato (23 de febrero de 2027) y las primeras pruebas diarias (1 de marzo) tienen fecha fija; las pruebas se escribieron sobre el diseño que se cerraba en febrero, y el catálogo y las integraciones siguieron hasta el otoño.

| Etapa | Qué se hace | Quién | Plazo (esfuerzo) | Criterio que la cierra |
|---|---|---|---|---|
| 1. Definir | Línea base, contrato y dueño | Fernando, Alicia Ferrán | 4 semanas | El contrato firmado (`CR-T09 v1`, 23 de febrero de 2027) |
| 2. Modelar | Inventariar las siete fuentes y escribir el modelo causal | Fernando, Silvana Ocampo | 9 semanas | Seis causas con signo, rezago y evidencia |
| 3. Diseñar | Arquitectura de referencia, cuatro intervenciones y contratos R053 a R055 | Silvana Ocampo, Fernando | 9 semanas | Modelo operativo y contratos aprobados |
| 4. Instrumentar | Catálogo, linaje, pruebas diarias y agentes en **modo sombra** (*shadow mode*: observan y no actúan) | Tamara Beltrán, Iván Carrasco | 15 semanas | Indicadores solos, alertas probadas |
| 5. Implementar | Conectar las fuentes con contrato y publicar el primer contrato de datos | Emiliano Ruiz, Silvana Ocampo | 18 semanas | Corre y se puede revertir |
| 6. Validar | Comparar grupos y comprobar límites | Evaluador y T01 | 17 semanas | Efecto probado y límites respetados |
| 7. Operar | Cadencia, excepciones y seis meses sobre 95 % | Fernando | Continuo | 95 % durante seis meses |
| 8. Evolucionar | Pasar lecciones, versionar, revisar con D05 | Fernando, Silvana Ocampo | Trimestral | Mejoras verificadas y versionadas |

> **Laboratorio interactivo: La lista de implantación de T09**
>
> Marca los pasos cumplidos de T09 y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Parte de «Diciembre de 2027» (etapa 5 cerrada) y desmarca un paso de la etapa 2: mira cómo el sistema retrocede aunque haya pasos cumplidos más adelante.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/46-t09-tecnologia-y-datos.html#46-lab-3

## La tecnología que lo sostiene

Dónde vive cada pieza (las marcas son ejemplos públicos del mercado, a diciembre de 2026, nunca una recomendación):

- **Fuentes:** BSS y CRM (los operan G06 y sus dueños técnicos), OSS y NMS para la red, ERP para contabilidad, ACS para los equipos de los clientes y GIS para la planta; las herramientas del mercado van de SmartOLT y OZMap a las plataformas de CRM y ERP más conocidas.
- **Integración:** APIs y eventos versionados con una llave común de cliente y de servicio; un bus de mensajes o una herramienta de integración según la fuente.
- **Plataforma de datos:** almacén con tablas de cliente, servicio, baja y factura; orquestación (Apache Airflow), transformaciones y pruebas (dbt), base de datos (PostgreSQL), linaje (OpenLineage) y catálogo.
- **Contratos de datos:** archivos versionados en un repositorio, con una especificación como Open Data Contract Standard.
- **Plataforma de agentes:** identidades, secretos y registro de cada llamada; T03 pone las reglas y administra su costo (US$4.200 al mes); T09 le da las identidades, los secretos y las integraciones.
- **Registro ESM:** guarda el contrato, el modelo causal y las decisiones de T09; el capítulo 55 lo describe.

## Traspaso

El **traspaso** es lo que queda dicho para quien lea el expediente después.

- **Decisiones tomadas:** `DEC-T09-001` (11 de febrero de 2027): llave común de cliente y de servicio para las siete fuentes. `DEC-T09-002` (1 de marzo): pruebas diarias en 11 de los 22 conjuntos críticos, para poder comparar. `DEC-T09-003` (1 de junio): pruebas en los 11 restantes, tras ver el resultado. `DEC-T09-004` (5 de octubre): 30 días mínimos de aviso por cambio de una fuente y decisiones de arquitectura en 5 días hábiles.
- **Pendientes:** `DEC-T09-005` (extender las pruebas diarias a todos los conjuntos); revisar los accesos de los agentes; alcanzar 95 % de trazabilidad; llegar a 24 de 24 flujos con contrato.
- **Supuestos:** el sorteo de los 22 conjuntos, el intervalo del 95 % con una muestra de 11 por grupo, la reducción de incidentes silenciosos y el reparto del programa entre sistemas son del caso, no medidos.
- **Solicitudes a otros sistemas:** a T01, indicar cuáles son los indicadores principales de cada contrato; a G06, un contrato de servicio para T09 y las fechas de fin de soporte; a T03, la política de agentes con los permisos mínimos; a D02, el aviso de cada contrato nuevo con 10 días de anticipación; a T10, la conciliación diaria con el libro mayor.
- **El expediente para descargar:** al pie de la página, el enlace «Descargar en Markdown» entrega este expediente completo como plantilla.

La idea clave: **un indicador vale tanto como su camino hasta la fuente: T09 lo escribe, lo prueba cada noche y obliga a que cualquier cambio de un campo se avise antes de hacerse.**

### Pruébate

- **¿Qué es el linaje de un indicador y por qué cuenta para el indicador principal de T09?**
  Respuesta: Es el recorrido documentado de un dato desde su fuente hasta el tablero. Un indicador cuenta como trazable solo si tiene linaje completo y pasa sus pruebas cada día; sin las dos cosas, no se puede saber dónde se rompió.
- **¿Por qué el 13 de abril de 2027 tardaron seis días en notar que el motivo de baja había cambiado?**
  Respuesta: Porque no había contrato ni prueba: el campo se publicó como texto libre, las bajas siguieron sumando el mismo total y solo la columna «otras» creció, algo que nadie vigilaba.
- **¿Qué dice `CI-R053` y qué pasa si T09 no lo cumple?**
  Respuesta: Las cuatro fuentes cargadas antes de las 4:00, con prueba de frescura y 99,5 % de disponibilidad, y aviso a T01 en una hora si algo falla. Dos semanas seguidas bajo el 99 % de los días a tiempo suben a D04.
- **Un equipo propone sacar de los contratos los indicadores difíciles de rastrear para que la trazabilidad suba a 95 %. ¿Se acepta?**
  Respuesta: No: es un fracaso con buen aspecto. Sube el número, pero baja la confianza, y D02 no acepta cambiar el contrato sin evidencia.
- **¿Quién decide si una plataforma nueva entra a producción y quién decide cuándo se cambia?**
  Respuesta: T09 decide qué entra, con su arquitectura y su contrato; G06 decide cuándo y cómo se opera (ventanas de cambio, respaldos y los procedimientos escritos o *runbooks*).

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es un cambio incompatible (*breaking change*) en un contrato de datos y cómo lo manejan los equipos que versionan sus tablas y sus interfaces?
   Pista: busca «breaking change data contract schema evolution».
2. ¿Qué es el linaje de datos a nivel de columna y qué problema resuelve?
   Pista: busca «column-level lineage».
3. ¿Qué dice la ley de Conway sobre la relación entre el organigrama y la arquitectura de un sistema, y qué tiene que ver con esta propuesta?
   Pista: busca «Conway's law».
4. ¿Qué diferencia hay entre una prueba de esquema, una de frescura y una de volumen en una plataforma de datos?
   Pista: busca «data quality tests freshness volume schema».
5. ¿Qué es un registro de decisiones de arquitectura (ADR) y qué debería llevar?
   Pista: busca «architecture decision record».

### Para saber más

- [Open Data Contract Standard (Bitol)](https://bitol.io/) · especificación
- [Pruebas de datos en dbt](https://docs.getdbt.com/docs/build/data-tests) · documentación
- [OpenLineage](https://openlineage.io/) · estándar abierto de linaje
- [La ley de Conway (Melvin Conway)](https://www.melconway.com/Home/Conways_Law.html) · artículo
