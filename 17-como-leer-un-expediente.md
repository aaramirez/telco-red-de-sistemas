---
titulo: "Cómo leer un expediente: el orden, los identificadores y el expediente de retención en una página"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 17 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Cómo leer un expediente: el orden, los identificadores y el expediente de retención en una página

*Los 35 capítulos que siguen tienen la misma forma, y eso es lo que los hace legibles: una ficha ejecutiva de una página, un detalle que se consulta solo cuando hace falta y un traspaso al final. Este capítulo es el manual de lectura. Explica en qué orden conviene recorrerlos, cómo se leen los identificadores que aparecen por todas partes (KPI.I02.CHURN_MENSUAL, DEC-I02-002, CI-R014), qué quieren decir las tres marcas «supuesto», «pendiente de validación» e «ilustrativo» y, como muestra, lee entera la ficha ejecutiva de retención, con la dueña, el piloto y las causas. Con un laboratorio y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

Cuando **Alicia Ferrán** entregó el primer expediente completo a la dirección de **Fibra Ejemplo**, el de retención, **Alberto Lugo**, el director general, lo recibió con un gesto de cansancio. Eran muchas páginas. Alicia le pidió que leyera solo la primera. Eran treinta líneas. Cuando terminó, Alberto sabía quién era la responsable, cuál era la meta, cómo iba, qué decisión estaba pendiente y qué límites no se podían cruzar. «¿Y el resto?», preguntó. «El resto —dijo Alicia— es para cuando quieras comprobar algo, o para quien tenga que hacerlo.»

Unas siglas que se repetirán: **MRR** (*monthly recurring revenue*, ingreso mensual recurrente), **OPEX** (*operating expenditure*, gasto operativo), **KPI** (*key performance indicator*, indicador clave), **BSS** (*Business Support Systems*, sistemas de soporte de negocio: catálogo, pedidos y facturación), **OSS** (*Operations Support Systems*, sistemas de soporte de operaciones: planta y órdenes de campo), **CRM** (*customer relationship management*, la base de clientes y contactos) y **ESM** (*Enterprise System Management*, gestión de sistemas empresariales: el registro donde viven los expedientes, capítulo 55). Cada expediente habla además de la **línea base** (*baseline*, el valor de hoy contra el que se compara), del **contrato de resultados** (*outcome contract*, el documento que dice qué resultado debe lograr el sistema), de las **intervenciones** (*interventions*, las acciones repetibles con que el sistema mueve su resultado), de los **límites** (*guardrails*, topes que ninguna mejora puede romper) y del **contrato de interfaz** (*interface contract*, el acuerdo escrito entre dos sistemas).

Esa es la regla de este capítulo: **un expediente se lee de arriba hacia abajo, y casi siempre basta con la parte de arriba**. El capítulo enseña a leerlo con método. Recuerda que el modelo de 35 sistemas, la ficha de 12 componentes, los 13 documentos y las 8 etapas son **una propuesta de este caso, no una norma**, y que Fibra Ejemplo es una empresa ficticia cuya historia va de enero de 2027 a marzo de 2028.

> **Imagínalo así.** Piensa en la historia clínica de un paciente. La primera hoja, el resumen, dice quién es, qué tiene, qué tratamiento sigue y qué alergias hay que respetar. Los exámenes, las radiografías y las notas del especialista están detrás, ordenados, por si hace falta comprobar un dato. Un médico de guardia lee el resumen en un minuto y entra al detalle solo si algo no cuadra. Un expediente de sistema funciona igual: la ficha ejecutiva es el resumen y los documentos que siguen son los exámenes.

## El orden de lectura: por categoría o por el orden de diseño

Los expedientes están numerados del 18 al 52 en el caso, en el orden del mapa del capítulo 16: metasistema y resultados, ingresos, gastos, habilitadores y gobierno. Ese orden es cómodo para **consultar** («busco el de atención al cliente: es del grupo de gastos») pero no es el mejor para **aprender**, porque obliga a empezar por S00, el más abstracto, y a leer después de los vecinos que todavía no conoces.

