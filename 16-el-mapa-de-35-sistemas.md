---
titulo: "El mapa de 35 sistemas y 77 relaciones"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 16 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# El mapa de 35 sistemas y 77 relaciones

*Una semana después de dibujar el árbol, Alicia Ferrán entra a la sala del tercer piso y encuentra la pared cubierta de tarjetas: una por cada sistema, unidas con hilos de lana de cinco colores. Treinta y cinco tarjetas y setenta y siete hilos. Nadie tiene que explicarle nada: en diez minutos, siguiendo un hilo, encuentra quién le entrega algo a retención y a quién le debe ella. Este capítulo es esa pared: las cinco categorías, los cinco tipos de relación, los sistemas más conectados, los que no reciben nada de nadie, las cinco fronteras que más se confunden y, con una advertencia al final, por qué todo esto es una propuesta y no una norma. Hay dos laboratorios y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

A una semana de que el comité fijó las metas, **Alicia Ferrán**, la gerente de gestión de resultados de **Fibra Ejemplo**, hizo algo poco elegante: cubrió una pared de la sala con tarjetas de cartulina, una por cada sistema que el árbol de valor había hecho aparecer, y las unió con hilos de lana. Cada color de lana era un tipo de relación. **Amalia Cortés**, la directora financiera, que no creía mucho en las paredes, la miró un rato. Después tomó una tarjeta, la de retención, y empezó a contar los hilos que le llegaban. «Nueve —dijo—. Retención tiene nueve vínculos y nadie se lo había contado a la persona que dirige retención.»

Unas siglas y términos para empezar: el **OPEX** (*operating expenditure*) es el gasto operativo; el **MRR** (*monthly recurring revenue*) es el ingreso mensual recurrente; la **IA** (*artificial intelligence*, inteligencia artificial) aparece como un sistema habilitador; el **registro ESM** (*Enterprise System Management*, gestión de sistemas empresariales) es el lugar donde se guardan el mapa y los expedientes, y se describe en el capítulo 55; la **FAS** (*System Architecture Sheet*, ficha de arquitectura del sistema) es la ficha de doce componentes que describe cada sistema (capítulo 9); y el **contrato de interfaz** (*interface contract*) es el acuerdo escrito de una relación entre dos sistemas (capítulo 11).

El mapa que sale de esa pared es el protagonista del resto del caso. Los capítulos 18 a 52 recorren los sistemas uno por uno; este capítulo da la vista completa, para saber **dónde estás parado** cuando leas uno. Es una **propuesta de arquitectura**, y conviene decirlo desde la primera línea: **una propuesta, no una norma**. Fibra Ejemplo es una empresa ficticia; otra empresa llegaría a un mapa parecido pero no igual.

> **Imagínalo así.** Piensa en el mapa del metro de una ciudad. No te dice cuánto mide cada túnel ni de qué color son las paredes de cada estación: te dice **qué estaciones existen, qué líneas las unen y dónde se cambia de línea**. Con eso puedes planear un viaje sin conocer la ciudad. El mapa de sistemas hace lo mismo con la empresa: no describe qué hace cada persona, sino qué sistemas hay, quién le entrega algo a quién y dónde se cruzan las líneas. Y como el mapa del metro, es una simplificación útil, no la ciudad.

## Por qué 35 sistemas no son 35 departamentos

Los 35 sistemas se reparten en seis grupos, cada uno con un papel distinto. La suma ya la viste en el capítulo 14: **1 + 3 + 8 + 8 + 10 + 5 = 35**. Las cinco secciones que siguen recorren los grupos con una línea por sistema.

| Grupo | Cantidad | Identificadores | Papel |
|---|---|---|---|
| **Metasistema** | 1 | S00 | Cuida el valor total de la empresa y arbitra entre resultados que chocan |
| **Resultados económicos** | 3 | S01 a S03 | Integran rentabilidad, crecimiento de ingresos y eficiencia de gastos |
| **Ingresos** | 8 | I01 a I08 | Adquisición, retención, expansión, reactivación, monetización, mercados, productos y aseguramiento de ingresos |
| **Gastos** | 8 | G01 a G08 | Red, mantenimiento, instalaciones, atención, productividad, tecnología, abastecimiento y administración |
| **Habilitadores** | 10 | T01 a T10 | Prestan capacidades a todos: datos, talento, IA, innovación, experiencia, riesgos, activos, aprendizaje, tecnología y finanzas |
| **Gobierno** | 5 | D01 a D05 | Fijan metas, asignan recursos, coordinan y adaptan la estructura |

