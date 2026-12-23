---
titulo: "I04 Reactivación de Clientes"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 25 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/25-i04-reactivacion.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# I04 Reactivación de Clientes

*El miércoles 14 de abril de 2027, Rosa Aguirre, de la casa 266, vuelve a Fibra Ejemplo ocho meses después de irse por una oferta de la competencia. ¿Es una reactivación o una alta nueva? Depende de una regla que nadie había escrito: cuánto tiempo puede pasar para que un ex cliente siga contando como «el mismo». Este capítulo es el expediente de I04, el sistema que recupera a quienes se fueron sin confundirlos con altas nuevas: la ventana de inactividad de 12 meses, el padrón de exclientes por causa de baja, la meta de 500 reactivaciones por mes que choca con un churn bajo, el cupo de reinstalación que comparte con I01 y su estado en diciembre de 2027. Harás tres laboratorios y una práctica.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/25-i04-reactivacion.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

**Caso de estudio ficticio.** Fibra Ejemplo, sus cifras y las personas de este capítulo son inventadas para enseñar; la historia transcurre entre enero de 2027 y marzo de 2028. El modelo de 35 sistemas, la ficha de 12 componentes, los 13 documentos y las 8 etapas son **una propuesta de este caso**, no una norma.

**Rosa Aguirre**, de la casa 266, tenía Hogar 200 desde febrero de 2026. Entre abril y julio, el Wi-Fi de su casa llegaba débil al dormitorio; en agosto una oferta de la competencia la convenció de irse. La baja quedó registrada con **una** causa principal, precio y competencia, aunque la señal débil tuvo que ver. En octubre de 2026 una campaña le ofreció volver y no respondió. El miércoles 14 de abril de 2027 volvió: al mes ocho. Esa palabra, *ocho*, es el centro de este capítulo.

## La idea con una analogía, y qué no es este sistema

Piensa en una librería de barrio que lleva un cuaderno de quienes dejaron de comprar. Antes de llamar a cada uno, mira **por qué** se fueron: a quien se mudó no le sirve una promoción; a quien se quejó de un mal trato le conviene una disculpa antes que un descuento; a quien pidió que no lo molesten no se le llama jamás. Después de doce meses, esa persona es un cliente nuevo. **I04 Reactivación de Clientes** hace lo mismo con una regla clara: un resultado, un cuaderno ordenado por causa y una **ventana de inactividad** (*inactivity window*), el tiempo máximo entre la baja y el regreso para que el cliente cuente como «reactivado» y no como «alta nueva».

Qué **no** es I04:

- **No es una campaña de «te extrañamos».** Una campaña es una actividad; I04 responde por el MRR (*Monthly Recurring Revenue*, ingreso recurrente mensual) recuperado, con la causa corregida.
- **No es I01 con otro nombre.** Un ex cliente que vuelve después de la ventana es una alta nueva y cuenta en I01. La frontera se escribe, no se negocia.
- **No es un software.** El CRM histórico (*Customer Relationship Management*, la base de clientes), el BSS (*Business Support System*, que factura y cobra), el OSS (*Operations Support System*, que activa y vigila la red) y el agente de recuperación son piezas.
- **No instala.** Reinstalar es trabajo de G03; I04 le pide un cupo con un contrato.

## Ficha ejecutiva: lo que hay que saber en una página

| Campo | Contenido |
|---|---|
| Propósito | Restablecer a clientes inactivos cuando sea viable y rentable |
| Resultado | MRR recuperado: reactivaciones activas y facturables × ARPU (*Average Revenue Per User*, ingreso promedio por cliente: US$42) |
| Línea base | Diciembre de 2026: 100 reactivaciones, US$4.200 |
| Meta | US$21.000 por mes: 500 reactivaciones (parte del puente de +US$210.000) |
| Brecha | 400 reactivaciones, US$16.800 |
| Dueña del resultado | Mariana Lozano, jefa de marketing; también dueña de I01 |
| Estado en diciembre de 2027 | Etapa 5 cerrada; la validación (etapa 6) sigue en curso. 220 reactivaciones, US$9.240: 44 % de la meta |
| Decisión pendiente | `DEC-I04-003`: qué causas de baja se siguen contactando y cuáles no, tras la primera lectura del grupo de control (*control group*: clientes parecidos a los contactados, a quienes no se contacta) |
| Límites | Privacidad, reincidencia a 6 meses, costo por reactivación, reclamos y cupo de G03 |
| Próximo criterio de aceptación | Primera lectura del grupo de control (prevista para febrero de 2028) y trayectoria sostenida tres meses |

## Identidad y límites: restablecer clientes inactivos cuando sea viable y rentable

La **identidad** de I04 es *restablecer clientes previamente inactivos cuando sea viable y rentable*. Las dos condiciones importan: **viable** significa que la causa de la baja se puede corregir y que hay cobertura y cupo de reinstalación; **rentable** que el cliente vale más de lo que cuesta traerlo y que no se va otra vez en seis meses. Queda **dentro**: armar el padrón, ordenarlo por causa, corregir la causa cuando se puede, ofrecer volver y coordinar la reinstalación. Queda **fuera**: reparar la red (G01 y G02), instalar (G03), cobrar la deuda vieja (T10) y vender a quien no fue cliente (I01).

