---
titulo: "La plataforma que registra los sistemas: módulos, entidades e integraciones"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 55 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# La plataforma que registra los sistemas: módulos, entidades e integraciones

*El lunes 1 de febrero de 2027, el mismo día que arranca el piloto de retención, Silvana Ocampo publica la versión 0.1 de una herramienta que nadie vería en un titular: un registro. Guarda quién es el dueño de cada sistema, qué se prometió a quién y cuánto de su tiempo da cada persona. Parece poco, y es la herramienta que, con las asignaciones cargadas, habría detectado en agosto, en un segundo, lo que T02 midió a mano: una persona al 225 %. Este capítulo explica qué es la plataforma ESM (por *Enterprise System Management*, gestión de sistemas empresariales, su nombre de trabajo), sus ocho módulos, las doce entidades que guarda, su producto mínimo, sus integraciones y, con la advertencia de que es una foto de diciembre de 2026, qué herramientas públicas del mercado sirven para construir cada capa. Hay un laboratorio y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

Hasta aquí el caso de **Fibra Ejemplo** se contó con personas, reuniones y contratos. Pero 35 sistemas, 77 relaciones, 30 dueños y varios miles de datos no caben en la cabeza de nadie, ni en una hoja de cálculo que circula por correo. El capítulo [53](https://aaramirez.github.io/telco-red-de-sistemas/53-la-revision-transversal.html) lo mostró: la sobreasignación de Victoria Solís (225 % en agosto) se descubrió porque T02 sumó a mano sus porcentajes de todos los sistemas, y esa suma solo es posible si los porcentajes viven en un mismo lugar. La **plataforma ESM** (*Enterprise System Management*, gestión de sistemas empresariales) es ese lugar. Fibra Ejemplo es un operador **ficticio**; la historia corre entre enero de 2027 y marzo de 2028. La plataforma, sus módulos y sus entidades son **una propuesta de este caso, no una norma**.

Una advertencia sobre lo que no es. La plataforma **no es un gestor de tareas** (*task manager*), no reemplaza al CRM (*Customer Relationship Management*, el sistema de clientes), al BSS (*Business Support System*, el de productos, órdenes y facturación), al OSS (*Operations Support System*, el de red) ni al ERP (*Enterprise Resource Planning*, el de finanzas) y no guarda el libro mayor (*general ledger*, el registro contable). Es el **mapa** del modelo, no el territorio: quién es quién, qué se prometió, cómo va y por qué.

> **Imagínalo así.** Piensa en el plano de un edificio de oficinas. El plano no contiene las oficinas ni a las personas: dice qué oficina es de quién, por dónde pasan las tuberías, qué llaves abren qué puertas y cuántas personas caben en cada piso. Cuando alguien propone mover a diez personas al tercer piso, se mira el plano y se ve que el tercer piso tiene espacio para ocho. Sin el plano, la mudanza se hace y el problema aparece el lunes. La plataforma ESM es el plano de la empresa: no hace el trabajo, deja ver si el trabajo que se propone cabe.

## Los ocho módulos

La plataforma se organiza en ocho módulos que corresponden, uno a uno, a lo que cada sistema pide en su expediente (capítulo [9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html)). Comparten un **registro común**: cada cosa tiene un identificador, una versión, un dueño, una fecha de vigencia y la auditoría de quién la cambió.

| Módulo | Qué responde | Ejemplo en Fibra Ejemplo |
|---|---|---|
| 1. Registro de sistemas | ¿Qué sistemas hay, quién es su dueño y cómo se conectan? | S01 está en su versión 3 y su dueña es Amalia Cortés |
| 2. Resultados | ¿Cuál es el resultado, su meta, su fuente y su brecha? | Las bajas de septiembre fueron 535 (0,49 %) contra un límite de 545 |
| 3. Modelado causal | ¿Qué factores mueven el resultado, con qué retraso y con qué evidencia? | Las fallas de red mueven las bajas con un retraso de semanas |
| 4. Capacidades | ¿Quién tiene el tiempo y las herramientas? | Victoria Solís, 225 % en nueve sistemas en agosto, antes de `DEC-T01-003` |
| 5. Interfaces | ¿Qué se prometen los sistemas entre sí? | `CI-R014`: diagnóstico de fallas en cuatro horas hábiles |
| 6. Decisiones | ¿Quién decide qué, con qué registro y con qué reversión? | `DEC-I02-002`: ampliar el piloto a las ocho centrales |
| 7. Observabilidad | ¿Qué señales hay, qué alertas y qué tan confiable es el dato? | La alerta de sobreasignación que habría saltado en agosto, cuando T02 midió a mano a Victoria al 225 % |
| 8. Evaluación y aprendizaje | ¿Qué intervención funcionó y qué se aprendió? | El piloto: 6,0 % contra 9,5 % de bajas, una diferencia de 3,5 puntos porcentuales (pp) |

*Diagrama: **Los ocho módulos de la plataforma ESM.** Ocho cajas en dos filas sobre una franja de registro común. Primera fila: 1 registro de sistemas, 2 resultados, 3 modelado causal y 4 capacidades. Segunda fila: 5 interfaces, 6 decisiones, 7 observabilidad y 8 evaluación y aprendizaje. Debajo, una franja que dice que todo comparte identificadores, versiones, dueño, vigencia y auditoría de cada cambio.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html#55-diagrama-1))

No hace falta construir los ocho a la vez; esa es la razón del producto mínimo que se ve más abajo. Lo que importa de la lista es el orden: el registro de sistemas y los resultados son la base; los demás se apoyan en ellos. Ningún módulo está pensado para el reporte de actividad: la dirección mira el **EBITDA** (*Earnings Before Interest, Taxes, Depreciation and Amortization*, resultado antes de intereses, impuestos, depreciación y amortización), los ingresos, los gastos, el **churn** (tasa de bajas), las brechas y las decisiones, no listas extensas de tareas.

## Las entidades: doce cosas que la plataforma guarda

Una **entidad** (*entity*) es un tipo de cosa que la plataforma guarda, con sus campos y sus relaciones con otras. Es la idea del modelo entidad-relación de las bases de datos (ver [Entity–relationship model](https://en.wikipedia.org/wiki/Entity%E2%80%93relationship_model)). La plataforma tiene muchas más al detalle (versiones de sistemas, aristas causales, recursos, riesgos, cambios), pero **doce bastan para entender** el modelo:

| Entidad | Qué es | Identificador de ejemplo |
|---|---|---|
| Sistema | Un resultado, su dueño y su alcance | `S01` |
| Contrato de resultados | La promesa de resultado de un sistema, con línea base (*baseline*, el valor de partida) y fórmula | `CR-S01 v1` |
| Indicador | Cómo se mide: fórmula, fuente y frecuencia | `KPI.S01.MARGEN` |
| Factor causal | Una causa del resultado, con su signo, su retraso y su evidencia | las fallas de red como causa de bajas |
| Relación | Un vínculo entre dos sistemas, de uno de los cinco tipos, con su contrato de interfaz | `CI-R014` |
| Intervención | Algo que se hace para mover un resultado | `INT-I02-03` |
| Capacidad | Las personas, los agentes y las herramientas disponibles, y cuánto está comprometido | `CAP-I02-01` |
| Rol | Lo que una persona o un agente puede hacer en un sistema | `ROL-I02-01` |
| Decisión | Una decisión tomada, quién la tomó y cómo se revierte | `DEC-I02-002` |
| Alerta | Una señal que pide atención cuando algo pasa de un umbral | alerta de sobreasignación |
| Evaluación | Un experimento o una revisión del efecto de una intervención | `EXP-I02-01` |
| Evidencia | El dato, el documento o el cálculo que respalda algo | `EVD-I02-01` |

*Diagrama: **Las doce entidades del registro.** Tres filas de cuatro cajas. Primera fila, resultados: sistema, contrato de resultados, indicador y factor causal, unidos por flechas en ese orden. Segunda fila, estructura: relación, intervención, capacidad y rol. Tercera fila, aprendizaje: decisión, alerta, evaluación y evidencia, también unidas por flechas. En cada caja, un identificador de ejemplo del caso.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html#55-diagrama-2))

Dos reglas de diseño las sostienen. **Todo número se explica por una fuente y una fórmula**: un indicador sin fuente no entra, y si el dato no está disponible, la plataforma muestra «desconocido» en vez de un cero. Y **todo cambio es auditable**: nada se sobrescribe, se crea una versión nueva con fecha y autor. Es lo que permitió, en la revisión de octubre, reconstruir qué decía cada contrato en cada fecha.

El nombre de una alerta no tiene un identificador fijo en este caso: sale de la regla que la genera. Si la plataforma necesitara numerarlas, usaría una forma como `ALR-<sistema>-NN`, igual que las demás.

## El producto mínimo: importar el registro, ver el grafo y la ficha, cargar metas y detectar sobreasignación

Construir los ocho módulos con las doce entidades completas habría llevado meses, y el piloto empezaba en febrero. Se aplicó la misma idea que a todo el programa (capítulo [54](https://aaramirez.github.io/telco-red-de-sistemas/54-la-hoja-de-ruta.html)): un **producto mínimo viable** (*Minimum Viable Product*, MVP; ver [Minimum viable product](https://en.wikipedia.org/wiki/Minimum_viable_product)) que haga lo imprescindible y se pruebe con el caso real.

La versión 0.1, publicada el **lunes 1 de febrero de 2027**, hacía cuatro cosas:

1. **Importar el registro.** Los 35 sistemas y las 77 relaciones entraron desde un archivo JSON (*JavaScript Object Notation*, un formato de texto para datos), el mismo que se usa en el laboratorio de este capítulo. Cargar los datos desde un archivo permite empezar sin conectar nada.
2. **Ver el grafo y la ficha.** El mapa del capítulo [16](https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html) como una red navegable (un **grafo dirigido**, *directed graph*: nodos y flechas con sentido; ver [Directed graph](https://en.wikipedia.org/wiki/Directed_graph)), y la ficha de cada sistema con sus entradas y salidas.
3. **Cargar metas con su fuente.** Las tres metas de la dirección y los contratos de resultados, cada número con su fórmula.
4. **Detectar sobreasignación.** Sumar los porcentajes de cada persona en todos los sistemas y marcar a quien pase del tope.

La cuarta función parecía la más modesta, y fue la que más rindió. En agosto, T02 había sumado a mano la carga de Victoria Solís (225 %) leyendo nueve expedientes; con las asignaciones cargadas por sistema, el registro habría dado esa suma en un segundo, y habría marcado ese mes lo que T02 tardó en ver. En octubre, la revisión del capítulo [53](https://aaramirez.github.io/telco-red-de-sistemas/53-la-revision-transversal.html) sí usó el registro: confirmó que Victoria y Carlos Medina ya estaban en 100 % y encontró a Wilmer Acosta y Lidia Paz en 110 %.

La versión se probó con **valores de demostración etiquetados**, sin pretender conexiones reales: lo que se mostraba era del caso, no de los sistemas operativos. El acceso se daba por rol y sistema, y lo que se desconocía se mostraba como desconocido. Las versiones siguientes sumaron un módulo por ola:

*Diagrama: **Cómo creció el producto mínimo en 2027.** Cuatro columnas, una por versión. La 0.1, de febrero (ola 1): importar el registro, ver el grafo y la ficha, cargar metas con fuente y detectar sobreasignación. La 0.2, de mayo (ola 2): relaciones y contratos, decisiones con registro y vista de brechas. La 0.3, de agosto (ola 3): alertas y calidad del dato, evaluación y aprendizaje, contratos con medición. La 0.4, de noviembre (ola 4): cambios de arquitectura, exportar especificaciones y auditoría de accesos.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html#55-diagrama-3))

Cada versión se publicó cuando la ola correspondiente la necesitaba y no antes. Es el patrón del capítulo 54: **una herramienta que crece con el uso es mejor que una completa que nadie pidió**.

> **Laboratorio interactivo: El registro en datos**
>
> Ocho consultas sobre el registro de Fibra Ejemplo: 35 sistemas y 77 relaciones en JSON, con su dueño, su ola y su etapa. Pregunta qué sistemas no reciben nada, qué entrega G01, quién tiene dos sistemas y qué relaciones tienen el mismo dueño en los dos extremos. Mira la salida en JSON: es lo que ve una persona o un agente.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html#55-lab-1

### La práctica: valida y consulta un registro mínimo

### Práctica (en la terminal): Validar un registro y hacerle consultas

Con Python de la biblioteca estándar vas a cargar un registro pequeño en JSON y hacerle tres cosas: comprobar que cada relación tiene sus dos extremos, sumar la capacidad de cada persona y consultar quién recibe qué. Guarda el script como `registro.py`.

```
# Un registro mínimo: validar y consultar (Python de la biblioteca estándar)
import json

REGISTRO = json.loads("""
{
  "sistemas": [
    {"id": "S01", "nombre": "Rentabilidad operativa", "dueno": "Amalia Cortés", "version": 3},
    {"id": "S02", "nombre": "Crecimiento de ingresos", "dueno": "Ciro Bermúdez", "version": 2},
    {"id": "I02", "nombre": "Retención", "dueno": "Renata Silva", "version": 4},
    {"id": "G01", "nombre": "Operación de red", "dueno": "Víctor Montoya", "version": 2},
    {"id": "T01", "nombre": "Inteligencia empresarial", "dueno": "Lorenzo Gil", "version": 3},
    {"id": "I05", "nombre": "Monetización", "dueno": "Fabián Mora", "version": 2},
    {"id": "I07", "nombre": "Desarrollo de productos", "dueno": "Fabián Mora", "version": 1}
  ],
  "relaciones": [
    {"id": "R001", "origen": "S02", "destino": "S01", "tipo": "financiera"},
    {"id": "R014", "origen": "G01", "destino": "I02", "tipo": "contribución"},
    {"id": "R036", "origen": "T01", "destino": "I02", "tipo": "habilitación"},
    {"id": "R-PRUEBA", "origen": "T01", "destino": "T77", "tipo": "habilitación"}
  ],
  "asignaciones": [
    {"persona": "Fabián Mora", "sistema": "función", "pct": 40},
    {"persona": "Fabián Mora", "sistema": "I05", "pct": 35},
    {"persona": "Fabián Mora", "sistema": "I07", "pct": 25},
    {"persona": "Fabián Mora", "sistema": "S02", "pct": 5},
    {"persona": "Renata Silva", "sistema": "I02", "pct": 80}
  ]
}
""")

ids = {s["id"] for s in REGISTRO["sistemas"]}
problemas = []

# 1. Cada relación debe tener sus dos extremos en el registro
for r in REGISTRO["relaciones"]:
    for extremo in ("origen", "destino"):
        if r[extremo] not in ids:
            problemas.append(f"{r['id']}: el {extremo} {r[extremo]} no existe")

# 2. Capacidad: nadie por encima del 100 %
carga = {}
for a in REGISTRO["asignaciones"]:
    carga[a["persona"]] = carga.get(a["persona"], 0) + a["pct"]
for persona, total in sorted(carga.items()):
    if total > 100:
        problemas.append(f"{persona}: {total} % (pasa del 100 %)")
    elif total > 85:
        problemas.append(f"{persona}: {total} % (sobre el tope sostenible de 85 %)")

print("Problemas encontrados:")
for p in problemas:
    print(" -", p)

# 3. Consultas: lo que el registro responde sin abrir ningún documento
print("\nSistemas sin entradas:", [s for s in sorted(ids) if not any(r["destino"] == s for r in REGISTRO["relaciones"])])
print("Entradas de I02:", [(r["id"], r["origen"], r["tipo"]) for r in REGISTRO["relaciones"] if r["destino"] == "I02"])
por_dueno = {}
for s in REGISTRO["sistemas"]:
    por_dueno.setdefault(s["dueno"], []).append(s["id"])
print("Dueños con más de un sistema:", {d: v for d, v in por_dueno.items() if len(v) > 1})
```

```
# Windows
python registro.py

# macOS y Linux
python3 registro.py
```

1. Corrige el destino de `R-PRUEBA` a `I05` y confirma que el problema desaparece.
2. Cambia la asignación de Fabián Mora a `S02` de 5 a 0 y mira si baja del 100 %. ¿Y del 85 %?
3. Agrega una consulta: los sistemas que no entregan nada a ningún otro.

**Qué observar:** una validación de cinco líneas encuentra dos problemas que, en una hoja de cálculo repartida, pueden pasar meses: una relación que apunta a un sistema que no existe y una persona al 105 %. Fíjate en que la validación no «sabe» nada de telecomunicaciones: solo compara datos con las reglas del registro. Esa es la utilidad de la plataforma, y el riesgo es el opuesto: un registro sin disciplina de actualización se vuelve una foto vieja.

## Integraciones: CRM, BSS, OSS, NMS, ERP y la plataforma de IA, con eventos versionados

Con el tiempo la plataforma deja de alimentarse de archivos y empieza a recibir datos de los sistemas que ya existen en la empresa. Las fuentes son seis familias:

- **CRM**: clientes, prospectos, casos y contactos (por ejemplo, para las listas de I02).
- **BSS**: producto contratado, órdenes, activación, facturación y baja (el ingreso recurrente mensual, *Monthly Recurring Revenue* o MRR, sale de aquí).
- **OSS y NMS** (*Network Management System*, la gestión de red): servicio, eventos y fallas de la red.
- **GIS, CMDB y activos** (*Configuration Management Database*, el inventario de equipos): factibilidad y capacidad de la red (el *Geographic Information System* es el mapa de la planta y la *Configuration Management Database* el inventario de equipos).
- **ERP y libro mayor, tesorería y nómina**: costos, ingreso reconocido y recursos.
- **Plataforma de inteligencia artificial** (*artificial intelligence*, IA): qué agente corre, qué herramientas llama, cuánto cuesta y cómo le va.

La forma de conectarlas es la que explica el capítulo [11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html) para las relaciones entre sistemas: un **contrato con su versión**. Los datos viajan como **eventos versionados**: un mensaje con un nombre, una versión y unos campos fijos (por ejemplo, `baja_registrada v1` con fecha de solicitud, fecha de proceso y causa). La idea viene de la **arquitectura orientada a eventos** (*event-driven architecture*, ver [Event-driven architecture](https://en.wikipedia.org/wiki/Event-driven_architecture)). Si el BSS cambia el mensaje, publica `v2` y la `v1` se mantiene hasta que todos los que la usan migren. Así un cambio en un sistema no rompe en silencio a quien lo lee.

*Diagrama: **Las integraciones de la plataforma.** A la izquierda, cuatro fuentes (CRM, BSS, OSS y NMS, ERP y libro mayor) con una flecha hacia la plataforma ESM, en el centro. La plataforma lleva la nota «sin datos personales en el grafo». A la derecha, la plataforma de IA (agentes que leen y proponen, con flecha en los dos sentidos), el tablero de dirección que consulta el registro y la contabilidad y auditoría, que recibe fotos de corte.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html#55-diagrama-4))

*Diagrama: **Cómo se cambia un evento sin romper a nadie.** Tres participantes arriba: el BSS, que publica, y la plataforma ESM y la plataforma de IA, que leen. Las flechas numeradas se leen de arriba abajo y las fases están a la derecha. ① El BSS publica `baja_registrada v1` y los dos la leen. ② El BSS avisa que viene una `v2` con un campo nuevo. ③ Publica `v1` y `v2` a la vez (convivencia). ④ La plataforma ESM migra y lo confirma. ⑤ La plataforma de IA migra y lo confirma. ⑥ Con todos migrados, el BSS retira la `v1` y anota la fecha. Mientras haya un lector en `v1`, nadie la apaga.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html#55-diagrama-5))

Hay tres reglas que no se negocian:

1. **El grafo no tiene datos personales.** Si I02 necesita saber qué cliente está en riesgo, esa lista vive en el CRM, con sus controles de acceso. La plataforma guarda que existe la lista, quién la usa y cuántos clientes tiene, no sus nombres.
2. **Los hechos llegan con linaje.** Todo número muestra de dónde viene, de qué fecha de corte y con qué fórmula (*data lineage*). Si no se puede mostrar, no se publica.
3. **Hay fotos de corte y conciliación.** El dato de un cierre se congela (*snapshot*) para que, meses después, el número de septiembre sea el de septiembre aunque el BSS haya corregido algo en octubre. La conciliación contra el libro mayor es la del capítulo 53.

## Herramientas del mercado como ejemplos

**Esta sección es una lista de ejemplos públicos a diciembre de 2026, no una recomendación ni una comparación.** El modelo no depende de ninguna herramienta, y todas las que se nombran se eligieron porque cuentan con documentación abierta. Las ofertas cambian: antes de usar una, hay que revisar su estado actual y su licencia.

*Diagrama: **Ejemplos del mercado por capa, a diciembre de 2026.** Nueve filas, una por capa, con ejemplos públicos. Registro y catálogo: Backstage. Datos: dbt, Apache Airflow y PostgreSQL. Tableros y BI (*Business Intelligence*, inteligencia empresarial): Metabase, Apache Superset y Grafana. Observabilidad: OpenTelemetry, Prometheus y Grafana. Flujos de trabajo: Camunda, Temporal y n8n. Agentes de IA: LangGraph y Strands Agents. Servicios y tickets: Jira Service Management. Red de fibra: OZMap y SmartOLT. CRM y ERP: Salesforce, HubSpot y Odoo. Una nota dice que ninguno es requisito del modelo ni se recomienda.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html#55-diagrama-6))

- **Registro y catálogo.** Un catálogo de componentes y dueños se parece al registro de sistemas: [Backstage](https://backstage.io/) es un portal de código abierto para catalogar servicios con sus dueños y relaciones. Sirve de inspiración; el registro de este caso tiene entidades que ningún catálogo trae (contrato de resultados, capacidad, decisión).
- **Datos.** [dbt](https://www.getdbt.com/) transforma datos con consultas versionadas, [Apache Airflow](https://airflow.apache.org/) orquesta cargas programadas y [PostgreSQL](https://www.postgresql.org/) es una base de datos relacional de código abierto. Sostienen la capa de T01 y T09.
- **Tableros y BI.** [Metabase](https://www.metabase.com/), [Apache Superset](https://superset.apache.org/) y [Grafana](https://grafana.com/) arman tableros. Sirven para el cierre del comité (D02) y para la observabilidad.
- **Observabilidad.** [OpenTelemetry](https://opentelemetry.io/) es un estándar abierto para emitir métricas y trazas; [Prometheus](https://prometheus.io/) las guarda y alerta. Es la base técnica del módulo 7.
- **Flujos de trabajo.** [Camunda](https://camunda.com/), [Temporal](https://temporal.io/) y [n8n](https://n8n.io/) coordinan pasos con reglas, esperas y reintentos. G05 usa una de estas capas para los flujos de productividad (capítulo [34](https://aaramirez.github.io/telco-red-de-sistemas/34-g05-productividad.html)).
- **Agentes de IA.** [LangGraph](https://www.langchain.com/langgraph) y [Strands Agents](https://strandsagents.com/) son marcos para armar agentes con herramientas y flujos de control. La autonomía de un agente no depende del marco sino de lo que el capítulo [40](https://aaramirez.github.io/telco-red-de-sistemas/40-t03-ia-y-automatizacion.html) llama sus límites.
- **Servicios y tickets.** [Jira Service Management](https://www.atlassian.com/software/jira/service-management) es un ejemplo de gestión de solicitudes y servicios de tecnología de la información (*information technology*, TI).
- **Red de fibra.** [OZMap](https://ozmap.com/) es un ejemplo de gestión de la planta externa y SmartOLT un ejemplo de gestión de equipos de acceso (OLT, *Optical Line Terminal*). Se mencionan solo como ejemplos del mercado del sector.
- **CRM y ERP.** [Salesforce](https://www.salesforce.com/) y [HubSpot](https://www.hubspot.com/) como ejemplos de CRM, y [Odoo](https://www.odoo.com/) como ejemplo de ERP.

Una regla útil para elegir: **primero el dato y el contrato, después la herramienta**. Si un operador no sabe cuál es su definición de baja, ninguna de las anteriores se la va a dar.

## Lo que no hace: no es un gestor de tareas ni duplica el CRM ni el libro mayor

Cuatro cosas que la plataforma **no** hace, y que conviene decir en voz alta porque son las tentaciones de los primeros meses:

- **No es un gestor de tareas.** No asigna ni sigue tareas diarias. Las actividades viven en las herramientas de cada equipo; la plataforma guarda el resultado esperado, las decisiones y las evidencias. Si empieza a llenarse de tareas, se convierte en lo que el capítulo [57](https://aaramirez.github.io/telco-red-de-sistemas/57-criticas-y-limites.html) llama burocracia.
- **No duplica el CRM, el BSS, el OSS ni el ERP.** Lee de ellos, con un contrato. Si el dato se copia a mano, tendrá dos versiones.
- **No reemplaza el libro mayor.** Concilia contra él. El EBITDA oficial es el contable; la plataforma muestra de dónde sale y qué lo mueve.
- **No decide.** Muestra que una persona pasa del 100 %, que una relación no tiene firma o que un indicador no tiene fuente. Quien decide es el dueño, el comité o D03.

Esto último merece una frase más. Una plataforma que decide por las personas se vuelve una caja negra de la que nadie responde; una que solo muestra hace visible lo que antes se discutía a ciegas. Por eso los agentes de la plataforma son **observadores y recomendadores**, nunca los que aprueban.

### Quién mantiene el registro

Un registro vale lo que vale su última actualización, y mantenerlo tiene un dueño. En Fibra Ejemplo el **producto** (sus módulos, sus accesos y sus versiones) es responsabilidad de D05, el sistema de evaluación y adaptación, cuya dueña es Silvana Ocampo; el **contenido** es de cada dueño de sistema, que actualiza su ficha, sus indicadores y sus decisiones; y D02, la gestión de resultados, vigila que los cierres mensuales se hagan con lo que está en el registro y no con copias. Tres reglas evitan que se vuelva una foto vieja:

1. **Lo que no está en el registro no existe para el comité.** Una decisión que no se registró no se puede citar, y un contrato que no se cargó no se exige.
2. **Cada ficha muestra su última actualización**, y una ficha sin cambios en 90 días aparece marcada para que su dueño la confirme o la corrija.
3. **Los cambios de estructura** (crear, fusionar o retirar un sistema, o agregar una relación) los decide D05 en su revisión, no el dueño por su cuenta, porque cambian el mapa de todos.

Lo mismo ocurre con los permisos: cada persona ve los sistemas con los que trabaja y todos ven el mapa; quien puede escribir en una ficha es su dueño y quien puede aprobar un contrato son sus dos firmantes.

> **En Fibra Ejemplo.** Un operador FTTH (*Fiber To The Home*, fibra hasta el hogar) de la región mantenía un inventario de sistemas y responsables en una hoja de cálculo compartida. Cada área la actualizaba cuando se acordaba, y en una auditoría aparecieron tres sistemas con el mismo responsable al 100 % y dos con un responsable que había dejado la empresa. Cuando el operador movió el inventario a un registro con versiones, dueño obligatorio y una validación de capacidad, los problemas siguieron apareciendo, pero ahora el día en que se creaban y no seis meses después. El cambio no fue de herramienta sino de regla: nadie podía registrar a una persona al 100 % sin que el sistema mostrara cuántos sistemas más tenía.

La idea clave: **La plataforma registra sistemas y resultados; no es un gestor de tareas.**

### Pruébate

- **¿Por qué la plataforma ESM «no es un gestor de tareas»?**
  Respuesta: Porque registra resultados, contratos, capacidades y decisiones, no las actividades diarias de cada equipo. Si se llena de tareas, se vuelve una fuente de burocracia y no de claridad.
- **¿Qué hacía la versión 0.1 y por qué alcanzó para detectar la sobreasignación?**
  Respuesta: Importaba el registro, mostraba el grafo y la ficha, cargaba metas con fuente y sumaba las dedicaciones de cada persona en todos los sistemas. Con solo la suma ya se veía a quien pasaba del tope.
- **¿Qué es un evento versionado y por qué conviene?**
  Respuesta: Un mensaje con nombre, versión y campos fijos. Si un sistema cambia el formato publica una versión nueva y mantiene la anterior hasta que sus lectores migren; así un cambio no rompe a quien lo lee sin avisar.
- **¿Por qué no hay datos personales en el grafo?**
  Respuesta: Porque el registro lo ven muchas personas y agentes; el dato de un cliente vive en el CRM con su control de acceso, y el registro solo guarda que existe, quién lo usa y cuántos son.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es el modelado entidad-relación y cómo se pasa de un diagrama a las tablas de una base de datos?
   Pista: busca «entity–relationship model» y «diagrama entidad-relación».
2. ¿Qué es la arquitectura orientada a eventos y qué ventajas tiene frente a consultar siempre a la fuente?
   Pista: busca «event-driven architecture» y «event sourcing».
3. ¿Qué es un esquema de datos y por qué sirve validar un archivo antes de cargarlo?
   Pista: busca «JSON Schema validation».
4. ¿Qué es el control de acceso por rol (*role-based access control*) y cómo se decide quién escribe en una ficha y quién solo la lee?
   Pista: busca «role-based access control» y «principle of least privilege».

### Para saber más

- [Capítulo 9: la ficha de arquitectura](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html) · la ficha que cada sistema llena en el registro
- [Capítulo 16: el mapa de 35 sistemas](https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html) · el grafo que importa la versión 0.1
- [Event-driven architecture](https://en.wikipedia.org/wiki/Event-driven_architecture) · la idea detrás de los eventos versionados
- [Backstage](https://backstage.io/) · un ejemplo público de catálogo de servicios y dueños