Una letra por grupo ayuda a leer un identificador sin buscar nada: la **S** es de resultado o «sistema integrador», la **I** de ingresos, la **G** de gastos, la **T** de habilitador y la **D** de dirección o gobierno. Y recuerda lo del capítulo 14: **veinte** de los 35 salen del árbol de valor (S, I y G) y **quince** no (T y D), porque no son ramas del dinero sino de capacidades y decisiones.

Cada sistema es una **unidad de resultado** (un resultado propio, un dueño humano, un ciclo de medir, decidir, intervenir y aprender, y vecinos con quienes se entrega y se recibe), nunca un departamento nuevo. Un gerente de la empresa puede dirigir su área de siempre y, además, ser dueño de un sistema; tiempo parcial de personas en varios sistemas es lo normal.

*Diagrama: **Los 35 sistemas por grupos.** Siete filas, como un edificio: arriba S00; después S01 a S03; I01 a I08; G01 a G08; T01 a T05 y T06 a T10; y abajo D01 a D05. Cada sistema es una pequeña tarjeta con su identificador y un nombre corto, en el color de su grupo. A la izquierda, la etiqueta de cada piso con su cuenta: 1, 3, 8, 8, 10 y 5.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html#16-diagrama-1))

## El metasistema y los tres sistemas de resultados económicos

Arriba de todo está S00, que cuida que la empresa en conjunto valga más, y debajo de él los tres sistemas que cierran el tronco del árbol: rentabilidad, crecimiento y eficiencia. Los cuatro reciben lo que hacen los demás.

| ID | Sistema | Dueño | Su papel en una frase |
|---|---|---|---|
| **S00** | Generación de Valor Empresarial | Alberto Lugo, director general | Cuida el valor total de la empresa y arbitra cuando dos resultados chocan. |
| **S01** | Rentabilidad Operativa | Amalia Cortés, directora financiera | Cierra la cuenta del mes: EBITDA y margen, conciliados línea por línea. |
| **S02** | Crecimiento de Ingresos | Ciro Bermúdez, gerente comercial | Reparte la meta de +5 % entre las palancas de ingresos y sigue el puente de MRR. |
| **S03** | Eficiencia de Gastos Operativos | Emilio Duarte, controller | Consolida las nueve líneas del OPEX y cuenta cada ahorro una sola vez. |

## Ingresos: adquisición, retención, expansión, reactivación, monetización, mercados, productos y aseguramiento

Son los ocho que salen de las palancas y de las líneas del puente de MRR. Cinco mueven un movimiento del puente; I06 e I07 habilitan altas y expansión, e I08 protege lo que ya se factura. Una persona puede ser dueña de más de uno: Mariana Lozano lleva I01 e I04, y Fabián Mora, I05 e I07.

| ID | Sistema | Dueño | Su papel en una frase |
|---|---|---|---|
| **I01** | Adquisición de Clientes | Mariana Lozano, jefa de marketing | Trae clientes nuevos: prospectos, venta y pedido aceptado. |
| **I02** | Retención de Clientes | Renata Silva, líder de retención | Evita bajas actuando sobre sus causas antes de que el cliente se vaya. |
| **I03** | Expansión de Clientes | Arturo León, jefe de clientes residenciales | Sube de plan o agrega adicionales a quien ya es cliente. |
| **I04** | Reactivación de Clientes | Mariana Lozano, jefa de marketing | Trae de vuelta a los exclientes dentro de una ventana de doce meses. |
| **I05** | Monetización | Fabián Mora, jefe de precios y producto | Define los precios y la estructura de los planes. |
| **I06** | Desarrollo de Mercados | Samuel Ponce, gerente de expansión de red | Decide dónde extender la red y qué zonas justifican la inversión. |
| **I07** | Desarrollo de Productos | Fabián Mora, jefe de precios y producto | Diseña los planes y adicionales nuevos que se puedan vender. |
| **I08** | Aseguramiento de Ingresos | Ruth Benítez, analista líder | Busca fugas de facturación: servicios activos que nadie cobra. |

## Gastos: red, mantenimiento, instalaciones, atención, productividad, tecnología, abastecimiento y administración

Cada uno responde por una línea del OPEX, salvo G05, que no tiene línea propia y cuyos ahorros caen en las de los otros. Elisa Navarro, dueña de G05, lo es también de T08.