**La ventana, `DEC-I04-001`.** Un ex cliente cuenta como reactivación si regresa dentro de los **12 meses** de su baja; después, como alta nueva. La fijó D02, no Mariana, porque ella es dueña de I01 e I04 y no debería decidir sola qué movimiento le conviene contar. Con 12 meses, Rosa Aguirre (ocho meses) es una reactivación de I04. Con seis, sería una alta de I01. El cliente y el MRR son los mismos; cambia cuál indicador sube.

*Diagrama: **Los vecinos de I04.** En el centro, I04 Reactivación de Clientes (dueña: Mariana Lozano). A la izquierda, lo que recibe: R017 de G03 (capacidad de reinstalación, contribución operativa, verde) y tres propuestas que todavía no están en el registro: I02 (causa de cada baja), T01 (histórico y contactabilidad) y T03 (agentes de recuperación), de habilitación. A la derecha, lo que entrega: R007 a S02 (ingresos recuperados, verde).* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/25-i04-reactivacion.html#25-diagrama-1))

Como en I03, las tres entradas propuestas se anotan en el expediente como **solicitudes**, sin identificador, hasta que el registro las apruebe.

## Contrato de resultados: el indicador principal y sus límites

El **contrato de resultados** (*outcome contract*, `CR-I04`) tiene un indicador principal, `KPI.I04.MRR_RECUPERADO`:

| Campo | Definición |
|---|---|
| Fórmula | Reactivaciones activas y facturables del mes × US$42 |
| Reactivación | Ex cliente que vuelve dentro de 12 meses de su baja, con servicio activo, cuenta abierta y primera factura programada |
| Universo | Padrón de exclientes de los últimos 12 meses, sin quienes pidieron el derecho al olvido (*right to be forgotten*: que sus datos dejen de usarse) |
| Fuente | BSS (bajas y altas) y CRM histórico, conciliados el día 8 hábil |
| Línea base | Diciembre de 2026: 100 reactivaciones, US$4.200 |
| Meta | US$21.000 por mes: 500 reactivaciones |

**La línea base sale de una cuenta.** En diciembre de 2026 volvieron **160** exclientes. Por meses desde la baja, 40 volvieron a los 0 a 3, 30 a los 4 a 6 y 30 a los 7 a 12: **100 dentro de la ventana**. Otros 25, 20 y 15 volvieron a los 13 a 18, 19 a 24 y 25 a 36 meses: **60 fuera de ella**, que son altas nuevas y ya están dentro de las 1.700 de I01. Sin la ventana, 160 × US$42 = US$6.720 se habría contado dos veces.

*Diagrama: **Meses desde la baja hasta el regreso de 160 exclientes, diciembre de 2026.** Seis barras: 40 a los 0 a 3 meses, 30 a los 4 a 6, 30 a los 7 a 12 (la ventana de 12 meses termina aquí), 25 a los 13 a 18, 20 a los 19 a 24 y 15 a los 25 a 36. A la izquierda, 100 reactivaciones de I04 (US$4.200 de MRR); a la derecha, 60 altas nuevas de I01.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/25-i04-reactivacion.html#25-diagrama-3))

**La meta choca con el churn.** El puente pedía 500 reactivaciones al mes. Pero el padrón es el **resultado de las bajas**: con 1.500 bajas al mes, el padrón de 12 meses tenía unos **17.000** exclientes (12 × unos 1.450 − unos 400 que ya volvieron), y 100 al mes eran el 0,6 % de él. Si I02 consigue su objetivo (menos de 500 bajas al mes), el padrón de diciembre de 2027 es de unos **7.600** (las 9.505 bajas de 2027 menos las reactivadas), y 500 al mes serían más del 6 % del padrón cada mes. Lo que logra un sistema achica la materia prima del otro. Dicho sin eufemismos: **la meta de 500 y el churn de 0,5 % no caben juntos**.

Los **límites** (*guardrails*) son:

| ID | Límite | Valor |
|---|---|---|
| L1 | Privacidad: contacto solo con consentimiento vigente, y nunca a quien pidió el derecho al olvido | 100 % |
| L2 | Reincidencia: reactivados que se vuelven a ir en 6 meses | Hasta 25 % (la línea base es de unos 19 %) |
| L3 | Costo por reactivación | Hasta US$150 |
| L4 | Reclamos por contacto | Hasta 5 por cada 1.000 |
| L5 | Cupo de reinstalación | Solo el reservado y el publicado por G03; I04 no desplaza a I01 |

## Modelo causal: qué explica las reactivaciones

El **modelo causal** (*causal model*) de I04 mira cinco factores que suman y uno que resta: población elegible, causa de la baja, contactabilidad, factibilidad, tasa de reactivación y, restando, la reincidencia.