Hay otro orden, el **orden de diseño**: el que siguió el equipo de Alicia al construir el caso, de lo que decide hacia lo que ejecuta. Son ocho paradas que cuentan la historia completa de principio a fin:

| Parada | Sistema | Capítulo | Qué se aprende allí |
|---|---|---|---|
| 1 | D02 Gestión de resultados | [49](https://aaramirez.github.io/telco-red-de-sistemas/49-d02-gestion-de-resultados.html) | Cómo se fijan y se siguen las metas |
| 2 | S01 Rentabilidad operativa | [19](https://aaramirez.github.io/telco-red-de-sistemas/19-s01-rentabilidad-operativa.html) | El resultado económico y su medición |
| 3 | S02 Crecimiento de ingresos | [20](https://aaramirez.github.io/telco-red-de-sistemas/20-s02-crecimiento-de-ingresos.html) | La meta de MRR y su reparto en palancas |
| 4 | I02 Retención | [23](https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html) | El sistema con el piloto y la meta de churn |
| 5 | I01 Adquisición | [22](https://aaramirez.github.io/telco-red-de-sistemas/22-i01-adquisicion.html) | La restricción de la capacidad de instalación |
| 6 | S03 Eficiencia de gastos | [21](https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html) | Los nueve renglones del OPEX y su doble conteo |
| 7 | T01 Inteligencia empresarial | [38](https://aaramirez.github.io/telco-red-de-sistemas/38-t01-inteligencia-empresarial.html) | Los datos y el tablero que sostienen todo lo anterior |
| 8 | D03 Asignación de recursos | [50](https://aaramirez.github.io/telco-red-de-sistemas/50-d03-asignacion-de-recursos.html) | Cómo se reparte el presupuesto entre tantos sistemas |

Quien lea solo esos ocho tiene el hilo completo. Los otros veintisiete **se consultan** cuando alguno de los ocho menciona a un vecino y se quiere saber qué hace. Esta es la lectura que recomienda el caso a un empleado de cualquier área: primero **el de tu propia área** (si eres de atención, el 33; si eres de finanzas, el 19 o el 47) y después los dos o tres con los que más trabajas, que el mapa del capítulo 16 señala con sus hilos.

**Todos los expedientes tienen la misma estructura.** Una ficha ejecutiva al principio; después, los doce componentes de la ficha de arquitectura (el capítulo 9 explica cada uno y los 13 documentos que los contienen); y al final un traspaso. Las ocho etapas de implantación (capítulo 10) aparecen con su lista de pasos. Aprenderla una vez sirve para los 35.

*Diagrama: **Cómo está armado un expediente.** Una columna vertical de arriba hacia abajo, con una flecha lateral que dice «cuánto detalle». Arriba, la ficha ejecutiva (una página: responsable, resultado, línea base, brecha, estado, decisión pendiente, límites). En medio, los componentes de la ficha de arquitectura agrupados en cuatro bloques: qué es y qué logra (identidad, contrato de resultados, modelo causal), cómo opera (intervenciones, capacidades, roles), cómo se relaciona (interfaces, recursos, decisiones) y cómo se vigila y se aprende (observabilidad, evaluación, aprendizaje y gobierno). Al fondo, el traspaso. A la derecha, quién lee cada parte: la dirección, el dueño, los vecinos y el equipo.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html#17-diagrama-1))

## Los identificadores: cómo se nombra cada cosa

Un expediente cita decenas de cosas: indicadores, intervenciones, decisiones, contratos. Si cada capítulo las nombrara a su manera, nadie podría saber si «el indicador de bajas» del 23 es el mismo que el del 15. Por eso todo tiene un **identificador** (*identifier*, ID), con un formato fijo. Aprender el formato permite leer cualquier referencia en un segundo.

| Identificador | Qué nombra | Formato | Ejemplo |
|---|---|---|---|
| **Sistema** | Uno de los 35 | Letra de grupo + dos dígitos | `I02` (retención) |
| **Relación** | Una de las 77 del mapa | R + tres dígitos | `R014` (de G01 a I02) |
| **Contrato de resultados** | Qué debe lograr el sistema | `CR-<ID>` + versión | `CR-I02 v2` |
| **Indicador** | Una medida | `KPI.<ID>.<NOMBRE>` | `KPI.I02.CHURN_MENSUAL` |
| **Intervención** | Una acción repetible | `INT-<ID>-NN` | `INT-I02-03` (la oferta delimitada) |
| **Contrato de interfaz** | El acuerdo de una relación | `CI-<R…>` | `CI-R014` |
| **Decisión** | Algo que se resolvió o está pendiente | `DEC-<ID>-NNN` | `DEC-I02-002` |
| **Aprendizaje** | Lo que se supo después de actuar | `APR-<ID>-NNN` | `APR-I02-001` |
| **Agente de IA** | Un rol automatizado dentro del sistema | `ag-<id en minúsculas>-<rol>` | `ag-i02-predictor` |

Cuatro reglas hacen que el sistema de nombres funcione:

1. **El ID de sistema va dentro del nombre.** `DEC-I02-002` nació en retención, y se sabe sin abrir nada. Así se puede buscar «todo lo de I02» y encontrarlo en cualquier documento.
2. **Un ID no se reutiliza.** Si la decisión `DEC-I02-002` se anula, queda anulada, y la siguiente decisión es `DEC-I02-003`. Reciclar un número haría que un «lo decidimos en DEC-I02-002» de hace un año apuntara a otra cosa.
3. **Solo el contrato de resultados lleva versión**, porque es el único documento que se reescribe entero cuando la meta cambia: `CR-I02 v2` es la segunda versión. Las decisiones no se versionan: se agregan nuevas que reemplazan a las anteriores. La idea es la misma de la [versión semántica](https://semver.org/lang/es/) del software, en pequeño.
4. **Los agentes son roles, no sistemas.** `ag-i02-predictor` es el predictor de retención, un rol que cumple un agente de **IA** (inteligencia artificial) dentro de I02; nunca se nombra como si fuera un sistema aparte.

La relación `R014` merece una nota: es la fila 14 del mapa del capítulo 16, que dice «G01 entrega calidad y disponibilidad a I02». El acuerdo escrito que la gobierna es `CI-R014`: diagnóstico de fallas recurrentes en 4 horas hábiles y una lista semanal de clientes con tres o más fallas en 30 días. El mismo número une el hilo del mapa con su contrato: de ahí que `R014` y `CI-R014` se puedan buscar juntos.

*Diagrama: **Anatomía de tres identificadores.** Tres tarjetas, cada una con su ID en grande y sus partes separadas con colores. Arriba, KPI.I02.CHURN_MENSUAL: «KPI» (es un indicador), «I02» (del sistema de retención) y «CHURN_MENSUAL» (qué mide). Al medio, DEC-I02-002: «DEC» (decisión), «I02» y «002» (la segunda de ese sistema). Abajo, CI-R014: «CI» (contrato de interfaz) y «R014» (el de la relación 14, de G01 a I02). Cada parte lleva una flecha a su explicación.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html#17-diagrama-2))

> **Laboratorio interactivo: El buscador de identificadores**
>
> Escribe un identificador (por ejemplo `I02`, `R014`, `CI-R014`, `KPI.I02.CHURN_MENSUAL`, `DEC-I02-002` o `ag-i02-predictor`) y mira qué es, en qué capítulo se define y en cuáles se usa. Prueba con un ID mal escrito, como `I02.KPI.01`, y mira cómo avisa.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html#17-lab-1

Tres errores comunes al leer, para evitarlos desde el principio. **Leer el detalle antes que la ficha**: se pierde el hilo y se confunde un componente con el resumen. **Buscar un número sin su marca**: una cifra del expediente puede ser un dato, un supuesto o un ejemplo, y se lee distinto en cada caso. **Tratar un identificador como un adorno**: cada ID es una dirección, y seguirla es la forma de comprobar lo que dice la ficha.

## Supuesto, pendiente de validación e ilustrativo: cómo se marcan

Un expediente honesto distingue lo que se sabe de lo que no. En este caso, tres marcas, cada una con un significado fijo, para que ningún lector confunda un dato con una opinión.

| Marca | Qué dice | Qué hacer con ella |
|---|---|---|
| **Supuesto** | Algo que damos por cierto para poder calcular, pero que no se ha comprobado | Se anota quién lo supone y cómo se comprobará. Si se prueba falso, cambia el cálculo |
| **Pendiente de validación** | Algo que alguien con autoridad todavía tiene que aprobar | Tiene dueño y fecha. Mientras tanto se usa como propuesta, nunca como regla |
| **Ilustrativo** | Un número o ejemplo inventado para enseñar; no es un dato de la empresa | No se cita fuera del caso, y se dice cada vez |

Veamos las tres en un solo renglón del expediente de retención: «el costo cargado de una persona es de US$6.000 al mes (**supuesto** común del caso), el criterio de seis meses seguidos bajo 0,5 %, que se cumpliría en febrero de 2028 si se sostiene, está **pendiente de validación** por D02 y el ejemplo de Las Acacias es **ilustrativo**». La oferta delimitada de 20 % por seis meses, en cambio, ya no es pendiente: la decidió `DEC-I02-003` el lunes 14 de junio de 2027.

La diferencia entre las tres importa mucho cuando se decide. Un **supuesto** puede revisarse con un dato. Un **pendiente** se resuelve con una decisión, y se espera a quien la tome. Un **ilustrativo** no se revisa: es la fábula, no un hecho. Confundirlos produce errores típicos: tratar un supuesto como un dato («el efecto durará un año») o dejar un pendiente sin dueño («ya se verá»), que es la peor forma de postergar.

Hay una cuarta señal que no es una marca sino una regla: **si el sistema no tiene meta aprobada, el expediente lo dice y propone cómo fijarla**, sin inventar un número. Es el caso del EBITDA del capítulo 15, y de S00, el metasistema.

*Diagrama: **Tres marcas, tres tratamientos.** Tres columnas. Supuesto: un candado abierto, «lo damos por cierto para calcular», con la pregunta «¿cómo lo comprobamos?». Pendiente de validación: un reloj, «alguien con autoridad debe aprobarlo», con la pregunta «¿quién y para cuándo?». Ilustrativo: un lápiz, «inventado para enseñar», con la advertencia «no se cita fuera del caso». Abajo, el renglón de ejemplo con las tres marcas subrayadas en tres colores.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html#17-diagrama-3))

## La ficha ejecutiva de retención como muestra

La ficha ejecutiva del sistema de retención (I02) ocupa una página. Es la muestra de este capítulo porque reúne todo lo que se ha aprendido: una meta que viene de un árbol, una dueña con nombre, un mapa de vecinos, un piloto con evidencia y una decisión con fecha. El expediente completo, con sus 13 documentos, está en el [capítulo 23](https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html).

| Campo | Contenido |
|---|---|
| **Responsable** | **Renata Silva**, líder de retención, un rol nuevo creado en enero de 2027. Una persona, no un comité |
| **Propósito** | Reducir y mantener bajo control la pérdida de clientes, atacando sus causas |
| **Resultado** | Churn mensual **estrictamente menor a 0,5 %**; meta interna de 0,45 % (`KPI.I02.CHURN_MENSUAL`, contrato `CR-I02`) |
| **Línea base** | 1,5 % en diciembre de 2026: 1.500 bajas sobre 100.000 clientes |
| **Brecha** | Evitar 1.001 bajas al mes para entrar al límite de 499; 1.050 para la meta interna |
| **Causas** | Fallas 450, precio 330, atención 255, mora 225, mudanza 150 y otras 90 (modelo causal, capítulo 15) |
| **Vecinos** | Recibe de G01 (`CI-R014`), G04 (`CI-R018`), T01, T03, T05, I05 y D04; entrega a S02 y a T08 |
| **Evidencia** | Piloto del 1 de febrero al 2 de mayo de 2027: bajas a 90 días de 6,0 % en tratados contra 9,5 % en control |
| **Decisión** | `DEC-I02-002`, lunes 10 de mayo de 2027: ampliar de dos centrales a las ocho |
| **Límites** | No retener a costa del margen, respetar la privacidad, mantener la baja fácil y legítima, y no demorar bajas |
| **Estado** | Etapa 6 cerrada de las 8: *efectivo* (diciembre de 2027). Churn de 0,46 %, cuatro meses por debajo del límite |
| **Pendiente** | `DEC-I02-005`: confirmar con D02 que el éxito se mide contra el límite estricto y que 0,45 % es un colchón |
| **Marcas** | **Supuesto:** el efecto de 90 días se sostiene a doce meses. **Pendiente de validación:** cerrar el sexto mes seguido bajo 0,5 %, previsto para febrero de 2028. **Ilustrativo:** todas las cifras de Fibra Ejemplo |

Cómo se lee, de arriba hacia abajo y con tres preguntas. **¿Quién responde y de qué?** Las dos primeras filas y la tercera. **¿Qué tan lejos y con qué evidencia?** Línea base, brecha, causas y evidencia. **¿Qué sigue?** Decisión, estado y pendiente. Si las tres respuestas están en la página, el expediente cumple su función.

### Qué dice el piloto, y por qué es evidencia

La fila de evidencia merece que se la mire de cerca, porque es la que distingue un expediente de una opinión. Entre el lunes 1 de febrero y el domingo 2 de mayo de 2027, trece semanas, el sistema trabajó en las centrales Norte y Sur con **6.000 clientes de riesgo alto** según el agente predictor. Por sorteo, **4.800 recibieron las intervenciones** y **1.200 quedaron como control**, sin tratamiento. A los 90 días:

- tratados: 288 bajas de 4.800 = **6,0 %**;
- control: 114 bajas de 1.200 = **9,5 %**.

La diferencia es de **3,5 puntos porcentuales** (pp). Pero un número aislado no basta, porque con otros 6.000 clientes habría salido un poco distinto. El **intervalo de confianza del 95 %** (*confidence interval*) da el rango razonable: de **1,7 a 5,3 pp**. Como el intervalo **no incluye el cero**, la diferencia no se explica por azar: es evidencia, no ruido.

De ahí salen dos cuentas. Evitar 3,5 pp sobre los 4.800 tratados es evitar **168 bajas**. El costo de las intervenciones fue de US$38.000: unos **US$226 por baja evitada**. Cada cliente retenido deja US$36,52 al mes de ingreso, así que el costo se recupera en unos **6,2 meses**. Con esa evidencia, Renata decidió ampliar a las ocho centrales, con un 5 % de control permanente para seguir midiendo.

Un último detalle de lectura: el piloto probó el efecto en clientes de riesgo alto, de dos centrales y a 90 días. **No prueba** que funcione en las otras seis ni a doce meses. Eso es un supuesto, y la ficha lo dice así. Cómo se diseña un experimento así de limpio se enseña en [«Analítica de datos para el negocio»](https://aaramirez.github.io/analitica-de-negocio/12-experimentos-ab.html).

*Diagrama: **La ficha ejecutiva de retención, de un vistazo.** Una página dividida en tres franjas. A la izquierda, «quién y qué»: Renata Silva, churn menor a 0,5 %, meta interna 0,45 %. En el centro, «dónde estamos y con qué evidencia»: 1,5 % hoy, brecha de 1.001 bajas, seis causas con sus números y el piloto (6,0 % contra 9,5 %). A la derecha, «qué sigue»: decisión DEC-I02-002 tomada el 10 de mayo, estado etapa 6 de 8 y pendiente DEC-I02-005. En el borde inferior, las tres marcas con un ejemplo cada una.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html#17-diagrama-4))

*Diagrama: **El piloto, con su intervalo.** A la izquierda, dos barras: tratados con 6,0 % de bajas a 90 días (4.800 clientes) y control con 9,5 % (1.200 clientes). A la derecha, una recta de diferencia en puntos porcentuales con el cero marcado: un punto en 3,5 pp con una barra de error de 1,7 a 5,3 pp, toda a la derecha del cero. Debajo, las cuentas: 168 bajas evitadas, US$226 por baja evitada, recuperación en 6,2 meses.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html#17-diagrama-5))

### La práctica: comprueba la evidencia del piloto

### Práctica (en la terminal): Calcular el intervalo del piloto y el costo por baja evitada

Con Python de la biblioteca estándar vas a repetir las cuentas de la ficha ejecutiva de retención: la diferencia entre tratados y control, su intervalo de confianza del 95 %, las bajas evitadas y el costo por baja evitada. Guarda el script como `piloto.py`.

```
import math

tratados, bajas_t = 4_800, 288      # 6,0 % a 90 días
control, bajas_c = 1_200, 114       # 9,5 % a 90 días

p_t, p_c = bajas_t / tratados, bajas_c / control
dif = p_c - p_t
se = math.sqrt(p_t * (1 - p_t) / tratados + p_c * (1 - p_c) / control)
low, high = dif - 1.96 * se, dif + 1.96 * se
print(f"Tratados {p_t:.1%}, control {p_c:.1%}, diferencia {dif*100:.1f} pp")
print(f"Error estándar {se*100:.3f} pp; intervalo del 95 %: {low*100:.1f} a {high*100:.1f} pp")
print("¿El intervalo incluye el cero?", "sí: podría ser ruido" if low <= 0 <= high else "no: es evidencia, no ruido")

evitadas = dif * tratados
costo = 38_000
print(f"\nBajas evitadas en los tratados: {evitadas:.0f}")
print(f"Costo por baja evitada: US${costo / evitadas:,.0f}")
ingreso_mes = 36.52   # US$ por cliente y mes (ingreso reconocido)
print(f"Se recupera en {costo / evitadas / ingreso_mes:.1f} meses de ingreso del cliente retenido")

print("\nLos mismos datos con un grupo de control muy chico (120 clientes):")
control2, bajas_c2 = 120, 11
p_c2 = bajas_c2 / control2
dif2 = p_c2 - p_t
se2 = math.sqrt(p_t * (1 - p_t) / tratados + p_c2 * (1 - p_c2) / control2)
print(f"diferencia {dif2*100:.1f} pp, intervalo {(dif2-1.96*se2)*100:.1f} a {(dif2+1.96*se2)*100:.1f} pp")
```

```
# Windows
python piloto.py

# macOS y Linux
python3 piloto.py
```

1. Confirma que la diferencia es de 3,5 pp y que el intervalo va de 1,7 a 5,3 pp.
2. Cambia `bajas_t` a `336` (7,0 % de bajas en tratados) y mira qué pasa con la diferencia y con el intervalo.
3. Cambia el grupo de control a `120` clientes con `11` bajas (ya está al final del script) y compara los intervalos.

**Qué observar:** con el control de 1.200 clientes, el intervalo queda entero a la derecha del cero: es evidencia. Con el control de 120, la diferencia sigue siendo de unos 3 pp, pero el intervalo va de −2,0 a 8,4 pp y **sí incluye el cero**: con tan pocos clientes de control no se puede distinguir de azar. Por eso el piloto asignó 1.200 al control y no 120. En el paso 2, una diferencia menor (2,5 pp) todavía sale significativa, pero el intervalo se acerca al cero.

> **En la práctica.** **Dónde vive cada pieza.** Un expediente también dice en qué sistema de software vive cada cosa. La ficha y sus 13 documentos viven en el **registro ESM** (capítulo 55); el indicador `KPI.I02.CHURN_MENSUAL` se calcula en la plataforma de datos y se muestra en un tablero de BI (por ejemplo, Power BI, Tableau, Metabase o Apache Superset, solo como ejemplos del mercado a diciembre de 2026); la lista semanal de clientes en riesgo sale del agente `ag-i02-predictor` y se registra en el CRM (Salesforce, Microsoft Dynamics 365 o HubSpot, también solo como ejemplos). Los «sistemas» de software (BSS, OSS, CRM) no son los sistemas de este caso: son herramientas que los sostienen, como se explica en [«Arquitectura de los sistemas de un telco»](https://aaramirez.github.io/arquitectura-de-sistemas-telco/).

## Los expedientes en Markdown, para descargar y usar de plantilla

Cada expediente del caso se puede **descargar en Markdown**: un formato de texto simple, con títulos, listas y tablas, que se abre en cualquier editor y se guarda en cualquier sistema de versiones. Es el formato de este caso por tres razones prácticas. Es **legible** sin programas especiales. Es **versionable**: cada cambio queda con fecha y autor, y se puede comparar una versión con otra. Y es **reutilizable**: sirve de plantilla para empezar un expediente propio.

Para usar uno como plantilla, hay cuatro pasos:

1. **Descarga el del sistema más parecido al tuyo.** Si vas a describir el área de cobranzas, el de retención o el de abastecimiento te sirven de punto de partida.
2. **Conserva la estructura y cambia el contenido.** La ficha ejecutiva primero, los componentes en el mismo orden y el traspaso al final: la estructura es lo que hace que tu expediente se pueda leer como los 35.
3. **Reemplaza las cifras por las tuyas y marca lo que no sepas.** Cada dato que no puedas comprobar lleva la marca de supuesto, de pendiente o de ilustrativo. No inventes una meta que nadie aprobó.
4. **Sube el identificador.** Asigna tus IDs con los mismos formatos de este capítulo, y las decisiones, los indicadores y los aprendizajes se vuelven buscables.

Una regla final: una ficha ejecutiva de más de una página ya no es una ficha ejecutiva. Si no cabe, es que falta decidir qué es lo importante.

> **En Fibra Ejemplo.** Cuando **Alicia** repartió los primeros cinco expedientes, **Lidia Paz**, la gerente de atención, devolvió el suyo con una sola corrección. En la fila de vecinos de la ficha de retención decía «recibe de G04 (`CI-R018`)», pero sin la hora. «Recibe ¿cuándo?», preguntó. El contrato decía que todo cliente que menciona la baja pasa a la cola de retención **en el mismo contacto**. La corrección fue añadir esas cuatro palabras a la ficha, no al contrato: el contrato ya lo decía. La ficha ejecutiva tiene que resumir sin cambiar lo que dice el detalle.

La idea clave: **Cada expediente se lee igual: primero la ficha ejecutiva, después el detalle que haga falta.**

### Pruébate

- **¿Qué se lee primero en un expediente y por qué?**
  Respuesta: La ficha ejecutiva, que resume en una página quién responde, qué meta hay, cómo va, qué decisión espera y qué límites hay. El detalle se consulta solo cuando hace falta comprobar algo.
- **¿Qué significa el identificador `DEC-I02-002`?**
  Respuesta: Es la segunda decisión del sistema de retención (I02): la del 10 de mayo de 2027 de ampliar el piloto a las ocho centrales.
- **¿Cuál es la diferencia entre «supuesto» y «pendiente de validación»?**
  Respuesta: Un supuesto es algo que se da por cierto para calcular y se comprueba con un dato; un pendiente es algo que alguien con autoridad debe aprobar, con dueño y fecha.
- **¿Por qué el intervalo de 1,7 a 5,3 pp del piloto es evidencia y no ruido?**
  Respuesta: Porque no incluye el cero: aun en el extremo más bajo, tratar a los clientes de riesgo alto reduce las bajas, de modo que la diferencia no se explica por azar.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Por qué un intervalo del 95 % no significa «hay un 95 % de probabilidad de que el valor verdadero esté dentro»?
   Pista: busca «confidence interval misinterpretation».
2. ¿Qué pasa con la comparación si el agente elige a quién tratar en lugar de sortearlo?
   Pista: busca «selection bias observational data».
3. ¿Qué es el poder estadístico y cómo se decide el tamaño de un grupo de control?
   Pista: busca «statistical power sample size».
4. ¿Qué es un registro de decisiones de arquitectura (ADR) y en qué se parece a `DEC-I02-002`?
   Pista: busca «architecture decision record».

### Para saber más

- [Gestión por resultados: el contrato de resultados](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html) · de dónde viene el contrato de cada sistema
- [Definición de indicadores: la ficha técnica](https://aaramirez.github.io/definicion-de-indicadores/03-la-ficha-tecnica.html) · cómo se define un indicador como KPI.I02.CHURN_MENSUAL
- [Versionado semántico](https://semver.org/lang/es/) · cómo se numeran las versiones de un documento
- [Especificación de Markdown](https://commonmark.org/) · el formato de los expedientes descargables