| ID | Sistema | Dueño | Su papel en una frase |
|---|---|---|---|
| **G01** | Operación de Red | Víctor Montoya, gerente de operaciones de red | Mantiene la red en servicio y diagnostica las fallas recurrentes. |
| **G02** | Mantenimiento | Germán Rojo, jefe de mantenimiento | Reduce las fallas de planta y equipos con preventivo y repuestos. |
| **G03** | Instalaciones | Wilmer Acosta, gerente de campo | Activa a los clientes a tiempo y fija la capacidad de instalación: 1.800 al mes. |
| **G04** | Atención al Cliente | Lidia Paz, gerente de atención | Atiende cada contacto y resuelve el problema a la primera. |
| **G05** | Productividad | Elisa Navarro, líder de mejora operativa | Mejora cómo trabajan cuadrillas y agentes de contacto. |
| **G06** | Operación Tecnológica | Lisandro Neira, jefe de operaciones de tecnología | Mantiene funcionando en producción los servicios de tecnología. |
| **G07** | Abastecimiento y Proveedores | Celia Bustos, jefa de compras | Compra, almacena y negocia con los proveedores. |
| **G08** | Eficiencia Administrativa | Norma Ugarte, gerente de administración | Simplifica trámites, compras internas y cierres. |

## Habilitadores: inteligencia, talento, IA, innovación, experiencia, riesgos, activos, aprendizaje, datos y finanzas

No son ramas del dinero: prestan capacidades a los demás y casi ninguno recibe nada de otros sistemas. Es el grupo donde conviene recordar que un sistema no es un departamento nuevo.

| ID | Sistema | Dueño | Su papel en una frase |
|---|---|---|---|
| **T01** | Inteligencia Empresarial | Lorenzo Gil, jefe de datos y analítica | Produce el dato y el tablero: señales de abandono y pronósticos. |
| **T02** | Desarrollo del Talento | Julia Herrera, gerente de personas | Forma y asigna a las personas que cada sistema necesita. |
| **T03** | Inteligencia Artificial y Automatización | Iván Carrasco, líder de IA y automatización | Presta agentes (observador, predictor, ejecutor) que trabajan dentro de otros sistemas. |
| **T04** | Innovación | Sara Fajardo, líder de innovación | Prueba ideas nuevas en pequeño antes de que otro sistema las adopte. |
| **T05** | Experiencia del Cliente | Paloma Ríos, jefa de experiencia del cliente | Diseña y mide la experiencia a lo largo de todo el recorrido. |
| **T06** | Gestión de Riesgos y Cumplimiento | Mercedes Lara, oficial de riesgos y cumplimiento | Fija los límites regulatorios, de seguridad y de riesgo. |
| **T07** | Gestión de Infraestructura y Activos | Gustavo Lema, jefe de activos e inventario de red | Lleva el inventario de la planta y de los equipos. |
| **T08** | Aprendizaje y Mejora Continua | Elisa Navarro, líder de mejora operativa | Convierte la evidencia de las intervenciones en lecciones y mejoras. |
| **T09** | Tecnología y Datos | Fernando, gerente de tecnología | Diseña la arquitectura, los datos y las integraciones. |
| **T10** | Gestión Financiera y Tesorería | Esther Campos, contralora y tesorera | Cobra, paga y concilia: caja, incobrables y medición contable. |

## Gobierno: dirección, resultados, recursos, coordinación y adaptación

Los cinco fijan metas, reparten recursos y resuelven choques. Alberto Lugo preside D01, además de S00, y Amalia Cortés lleva D03 además de S01.

| ID | Sistema | Dueño | Su papel en una frase |
|---|---|---|---|
| **D01** | Dirección Estratégica | Alberto Lugo, director general | Fija la estrategia y las metas de la empresa. |
| **D02** | Gestión de Resultados | Alicia Ferrán, gerente de gestión de resultados | Mantiene los contratos de resultados y el seguimiento mensual. |
| **D03** | Asignación de Recursos | Amalia Cortés, directora financiera | Reparte presupuesto y personas entre los sistemas. |
| **D04** | Coordinación y Resolución de Conflictos | Osvaldo Reyes, director de operaciones | Destraba las prioridades entre sistemas, los lunes a las 9:00. |
| **D05** | Evaluación y Adaptación Organizacional | Silvana Ocampo, arquitecta de sistemas | Revisa si el mapa sirve y propone redibujarlo. |

## Las 77 relaciones, por tipo, y los sistemas más conectados

### Setenta y siete relaciones en cinco tipos