*Diagrama: **Modelo causal de I04.** Seis factores a la izquierda determinan el MRR recuperado: población elegible (exclientes dentro de la ventana de 12 meses, inmediato), causa de la baja (recuperable o no, 1 a 6 meses), contactabilidad (dato válido y consentimiento vigente, inmediato), factibilidad (cobertura en el domicilio y cupo de reinstalación, 1 a 3 semanas) y tasa de reactivación (de contactados a clientes que vuelven, 1 a 8 semanas) suman; la reincidencia (los que vuelven y se van dentro de 6 meses, 1 a 6 meses) resta. El color indica el control: directo, influenciable o externo.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/25-i04-reactivacion.html#25-diagrama-2))

| Factor | Qué es | Signo y rezago | Control | Evidencia |
|---|---|---|---|---|
| Población elegible | Exclientes dentro de la ventana, sin exclusiones | + · inmediato | Parcial (la fija I02 con sus bajas) | Padrón armado por T01 |
| Causa de la baja | Qué la motivó y si se puede corregir | + · 1 a 6 meses | Influenciable (I02, G01, G04) | Una causa por baja, de I02 |
| Contactabilidad | Dato válido y consentimiento | + · inmediato | Directo | Tasa de contactos válidos |
| Factibilidad | Cobertura del domicilio y cupo de reinstalación | + · 1 a 3 semanas | Externo (G03) | Cupo publicado |
| Tasa de reactivación | Contactados que vuelven | + · 1 a 8 semanas | Directo | Por causa, abajo |
| Reincidencia | Los que vuelven y se van en 6 meses | − · 1 a 6 meses | Influenciable | Por causa, abajo |

**Por causa, no en promedio.** El padrón de diciembre de 2026 se reparte como las bajas de esa causa (30, 22, 17, 15, 10 y 6 %), y cada causa tiene tasas de regreso y reincidencia distintas:

| Causa de la baja | Exclientes | Regresan en 12 meses | Reinciden | Valor neto por reactivación |
|---|---|---|---|---|
| Fallas recurrentes | 5.100 | 14 % (714) | 12 % | US$263 |
| Precio y competencia | 3.740 | 8 % (299) | 35 % | US$141 |
| Atención | 2.890 | 11 % (318) | 18 % | US$236 |
| Mora y desconexión | 2.550 | 4 % (102) | 45 % | US$97 |
| Mudanza | 1.700 | 12 % (204) | 10 % | US$271 |
| Otras | 1.020 | 6 % (61) | 25 % | US$206 |

El **valor neto** es (1 − reincidencia) × 12 meses × US$36,52 de ingreso sin impuesto − costo de la reactivación (US$123, o US$144 si lleva descuento). Para mudanza: 0,90 × 12 × 36,52 − 123 = **US$271**; para mora: 0,55 × 12 × 36,52 − 144 = **US$97**. Quien se fue por una falla y volvió con la zona arreglada vale casi tres veces lo que quien se fue por mora. Las tasas son las de diciembre de 2026, **antes** de las campañas por causa. En 2027 subieron: 220 reactivaciones sobre un padrón de 7.600 son 2,9 % por mes, contra 0,6 % de diciembre de 2026.

> **Laboratorio interactivo: La ventana de inactividad**
>
> Muévela entre 3 y 36 meses y mira cuántos de los 160 exclientes que volvieron en diciembre de 2026 cuentan como reactivaciones de I04 y cuántos como altas nuevas de I01. Compara 6, 12 y 36 meses. ¿Qué parte del total de 1.800 altas y US$75.600 cambia, y cuál no?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/25-i04-reactivacion.html#25-lab-1

La ventana, el valor neto de cada causa y el reparto del cupo (que se explica más abajo, en «Interfaces») se pueden calcular en una terminal:

### Práctica (en la terminal): Clasificar los regresos, valorar cada causa y repartir el cupo

Un script de Python (solo la biblioteca estándar) separa los 160 exclientes que volvieron en diciembre de 2026 según la ventana, calcula el valor neto de reactivar a cada causa y reparte un cupo de reinstalación. Guárdalo como `reactivacion.py`:

