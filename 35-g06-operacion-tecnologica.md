---
titulo: "G06 Operación Tecnológica: que el sistema funcione, y a qué costo"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 35 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/35-g06-operacion-tecnologica.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# G06 Operación Tecnológica: que el sistema funcione, y a qué costo

*El jueves 26 de agosto de 2027, a las 6:40, el panel de servidores de Fibra Ejemplo está todo en verde, pero en el sistema de atención los agentes de Contacto Uno no pueden abrir un caso desde hace 25 minutos. Lisandro Neira, jefe de operaciones de TI, pregunta en el comité: «¿Qué es estar arriba?». Este capítulo es el expediente de G06, el sistema que mantiene en marcha los sistemas de información del operador (facturación, órdenes, atención y gestión de red) con una disponibilidad medida desde el usuario y al menor costo sostenible. Harás dos laboratorios (el costo de la nube y la IA, y la caída del BSS), la lista de implantación y una práctica en Python.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/35-g06-operacion-tecnologica.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El jueves 26 de agosto de 2027, a las 6:40, el panel de monitoreo de **Fibra Ejemplo** (el operador ficticio de fibra óptica de este caso: unos 100.000 clientes en tres ciudades al empezar 2027; la historia y todas las cifras son **ilustrativas**) muestra todos los servidores en verde. Pero en el CRM (*Customer Relationship Management*), la herramienta con que los agentes de Contacto Uno abren los casos de los clientes, nadie puede crear uno desde hace 25 minutos: la base responde tan lento que el sistema «está arriba» pero no sirve. **Rubén Aguilar**, ingeniero de plataformas y guardia de **TI** (*information technology*, tecnologías de la información) esa semana, lo sabe por una llamada de Mónica, supervisora de la cola, y no por el panel.

En el comité de esa mañana **Lisandro Neira**, jefe de operaciones de TI, hace una pregunta que parece de lógica: «¿Qué quiere decir que un sistema está arriba?». Se tarda en responder. La respuesta que se adopta ese día (`DEC-G06-001`) es que un sistema está arriba cuando **un usuario puede hacer lo que viene a hacer**, medido con sondas que simulan al usuario, no con la luz verde de un servidor. Este es el expediente de **G06 Operación Tecnológica**. Sigue la anatomía común de los 35 sistemas (la ficha de 12 componentes y los 13 documentos del [capítulo 9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html); cómo leerlo, en el [capítulo 17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html)). **Es una propuesta de diseño, no una norma:** la ficha, los documentos y las etapas son convenciones de este caso.

## La idea con una analogía, y qué no es este sistema

> **Imagínalo así.** Piensa en un edificio de oficinas. El arquitecto decide qué se construye: cuántos pisos, qué ascensores, qué instalación eléctrica. El administrador del edificio decide cuándo se hace mantenimiento, quién entra a la sala de máquinas, qué pasa cuando se va la luz y cuánto se paga de energía, agua y vigilancia. Un buen administrador no mide su trabajo por «el ascensor está encendido», sino por cuántas veces alguien se quedó atrapado y cuánto cuesta el edificio por metro cuadrado. En el operador, T09 es el arquitecto y G06 es el administrador.

G06 tiene un propósito concreto: **mantener los sistemas de información en operación estable, segura y de costo sostenible**. Un **resultado** (*outcome*) es el cambio que importa (un cliente que se activa a tiempo, un cobro que sale el día del corte), una **actividad** (*activity*) es lo que se hace (reiniciar un servicio) y un **entregable** (*output*) es lo que se produce (el informe de un incidente). G06 se gestiona por el resultado: la **disponibilidad crítica**, es decir, el porcentaje del tiempo en que BSS (*Business Support Systems*), OSS (*Operations Support Systems*), CRM y NMS (*Network Management System*) funcionan **para quien los usa**, con un límite en la deuda técnica y otro en el costo.

Qué **no** es G06, según la prueba del [capítulo 6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html):