Entre los 35 sistemas hay **77 relaciones**. Cada una tiene un origen (quien entrega), un destino (quien recibe), un tipo y una etiqueta corta. Los **cinco tipos** y cuántas hay de cada uno (el capítulo 11 explica cómo se redacta el contrato de interfaz de cada una):

| Tipo | Letra | Cantidad | Qué significa | Ejemplo |
|---|---|---|---|---|
| **Financiera** | f | 2 | Se suma en el estado de resultados | Crecimiento de ingresos suma a rentabilidad (S02 → S01) |
| **Contribución** | p | 25 | Aporta a un resultado ajeno | Retención aporta a crecimiento de ingresos (I02 → S02) |
| **Habilitación** | h | 31 | Presta una capacidad para trabajar | IA y automatización presta agentes a retención (T03 → I02) |
| **Gobierno** | g | 12 | Fija metas, recursos o reglas | Gestión de resultados fija el contrato de crecimiento (D02 → S02) |
| **Retroalimentación** | e | 7 | Devuelve evidencia para aprender | Retención devuelve la evidencia de sus intervenciones (I02 → T08) |

Tres cosas sobresalen de estas cuentas. **Primero**, hay solo **dos** relaciones financieras: son las dos que cierran el tronco del árbol (ingresos suman, gastos restan). Todo lo demás es otra cosa, y por eso en el capítulo 14 se insistió en que solo las relaciones de fórmula se suman. **Segundo**, la mayoría (31 de 77) son de **habilitación**: más de un tercio del mapa es «alguien le presta algo a alguien». **Tercero**, solo hay **siete** relaciones de **retroalimentación** (*feedback*: lo que vuelve de una acción para aprender), más de la mitad de las doce de gobierno, pero muy lejos de las de habilitación: el mapa sabe repartir metas mejor que recoger lo aprendido, y ese desbalance se discute en el capítulo 57.

Cada relación se lee en un sentido: **de origen a destino**. «T03 → I02» dice que IA y automatización **entrega** algo (agentes de retención) a Retención, que lo **recibe**. Una misma relación no se lee al revés: Retención no le entrega agentes a nadie; si algo vuelve, es otra relación (por ejemplo, la 73, de evidencia).

*Diagrama: **Cinco tipos de relación.** Cinco filas, una por tipo, con su estilo de línea y su cuenta. Financiera, trazo grueso del color de acento, 2 relaciones. Contribución, trazo continuo verde, 25. Habilitación, trazo continuo naranja, 31. Gobierno, trazo oscuro, 12. Retroalimentación, trazo punteado gris, 7. En cada fila, un ejemplo real del mapa con su origen, su destino y su etiqueta, y al pie la suma: 2 + 25 + 31 + 12 + 7 = 77.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html#16-diagrama-2))

> **Laboratorio interactivo: El grafo navegable**
>
> Toca un sistema del mapa y mira quién le entrega algo y a quién le entrega. Las relaciones se colorean por tipo. Prueba con retención (I02), con crecimiento de ingresos (S02) y con tecnología y datos (T09): ¿cuál tiene más relaciones? ¿cuáles reciben algo de gobierno?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html#16-lab-1

### Cómo se lee el mapa: entradas, salidas y grado

Una relación es un hilo; un sistema es una tarjeta con hilos que llegan y que salen. Dos números describen a cualquiera:

- **Entradas**: cuántas relaciones **llegan** a él (qué recibe y de quién).
- **Salidas**: cuántas **salen** (qué entrega y a quién).
- **Grado**: la suma de las dos.

Con ellas se puede leer el mapa sin conocer cada sistema. Un sistema con **muchas entradas** depende de muchos vecinos: si uno de ellos falla, se nota. Uno con **muchas salidas** es un proveedor: si falla él, se afecta a varios. Y uno con **pocas de las dos** está aislado, y eso merece una pregunta.

Cuatro formas de leer una relación, de la más sencilla a la más útil:

1. **Quién me entrega.** Las entradas de un sistema son sus proveedores. Retención recibe, entre otros, agentes de IA (T03), señales de abandono (T01), calidad de la red (G01) y resolución de problemas (G04).
2. **A quién le entrego.** Las salidas son sus clientes internos. Retención le entrega a crecimiento de ingresos (S02) y le devuelve evidencia a aprendizaje y mejora (T08).
3. **Quién decide sobre mí.** Las de tipo gobierno (g) son las que fijan el marco: metas, presupuesto, reglas.
4. **Qué pasa si fallo.** Siguiendo las salidas, sin contar la retroalimentación, se llega al resultado: cualquier sistema, salvo S00 (que está por encima de S01 y solo recibe), alcanza finalmente la rentabilidad (S01).

