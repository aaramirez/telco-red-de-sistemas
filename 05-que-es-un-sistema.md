---
titulo: "Qué es un sistema: elementos, interconexiones, propósito y emergencia"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 05 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/05-que-es-un-sistema.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Qué es un sistema: elementos, interconexiones, propósito y emergencia

*El lunes 4 de enero de 2027, Alberto Lugo, director general de Fibra Ejemplo, anuncia tres metas y descubre que ninguna de sus seis áreas puede cumplir la primera por sí sola. Este capítulo define qué es un sistema con una orquesta, recorre sus nueve partes con el sistema de retención, distingue sus tipos, lo anida dentro de otros y fija las siete propiedades que se le piden a uno bien diseñado. Harás dos laboratorios y una práctica en la terminal.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/05-que-es-un-sistema.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

**Caso de estudio ficticio.** Fibra Ejemplo, sus cifras y la historia de este capítulo son inventadas para enseñar. La historia transcurre entre enero de 2027 y marzo de 2028 y se cuenta con lo que pasó. Empieza el lunes 4 de enero de 2027, el primer lunes del año: ese día **Alberto Lugo**, director general, reúne a sus gerentes y les dice tres cosas: el churn (la tasa de bajas) tiene que ser **estrictamente menor al 0,5 % cada mes** (hoy es del 1,5 %), los ingresos tienen que crecer un 5 % al mes y el **EBITDA** (*Earnings Before Interest, Taxes, Depreciation and Amortization*, resultado antes de intereses, impuestos, depreciación y amortización) tiene que poder explicarse línea por línea. Después pregunta: «¿Quién se hace cargo de que se pierdan menos clientes?». Nadie levanta la mano con convicción. Ventas cumple su **meta** (*target*) de **2.000 pedidos** al mes. Instalaciones cumple la suya de **1.800 instalaciones**. Atención cierra sus casos en el plazo. Red repara cada falla que le avisan. Y el mes de diciembre cerró con **1.500 bajas**.

