---
titulo: "Del organigrama al resultado: por qué un telco que cumple todas sus metas de área puede perder clientes"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 01 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/01-del-organigrama-al-resultado.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# Del organigrama al resultado: por qué un telco que cumple todas sus metas de área puede perder clientes

*El lunes 4 de enero de 2027, Alberto Lugo, director general de Fibra Ejemplo, abre el cierre de diciembre: seis áreas, seis tableros en verde y 1.500 clientes que se fueron en el mes. Este capítulo cuenta de dónde viene la forma de organizar una empresa por áreas (Taylor, Fayol y Weber), qué hace bien, por qué falla cuando el resultado depende de varias áreas a la vez y cuál es la pregunta que abre el resto del caso. Harás dos laboratorios y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/01-del-organigrama-al-resultado.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

Es el lunes 4 de enero de 2027, a las ocho de la mañana. **Alberto Lugo**, director general de **Fibra Ejemplo**, abre el cierre de diciembre. Fibra Ejemplo es un operador de fibra hasta el hogar (FTTH, *Fiber To The Home*) **ficticio**, con unos 100.000 clientes en tres ciudades, y esta historia, que va de enero de 2027 a marzo de 2028, también lo es: todas sus cifras están inventadas para enseñar. Alberto repasa los tableros de las seis áreas y no encuentra un solo rojo. Comercial aceptó los 2.000 pedidos que tenía de meta. Instalaciones hizo sus 1.800 altas. La red estuvo disponible el 99,96 % del tiempo. Atención contestó cada llamada en 320 segundos de promedio, por debajo de su tope de 330. Finanzas cerró el gasto en US$2,30 millones, el tope que le habían dado. Tecnología mantuvo sus sistemas arriba el 99,6 % del tiempo.

Y sin embargo, en el mismo cierre hay otra línea: **1.500 clientes dieron de baja el servicio en diciembre**, el 1,5 % de la base. Esa tarde la dirección fija tres metas (*targets*) para el año, y la primera es que la tasa de bajas (*churn*) sea **estrictamente menor al 0,5 %** cada mes. Con 100.000 clientes, eso quiere decir **499 bajas como máximo**. Alberto mira los tableros otra vez y se hace la pregunta que da origen a este caso: si cada área cumplió, ¿quién es responsable de que se vayan 1.500 clientes?

Este caso de estudio (el primero de varios capítulos de antecedentes) muestra una forma de contestar esa pregunta que no consiste en pedirle más esfuerzo a cada área. Antes de proponerla hay que entender de dónde viene la forma de organizar que tenemos, por qué fue una buena idea y en qué momento deja de alcanzar. Una advertencia de entrada: lo que sigue en el caso es una **propuesta** de diseño, con un modelo de 35 sistemas, y no una norma; aquí solo contamos la historia que lo prepara.

## Taylor, Fayol y Weber: la división del trabajo, la jerarquía y el departamento como unidad

Imagina una cocina antes de los restaurantes modernos. Una persona compra, cocina, sirve y cobra. Cuando el negocio crece, esa persona no alcanza y alguien tiene que decidir quién hace qué. A principios del siglo XX, tres autores, cada uno por su lado, le dieron a esa decisión una forma que todavía usamos.