Un ejemplo para ver las cuatro lecturas juntas. Siguiendo la entrada **G01 → I02** («calidad de la red»), el proveedor es operación de red y el cliente interno es retención; el sistema que decide es D04, que resuelve los conflictos entre ambos; y si G01 falla, retención pierde la causa más grande de bajas (450 de 1.500 al mes). Con una sola línea del mapa se responde a las cuatro preguntas, y por eso el mapa sirve como índice para entrar a los expedientes sin perderse.

### La práctica: lee el mapa con código

### Práctica (en la terminal): Cargar las 77 relaciones y calcular grado, tipos y alcance

Con Python de la biblioteca estándar vas a leer las 77 relaciones del mapa, contar cuántas hay de cada tipo, hallar los sistemas más conectados y los que no reciben nada, y comprobar si un sistema llega al resultado; adelanta lo que verás en las dos subsecciones siguientes. Guarda el script como `mapa.py`.

```
from collections import Counter, defaultdict

RELACIONES = """
    S02>S01:f,S03>S01:f,S01>S00:p,I01>S02:p,I02>S02:p,I03>S02:p,I04>S02:p,I05>S02:p,
    I06>I01:p,I07>I03:p,I07>I01:p,I08>S02:p,I05>I02:p,G01>I02:p,G02>G01:p,G03>I01:p,
    G03>I04:p,G04>I02:p,G04>I03:p,G01>S03:p,G02>S03:p,G03>S03:p,G04>S03:p,G05>S03:p,
    G06>S03:p,G07>S03:p,G08>S03:p,G07>G02:h,G07>G03:h,G06>G01:h,G06>I08:h,G05>G03:h,
    G05>G04:h,T01>S02:h,T01>S03:h,T01>I02:h,T02>G05:h,T02>I01:h,T02>G01:h,T03>I01:h,
    T03>I02:h,T03>G05:h,T04>I07:h,T04>I06:h,T05>I02:h,T05>G04:h,T06>D02:h,T06>T03:h,
    T07>G01:h,T07>G02:h,T08>D05:h,T08>G05:h,T09>T01:h,T09>T03:h,T09>G06:h,T10>I08:h,
    T10>D03:h,T10>S01:h,D01>D02:g,D01>D03:g,D01>S00:g,D02>S02:g,D02>S03:g,D02>S01:g,
    D03>S02:g,D03>S03:g,D04>I01:g,D04>I02:g,D04>G01:g,S01>D05:e,S02>D02:e,S03>D02:e,
    I02>T08:e,I01>T08:e,G01>T08:e,D05>D01:e,D05>D04:g
""".replace("\n", "").replace(" ", "")

aristas = [(r[:3], r[4:7], r[8]) for r in RELACIONES.split(",")]   # (origen, destino, tipo)
print(f"{len(aristas)} relaciones entre {len({a for o, d, t in aristas for a in (o, d)})} sistemas")

por_tipo = Counter(t for _, _, t in aristas)
nombres = {"f": "financiera", "p": "contribución", "h": "habilitación", "g": "gobierno", "e": "retroalimentación"}
for t, n in por_tipo.most_common():
    print(f"  {nombres[t]:18} {n}")

entran, salen = defaultdict(int), defaultdict(int)
for o, d, t in aristas:
    salen[o] += 1
    entran[d] += 1
grado = {s: entran[s] + salen[s] for s in set(entran) | set(salen)}
print("\nLos más conectados:")
for s, g in sorted(grado.items(), key=lambda x: (-x[1], x[0]))[:5]:
    print(f"  {s}: {g} relaciones ({entran[s]} entran, {salen[s]} salen)")

sin_entradas = sorted(s for s in salen if entran[s] == 0)
print("\nSin ninguna relación de entrada:", ", ".join(sin_entradas))

def alcanza(origen, destino, ignorar="e"):
    vistos, pila = set(), [origen]
    while pila:
        s = pila.pop()
        if s == destino:
            return True
        for o, d, t in aristas:
            if o == s and t != ignorar and d not in vistos:
                vistos.add(d)
                pila.append(d)
    return False

for s in ("I02", "G03", "T09", "D05"):
    print(f"¿{s} llega a S01 (sin contar retroalimentación)?", alcanza(s, "S01"))
```