Las seis áreas funcionan. Lo que no funciona es lo que ninguna de ellas tiene: un resultado propio que dependa de que trabajen juntas. Este capítulo da las palabras para nombrar eso, y todo el caso se construye encima. **Esta es una propuesta de organización, no una norma**: el modelo de 35 sistemas de este caso es una forma de aplicar ideas con antecedentes serios, como la teoría general de sistemas de Ludwig von Bertalanffy (*General System Theory*, 1968) y el pensamiento sistémico de Donella Meadows (*Thinking in Systems*, 2008). Los capítulos [2](https://aaramirez.github.io/telco-red-de-sistemas/02-el-pensamiento-sistemico.html) y [3](https://aaramirez.github.io/telco-red-de-sistemas/03-la-empresa-como-sistema-viable.html) cuentan de dónde vienen esas ideas; la teoría a fondo está en [«Teoría de sistemas»](https://aaramirez.github.io/teoria-de-sistemas/temario.html).

## La orquesta y la colección de instrumentos: el resultado sale de las relaciones

> **Imagínalo así.** Reúne cuarenta músicos excelentes en una sala, cada uno con su instrumento y su partitura, sin director, sin ensayo y sin escucharse. Cada uno toca perfecto lo suyo y lo que sale es ruido. Ahora dales un director, una partitura común y la costumbre de mirarse: la misma gente, los mismos instrumentos, y suena una sinfonía. La música no está en ningún violín. Está en las relaciones entre ellos.

Un **sistema** (*system*) es un conjunto de elementos conectados entre sí, cuyo comportamiento conjunto produce un resultado que ningún elemento produce solo. Donella Meadows lo resumió con tres ingredientes: elementos, interconexiones y un propósito o función. Lo que distingue a un sistema de un montón de cosas es el segundo ingrediente. Quita las conexiones y queda una colección.

A ese resultado que nace de las relaciones se le llama **emergencia** (*emergence*): una propiedad del conjunto que no está en ninguna de sus partes. El agua moja y ni el hidrógeno ni el oxígeno mojan. La retención de un cliente es igual. Ninguna de las seis áreas de Fibra Ejemplo produce «un cliente que se queda»: ventas lo trae, instalaciones lo conecta, red le da señal, atención lo escucha, cobranza lo factura y datos podría haber visto venir su salida. El churn es lo que sale de todo eso junto.

*Diagrama: **Las mismas seis áreas, sin conexiones y con ellas.** A la izquierda, ventas, instalaciones, red, datos, cobranza y atención como colección: cada una cumple su meta y el churn de 1,5 % no es la meta de nadie. A la derecha, las mismas seis con cinco conexiones (instalaciones le publica a ventas su capacidad; red le entrega a atención la lista de fallas; datos alerta a red y prioriza a atención; cobranza le pasa a atención los casos de mora) y un resultado nuevo en el centro: el churn menor al 0,5 %. Ninguna persona cambió de puesto; cambiaron las relaciones.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/05-que-es-un-sistema.html#05-diagrama-1))

Esto explica algo que todo gerente ha vivido: **optimizar las partes no optimiza el todo**. Si ventas sube su meta de 2.000 a 3.000 pedidos sin que instalaciones pueda instalar más de 1.800, cada área reporta que hace lo que le toca y el cliente espera semanas, se enoja y cancela. En un telco que tiene seis áreas, cada una puede estar «en verde» y la empresa en rojo. La pregunta que abre este caso es otra: **qué interacciones, capacidades, reglas y retroalimentación hacen falta para producir un resultado**, y no «qué debe hacer cada persona».

El caso responde con una idea que se desarrolla en la parte 2: un **sistema orientado a resultados** (*outcome-oriented system*) es el que se diseña desde un **resultado** (*outcome*) y no desde una lista de tareas. Aquí solo hace falta lo básico: qué es un sistema, de qué partes está hecho y cuándo está bien hecho.

## La anatomía: elementos, interconexiones, propósito, entradas, transformación, salidas, límites, entorno y retroalimentación

Un sistema tiene nueve partes. No hay que memorizarlas: cada una contesta una pregunta, y si falta, el sistema falla de una manera reconocible. La tabla las recorre con el sistema de **retención de clientes**, que en el mapa del caso se llama **I02** (el capítulo 16 explica el código).

| Parte | La pregunta que contesta | En la retención de Fibra Ejemplo |
|---|---|---|
| **Propósito** (*purpose*) | ¿Para qué existe? | Reducir y sostener la pérdida de clientes: menos de 0,5 % al mes |
| **Elementos** (*elements*) | ¿Quién o qué hace el trabajo? | Renata Silva (dueña), Carlos Medina (red), un agente predictor, la cola de retención |
| **Interconexiones** (*interconnections*) | ¿Cómo se hablan? | El contrato de interfaz `CI-R014` con G01: diagnóstico de fallas en 4 horas hábiles |
| **Entradas** (*inputs*) | ¿Qué le llega? | La lista semanal de clientes con tres o más fallas; las llamadas que mencionan la baja |
| **Transformación** (*transformation*) | ¿Qué hace con eso? | Detectar el riesgo, diagnosticar la causa e intervenir |
| **Salidas** (*outputs*) | ¿Qué entrega? | Clientes que siguen activos al cierre del mes |
| **Límites** (*boundaries*) | ¿Qué queda dentro y qué fuera? | Dentro, la oferta y el aviso; fuera, reparar la red y fijar precios |
| **Entorno** (*environment*) | ¿Qué influye sin que se controle? | La competencia, las mudanzas, un corte de energía |
| **Retroalimentación** (*feedback*) | ¿Cómo se entera de lo que logró y se corrige? | Cada mes se compara con la meta y se cambia el plan |

Tres detalles de la tabla merecen una pausa.

**El propósito** de un sistema diseñado lo decide quien lo diseña. En un sistema natural (un bosque) nadie lo fijó; en una empresa, sí. Y se mide por lo que el sistema hace, no por lo que dice. Si la retención «existe para retener» y nadie tiene la meta del 0,5 % escrita, su propósito real es el de cada área que la toca.

**Los límites** son una decisión de diseño, no un hecho de la naturaleza. Dibujarlos mal produce dos males opuestos: si I02 se adueña de la red, se convierte en un departamento gigante que repara cables; si no se adueña de nada, se queda pidiendo favores. El caso resuelve esto con **interfaces** (*interfaces*): lo que queda fuera de I02 se pide con un **contrato de interfaz** (*interface contract*), no se absorbe. Vuelve en el capítulo 11.

**La retroalimentación** es la parte que más se omite. La **retroalimentación** (*feedback*) es información sobre el resultado que vuelve a la entrada o a las reglas para corregirlas. Norbert Wiener la puso en el centro de la cibernética (*Cybernetics*, 1948), y es lo que hace que un termostato mantenga 22 grados: mide, compara y corrige. Un sistema con todas las partes menos esa se parece a un termostato sin sensor: la calefacción trabaja, pero nadie sabe si la habitación está caliente. En la retención, el sensor es el cierre mensual de bajas por causa.

*Diagrama: **La anatomía del sistema de retención (I02).** Arriba, el propósito. A la izquierda, las cuatro entradas: clientes con riesgo alto, alertas de fallas recurrentes, llamadas que mencionan la baja y facturas vencidas. En el centro, dentro de un marco punteado (los límites), tres elementos conectados: detectar riesgo, diagnosticar la causa e intervenir; las flechas son las interconexiones. A la derecha, las salidas: clientes que se quedan y bajas evitadas (hasta 1.050 frente a la **línea base**, *baseline*: las 1.500 bajas de diciembre). Abajo, el entorno. La flecha punteada que vuelve de las salidas a las entradas es la retroalimentación.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/05-que-es-un-sistema.html#05-diagrama-2))

> **Laboratorio interactivo: La anatomía de la retención**
>
> Asigna a cada una de las nueve partes la pieza de Fibra Ejemplo que le corresponde. Empieza con «Diciembre de 2026», el estado de hoy: hay elementos, una transformación, salidas contadas y un entorno que todos conocen, pero no hay propósito, ni conexiones, ni límites, ni ciclo que corrija. Completa lo que falta y mira cuál es la primera parte ausente que explica por qué el churn no baja. Hay dos piezas que no son partes del sistema.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/05-que-es-un-sistema.html#05-lab-1

Una aclaración técnica sobre la tabla: en la práctica hay más matices (un sistema puede tener varios propósitos, y los límites a veces son borrosos), pero estas nueve partes bastan para revisar cualquier sistema del caso, y el capítulo [9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html) las convierte en la ficha de doce componentes que tienen los 35 expedientes.

### Las conexiones deciden: la emergencia en acción

Para ver cuánto pesan las interconexiones, toma el churn por fallas. De las 1.500 bajas de diciembre, **450** fueron por **fallas recurrentes**: el cliente llamó dos, tres veces por el mismo problema y al final se fue. Hoy, cuando alguien de atención escucha ese reclamo, abre un ticket, lo cierra en el plazo y su indicador queda en verde. Red recibe un ticket por cada llamada y repara el síntoma de cada una. Nadie ve que son los mismos clientes.

La conexión que cambia el sistema es esta: G01 (red) entrega a I02 (retención), cada lunes, la lista de clientes con tres o más fallas en 30 días; I02 la cruza con los reclamos que atención clasifica (la relación R018), y G01 se compromete a diagnosticar en cuatro horas hábiles. Esa es la **interfaz** del caso, con su contrato `CI-R014` (CI por *contrato de interfaz* y R014 por la relación de G01 a I02). No hace falta contratar personal ni comprar un sistema. Cambia una relación.

> **Laboratorio interactivo: Emergencia: cambia una conexión**
>
> Mueve cuántos reclamos repetidos cruza I02 con la lista que entrega G01 y cuánto tarda G01 en diagnosticar. Las personas, los equipos y las herramientas son los mismos en todas las posiciones. Parte de «Diciembre de 2026» (sin conexión, 450 bajas por fallas) y llega a «Con el contrato CI-R014». Mira qué le pasa a la meta de 90 bajas por fallas y por qué el total del mes todavía no llega al límite de 499.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/05-que-es-un-sistema.html#05-lab-2

### Práctica (en la terminal): Encontrar el ciclo de retroalimentación de un sistema escrito como lista de flechas

Vas a escribir la retención como una lista de «quién le da algo a quién» y a pedirle a un programa corto de Python (solo la biblioteca estándar, sin instalar nada) que busque dos cosas: elementos sin ninguna conexión y ciclos de retroalimentación. Necesitas Python 3. Guarda este script como `anatomia.py`:

```
# Un sistema escrito como lista de flechas: quién le da información o servicio a quién.
flechas = [
    ("señales de red", "detectar riesgo"),
    ("llamadas de baja", "detectar riesgo"),
    ("detectar riesgo", "diagnosticar causa"),
    ("diagnosticar causa", "decidir intervención"),
    ("decidir intervención", "intervenir"),
    ("intervenir", "cliente"),
    ("cliente", "medir bajas"),
    ("medir bajas", "diagnosticar causa"),
]
elementos = {"señales de red", "llamadas de baja", "detectar riesgo", "diagnosticar causa",
             "decidir intervención", "intervenir", "cliente", "medir bajas", "auditoría de 2019"}

def ciclos(flechas):
    """Devuelve los ciclos (retroalimentación) que encuentra al recorrer las flechas."""
    destinos = {}
    for a, b in flechas:
        destinos.setdefault(a, []).append(b)
    encontrados = []

    def visitar(nodo, camino):
        for sig in destinos.get(nodo, []):
            if sig in camino:
                ciclo = camino[camino.index(sig):]
                if sorted(ciclo) not in [sorted(c) for c in encontrados]:
                    encontrados.append(ciclo)
            else:
                visitar(sig, camino + [sig])

    for inicio in list(destinos):
        visitar(inicio, [inicio])
    return encontrados

conectados = {x for f in flechas for x in f}
print("Elementos sin ninguna conexión:", sorted(elementos - conectados) or "ninguno")
bucles = ciclos(flechas)
print("Ciclos de retroalimentación:", len(bucles))
for c in bucles:
    print("  ", " -> ".join(c + [c[0]]))
```

Después ejecútalo:

```
# Windows
python anatomia.py

# macOS y Linux
python3 anatomia.py
```

1. Debe decir que `auditoría de 2019` no tiene ninguna conexión y que hay **1** ciclo: diagnosticar causa, decidir intervención, intervenir, cliente, medir bajas y de nuevo diagnosticar causa.
2. Pon un `#` delante de la flecha `("cliente", "medir bajas")` y vuelve a ejecutar. Ahora hay **0** ciclos.
3. Agrega la flecha `("auditoría de 2019", "detectar riesgo")` y mira que el elemento suelto desaparece de la lista.
4. Cambia la lista por la de un proceso real de tu área (cinco o seis pasos) y mira si tiene algún ciclo.

**Qué observar:** al quitar una sola flecha, el sistema sigue trabajando (se detecta, se decide, se interviene) pero ya no se corrige: es una línea que termina en el cliente. Ese es el aspecto de muchos procesos de un telco: funcionan, pero nadie mide si el resultado volvió a la entrada. Y un elemento sin conexiones, aunque exista, no forma parte del sistema.

## Tipos de sistema: técnico, social, económico, sociotécnico y adaptativo; un telco es todos a la vez

Los sistemas se clasifican de muchas maneras. Para este caso bastan cinco, que no se excluyen:

- Un **sistema técnico** (*technical system*) está hecho de equipos y reglas físicas: la red de fibra con sus 48 **OLT** (*Optical Line Terminal*, terminal de línea óptica: el equipo de la central que habla con las **ONT**, *Optical Network Terminal*, el equipo óptico que cada cliente tiene en su casa) y sus ocho centrales.
- Un **sistema social** (*social system*) está hecho de personas y acuerdos: una cuadrilla de instalación, la cola de atención de Contacto Uno, un comité.
- Un **sistema económico** (*economic system*) mueve valor: clientes que pagan, costos que se causan. El MRR (*Monthly Recurring Revenue*, ingreso recurrente mensual) de **US$4,20 millones** es clientes (100.000) por ARPU (*Average Revenue Per User*, ingreso promedio por cliente: **US$42**).
- Un **sistema sociotécnico** (*sociotechnical system*) junta personas y tecnología de modo que no se puede diseñar uno sin tocar el otro. Eric Trist y Ken Bamforth lo observaron en las minas de carbón inglesas en 1951: un método de extracción mecanizado rindió menos de lo esperado porque desarmó los pequeños grupos de mineros que se organizaban solos. Fred Emery lo desarrolló después en el Instituto Tavistock. Una instalación es sociotécnica: el técnico, la ONT, la aplicación de agenda y la clienta son un solo sistema.
- Un **sistema adaptativo** (*adaptive system*) cambia sus reglas cuando cambia su entorno: cuando un competidor baja el precio, la empresa que sobrevive no sigue haciendo lo mismo.

*Diagrama: **Cinco tipos de sistema con un ejemplo de Fibra Ejemplo.** Técnico (la red óptica), social (una cuadrilla o una cola de atención), económico (el MRR de US$4,20 millones), sociotécnico (una instalación: técnico, ONT, agenda y cliente) y adaptativo (el sistema que ajusta sus reglas cuando la competencia cambia el precio). Debajo, la conclusión: un telco es todos a la vez, y por eso ninguna disciplina sola lo describe.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/05-que-es-un-sistema.html#05-diagrama-3))

La consecuencia práctica es que **un telco es los cinco a la vez**. Instalar la casa de Carmen Díaz es técnico (fibra y ONT), social (Jorge y la clienta), económico (cuesta unos US$139 por alta: US$250.000 de instalaciones al mes entre 1.800 altas) y adaptativo (si cambia la restricción, cambia el plan). Quien diseña solo la parte técnica descubre que no funciona porque nadie la usa; quien diseña solo la parte social descubre que no alcanza la capacidad. Por eso este caso describe cada sistema con personas, datos, tecnología y dinero a la vez.

## Sistemas dentro de sistemas: la retención dentro del crecimiento, el crecimiento dentro de la rentabilidad

Un sistema casi siempre es parte de otro mayor y contiene otros menores. La retención (I02) está dentro del **crecimiento de ingresos** (S02), porque cada baja evitada son ingresos que no se pierden. El crecimiento está dentro de la **rentabilidad operativa** (S01), porque el EBITDA es ingresos reconocidos menos gastos operativos. Hoy, en diciembre de 2026, ese EBITDA es de **US$1,352 millones** al mes, un margen del 37,0 %: **US$3,652 millones** de ingreso reconocido (sin impuesto) menos **US$2,30 millones** de gasto operativo.

Y la retención contiene a su vez intervenciones, cada una un pequeño sistema con su disparador, su responsable y su medición. Esa repetición del mismo patrón a distintos tamaños se llama **estructura fractal** en el modelo del caso: en cada nivel hay resultado, dueño, causas, recursos, decisiones, observación y aprendizaje.

*Diagrama: **Cuatro sistemas anidados.** De afuera hacia adentro: S01 Rentabilidad Operativa (EBITDA de US$1,352 millones al mes), S02 Crecimiento de Ingresos (MRR de US$4,20 millones, meta de más 5 % al mes), I02 Retención de Clientes (churn de 1,5 %, meta de menos de 0,5 %) y una intervención de I02: la lista semanal de clientes con tres o más fallas, el diagnóstico de G01 en 4 horas hábiles y el aviso o la visita. Cada nivel tiene el mismo patrón y el de adentro se mueve para que se mueva el de afuera.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/05-que-es-un-sistema.html#05-diagrama-4))

Hay una trampa en este anidamiento, que el capítulo 14 resuelve a fondo: **las partes no se suman sin cuidado**. Si I02 evita 1.050 bajas, eso protege ingresos; pero si I05 sube precios en el mismo mes, parte del efecto sobre el MRR es de uno y parte del otro, y el mismo dólar no puede contarse dos veces. Un sistema dentro de otro aporta a su resultado, no lo reemplaza. Por eso el mapa de 35 sistemas es un mapa de dependencias y no una suma (vuelve en el capítulo 11).

> **En Fibra Ejemplo.** Una semana de enero de 2027, en Fibra Ejemplo, vista como anidamiento. El lunes, Alberto Lugo fija la meta de churn. El martes, Alicia Ferrán, gerente de gestión de resultados (D02, un rol nuevo), la convierte en un contrato para I02 y le pone nombre a la dueña: **Renata Silva**, líder de retención. El miércoles, Renata pide a Víctor Montoya, gerente de operaciones de red, el diagnóstico de fallas en cuatro horas. El jueves, Lorenzo Gil, jefe de datos, entrega la primera lista. Nadie cambió de jefe ese día. Lo que apareció fue una cadena de compromisos entre sistemas, cada uno con su nivel, que lleva la meta del director general hasta una llamada a un cliente de Las Acacias. La historia es ficticia; la estructura es la que describe el capítulo.

## Las propiedades deseadas: coherencia, observabilidad, controlabilidad, resiliencia, adaptabilidad, aprendizaje y eficiencia

No todos los sistemas están igual de bien hechos. El caso les pide siete propiedades, cada una con una prueba que se puede contestar con un sí o un no. Son una propuesta de este caso, tomada en gran parte de la ingeniería y la cibernética, y cada sistema del mapa se evalúa contra ellas.

1. **Coherencia** (*coherence*): las metas de las partes empujan hacia el mismo resultado. Prueba: si ventas cumple su meta, ¿mejora o empeora el churn? Hoy puede empeorar.
2. **Observabilidad** (*observability*): el estado del resultado puede conocerse mientras ocurre, no solo después. Prueba: ¿se sabe el 15 del mes cuántas bajas lleva I02, o recién el día 8 hábil del mes siguiente? El cierre conciliado llega el **día 8 hábil**, pero las alertas son diarias.
3. **Controlabilidad** (*controllability*): existen palancas cuyo efecto sobre el resultado está comprobado. Prueba: ¿qué intervención baja las bajas por fallas, y cuánto? La del piloto de retención de febrero a mayo de 2027 lo demostró con un **grupo de control** (*control group*: clientes parecidos a los tratados que se dejan sin tratar para comparar).
4. **Resiliencia** (*resilience*): el resultado aguanta que se caiga una pieza. Prueba: si Carlos Medina se enferma una semana, ¿quién diagnostica?
5. **Adaptabilidad** (*adaptability*): el sistema cambia sus reglas cuando cambia el entorno. Prueba: ¿qué pasa con la oferta de retención si un competidor baja su plan de 500 megas?
6. **Aprendizaje** (*learning*): lo que se descubre cambia el procedimiento. Prueba: la última lección aprendida, ¿modificó un guion, un umbral o un contrato?
7. **Eficiencia** (*efficiency*): se logra el resultado con el menor costo que no rompe el servicio. Prueba: el costo de cada intervención comparado con lo que vale un cliente (US$42 al mes).

*Diagrama: **Siete propiedades y su pregunta.** Cada tarjeta trae una propiedad (coherencia, observabilidad, controlabilidad, resiliencia, adaptabilidad, aprendizaje y eficiencia) con la pregunta que la comprueba en Fibra Ejemplo. La última tarjeta recuerda que las propiedades se diseñan y se prueban: un sistema no es resiliente porque su documento lo diga.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/05-que-es-un-sistema.html#05-diagrama-5))

Dos de ellas se tensan entre sí, y reconocerlo es parte del diseño. La **eficiencia** pide gastar lo menos posible; la **resiliencia** pide tener un segundo enlace, un suplente, un repuesto en bodega. Un sistema que optimiza la eficiencia sin límite pierde resiliencia y se cae al primer golpe (el corte de fibra del mismo ducto es el ejemplo clásico). La forma de resolverlo no es una regla única: es dejar **límites** (*guardrails*) escritos para que ninguna propiedad se sacrifique sin que alguien lo decida y lo registre.

> **En la práctica.** Un sistema, para existir en la organización, necesita estar **escrito en un lugar donde se lea y se consulte**. En el caso, ese lugar es un **registro de sistemas** que lleva la ficha de cada uno (capítulos 9 y 55). Sus datos no se inventan: vienen del **BSS** (*Business Support Systems*, sistemas de soporte del negocio: clientes, altas y bajas), del **CRM** (*Customer Relationship Management*, gestión de la relación con clientes: motivos y contactos), del **NMS** (*Network Management System*, sistema de gestión de red: alarmas y calidad de la red), del **ERP** (*Enterprise Resource Planning*, planificación de recursos empresariales: costos) y de la plataforma de datos, y se muestran en una herramienta de BI (*Business Intelligence*, inteligencia de negocios) o de observabilidad. A diciembre de 2026, y solo como ejemplos del mercado, los tableros suelen hacerse con Power BI, Metabase o Grafana, y los catálogos de «cosas con dueño» con Backstage. Los «sistemas» de software que aparecen ahí (BSS, CRM) son herramientas; los sistemas de este caso son otra cosa, y el capítulo 6 muestra la diferencia. El software del operador se explica a fondo en [«Arquitectura de los sistemas de un telco»](https://aaramirez.github.io/arquitectura-de-sistemas-telco/).

La idea clave: **Un sistema es lo que producen sus partes juntas; por eso se diseña por sus relaciones.**

### Pruébate

- **¿Por qué ventas, instalaciones, red, atención, cobranza y datos pueden cumplir cada una su meta y el churn seguir en 1,5 %?**
  Respuesta: Porque el churn es un resultado emergente: sale de las relaciones entre las seis áreas (capacidad publicada, lista de fallas, casos de mora), y ninguna de ellas lo tiene como meta ni lo produce sola.
- **¿Cuáles son las nueve partes de la anatomía de un sistema?**
  Respuesta: Propósito, elementos, interconexiones, entradas, transformación, salidas, límites, entorno y retroalimentación.
- **En la práctica de la terminal quitaste la flecha de «cliente» a «medir bajas». ¿Qué parte de la anatomía faltó y qué le pasó al sistema?**
  Respuesta: Faltó la retroalimentación. El sistema siguió detectando, decidiendo e interviniendo, pero dejó de corregirse porque el resultado ya no volvía a la entrada.
- **¿Por qué un telco es técnico, social, económico y adaptativo a la vez? Da el ejemplo de una instalación.**
  Respuesta: Porque una instalación usa fibra y ONT (técnico), involucra a un técnico y a una clienta (social), cuesta unos US$139 por alta (económico) y cambia sus reglas si la restricción de capacidad se mueve (adaptativo).
- **¿Qué es la estructura fractal y por qué importa al anidar I02 dentro de S02 y S01?**
  Respuesta: Es que el mismo patrón (resultado, dueño, causas, recursos, decisiones, observación y aprendizaje) se repite en cada nivel. Importa porque cada nivel se mueve por el de adentro, pero sus aportes no se suman sin cuidado: un mismo dólar no puede contarse en dos sistemas.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es el estado estacionario (*steady state*) de un sistema abierto según Bertalanffy y qué intercambia con su entorno?
   Pista: busca «open system Bertalanffy steady state».
2. ¿Qué es un bucle de refuerzo y uno de equilibrio en la dinámica de sistemas?
   Pista: busca «reinforcing and balancing feedback loops».
3. ¿Qué es la entropía en un sistema cerrado y por qué un sistema abierto puede resistirla?
   Pista: busca «entropy closed system second law».
4. ¿Qué es un sistema complejo adaptativo y en qué se diferencia de uno solo complicado?
   Pista: busca «complex adaptive systems vs complicated systems».
5. ¿Qué es el método de extracción de frente largo (*longwall*) en una mina de carbón y qué lo hace distinto del trabajo en pequeños grupos?
   Pista: busca «longwall mining method».

### Para saber más

- [Teoría de sistemas: tabla de contenido](https://aaramirez.github.io/teoria-de-sistemas/temario.html) · curso de la biblioteca
- [Teoría general de sistemas (Wikipedia)](https://en.wikipedia.org/wiki/General_systems_theory) · artículo
- [Cibernética (Wikipedia)](https://en.wikipedia.org/wiki/Cybernetics) · artículo
- [Sistema sociotécnico (Wikipedia)](https://en.wikipedia.org/wiki/Sociotechnical_system) · artículo
