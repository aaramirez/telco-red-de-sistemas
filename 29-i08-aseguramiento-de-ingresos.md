---
titulo: "I08 Aseguramiento de Ingresos"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 29 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/29-i08-aseguramiento-de-ingresos.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# I08 Aseguramiento de Ingresos

*En julio de 2027 Ruth Benítez cruza por primera vez dos listas que nadie había puesto juntas: los clientes con servicio activo en la red y los clientes con factura. En la primera hay un Diego Fuentes que navega desde hace meses sin que nadie le cobre; en la segunda, una Nora Vidal a quien siguen facturando un servicio que ya no tiene. Este capítulo es el expediente de I08, el sistema que cierra esas fugas entre la orden, el servicio, la factura y el cobro: su resultado, sus causas, sus intervenciones, sus personas y agentes, sus interfaces y cómo se implanta paso a paso. Harás dos laboratorios y una práctica, y marcarás la lista de implantación del sistema.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/29-i08-aseguramiento-de-ingresos.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El lunes 12 de julio de 2027, **Ruth Benítez**, analista líder de aseguramiento de ingresos de **Fibra Ejemplo**, corre una consulta que parece trivial: pone lado a lado la lista de líneas activas en la red y la lista de cuentas de facturación, y mira qué sobra en cada una. Sobra, entre otras, una línea de la casa 221, manzana 14, ONT (*Optical Network Terminal*, el equipo de la fibra en la casa) `EJMP0002D221`, en el puerto `0/5/3/30`. Es el cliente 48221, **Diego Fuentes**, Hogar 500, y navega sin factura. En la otra lista sobra la cuenta 48203, **Nora Vidal**, casa 203, manzana 13: la dieron de baja en la red y la siguen facturando. Al día siguiente, martes 13 de julio, el comité de resultados aprueba la primera decisión del sistema, `DEC-I08-001`: esa comparación pasa a ser una conciliación mensual de cuatro cruces, con una regla de oro, investigar antes de corregir.

Fibra Ejemplo es ficticio y sus cifras son ilustrativas. El modelo de 35 sistemas, la ficha de 12 componentes y las ocho etapas son una **propuesta**, no una norma.

## La idea con una analogía, y qué no es este sistema

Piensa en un supermercado: la mercadería que sale por la puerta debería ser igual a la que pasó por caja. Si no coincide, hay **merma**: cosas que se llevaron sin pagar, precios mal puestos en el estante, un código mal leído, una devolución que se registró dos veces. Un telco tiene la misma puerta y la misma caja: lo que sale es el servicio que la red entrega a cada hogar; lo que pasó por caja, lo que se factura. El **aseguramiento de ingresos** (*revenue assurance*) es la disciplina de contar las dos cosas y cerrar la diferencia. Esa diferencia se llama **fuga** (*revenue leakage*), y la herramienta que la encuentra es la **conciliación** (*reconciliation*): comparar dos fuentes que deberían decir lo mismo.

I08 es un **sistema orientado a resultados** (*outcome-oriented system*): el conjunto de personas, agentes, reglas y datos que producen un **resultado** (*outcome*) concreto, aquí el dinero que ya se vendió y entregó y que ahora sí se factura. El capítulo [06](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html) explica por qué un sistema no es un área ni un programa. Qué no es I08:

- **No es cobranza.** Cobrar una factura vencida es trabajo de la tesorería (T10). Una factura que existe y no se paga no es una fuga: es un cobro pendiente.
- **No es la plataforma de facturación.** La opera G06 (operación tecnológica). I08 la mira desde afuera y le pide que cambie cuando encuentra una causa.
- **No es un sistema de software.** El **BSS** (*Business Support System*, sistema de apoyo al negocio, donde viven la facturación y el catálogo) y el **OSS** (*Operations Support System*, sistema de apoyo a las operaciones, donde viven el inventario y las órdenes) son las fuentes de I08, no I08. El curso [«Arquitectura de los sistemas de un telco»](https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html) explica ese software; aquí «sistema» significa otra cosa.
- **No es policía.** Investiga antes de corregir: la mayoría de las fugas nacen en un paso mal conectado, no en una persona.

> **Imagínalo así.** La caja del supermercado no sabe lo que hay en el almacén, ni el almacén lo que se cobró: la merma aparece solo al cruzar los dos registros. Igual pasa con la red y la facturación, correctas cada una en su mundo.

## Ficha ejecutiva

| Campo | Contenido |
|---|---|
| Identidad | I08 Aseguramiento de Ingresos, categoría ingresos, ola 2 (mayo a julio de 2027) |
| Propósito | Encontrar las fugas de dinero entre la orden, el servicio, la factura y el cobro, y cerrarlas con evidencia |
| Dueña del resultado | Ruth Benítez, analista líder de aseguramiento de ingresos |
| Resultado | **MRR** (*Monthly Recurring Revenue*, ingreso recurrente mensual) en fuga: lo que el operador entrega y no factura, o factura mal |
| Línea base | US$31.060 de MRR en fuga el 31 de diciembre de 2026, el 0,74 % |
| Meta del contrato | US$10.000 o menos (≈ 0,2 %) a diciembre de 2028; entrada de servicios sin factura de 25 o menos al mes |
| Situación a diciembre de 2027 | Observable, no efectivo: la fuga medida es de US$49.189, el 0,97 %, y se recuperaron US$5.712 con evidencia |
| Brecha | 49.189 − 10.000 = US$39.189 por cerrar en 2028 |
| Decisión pendiente | `DEC-I08-002`: abrir o no una fila de I08 en el puente de S02 |
| Límites | No cobrar sin investigar; no cobrar retroactivo más de dos ciclos sin decisión de la dueña; no subir el **churn** (la tasa de bajas) de las cuentas regularizadas |
| Próximo criterio de aceptación | La etapa 5: arreglo de origen y regularización del stock operando con procedimiento y forma de revertir |