```
# Windows
python mapa.py

# macOS y Linux
python3 mapa.py
```

1. Confirma que hay 77 relaciones entre 35 sistemas y que las de habilitación son 31.
2. Cambia `("I02", "G03", "T09", "D05")` por otros sistemas, como `("G07", "T10")`.
3. Agrega una relación nueva (por ejemplo, `T01>I05:h`, datos de elasticidad para monetización) y mira qué pasa con la lista de sistemas sin entradas.

**Qué observar:** el sistema con más relaciones es S03, con 13, y no retención; sin embargo retención, con 9, es el sistema operativo más conectado. Hay diez sistemas sin entradas, y al agregar `T01>I05:h` el de monetización sale de la lista: una relación nueva puede cerrar una brecha del mapa. Y desde cualquier sistema, salvo S00, sin contar la retroalimentación, se llega a S01: el mapa está **conectado** hacia el resultado.

### Los sistemas más conectados

Contados los hilos, estos son los cinco sistemas con más relaciones:

| Sistema | Grado | Entran | Salen | Por qué tantos |
|---|---|---|---|---|
| **S03** Eficiencia de gastos | 13 | 11 | 2 | Recibe los ocho gastos, más analítica, gobierno y presupuesto |
| **S02** Crecimiento de ingresos | 11 | 9 | 2 | Recibe seis de los ocho sistemas de ingresos, más datos, gobierno y recursos |
| **I02** Retención | 9 | 7 | 2 | Recibe de red, atención, precio, datos, IA, experiencia y gobierno |
| **G01** Operación de red | 8 | 5 | 3 | Recibe mantenimiento, tecnología, talento, infraestructura y gobierno |
| **I01** Adquisición | 8 | 6 | 2 | Recibe mercados, productos, instalaciones, talento, IA y gobierno |

No es casualidad que los dos de más grado sean S03 y S02: son los **integradores**, que reciben lo que hacen los demás. Lo que sí merece mirarse es **retención, con nueve relaciones**. Es la palanca del árbol que más pesa en las metas del capítulo 15 y también la más dependiente: pide red, atención, precio, datos, IA y experiencia, y todos esos proveedores tienen sus propias prioridades. Eso explica por qué una meta de retención no se cumple solo con un área de retención. Y explica el capítulo 17, que muestra cómo se organiza el expediente de un sistema con tantas dependencias.

### Los sistemas que no reciben nada

Hay **diez sistemas con cero relaciones de entrada**: monetización (I05), abastecimiento (G07), eficiencia administrativa (G08), y los habilitadores talento (T02), innovación (T04), experiencia del cliente (T05), riesgos y cumplimiento (T06), infraestructura y activos (T07), tecnología y datos (T09) y finanzas y tesorería (T10). Tres lecturas distintas, no una:

- **Los habilitadores de base** (T02, T07, T09, T10) son **cimientos**: dan sin pedir. Tiene lógica que talento y datos no necesiten nada de los sistemas que sirven. Pero ojo: si T09 (tecnología y datos) falla, caen T01, T03 y G06, y por ellos el resto.
- **Los de apoyo** (G07, G08) son **proveedores de la operación**. Abastecimiento y administración sirven y reciben poco: sus reglas vienen de afuera (políticas, presupuesto), no de otros sistemas.
- **Monetización** (I05) es el caso incómodo. Fija precios y planes, pero según el mapa **no recibe nada**: ni datos de elasticidad (T01), ni la evidencia de qué pasó con el último cambio (T08). Es una **brecha del mapa**: la relación existe en la vida real y falta dibujarla. Se discute en el capítulo 26.

Que un sistema no tenga entradas no quiere decir que no necesite nada: quiere decir que **el mapa no registra** que lo reciba. Una entrada faltante es una pregunta, y las preguntas valen.

*Diagrama: **Quién recibe más y quién no recibe nada.** A la izquierda, una barra por cada uno de los cinco sistemas más conectados, con el grado dividido en entradas y salidas: S03 (11 y 2), S02 (9 y 2), I02 (7 y 2), G01 (5 y 3) e I01 (6 y 2). A la derecha, diez tarjetas con borde punteado para los sistemas sin entradas: I05, G07, G08, T02, T04, T05, T06, T07, T09 y T10, marcados «dan sin recibir» o «brecha del mapa», este último en el caso de I05.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html#16-diagrama-3))