```
ARPU = 42
INGRESO = 36.52     # ingreso mensual sin impuesto por cliente

def m(x):
    return f"{x:,.0f}".replace(",", ".")

# 1. Los 160 exclientes que volvieron en diciembre de 2026, por meses desde su baja
tramos = [("0 a 3", 3, 40), ("4 a 6", 6, 30), ("7 a 12", 12, 30),
          ("13 a 18", 18, 25), ("19 a 24", 24, 20), ("25 a 36", 36, 15)]
ventana = 12
react = sum(n for _, tope, n in tramos if tope <= ventana)
altas = sum(n for _, tope, n in tramos if tope > ventana)
print(f"Ventana de {ventana} meses: {react} reactivaciones (US${m(react * ARPU)}) y {altas} altas nuevas")

# 2. Valor neto de volver, por causa de baja
causas = [("Fallas recurrentes", 5100, 0.14, 0.12, 123),
          ("Precio y competencia", 3740, 0.08, 0.35, 144),
          ("Atencion", 2890, 0.11, 0.18, 123),
          ("Mora y desconexion", 2550, 0.04, 0.45, 144),
          ("Mudanza", 1700, 0.12, 0.10, 123),
          ("Otras", 1020, 0.06, 0.25, 123)]
print("\ncausa                  pool  regresan  reincide  valor neto (US$, 12 meses)")
filas = []
for nombre, pool, ret, rei, costo in causas:
    valor = (1 - rei) * 12 * INGRESO - costo
    filas.append((valor, nombre, pool * ret))
    print(f"{nombre:<21} {m(pool):>6}  {pool * ret:>8.0f}  {rei:>7.0%}  {valor:>10.0f}")

# 3. Con un cupo de reinstalacion, se atiende primero a quien mas vale
cupo_mes = 100
disponible = cupo_mes * 12
print(f"\nCupo de {cupo_mes} al mes = {m(disponible)} al ano")
for valor, nombre, posibles in sorted(filas, reverse=True):
    usa = min(posibles, disponible)
    disponible -= usa
    print(f"  {nombre:<21} cupo para {usa:>4.0f} de {posibles:>4.0f}")
```

```
# Windows
python reactivacion.py

# macOS y Linux
python3 reactivacion.py
```

1. Mira la primera línea: ¿cuántas reactivaciones y cuántas altas nuevas salen con una ventana de 12 meses?
2. Cambia `ventana = 12` por `6` y luego por `36`: ¿qué pasa con cada total?
3. Mira el valor neto: ¿qué causa vale menos y por qué?
4. Cambia `cupo_mes = 100` por `220`: ¿a qué causas les alcanza el cupo?

**Qué observar:** con 12 meses salen 100 reactivaciones (US$4.200) y 60 altas nuevas; con 6, 70 y 90; con 36, las 160 son reactivaciones. El cliente y el MRR no cambian: cambia quién los cuenta. Mora y desconexión vale menos (US$97) porque reincide el 45 %; mudanza vale más (US$271) porque solo reincide el 10 %. Con un cupo de 100 al mes (1.200 al año), alcanza para mudanza, fallas y casi toda atención, y quedan sin cupo otras, precio y mora; con 220 (2.640 al año) alcanza para todas, porque las posibilidades suman 1.698.

## Intervenciones y modo de operación: cuatro palancas con disparador, costo y reversión

Una **intervención** (*intervention*) es la acción concreta que mueve un factor, con identificador `INT-I04-NN`, disparador, costo, efecto esperado y **criterio de reversión**.

| ID | Intervención | Disparador | Costo | Efecto esperado | Criterio de reversión |
|---|---|---|---|---|---|
| `INT-I04-01` | Segmentar inactivos: ordenar el padrón por causa, valor neto, consentimiento y cobertura | Cierre de cada mes | Horas de datos y de agente | Contactar primero a quien más vale | Si la lista no supera al azar en la comparación |
| `INT-I04-02` | Corregir la causa: si fue una falla, G01 confirma que la zona ya está estable; si fue atención, se revisa el caso | Antes de cada oferta | Sin costo directo (lo hacen G01 y G04) | Menos reincidencia | Si G01 no confirma, no se ofrece |
| `INT-I04-03` | Oferta personalizada con tope: descuento de 25 % por dos meses (US$10,50 × 2 = US$21), solo en precio y mora | Causa de precio o mora con consentimiento | US$21 por oferta aceptada | Subir la tasa de regreso | Si la reincidencia de la causa supera su límite, se suspende |
| `INT-I04-04` | Reinstalación: con el cupo de G03; sin visita cuando la ONT (*Optical Network Terminal*, el aparato que lleva la fibra al interior de la casa) sigue en ella | Cliente que acepta | US$105 por reinstalación | Volver al servicio en días | Si el cupo no llega, la oferta se pausa |

El **costo por reactivación** es contacto y seguimiento (US$18) más reinstalación (US$105): **US$123**, menos que una alta nueva (US$139 de instalación) porque muchas veces la ONT sigue en la casa; con descuento, 123 + 21 = **US$144**, dentro del límite L3.

**Un miércoles de reactivación.** El jueves anterior, el padrón de abril ordenó a Rosa por causa «precio» con valor neto bajo. Una analista revisó su historial y vio el Wi-Fi débil de abril a julio de 2026. Antes de ofrecerle un descuento, se comprobó que la zona estaba arreglada y se le ofreció, por su consentimiento vigente, una visita de revisión de la señal y el descuento. Aceptó el lunes y G03 reinstaló el miércoles 14 con un cupo reservado. En el modelo tradicional, la campaña se acaba cuando se envía el mensaje; aquí, cuando el cliente sigue activo a los seis meses.

**Una regla de exclusión permanente.** Julio Rivero (casa 190), ex cliente desde junio de 2026, pidió el **derecho al olvido** el lunes 7 de diciembre de 2026. Su registro no se borra en el padrón: se marca con una exclusión permanente que ninguna lista, agente ni campaña puede saltar. Se prueba una vez al mes que ninguna lista contenga a nadie con esa marca (`DEC-I04-002`).

