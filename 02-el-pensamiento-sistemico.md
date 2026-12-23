---
titulo: "El pensamiento sistémico: Bertalanffy, Wiener, Ashby, Forrester, Meadows y Senge"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 02 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/02-el-pensamiento-sistemico.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# El pensamiento sistémico: Bertalanffy, Wiener, Ashby, Forrester, Meadows y Senge

*Si el resultado de una empresa vive en las relaciones entre sus áreas, hace falta una forma de pensar que mire relaciones y no solo partes. Este capítulo recorre seis autores y obras que la construyeron entre 1948 y 2008 (Wiener, Ashby, Forrester, Bertalanffy, Senge y Meadows) y los aterriza en la base de clientes de Fibra Ejemplo: sus altas, sus bajas, sus demoras y sus bucles. Harás dos laboratorios y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/02-el-pensamiento-sistemico.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El capítulo anterior terminó con una pregunta: si cada área de Fibra Ejemplo cumplió su meta (*target*, el número con que se juzga a un área) y se fueron 1.500 clientes, el resultado vive en las relaciones entre áreas y no dentro de ninguna. Esa idea no es nueva ni es de este caso. Un grupo de ingenieros, biólogos, matemáticos y economistas la trabajó durante todo el siglo XX con nombres distintos (teoría de sistemas, cibernética, dinámica de sistemas, pensamiento sistémico) y con herramientas que hoy se pueden usar en una hoja de cálculo. Este capítulo cuenta esa historia sin entrar en toda la matemática: la teoría a fondo tiene su propio curso, [«Teoría de sistemas»](https://aaramirez.github.io/teoria-de-sistemas/temario.html), y aquí damos lo necesario para entender el caso. Lo que sigue es historia y teoría; la propuesta del caso (los 35 sistemas) es de él, y empieza en el [capítulo 5](https://aaramirez.github.io/telco-red-de-sistemas/05-que-es-un-sistema.html).

Una advertencia sobre la forma de leer: los seis autores no están ordenados por fecha de nacimiento sino por el orden en que sus ideas se vuelven útiles para un telco, de lo más general a lo más práctico. La línea de tiempo muestra las fechas de sus obras.

*Diagrama: **Seis obras, 1948 a 2008.** Sobre una línea de tiempo, de izquierda a derecha: Wiener (1948, *Cibernética*), Ashby (1956, *Introducción a la cibernética*), Forrester (1961, *Dinámica industrial*), Bertalanffy (1968, *Teoría general de sistemas*), Senge (1990, *La quinta disciplina*) y Meadows (1999, «Puntos de apalancamiento»; su libro póstumo es de 2008).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/02-el-pensamiento-sistemico.html#02-diagrama-1))

## Ludwig von Bertalanffy y la teoría general de sistemas: sistemas abiertos y emergencia

Piensa en una llama y en una piedra. La piedra está igual hoy que ayer sin recibir nada. La llama solo existe si recibe oxígeno y combustible, y si expulsa calor y gases. Dejas de alimentarla y se apaga. **Ludwig von Bertalanffy**, biólogo austriaco, notó que los seres vivos son como la llama: no son cosas que están quietas, sino procesos que mantienen su forma mientras intercambian materia y energía con lo que los rodea. Desde los años treinta defendió que esas ideas no pertenecían solo a la biología: los mismos principios aparecían en la física, la economía y la sociedad. Las reunió en el libro *Teoría general de sistemas* (*General System Theory: Foundations, Development, Applications*, 1968). Hay una introducción en la [página de Wikipedia sobre él](https://en.wikipedia.org/wiki/Ludwig_von_Bertalanffy).

De ese libro nos quedamos con cuatro ideas:

- **Sistema abierto** (*open system*): el que intercambia materia, energía e información con su **entorno** y no puede entenderse sin él. Un sistema cerrado se agota; uno abierto se mantiene mientras recibe.
- **Totalidad y emergencia** (*emergence*): un sistema tiene propiedades que ninguna de sus partes tiene por separado. Un violín no es una orquesta, y la melodía solo existe cuando suenan juntos.
- **Equifinalidad** (*equifinality*): un sistema abierto puede llegar al mismo estado final desde condiciones iniciales distintas y por caminos distintos. Por eso no tiene sentido prescribir un solo camino cuando lo que importa es el estado al que se llega.
- **Isomorfismo** (*isomorphism*): sistemas muy distintos obedecen leyes parecidas, así que se puede aprender de uno para entender otro. El «isomorfismo» que importa aquí es que una base de clientes se comporta como un depósito.

Fibra Ejemplo es un sistema abierto en todos los sentidos. Del entorno recibe **1.800 altas al mes**, inversión, energía eléctrica, equipos de proveedores y reglas del regulador. Al entorno entrega servicio, ingresos, datos y **1.500 bajas al mes**. Su entorno cambia: un competidor lanza una promoción, sube el dólar, llueve más de lo normal y se cortan más cables. Un operador que se mira solo hacia adentro (el organigrama) y no hacia afuera (de dónde vienen y adónde se van sus clientes) se parece a la piedra: cree que se mantiene sin recibir nada.

*Diagrama: **Fibra Ejemplo como sistema abierto.** En el centro, el stock de 100.000 clientes activos, que la red, la instalación, la atención y el cobro transforman en servicio e ingreso. A la izquierda entran 1.800 altas al mes; a la derecha salen 1.500 bajas. Un rectángulo punteado marca el entorno (competencia, regulación, economía, proveedores), que cambia lo que entra y lo que sale. Abajo, una flecha de retorno: lo que sale (reputación, recomendaciones) cambia lo que entra.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/02-el-pensamiento-sistemico.html#02-diagrama-2))

La emergencia tiene un corolario práctico, el que conecta con el capítulo anterior. Si una propiedad (retención, calidad percibida, margen) emerge de las relaciones, **no se puede lograr mejorando cada parte por separado**. El [capítulo 5](https://aaramirez.github.io/telco-red-de-sistemas/05-que-es-un-sistema.html) lo desarrolla con la orquesta y su laboratorio de emergencia.

## Norbert Wiener y la cibernética: control por retroalimentación

Un termostato es el sistema más simple que sabe hacer algo que parece inteligente. Mide la temperatura del cuarto, la compara con la que tú le pediste, y si falta calor, enciende el calefactor; si sobra, lo apaga. No «sabe» nada de física: solo repite el ciclo de medir, comparar y corregir. Ese ciclo se llama **retroalimentación** (*feedback*): la salida del sistema vuelve a medirse y su diferencia con la meta decide la siguiente acción.

El matemático estadounidense **Norbert Wiener** puso nombre y teoría a esta idea. Durante la Segunda Guerra Mundial trabajó en cómo predecir la trayectoria de un avión para apuntar un cañón antiaéreo, un problema de corregir sobre la marcha. En 1948 publicó *Cibernética: o el control y la comunicación en el animal y la máquina* (*Cybernetics: or Control and Communication in the Animal and the Machine*). La palabra viene del griego *kybernetes*, el timonel: quien corrige el rumbo de un barco todo el tiempo según lo que ve. Wiener sostuvo que animales, máquinas y organizaciones comparten una misma lógica de control por información: se perciben, se comparan con un objetivo y se corrigen. Una síntesis está en la [página de Wikipedia del libro](https://en.wikipedia.org/wiki/Cybernetics:_Or_Control_and_Communication_in_the_Animal_and_the_Machine).

El bucle del termostato tiene cuatro piezas y las vas a ver en todo el caso: un **sensor** (mide), un **comparador** (contrasta con la meta), un **actuador** (cambia algo) y el **proceso** que responde. Cuando la corrección va en el sentido de reducir la brecha, el bucle es **de retroalimentación negativa** (*balancing loop*), que no quiere decir «malo» sino que equilibra. Un bucle **positivo** (*reinforcing loop*), en cambio, amplifica: más clientes contentos recomiendan, y eso trae más clientes.

En Fibra Ejemplo, el tablero mensual es el sensor del *churn* (la tasa mensual de clientes que dan de baja el servicio), la meta de 0,45 % es el comparador, las intervenciones (*interventions*, acciones para cambiar el resultado) de retención son el actuador y los clientes que deciden quedarse o irse son el proceso. Si el churn de un mes es 0,63 % contra una meta de 0,45 %, la brecha es de 0,18 puntos porcentuales (pp, la diferencia entre dos porcentajes) y esa brecha dispara una decisión. Sin ese ciclo, las metas son declaraciones. Con él, son sistemas que se corrigen. A este ciclo lo llamaremos **ciclo cerrado** (*closed loop*) y es el centro del [capítulo 7](https://aaramirez.github.io/telco-red-de-sistemas/07-el-sistema-orientado-a-resultados.html).

*Diagrama: **Dos bucles de retroalimentación negativa.** Arriba, el termostato: el sensor mide 17 °C, el comparador contrasta con la meta de 21 °C (brecha de 4), el actuador enciende el calefactor y el proceso (la pieza) se calienta. Abajo, el mismo bucle en Fibra Ejemplo: el sensor mide un churn de 0,63 %, el comparador lo contrasta con la meta de 0,45 % (brecha de 0,18 pp), el actuador es una intervención sobre las causas y el proceso son los clientes que deciden. Las flechas punteadas muestran que el resultado vuelve a medirse.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/02-el-pensamiento-sistemico.html#02-diagrama-3))

## W. Ross Ashby y la ley de la variedad requerida: solo la variedad absorbe variedad

El psiquiatra y cibernético británico **W. Ross Ashby** publicó en 1956 *Introducción a la cibernética* (*An Introduction to Cybernetics*), que puedes leer completo en [una edición abierta](http://pespmc1.vub.ac.be/ASHBBOOK.html). En ese libro aparece una idea que parece obvia y es una de las más útiles para diseñar organizaciones: la **ley de la variedad requerida** (*law of requisite variety*). La **variedad** es el número de estados o situaciones distintas que puede haber. La ley, en su forma más corta, dice: «solo la variedad puede destruir variedad» (*only variety can destroy variety*).

Un ejemplo en el espíritu de Ashby: si una fuente de perturbaciones tiene 6 situaciones distintas y quien regula tiene 3 respuestas, lo mejor que puede lograr es reducir los resultados a 6 ÷ 3 = **2 distintos**; para bajar de ahí necesita más respuestas. Ahora llévalo a Atención. Le llegan 6 tipos de situación (una falla del equipo del cliente, la ONT (*Optical Network Terminal*); una factura alta; una mudanza; un cambio de plan; un corte masivo y una baja) y hoy tiene respuesta completa para 3 (reiniciar y guiar, corregir una factura, crear una orden de mudanza). Las otras 3 no tienen una respuesta propia: se escalan, se resuelven a medias o se pierden. Hay dos caminos para cerrar esa distancia: sumar respuestas hasta igualar la variedad de lo que llega, o **reducir** la variedad que llega (por ejemplo, un aviso automático en un corte masivo evita 900 llamadas por hora). No hay un tercer camino: un regulador con menos respuestas que perturbaciones deja pasar el exceso.

Las consecuencias para una empresa son directas. Una estructura que concentra toda la decisión arriba tiene muy poca variedad de respuesta frente a miles de situaciones al día, así que se satura. Para que una organización controle, hay que **repartir variedad**: darles a las partes la autonomía para responder a las situaciones que ven, y reservar para arriba solo lo que las partes no pueden absorber. Esa es la idea que Stafford Beer llevó a las organizaciones y que veremos en el capítulo siguiente, con un laboratorio sobre la variedad que le falta a Atención.

*Diagrama: **La variedad con números.** Arriba, las seis situaciones que llegan a Atención; las tres primeras (en azul) tienen respuesta y las tres últimas (en naranja) no. Debajo de las primeras, las tres respuestas que Atención tiene hoy. A la derecha, la cuenta de Ashby (6 ÷ 3 = 2) y la nota de que lo que no tiene respuesta se escala o se pierde. Abajo a la izquierda, las dos salidas posibles: sumar respuestas o reducir situaciones.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/02-el-pensamiento-sistemico.html#02-diagrama-4))

## Jay Forrester y la dinámica de sistemas: stocks, flujos, demoras y bucles

**Jay W. Forrester** era ingeniero eléctrico del MIT (Instituto Tecnológico de Massachusetts) y venía de diseñar sistemas de control. En los años cincuenta se preguntó por qué las empresas industriales sufren ciclos de empleo y producción que nadie decidió: fábricas que contratan en masa y despiden meses después, inventarios que se disparan y se agotan. Su respuesta fue que la causa no estaba en la mala gestión de cada área sino en la **estructura**: la forma en que los depósitos, las tuberías, las demoras y los bucles se conectan. Lo publicó en un artículo de la *Harvard Business Review* en 1958 y en el libro *Dinámica industrial* (*Industrial Dynamics*, MIT Press, 1961). Allí nace la **dinámica de sistemas** (*system dynamics*): modelar una organización con cuatro piezas. Un resumen del autor está en [su página de Wikipedia](https://en.wikipedia.org/wiki/Jay_Wright_Forrester) y de la disciplina, en [Dinámica de sistemas](https://en.wikipedia.org/wiki/System_dynamics).

- **Stock** (*stock*, también «nivel»): una cantidad acumulada en un momento. La base de clientes (100.000), el inventario de equipos en el almacén, el dinero en caja.
- **Flujo** (*flow*): lo que entra o sale del stock por unidad de tiempo. Las altas (1.800 al mes) y las bajas (1.500 al mes). Un stock solo cambia por sus flujos; es la bañera que se llena por el grifo y se vacía por el desagüe.
- **Demora** (*delay*): el tiempo que pasa entre una causa y su efecto. El que hace un pedido y se instala tres semanas después; la campaña de retención que se nota en la baja dos meses más tarde.
- **Bucle** (*loop*): una cadena de causas que vuelve a su punto de partida, como el del termostato.

Con estas piezas, la base de Fibra Ejemplo se escribe en una línea: los clientes del mes siguiente son los de hoy, más las altas, menos las bajas. Y las bajas son el 1,5 % de los clientes de hoy. De ahí sale algo que sorprende: con altas fijas de 1.800 y una tasa del 1,5 %, la base **tiende** a un nivel de equilibrio, que es altas ÷ tasa: 1.800 ÷ 0,015 = **120.000 clientes**. Cuando la base llega a ese nivel, las bajas (1,5 % de 120.000 = 1.800) igualan las altas y la base deja de crecer. Con una tasa de 0,45 %, el equilibrio sería de 1.800 ÷ 0,0045 = **400.000**. Y hay otro dato que casi nadie espera: la base tarda muchísimo en llegar. La escala de tiempo es 1 ÷ tasa: 1 ÷ 0,015 ≈ 67 meses, más de cinco años. Un stock cambia despacio.

*Diagrama: **La base de clientes como stock.** Un grifo (altas, 1.800 al mes) llena el depósito (clientes activos, 100.000 hoy) y un desagüe (bajas, 1,5 % del stock, 1.500 al mes) lo vacía. Una flecha punteada de retorno muestra el bucle que equilibra: a más clientes, más bajas. Arriba, la cuenta del equilibrio: altas ÷ tasa de bajas, que da 120.000 con 1,5 % y 400.000 con 0,45 %.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/02-el-pensamiento-sistemico.html#02-diagrama-5))

> **Laboratorio interactivo: El stock de clientes**
>
> Mueve los pedidos mensuales, la tasa de bajas y la demora entre el pedido y el alta, y mira cómo cambia la base de Fibra Ejemplo durante 24 meses y hacia qué nivel tiende. Prueba los cuatro escenarios de partida y fíjate en dos cosas: lo lenta que es la base para cambiar, y lo que hace una demora con el efecto de una decisión.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/02-el-pensamiento-sistemico.html#02-lab-1

### Práctica (en la terminal): Simular el stock de clientes de Fibra Ejemplo

Vas a escribir con Python de la biblioteca estándar (sin instalar nada) el modelo de stock y flujo de la base de clientes, a correrlo con distintas altas y tasas de bajas y a comprobar el nivel de equilibrio y lo lento que es. Guarda este script como `stock.py`:

```
import sys

altas = float(sys.argv[1]) if len(sys.argv) > 1 else 1800        # altas por mes
tasa = float(sys.argv[2]) / 100 if len(sys.argv) > 2 else 0.015  # tasa de bajas mensual
meses = int(sys.argv[3]) if len(sys.argv) > 3 else 36

clientes = 100000.0
print("mes   clientes   altas   bajas")
for mes in range(1, meses + 1):
    bajas = tasa * clientes
    clientes = clientes + altas - bajas
    if mes in (1, 2, 3, 6, 12, 24, 36) or mes == meses:
        print(f"{mes:>3}  {clientes:>9,.0f}  {altas:>6,.0f}  {bajas:>6,.0f}".replace(",", "."))
print(f"Equilibrio (altas / tasa): {altas / tasa:,.0f} clientes".replace(",", "."))
```

Corre los tres casos, uno por línea:

```
# Windows
python stock.py 1800 1.5 36
python stock.py 1800 0.45 36
python stock.py 1800 1.5 120

# macOS y Linux
python3 stock.py 1800 1.5 36
python3 stock.py 1800 0.45 36
python3 stock.py 1800 1.5 120
```

1. Con `1800 1.5 36`, la base pasa de 100.000 a unos 100.300 en el primer mes (1.800 − 1.500) y a unos 108.400 en 36 meses. El equilibrio impreso es 120.000.
2. Con `1800 0.45 36`, la base crece mucho más rápido (unos 144.960 a los 36 meses) y tiende a 400.000.
3. Con `1800 1.5 120`, a los diez años la base llega a unos 116.700, todavía por debajo de 120.000.
4. Prueba a duplicar las altas (`3600 1.5 36`) y a dividir a la mitad la tasa (`1800 0.75 36`), y compara cuál de las dos acciones cambia más el equilibrio.

**Qué observar:** el equilibrio es altas ÷ tasa, así que duplicar las altas y dividir a la mitad la tasa de bajas dan el mismo equilibrio (240.000): subir ventas y retener son dos palancas de un mismo depósito. Pero el depósito es muy lento: en tres años no llega ni a la mitad del camino. Por eso una meta como «churn menor al 0,5 % durante seis meses» necesita un ciclo de corrección rápido y no se logra esperando a que la base cambie por sí sola. Esa lentitud también explica por qué es tentador cambiar de intervención antes de ver el efecto de la anterior, lo que hace visible el segundo laboratorio.

Las demoras son la parte menos intuitiva y la que más equivocaciones causa. Cuando una decisión tarda en hacer efecto, quien decide ve que «no pasa nada» y corrige más, y cuando por fin llega el efecto de la primera corrección más el de la segunda, el sistema se pasa. Es el patrón de la ducha: abres el agua caliente, no sale, la abres más, sale hirviendo, la cierras, sale helada. Forrester y sus colegas del MIT lo convirtieron en un juego de mesa, el **juego de la cerveza** (*Beer Distribution Game*), desarrollado en el MIT en los años sesenta: cuatro eslabones de una cadena de suministro que solo ven los pedidos que reciben, y casi todos los equipos de gerentes sobrepiden y luego sobrerrecortan ([descripción en Wikipedia](https://en.wikipedia.org/wiki/Beer_distribution_game)). La estructura, no la mala intención, produce la oscilación. Lo probarás en el segundo laboratorio: Fibra Ejemplo corrige el churn con una intervención que tarda tres meses.

> **Laboratorio interactivo: Un bucle con demora**
>
> Corrige el churn de 1,5 % con una intervención que tarda en hacer efecto. Cambia la demora y la fuerza con que se corrige la brecha contra la meta interna de 0,45 %, y mira si el churn baja suave, oscila o nunca llega. Fíjate en la racha de meses seguidos debajo del límite de 0,5 %: la meta del caso exige seis.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/02-el-pensamiento-sistemico.html#02-lab-2

## Donella Meadows y los puntos de apalancamiento

**Donella H. Meadows** fue una científica ambiental, investigadora del grupo de Forrester en el MIT y coautora del informe *Los límites del crecimiento* (1972). En 1999 escribió un breve ensayo, *Puntos de apalancamiento: lugares donde intervenir en un sistema* (*Leverage Points: Places to Intervene in a System*, [en PDF](https://donellameadows.org/wp-content/userfiles/Leverage_Points.pdf)), y murió en 2001. Su libro *Pensar en sistemas* (*Thinking in Systems: A Primer*) salió póstumo en 2008 (Chelsea Green), editado por Diana Wright. La pregunta de su ensayo es práctica: si quiero cambiar un sistema, ¿dónde empujo? Su respuesta es que no todos los lugares valen lo mismo, y los ordena en una lista de doce puntos, **de menos a más potentes**. Puedes ver un resumen en la [página de Wikipedia](https://en.wikipedia.org/wiki/Twelve_leverage_points).

Meadows observó que casi todos empujamos por el punto más fácil y menos potente: los números. Cambiar un número (un límite, un presupuesto, una meta de volumen) es lo que más se hace y lo que menos mueve. Los puntos más potentes son los que cambian la estructura y el propósito del sistema: quién ve qué información, qué reglas rigen, cuál es la meta y qué creencias sostienen todo eso. Aplicado a Fibra Ejemplo, la lista queda así (de menos a más palanca):

| Nivel | Punto de apalancamiento | Ejemplo en Fibra Ejemplo |
|---|---|---|
| 12 | Números y parámetros | Mover el límite de churn de 0,5 % a 0,6 % |
| 11 | Tamaño de los amortiguadores | Inventario de ONT en el almacén |
| 10 | Estructura de stocks y flujos | Dónde están las cuadrillas y las centrales |
| 9 | Demoras | Diagnóstico de una falla en 4 horas y no en 3 días |
| 8 | Bucles que equilibran | El tablero del mes contra la meta |
| 7 | Bucles que refuerzan | Clientes contentos que recomiendan |
| 6 | Flujos de información | Red ve a qué clientes llaman por fallas |
| 5 | Reglas del sistema | Quién puede ofrecer un descuento |
| 4 | Poder de cambiar la estructura | Los equipos rediseñan su propio proceso |
| 3 | La meta del sistema | De «cumplir el área» a «churn menor a 0,5 %» |
| 2 | El paradigma | Un cliente es un resultado y no una venta |
| 1 | Trascender paradigmas | Saber que cualquier paradigma es solo uno |

Esa lista contiene la razón por la que este caso propone lo que propone. El 4 de enero de 2027 la dirección de Fibra Ejemplo hace tres cosas que están en los puntos altos de la lista: cambia la **meta** del sistema (de cumplir por área a un churn menor al 0,5 %, un nivel 3), propone cambiar los **flujos de información** y las **reglas** (quién le debe qué a quién, niveles 6 y 5) y pide ver el cliente como un resultado (nivel 2). Lo que no hace es limitarse a mover un parámetro, como pedirle a cada área un 10 % más de esfuerzo (nivel 12). No se pretende que la lista sea un manual exacto; Meadows misma dice que el orden es tentativo. Pero ayuda a preguntar, ante cada intervención, qué tan arriba de la lista está.

*Diagrama: **Doce lugares donde intervenir.** Una fila por punto de apalancamiento, de arriba abajo del 12 (el menos potente, los números) al 1 (trascender paradigmas), con su ejemplo en Fibra Ejemplo. Los colores agrupan los niveles: gris para los parámetros y la estructura física, azul para demoras y bucles, verde para información, reglas y estructura, y naranja para la meta y el paradigma.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/02-el-pensamiento-sistemico.html#02-diagrama-6))

## Peter Senge y la quinta disciplina: la organización que aprende

**Peter Senge**, ingeniero y director del Centro para el Aprendizaje Organizacional de la Escuela de Administración Sloan del MIT, publicó en 1990 *La quinta disciplina: el arte y la práctica de la organización que aprende* (*The Fifth Discipline: The Art and Practice of the Learning Organization*). Tomó la dinámica de sistemas de Forrester y de Meadows y la llevó al lenguaje de los gerentes. Su tesis: las empresas que más se adaptan son las que **aprenden más rápido** que sus competidoras, y aprender en una organización no es suma de personas que aprenden sino una capacidad colectiva. Hay una síntesis en la [página de Wikipedia](https://en.wikipedia.org/wiki/The_Fifth_Discipline).

Senge propone cinco «disciplinas»: **dominio personal** (la capacidad de cada uno de aclarar lo que quiere y verlo con realismo), **modelos mentales** (los supuestos que cada uno trae sobre cómo funciona el mundo, casi siempre sin notarlos), **visión compartida** (una imagen de futuro que la gente quiere lograr y no solo cumple), **aprendizaje en equipo** (conversar para pensar juntos) y, la quinta, la que integra a las demás, el **pensamiento sistémico**: ver las estructuras y los bucles detrás de los eventos. Su libro popularizó además **arquetipos de sistemas**, patrones de estructura que se repiten en empresas muy distintas. Dos sirven para entender Fibra Ejemplo:

- **Traslado de la carga** (*shifting the burden*): una solución rápida alivia el síntoma y debilita la solución de fondo. El descuento de retención del 20 % por seis meses evita la baja del cliente que reclama; pero si la causa era la falla recurrente de la fibra, el descuento tapa el síntoma, no arregla el conector, y cada vez se vuelve más necesario.
- **Límites al crecimiento** (*limits to growth*): un crecimiento que se alimenta a sí mismo choca con un límite que antes no estaba a la vista. Las ventas suben, hasta que la capacidad de instalación (1.800 al mes) las frena.

Fíjate en que los dos arquetipos son el capítulo anterior visto desde la estructura. Lo que allí era «cada área cumplió y la empresa perdió», aquí es un bucle que traslada la carga o una restricción que se esconde. Senge diría que los **modelos mentales** de cada área («mi trabajo es mi tablero») son lo que mantiene el sistema como está.

## Lo que se toma de cada uno para un telco

Los seis autores no forman una escuela única; cada uno aporta una pieza que el caso usa. La tabla resume qué se toma de cada uno y dónde aparece más adelante.

| Autor y obra | Qué se toma | Dónde aparece en el caso |
|---|---|---|
| Bertalanffy, 1968 | Sistema abierto, emergencia, entorno | Qué es un sistema (capítulo 5) |
| Wiener, 1948 | Retroalimentación: medir, comparar, corregir | El ciclo cerrado (*closed loop*) de cada sistema (capítulo 7) |
| Ashby, 1956 | Variedad requerida: las partes necesitan variedad de respuesta | Autonomía acotada (*bounded autonomy*) y niveles de decisión (capítulo 12) |
| Forrester, 1961 | Stocks, flujos, demoras y bucles | El modelo causal con rezagos (*causal model with lags*) de cada expediente |
| Meadows, 1999 y 2008 | Puntos de apalancamiento | Elegir intervenciones y metas altas en la lista |
| Senge, 1990 | Modelos mentales, arquetipos y aprendizaje | La evaluación y el aprendizaje de cada sistema |

Hay también tres usos concretos. Primero, **cada expediente del caso tendrá un modelo causal con rezagos**, que es dinámica de sistemas aplicada con la humildad que la propia Meadows pedía: un modelo es una apuesta que se revisa. Segundo, **toda meta tendrá su ciclo cerrado**, que es Wiener: un resultado sin sensor ni corrección es una aspiración. Tercero, **cada sistema deberá aprender**, que es Senge: la empresa que no registra lo que le funcionó repite sus errores con otros nombres.

Para que la lección no se quede en lo teórico, una advertencia final sobre los modelos. Los de este capítulo (la base como depósito, el bucle con demora) son modelos de juguete: simplifican a propósito para que se vea la estructura. El año 2027 de Fibra Ejemplo, que cuenta la parte 9 del caso, no sale de ninguno de los dos laboratorios sino de decisiones y de datos mes a mes; y sus resultados son, además, bastante menos prolijos. Los modelos sirven para pensar, no para pronosticar.

> **En Fibra Ejemplo.** Durante 2026, el churn de Fibra Ejemplo bajaba un poco y volvía a subir, trimestre tras trimestre. Cada trimestre la dirección lanzaba una campaña de retención más fuerte que la anterior, y cada vez el efecto se notaba tres o cuatro meses después, justo cuando ya había lanzado la siguiente. Al dibujar el bucle con su demora, el equipo de datos de Lorenzo Gil vio que la campaña no oscilaba por mala ejecución sino por la forma de decidir: se corregía la brecha de hoy con una medida que solo haría efecto mucho después. Es una historia ilustrativa, y es la que cuenta el segundo laboratorio.

La idea clave: **El comportamiento de un sistema sale de su estructura: de sus stocks, flujos, demoras y bucles.**

### Pruébate

- **¿Qué significa que Fibra Ejemplo sea un sistema abierto?**
  Respuesta: Que intercambia con su entorno (recibe altas, inversión, energía y proveedores; entrega servicio, ingresos y bajas) y no puede entenderse sin él. Si se mira solo hacia adentro, se parece a una piedra y no a una llama.
- **¿Cuáles son las cuatro piezas de un bucle de retroalimentación?**
  Respuesta: Un sensor que mide, un comparador que contrasta con la meta, un actuador que cambia algo y el proceso que responde. El resultado vuelve a medirse.
- **Atención recibe 6 tipos de situación y tiene 3 respuestas. ¿Qué dice la ley de Ashby y qué opciones hay?**
  Respuesta: Que la variedad de resultados no puede bajar de 6 ÷ 3 = 2, porque solo la variedad absorbe variedad, y que las situaciones sin respuesta se escalan o se pierden. Se puede sumar respuestas o reducir las situaciones que llegan.
- **Con 1.800 altas al mes y bajas del 1,5 %, ¿a qué nivel tiende la base y por qué?**
  Respuesta: A 1.800 ÷ 0,015 = 120.000 clientes, porque en ese punto las bajas (1,5 % de 120.000) igualan a las altas y el stock deja de cambiar.
- **¿Por qué cambiar el límite de churn de 0,5 % a 0,6 % es un punto de apalancamiento bajo y cambiar la meta del sistema es uno alto?**
  Respuesta: Porque un número solo mueve el sistema un poco dentro de la misma estructura, y la meta determina qué mide, qué decide y qué hace cada parte. Meadows ordena la lista de menos a más potente.
- **¿Qué pasa si una decisión tarda tres meses en hacer efecto y quien decide la repite cada mes?**
  Respuesta: Corrige de más: cuando llegan los efectos de varias correcciones juntos, el sistema se pasa de largo y luego tiene que corregir en sentido contrario. Es la oscilación que muestra el segundo laboratorio.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿En qué se diferencian la homeostasis y la equifinalidad en un sistema abierto, y cuál de las dos explica mejor que una empresa se mantenga estable ante cambios del entorno?
   Pista: busca «homeostasis vs equifinality open systems».
2. ¿Qué decía exactamente Wiener sobre la sociedad y la información en *Cibernética* y en *Cibernética y sociedad* (1950)?
   Pista: busca «Wiener The Human Use of Human Beings».
3. ¿Cómo se juega el juego de la cerveza y qué suelen aprender los equipos que lo juegan?
   Pista: busca «beer distribution game MIT system dynamics».
4. ¿Cuáles son los otros arquetipos de sistemas de Senge además de los dos que vimos?
   Pista: busca «system archetypes Senge fixes that fail escalation».
5. ¿Qué herramientas gratuitas permiten simular un modelo de stocks y flujos sin programar?
   Pista: busca «System Dynamics software free Insight Maker Vensim».

### Para saber más

- [An Introduction to Cybernetics, W. Ross Ashby (1956), edición abierta](http://pespmc1.vub.ac.be/ASHBBOOK.html) · libro completo
- [Leverage Points: Places to Intervene in a System, Donella Meadows (1999)](https://donellameadows.org/wp-content/userfiles/Leverage_Points.pdf) · ensayo en PDF
- [Dinámica de sistemas, en Wikipedia](https://en.wikipedia.org/wiki/System_dynamics) · síntesis
- [Beer Distribution Game, en Wikipedia](https://en.wikipedia.org/wiki/Beer_distribution_game) · descripción del juego
- [Teoría de sistemas](https://aaramirez.github.io/teoria-de-sistemas/temario.html) · curso