> **Laboratorio interactivo: ¿Quién depende de quién?**
>
> Quita un sistema del mapa y mira qué le pasa al resto: quién pierde proveedores, quién se queda sin ninguno y cuánto de la cadena se afecta aguas abajo. Prueba quitando tecnología y datos (T09), luego retención (I02) y luego abastecimiento (G07): ¿cuál es el que más sistemas deja sin proveedor?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/16-el-mapa-de-35-sistemas.html#16-lab-2

### Una dependencia se lee con tres preguntas

Para cualquier relación del mapa hay tres preguntas que la ponen a prueba, y se hacen siempre en este orden. Con una de las 77 como ejemplo, la 18 (**G04 → I02**, que el mapa etiqueta «problemas resueltos»):

1. **¿Qué se entrega, exactamente?** No «apoyo», sino un objeto concreto. Aquí: todo cliente que menciona la baja en un contacto con atención. Si no se puede nombrar, el hilo es una vaga amistad.
2. **¿Con qué calidad y a qué ritmo?** Un plazo, un formato, una definición. Es el **contrato de interfaz** (*interface contract*) del capítulo 11, aquí `CI-R018`: ese cliente pasa a la cola de retención **en el mismo contacto**, no al día siguiente.
3. **¿Qué pasa si no llega?** Si la respuesta es «nada», la relación sobra; si es «se pierde una meta», hay que protegerla. Si atención deja ir sin aviso a quien dijo que se iba, retención pierde su última oportunidad de actuar, y atención ya es la causa principal de 255 bajas al mes (el 17 % de las de hoy).

Estas tres preguntas son el germen de la FAS del capítulo 9 y de los expedientes que vienen. Y se pueden hacer sobre todas las relaciones del mapa en una tarde con las personas correctas, que es lo que hizo Alicia con sus tarjetas.

> **En la práctica.** **Dónde vive el mapa.** El mapa deja de ser una pared cuando se guarda en un **registro**: dos tablas, una de sistemas (ID, nombre, categoría, dueño, estado) y otra de relaciones (ID, origen, destino, tipo, etiqueta, estado). Es la misma idea de un **grafo dirigido** (*directed graph*): puntos (nodos) y flechas (aristas). Se puede guardar en una hoja de cálculo, en una base de datos relacional como PostgreSQL o en una base de grafos como Neo4j, y se dibuja con herramientas como Graphviz o Mermaid (solo ejemplos del mercado a diciembre de 2026). Lo importante no es la herramienta sino que **cada cambio al mapa quede con fecha y autor**, como cualquier otro documento de gestión. El registro ESM del capítulo 55 hace esto.

## Las fronteras dudosas: G05 y G08, G06 y T09, I03 e I05, T05 y G04, T08 y D05

Los sistemas se tocan, y en algunos pares la línea entre ambos es fina. Estas son las cinco fronteras que más generan discusiones. Cada una tiene una **regla de desempate** en una frase.

| Frontera | Pregunta que decide | Regla |
|---|---|---|
| **G05 Productividad / G08 Eficiencia administrativa** | ¿Se trata de cómo trabajan las personas o de un procedimiento administrativo? | G05 mejora el trabajo de cuadrillas y agentes de contacto; G08 simplifica trámites, compras internas y cierres |
| **G06 Operación tecnológica / T09 Tecnología y datos** | ¿Se trata de mantener funcionando o de diseñar? | G06 opera los servicios en producción; T09 diseña la arquitectura, los datos y las integraciones |
| **I03 Expansión / I05 Monetización** | ¿Se vende más a quien ya es cliente o se estructura el precio? | I03 sube de plan al cliente existente; I05 define precios y la estructura de planes |
| **T05 Experiencia del cliente / G04 Atención al cliente** | ¿Se diseña y mide la experiencia o se atiende y se resuelve? | T05 diseña y mide la experiencia en todo el recorrido; G04 atiende cada contacto y resuelve |
| **T08 Aprendizaje y mejora / D05 Evaluación y adaptación** | ¿Mejora cómo se opera o rediseña qué sistemas existen? | T08 mejora la forma de operar; D05 rediseña la estructura del propio mapa |

Dos cosas más sobre estas fronteras. **Los ahorros se cuentan una sola vez**: si G05 y G08 reclaman el mismo ahorro por el mismo trabajo, el mapa pide que el dueño del renglón del OPEX lo lleve, y el otro lo registre como contribución. Y estos desempates son **provisionales**: están marcados como pendientes de validación por la coordinación (D04) y por la evaluación (D05). Si una frontera genera disputas durante un año, es señal de que hay que redibujarla, no de que alguien lo hace mal.