El modo normal es el ciclo mensual: lista, causa, oferta, cupo y vigilancia. En **alerta**, si la reincidencia de una causa pasa su límite, se suspende la campaña de esa causa; en **contingencia**, si el cupo de G03 no llega, no se ofrece: es peor prometer una reinstalación que no se hará.

*Diagrama: **El ciclo de reactivación.** Seis pasos en círculo: 1 la lista (exclientes dentro de la ventana, con causa, consentimiento y cobertura); 2 corregir la causa (si fue una falla, G01 confirma que la zona está estable); 3 la oferta personalizada y con tope, solo con consentimiento; 4 reinstalar con el cupo que G03 publica cada lunes; 5 vigilar si se queda (reincidencia a 6 meses por causa); 6 aprender (ajustar lista, oferta y orden y pasar la evidencia a T08). Lo aprendido vuelve a la lista.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/25-i04-reactivacion.html#25-diagrama-4))

## Capacidades: lo que I04 necesita y quién se la presta

| Capacidad | Tipo | Estado | Quién la presta |
|---|---|---|---|
| Padrón de exclientes con causa y consentimiento | Datos | Falta; se armó en enero | T01 |
| Exclusión permanente y consentimiento | Datos y reglas | Falta; probada mensualmente | Mercedes Lara (T06) y Nicolás Mena |
| Ordenar la lista por valor neto | Agentes | Falta; modo sombra | T03 |
| Corregir la causa (zona estable, caso revisado) | Humana | Existe, sin plazo | G01 y G04 |
| Ofrecer con tope y reversión | Humana y reglas | Falta | Mariana y I05 |
| Reinstalar con cupo | Humana | Existe | G03 |

## Roles: una dueña con dos sistemas, un núcleo pequeño y capacidades prestadas

La **dueña del resultado** (*outcome owner*) es **Mariana Lozano**, que también lo es de I01. Es una decisión de D03, con una regla de alerta: si I04 le quita más de un día por semana a I01, se revisa con D05. El **núcleo** son dos roles: la dueña, que aquí cuenta solo 0,2 (un día por semana; el resto de su tiempo va en I01, que la cuenta completa), y un analista de datos comerciales de T01 a tiempo completo. Se suman personas **prestadas**:

| Rol | Procedencia | Dedicación |
|---|---|---|
| Ventas | Ventas y tiendas | 20 % |
| Factibilidad | Tecnología | 15 % |
| Datos e inteligencia artificial (IA) | T01 y T03 | 30 % |
| Atención | Atención (G04 y Contacto Uno) | 15 % |

La cuenta: 0,20 + 1 + 0,20 + 0,15 + 0,30 + 0,15 = **2,00 equivalentes de tiempo completo** (FTE, *full-time equivalent*), con Mariana contada solo por su 0,2. Es el sistema más pequeño de la parte 5, y debe serlo: su materia prima depende de las bajas de otro.

Los **agentes de IA** son roles, no sistemas. En I04 hay tres, en modo sombra: `ag-i04-segmentador` (ordena la lista), `ag-i04-ejecutor` (envía ofertas, solo con aprobación y consentimiento) y `ag-i04-evaluador` (compara contra el grupo de control). Ningún agente puede contactar a alguien que pidió el derecho al olvido, ofrecer sin cupo confirmado ni cambiar los límites.

## Interfaces: los dos contratos de I04

| Relación | Proveedor → consumidor | Tipo | Qué se compromete |
|---|---|---|---|
| R017 | G03 → I04 | contribución | `CI-R017`: 100 cupos de reinstalación reservados cada mes (la reserva); el cupo adicional se pide cada lunes con la lista de contactos, (reserva más adicional es el cupo efectivo) |
| R007 | I04 → S02 | contribución | MRR recuperado en cada cierre: reactivaciones × US$42, sin lo que cuenta I01 |