- **No es el departamento de TI.** El área de TI tiene personas de T09 (arquitectura), T01 (datos), T03 (agentes) y de este sistema. G06 es un **sistema orientado a resultados** (*outcome-oriented system*): tiene un resultado propio, un dueño y un **ciclo cerrado** (*closed loop*) de medir, decidir, intervenir y aprender.
- **No es T09.** T09 Tecnología y Datos ([capítulo 46](https://aaramirez.github.io/telco-red-de-sistemas/46-t09-tecnologia-y-datos.html)) decide **qué tecnología entra a producción**: qué plataforma, con qué estándares, bajo qué arquitectura. G06 decide **cuándo y cómo se opera**: ventanas de cambio, respaldos, runbooks, guardias, costos. Es la frontera de `DEC-G06-002`.
- **No es G01 ni el NOC (*Network Operations Center*).** G01 Operación de Red ([capítulo 30](https://aaramirez.github.io/telco-red-de-sistemas/30-g01-operacion-de-red.html)) opera la red de fibra y equipos; G06 opera el software desde donde se la gestiona (el NMS, por ejemplo, es una aplicación de G06 que G01 usa).
- **No es un contrato con un proveedor de nube.** La nube, las licencias y el soporte de terceros son sus **recursos** y su línea de gasto.

## Ficha ejecutiva: lo esencial en una hoja

La **ficha ejecutiva** (`FAS_EXEC.md`) resume el expediente en una página. Datos de G06 a diciembre de 2027:

| Campo | Contenido |
|---|---|
| Resultado | Disponibilidad crítica medida desde el usuario (`KPI.G06.DISPONIBILIDAD_CRITICA`; un **KPI**, *Key Performance Indicator*, es un indicador clave de desempeño) |
| Dueño | Lisandro Neira, jefe de operaciones de TI |
| Línea base (*baseline*, dic. 2026) | 99,70 %: 518 minutos de caída sumados en BSS, OSS, CRM y NMS, de 172.800 posibles |
| Situación (dic. 2027) | 99,80 %: 344 minutos de caída |
| Meta (*target*) | 99,90 %: 43,2 minutos por servicio, 172,8 en total; faltan unos 171 minutos |
| Línea de gasto | US$220.000 al mes en diciembre de 2026; US$227.000 en diciembre de 2027 |
| Decisión pendiente | `DEC-G06-003`: réplica de la base del BSS en otra central, que decide D03 |
| Etapa cerrada | 4 de 8: indicadores y alertas calculados solos (ola 3) |
| Próximo criterio | Los cuatro **runbooks** (procedimientos escritos de recuperación) escritos y probados con un ejercicio de caída |

## Identidad y límites: qué queda dentro, qué fuera y quiénes son los vecinos

**Dentro de G06:** la operación diaria de BSS, OSS, CRM y NMS y de la infraestructura donde corren; la gestión de incidentes y problemas; las ventanas de cambio; los respaldos y su prueba; las licencias, la nube y el soporte de terceros; la seguridad operativa (accesos, parches). **Fuera:** la elección de la tecnología (T09); los datos y su calidad (T01); los agentes de IA (inteligencia artificial), que construye T03 aunque G06 opera su consumo; la red de fibra (G01).

La figura 1 muestra al sistema con sus vecinos. Recibe una habilitación: `R055` (arquitectura tecnológica), de T09. Entrega una contribución operativa, `R025` (costos tecnológicos, a S03), y dos habilitaciones: `R030` (servicios tecnológicos, a G01) y `R031` (plataformas de facturación, a I08).

*Diagrama: **Los vecinos de G06.** Al centro, el sistema y su resultado. A la izquierda lo que recibe: la arquitectura tecnológica de T09 (`R055`, naranja: habilitación). A la derecha lo que entrega: los costos tecnológicos que consolida S03 (`R025`, verde: contribución operativa), los servicios tecnológicos que usa G01 (`R030`) y las plataformas de facturación de I08 (`R031`), en naranja porque son habilitaciones.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/35-g06-operacion-tecnologica.html#35-diagrama-1))

## Contrato de resultados: disponibilidad desde el usuario, con sus límites

El **contrato de resultados** (*outcome contract*, `OUTCOMES.md`) fija qué se logra, cómo se verifica y qué no se puede degradar (la mecánica general, en «[Gestión por resultados con IA](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html)»). Este es `CR-G06 v1`, firmado por Alicia Ferrán (D02) en septiembre de 2027:

| Campo | Contenido |
|---|---|
| Fórmula | Promedio de los cuatro servicios de 100 × (1 − minutos sin servicio ÷ 43.200), medido por sondas sintéticas que repiten cada minuto una operación de usuario |
| Universo y fuente | BSS (facturación y activación), OSS (órdenes), CRM (casos) y NMS (alarmas); registro de sondas e incidentes; mes de 43.200 minutos |
| **Línea base** | Diciembre de 2026: BSS 160 + OSS 130 + CRM 120 + NMS 108 = 518 minutos de 172.800: **99,70 %** |
| **Meta** | **99,90 %**: no más de 43,2 minutos por servicio al mes |
| Umbrales | Verde desde 99,90 %; ámbar entre 99,80 y 99,90; rojo por debajo de 99,80 |
| Relacionados | Costo de tecnología por cliente (US$1,97 en diciembre de 2027, US$2,05 sin el ahorro; US$2,20 al inicio); incidentes de severidad 1 al mes |

**Límites** (*guardrails*) que impiden maquillar el resultado:

1. **Deuda técnica:** componentes sin soporte del fabricante ÷ componentes inventariados, hoy 17 de 186 (9,1 %), con límite de 10 %. Si se descuida el parchado para mejorar la disponibilidad del mes, la deuda sube.
2. **Respaldo probado:** cada respaldo crítico se restaura en un ensayo al menos cada trimestre. Un respaldo que no se probó no cuenta.
3. **Seguridad:** ningún parche crítico pendiente más de 15 días y cero accesos con credenciales compartidas.
4. **Costo:** el costo unitario no puede subir para comprar disponibilidad sin pasar por D03.

La trampa del indicador es la **ley de Goodhart** ([resumen](https://en.wikipedia.org/wiki/Goodhart%27s_law)): si el resultado fuera «servidores arriba», el equipo podría cumplirlo con servidores encendidos que no responden. Por eso las sondas actúan como un usuario: hacen una activación de prueba, abren un caso, consultan un cobro. La práctica de más abajo calcula la disponibilidad así.

## Modelo causal: qué hace que un sistema caiga

El **modelo causal** (*causal model*, `CAUSAL_MODEL.md`) explica qué mueve el resultado y con qué rezago. Es un conjunto de hipótesis, no un hecho. Tiene cinco factores: la capacidad de la infraestructura, los cambios (la mayoría de las caídas empieza con un cambio), la deuda técnica, la calidad de los runbooks y la carga de los cortes de ciclo de facturación.

*Diagrama: **El modelo causal de G06.** Cinco factores a la izquierda, uno intermedio (incidentes) y el resultado a la derecha. Contorno sólido: control directo; discontinuo: influenciable; tenue: externo. La flecha punteada de la deuda técnica es un límite, no una palanca: sube el riesgo con rezago largo. Cada flecha lleva su signo (verde sube el resultado, rojo lo baja).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/35-g06-operacion-tecnologica.html#35-diagrama-2))

La evidencia es desigual. **Alta:** los cambios en horas de corte de ciclo causan caídas (6 de los 10 incidentes de severidad 1 de 2027 empezaron con un cambio en las 24 horas previas) y la falta de runbook alarga la recuperación. **Media:** la capacidad (la base del BSS se satura en el corte del día 1, pero no en el resto del mes). **Baja:** la relación entre deuda técnica y caídas, porque los componentes sin soporte son 17 y los incidentes pocos.

**Lo que no se sabe:** cuánto de los 171 minutos que faltan se elimina con runbooks y cuánto exige una réplica de la base; por eso `DEC-G06-003` está pendiente y G06 lo plantea con la evidencia del primer semestre de 2028.

## Intervenciones y modo de operación: cuatro palancas

Una **palanca** (*lever*) es lo que G06 puede mover; una **intervención** (*intervention*) es la acción concreta, con su disparador, costo, efecto esperado y reversión:

| ID | Qué se hace (disparador) | Costo | Efecto esperado | Reversión |
|---|---|---|---|---|
| `INT-G06-01` **FinOps** (*cloud financial operations*, gestión financiera de la nube) | Etiquetar cada gasto de nube con su servicio, apagar entornos de prueba fuera de horario, comprometer uso estable (consumo de nube más del 8 % sobre el pronóstico) | Horas de Ximena Barrios; sin gasto nuevo | −US$7.000 a −10.000 al mes en nube | Si un servicio se degrada, se restituye la capacidad en minutos |
| `INT-G06-02` Optimizar licencias y capacidad | Revisar usuarios activos y renovaciones 90 días antes del vencimiento (licencia con menos del 70 % de uso) | Horas de Lisandro y de compras (G07) | −US$8.000 al mes en licencias | Reactivar la licencia, con costo de lista |
| `INT-G06-03` Gestionar incidentes y problemas | Runbook por servicio, guardia y análisis de causa de cada incidente de severidad 1 (caída de un servicio crítico) | Guardia: 4 personas por turnos | −171 minutos de caída al mes | No se revierte: es un proceso |
| `INT-G06-04` Automatizar operaciones | Que `ag-g06-operador` reinicie solo servicios con runbook y efecto reversible (alarma repetida 3 veces) | 60 horas de T03 | −35 % del tiempo de recuperación | Se apaga el agente y se vuelve a la guardia |

La figura 3 muestra el camino de un incidente. Los minutos de caída se descuentan del **presupuesto de error** (*error budget*): los minutos de caída que la meta admite al mes (43,2 por servicio).

*Diagrama: **El camino de un incidente.** Siete pasos: la sonda detecta, el agente observador alerta, la guardia confirma, se aplica el runbook (el agente solo si es reversible), se restaura el servicio, se comunica a los afectados y se hace un análisis de causa con dueño y fecha. Si el runbook no existe, el incidente sube a Lisandro y queda como tarea de escritura.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/35-g06-operacion-tecnologica.html#35-diagrama-3))

El **primer laboratorio** deja mover el uso de la nube y de la IA y mira el costo unitario por cliente.

> **Laboratorio interactivo: FinOps: nube e inteligencia artificial**
>
> La base es de US$75.000 al mes de nube más US$8.700 de cuotas de modelos de IA, que en el caso se cargan a cada sistema que usa su agente (se muestran aquí para ver su peso). Mueve el uso de cómputo, la parte comprometida (compra a plazo, más barata), si apagas los entornos de prueba fuera de horario y los tokens de IA con la proporción de modelo pequeño. Mira el costo total y el costo por cliente. Compara «Apagar pruebas» con «Compromiso excesivo»: ¿qué pasa cuando se compromete más de lo que se usa?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/35-g06-operacion-tecnologica.html#35-lab-1

Apagar las pruebas fuera de horario ahorra unos US$7.800 al mes sin tocar un servicio de producción. Combinarlo con un compromiso prudente (50 % del uso estable) baja US$13.800 (el total queda en US$69.900). Comprometer de más no ahorra: quedan US$2.800 de capacidad ociosa que se paga igual. Es el principio de FinOps ([introducción](https://www.finops.org/introduction/what-is-finops/)): quien usa la nube ve el costo de lo que usa. Las cuotas de uso de los modelos de IA de los agentes (2.175 millones de tokens al mes a US$4 por millón, US$8.700 en diciembre de 2027, [capítulo 40](https://aaramirez.github.io/telco-red-de-sistemas/40-t03-ia-y-automatizacion.html)) se cargan a cada sistema que usa su agente, no a G06 ni al programa de implantación, cuyos US$60.000 pagan solo la plataforma de agentes (US$4.200, capítulo 54). G06 opera la plataforma y vigila el gasto, pero no paga los tokens.

## Capacidades: lo que G06 sabe hacer, lo que le falta y quién se lo presta

Una **capacidad** (*capability*) es algo que el sistema debe poder hacer para que sus intervenciones funcionen:

- **Humanas:** guardia con recuperación de servicios críticos (Rubén Aguilar); administración de bases de datos y de redes (el equipo, con Graciela, que lleva el directorio y el Wi-Fi); análisis de costos de nube (Ximena Barrios, analista FinOps).
- **De datos:** sondas sintéticas, inventario de componentes con fecha de fin de soporte y etiquetas de costo en la nube (T01).
- **De tecnología y agentes:** monitoreo, consola de nube y un agente operador en **modo sombra** (*shadow mode*: marca y recomienda, pero no cambia nada; T03).
- **Servicio de otros sistemas:** arquitectura y estándares (T09, `R055`), compras de licencias (G07), cierre contable (T10).

Hoy pesan dos brechas: sin etiquetas de costo por servicio, el 38 % del gasto de nube no tiene dueño (**datos**), y de los cuatro servicios solo dos tienen runbook probado (**proceso**).

## Roles: el dueño, la analista FinOps y la guardia

Un **rol** es un contrato: qué aporta, con qué autoridad y con cuánta dedicación (el [capítulo 8](https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html) explica la doble estructura: jefe funcional y dueño del sistema).

| Rol | Quién | Dedicación | Autoridad |
|---|---|---|---|
| Dueño del resultado (*outcome owner*) | Lisandro Neira, jefe de operaciones de TI | 40 % | Aprobar cambios y excepciones a la ventana de cortes; decidir mantenimiento hasta US$5.000 (nivel 3) |
| Ingeniero de plataformas y guardia | Rubén Aguilar | 60 % | Aplicar runbooks, abrir y cerrar incidentes (nivel 2) |
| Analista FinOps | Ximena Barrios | 50 % | Etiquetar, proponer apagados y compromisos; no cambia contratos (nivel 2) |
| Administradora de directorio y Wi-Fi | Graciela | 20 % | Accesos y parches (nivel 2) |
| Arquitectura | Fernando (T09) | 5 % | Aprobar lo que entra a producción |
| Agentes | `ag-g06-observador`, `ag-g06-operador` y `ag-g06-finops` | Continuo | Observan, reinician lo reversible y proponen apagados; nunca cambian un contrato |

Los agentes son **roles dentro del sistema**, nunca un sistema aparte, y sus límites los fijan personas.

## Interfaces: lo que recibe de T09 y lo que entrega a S03, G01 e I08

Un **contrato de interfaz** (*interface contract*) dice qué se entrega, cuándo, con qué calidad y a quién se escala si falla (los tipos y colores, en el [capítulo 11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html)). Las cuatro de G06 son las del registro:

| Relación | Con quién | Tipo | Qué fluye |
|---|---|---|---|
| `R055` | T09 Tecnología y Datos → G06 | Habilitación | Arquitectura y estándares |
| `R025` | G06 → S03 Eficiencia de Gastos Operativos | Contribución operativa | Costo de tecnología |
| `R030` | G06 → G01 Operación de Red | Habilitación | Herramientas de operación y NMS |
| `R031` | G06 → I08 Aseguramiento de Ingresos | Habilitación | Plataformas de gestión de inventario |

Los dos contratos que más pesan son `CI-R030`, con Víctor Montoya: el NMS al 99,9 % y un colector por central ([capítulo 30](https://aaramirez.github.io/telco-red-de-sistemas/30-g01-operacion-de-red.html)); y `CI-R031`, con Ruth Benítez: acceso de solo lectura a las 4:00 y una orden de cambio resuelta en 5 días hábiles. El tercero, `CI-R025`, con Emilio Duarte (S03): el día 5 hábil, el costo de licencias, nube y soporte por servicio. De entrada, `CI-R055`: estándares aprobados con 30 días de aviso. Cada contrato fija un **acuerdo de nivel de servicio** (*SLA, Service Level Agreement*), un **escalamiento** (*escalation*) y una versión.

## Recursos: demanda, capacidad y presupuesto

Los **recursos** (`RESOURCES.md`) son lo que el sistema consume. La línea de G06 es de **US$220.000 al mes** en diciembre de 2026: licencias 90, nube y centro de datos 75, soporte de terceros y contratistas 55. El sueldo del personal propio de TI está en la línea de administración (G08). A diciembre de 2027 el gasto bruto es de 236 (licencias 96, nube 82, soporte 58), por más clientes y más uso, menos **9** de ahorro verificado (licencias 5, nube 4): **227**, es decir US$1,97 por cliente (a US$2,05 sin el ahorro) frente a US$2,20 al inicio. El ahorro lo registra S03 ([capítulo 21](https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html)) con la regla de dos facturas consecutivas. Es **OPEX** (*operating expenditure*, gasto operativo); la réplica de la base sería **CAPEX** (*capital expenditure*, inversión): US$28.000 más US$1.800 al mes.

El segundo laboratorio responde cuánto cuesta una caída del BSS (el sistema que activa servicios y factura).

> **Laboratorio interactivo: La caída del BSS**
>
> Mueve la duración de la caída, la hora, si cae en un día de corte de ciclo y si hay un procedimiento manual de contingencia. Mira cuántas activaciones y pagos quedan sin atender y cuántos dólares de facturación se retrasan. Compara los datos de diciembre de 2026 con los de 2027 (más clientes, más pérdida por hora) y prueba una caída de 3 horas desde las 5:00 el día de corte. ¿Qué cambia si la contingencia manual está lista?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/35-g06-operacion-tecnologica.html#35-lab-2

Con los datos de diciembre de 2026, una caída de 4 horas a las 9:00 deja 20 activaciones atrasadas y 556 pagos sin registrar, unos US$715 de ingresos que se cobran tarde. Con los de 2027 son 31 activaciones, 641 pagos y US$1.094. En un día de corte, 3 horas desde las 5:00 dejan unas 28.800 cuentas con la factura retrasada, unos US$1.244.000 de facturación a destiempo. Por eso `DEC-G06-002` prohíbe cambios al BSS en los cortes de ciclo (días 1, 8, 15 y 22) sin aprobación de Lisandro.

## Decisiones y autonomía: qué decide quién

La **autonomía acotada** (*bounded autonomy*) dice qué puede hacer cada nivel sin pedir permiso (los cuatro niveles, en el [capítulo 12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html)):

| Nivel | Quién | Qué decide |
|---|---|---|
| 1 Automático | `ag-g06-operador` | Reiniciar un servicio con runbook y efecto reversible (hasta 3 veces al día); `ag-g06-finops` propone apagados y no los ejecuta |
| 2 Operativo | Rubén Aguilar y Ximena Barrios | Aplicar runbooks; apagar entornos de prueba fuera de horario; etiquetar |
| 3 Dueño | Lisandro Neira | Cambios en ventana de corte; contratar capacidad hasta US$5.000 al mes; compromisos de nube |
| 4 Gobierno | D03, D01, D02 | Réplica de la base (CAPEX); riesgo de seguridad mayor; cambio de meta |

Están **prohibidas** las acciones que maquillan el resultado: contar como «arriba» un servicio que responde pero no sirve, cerrar un incidente sin causa o diferir un parche crítico para evitar un reinicio. Si falta el dato de una sonda, el estado es «desconocido», no verde. Los agentes no se aprueban a sí mismos ni cambian sus límites.

## Observabilidad: ver las caídas antes de que las vea el cliente

La **observabilidad** (*observability*) es poder ver el estado del sistema con indicadores que llevan a una decisión:

| Indicador | Tipo | Fórmula y fuente | Alerta y acción |
|---|---|---|---|
| `KPI.G06.DISPONIBILIDAD_CRITICA` | Resultado (rezagado) | Minutos sin servicio de BSS, OSS, CRM y NMS; sondas, mensual | Bajo 99,80 %: revisión con D02 |
| `KPI.G06.TIEMPO_RECUPERACION` | Adelantado | Minutos desde la alarma hasta el servicio restablecido; incidentes, semanal | Más de 40 min: revisar el runbook |
| `KPI.G06.DEUDA_TECNICA` | Límite | Componentes sin soporte ÷ inventariados; inventario, mensual | Sobre 10 %: congelar nuevos servicios |
| `KPI.G06.COSTO_POR_CLIENTE` | Salud | Línea de tecnología ÷ clientes; ERP (*Enterprise Resource Planning*), mensual | Sube 3 % en un mes: revisar con Ximena |

Un **indicador adelantado** (*leading indicator*) avisa antes (el tiempo de recuperación anticipa la disponibilidad); uno **rezagado** (*lagging indicator*) confirma después. La práctica calcula el resultado desde la lista de incidentes.

### Práctica (en la terminal): Disponibilidad desde la lista de incidentes

Vas a correr un script de Python (solo la biblioteca estándar, sin instalar nada) que calcula la disponibilidad de cada servicio crítico y el promedio que usa el contrato, con los incidentes de diciembre de 2027. Guárdalo como `disponibilidad.py`.

```
# Disponibilidad de los servicios críticos de TI en diciembre de 2027, desde la lista de incidentes
MINUTOS_MES = 30 * 24 * 60          # 43.200 minutos
META = 99.90                        # % de disponibilidad del contrato CR-G06
PRESUPUESTO = MINUTOS_MES * (100 - META) / 100   # minutos de caída que admite la meta, por servicio

# (servicio, día del mes, minutos sin servicio)
INCIDENTES = [
    ("BSS", 8, 40), ("BSS", 21, 35),
    ("OSS", 3, 60), ("OSS", 17, 45),
    ("CRM", 12, 90),
    ("NMS", 5, 50), ("NMS", 26, 24),
]
servicios = ["BSS", "OSS", "CRM", "NMS"]
caidas = {s: sum(m for n, _, m in INCIDENTES if n == s) for s in servicios}

print(f"Presupuesto de error a {META} %: {PRESUPUESTO:.1f} minutos por servicio al mes")
for s in servicios:
    disp = 100 * (1 - caidas[s] / MINUTOS_MES)
    resto = PRESUPUESTO - caidas[s]
    estado = "dentro" if resto >= 0 else f"excedido por {-resto:.0f} min"
    print(f"{s:<4}{caidas[s]:>4} min  disponibilidad {disp:6.2f} %  ({estado})")
total = sum(caidas.values())
promedio = 100 * (1 - total / (MINUTOS_MES * len(servicios)))
print(f"Disponibilidad crítica (promedio de los cuatro): {promedio:.2f} %  frente a la meta de {META} %")
print(f"Para llegar a la meta hay que quitar {total - PRESUPUESTO * len(servicios):.0f} minutos de caída al mes")
```

```
# Windows
python disponibilidad.py

# macOS y Linux
python3 disponibilidad.py
```

1. Corre el script. Debe mostrar BSS 99,83 %, OSS 99,76 %, CRM 99,79 %, NMS 99,83 % y un promedio de 99,80 %, con 171 minutos por quitar (Python escribe el punto decimal; en el caso se escribe con coma).
2. Quita el incidente del CRM de 90 minutos (`("CRM", 12, 90)`): ¿cuánto sube el promedio?
3. Cambia `META` a `99.95`: ¿cuántos minutos por servicio admite?

**Qué observar:** el peor servicio es el OSS (99,76 %), no el más ruidoso. Un solo incidente largo (los 90 minutos del CRM) pesa más que cuatro cortos. La meta de 99,90 % admite solo 43 minutos por servicio al mes: una sola caída de una hora ya la rompe, por eso el trabajo está en acortar la recuperación y no solo en evitar caídas.

## Evaluación: cómo se prueba que una mejora funcionó

La **evaluación** (`EVALUATION.md`) responde si una intervención produjo el cambio. Una caída que no ocurre un mes no prueba nada: los incidentes son pocos y varían mucho. Por eso G06 evalúa por partes. **FinOps** se evalúa con un diseño simple: el costo de nube por cliente de los servicios etiquetados antes y después, contra los servicios que aún no se tocaron (**grupo de control**, *control group*). **Los runbooks** se evalúan con ejercicios de caída planificados: se apaga un servicio de prueba y se mide el tiempo de recuperación, contra el de un incidente sin runbook.

- **Tamaño:** con unos 10 incidentes de severidad 1 al año, un trimestre es muy poco para concluir; por eso la meta de 99,90 % se juzga sobre seis meses y el tiempo de recuperación se mide en cada ejercicio.
- **Regla escrita antes:** escalar si el tiempo de recuperación baja de 40 a 25 minutos sin superar el límite de deuda técnica; pivotar entre 25 y 35; detener si sube el costo por cliente más del 3 %.
- **Limitación:** cuatro servicios, un solo operador, sin azar. El informe lo dirá.

La **atribución** (*attribution*) de los ahorros de nube es sencilla porque cada servicio tiene su etiqueta. La de la disponibilidad no: una caída menos puede ser de un runbook o de un mes tranquilo. Por eso G06 no reclama un ahorro que S03 no haya verificado en dos facturas, ni mezcla el de nube con el de licencias (**doble conteo**, *double counting*).

## Aprendizaje y gobierno: qué cambia cuando se aprende

El **aprendizaje** (`LEARNING.md`) es lo que se cambia con lo que se midió. Cada hallazgo queda como `APR-G06-NNN` y pasa a T08 ([capítulo 45](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html)). `APR-G06-001`: el primer incidente del CRM (el de la apertura) no lo vio el panel de servidores; desde entonces las sondas actúan como usuario. `APR-G06-002`: seis de los diez incidentes de severidad 1 de 2027 empezaron con un cambio en las 24 horas previas; la ventana de cortes quedó escrita en `DEC-G06-002`. La **retroalimentación** (*feedback*) cierra un ciclo mensual con S03 (costos) y con G01 e I08 (si las herramientas sirven).

El **gobierno** (`GOVERNANCE.md`) fija quién cambia qué. `CR-G06` se versiona; cambiar la meta o un límite exige a D02. Una vez al año D05 ([capítulo 52](https://aaramirez.github.io/telco-red-de-sistemas/52-d05-evaluacion-y-adaptacion.html)) revisa si el sistema debe dividirse en continuidad y costos. Las **decisiones** quedan en el registro:

- `DEC-G06-001` (jueves 26 de agosto de 2027): el resultado es la disponibilidad medida desde el usuario, no «servidores arriba».
- `DEC-G06-002` (martes 14 de septiembre de 2027): frontera con T09 («T09 decide qué entra a producción; G06 decide cuándo y cómo se opera») y no hay cambios al BSS en los cortes de ciclo sin aprobación de Lisandro.
- `DEC-G06-003` (pendiente; propuesta del martes 7 de diciembre de 2027): réplica de la base del BSS en otra central, CAPEX de US$28.000 y OPEX de US$1.800 al mes, con una recuperación de menos de 4 horas; decide D03.

## Cómo se implementa, paso a paso: las ocho etapas

El método de ocho etapas (el [capítulo 10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) es su dueño) se aplicó a G06 así. G06 es de la ola 3 (agosto a octubre de 2027) y fue el que más avanzó:

| Etapa | Qué se hace y quién | Cuánto | Criterio que la cierra |
|---|---|---|---|
| 1 Definir | Dueño, sondas, línea base de 99,70 % y `CR-G06 v1` (Lisandro Neira, Alicia Ferrán) | 5 semanas | Contrato firmado con línea base, meta y límites |
| 2 Modelar | Inventario de componentes (17 de 186 sin soporte), frontera con T09 y modelo causal | 6 semanas | Hipótesis con evidencia y lo que no se sabe |
| 3 Diseñar | Cuatro intervenciones, cuatro contratos y matriz de decisiones | 8 semanas | Modelo operativo y contratos aprobados |
| 4 Instrumentar | Disponibilidad calculada sola, agentes en sombra y alertas | 8 semanas | Indicadores calculados solos y alertas probadas |
| 5 Implementar | Runbooks de los cuatro servicios y piloto de FinOps | 12 semanas | Procedimientos probados con ejercicios de caída |
| 6 Validar | Comparar el costo de nube y revisar límites | 4 semanas | Decisión escalar, pivotar o detener |
| 7 Operar | Cadencia diaria, semanal y mensual; seis meses en 99,90 % | Continuo y 6 meses | Meta sostenida sin superar límites |
| 8 Evolucionar | Lecciones, runbooks y revisión anual con D05 | 1 mes y anual | Mejoras versionadas |

**Estado en diciembre de 2027:** las etapas 1 a 4 están cerradas. La 5 está empezada: los runbooks de dos de los cuatro servicios (BSS y OSS) están escritos y el de FinOps aún no tiene piloto. Faltan la 6 a la 8. Las semanas de la tabla son de cada etapa y no se suman: las etapas 1 a 4 se solaparon (entre el 26 de agosto y diciembre no caben 27 semanas seguidas).

*Diagrama: **G06 en diciembre de 2027.** Las ocho etapas del método: cuatro cerradas (verde), una en curso (naranja) y tres sin empezar (discontinuas). Una etapa se cierra solo cuando todos sus pasos están cumplidos.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/35-g06-operacion-tecnologica.html#35-diagrama-4))

El **tercer laboratorio** es la lista de implantación: marca los pasos y mira qué etapa alcanza el sistema.

> **Laboratorio interactivo: La lista de implantación de G06**
>
> Marca los pasos cumplidos y mira en qué etapa está G06, qué falta y quién debe hacerlo. Empieza con «Diciembre de 2027» (cuatro etapas cerradas y la quinta a medias) y desmarca el paso de las alertas en la etapa 4: ¿qué pasa con las etapas posteriores? Después marca solo el piloto de FinOps de la etapa 5 sin los runbooks y comprueba que no adelanta al sistema.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/35-g06-operacion-tecnologica.html#35-lab-3

## La tecnología que lo sostiene

G06 se apoya en herramientas, que no son el sistema:

- **Monitoreo y sondas:** Zabbix, Prometheus con Grafana o Datadog (ejemplos públicos del mercado a diciembre de 2026).
- **Incidentes y cambios:** ServiceNow, Jira Service Management u OTRS; la práctica de SRE (*Site Reliability Engineering*; [libro de Google](https://sre.google/sre-book/table-of-contents/)).
- **Nube y costos:** AWS o Azure con sus herramientas de costos, y OpenCost para FinOps.
- **Respaldo y recuperación:** Veeam, Bacula o los respaldos de la propia nube, con prueba de restauración.
- **Agentes:** la plataforma de T03, con registro de cada llamada.

Ninguna trae la regla de la ventana de cortes ni el vínculo con S03: eso lo pone G06. El [capítulo 55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html) reúne la lista completa. La disponibilidad como objetivo con presupuesto de error es la idea de los **objetivos de nivel de servicio** (*SLO, Service Level Objective*; [capítulo del libro SRE](https://sre.google/sre-book/service-level-objectives/)).

## Traspaso: decisiones, pendientes y el expediente para descargar

**Decisiones tomadas:** `DEC-G06-001` y `DEC-G06-002`, arriba.

**Pendientes:** `DEC-G06-003` (réplica de la base del BSS); runbooks del CRM y del NMS; piloto de FinOps; pasar el agente operador de sombra a recomendación; etiquetar el 38 % de la nube sin dueño.

**Supuestos:** las cifras son las del caso; los minutos de caída salen de las sondas de cada servicio (en 2026 de una reconstrucción de los tickets); el costo de una caída usa los volúmenes de diciembre.

**Solicitudes a otros sistemas:** a T09, las fechas de fin de soporte de los 17 componentes; a G07, avisar 90 días antes de cada renovación de licencias; a S03, registrar el ahorro de nube con dos facturas; a T03, el agente operador con registro de cada acción; a T10, el aviso del calendario de cortes contables.

La idea clave: **un sistema está arriba cuando alguien puede hacer con él lo que necesita, y la disponibilidad se mide desde ese usuario, al menor costo que no ponga en riesgo la siguiente caída.**

### Pruébate

- **¿Por qué el panel de servidores en verde no basta para decir que el CRM está arriba?**
  Respuesta: Porque el servidor puede responder y el sistema ser inútil (lento, sin permitir crear casos). G06 mide con sondas que hacen lo que haría un usuario.
- **¿Quién decide si una nueva plataforma entra a producción y quién decide cuándo se cambia?**
  Respuesta: T09 decide qué entra; G06 decide cuándo y cómo se opera (ventanas de cambio, respaldos, runbooks).
- **¿Por qué comprometer más uso de nube del que se consume no ahorra?**
  Respuesta: Porque la capacidad comprometida se paga se use o no; el compromiso solo conviene para el consumo estable.
- **¿Por qué un solo incidente largo pesa más que varios cortos en el resultado?**
  Respuesta: Porque la disponibilidad suma los minutos sin servicio; una caída de 90 minutos pesa lo mismo que cuatro de 22.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Cómo se usa la velocidad de consumo del presupuesto de error (*burn rate*) para alertar antes de agotarlo?
   Pista: busca «error budget burn rate alert».
2. ¿Qué son el RTO y el RPO y por qué el respaldo que nunca se restauró no sirve?
   Pista: busca «RTO RPO backup restore test».
3. ¿Qué diferencia hay entre una licencia por usuario nombrado y una concurrente?
   Pista: busca «named user vs concurrent license».
4. ¿Cómo se etiquetan los recursos de nube para ver el costo por servicio?
   Pista: busca «cloud cost allocation tags».
5. ¿Qué es un análisis posincidente sin culpa (*blameless postmortem*) y por qué evita ocultar errores?
   Pista: busca «blameless postmortem».

### Para saber más

- [Service Level Objectives (libro SRE de Google)](https://sre.google/sre-book/service-level-objectives/) · capítulo en línea
- [What is FinOps?](https://www.finops.org/introduction/what-is-finops/) · introducción
- [Goodhart's law](https://en.wikipedia.org/wiki/Goodhart%27s_law) · artículo de referencia
- [Arquitectura de los sistemas de un telco](https://aaramirez.github.io/arquitectura-de-sistemas-telco/) · curso