### Una propuesta, no una norma

El mapa de este capítulo tiene un defecto honesto que conviene declarar: **todos sus elementos son propuestas por validar**. Cada uno de los 35 sistemas y de las 77 relaciones está marcado «propuesta por validar» en el registro, y eso significa tres cosas concretas.

- **Los números son una elección**, no una ley. Que sean 35 y no 20 o 60 depende de un criterio de granularidad: lo bastante pequeños para tener un dueño, lo bastante grandes para tener un resultado propio. Otra empresa dibujaría otro mapa con ese mismo criterio.
- **Las relaciones faltantes son más probables que las sobrantes.** Ya viste que monetización no recibe nada. Es de esperar que, al implantar, aparezcan relaciones que el mapa no vio. Cada una se agrega con un procedimiento, no con un martillo.
- **La estructura puede cambiar y debe poder cambiar.** Esa es la razón de ser de D05, el sistema que evalúa y adapta. Si un sistema nunca cumple su resultado, o si dos sistemas siempre pelean, la propuesta es que el mapa cambie.

Una buena regla: usa el mapa para **hacer preguntas**, no para resolver disputas. «Según el mapa, retención recibe de atención» no zanja nada; «¿qué recibe retención de atención y con qué calidad?» sí. Y recuerda que **nada de esto es un organigrama**: ningún hilo de lana dice quién manda sobre quién, dice quién le entrega qué a quién.

> **En Fibra Ejemplo.** Cuando **Alicia** terminó la pared, **Osvaldo Reyes**, el director de operaciones, hizo la primera objeción: «mantenimiento y operación de red son lo mismo». Alicia no discutió: tomó las dos tarjetas y contó los hilos. Mantenimiento tenía una relación hacia red de tipo «confiabilidad de activos»; es decir, el mapa ya decía que **entrega** algo concreto a red y no al revés. «Si fueran lo mismo —dijo—, no necesitarían hilo.» Osvaldo se rió y anotó en su libreta una pregunta: ¿qué le entrega mantenimiento a red, con qué plazo y qué pasa si no llega?

La idea clave: **El mapa sale del árbol de valor y muestra dependencias; cada nodo es un resultado, no un departamento.**

### Pruébate

- **¿Cuántos sistemas, cuántas relaciones y cuántos tipos hay en el mapa?**
  Respuesta: 35 sistemas (1 + 3 + 8 + 8 + 10 + 5), 77 relaciones y 5 tipos: financiera (2), contribución (25), habilitación (31), gobierno (12) y retroalimentación (7).
- **¿Qué significa que un sistema tenga muchas entradas?**
  Respuesta: Que depende de muchos proveedores: si uno falla, se nota. Retención, con 7 entradas, es el caso típico entre los sistemas operativos.
- **¿Por qué monetización (I05) no recibe ninguna relación en el mapa y qué se hace con eso?**
  Respuesta: Porque el mapa no dibujó sus proveedores, aunque en la vida real los tiene (datos de elasticidad, evidencia de cambios previos). Es una brecha del mapa: se agrega la relación con un procedimiento.
- **¿Por qué se dice que el mapa es «una propuesta, no una norma»?**
  Respuesta: Porque sus 35 sistemas y 77 relaciones están por validar, otra empresa dibujaría otro mapa con el mismo criterio, y existe un sistema (D05) cuya tarea es adaptarlo.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es la centralidad de un nodo en una red y en qué se distingue del grado?
   Pista: busca «betweenness centrality».
2. ¿Qué dice la ley de Conway sobre la relación entre la estructura de una organización y la de sus sistemas?
   Pista: busca «Conway's law».
3. ¿Qué es un mapa de capacidades y en qué se parece y en qué se diferencia de este mapa de sistemas?
   Pista: busca «business capability map».
4. ¿Qué es una matriz de estructura de diseño (DSM) y cómo muestra las dependencias entre componentes?
   Pista: busca «design structure matrix».

### Para saber más

- [Capítulo 11: interfaces y contratos](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html) · cómo se escribe cada relación
- [Capítulo 14: el árbol de valor](https://aaramirez.github.io/telco-red-de-sistemas/14-el-arbol-de-valor.html) · de dónde salen los sistemas
- [Directed graph](https://en.wikipedia.org/wiki/Directed_graph) · el grafo dirigido, en términos generales
- [Conway's law](https://en.wikipedia.org/wiki/Conway%27s_law) · por qué estructura y sistema se parecen