El `CI-R017` es el contrato de la frontera con I01, porque ambos piden el **mismo cupo** de G03. En diciembre de 2027 se instalaron 2.800 altas: 2.580 nuevas y 220 reactivaciones. El cupo reservado es de 100 al mes y el **cupo efectivo** de diciembre fue de 220: los 100 reservados más 120 adicionales que se pidieron cada lunes; si I01 e I04 piden el mismo cupo y no alcanza, resuelve D04 ([capítulo 51](https://aaramirez.github.io/telco-red-de-sistemas/51-d04-coordinacion-y-conflictos.html)). La regla de prioridad es de D04, no de Mariana: es la otra razón por la que una sola dueña de dos sistemas necesita un tercero que desempate. El capítulo de G03 explica el lado de la cuadrilla ([capítulo 32](https://aaramirez.github.io/telco-red-de-sistemas/32-g03-instalaciones.html)).

## Recursos: demanda y capacidad, personas, herramientas y presupuesto

La **demanda** de I04 es el padrón elegible; la **capacidad**, el cupo de G03. Lo que el laboratorio 2 muestra es que **la restricción cambia de lado con el tiempo**. En diciembre de 2026, con 17.000 exclientes y un cupo de 100 al mes (1.200 al año), la restricción es el cupo: hay más reactivaciones posibles que cuadrillas. En diciembre de 2027, con unos 7.600 exclientes y un cupo de 220 al mes (2.640 al año), la restricción es la lista: sobra cupo, faltan exclientes. Cuando I02 gana, I04 se achica.

El costo es de US$123 por reactivación, o US$144 con descuento. Con 220 reactivaciones por mes, eso es del orden de US$27.000 a US$32.000 al mes, y el MRR recuperado es de US$9.240: la reactivación se paga con **valor neto** de 12 meses, no con el primer mes. Con ingreso de US$36,52 por cliente al mes, se recupera en 144 ÷ 36,52 ≈ **4 meses**. Todo es **OPEX** (*operating expenditure*, gasto operativo); no hay **CAPEX** propio. La **capacidad liberada** (menos llamadas) no es **ahorro realizado** hasta que alguien reduce horas.

> **Laboratorio interactivo: Vuelven y se van**
>
> Marca las causas de baja a las que ofrecerías volver y mueve el cupo de reinstalación de G03. Mira el valor neto por reactivación y cuántas se pueden instalar. Compara el «cupo de 100» de diciembre de 2026 (la reserva de `CI-R017`) con el «cupo de 220» de diciembre de 2027 (el cupo efectivo, con el adicional de los lunes). ¿A quién le dejas sin cupo cuando el cupo no alcanza?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/25-i04-reactivacion.html#25-lab-2

## Decisiones y autonomía: quién decide qué

La **autonomía acotada** (*bounded autonomy*) es el espacio en el que se decide sin pedir permiso:

| Nivel | Quién | Qué decide en I04 |
|---|---|---|
| 1 Automático | `ag-i04-segmentador` | Ordenar la lista y marcar a quién no contactar |
| 2 Operativo | Agente de atención o ventas | Hacer la oferta dentro del tope; agendar la reinstalación con el cupo |
| 3 Dueña | Mariana Lozano | Qué causas se contactan; suspender una campaña por reincidencia; pedir cupo adicional |
| 4 Gobierno | D02, D03, D04 | D02: ventana y meta; D04: cupo en conflicto con I01; D03: recursos |

El **escalamiento** (*escalation*) sube a Mariana en un día hábil si se rompe un límite, a D02 si la brecha queda fuera del pronóstico dos meses y de inmediato si hay un contacto a alguien con exclusión permanente.

## Observabilidad: el diccionario de indicadores y el tablero

La **observabilidad** (*observability*) es poder ver el sistema con datos definidos y cuidados. Un **indicador adelantado** (*leading indicator*) avisa antes; uno **rezagado** (*lagging indicator*) confirma después.

| Indicador | Tipo | Fórmula | Fuente | Alerta |
|---|---|---|---|---|
| `KPI.I04.MRR_RECUPERADO` | Rezagado | Reactivaciones × 42 | BSS, mensual | Menos de 95 % de la trayectoria |
| `KPI.I04.PADRON_ELEGIBLE` | Adelantado | Exclientes en ventana, sin exclusión | T01, mensual | Baja más de 15 % |
| `KPI.I04.TASA_REGRESO` | Adelantado | Reactivaciones ÷ contactados, por causa | CRM, semanal | Cae a la mitad |
| `KPI.I04.REINCIDENCIA_6M` | Rezagado | Reactivados que se van en 6 meses ÷ reactivados | BSS, mensual | Más de 25 % (L2) |
| `KPI.I04.COSTO_REACTIVACION` | Eficiencia | Costo ÷ reactivaciones | Evaluación, mensual | Más de US$150 (L3) |
| `KPI.I04.EXCLUIDOS_CONTACTADOS` | Salud | Contactos a quien tiene exclusión permanente | CRM, mensual | Cualquier valor sobre 0 (L1) |

Cada alerta termina en una decisión con responsable y plazo. Si falta un dato, el indicador muestra **desconocido**, no verde.

**El tablero de diciembre.** I04 tuvo **220 reactivaciones** (US$9.240, 44 % de la meta); en septiembre eran 190 (US$7.980). La brecha de 280 reactivaciones (US$11.760) no se cierra con más campañas: con un padrón de 7.600 exclientes, 500 al mes serían más del 6 % del padrón cada mes. La pregunta que sube a D02 es si la meta de 500 sigue siendo la meta cuando el churn de I02 ya cumple.

**Quién cuida la frontera.** Una reactivación y una alta nueva valen lo mismo (US$42) y pueden confundirse. Ruth Benítez (I08, aseguramiento de ingresos) audita cada mes una muestra de 100 altas y revisa que la clasificación respete la ventana. Si la clasificación se desviara, los ingresos «nuevos» se inflarían en un sistema y se restarían en el otro, con el total intacto. Un número que se mueve sin que se mueva el dinero merece una auditoría.

## Evaluación: cómo se prueba que una intervención funcionó

De los exclientes que se contactan, muchos habrían vuelto solos: la competencia los decepcionó o se arregló la zona. Contar todas las reactivaciones como mérito de la campaña es contar de más. La **evaluación** (`EVALUATION.md`) mide el **efecto incremental**: el regreso por encima de lo que habría pasado sin contacto. Para eso, cada mes se deja un **grupo de control** del 10 % de la lista elegible, elegido al azar y sin contacto. El grupo de control sirve de punto de comparación de las reactivaciones; lo demás es historia.

**Estado.** La comparación **sigue en curso**: el grupo de control corre desde la ola 2 y la primera lectura está prevista para febrero de 2028. Hoy no se puede decir cuántas de las 220 reactivaciones de diciembre las causó I04. Sí hay evidencia **descriptiva**: por causa, las tasas de regreso son 4 % en mora y 14 % en fallas, y eso ordena la lista, pero no prueba efecto. La conclusión provisoria es de actividad, no de causalidad.

**Qué se evaluará además:** la reincidencia a 6 meses por causa (L2), el costo por reactivación (L3) y los reclamos por contacto (L4). La regla de decisión se fija de antemano: se sigue contactando una causa si su efecto incremental es positivo y su valor neto, con reincidencia, es mayor que cero; se suspende si la reincidencia pasa del límite. Los métodos de comparación están en [«Analítica de datos para el negocio»](https://aaramirez.github.io/analitica-de-negocio/12-experimentos-ab.html).

## Aprendizaje y gobierno: lo que cambia cuando se aprende

El **aprendizaje** (`LEARNING.md`) registra lo que se supo, con su `APR-I04-NNN` y su evidencia:

- `APR-I04-001`: quien se fue por una falla y vuelve con la zona estable reincide poco (12 %); sin la confirmación de G01 sube. Evidencia **exploratoria**, no asignada al azar. Se convirtió en la intervención `INT-I04-02`.
- `APR-I04-002`: el descuento ayuda en precio y no en mora (reincidencia de 45 %). Se limitó a precio y mora con tope, y la mora queda para revisión en la `DEC-I04-003`.

`CR-I04` se versiona: la `v1` fijó la ventana de 12 meses y la meta de US$21.000; la `v2` incorporaría la primera lectura del control. D05 revisa cada año si I04 debe seguir separada de I01 e I02: el argumento a favor de juntarlos es que comparten dueña y cupo; el argumento en contra, que cada uno tiene un resultado distinto con límites propios.

## Cómo se implementa, paso a paso

Las **ocho etapas** del método ([capítulo 10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html)) llevan el sistema de «propuesta» a «adaptativo». Un documento o un software funcionando **no prueban impacto**: cada etapa se cierra con un criterio verificable.

| Etapa | Qué se hace | Quién | Cuánto tarda | Criterio que cierra la etapa |
|---|---|---|---|---|
| 1 Definir | Nombrar a la dueña; ventana de 12 meses; línea base de 100; firmar `CR-I04` | Alberto Lugo, Mariana Lozano, Alicia Ferrán | 4 semanas | Contrato con línea base, ventana, fuente, meta y límites aceptado |
| 2 Modelar | Padrón por causa; modelo causal; techo de reactivaciones | Analista de T01, Mariana | 6 semanas | Seis factores con evidencia; techo estimado |
| 3 Diseñar | Cuatro intervenciones; dedicaciones; `CI-R017`; frontera con I01 | Mariana, Wilmer Acosta | 8 semanas | Modelo operativo y contratos aprobados |
| 4 Instrumentar | Lista mensual; segmentador en sombra; exclusión permanente probada | T01, Iván Carrasco, Mercedes Lara | 8 semanas | Indicadores solos; exclusión probada |
| 5 Implementar | Contacto por causa; reinstalación con cupo; reversión escrita | Mariana, Wilmer Acosta | 13 semanas | Procedimientos y forma de revertir |
| 6 Validar | Contactados contra control del 10 %; límites; decidir causas | Evaluador, Amalia Cortés | 10 semanas | Efecto comparado; límites respetados |
| 7 Operar | Cadencia semanal y mensual; sostener tres meses | Mariana y su núcleo | 3 meses | Trayectoria sostenida tres meses |
| 8 Evolucionar | Evidencia a T08; ajustar lista y oferta; revisar con D05 | Mariana, Fabián Mora, Silvana Ocampo | Trimestral y anual | Mejoras verificadas y versionadas |

**Estado en diciembre de 2027.** Las **cinco primeras etapas están cerradas** y la **sexta está a medias**: los límites se comprobaron (reincidencia, costo y reclamos), pero la comparación con el grupo de control sigue en curso y la decisión de causas espera su primera lectura. Por eso I04 es *operativo*, no *efectivo*.

> **Laboratorio interactivo: La lista de implantación de I04**
>
> Marca los pasos cumplidos de las ocho etapas y mira en qué etapa está el sistema, qué falta y quién debe hacerlo. Carga «Diciembre de 2027» para ver el estado del caso y marca el paso pendiente de la etapa 6 para ver qué cambia.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/25-i04-reactivacion.html#25-lab-3

## La tecnología que lo sostiene

Las marcas son **ejemplos públicos del mercado, a diciembre de 2026**, no recomendaciones:

| Pieza | Qué hace en I04 | Ejemplos del mercado |
|---|---|---|
| CRM histórico | Exclientes, causa, consentimiento y contactos | Salesforce, HubSpot, Microsoft Dynamics 365 |
| BSS | Bajas, altas, cuenta y primera factura | El sistema de facturación del operador |
| OSS y órdenes | Cobertura, ONT en el domicilio y reinstalación | SmartOLT, OZMap |
| Registro de consentimiento | Consentimiento vigente y exclusión permanente | La herramienta de privacidad del operador |
| Mensajería | Ofertas por WhatsApp con consentimiento | WhatsApp Business Platform |
| Plataforma de datos y BI (*Business Intelligence*, inteligencia de negocio) | Padrón, tasas por causa, tablero | dbt, Apache Airflow, PostgreSQL; Power BI, Metabase |
| Plataforma de agentes | Segmentador y ejecutor con registro | LangGraph, Strands Agents |

El punto más sensible es el **registro de consentimiento**: un solo contacto a una persona que pidió el derecho al olvido es un incidente, no un detalle. Los agentes de recuperación se tratan en [«Agentes de IA para operadores»](https://aaramirez.github.io/agentes-de-ia-para-operadores/07-recuperacion-de-activaciones.html).

## Traspaso: lo que se entrega a los demás

El **traspaso** (*handoff*) es lo que otra persona necesita para continuar sin llamar a Mariana.

- **Decisiones tomadas:** `DEC-I04-001` (lunes 18 de enero: ventana de 12 meses, fijada por D02); `DEC-I04-002` (lunes 1 de marzo: exclusión permanente por derecho al olvido, probada cada mes).
- **Pendientes:** `DEC-I04-003` (qué causas se contactan, tras la lectura de febrero de 2028); la revisión anual con D05 de la separación de I01 e I04; el cierre de la etapa 6.
- **Supuestos:** que las tasas por causa de diciembre de 2026 describen al padrón; que el cupo reservado de 100 se mantiene; que el consentimiento no caduca antes de 12 meses.
- **Solicitudes a otros sistemas:** a I02, la causa de cada baja en el cierre; a T01, el padrón mensual; a G03, el cupo adicional cada lunes; a G01, la confirmación de zona estable.
- **El expediente:** este capítulo se descarga en Markdown con el enlace «Descargar en Markdown».

La idea clave: **reactivar no es traer a cualquiera de vuelta: es volver a ganar al que se fue por una causa que ya se corrigió, dentro de una ventana escrita, con permiso y con un cupo que no le quite el turno a un cliente nuevo.**

### Pruébate

- **¿Por qué Rosa Aguirre, que vuelve a los ocho meses, es una reactivación de I04 y no una alta de I01?**
  Respuesta: Porque regresa dentro de la ventana de inactividad de 12 meses; con una ventana de seis meses sería alta nueva. El cliente y el MRR son los mismos; cambia el indicador que sube.
- **¿Por qué la meta de 500 reactivaciones por mes choca con un churn bajo?**
  Respuesta: Porque el padrón de exclientes sale de las bajas: si I02 baja el churn, el padrón se achica (de unos 17.000 a unos 7.600) y 500 al mes serían más del 6 % del padrón cada mes.
- **¿Por qué mora y desconexión vale menos que mudanza aunque la reactivación cuesta casi lo mismo?**
  Respuesta: Porque reincide más (45 % contra 10 %) y lleva descuento: el valor neto a 12 meses es US$97 contra US$271.
- **¿Qué hace el sistema con alguien que pidió el derecho al olvido?**
  Respuesta: Lo marca con una exclusión permanente que ninguna lista, agente ni campaña puede saltar, y se prueba cada mes que no haya contactos a esa persona.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué otras definiciones de «cliente activo» o «cliente perdido» usan los operadores y las suscripciones, y cómo cambian el churn medido?
   Pista: busca «customer churn definition inactivity period».
2. ¿Qué es el valor de vida del cliente (*customer lifetime value*) y por qué la reincidencia lo cambia?
   Pista: busca «customer lifetime value churn».
3. ¿Qué obligaciones crea el derecho al olvido para quien guarda datos de ex clientes, y qué datos puede conservar por ley?
   Pista: busca «right to be forgotten data protection».
4. ¿En qué se diferencia un grupo de exclusión permanente (*holdout group*) de un grupo de control A/B temporal, y cuándo conviene mantenerlo?
   Pista: busca «holdout group marketing incrementality».

### Para saber más

- [Customer attrition](https://en.wikipedia.org/wiki/Customer_attrition) · lectura
- [Randomized controlled trial](https://en.wikipedia.org/wiki/Randomized_controlled_trial) · lectura
- [Agentes de IA para operadores: recuperación de activaciones](https://aaramirez.github.io/agentes-de-ia-para-operadores/07-recuperacion-de-activaciones.html) · curso
- [Documentación de Python: formato de cadenas](https://docs.python.org/3/library/string.html) · documentación