**Frederick W. Taylor** (ingeniero estadounidense) publicó en 1911 *Los principios de la administración científica* (*The Principles of Scientific Management*), que se puede leer completo en [Project Gutenberg](https://www.gutenberg.org/ebooks/6435). Su idea es que el trabajo se puede estudiar: se divide en tareas, se mide cuánto tarda cada una con un cronómetro y se busca la mejor forma de hacerla. Quien planea y quien ejecuta se separan, y cada obrero se concentra en una tarea. Esta es la **división del trabajo** llevada a método. Las críticas posteriores son conocidas (trata a las personas como piezas y mide lo que se ve), pero su efecto fue enorme: nació la idea de que una tarea se puede definir, medir y mejorar.

**Henri Fayol** (ingeniero de minas francés, director de una empresa minera y metalúrgica) publicó en 1916 *Administración industrial y general* (*Administration industrielle et générale*). Mientras Taylor miraba el taller, Fayol miraba la dirección. Dijo que administrar es **prever, organizar, mandar, coordinar y controlar**, y enunció principios, entre ellos la división del trabajo, la **unidad de mando** (cada persona recibe órdenes de un solo jefe) y la **cadena de mando**, la línea de jefes que baja de la cima hasta cada persona. Hay un resumen en la [página de Fayol de Wikipedia](https://en.wikipedia.org/wiki/Henri_Fayol).

**Max Weber** (sociólogo alemán) describió la **burocracia** como un tipo ideal de organización: cargos con competencias definidas, reglas escritas, autoridad en forma de jerarquía, expedientes y personas que ocupan el cargo por su preparación y no por su parentesco. Lo hizo en su obra *Economía y sociedad* (*Wirtschaft und Gesellschaft*), publicada en 1922, después de su muerte en 1920. Hoy «burocracia» suena a trámite; para Weber era un avance: reemplazaba el capricho del señor por la regla igual para todos. Puedes ver una síntesis en la [página de Burocracia de Wikipedia](https://en.wikipedia.org/wiki/Bureaucracy).

Las tres ideas se complementan. Taylor aporta la tarea medida; Fayol, el jefe único y las funciones de la dirección; Weber, el cargo con reglas. Su suma es una unidad práctica que todavía organiza casi todas las empresas: el **departamento**, un grupo de personas con un jefe, un presupuesto y una meta. Esa unidad tiene una virtud enorme: se puede mandar, se puede medir y se puede contratar para ella. Un siglo de empresas grandes se construyó así, y no fue un error.

*Diagrama: **Tres ideas, tres fechas, una unidad.** Arriba, de izquierda a derecha, el aporte de Taylor (1911: tareas medidas), de Fayol (1916: funciones de la dirección y un solo jefe) y de Weber (publicado en 1922: cargos con reglas y jerarquía). Las tres confluyen en el departamento, la unidad con jefe, presupuesto y meta. Abajo, lo que produce en Fibra Ejemplo: seis áreas.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/01-del-organigrama-al-resultado.html#01-diagrama-1))

## El telco funcional: comercial, operaciones, red, atención, finanzas y tecnología, cada una con su meta

Un operador de telecomunicaciones se organiza casi siempre así. La **organización funcional** agrupa a las personas por lo que saben hacer: quienes venden, quienes instalan, quienes operan la red, quienes atienden llamadas, quienes llevan las cuentas, quienes cuidan los sistemas. En Fibra Ejemplo, en diciembre de 2026, el organigrama tiene a Alberto arriba y cuatro direcciones debajo: **Comercial**, con Ciro Bermúdez (con Marketing, de Mariana Lozano, y Precios y producto, de Fabián Mora); **Operaciones**, con Osvaldo Reyes (con **Red**, de Víctor Montoya, **Campo**, de Wilmer Acosta, y **Atención**, de Lidia Paz); **Finanzas**, con Amalia Cortés (con Cobranza y tesorería, de Esther Campos); y **Tecnología**, con Fernando (con **Datos**, de Lorenzo Gil).

*Diagrama: **El organigrama de Fibra Ejemplo en diciembre de 2026.** El director general arriba, cuatro direcciones debajo y las jefaturas de cada una al final. Cada línea significa «le reporta a». Es una vista correcta y necesaria, y es el punto de partida del caso: el organigrama contesta quién depende jerárquicamente de quién.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/01-del-organigrama-al-resultado.html#01-diagrama-2))

Cada caja tiene una meta, y las metas están bien pensadas. Una **meta de área** es el número con el que se juzga a un departamento; sale del presupuesto y de lo que la dirección espera de él. Las de Fibra Ejemplo, en el cierre de diciembre:

| Área | Meta del mes | Lo logrado | ¿Cumple? |
|---|---|---|---|
| Comercial (Ciro Bermúdez) | 2.000 pedidos aceptados o más | 2.000 | Sí |
| Instalaciones (Wilmer Acosta) | 1.800 altas instaladas o más | 1.800 | Sí |
| Red (Víctor Montoya) | Disponibilidad de 99,95 % o más | 99,96 % | Sí |
| Atención (Lidia Paz) | Tiempo medio de atención (AHT, *Average Handle Time*) de 330 s o menos y 85 % de casos cerrados en el primer contacto | 320 s y 88 % | Sí |
| Finanzas (Amalia Cortés) | Gasto operativo (OPEX, *operating expenditure*) de US$2,30 millones o menos | US$2,30 millones | Sí |
| Tecnología (Fernando) | Disponibilidad de sistemas de 99,5 % o más | 99,6 % | Sí |

Los datos de este cuadro, salvo los pedidos, las altas y el OPEX, son supuestos del caso para ilustrar: ninguna cifra es de una empresa real. Nota algo importante: **cada meta tiene sentido**. Nadie quiere una red menos disponible ni una llamada más larga de lo necesario. Y nota algo más sutil: cada área responde por lo que controla. El gerente de Red no controla el precio; la jefa de Atención no controla cuántos cables se cortan. La estructura funcional hace que cada persona pueda ser responsable, y por eso funciona tan bien cuando el trabajo cabe dentro de un departamento.

Este diseño resuelve bien tres cosas. Da **especialización**: una cuadrilla que solo instala aprende a instalar mejor. Da **claridad**: todos saben a quién le reportan y qué se espera. Y da **control**: la dirección puede comparar cada área con su presupuesto. Los problemas aparecen cuando lo que importa a la empresa no cabe en un departamento.

## Cuando cada área gana y la empresa pierde: ventas que instalaciones no puede instalar, atención que cierra casos sin resolverlos

Vuelve a mirar la tabla. Hay dos filas que juntas esconden el problema: Comercial acepta 2.000 pedidos y Campo instala 1.800 altas. ¿Por qué 1.800 y no 2.000? Porque de los 2.000 pedidos un 10 % se cae antes de la instalación (el cliente no estaba en casa, la factibilidad falló, cambió de opinión): ese porcentaje se llama **fallout** (caída de pedidos entre la venta y la activación). Y porque la capacidad de instalación es de **1.800 al mes**. Hoy cuadra por casualidad: los pedidos que sobreviven (1.800) son justo los que Campo puede instalar. El sistema está en equilibrio sobre una cuerda.

Ahora piensa en lo que va a pasar el 4 de enero. La dirección fija como meta que los ingresos suban un 5 % al mes. Comercial, que es sensata, hace la cuenta de lo que le toca: para sumar US$126.000 de ingreso mensual recurrente nuevo (**MRR** (*Monthly Recurring Revenue*, ingreso recurrente mensual)) necesita 3.000 altas nuevas al mes, a US$42 cada una. Con una conversión de 25 % de prospectos a ventas y de 80 % de ventas a activaciones, eso son **15.000 prospectos calificados**: 15.000 × 25 % = 3.750 ventas, y 3.750 × 80 % = 3.000 altas. Comercial puede hacer todo eso. El problema está en el otro lado: con capacidad de 1.800, **faltan 1.200 altas, que son 1.200 × US$42 = US$50.400 de MRR comprometido** que nadie va a poder activar.

*Diagrama: **El embudo a meta contra la capacidad de instalación.** De izquierda a derecha: 15.000 prospectos calificados, 3.750 ventas (25 %), 3.000 altas que pediría la meta (80 %) y, enfrente, la capacidad de instalación de 1.800 altas al mes. Abajo, dos barras comparan 3.000 contra 1.800: faltan 1.200, que son US$50.400 de MRR. La restricción está en instalación.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/01-del-organigrama-al-resultado.html#01-diagrama-3))

¿Qué pasa con las 1.200 ventas que no se pueden instalar? Esperan. Y quien espera cancela: el cliente que firmó una promoción un martes y no ve una cuadrilla en tres semanas se arrepiente, o se pasa a un competidor que sí instala. Esas cancelaciones tienen una propiedad perversa: **no aparecen en el churn**, porque el churn cuenta bajas de clientes activos y estas personas nunca llegaron a serlo. Comercial pagó la comisión; Instalaciones no instaló; Atención recibe las llamadas de quien reclama; Finanzas ve un gasto sin ingreso. Cada área, mirando su tablero, hizo bien su trabajo, y el costo aparece sumado en una sola línea: el **EBITDA** (*Earnings Before Interest, Taxes, Depreciation and Amortization*, resultado antes de intereses, impuestos, depreciación y amortización), que es lo que le queda a la operación después de pagar sus gastos. En diciembre de 2026 fue de US$1,352 millones, el 37,0 % del ingreso del mes. Lo probarás con el primer laboratorio.

> **Laboratorio interactivo: Metas de área contra resultado**
>
> Sube la meta de ventas sin tocar la capacidad de instalación y mira cómo crece la cola de espera, cuántos pedidos se pierden y qué pasa con el EBITDA del mes 6, mientras el tablero de Comercial sigue en verde. Después sube también la capacidad y compara. Los tres escenarios de partida son: diciembre de 2026, ventas con 50 % más y ventas e instalación subiendo juntas.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/01-del-organigrama-al-resultado.html#01-lab-1

Hay un caso gemelo del lado de Atención. La meta de Lidia Paz premia el tiempo medio de atención y el cierre en el primer contacto. Un agente de Contacto Uno (el centro de contacto tercerizado que atiende a Fibra Ejemplo) recibe la llamada de un cliente con la fibra que se cae cada tres días. Lo mejor que puede hacer para cumplir su meta es resolver lo que se puede resolver en la llamada (reiniciar la ONT (*Optical Network Terminal*, el equipo del cliente que convierte la luz de la fibra en Internet)), cerrar el caso con una nota y atender la siguiente llamada. El caso queda **cerrado** y el AHT, bajo. Pero la causa (un conector sucio en la caja de la calle) no se tocó, porque no era asunto de Atención sino de Red y de Campo. Tres semanas después, el cliente llama otra vez, y otra. Si no ha cambiado de operador, lo hará. En diciembre de 2026, **450 de las 1.500 bajas** tenían como causa principal las fallas recurrentes, y otras 255 la atención. Los tableros de Atención y de Red estaban en verde mientras tanto.

> **En Fibra Ejemplo.** La promoción web de diciembre de 2026 (25 % de descuento por tres meses) llenó de pedidos las semanas de Comercial: Ciro Bermúdez superó su meta del mes. Pero Wilmer Acosta no se había enterado del volumen con anticipación y Campo, con su capacidad de siempre, tardó más de tres semanas en agendar parte de las visitas. Atención multiplicó las llamadas de «¿cuándo me instalan?», Comercial cobró las comisiones de pedidos que después cancelaron antes de la primera factura y ninguna área incumplió nada. Es un caso ilustrativo, y es el patrón que se repite en operadores FTTH de la región cada vez que una campaña no pasa por la capacidad.

### Práctica (en la terminal): Simular la cola entre ventas e instalación

Vas a correr, con Python de la biblioteca estándar (no hace falta instalar nada), el mismo modelo del primer laboratorio, para ver con números qué pasa cuando Comercial cumple su meta y la capacidad de instalación no cambia. Guarda este script como `cola.py`:

```
import sys

pedidos = int(sys.argv[1]) if len(sys.argv) > 1 else 3000     # pedidos aceptados por mes
capacidad = int(sys.argv[2]) if len(sys.argv) > 2 else 1800   # altas que se pueden instalar por mes

FALLOUT = 0.10            # pedidos que se caen antes de instalar
CANCELA = 0.20            # parte de la cola que cancela cada mes
COMISION = 75             # US$ por pedido (150.000 / 2.000)
RECLAMO = 6               # US$ al mes por cliente que espera y reclama
EXTRA_INSTALAR = 139      # US$ por alta instalada (250.000 / 1.800)
INGRESO_ALTA = 36.52      # US$ de ingreso reconocido al mes por alta

cola = 0.0
acumulado_cancelado = 0.0
altas_extra = 0.0
print("mes  instaladas  en_espera  cancelaciones")
for mes in range(1, 7):
    llegan = pedidos * (1 - FALLOUT)
    disponibles = cola + llegan
    instaladas = min(capacidad, disponibles)
    resto = disponibles - instaladas
    cancelan = CANCELA * resto
    cola = resto - cancelan
    acumulado_cancelado += cancelan
    altas_extra += instaladas - 1800
    print(f"{mes:>3}  {instaladas:>10.0f}  {cola:>9.0f}  {cancelan:>13.0f}")

efecto = (INGRESO_ALTA * altas_extra - COMISION * (pedidos - 2000)
          - RECLAMO * resto - EXTRA_INSTALAR * (instaladas - 1800))
print(f"Cancelaciones en espera en seis meses: {acumulado_cancelado:,.0f}".replace(",", "."))
print(f"Efecto en el EBITDA del mes 6: US${efecto:,.0f}".replace(",", "."))
print("Comercial cumple" if pedidos >= 2000 else "Comercial no cumple",
      "| Instalaciones cumple" if instaladas >= 1800 else "| Instalaciones no cumple")
```

Primero el escenario de diciembre, después el de la meta de ventas con la misma capacidad y, por último, con más capacidad:

```
# Windows
python cola.py 2000 1800
python cola.py 3000 1800
python cola.py 3000 2700

# macOS y Linux
python3 cola.py 2000 1800
python3 cola.py 3000 1800
python3 cola.py 3000 2700
```

1. Con `2000 1800` no hay cola y el efecto es cero.
2. Con `3000 1800` la cola llega a unos 2.656 clientes al sexto mes, se pierden 2.744 pedidos y el EBITDA del mes cae unos US$94.900, mientras Comercial y Campo siguen cumpliendo.
3. Con `3000 2700` no hay cola, pero el efecto del mes 6 es de unos −US$2.892: en el modelo, instalar más cuesta US$139 por alta y el ingreso de las altas nuevas recién empieza a acumularse.
4. Cambia `CANCELA` a `0.05` y repite el segundo caso: la cola termina en unos 4.530 clientes (más que los 2.656 de antes), las cancelaciones bajan a unas 870 y el EBITDA del mes empeora a unos −US$103.610.

**Qué observar:** en los dos primeros casos Comercial cumple y Campo instala lo que puede, pero el resultado de la empresa es muy distinto, y ningún tablero de área lo muestra. Con el tercer caso, en el mes 6 todavía no se recupera lo que cuesta instalar más: el efecto sigue en negativo, y habría que seguir corriendo meses para ver cuándo el ingreso de las altas nuevas lo compensa. El paso 4 enseña otra cosa: si los clientes esperan con más paciencia (menos cancelaciones), se pierden menos pedidos, pero la cola crece más y el EBITDA empeora; el problema no desaparece, se acumula. Todos los parámetros son supuestos del caso, y ese es el punto: un modelo así se puede discutir y corregir con datos reales, mientras que un tablero por área no lo permite.

## Optimizar las partes no optimiza el todo

Lo anterior no es mala suerte ni mala gestión: es una propiedad del diseño. Si el resultado de una empresa depende de **varias áreas a la vez**, mejorar una por separado puede empeorar el conjunto. La razón es que el resultado no vive en ninguna de las partes: vive en cómo se relacionan. En el próximo capítulo verás que esta idea tiene nombre y un siglo de teoría; por ahora basta una cuenta. El churn de Fibra Ejemplo es el resultado de causas que atraviesan áreas: fallas recurrentes (red y campo), precio y competencia (comercial y precios), atención, mora y desconexión (cobranza y atención), mudanzas (campo y comercial) y otras. **Ninguna de esas causas es de un solo departamento.** Por eso ningún departamento puede cumplir la meta de churn de la dirección actuando solo.

Hay además un efecto que conviene conocer. Cuando una medida se convierte en meta, la gente la optimiza, y la medida deja de decir lo que decía. Se llama **ley de Goodhart** (por el economista británico Charles Goodhart, que la formuló en 1975 al hablar de política monetaria), y en la versión popular de la antropóloga Marilyn Strathern (1997) dice: «cuando una medida se convierte en un objetivo, deja de ser una buena medida». Hay una buena explicación en la [página de Wikipedia](https://en.wikipedia.org/wiki/Goodhart%27s_law). En Fibra Ejemplo: cuando el AHT es meta, el agente acorta las llamadas; cuando el cierre en primer contacto es meta, el agente cierra el caso; cuando los pedidos aceptados son meta, Comercial acepta pedidos que la factibilidad no confirmó. Cada medida era razonable; todas juntas, dirigidas a áreas distintas, producen el resultado que nadie quiso.

Otro ejemplo, esta vez de la estructura de la propia empresa: en 1968 el programador Melvin Conway observó que las organizaciones que diseñan sistemas producen diseños que copian su estructura de comunicación (la **ley de Conway**, descrita en [Wikipedia](https://en.wikipedia.org/wiki/Conway%27s_law)). Una empresa dividida en áreas que no hablan entre sí termina con sistemas de software y procesos que tampoco hablan entre sí. El organigrama no solo reparte el trabajo: moldea lo que la empresa es capaz de producir.

*Diagrama: **Todas las metas de área cumplidas, y el resultado en rojo.** A la izquierda, las seis áreas con su meta y lo logrado en diciembre de 2026: todas en verde. A la derecha, el resultado que importaba: 1.500 bajas (1,5 %) contra una meta de la dirección de menos del 0,5 %. Ninguna de las metas de la izquierda mide lo que está a la derecha.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/01-del-organigrama-al-resultado.html#01-diagrama-4))

## Las respuestas de siempre: la matriz, los comités, los proyectos transversales y por qué no bastan

Las empresas conocen este problema desde hace décadas y han inventado remedios. Los tres más comunes están en casi cualquier operador.

**La matriz.** En una organización **matricial** (*matrix management*) cada persona reporta a dos jefes: el de su oficio (por ejemplo, el gerente de red) y el de un producto, un proyecto o un cliente. La forma se popularizó en los años sesenta, sobre todo en la industria aeroespacial, para trabajar en proyectos que cruzan especialidades ([Wikipedia](https://en.wikipedia.org/wiki/Matrix_management)). Aporta flexibilidad. Lo que le falta es una regla de desempate: cuando los dos jefes piden cosas distintas, la persona queda en medio y la solución real depende de la buena voluntad de ambos.

**Los comités.** Fibra Ejemplo tuvo en 2026 un comité semanal de bajas, los jueves, con una persona de cada área. Servía para compartir información. Pero un comité **opina, no responde**: nadie es el dueño del resultado (*outcome owner*), las decisiones que requieren plata se reenvían a cada gerente y la acta del jueves siguiente repite las del anterior. Como un comité no tiene un ciclo cerrado (*closed loop*) de medir, decidir, actuar y aprender, su efecto sobre el churn fue casi nulo.

**Los proyectos transversales.** En 2026 hubo un proyecto de «reducir fallas recurrentes», con gente de red, campo y datos, seis meses y una gerente de proyecto. Tuvo resultados reales. Pero un proyecto **termina**: cuando se cerró, el equipo volvió a sus áreas y las fallas recurrentes volvieron a crecer. El problema no era un episodio sino una función permanente de la empresa.

*Diagrama: **Tres remedios clásicos y lo que les falta.** Tres columnas, una por remedio (la matriz, el comité y el proyecto transversal). En cada una, lo que aporta y lo que le falta: la matriz no dice quién decide, el comité no tiene dueño del resultado y el proyecto se disuelve al terminar. Abajo, lo que comparten: agregan coordinación encima de la estructura, pero ninguno define el resultado, su dueño y el ciclo con que se corrige.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/01-del-organigrama-al-resultado.html#01-diagrama-5))

Los tres remedios tienen algo en común: **agregan coordinación encima del organigrama** sin cambiar la pregunta que el organigrama responde. Y sirven, hasta cierto punto. Pero ninguno fija un resultado propio, con una persona que responda por él, medido de una forma acordada y revisado con una cadencia, y con la autoridad para decidir cuando las áreas no se ponen de acuerdo. En el [capítulo 6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html) verás por qué un comité, un proyecto o un departamento no son un sistema, y qué sí lo es.

> **Laboratorio interactivo: El organigrama y la red**
>
> Compara el árbol jerárquico de Fibra Ejemplo con el grafo de quién necesita a quién para evitar cada causa de baja. Elige una causa (fallas recurrentes, precio, atención, mora o mudanza) y mira cuántas áreas hacen falta, de cuántas direcciones distintas, y a cuántos escalones queda el primer jefe que manda sobre todas. Cambia a la vista de red y mira cuántos vínculos directos tiene que sostener el trabajo.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/01-del-organigrama-al-resultado.html#01-lab-2

## La pregunta nueva: qué interacciones, capacidades, reglas y retroalimentación hacen falta para producir un resultado

Si el organigrama contesta «¿quién depende de quién?», la pregunta que ayuda a producir un resultado como el churn es otra: **¿qué hace falta para que esto ocurra de forma sostenida?** Esa pregunta se puede descomponer en cuatro cosas, que van a acompañarnos todo el caso:

1. **Interacciones**: qué áreas tienen que intercambiar qué, con qué calidad y en cuánto tiempo. Un ejemplo que será famoso en este caso: que Red le entregue a Retención, en cuatro horas hábiles, el diagnóstico de las fallas recurrentes de un cliente.
2. **Capacidades** (*capabilities*): lo que la empresa sabe y puede hacer en cantidad suficiente, como cuadrillas, analistas, agentes de atención o modelos de predicción.
3. **Reglas**: quién puede decidir qué, hasta cuánto y bajo qué condiciones. Por ejemplo, quién puede ofrecer un descuento a un cliente que quiere irse.
4. **Retroalimentación** (*feedback*): cómo la empresa se entera de que un resultado se desvía de la meta y cómo esa información cambia la decisión siguiente.

*Diagrama: **La pregunta nueva.** En el centro, el resultado (churn menor a 0,5 %, que con 100.000 clientes es 499 bajas como máximo). Alrededor, las cuatro cosas que lo producen y un ejemplo de cada una en Fibra Ejemplo: interacciones (Red avisa a Retención), capacidades (cuadrillas, analistas, agentes), reglas (quién ofrece un descuento) y retroalimentación (el tablero del mes contra la meta).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/01-del-organigrama-al-resultado.html#01-diagrama-6))

Esta forma de preguntar tiene una consecuencia práctica. Hasta ahora, la unidad de diseño era el departamento y lo que se le pedía era **actividad** (*activity*): instalar, atender, vender, auditar. La unidad que propone el caso es el **resultado** (*outcome*): una situación del negocio que se quiere lograr y mantener, con alguien que responda por ella. Un **sistema orientado a resultados** (*outcome-oriented system*) es la forma de organizar las interacciones, capacidades, reglas y retroalimentación necesarias para producirlo, sin borrar el organigrama. El gerente de Red sigue existiendo; lo que cambia es que hay también una dueña de la retención, que no es su jefa, pero a quien Red le debe un servicio acordado. Esa **doble estructura** es el tema del [capítulo 8](https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html).

Un punto de honestidad: esta idea no es nueva ni la inventó este caso. Tiene una genealogía larga que empieza en la biología, la ingeniería de control y la economía, y llega a la gestión por objetivos, al Lean y a la teoría de restricciones. Los siguientes tres capítulos la recorren con fechas y obras. Cuando lleguemos al [capítulo 5](https://aaramirez.github.io/telco-red-de-sistemas/05-que-es-un-sistema.html) ya sabremos qué es un sistema, y a partir de ahí el caso muestra la propuesta aplicada a Fibra Ejemplo, con su mapa de 35 sistemas. La propuesta es de este caso; las ideas que la sostienen son de muchos autores y las iremos nombrando. Para profundizar la teoría hay un curso entero: [«Teoría de sistemas»](https://aaramirez.github.io/teoria-de-sistemas/temario.html). Para llegar de la meta al EBITDA, [«Árboles de valor»](https://aaramirez.github.io/arboles-de-valor/).

La idea clave: **El organigrama explica quién depende de quién; no explica cómo se produce el resultado.**

### Pruébate

- **¿Qué aporta cada uno de los tres autores a la forma en que se organiza una empresa por áreas?**
  Respuesta: Taylor (1911) aporta la tarea medida y la división del trabajo; Fayol (1916), las funciones de la dirección y el jefe único; Weber (publicado en 1922), el cargo con reglas escritas y la jerarquía. Juntos dan el departamento.
- **Todas las áreas de Fibra Ejemplo cumplieron su meta en diciembre de 2026 y hubo 1.500 bajas. ¿Por qué no es contradictorio?**
  Respuesta: Porque las metas de área miden lo que cada área controla, y las bajas dependen de causas que cruzan áreas (fallas, precio, atención, mora, mudanzas). El resultado vive en las relaciones entre áreas.
- **Con la meta de 3.000 altas y capacidad de 1.800, ¿cuántas altas y cuánto MRR faltan?**
  Respuesta: Faltan 3.000 − 1.800 = 1.200 altas, que a US$42 cada una son US$50.400 de MRR comprometido. La restricción está en instalación, no en ventas.
- **¿Por qué las cancelaciones de quienes esperan instalación no suben el churn?**
  Respuesta: Porque el churn cuenta bajas de clientes activos al inicio del mes y esas personas nunca llegaron a ser clientes activos. Es una pérdida que ningún tablero de bajas muestra.
- **¿Por qué ni la matriz, ni el comité, ni el proyecto transversal resuelven el problema de fondo?**
  Respuesta: Porque agregan coordinación sin fijar un resultado propio con un dueño y un ciclo cerrado de medir y corregir: la matriz no define quién decide, el comité no responde y el proyecto termina.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué mostraron los estudios de Hawthorne sobre el efecto de la atención de los jefes en el trabajo, y qué dijo Taylor sobre su método en la audiencia del Congreso de Estados Unidos en 1912?
   Pista: busca «Hawthorne studies» y «Taylor Special House Committee 1912».
2. ¿Qué son los 14 principios de Fayol y cuáles siguen vigentes en una empresa de telecomunicaciones?
   Pista: busca «Fayol 14 principles of management».
3. ¿Qué decía Weber sobre los riesgos de la burocracia y qué quiso decir con la «jaula de hierro»?
   Pista: busca «Weber iron cage rationalization».
4. ¿Qué es un cuello de botella y cómo se identifica en un proceso de varios pasos?
   Pista: busca «bottleneck process capacity throughput».
5. ¿Qué otros ejemplos conoces de una medida que, al convertirse en meta, dejó de servir?
   Pista: busca «Goodhart's law examples» y «perverse incentives».

### Para saber más

- [The Principles of Scientific Management, Frederick W. Taylor (1911), en Project Gutenberg](https://www.gutenberg.org/ebooks/6435) · libro completo
- [Henri Fayol, en Wikipedia](https://en.wikipedia.org/wiki/Henri_Fayol) · biografía y principios
- [Burocracia, en Wikipedia](https://en.wikipedia.org/wiki/Bureaucracy) · síntesis de Weber
- [Ley de Goodhart, en Wikipedia](https://en.wikipedia.org/wiki/Goodhart%27s_law) · origen y ejemplos
- [Gestión matricial, en Wikipedia](https://en.wikipedia.org/wiki/Matrix_management) · historia y variantes
- [Teoría de sistemas](https://aaramirez.github.io/teoria-de-sistemas/temario.html) · curso
