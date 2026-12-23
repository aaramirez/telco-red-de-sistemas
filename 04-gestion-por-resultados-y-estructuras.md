---
titulo: "De la gestión por objetivos a los equipos por flujo de valor: Drucker, Hoshin Kanri, Lean, Goldratt y Team Topologies"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 04 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/04-gestion-por-resultados-y-estructuras.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# De la gestión por objetivos a los equipos por flujo de valor: Drucker, Hoshin Kanri, Lean, Goldratt y Team Topologies

*El lunes 15 de febrero de 2027, Wilmer Acosta, gerente de campo de Fibra Ejemplo, pone un número delante de Ciro Bermúdez, el gerente comercial: 1.800. Es lo que sus cuadrillas pueden instalar al mes. La meta de la dirección, en cambio, necesita 3.000 altas. Entre los dos números hay 1.200 altas y US$50.400 de ingreso mensual que ninguna campaña puede cerrar. Este capítulo recorre la línea de pensamiento que explica por qué esa conversación es la correcta: la gestión por objetivos de Drucker, el despliegue de Hoshin Kanri, el flujo de valor del Lean, la restricción de Goldratt y los equipos de Team Topologies. Cierra con el modelo de este caso, que es una síntesis de todos ellos, y con una confusión de siglas que conviene aclarar de una vez. Harás dos laboratorios y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/04-gestion-por-resultados-y-estructuras.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

Una advertencia: **Fibra Ejemplo es ficticia y todo lo que ocurre en 2027 es una historia inventada para enseñar.** En el capítulo anterior vimos la empresa como organismo con cinco funciones. En este viene la otra mitad de la historia, la que cuenta cómo se aprendió a gestionar **resultados** y no solo actividades. No es una escuela: son seis ideas que se fueron construyendo en el siglo XX y principios del XXI, en fábricas, hospitales, oficinas y equipos de software, y que este caso junta en una propuesta. Cada sección presenta una, con su fecha y su obra, y la aterriza en una decisión concreta de Fibra Ejemplo.

## Peter Drucker y la gestión por objetivos

