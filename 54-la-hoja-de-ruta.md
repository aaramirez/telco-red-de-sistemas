---
titulo: "La hoja de ruta: cinco olas y un piloto de retención"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 54 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/54-la-hoja-de-ruta.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# La hoja de ruta: cinco olas y un piloto de retención

*El lunes 4 de enero de 2027, Alicia Ferrán tiene sobre la mesa 35 sistemas, 77 relaciones y una pregunta que decide el año: ¿por dónde empezar? La respuesta fácil, hacerlo todo a la vez, la descartó en una reunión: nadie puede acompañar 35 sistemas a la vez, y un error en el diseño se repetiría 35 veces. La respuesta que eligió son cinco olas de implantación y un piloto de retención de trece semanas que prueba el método con un problema real antes de ampliarlo. Este capítulo recorre cada ola con sus fechas, sus sistemas y su criterio de salida; muestra lo que cuesta el programa, de dónde sale el dinero y qué se decidió no hacer. Hay un laboratorio y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/54-la-hoja-de-ruta.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El lunes 4 de enero de 2027, **Alicia Ferrán**, gerente de gestión de resultados de **Fibra Ejemplo**, convocó a los dueños de los tres sistemas económicos y a la dirección. Fibra Ejemplo es un operador de fibra **ficticio**; esta historia y sus cifras están inventadas para enseñar, y corre de enero de 2027 a marzo de 2028. En la mesa estaban los 35 sistemas del mapa (capítulo [16](https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html)) con sus 77 relaciones, la lista de metas que la dirección fijó ese día (capítulo [15](https://aaramirez.github.io/telco-red-de-sistemas/15-las-metas-de-la-direccion.html)) y una restricción de realidad: el programa tendría cinco personas dedicadas y US$60.000 al mes. Con eso no se acompañan 35 sistemas a la vez.

Una **ola** (*wave*) es un grupo de sistemas que se implantan juntos, con fechas de inicio y de fin y un **criterio de salida** (*exit criterion*) que dice cuándo se puede pasar a la siguiente. El orden que se eligió es **una propuesta de este caso, no una norma**. Cada sistema avanza por ocho etapas, las del método del capítulo [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html): 1 definir (queda constituido), 2 modelar (se comprende el resultado), 3 diseñar (el modelo operativo se aprueba), 4 instrumentar (es observable), 5 implementar (es operativo), 6 validar (es efectivo), 7 operar (queda bajo control) y 8 evolucionar (se adapta). Una ola se mide con la **etapa cerrada** de sus sistemas.

> **Imagínalo así.** Piensa en abrir un restaurante nuevo con diez estaciones de cocina. Nadie abre las diez a la vez el primer día: se prueba una estación con clientes reales (la parrilla, por ejemplo), se corrigen los pedidos, se ajusta la carta y recién entonces se abren las siguientes. Una estación probada enseña más que diez estaciones planificadas, y si falla, falla una. La hoja de ruta de un modelo de sistemas es esa secuencia: un piloto con clientes de verdad primero y la ampliación después.

## Ola 0: definiciones, fuentes de datos y dueños

**Del lunes 4 al viernes 29 de enero de 2027.** Cuatro semanas sin implantar nada. Lo que se hace es ponerse de acuerdo en lo que se va a contar. Es la ola menos vistosa y la que más evita: casi todos los desacuerdos de los cuatro meses siguientes habrían nacido aquí si no se hubieran resuelto.

Se entregan cuatro cosas:

1. **Definiciones.** Qué es un cliente activo, una baja, un alta, el MRR (*Monthly Recurring Revenue*, ingreso recurrente mensual) y el ingreso reconocido. Cada una queda firmada por su dueño y versionada (`CR-S01 v1`, `KPI.S01.MARGEN_EBITDA`), con los identificadores del capítulo [9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html).
2. **Fuentes de datos.** De dónde sale cada número: el BSS (*Business Support System*, el sistema de facturación y clientes), el OSS (*Operations Support System*, el de red), el libro mayor (*general ledger*, el registro contable), las órdenes de trabajo. Quién da el acceso y con qué retraso.
3. **Dueños.** Un nombre por sistema. Al cierre de la ola, 30 personas distintas eran dueñas de los 35 sistemas, porque cinco de ellas llevan dos: Alberto Lugo (S00 y D01), Amalia Cortés (S01 y D03), Mariana Lozano (I01 e I04), Fabián Mora (I05 e I07) y Elisa Navarro (G05 y T08).
4. **Las metas de la dirección.** El lunes 4 de enero, en la primera reunión, se fijaron las tres: **churn** (tasa de bajas) por debajo del límite, crecimiento del 5 % mensual del MRR y **EBITDA** (*Earnings Before Interest, Taxes, Depreciation and Amortization*, resultado antes de intereses, impuestos, depreciación y amortización) explicable cada mes (la tercera, sin cifra).

Además, se aprueba la versión 0.2 del mapa y se aclara lo que **no** cambia: nadie se cambia de jefe. Y mientras tanto, un sistema se adelanta por necesidad: I02 trabaja sus primeras cuatro etapas en esas mismas cuatro semanas de enero, y su agente predictor ya corre en modo sombra (capítulo [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html), los primeros 90 días).

El **criterio de salida** de la ola 0 es simple: los 35 sistemas tienen dueño y los tres sistemas económicos tienen una definición firmada que pueda recalcularse a mano. Se cumplió el viernes 29 de enero. Eso no significa que el modelo estuviera completo: casi todos los expedientes todavía no existían. Pero el primer cierre mensual ya podía hacerse con definiciones que nadie discutiera.

## Ola 1: resultados, rentabilidad, crecimiento y eficiencia, con retención como piloto

**Del lunes 1 de febrero al viernes 30 de abril.** Aquí empieza el programa propiamente dicho: 12 sistemas. Los tres sistemas económicos (S01 rentabilidad, S02 crecimiento, S03 eficiencia), la gestión de resultados (D02), la retención (I02) con los que el piloto necesita (monetización I05, operación de red G01, atención al cliente G04), y los habilitadores que sostienen a todos: inteligencia empresarial (T01), inteligencia artificial (*artificial intelligence*, IA) y automatización (T03), tecnología y datos (T09) y finanzas y tesorería (T10). T10, T01 y T09 entran con interfaces mínimas; T03 entra con el piloto.

¿Por qué esos? Porque **primero se mide el resultado y después se trabaja sobre sus causas**. Sin S01 no hay EBITDA reconocible; sin S02 y S03 no se sabe de dónde viene; sin D02, nadie facilita el comité del segundo martes. T01, T09 y T10 están porque sin datos limpios y sin caja no hay nada que medir, y G01, G04, I05 y T03 porque el piloto los necesita.

*Diagrama: **La línea de tiempo.** Un diagrama de Gantt de enero de 2027 a marzo de 2028. Cinco barras de olas: la 0 en enero, la 1 de febrero a abril, la 2 de mayo a julio, la 3 de agosto a octubre y la 4 de noviembre de 2027 a marzo de 2028. Debajo, el piloto de retención, de trece semanas (1 de febrero al 2 de mayo). Seis hitos numerados: las metas del 4 de enero, el primer cierre conciliado del 10 de febrero, la ampliación del piloto del 10 de mayo, el arbitraje de D04 del 20 de septiembre, el informe de aceptación del 9 de noviembre y la revisión de arquitectura de marzo de 2028.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/54-la-hoja-de-ruta.html#54-diagrama-1))

### El piloto de retención

Dentro de la ola 1 hay un proyecto con vida propia: el **piloto** (*pilot*) de retención, del lunes 1 de febrero al domingo 2 de mayo de 2027, trece semanas. Un piloto es una prueba pequeña, real y reversible de algo que se piensa ampliar. Se eligió I02 porque cumplía cuatro condiciones que el diagrama siguiente compara con I01, la otra candidata:

*Diagrama: **Por qué la retención fue el piloto.** Dos columnas, I02 y I01, comparadas en cinco filas. La meta: I02 tiene un límite estricto de churn y I01 una meta de ritmo del 5 %. El control: en I02 hay 6.000 clientes de riesgo alto que se pueden sortear en tratados y control; en I01 la restricción la pone la instalación (G03). Las dependencias: I02 usa a G01, G04, I05 y T03, que ya funcionaban; I01 depende de G03, que tarda meses en crecer. El tiempo hasta la evidencia: 13 semanas contra varios meses. El costo de equivocarse: US$38.000 de intervenciones reversibles contra ventas que luego no se pueden instalar.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/54-la-hoja-de-ruta.html#54-diagrama-2))

El diseño fue el de un experimento: de 6.000 clientes de riesgo alto, **4.800 recibieron las intervenciones** (llamada proactiva, visita preventiva, oferta de ajuste de plan) y **1.200 quedaron como grupo de control** (*control group*: clientes comparables que no reciben la intervención), elegidos al azar. Si se compara el 6,0 % de bajas de los tratados con el 9,5 % de los de control, la diferencia son 3,5 puntos porcentuales (pp), con un intervalo de 1,7 a 5,3 pp que no incluye el cero. Ese intervalo permitió decir algo honesto: la retención **funciona**, aunque no se sabe con exactitud cuánto. Un piloto no se mide por si «salió bien» sino por si deja una respuesta que pueda auditar otro. El diseño completo está en el capítulo [23](https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html).

El **lunes 10 de mayo** el comité decidió (`DEC-I02-002`) ampliar el programa a las ocho centrales, con un 5 % de clientes de control permanente: así la prueba nunca termina del todo. Esa decisión es el criterio de salida de la ola 1.

Otros sistemas de la ola dejaron su propio hito. El primer cierre conciliado de S01 salió el **miércoles 10 de febrero**: la diferencia de enero con el libro mayor era de US$25.000 y a septiembre llegó a US$100. La primera apertura del gasto operativo (OPEX, *operating expenditure*) de S03 salió el mismo mes. Y el **1 de marzo** I05 avisó la subida de precio que entró en vigor el 1 de abril (`DEC-I05-001`, decidida el 9 de febrero).

## Ola 2: intervenciones y aprendizaje; los agentes primero en modo sombra

**Del lunes 3 de mayo al viernes 30 de julio.** Ocho sistemas: I01 (adquisición), I03 (expansión), I04 (reactivación), I08 (aseguramiento de ingresos), G03 (instalaciones), T08 (mejora continua), D03 (asignación de recursos) y D04 (coordinación operativa). Es la ola de las **palancas**: los sistemas que mueven el ingreso, más los que reparten lo que falta, que es la capacidad.

En esta ola aparece el principio que gobierna a los agentes de IA: primero van en **modo sombra** (*shadow mode*). Un agente en modo sombra hace su trabajo completo, pero sus resultados no se aplican: se comparan con lo que hizo el equipo humano. Cuando coinciden durante un período acordado, pasa a **modo asistido** (propone, una persona aprueba) y solo después, si el riesgo lo permite, a modo autónomo con límites. Fue el camino del predictor de abandono de I02, en sombra desde enero, que durante el piloto señaló los clientes de riesgo mientras una persona decidía a quién llamar; y es el que siguen los agentes de I08, que buscan fugas entre la red y la factura (capítulo [29](https://aaramirez.github.io/telco-red-de-sistemas/29-i08-aseguramiento-de-ingresos.html)). Las reglas de autonomía están en el capítulo [40](https://aaramirez.github.io/telco-red-de-sistemas/40-t03-ia-y-automatizacion.html).

Aquí también se hace visible la restricción que enseñó el año: G03 (instalaciones) tiene una capacidad publicada cada lunes (de 1.800 altas al mes en enero a 2.800 en diciembre), y I01 puede vender más de lo que G03 instala. Es la razón de que I01 empiece **después** de que el piloto de I02 pruebe el método y **junto** a G03, y no antes. El **criterio de salida** de la ola 2 es que cada palanca tenga una medición de efecto y su tablero propio. A diciembre, seis de los ocho sistemas estaban en la etapa 5 o más; I08 y T08 seguían en la 4, observables pero todavía sin efecto medido.

## Ola 3: costos, servicios e integración

**Del lunes 2 de agosto al viernes 29 de octubre.** Doce sistemas, los más variados: los de gasto (G02 mantenimiento, G05 productividad, G06 operación tecnológica, G07 abastecimiento, G08 eficiencia administrativa), los habilitadores restantes (T02 desarrollo del talento, T04 innovación, T05 experiencia del cliente, T06 riesgos y cumplimiento, T07 infraestructura y activos) y los dos de desarrollo (I06 mercados, I07 productos).

Son los sistemas con **menos urgencia y más interdependencia**: casi todos son proveedores de otros (G02 repara lo que cuida I02, T02 forma a las personas de todos). Por eso esperan: sin saber qué piden los sistemas de las olas 1 y 2, sus contratos serían suposiciones. La palabra clave de esta ola es **integración**: aquí es donde se escriben los **contratos de interfaz** (*interface contract*, el compromiso escrito entre quien entrega y quien recibe) entre los que ya operan y los que empiezan, y donde se hace la revisión transversal del capítulo [53](https://aaramirez.github.io/telco-red-de-sistemas/53-la-revision-transversal.html), del 13 al 29 de octubre.

El **criterio de salida** de la ola 3 es esa revisión: nadie por encima del 100 % de capacidad (salvo un caso pendiente, el de Fabián Mora al 105 %), el puente de EBITDA cerrado contra el libro y las relaciones con sus dos extremos. Pasó con reservas, y con un informe firmado el **9 de noviembre**.

## Ola 4: gobierno adaptativo y escala

**Del lunes 1 de noviembre de 2027 al viernes 31 de marzo de 2028.** Solo tres sistemas empiezan, pero son los de más alto nivel: **S00** (generación de valor, que fija los pisos), **D01** (dirección estratégica) y **D05** (evaluación y adaptación). T08 (aprendizaje y mejora), que empezó en la ola 2, se integra a ellos en esta ola. Son los últimos porque **adaptar** solo tiene sentido cuando hay resultados que adaptar. Con ellos el modelo se cierra en lo que dice el capítulo [12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html): una dirección que revisa sus propias metas y una arquitectura que cambia por procedimiento.

La ola 4 es también la de **la escala**: pasar del programa a la operación diaria. El programa sigue costando lo mismo hasta marzo de 2028, pero su meta es dejar un núcleo permanente: el comité del segundo martes (D02), el registro de la plataforma (capítulo [55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html)) y las revisiones trimestrales de D05. En marzo de 2028, D05 hace la primera revisión de arquitectura y decide qué relaciones nuevas entran al mapa (las dos propuestas del capítulo 53) y si G05 y G08 se fusionan (capítulo [57](https://aaramirez.github.io/telco-red-de-sistemas/57-criticas-y-limites.html)).

### Dónde estaba cada sistema a diciembre de 2027

La hoja de ruta no es una promesa de que cada ola cierra con todos sus sistemas en la etapa 8. El cuadro siguiente muestra la etapa que **cerró** cada sistema a diciembre de 2027, por la ola en que empezó:

*Diagrama: **Los 35 sistemas por ola, con su etapa a diciembre de 2027.** Cuatro columnas con las 12, 8, 12 y 3 fichas de los sistemas de cada ola. Cada ficha lleva el identificador y la etapa cerrada (de 1 a 8). Cuatro sistemas están en la etapa 7 (S01, T01, T10 y D02), siete en la 6, siete en la 5, seis en la 4, cinco en la 3 y seis en la 2; ninguno llegó a la 8. Los colores indican la categoría: S resultado, I ingresos, G gastos, T habilitador, D gobierno.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/54-la-hoja-de-ruta.html#54-diagrama-3))

La **etapa media** es de 4,46 sobre 8. Ningún sistema está en la etapa 8 (adaptativo) y es lo esperable: un sistema adaptativo es el que cambió su propia meta por evidencia, y eso requiere un ciclo completo de aprendizaje. Los seis sistemas de la etapa 2 (S00, I06, I07, T04, D01 y D05) son los que empezaron al final: I06, I07 y T04 en la ola 3 y los otros tres en la ola 4, que recién abrió en noviembre.

## Lo que no se hace: un proyecto único, una reorganización de golpe o 35 expedientes antes de operar

Hay tres formas muy tentadoras de implantar un modelo como este, y las tres se descartaron explícitamente en la reunión del 4 de enero.

**Un proyecto único con fecha de fin.** Un programa de quince meses con un solo gerente, un solo plan y un solo «go-live» tiene un problema: si el diseño de S01 estaba mal, se descubre en el mes quince. Con olas, el error de S01 aparece en febrero, cuando cuesta una reunión. Además, un proyecto con fecha de fin deja de existir cuando se acaba el presupuesto, y un modelo de gestión no debería acabarse.

**Una reorganización de golpe.** El modelo no cambia el organigrama: nadie cambia de jefe ni de área. Lo que cambia es **qué se mide, quién responde por qué y cómo se decide entre áreas**. Si el primer día se mezclara con una reorganización, nadie sabría si lo que mejora o empeora se debe al modelo o al cambio de jefe. Este es el riesgo de la matriz encubierta que discute el capítulo 57.

**Treinta y cinco expedientes completos antes de operar.** Cada expediente completo es un documento de varias páginas, y escribirlos todos antes de usar ninguno produciría 35 documentos desactualizados al día siguiente. El enfoque que se usó es el contrario: **cada sistema entra con el mínimo que le permite operar** (definición de resultado, dueño, un indicador, una relación con contrato) y crece cuando lo necesita. Por eso un sistema en la etapa 3 (diseñado) ya aporta: el expediente está incompleto, pero el tablero se lee.

Esto tiene un costo, que se debe nombrar. Con 33 de las 70 relaciones de proveedor a consumidor, el proveedor empieza en una ola **posterior** a la del consumidor. El consumidor pide algo a alguien que todavía no empezó. La solución es un **acuerdo provisional** (una hoja con qué se pide, cada cuánto y quién responde, sin las pruebas formales) que se convierte en contrato de interfaz cuando el proveedor entra. Es una deuda aceptada, y por eso el capítulo 53 la cuenta en el informe: a octubre había 58 de 77 relaciones firmadas, no 77.

> **Laboratorio interactivo: La secuencia**
>
> Los 35 sistemas, repartidos por olas. Empieza con el plan de Fibra Ejemplo y cuenta las relaciones rotas (el proveedor empieza después que su consumidor). Después prueba las otras tres secuencias y mira el precio de cada una: ¿cuál rompe menos? ¿y cuál deja a S00 último?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/54-la-hoja-de-ruta.html#54-lab-1

El laboratorio muestra algo contraintuitivo. Si ordenas por **proveedores primero**, ninguna relación queda rota, pero necesitas ocho olas, y los resultados quedan al final: S01 en la ola 7 y S00 en la 8. Es lo contrario de lo que pide un programa que quiere ver resultados. Si ordenas por categoría (resultados, ingresos, gastos, habilitadores, gobierno) rompes 48 relaciones, más que el plan. Y si lo haces todo junto, no se rompe nada, pero son 35 sistemas a la vez. El plan de Fibra Ejemplo (33 rotas, cuatro olas, ninguna con más de 12 sistemas) es un **compromiso**, no un óptimo: acepta una deuda a cambio de ver resultados en febrero.

### La práctica: cuenta las relaciones rotas de una secuencia

### Práctica (en la terminal): Contar relaciones rotas y niveles de proveedor

El plan de olas y las 70 relaciones de proveedor a consumidor van dentro del script. Cuéntalas con Python de la biblioteca estándar: cuántas relaciones quedan rotas en el plan, cuántas por ola y cómo sería la secuencia «proveedores primero». Guarda el script como `olas.py`.

```
# Olas de implantación: relaciones rotas y nivel de proveedores primero
OLAS = {
    1: "D02 S01 S02 S03 I02 T01 T09 T10 I05 G01 G04 T03",
    2: "I01 G03 I03 I04 I08 T08 D03 D04",
    3: "G02 G05 G06 G07 G08 T02 T04 T05 T06 T07 I06 I07",
    4: "S00 D01 D05",
}
ola = {s: n for n, ids in OLAS.items() for s in ids.split()}
# Relaciones de proveedor a consumidor (sin las 7 de retroalimentación): "origen>destino"
REL = """S02>S01 S03>S01 S01>S00 I01>S02 I02>S02 I03>S02 I04>S02 I05>S02 I06>I01 I07>I03 I07>I01
I08>S02 I05>I02 G01>I02 G02>G01 G03>I01 G03>I04 G04>I02 G04>I03 G01>S03 G02>S03 G03>S03
G04>S03 G05>S03 G06>S03 G07>S03 G08>S03 G07>G02 G07>G03 G06>G01 G06>I08 G05>G03 G05>G04
T01>S02 T01>S03 T01>I02 T02>G05 T02>I01 T02>G01 T03>I01 T03>I02 T03>G05 T04>I07 T04>I06
T05>I02 T05>G04 T06>D02 T06>T03 T07>G01 T07>G02 T08>D05 T08>G05 T09>T01 T09>T03 T09>G06
T10>I08 T10>D03 T10>S01 D01>D02 D01>D03 D01>S00 D02>S02 D02>S03 D02>S01 D03>S02 D03>S03
D04>I01 D04>I02 D04>G01 D05>D04""".split()
rel = [tuple(r.split(">")) for r in REL]
print(f"Sistemas: {len(ola)}  Relaciones: {len(rel)}")

rotas = [(a, b) for a, b in rel if ola[a] > ola[b]]
print(f"Rotas en el plan: {len(rotas)} de {len(rel)}")
for n in range(1, 5):
    print(f"  Ola {n}: {sum(1 for _, b in rotas if ola[b] == n)} relaciones rotas cuyo consumidor empieza en esa ola")

# Alternativa: proveedores primero (cada sistema un nivel después de su último proveedor)
nivel = {s: 1 for s in ola}
cambio = True
while cambio:
    cambio = False
    for a, b in rel:
        if nivel[b] < nivel[a] + 1:
            nivel[b] = nivel[a] + 1
            cambio = True
olas_n = max(nivel.values())
print(f"\nProveedores primero: {olas_n} olas, rotas: {sum(1 for a, b in rel if nivel[a] > nivel[b])}")
print("  Sistemas por ola:", [sum(1 for v in nivel.values() if v == k) for k in range(1, olas_n + 1)])
print(f"  S01 en la ola {nivel['S01']}, S00 en la ola {nivel['S00']}")
```

```
# Windows
python olas.py

# macOS y Linux
python3 olas.py
```

1. Mueve S00 a la ola 1 en el diccionario `OLAS` y mira cuántas rotas hay ahora y por qué cambian.
2. Mueve `T01` a la ola 3 y mira qué consumidores quedan sin proveedor.
3. Cambia `nivel[b] < nivel[a] + 1` por `nivel[b] < nivel[a]` y observa que, si un sistema puede empezar en la misma ola que su proveedor, el orden «proveedores primero» se colapsa en una sola ola: nadie espera a nadie y ya no hay secuencia.

**Qué observar:** el plan deja 33 de las 70 relaciones rotas, 24 de ellas con un consumidor de la ola 1 que usa a un proveedor posterior. Quien llega primero (S01, S02, I02) es quien más depende de lo que llega después. «Proveedores primero» no rompe ninguna, pero necesita ocho olas con 12, 9, 3, 3, 5, 1, 1 y 1 sistemas, y deja a S00 de último. Nadie lo eligió, porque cambia un problema de coordinación por uno de impaciencia.

### Cuánto cuesta el programa y de dónde sale

El programa cuesta **US$60.000 al mes desde febrero de 2027** (ola 0 se hace con horas que ya se pagaban). De esos 60.000, la mitad son personas y el resto, plataformas y cambio:

| Componente | US$ al mes (miles) |
|---|---|
| Personas del programa: cinco personas de tiempo completo | 30,0 |
| Plataforma de datos y BI (*Business Intelligence*, inteligencia de negocios; T01) | 8,4 |
| Plataforma de agentes de IA (T03) | 4,2 |
| Plataforma de flujos de trabajo (G05) | 4,0 |
| Registro de la plataforma ESM (alojamiento 1,2, licencias 1,0, respaldo, seguridad y soporte 1,2) | 3,4 |
| Gestión del cambio y capacitación en el método | 10,0 |
| **Total** | **60,0** |

*Diagrama: **El costo del programa.** Una barra dividida con los seis componentes de los US$60.000 mensuales (personas 30; datos y BI 8,4; agentes 4,2; flujos 4,0; registro ESM 3,4; gestión del cambio 10) y, debajo, el costo por ola: 180 mil dólares en cada una de las olas 1, 2 y 3 y 120 mil en noviembre y diciembre de la ola 4. En total, 660 mil dólares en 2027.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/54-la-hoja-de-ruta.html#54-diagrama-4))

Por ola, el gasto es de US$180.000 en cada una de las tres primeras (tres meses a 60.000) y US$120.000 en los dos meses de 2027 que corresponden a la ola 4: **US$660.000 en 2027**. Como referencia, en septiembre el programa pesa el 2,4 % del OPEX de Fibra Ejemplo y el 3,7 % de su EBITDA mensual. Entra en el OPEX como una línea aparte, **«programa de implantación»**, que S03 muestra en la apertura mensual de forma visible (capítulo [21](https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html)): nadie debe poder acusar al programa de gastar sin que se vea.

> **En Fibra Ejemplo.** Un operador FTTH (*Fiber To The Home*, fibra hasta el hogar) de la región quiso implantar un tablero de resultados por áreas con un proyecto único: dieciocho meses, un presupuesto cerrado y una fecha de lanzamiento. A los once meses, el tablero salió con definiciones que tres áreas habían cambiado en el camino y con indicadores que nadie quería firmar. Para el siguiente intento, el operador empezó por un solo problema (la baja de clientes en dos barrios), lo midió durante un trimestre con un grupo de control y recién entonces le agregó las áreas vecinas. La segunda versión tardó menos y tuvo más usuarios porque nació de algo que ya funcionaba.

La idea clave: **Se implanta por pilotos integrados, no esperando a tener los 35 expedientes completos.**

### Pruébate

- **¿Qué se hace en la ola 0 si no se implanta nada?**
  Respuesta: Se acuerdan definiciones, fuentes de datos, dueños y metas. Es la ola que evita los desacuerdos de las siguientes: si dos áreas definen distinto el cliente activo, no hay tablero que cuadre.
- **¿Por qué el piloto fue en retención y no en adquisición?**
  Respuesta: Porque I02 tiene un límite estricto, se puede probar con grupo de control, usa sistemas que ya funcionaban y da evidencia en 13 semanas. I01 depende de la capacidad de instalación (G03), que tarda meses en crecer.
- **¿Qué significa que un agente esté en «modo sombra»?**
  Respuesta: Que hace su trabajo completo, pero sus resultados no se aplican: se comparan con lo que hizo el equipo humano. Solo cuando coinciden durante un tiempo pasa a proponer y después a actuar con límites.
- **El plan deja 33 relaciones «rotas». ¿Por qué se acepta?**
  Respuesta: Porque ordenar por proveedores primero eliminaría las rotas pero necesitaría ocho olas y dejaría los resultados al final. Se acepta una deuda, con acuerdos provisionales, a cambio de ver resultados temprano.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Por qué se asignan los clientes al azar a tratados y control, y qué se rompe si los elige una persona?
   Pista: busca «randomized controlled trial» y «random assignment».
2. ¿Qué es el patrón «strangler fig» y cómo se parece a implantar por olas?
   Pista: busca «strangler fig application» de Martin Fowler.
3. ¿Cómo se ordenan tareas que dependen unas de otras, y qué es una dependencia circular?
   Pista: busca «topological sort» y «critical path method».
4. ¿Cómo se decide cuándo un piloto es suficiente para ampliarlo?
   Pista: busca «pilot scale-up criteria» y «intervalo de confianza de una diferencia de proporciones».

### Para saber más

- [Capítulo 10: cómo se implementa un sistema](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) · las ocho etapas y los primeros 90 días
- [Capítulo 23: I02 Retención](https://aaramirez.github.io/telco-red-de-sistemas/23-i02-retencion.html) · el diseño completo del piloto
- [Pilot experiment](https://en.wikipedia.org/wiki/Pilot_experiment) · qué es un piloto y para qué sirve
- [Strangler fig application](https://martinfowler.com/bliki/StranglerFigApplication.html) · reemplazar un sistema por partes, sin apagarlo