## Identidad y límites

I08 promete algo modesto y firme: que lo vendido se facture y lo facturado se haya vendido. Su territorio es el ciclo **orden, servicio, factura y cobro**, y se corta en cuatro conceptos que casi todos confunden y que el contrato de I08 separa:

| Concepto | Qué es | Quién lo cuenta |
|---|---|---|
| Factura | Documento emitido a un cliente por un periodo y un importe | BSS |
| Ingreso reconocido | Lo que la contabilidad registra como ganado, sin impuesto | T10 y el **ERP** (*Enterprise Resource Planning*, planificación de recursos empresariales: contabilidad y caja) |
| Cobro | Dinero que efectivamente entró a caja | T10 |
| Recuperación | Una fuga cerrada con evidencia: la siguiente factura sale bien | I08 |

El capítulo [15](https://aaramirez.github.io/telco-red-de-sistemas/15-las-metas-de-la-direccion.html) fija la diferencia entre MRR (stock al cierre, con impuesto) e ingreso reconocido (contable, sin impuesto). Aquí importa otra consecuencia: **una factura emitida no es ingreso recuperado, y un cobro no es una fuga cerrada**. Quien paga una deuda vieja mueve caja, pero el ingreso ya se había reconocido; a quien por fin se le factura un servicio que usaba suma facturación recurrente nueva.

**Dentro** de I08: los cuatro cruces de la conciliación, la investigación de cada anomalía, la corrección hacia adelante, la prevención en el origen y la verificación de cada recuperación. **Fuera**: la cobranza (T10), la operación de la plataforma de facturación (G06), el diseño de los precios (I05, que decide qué se cobra; I08 comprueba que se cobre lo decidido), el fraude que exige una investigación legal (T06) y el cierre contable (T10).

*Diagrama: **Los vecinos de I08.** El sistema está al centro. A la izquierda llegan dos contratos de habilitación (naranja): de G06, las plataformas de facturación (R031), y de T10, la conciliación financiera (R056). A la derecha sale un contrato de contribución operativa (verde): la prevención de fugas hacia S02 (R012). Cada flecha lleva el identificador de su relación y el color de su tipo.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/29-i08-aseguramiento-de-ingresos.html#29-diagrama-1))

## Contrato de resultados

El **contrato de resultados** (*outcome contract*, `CR-I08` versión 1, `OUTCOMES.md`) pone en una página lo que el sistema promete. El curso [«Gestión por resultados con IA»](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html) explica sus campos; esta es la versión de I08. Sus indicadores se nombran `KPI.<sistema>.<NOMBRE>`; un **KPI** (*Key Performance Indicator*) es un indicador clave de desempeño.

| Campo | Valor |
|---|---|
| Indicador principal | `KPI.I08.MRR_EN_FUGA` |
| Fórmula | MRR de servicios activos sin factura + diferencia mensual de tarifas mal cargadas + MRR de uso no autorizado, en US$ al cierre del mes |
| Universo | Todas las cuentas y líneas activas de las ocho centrales |
| Fuente | Conciliación de los cuatro cruces, cerrada con T10 el día 8 hábil |
| **Línea base** (*baseline*) | US$31.060, 0,74 % del MRR de US$4,20 millones (foto del 31 de diciembre de 2026, medida en julio de 2027) |
| **Meta** (*target*) | US$10.000 o menos a diciembre de 2028 |
| Indicador de flujo | Servicios que entran al mes sin factura: 55 en la base, 25 o menos como límite |
| **Límites** (*guardrails*) | Churn de las cuentas regularizadas no mayor al del resto; quejas por factura sin aumento; ninguna corrección sin evidencia |

La línea base de US$31.060 sale de la primera conciliación completa y tiene cuatro componentes:

| Componente | Cuentas | MRR (US$) |
|---|---|---|
| Servicios activos sin factura | 400 | 16.800 |
| Tarifa mal cargada: descuentos vencidos 1.250 (10.000), planes facturados por debajo del contratado 200 (2.400), IP fija (dirección de Internet que no cambia) sin cargo 60 (600) | 1.510 | 13.000 |
| Uso no autorizado (reventa o conexión compartida) | 30 | 1.260 |
| **MRR en fuga** |  | **31.060** |

La cuenta de los 400 servicios es 400 × 42 = 16.800, con el ARPU (*Average Revenue Per User*, ingreso promedio por cliente) de US$42. Aparte hay una **sobrefacturación** de 150 cuentas facturadas sin servicio, 150 × 42 = US$6.300 al mes. No es fuga sino lo contrario: dinero cobrado de más, una exposición a reclamos y devoluciones; se lleva aparte para no restarla ni sumarla al MRR en fuga.

**Una declaración separada, sin doble conteo** (*double counting*). El puente de crecimiento de S02 no tiene una fila de I08 y las cifras de 2027 del [capítulo 56](https://aaramirez.github.io/telco-red-de-sistemas/56-un-ano-de-operacion.html) se calcularon sin ella. Lo que I08 recuperó en 2027 (US$5.712 de MRR, menos del 0,2 % de US$5.072,4 miles) se anota aparte con su evidencia y **no se suma** al MRR de cierre ni se resta de otra palanca. Abrir la fila es la `DEC-I08-002`, pendiente.

> **Laboratorio interactivo: Fuga, cobro y recuperación**
>
> Clasifica diez casos de Fibra Ejemplo en cinco destinos: ingreso recurrente recuperado, fuga evitada, solo caja, reduce la facturación o sin evidencia. Parte del «primer borrador», donde todo suma ingreso, y compáralo con la clasificación que usa el contrato. Mira cuánto del total es de verdad MRR recuperado y cuánto es solo caja o prevención.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/29-i08-aseguramiento-de-ingresos.html#29-lab-2

## Modelo causal

El **modelo causal** (*causal model*, `CAUSAL_MODEL.md`) responde por qué hay fuga. Son cinco factores, tres que la aumentan y dos que la reducen. Los dos que la reducen son las **palancas** (*levers*) de I08: lo único que el sistema controla directamente.

| Factor | Signo | Rezago | Control | Evidencia |
|---|---|---|---|---|
| Pedidos incompletos entre OSS y BSS | + | 1 ciclo de facturación | Influenciable (G06 y el servicio de órdenes) | 55 servicios al mes quedan activos sin factura; bajaron a 20 tras el arreglo |
| Tarifas mal cargadas: descuentos sin fin, planes mal asignados | + | 1 a 6 meses | Influenciable (I05 define la regla) | 1.510 cuentas, US$13.000; 1.250 con descuento vencido |
| Fraude y uso no autorizado | + | Variable | Externo en parte | 30 cuentas, US$1.260 |
| Cobertura de la conciliación | − | 1 mes | Directo | Antes, 0 de 4 cruces; desde octubre de 2027, 4 de 4 |
| Corrección de la causa de origen | − | 1 a 3 meses | Directo | Entrada de 55 a 20 servicios al mes |

Advertencia de método: **no hay porcentajes de atribución sin evidencia**. La tabla no dice «las tarifas causan el 40 %»: dice cuánto vale cada componente de la fuga medida.

*Diagrama: **El modelo causal de I08.** A la izquierda, cinco factores con su signo y su rezago; a la derecha, el resultado, el MRR en fuga. Las cajas rojas lo aumentan (pedidos incompletos, tarifas mal cargadas, fraude) y las verdes lo reducen (cobertura de la conciliación y corrección de la causa de origen). El control es directo en los dos factores verdes.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/29-i08-aseguramiento-de-ingresos.html#29-diagrama-2))

## Intervenciones y modo de operación

Una **intervención** (*intervention*) es una acción con disparador, costo, efecto esperado y forma de revertirla. I08 tiene cuatro, y siguen el ciclo cerrado de la figura de abajo.

| ID | Intervención | Disparador | Costo | Efecto esperado | Criterio de reversión |
|---|---|---|---|---|---|
| `INT-I08-01` | Conciliar los cuatro cruces | Cada noche; cierre el día 8 hábil | US$1.200 al mes (consultas y cuota del agente) | Ver la fuga; por sí sola no recupera nada | Si los cruces dan más de 5 % de falsos positivos dos meses, se rediseñan |
| `INT-I08-02` | Investigar anomalías | Cada caso abierto por un cruce | 1,0 persona completa del equipo | Causa confirmada con evidencia en 5 días hábiles | Si la causa no se confirma, el caso se cierra sin corregir |
| `INT-I08-03` | Corregir hacia adelante | Causa confirmada | Devoluciones (US$5.580 en el piloto) | MRR recuperado: US$5.712 en el piloto | Nota de crédito o reapertura del caso en 30 días |
| `INT-I08-04` | Prevenir la recurrencia | Causa que se repite más de tres veces al mes | US$6.000 de desarrollo y pruebas (arreglo OSS a BSS) | 35 servicios menos al mes (de 55 a 20): 35 × 42 = US$1.470 al mes evitados | Volver a la versión anterior del paso si baja la activación de altas |

La cuarta se paga sola: US$6.000 ÷ 1.470 = 4,1 meses.

Los **cuatro cruces** de la conciliación dan vista a cada punto ciego.

1. **OSS contra BSS**: la red dice que hay servicio, la facturación dice si hay factura. Encuentra a Diego (servicio sin factura) y a Nora (factura sin servicio).
2. **CRM contra BSS**: el **CRM** (*Customer Relationship Management*, gestión de la relación con el cliente) dice quién es cliente y qué compró; la facturación dice si tiene cuenta. Encuentra a Diego pero no a Nora, porque el CRM tampoco se enteró de la baja.
3. **BSS contra ERP**: el ERP dice qué se cobró y qué se ajustó. Encuentra facturas sin cobrar (Marcos Ibáñez, con la factura de marzo vencida, es cobranza y no fuga) y créditos sin soporte (Pilar Núñez, una pyme con un crédito de US$300 aprobado sin que nadie lo respalde).
4. **Plan de la red contra plan facturado**: encuentra a Teresa Gallo, que tiene Hogar 500 en la red y Hogar 200 en la factura (US$15 al mes), y a Rubén Ocaña, con IP fija sin cargo (US$10).

*Diagrama: **El ciclo orden, servicio, factura y cobro y sus cuatro cruces.** Arriba, los cuatro sistemas en el orden en que fluye un pedido: CRM, OSS, BSS y ERP. Abajo, cada cruce con el tipo de fuga que encuentra y las dos fuentes que compara (los círculos azules de la derecha).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/29-i08-aseguramiento-de-ingresos.html#29-diagrama-3))

> **Laboratorio interactivo: La conciliación**
>
> Cruza la red, el CRM, la facturación y el cobro de diez cuentas de Fibra Ejemplo. Parte de «Sin cruces» y activa los cruces uno por uno: mira quién aparece y quién sigue escondido. Con «Solo CRM contra BSS» encuentras a Diego pero no a Nora; con los cuatro cruces aparece también Marcos, que no es fuga sino cobranza.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/29-i08-aseguramiento-de-ingresos.html#29-lab-1

### Práctica (en la terminal): Encontrar a Diego y a Nora cruzando dos listas con conjuntos de Python

Vas a escribir una conciliación mínima con la biblioteca estándar de Python ([conjuntos](https://docs.python.org/es/3/library/stdtypes.html#set-types-set-frozenset)): dos diccionarios con seis cuentas, una resta de conjuntos en cada dirección y una comparación de planes. No necesitas instalar nada ni conectarte a ningún sistema: los datos son ficticios.

Guarda este programa como `concilia.py`:

```
# Conciliación mínima: ¿quién tiene servicio en la red y quién tiene factura?
red = {  # cliente: (nombre, plan en la red)
    48214: ("Carmen Díaz", "Hogar 500 + Voz"),
    48211: ("Elena Paredes", "Hogar 500"),
    48221: ("Diego Fuentes", "Hogar 500"),
    48118: ("Héctor Salinas", "Hogar 200"),
    48355: ("Raquel Montes", "Hogar 500"),
    48262: ("Teresa Gallo", "Hogar 500"),
}
facturacion = {  # cliente: (nombre, plan facturado, importe del mes en US$)
    48214: ("Carmen Díaz", "Hogar 500 + Voz", 52),
    48211: ("Elena Paredes", "Hogar 500", 45),
    48203: ("Nora Vidal", "Hogar 500", 45),
    48118: ("Héctor Salinas", "Hogar 200", 30),
    48355: ("Raquel Montes", "Hogar 500", 45),
    48262: ("Teresa Gallo", "Hogar 200", 30),
}

sin_factura = set(red) - set(facturacion)
sin_servicio = set(facturacion) - set(red)
print("Servicio activo sin factura (fuga):")
for c in sorted(sin_factura):
    print(f"  {c} {red[c][0]}: {red[c][1]}")
print("Factura sin servicio (sobrefacturación):")
for c in sorted(sin_servicio):
    print(f"  {c} {facturacion[c][0]}: US${facturacion[c][2]} al mes")
print("Plan distinto entre la red y la factura:")
for c in sorted(set(red) & set(facturacion)):
    if red[c][1] != facturacion[c][1]:
        print(f"  {c} {red[c][0]}: red {red[c][1]}, factura {facturacion[c][1]}")
```

```
# Windows
python concilia.py

# macOS y Linux
python3 concilia.py
```

1. Corre el programa: debe listar a Diego (48221), a Nora (48203) y a Teresa (48262).
2. Agrega a la red una cuenta que no pongas en la facturación: aparece como fuga.
3. Cambia el plan facturado de Elena a «Hogar 200»: la tercera lista la muestra.

**Qué observar:** cada diferencia es una resta de dos listas, y cada lista es la verdad de un solo sistema. El programa halla tres casos sin saber por qué ocurren: de ahí **investigar antes de corregir**.

## Capacidades

Una **capacidad** (*capability*) es lo que el sistema necesita poder hacer, sin importar el cargo. Las de I08:

| Tipo | Capacidad | Hoy | Quién la presta |
|---|---|---|---|
| Humana | Investigar una anomalía y juzgar si es error, acuerdo o fraude | 1,4 personas dedicadas en total | Equipo de I08 con apoyo de T10 y T06 |
| Datos | Unir cuentas de OSS, CRM, BSS y ERP con una llave común (número de cliente y de servicio) | Existe en parte: el número de cliente coincide, el de servicio no siempre | T01 y T09 |
| Datos | Calidad de la llave: cuentas duplicadas y servicios sin dirección | Brecha: 9 % de los servicios sin dirección normalizada en la primera corrida | T01 |
| Tecnología | Consultas programadas sobre las cuatro fuentes con acceso de solo lectura | Operativa desde octubre de 2027 | G06 y T09 |
| Agentes | Cruzar listas cada noche, clasificar causas y verificar recuperaciones | `ag-i08-observador` en **modo sombra** (*shadow mode*: calcula y registra sin actuar); pasa a recomendar desde febrero de 2028 si tres cierres seguidos (noviembre a enero) dan menos de 5 % de falsos positivos (propuesta) | T03 |

Falta una llave limpia, no una persona más: el número de servicio nace en el OSS y la factura lo hereda tarde o nunca.

## Roles

El **dueño del resultado** (*outcome owner*) es una persona, Ruth Benítez. Una persona puede trabajar para varios sistemas; el cuadro dice cuánto aporta cada una a I08 (sobre su tiempo total):

| Rol | Persona o agente | Dedicación | Aporta |
|---|---|---|---|
| Dueña del resultado | Ruth Benítez | 60 % | Decide qué se investiga, qué se corrige, qué se cierra |
| Conciliación y cobro | Esther Campos (T10) | 10 % | Cierre conciliado del día 8 hábil |
| Plataforma de facturación | Lisandro Neira (G06) | 10 % | Órdenes de cambio y registros de la corrida de facturación |
| Servicio de órdenes | Ramiro | 15 % | El arreglo del paso OSS a BSS |
| CRM | Nicolás Mena | 10 % | Estado de clientes y de bajas |
| Datos | Analista de evaluación que T01 asigna | 20 % | Llaves, cruces y evaluación |
| Fraude y cumplimiento | Mercedes Lara (T06) | 10 % | Casos de uso no autorizado |
| Reclamos | Lidia Paz (G04) | 5 % | Devoluciones y llamadas por sobrefacturación |
| Agentes | `ag-i08-observador`, `ag-i08-causal`, `ag-i08-evaluador` | cuota de uso | Cruzar, clasificar causas, verificar |

El total humano es 0,6 + 0,1 + 0,1 + 0,15 + 0,1 + 0,2 + 0,1 + 0,05 = **1,4 personas completas**. El 10 % de Esther Campos es una dedicación más desde T10, donde ya tiene las suyas. Cada dueño funcional conserva a su gente: I08 pide una parte de su tiempo y D03 la protege en la asignación de recursos.

## Interfaces

Las relaciones de I08 son exactamente las del registro: dos que entran y una que sale. Cada una es un **contrato de interfaz** (*interface contract*), con un dueño en cada extremo. El capítulo [11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html) explica sus campos.

| Contrato | Relación | Tipo | Qué se acuerda |
|---|---|---|---|
| `CI-R031` | R031 (de G06 a I08) | Habilitación | G06 da acceso de solo lectura a la tabla de cuentas y al registro de la corrida de facturación todos los días a las 4:00, y atiende una orden de cambio de I08 en 5 días hábiles |
| `CI-R056` | R056 (de T10 a I08) | Habilitación | T10 entrega el cierre conciliado BSS contra ERP el día 8 hábil y la lista semanal de cobros, notas de crédito y ajustes |
| `CI-R012` | R012 (de I08 a S02) | Contribución operativa | I08 informa cada mes el MRR en fuga, el MRR recuperado con evidencia y la fuga evitada, en categoría separada del puente |

Cada contrato fija un **acuerdo de nivel de servicio** (*SLA, Service Level Agreement*), un **escalamiento** (*escalation*) y una versión. Si G06 no atiende la orden en 5 días, Ruth lo sube a D04 (lunes, 9:00). Las relaciones son propuestas por validar con ambos dueños; los datos de T01 y T09 los usa como servicio, sin relación propia, y el capítulo [53](https://aaramirez.github.io/telco-red-de-sistemas/53-la-revision-transversal.html) lo revisa.

## Recursos

I08 no abre una línea propia del **OPEX** (*operating expenditure*, gasto operativo) de US$2,30 millones: sus costos están en Tecnología y en Administración. La cuenta, con un supuesto de este capítulo de US$6.000 al mes por persona completa con cargas:

| Concepto | Cuenta | US$ al mes |
|---|---|---|
| Personas | 1,4 × 6.000 | 8.400 |
| Consultas y cuota de los agentes |  | 1.200 |
| **Total** |  | **9.600** |
| Una vez: arreglo del paso OSS a BSS |  | 6.000 |

Contra eso, cerrar la fuga de diciembre de 2027 hasta la meta (49.189 − 10.000 = US$39.189 de MRR por cerrar) vale 39.189 × 12 = US$470.268 al año con impuesto (470.268 ÷ 1,15 ≈ US$408.929 sin impuesto). En el piloto, lo recuperado (US$5.712 de MRR) cubre el 60 % del costo mensual del sistema (5.712 ÷ 9.600); a la meta lo cubriría unas 4,1 veces (39.189 ÷ 9.600). No hay **CAPEX** (*capital expenditure*, inversión) significativo: el arreglo es desarrollo menor sobre sistemas existentes. La demanda de trabajo: el piloto cerró 236 casos en 8 semanas, unos 118 al mes. Con la entrada reducida a unos 30 casos nuevos al mes (20 servicios y unas 10 tarifas), quedan unos 88 al mes para el stock de 849 servicios, que se agotaría en 849 ÷ 88 ≈ 9,6 meses: la meta de 2028 es alcanzable sin más analistas, siempre que el arreglo de origen se sostenga.

## Decisiones y autonomía

La **autonomía acotada** (*bounded autonomy*) de I08 tiene una regla central: **ningún agente corrige**. Cruzar y clasificar es lectura; corregir es una orden de cambio que firma una persona.

| Nivel | Quién | Qué decide |
|---|---|---|
| 1 Automático | `ag-i08-observador` | Registrar un caso en sombra, solo lectura, dentro de los cuatro cruces; el analista decide si lo toma |
| 2 Operativo | Analista de facturación | Corregir una tarifa de hasta US$15 de diferencia al mes con evidencia; regularizar un servicio con contrato firmado; devolver hasta US$90 |
| 3 Dueña | Ruth Benítez | Corrección masiva (más de 100 cuentas), cobro retroactivo de hasta dos ciclos, reapertura, cierre de caso sin recuperación |
| 4 Gobierno | D02, D03 o D04 según el tipo | Abrir la fila de I08 en el puente (resultado), cobrar a un cliente empresa con SLA (conflicto), fraude (T06 y la dirección) |

Un agente nunca cambia sus límites ni decide algo irreversible sin aprobación humana. Cada decisión se registra:

| Decisión | Fecha | Qué se decidió |
|---|---|---|
| `DEC-I08-001` | martes 13 de julio de 2027 | Conciliación mensual de cuatro cruces; regla «investigar antes de corregir» |
| `DEC-I08-003` | martes 12 de octubre de 2027 | Regularizar hacia adelante; cobro retroactivo de dos ciclos como máximo |
| `DEC-I08-002` | pendiente | Abrir o no una fila de I08 en el puente de S02, con D02 |

*Diagrama: **El ciclo cerrado de I08.** Cinco pasos: detectar (el agente observador cruza las listas y registra el caso en sombra; el analista decide si lo toma), investigar (el agente causal propone la causa y el analista la confirma), corregir (hacia adelante, y lo masivo lo decide la dueña), verificar (el agente evaluador comprueba que la fuga se cerró) y prevenir (arreglar el origen). Una línea punteada devuelve lo aprendido a la conciliación: es la **retroalimentación** (*feedback*) del sistema.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/29-i08-aseguramiento-de-ingresos.html#29-diagrama-4))

## Observabilidad

La **observabilidad** (*observability*) es poder responder en cualquier momento cómo va el resultado y por qué. El diccionario de indicadores:

| Indicador | Tipo | Línea base | Dic. 2027 | Fuente |
|---|---|---|---|---|
| `KPI.I08.MRR_EN_FUGA` | Resultado (rezagado) | US$31.060 | US$49.189 | Conciliación |
| `KPI.I08.SERVICIOS_SIN_FACTURA` | Causal (stock) | 400 | 849 | OSS contra BSS |
| `KPI.I08.ENTRADA_SERVICIOS_SIN_FACTURA` | Adelantado (flujo) | 55 al mes | 20 al mes | OSS contra BSS |
| `KPI.I08.MRR_RECUPERADO_VERIFICADO` | Resultado (separado) | 0 | US$5.712 | BSS, ciclo siguiente |
| `KPI.I08.CRUCES_ACTIVOS` | Salud | 0 de 4 | 4 de 4 | Plataforma de datos |

Un **indicador adelantado** (*leading indicator*) avisa antes y uno **rezagado** (*lagging indicator*) confirma después: la entrada se mueve el mes en que ocurre; el MRR en fuga baja cuando se regulariza el stock. Si un cruce falla, el tablero dice «desconocido», no verde.

Cada alerta termina en una decisión:

| Alerta | Decisión que dispara |
|---|---|
| Entrada de servicios sin factura mayor a 25 al mes | La dueña abre una causa de origen y pide una orden de cambio a G06 |
| Un cruce no corre dos noches seguidas | Lisandro Neira revisa la tarea; Ruth declara el cruce «desconocido» |
| Diferencia de tarifa repetida en más de 20 cuentas | Ruth y Fabián Mora (I05) revisan si la regla del catálogo se rompió |
| Devolución mayor a US$90 | Ruth aprueba; sube a D04 si es cliente con SLA |

**La fuga crecía sin que nadie la viera.** Esa es la lección del estado de diciembre: el MRR en fuga **subió** de US$31.060 a US$49.189 en 2027. El stock de servicios sin factura fue: 400 al inicio, + 55 × 10 (enero a octubre) = 550, + 20 × 2 (noviembre y diciembre) = 40, − 96 regularizados, − 45 que se dieron de baja = **849 servicios**; a US$43,12 de ARPU de diciembre, 849 × 43,12 = US$36.609. Las tarifas mal cargadas son 13.000 − 1.680 corregidas = 11.320 y el uso no autorizado, 1.260. Suma: 36.609 + 11.320 + 1.260 = US$49.189, el 0,97 % de US$5.072,4 miles. No es un fracaso de I08: es lo que significa **instrumentar**. Antes de octubre, la fuga estaba creciendo y nadie podía verlo; ahora se ve, y por eso se puede cerrar.

## Evaluación

¿Cómo se prueba que una intervención funcionó? Depende de cuál.

- **Recuperar un caso** no necesita comparación: la prueba es la siguiente factura. Se comprueba contra el ciclo siguiente en el BSS y se concilia con el cobro en el ERP. `ag-i08-evaluador` y Esther Campos firman cada caso. Así se verificaron los US$5.712 del piloto: 96 servicios regularizados (96 × 42 = US$4.032) más 140 tarifas corregidas (US$1.680), el 18,4 % de los US$31.060.
- **Prevenir** (el arreglo OSS a BSS) sí necesita comparación. No hay **grupo de control** (*control group*, un grupo parecido sin la intervención), así que la prueba es un **antes y después ajustado** por volumen: de enero a octubre entraron 55 servicios al mes sin factura sobre un promedio de 2.165 altas al mes (21.650 ÷ 10), 2,5 por cada 100 altas; en noviembre y diciembre, 20 sobre 2.750 altas, 0,7 por cada 100. Mejora de 2,5 a 0,7, pero en esos meses cambió también la temporada: **evidencia moderada**.
- **Regularizar sin dañar**: el churn y las quejas de las 236 cuentas regularizadas (96 + 140) no deben subir contra el resto.

Un riesgo de sesgo: los casos más fáciles se regularizan primero, de modo que el costo por caso del piloto subestima el del resto. El curso [«Gestión por resultados con IA»](https://aaramirez.github.io/gestion-por-resultados/12-beneficios-comprobados.html) explica cómo comprobar beneficios.

## Aprendizaje y gobierno

El aprendizaje es lo que cambia después de aprender. Tres aprendizajes de 2027, con su registro `APR-I08-NNN`:

| Registro | Qué se aprendió | Qué cambió |
|---|---|---|
| `APR-I08-001` | Casi todos los servicios sin factura nacen en el paso entre el pedido cerrado y la cuenta de facturación | Intervención `INT-I08-04`; el arreglo en el servicio de órdenes |
| `APR-I08-002` | Un descuento sin fecha de fin se convierte en tarifa mal cargada a los seis meses | Se pidió a I05 el vencimiento obligatorio (`DEC-I05-003`, [capítulo 26](https://aaramirez.github.io/telco-red-de-sistemas/26-i05-monetizacion.html)) |
| `APR-I08-003` | Corregir hacia atrás por más de dos ciclos genera reclamos | `DEC-I08-003`: regularizar hacia adelante |

El **gobierno**: Ruth revisa los casos cada semana; el comité de D02, el segundo martes de cada mes; D05 evalúa la arquitectura cada trimestre. Los cambios a los cruces o a las reglas se versionan (`CR-I08 v1`, v2…) con fecha, razón y dueño. Con la meta lograda pasa a mantenimiento: la fuga vuelve si dejan de mirarla.

## Cómo se implementa, paso a paso

Las ocho etapas del método (capítulo [10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html)) en I08, con su estado en diciembre de 2027:

| Etapa | Qué se hace | Quién | Cuánto | Criterio que la cierra | Dic. 2027 |
|---|---|---|---|---|---|
| 1 Definir | Dueña, cuatro conceptos, línea base, contrato | Ruth, Amalia Cortés, Esther Campos | 7 semanas | Contrato con línea base, fuente, meta y límites aceptado | Cerrada |
| 2 Modelar | Clasificar la fuga y escribir el modelo causal | Ruth, T01, Ramiro | 7 semanas | Causas con signo, rezago y evidencia | Cerrada |
| 3 Diseñar | Intervenciones, reglas, roles, contratos de interfaz | Ruth y vecinos | 6 semanas | Modelo operativo y contratos aprobados | Cerrada |
| 4 Instrumentar | Cuatro cruces, agente en modo sombra, alertas | T01, T03 | 11 semanas | Indicadores calculados solos y alertas que terminan en decisión | Cerrada |
| 5 Implementar | Arreglo de origen, piloto, capacitación, descuentos vencidos | Ruth, G06, Ramiro, G04 | 27 semanas | Piloto con procedimiento, capacitación y forma de revertir | En curso |
| 6 Validar | Verificar recuperaciones y límites | Evaluador, T10, I02 | 12 semanas | Efecto probado y límites respetados | Pendiente |
| 7 Operar | Cadencia, excepciones, tres meses bajo la meta | Ruth, Esther Campos | 3 meses | Excepciones con decisión registrada | Pendiente |
| 8 Evolucionar | Aprendizajes a T08, fila en el puente, revisión de D05 | Ruth, D05 | Trimestral | Mejoras versionadas | Pendiente |

I08 cerró la etapa 4 en diciembre de 2027: es **observable**. En la etapa 5 hay dos pasos cumplidos (el arreglo del origen y el piloto de regularización) y dos que faltan (la capacitación de atención y el retiro en tres tramos de los 1.250 descuentos vencidos, que lleva el riesgo de que alguien se vaya). Por eso lo recuperado no es un resultado asegurado.

> **Laboratorio interactivo: La lista de implantación de I08**
>
> Marca los pasos cumplidos y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Parte del estado de diciembre de 2027 y marca los pasos que faltan en la etapa 5: verás qué criterio de cierre se cumple y quién debe actuar. «Empezar de cero» muestra el punto de partida.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/29-i08-aseguramiento-de-ingresos.html#29-lab-3

## La tecnología que lo sostiene

La conciliación vive en seis lugares. Las marcas son solo ejemplos públicos del mercado, a diciembre de 2026, no una recomendación:

| Pieza | Dónde vive | Ejemplos del mercado |
|---|---|---|
| Facturación y catálogo | BSS | Cada operador usa el suyo; el estándar abierto de catálogo de TM Forum es una referencia |
| Servicios y órdenes | OSS | Gestor de OLT (*Optical Line Terminal*, el equipo de la central que atiende a las ONT) y servicio de órdenes propios o comerciales |
| Clientes y casos | CRM | Salesforce, HubSpot, Microsoft Dynamics 365 |
| Cobro y contabilidad | ERP | SAP S/4HANA, Oracle NetSuite, Odoo |
| Cruces y tablero | Plataforma de datos y BI (*Business Intelligence*, inteligencia de negocios) | dbt, Apache Airflow y PostgreSQL para los cruces; Metabase o Power BI para el tablero |
| Agentes y registro | Plataforma de agentes y registro ESM (*Enterprise System Management*, gestión de sistemas empresariales) | LangGraph o Strands Agents; el registro es el del capítulo [55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html) |

Existen plataformas especializadas de aseguramiento de ingresos; I08 empieza con consultas sobre la plataforma de datos que ya tiene, porque el valor está en las reglas y la llave limpia. Se exige: acceso de solo lectura, ninguna escritura directa de un agente en el BSS y trazabilidad de cada orden de cambio.

> **En Fibra Ejemplo.** Un operador FTTH (*Fiber To The Home*, fibra hasta la casa) de la región cruzó por primera vez la lista de puertos activos de una central con la lista de cuentas facturadas y encontró dos grupos: servicios activos sin cuenta y cuentas sin servicio, casi todas de bajas que el CRM no propagó. Ningún área lo había visto en su propio reporte; la causa, un paso entre dos sistemas, se arregló una sola vez.

> **En la práctica.** La conciliación de I08 empieza con cuatro consultas, una llave común y un tablero. Lo difícil es acordar qué cuenta como fuga, quién puede corregir y qué pasa con un cliente que lleva meses usando un servicio sin pagarlo.

## Traspaso

**Decisiones tomadas**: `DEC-I08-001` (martes 13 de julio de 2027), `DEC-I08-003` (martes 12 de octubre de 2027). **Pendientes**: `DEC-I08-002` (fila de I08 en el puente de S02); retiro en tres tramos de los 1.250 descuentos vencidos; capacitación de atención en devoluciones; verificación de los 236 casos regularizados contra el ciclo siguiente. **Supuestos**: ARPU de US$42 en la línea base y de US$43,12 en diciembre de 2027; US$6.000 al mes por persona; los 150 casos de sobrefacturación se estimaron sobre una muestra.

**Solicitudes a otros sistemas**: a G06, la orden de cambio del paso de pedidos (cumplida) y el acceso de solo lectura (cumplido); a T10, el cierre conciliado el día 8 hábil; a I05, el vencimiento obligatorio de los descuentos (cumplido con `DEC-I05-003`) y la revisión de las 1.250 cuentas; a S02 y D02, la decisión sobre la fila de I08 en el puente. **Expediente para descargar**: este capítulo, con el enlace «Descargar en Markdown».

La idea clave: **lo que se entrega, se factura y se cobra se cuenta por separado, y toda fuga se investiga antes de corregirse.**

### Pruébate

- **¿Por qué un cliente que paga una deuda vieja no es «ingreso recuperado»?**
  Respuesta: Porque el ingreso de esa factura ya estaba reconocido; el pago solo mueve caja. Recuperar ingreso es lograr que la siguiente factura salga bien.
- **¿Qué cruce encuentra a Diego pero no a Nora?**
  Respuesta: El de CRM contra BSS: el CRM sabe que Diego es cliente y no tiene cuenta de facturación, pero tampoco se enteró de la baja de Nora, así que ve una factura con un cliente «activo». Los dos aparecen en OSS contra BSS.
- **¿Por qué el MRR en fuga pasó de 31.060 a 49.189 dólares en un año en que I08 entró en operación?**
  Respuesta: Porque la fuga entraba a razón de 55 servicios al mes y nadie la veía. Instrumentar la hizo visible; la reducción real depende de regularizar el stock y mantener baja la entrada.
- **¿Qué hace el agente observador y qué no puede hacer?**
  Respuesta: Cruza las listas cada noche y abre casos, solo con lectura. No corrige, no cobra y no cambia sus propios límites; una persona firma toda orden de cambio.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué controles lleva una nota de crédito (quién la pide, quién la aprueba, cómo se concilia) para que una devolución no sea otra fuga?
   Pista: busca «credit note internal controls».
2. ¿Cómo se arma una matriz de segregación de funciones entre quien detecta, quien corrige y quien aprueba, y qué riesgo cubre cada celda?
   Pista: busca «segregation of duties matrix».
3. ¿Qué es un falso positivo y cómo se mide su tasa en un cruce de listas?
   Pista: busca «precision and recall».

### Para saber más

- [Revenue assurance](https://en.wikipedia.org/wiki/Revenue_assurance) · artículo de referencia en inglés
- [Arquitectura de los sistemas de un telco: catálogo, pedido y dinero](https://aaramirez.github.io/arquitectura-de-sistemas-telco/04-catalogo-pedido-y-dinero.html) · curso
- [Gestión por resultados con IA: beneficios comprobados](https://aaramirez.github.io/gestion-por-resultados/12-beneficios-comprobados.html) · curso
- [Definir indicadores: calidad del dato](https://aaramirez.github.io/definicion-de-indicadores/10-calidad-del-dato.html) · curso