Imagina que contratas a una taxista y, en lugar de decirle por qué calles ir, le dices adónde vas y cuánto puedes pagar. Ella decide la ruta; tú te enteras si llegaste. Ese es el espíritu de la **gestión por objetivos** (*management by objectives*, MBO). La popularizó **Peter Drucker** (1909-2005) en *The Practice of Management* (1954), donde propone que cada gerente acuerde sus objetivos con su superior y se controle a sí mismo contra ellos, en lugar de que alguien lo vigile actividad por actividad ([resumen en Wikipedia](https://en.wikipedia.org/wiki/Management_by_objectives)). Detrás hay una crítica a la administración por funciones de la que habla el [capítulo 1](https://aaramirez.github.io/telco-red-de-sistemas/01-del-organigrama-al-resultado.html): Taylor y Fayol repartían tareas; Drucker pide repartir **resultados**.

Dos ideas de Drucker siguen vigentes. La primera es el **autocontrol**: quien responde de un resultado debe tener la información para saber cómo va, sin esperar al informe del jefe. La segunda es que los objetivos de cada área deben derivarse de los de la empresa, y no ser una lista de lo que a cada área le gustaría lograr. Los **OKR** (*Objectives and Key Results*), tan usados hoy en empresas de tecnología, descienden de esta línea; se estudian a fondo en [«Definir objetivos»](https://aaramirez.github.io/definicion-de-objetivos/06-okr.html).

La gestión por objetivos también falló, y por razones que este caso toma en serio. Cuando los objetivos se vuelven metas de volumen (cuántas llamadas, cuántas ventas) y se premian por sí mismos, las personas optimizan la cifra y no el resultado; es la ley de Goodhart, vista en el [capítulo 1](https://aaramirez.github.io/telco-red-de-sistemas/01-del-organigrama-al-resultado.html). Y los objetivos de cada área, sumados, no hacen un objetivo de empresa: es lo que cuenta el capítulo 1 con ventas, instalaciones y atención.

En **Fibra Ejemplo**, la dirección fija el lunes 4 de enero de 2027 tres metas: **churn** (tasa de bajas) mensual estrictamente menor al 0,5 %, ingresos que crezcan un 5 % al mes y un EBITDA (*Earnings Before Interest, Taxes, Depreciation and Amortization*, resultado antes de intereses, impuestos, depreciación y amortización) que se pueda explicar línea por línea. La diferencia con un objetivo de la vieja escuela es que cada meta se convierte en un **contrato de resultados** (*outcome contract*) con un **dueño del resultado** (*outcome owner*) que es una persona, límites y una forma de comprobar el logro. Los contratos se explican en el curso de gestión por resultados con inteligencia artificial (IA, *artificial intelligence*), [«Gestión por resultados con IA»](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html), y en el [capítulo 9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html) de este caso.

## Hoshin Kanri: desplegar pocos resultados en toda la empresa

**Hoshin Kanri** es un método japonés de gestión que se desarrolló en el Japón de la posguerra (desde los años cincuenta y sesenta) en empresas manufactureras como Toyota ([Wikipedia](https://en.wikipedia.org/wiki/Hoshin_Kanri)). «Hoshin» se traduce a menudo como «brújula» o «dirección», y «kanri» como «gestión»: la gestión de la brújula. Se llama también **despliegue de políticas** (*policy deployment*). Su regla de oro es la selectividad: pocas metas por año, las que realmente importan, que se **despliegan** hacia abajo, hasta que cada nivel tiene claro qué parte del resultado le toca.

Dos rasgos lo hacen distinto de una cascada de órdenes. El primero es el **retorno** (en inglés *catchball*, «tira y afloja»): cada meta baja como propuesta, el nivel inferior responde con lo que puede comprometer y con lo que le falta para lograrlo, y se negocia hasta cerrar. El segundo es el ciclo **planificar, hacer, verificar y actuar** (PDCA, *Plan, Do, Check, Act*), aplicado todos los años y revisado cada mes. Una herramienta típica es la matriz X, una hoja que cruza metas, iniciativas, indicadores y responsables.

*Diagrama: **Despliegue con retorno en Fibra Ejemplo.** Arriba, las tres metas de la dirección del 4 de enero de 2027. En medio, el sistema que lleva cada meta: I02 Retención (Renata Silva), S02 Crecimiento de Ingresos (Ciro Bermúdez) y S01 Rentabilidad Operativa (Amalia Cortés). Abajo, lo que cada una pide a su sistema: metas por causa (suman 450 bajas), el puente de +US$210.000 y las nueve líneas del OPEX (*operating expenditure*, gasto operativo) de US$2,30 millones al mes. Las flechas continuas bajan; las punteadas devuelven lo que cada dueño puede comprometer.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/04-gestion-por-resultados-y-estructuras.html#04-diagrama-1))

La cuenta de la primera columna ilustra la selectividad: la meta interna del 0,45 % con 100.000 clientes son 450 bajas al mes, repartidas por causa en 90 (fallas), 100 (precio), 60 (atención), 90 (mora), 80 (mudanza) y 30 (otras): 90 + 100 + 60 + 90 + 80 + 30 = 450. La dirección no dijo «reduzcan el churn»; dijo cuánto y por qué causa. Y el retorno ocurrió: al recibir la meta de ingresos de +5 % al mes, Ciro Bermúdez respondió que la definición (¿**MRR**, *Monthly Recurring Revenue*, ingreso recurrente mensual, o ingreso reconocido?) estaba sin resolver y que su embudo necesitaba más capacidad de instalación. Esa respuesta es el *catchball*: devolver con datos lo que se puede comprometer. Quedó registrada como una decisión pendiente (`DEC-D01-001`).

## Lean: el flujo de valor de punta a punta

El **Lean** nace en el sistema de producción de Toyota (Taiichi Ohno y sus colegas, desde los años cincuenta) y llegó al público occidental con *The Machine That Changed the World* (1990), de James Womack, Daniel Jones y Daniel Roos, y con *Lean Thinking* (1996), de Womack y Jones. Este último resume la idea en cinco principios: definir el **valor** desde el punto de vista del cliente, identificar el **flujo de valor** (*value stream*), hacer que fluya sin interrupciones, dejar que el cliente «tire» (*pull*) de lo que se produce y perseguir la perfección con mejora continua ([Wikipedia](https://en.wikipedia.org/wiki/Lean_manufacturing)).

La herramienta central es el **mapa del flujo de valor** (*value stream mapping*): se dibuja cada paso desde que el cliente pide algo hasta que lo recibe, con el tiempo de trabajo real y el tiempo de espera entre pasos ([Lean Enterprise Institute](https://www.lean.org/lexicon-terms/value-stream-mapping/)). Casi siempre revela lo mismo: el trabajo ocupa una fracción mínima del plazo; el resto es espera.

En Fibra Ejemplo hay un flujo de valor evidente, el **alta**, que atraviesa comercial, factibilidad, despacho, campo, activación y facturación. Tomemos el alta de Carmen Díaz en Las Acacias. Contrata por la web el miércoles a las 20:04, el pedido se acepta a las 20:05, el jueves llama para confirmar la visita, el viernes llega el técnico en una ventana de 9 a 12 y el servicio queda activo a las 11:05. El plazo total es de 39 horas y 1 minuto. Si el técnico empezó a las 9:00, la visita ocupó a lo sumo 2 horas y 5 minutos; el resto, **36 horas y 56 minutos, el 94,7 %**, fue espera entre pasos.

*Diagrama: **El flujo de valor del alta de Carmen.** Cinco pasos desde que contrata el miércoles a las 20:04 hasta que el servicio queda activo el viernes a las 11:05. Debajo, la barra del plazo total (39 h 1 min): 36 h 56 min de espera (en coral) y como máximo 2 h 5 min de visita (en verde). La lección de Lean es que mejorar el trabajo de cada paso importa menos que reducir las colas entre pasos.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/04-gestion-por-resultados-y-estructuras.html#04-diagrama-2))

Un matiz importante: Lean mejora el flujo, pero no dice cuál paso mejorar primero. Esa pregunta la contesta Goldratt, en la sección siguiente. Y el flujo de valor de un operador tiene una peculiaridad: **cruza varios departamentos**. Es el mismo argumento del [capítulo 1](https://aaramirez.github.io/telco-red-de-sistemas/01-del-organigrama-al-resultado.html): el alta no es de nadie en particular, y por eso se la deja a la suma de las metas de área.

> **En Fibra Ejemplo.** Un operador FTTH (fibra hasta el hogar) de la región dibujó el mapa del flujo de valor de sus altas con representantes de comercial, campo, activación y facturación en una misma sala. Lo sorprendente fue la cantidad de tiempo de espera entre pasos, sobre todo la de pedidos aceptados que no encontraban hueco en la agenda de visitas. Nadie había visto el plazo completo porque cada área medía solo su tramo. La primera mejora no fue instalar más rápido, sino publicar cada semana la capacidad disponible para que ventas dejara de prometer fechas imposibles.

## Eliyahu Goldratt y la teoría de restricciones: el cuello de botella manda

En 1984, el físico israelí **Eliyahu M. Goldratt** publicó *La meta* (*The Goal*), una novela en la que un gerente de planta, Alex Rogo, tiene noventa días para salvarla del cierre. Descubre que el rendimiento de toda la fábrica lo fija un solo paso, el más lento, y que mejorar cualquier otro no cambia el total ([Wikipedia](https://en.wikipedia.org/wiki/The_Goal_%28novel%29)). De ahí salió la **teoría de restricciones** (*theory of constraints*): en cualquier sistema hay muy pocas restricciones que limitan lo que se logra ([Wikipedia](https://en.wikipedia.org/wiki/Theory_of_constraints)). Su método tiene **cinco pasos de enfoque**:

1. **Identificar** la restricción.
2. **Explotarla**: hacer que no pare y no desperdicie nada.
3. **Subordinar** todo lo demás a lo que la restricción puede procesar.
4. **Elevarla**: aumentar su capacidad, con inversión si hace falta.
5. **Repetir**: cuando deja de ser la restricción, aparece otra, y no hay que dejar que la inercia se instale.

Fíjate en el tercer paso, el más difícil de aceptar. Significa que a veces **lo correcto es que un área no use toda su capacidad**, porque producir más de lo que la restricción puede procesar solo acumula inventario. Un área que cumple su meta de volumen a costa del total parece eficiente y empeora el resultado.

Volvamos a la conversación del 15 de febrero. El embudo que lleva a la meta de la dirección tiene esta cuenta: 15.000 prospectos calificados al mes × 25 % de conversión = 3.750 ventas; con una activación del 80 %, son **3.000 altas**. La capacidad de instalación es de **1.800 al mes**: faltan 3.000 − 1.800 = **1.200 altas**. Cada una es un cliente con un **ARPU** (*Average Revenue Per User*, ingreso promedio por cliente) de US$42, así que el MRR comprometido que ventas no puede cerrar es 1.200 × US$42 = **US$50.400**. Se ve en el [capítulo 15](https://aaramirez.github.io/telco-red-de-sistemas/15-las-metas-de-la-direccion.html). Gastar más en publicidad no mueve la cifra; mover la instalación, sí.

*Diagrama: **Los cinco pasos de Goldratt en el alta de Fibra Ejemplo.** Identificar (la instalación, 1.800 altas al mes), explotar (que no se detenga: agenda llena, cero visitas perdidas), subordinar (ventas y marketing siguen la capacidad que G03 publica cada lunes), elevar (más cuadrillas, turnos y productividad) y repetir. Abajo, la cuenta de la brecha: 15.000 × 25 % × 80 % = 3.000 altas; 3.000 − 1.800 = 1.200; 1.200 × US$42 = US$50.400 de MRR.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/04-gestion-por-resultados-y-estructuras.html#04-diagrama-3))

La propuesta del caso baja esto a una regla simple: el sistema **I01 Adquisición de Clientes** (Mariana Lozano) no promete altas que **G03 Instalaciones** (Wilmer Acosta) no puede dar. Lo formaliza un **contrato de interfaz** (*interface contract*), el `CI-R016`: G03 publica cada lunes, por central, la capacidad de instalación de las cuatro semanas siguientes. Subordinar es eso: I01 planifica campañas contra esa capacidad.

> **Laboratorio interactivo: La restricción**
>
> Mueve la capacidad de cada paso del alta (captar y vender, factibilidad y agenda, instalar, activar y verificar) y mira cuántas altas se logran al mes. Prueba subir cualquier paso menos la instalación; luego sube solo la instalación. Carga «Meta de ventas sin tocar instalación» para ver la brecha de 1.200 altas y US$50.400.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/04-gestion-por-resultados-y-estructuras.html#04-lab-1

### Práctica (en la terminal): Encontrar la restricción de una cadena con Python de la biblioteca estándar

Vas a calcular cuántas altas al mes salen de una cadena de cuatro pasos, cuál es la restricción y qué pasa si mejoras cada paso. Solo necesitas Python 3 (sin `pip`). Guarda este script como `restriccion.py`:

```
ARPU = 42  # US$ por cliente al mes, con impuesto (ilustrativo, Fibra Ejemplo es ficticia)
META = 3000  # altas al mes de la meta de la dirección

pasos = {
    "Captar y vender": 3000,
    "Factibilidad y agenda": 3000,
    "Instalar": 1800,
    "Activar y verificar": 3000,
}

def altas(cadena):
    return min(cadena.values())

def informe(titulo, cadena):
    n = altas(cadena)
    cuello = min(cadena, key=cadena.get)
    brecha = META - n
    print(f"{titulo}: {n} altas al mes, restricción: {cuello}")
    print(f"  brecha contra la meta: {brecha} altas = US${brecha * ARPU:,} de MRR".replace(",", "."))

informe("Cadena actual", pasos)

print()
print("¿Qué pasa si mejoras un paso en 600 altas al mes?")
for nombre in pasos:
    mejor = dict(pasos)
    mejor[nombre] += 600
    cambio = altas(mejor) - altas(pasos)
    print(f"  +600 en «{nombre}»: el total cambia en {cambio} altas")

print()
informe("Con la instalación a 2.400", {**pasos, "Instalar": 2400})
informe("Con la instalación a 3.000", {**pasos, "Instalar": 3000})
```

```
# Windows
python restriccion.py

# macOS y Linux
python3 restriccion.py
```

1. La cadena actual da 1.800 altas, restricción «Instalar», y una brecha de 1.200 altas = US$50.400.
2. Mejorar cualquier paso menos «Instalar» cambia el total en 0 altas; mejorar «Instalar» en 600 lo sube en 600.
3. Con la instalación a 2.400, la brecha baja a 600 altas (US$25.200); a 3.000, la brecha es 0 y el programa señala «Captar y vender», el primero de cuatro pasos empatados.
4. Cambia los números de `pasos` por los de tu propia cadena.

**Qué observar:** la función `altas` es solo un `min`: lo que sale de una cadena en serie lo fija el paso más lento. De ahí el consejo de Goldratt de gastar la mejora en un solo lugar. Observa también que con la instalación a 3.000 ya no hay una restricción clara (los cuatro pasos están empatados y `min` solo devuelve el primero): es el momento de «repetir» el ciclo y buscar la siguiente.

## Matthew Skelton y Manuel Pais: Team Topologies y los equipos de flujo, de plataforma y habilitadores

En 1968 el programador Melvin Conway observó que las organizaciones que diseñan sistemas producen diseños que copian su propia estructura de comunicación: la **ley de Conway** ([Wikipedia](https://en.wikipedia.org/wiki/Conway%27s_law)). **Matthew Skelton** y **Manuel Pais** tomaron esa idea en serio y escribieron *Team Topologies* (2019, IT Revolution): si la estructura de los equipos determina el diseño, conviene diseñar los equipos a propósito ([teamtopologies.com](https://teamtopologies.com/)). Proponen cuatro tipos de equipo:

- **Equipo alineado al flujo** (*stream-aligned team*): entrega de punta a punta un flujo de trabajo del negocio, con la mayor autonomía posible.
- **Equipo de plataforma** (*platform team*): ofrece servicios internos para que los demás no tengan que reinventarlos.
- **Equipo habilitador** (*enabling team*): ayuda a otros a adquirir una capacidad que les falta.
- **Equipo de subsistema complicado** (*complicated-subsystem team*): reúne especialistas en una pieza difícil.

Y tres **modos de interacción**: colaboración (trabajar juntos un tiempo), servicio (uno ofrece, el otro consume) y facilitación (uno ayuda al otro a mejorar). Son cuatro tipos, tres modos y un principio: reducir la carga cognitiva de cada equipo.

El caso toma de Skelton y Pais la imagen del **equipo alineado al flujo** y la de la plataforma. El núcleo de retención de I02, con Renata Silva y sus analistas, es un equipo así: entrega el resultado de retener, de punta a punta, y consume servicios de otros (la plataforma de datos y de agentes de T09, el diagnóstico de red de G01). Los profesionales de cada oficio (red, datos, atención) siguen perteneciendo a una **comunidad profesional** (*community of practice*; en el modelo de Spotify se llaman *chapters*), que cuida el estándar del oficio, mientras contribuyen a uno o varios sistemas. Esa doble estructura se estudia en el [capítulo 8](https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html).

*Diagrama: **Los cuatro tipos de equipo de Team Topologies en Fibra Ejemplo.** Al centro, el equipo alineado al flujo (el núcleo de retención de I02). A la izquierda, la plataforma de datos, agentes y registro de sistemas, que se consume como servicio. Arriba, el equipo habilitador que enseña y facilita. A la derecha, el subsistema complicado (planta óptica y equipos de central), con el que se colabora. Abajo, una aclaración: un sistema orientado a resultados no es un equipo, y su núcleo puede ser uno alineado al flujo.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/04-gestion-por-resultados-y-estructuras.html#04-diagrama-4))

Una advertencia de honestidad: Team Topologies habla de **equipos**, no de sistemas orientados a resultados. Un sistema de este caso tiene resultado, dueño, ciclo cerrado e interfaces; un equipo es una de las formas de organizar a las personas que lo hacen funcionar. Que sus ideas encajen no los vuelve lo mismo.

## La gestión basada en resultados de los organismos de desarrollo y la gestión de beneficios

La idea de gestionar por resultados nació también fuera de las empresas. Las agencias de cooperación y las Naciones Unidas desarrollaron, desde finales del siglo XX, la **gestión basada en resultados** (*results-based management*, RBM): organizar un programa alrededor de los cambios que se quieren lograr y no de las actividades que se realizan. Su manual para el sistema de las Naciones Unidas, de 2011, distingue entre **insumos, actividades, productos y resultados**, y entre los resultados a corto y largo plazo ([manual del Grupo de las Naciones Unidas para el Desarrollo, en la página de la Organización Internacional del Trabajo](https://www.ilo.org/resource/undg-results-based-management-handbook-2011)). Esa distinción es la que usa este caso cuando separa **actividad** (*activity*), **entregable** (*output*) y **resultado** (*outcome*).

Una tradición vecina es la **gestión de beneficios** (*benefits realisation management*), de la gestión de programas y proyectos: no basta entregar el proyecto, hay que demostrar que los beneficios prometidos aparecieron ([Wikipedia](https://en.wikipedia.org/wiki/Benefits_realisation_management)). La lección que toma el caso es la de la validación: un beneficio no se cuenta hasta que alguien distinto de quien lo reclama comprueba que se logró, y nunca dos veces. Ese punto se desarrolla en el [capítulo 12 de «Gestión por resultados con IA»](https://aaramirez.github.io/gestion-por-resultados/12-beneficios-comprobados.html) y vuelve en el capítulo 11 del caso.

## Un nombre que confunde: ESM como *Enterprise Service Management* (ITIL) y ESM como *Enterprise System Management* de este caso

Un aviso de siglas, porque este caso lleva la que más se presta a confusión. **ESM** significa, en el mundo de las tecnologías de la información, **gestión de servicios empresariales** (*Enterprise Service Management*): usar las prácticas de gestión de servicios de TI (el **ITSM**, *IT Service Management*, y su marco de referencia **ITIL**, nacido en el Reino Unido en los años ochenta) para otras áreas, como recursos humanos, jurídica, instalaciones o compras ([Wikipedia: ESM](https://en.wikipedia.org/wiki/Enterprise_service_management), [ITIL](https://en.wikipedia.org/wiki/ITIL)). Es lo que hacen, como ejemplos del mercado a diciembre de 2026, plataformas como ServiceNow o Jira Service Management: un portal donde un empleado pide una vacación, una laptop o un contrato, y un flujo de trabajo lo atiende con un plazo.

En este caso, **ESM** significa **gestión de sistemas empresariales** (*ESM, Enterprise System Management*): una propuesta para diseñar y gobernar la empresa como una red de sistemas orientados a resultados. Comparten la sigla y una idea de «gestión», nada más.

|  | ESM de servicios (ITIL) | ESM de sistemas (este caso) |
|---|---|---|
| Qué gestiona | Peticiones, incidentes y cambios | Resultados, sistemas y sus relaciones |
| Unidad de trabajo | El ticket | El sistema con su contrato de resultados |
| Pregunta típica | ¿Se atendió a tiempo? | ¿Se logró el resultado y por qué? |
| Quién lo usa | Áreas de soporte y de servicio | Dirección, dueños de sistema, equipos y agentes |
| Se parecen en | Flujos, plazos, registro de lo que pasa | Flujos, plazos, registro de lo que pasa |

Pueden convivir: el registro de sistemas del caso podría leer datos de un sistema de tickets, y un sistema de este caso podría usar el ITSM para atender sus solicitudes. Pero no son lo mismo, y a lo largo del curso «ESM» es siempre el segundo.

## Qué es propio de este modelo y qué toma de cada escuela

El modelo de este caso es una **síntesis**, no una escuela nueva ni la aplicación fiel de una sola. Una síntesis honesta dice qué trae de cada lado:

| Escuela | Qué toma el modelo | Dónde se ve |
|---|---|---|
| Cibernética (Wiener, Ashby) y dinámica de sistemas (Forrester) | El **ciclo cerrado** (*closed loop*) de medir, decidir, intervenir y aprender, con demoras | Capítulos 2 y 7 |
| Beer | Autonomía acotada, sistemas dentro de sistemas, las cinco funciones | Capítulo 3, D01 a D05 |
| Trist y Emery | Diseñar a la vez personas, agentes y herramientas | Capítulo 8 |
| Ackoff | Partir del resultado deseado y diseñar hacia atrás | Capítulos 7 y 14 |
| Drucker | Contrato de resultados con dueño y autocontrol | Capítulo 9 |
| Hoshin Kanri | Pocas metas, desplegadas y devueltas | Capítulos 14 y 15 |
| Lean | El flujo de valor de punta a punta | Capítulo 10 |
| Goldratt | La restricción manda | I01 y G03 |
| Team Topologies | Equipo alineado al flujo, plataforma, comunidad profesional | Capítulos 8 y 55 |

Lo que **es propio de la propuesta**, y no de ninguna de ellas, es la forma concreta: **35 sistemas**, **77 relaciones**, una **ficha de arquitectura del sistema** (*FAS, System Architecture Sheet*) de 12 componentes con 13 documentos, un método de **8 etapas**, cuatro niveles de autonomía y **agentes de inteligencia artificial como roles** dentro de un sistema. Todo eso es una propuesta de este caso, no una norma ni un estándar: si otra empresa lo usa con 20 sistemas o con 50, no se rompe nada. Lo que no se negocia es la lógica: resultado, dueño, causa, ciclo cerrado e interfaces.

*Diagrama: **Qué toma el modelo de cada escuela.** A la izquierda, nueve nombres; a la derecha, la pieza del modelo que viene de cada uno. Azul: las ideas de sistemas (cibernética, Beer, Trist y Emery, Ackoff). Verde: las de gestión y estructura (Drucker, Hoshin Kanri, Lean, Goldratt y Team Topologies).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/04-gestion-por-resultados-y-estructuras.html#04-diagrama-5))

> **Laboratorio interactivo: Escuelas y piezas**
>
> Diez piezas del modelo de Fibra Ejemplo, cada una con una escuela de origen. Elige la que te parezca y mira cuántas aciertas. Si una falla, el laboratorio explica de dónde viene. «Respuestas del caso» muestra la correspondencia completa.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/04-gestion-por-resultados-y-estructuras.html#04-lab-2

La idea clave: **El modelo es una síntesis: toma la retroalimentación de la cibernética, el flujo del Lean, la restricción de Goldratt y la autonomía acotada de Beer.**

### Pruébate

- **¿Qué distingue la gestión por objetivos de Drucker de repartir tareas, como en Taylor y Fayol?**
  Respuesta: Que reparte resultados acordados y deja que cada responsable se controle a sí mismo contra ellos, en vez de supervisar actividad por actividad.
- **¿Qué es el retorno (*catchball*) de Hoshin Kanri y qué ejemplo hay en Fibra Ejemplo?**
  Respuesta: Es el ida y vuelta por el que cada nivel responde a una meta con lo que puede comprometer. Ciro Bermúdez devolvió la meta de ingresos con dos datos: la definición de MRR estaba sin cerrar y su embudo necesitaba más capacidad de instalación.
- **En el alta de Carmen, ¿qué parte de las 39 horas y 1 minuto fue espera y qué aprende Lean de eso?**
  Respuesta: 36 h 56 min (94,7 %). Que mejorar el trabajo dentro de cada paso importa menos que reducir las colas entre pasos.
- **Con un embudo de 3.000 altas y una capacidad de instalación de 1.800, ¿cuánto MRR queda sin cerrar?**
  Respuesta: 1.200 altas × US$42 = US$50.400 al mes. Es una brecha de capacidad, no de ventas.
- **¿En qué se diferencian los dos ESM?**
  Respuesta: El de servicios gestiona tickets y se apoya en ITIL; el de sistemas de este caso gestiona resultados y las relaciones entre sistemas. Comparten sigla, no objetivo.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es la ley de Goodhart y por qué hizo daño a la gestión por objetivos?
   Pista: busca «Goodhart's law Strathern».
2. ¿Qué son el tambor, el amortiguador y la cuerda (*drum-buffer-rope*) de la teoría de restricciones?
   Pista: busca «drum buffer rope Goldratt».
3. ¿Qué es la «carga cognitiva» de un equipo y cómo la usan Skelton y Pais para decidir qué se le encarga a cada uno?
   Pista: busca «Team Topologies cognitive load».
4. ¿Cómo se lee una matriz X con sus cuatro cuadrantes y qué marca cada celda cruzada?
   Pista: busca «hoshin kanri X-matrix».
5. ¿Cómo se arma una cadena de resultados (*results chain*) o marco lógico y qué indicador se le asigna a cada eslabón?
   Pista: busca «logical framework results chain indicators».

### Para saber más

- [Management by objectives (Wikipedia)](https://en.wikipedia.org/wiki/Management_by_objectives) · gestión por objetivos y Drucker
- [Hoshin Kanri (Wikipedia)](https://en.wikipedia.org/wiki/Hoshin_Kanri) · despliegue de políticas
- [Value stream mapping (Lean Enterprise Institute)](https://www.lean.org/lexicon-terms/value-stream-mapping/) · glosario
- [Theory of constraints (Wikipedia)](https://en.wikipedia.org/wiki/Theory_of_constraints) · los cinco pasos de enfoque
- [Team Topologies](https://teamtopologies.com/) · sitio de los autores
- [Gestión por resultados con IA: el contrato de resultados](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html) · curso
