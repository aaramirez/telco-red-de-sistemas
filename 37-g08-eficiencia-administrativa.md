---
titulo: "G08 Eficiencia Administrativa: hacerlo más rápido sin quitar las llaves"
curso: "Un telco como red de sistemas: caso de estudio"
posicion: "Capítulo 37 de 57"
url: https://aaramirez.github.io/telco-red-de-sistemas/37-g08-eficiencia-administrativa.html
autor: "Alexander A. Ramírez M."
licencia: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/deed.es)"
---

# G08 Eficiencia Administrativa: hacerlo más rápido sin quitar las llaves

*El lunes 27 de septiembre de 2027, Olga Prieto, jefa de cuentas por pagar de Fibra Ejemplo, revisa una factura que ya se pagó una vez: el proveedor la mandó dos veces y nadie lo notó hasta el cierre. Norma Ugarte, la gerente de administración, no pregunta cuánto cuesta: pregunta quién tenía las llaves. Este capítulo es el expediente de G08, el sistema que hace los procesos administrativos (facturas, nómina, reembolsos, conciliaciones) con menos costo y menos errores, sin perder el control. Harás dos laboratorios (el cierre contable y la segregación de funciones), la lista de implantación y una práctica en Python.*

> Versión en Markdown de la página, para leerla con un asistente de IA. Los laboratorios y diagramas interactivos están en https://aaramirez.github.io/telco-red-de-sistemas/37-g08-eficiencia-administrativa.html.

Caso de estudio: Fibra Ejemplo es un operador ficticio y todas sus cifras son ilustrativas. El modelo de 35 sistemas es una propuesta, no una norma.

El lunes 27 de septiembre de 2027, **Olga Prieto**, jefa de cuentas por pagar de **Fibra Ejemplo** (el operador ficticio de fibra óptica de este caso: unos 100.000 clientes en tres ciudades al empezar 2027; la historia y todas las cifras son **ilustrativas**), encuentra una factura de un proveedor de aseo que se pagó dos veces. El proveedor la mandó por correo y por el portal; nadie las cruzó. Son US$800, no una tragedia; lo que preocupa a **Norma Ugarte**, la gerente de administración, es el patrón. Cada mes se reciben unas 640 facturas y 24 minutos de trabajo manual por cada una: 256 horas. Si se hacen más rápido recortando revisiones, los errores llegan al pago. Si se mantienen todas las revisiones, el equipo no da abasto cuando la empresa crezca. G08 existe para resolver esa tensión.

Este es el expediente de **G08 Eficiencia Administrativa**. Sigue la anatomía común de los 35 sistemas (la ficha de 12 componentes y los 13 documentos del [capítulo 9](https://aaramirez.github.io/telco-red-de-sistemas/09-la-ficha-de-arquitectura.html); cómo leerlo, en el [capítulo 17](https://aaramirez.github.io/telco-red-de-sistemas/17-como-leer-un-expediente.html)). **Es una propuesta de diseño, no una norma:** la ficha, los documentos y las etapas son convenciones de este caso.

## La idea con una analogía, y qué no es este sistema

> **Imagínalo así.** Piensa en la administración de una casa con una caja fuerte. Se puede hacer más rápido pagar las cuentas (domiciliar los recibos, usar una sola hoja), pero la caja fuerte tiene dos llaves y las tienen dos personas distintas por una razón: una sola persona no debe poder abrirla y llevarse el dinero. Quitar una llave para «ir más rápido» no es eficiencia, es riesgo. La eficiencia buena es la que quita pasos que nadie necesita (tres copias del mismo papel, una firma que no revisa nada) y deja las llaves donde están.

El propósito de G08: **hacer más eficientes los procesos administrativos sin pérdida de control**. Un **resultado** (*outcome*) es el cambio que importa (una factura correcta pagada a tiempo), una **actividad** (*activity*) es lo que se hace (registrar una factura) y un **entregable** (*output*) es lo que se produce (la factura registrada). G08 se gestiona por el resultado: el **costo por transacción administrativa**, con límites de errores, de segregación de funciones y de plazo del cierre.

Qué **no** es G08, según la prueba del [capítulo 6](https://aaramirez.github.io/telco-red-de-sistemas/06-que-no-es-un-sistema.html):

- **No es el departamento de administración.** Es un **sistema orientado a resultados** (*outcome-oriented system*): tiene resultado propio, dueña y **ciclo cerrado** (*closed loop*) de medir, decidir, intervenir y aprender.
- **No es G05.** G05 ([capítulo 34](https://aaramirez.github.io/telco-red-de-sistemas/34-g05-productividad.html)) libera horas del trabajo operativo (visitas, contactos, órdenes); G08 mejora los procesos administrativos y sus controles. Si la frontera se vuelve dudosa, la resuelve D04.
- **No es T10.** T10 Finanzas y Tesorería ([capítulo 47](https://aaramirez.github.io/telco-red-de-sistemas/47-t10-finanzas-y-tesoreria.html)) es dueño de la política contable, del cierre y de la tesorería. G08 le entrega los procesos administrativos a tiempo.
- **No es G07.** G07 elige al proveedor ([capítulo 36](https://aaramirez.github.io/telco-red-de-sistemas/36-g07-abastecimiento.html)); G08 le paga con control.

## Ficha ejecutiva: lo esencial en una hoja

La **ficha ejecutiva** (`FAS_EXEC.md`) resume el expediente en una página. Datos de G08 a diciembre de 2027:

| Campo | Contenido |
|---|---|
| Resultado | Costo por transacción administrativa (`KPI.G08.COSTO_POR_TRANSACCION`; un **KPI**, *Key Performance Indicator*, es un indicador clave de desempeño) |
| Dueña | Norma Ugarte, gerente de administración |
| Línea base (*baseline*, dic. 2026) | US$17,43: 1.060 transacciones, 616 horas, US$18.480 |
| Situación (dic. 2027) | US$17,14: 1.204 transacciones (740 facturas, 160 nóminas, 240 reembolsos y 64 conciliaciones), 688 horas, US$20.640 |
| Meta (*target*) | US$11,55: tiempos de 16 min, 22 min, 18 min y 2 h por tipo de transacción (408 horas con los volúmenes de la línea base) |
| Línea de gasto | US$300.000 al mes en diciembre de 2026; US$297.000 en diciembre de 2027 (bruto 304, menos 7) |
| Decisión pendiente | `DEC-G08-003`: separar la conciliación bancaria del pago, que decide D02 |
| Etapa cerrada | 3 de 8 (ola 3, noviembre de 2027) |
| Próximo criterio | Reproceso calculado solo cada día, no por muestreo |

El costo por transacción **solo se vuelve más barato con el volumen**: si los clientes crecen, el costo por cliente baja solo. Por eso el indicador del contrato se acompaña de los límites; es informativo, no un objetivo para premiar.

## Identidad y límites: qué queda dentro, qué fuera y quiénes son los vecinos

**Dentro de G08:** las cuentas por pagar (facturas), la nómina, los reembolsos y compras menores, las conciliaciones, los contratos de arriendo y de servicios de la sede, los honorarios y la auditoría, el esquema de segregación de funciones y de permisos del ERP (*Enterprise Resource Planning*). **Fuera:** la política contable y el cierre (T10); la elección del proveedor (G07); el trabajo operativo (G05); los sueldos como decisión de talento (T02).

La figura 1 muestra al sistema con sus vecinos. **No recibe contratos de entrada** en el registro (versión 0.1): lo que necesita de otros sistemas lo pide por solicitud. Entrega una contribución operativa, `R027` (costos administrativos, a S03). La entrega que depende de G08 para el cierre (los datos administrativos antes del día 3) **no tiene relación en el registro**: es una solicitud a T10, sin contrato en el registro.

*Diagrama: **Los vecinos de G08.** Al centro, el sistema y su resultado. A la izquierda, sin contratos de entrada en el registro. A la derecha lo que entrega: los costos administrativos que consolida S03 (`R027`, en verde: contribución operativa), su única relación.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/37-g08-eficiencia-administrativa.html#37-diagrama-1))

## Contrato de resultados: costo por transacción, con sus límites

El **contrato de resultados** (*outcome contract*, `OUTCOMES.md`) fija qué se logra, cómo se verifica y qué no se puede degradar (la mecánica general, en «[Gestión por resultados con IA (inteligencia artificial)](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html)»). Este es `CR-G08 v1`, firmado por Alicia Ferrán (D02) en octubre de 2027:

| Campo | Contenido |
|---|---|
| Fórmula | Horas de trabajo administrativo × costo por hora ÷ transacciones del mes |
| Universo y fuente | Facturas, nóminas, reembolsos y compras menores, y conciliaciones; ERP y registro de tiempos por tipo (muestreo por tipo, no por persona) |
| **Línea base** | Diciembre de 2026: 640 facturas × 24 min + 140 nóminas × 30 min + 220 reembolsos y compras × 30 min + 60 conciliaciones × 3 h = 616 horas × US$30 = US$18.480; entre 1.060 transacciones, **US$17,43** |
| **Meta** | **US$11,55**: 16 min por factura, 22 por nómina, 18 por reembolso y 2 h por conciliación: 408 horas con los volúmenes de la línea base (408 × US$30 ÷ 1.060). Con los de diciembre de 2027 (740 facturas, 160 nóminas, 240 reembolsos y 64 conciliaciones) serían 456 horas y US$11,36 |
| Umbrales | Verde hasta 12,50; ámbar de 12,50 a 15,00; rojo por encima (hoy 17,14, rojo) |
| Relacionados | Reproceso (18 % a 6 %); errores que llegan a pago (0,9 % a menos de 0,5 %); ciclo: entradas administrativas del cierre listas el día 5 hábil, meta día 2 |

**Límites** (*guardrails*) que impiden maquillar el resultado:

1. **Errores que llegan a pago:** menos del 0,5 % de las facturas (hoy 0,9 %, unas 6 de 640). Una factura mal pagada cuesta más que los minutos que ahorró.
2. **Segregación de funciones:** cero combinaciones incompatibles de permisos en una misma persona (hoy 2).
3. **Plazo del cierre:** los libros cierran el día 3 hábil (T10) y el cierre conciliado el día 8; ninguna automatización lo retrasa.
4. **Autorización:** ningún pago por encima de su tope sin la aprobación del nivel que corresponde.

Por qué el costo por transacción es solo informativo: cuando los clientes crecen, el denominador crece y el costo baja sin que nadie haga nada mejor (**ley de Goodhart**, [resumen](https://en.wikipedia.org/wiki/Goodhart%27s_law)). En diciembre de 2027 el costo por transacción bajó de 17,43 a 17,14 solo por volumen. El avance real se ve en los tiempos por tipo y en el reproceso.

## Modelo causal: qué hace que una factura cueste 24 minutos

El **modelo causal** (*causal model*, `CAUSAL_MODEL.md`) explica qué mueve el resultado. Es un conjunto de hipótesis, no un hecho. Tiene cinco factores: el reproceso (el trabajo que se toca más de una vez), el grado de automatización, el número de aprobaciones, la calidad de los datos del proveedor y el volumen de transacciones.

*Diagrama: **El modelo causal de G08.** Cinco factores a la izquierda, uno intermedio y el resultado a la derecha. Contorno sólido: control directo; discontinuo: influenciable; tenue: externo. Cada flecha lleva su signo (verde sube el resultado, rojo lo baja). El reproceso es el factor más grande: una factura que se toca dos veces cuesta el doble.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/37-g08-eficiencia-administrativa.html#37-diagrama-2))

La evidencia es desigual. **Alta:** el reproceso (el 18 % de las facturas se toca más de una vez, según el muestreo de septiembre de 2027; 17 % en noviembre) y el volumen. **Media:** la automatización: las pruebas son de otros operadores y de un piloto interno pequeño. **Baja:** el efecto de quitar una aprobación, que puede bajar días de ciclo pero sube el error; el primer laboratorio lo muestra con números. **Lo que no se sabe:** cuánto del reproceso es culpa del proveedor (datos mal escritos) y cuánto del proceso interno.

## Intervenciones y modo de operación: cuatro palancas

Una **palanca** (*lever*) es lo que G08 puede mover; una **intervención** (*intervention*) es la acción concreta, con su disparador, costo, efecto esperado y reversión:

| ID | Qué se hace (disparador) | Costo | Efecto esperado | Reversión |
|---|---|---|---|---|
| `INT-G08-01` Cotejo de tres vías automático | Comparar orden de compra, recepción y factura; pasa sola si coincide dentro de 2 % (toda factura de proveedor) | Plataforma de flujos del programa y 60 horas de T03 | De 24 a 16 minutos por factura (−33 %) | Volver al cotejo manual |
| `INT-G08-02` Reducir el reproceso | Pedir al proveedor datos completos y rechazar en la entrada (factura con más de un campo incompleto) | Horas de Olga Prieto | Reproceso de 18 % a 6 % | Restaurar el paso anterior |
| `INT-G08-03` Aprobación por monto | Pagos hasta US$5.000 los aprueba Norma; por encima, Esther Campos (T10) | Ninguno | Menos esperas, mismo control | Volver a la aprobación única |
| `INT-G08-04` Quick wins de gasto (sede y arriendos) | Renegociar arriendos y consolidar sede (contrato con vencimiento en 90 días) | Horas de Norma | −US$7.000 al mes de **OPEX** (*operating expenditure*, gasto operativo) | No aplica: es un contrato |

La figura 3 muestra las seis llaves de un pago.

*Diagrama: **Las seis llaves de un pago.** Pedir, recibir, registrar, aprobar, pagar y conciliar, cada una con una persona distinta. El cotejo de tres vías cubre pedir, recibir y registrar; la aprobación va por monto (Norma hasta US$5.000; Esther por encima); la conciliación diaria la hace otra persona. Incompatibles en una misma persona: crear proveedor con aprobar o pagar; registrar con aprobar; aprobar con pagar; pagar con conciliar; administrar usuarios con aprobar o pagar.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/37-g08-eficiencia-administrativa.html#37-diagrama-3))

El **primer laboratorio** deja quitar reprocesos y mira cuántos días baja el cierre y qué control se pierde.

> **Laboratorio interactivo: El cierre contable**
>
> El cierre administrativo hoy tarda 5,0 días y deja un 0,90 % de errores que llegan a pago. Mueve el reproceso, la automatización y tres controles (cotejo de tres vías, segunda aprobación en pagos altos y conciliación diaria). Mira los días del cierre y el error que llega a pago. Prueba «automatizar sin quitar controles» y compara con «Quitar los tres controles, sin automatizar»: ¿cuántos días se ganan y cuántos errores se dejan pasar?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/37-g08-eficiencia-administrativa.html#37-lab-1

Con el 6 % de reproceso, automatización total y todos los controles, el cierre baja de 5,0 a 2,1 días y el error de 0,90 % a 0,50 %. Quitar los tres controles sin automatizar baja el cierre a 3,5 días (un día y medio menos) pero el error sube a 2,60 %: casi el triple. Automatizar y quitar solo la segunda aprobación da 1,6 días y 1,20 % de error. La eficiencia buena es la primera: **más rápido y con el mismo control**.

## Capacidades: lo que G08 sabe hacer, lo que le falta y quién se lo presta

Una **capacidad** (*capability*) es algo que el sistema debe poder hacer para que sus intervenciones funcionen:

- **Humanas:** cuentas por pagar y conciliación (Olga Prieto y su equipo); aprobación y control (Norma Ugarte, Esther Campos); administración de usuarios del ERP (Graciela).
- **De datos:** tiempos por tipo de transacción, reproceso por proveedor y registro de permisos del ERP (T01).
- **De tecnología y agentes:** ERP con flujos de aprobación; un agente de cotejo en **modo sombra** (*shadow mode*: marca y recomienda, pero no cambia nada; T03).
- **Servicio de otros sistemas:** proveedores creados y evaluados (G07); política contable y calendario de cierre (T10); capacitación (T02).

Hoy pesan dos brechas: el reproceso se mide por muestreo mensual y no todos los días (**datos**), y los permisos del ERP crecieron por acumulación, sin un diseño (**proceso**).

## Roles: la dueña, la jefa de cuentas por pagar y las seis llaves

Un **rol** es un contrato: qué aporta, con qué autoridad y con cuánta dedicación (la doble estructura se explica en el [capítulo 8](https://aaramirez.github.io/telco-red-de-sistemas/08-personas-capacidades-y-roles.html)).

| Rol | Quién | Dedicación | Autoridad |
|---|---|---|---|
| Dueña del resultado (*outcome owner*) | Norma Ugarte, gerente de administración | 40 % | Aprobar pagos hasta US$5.000 y cambios al proceso (nivel 3) |
| Jefa de cuentas por pagar | Olga Prieto | 80 % | Registrar facturas (P2) y conciliar el banco (P5) (nivel 2) |
| Tesorería y control | Esther Campos (T10) | 10 % | Aprobar pagos sobre US$5.000 (P3) |
| Ejecución del pago | Mariela, de finanzas de la sede | 20 % | Ejecutar el pago en el banco (P4) |
| Compras | Joaquín Medrano (G07) | 5 % | Crear proveedores (P1) |
| Administración del ERP | Graciela | 10 % | Administrar usuarios (P6) |
| Agentes | `ag-g08-observador` y `ag-g08-cotejador` | Continuo | Marcan diferencias y proponen; nunca pagan |

Los seis permisos son P1 (crear proveedor), P2 (registrar factura), P3 (aprobar pago), P4 (ejecutar pago), P5 (conciliar banco) y P6 (administrar usuarios del ERP). Los agentes son **roles dentro del sistema**, nunca un sistema aparte, y nunca pagan ni aprueban.

## Interfaces: lo que entrega a S03

Un **contrato de interfaz** (*interface contract*) dice qué se entrega, cuándo, con qué calidad y a quién se escala si falla (los tipos y colores, en el [capítulo 11](https://aaramirez.github.io/telco-red-de-sistemas/11-interfaces-y-contratos.html)). G08 tiene una sola relación en el registro:

| Relación | Con quién | Tipo | Qué fluye |
|---|---|---|---|
| `R027` | G08 → S03 Eficiencia de Gastos Operativos | Contribución operativa | Costos administrativos |

`CI-R027`, con Emilio Duarte: el día 5 hábil, el gasto administrativo por línea (personal de apoyo, sede, honorarios, viajes) y los ahorros con sus dos facturas ([capítulo 21](https://aaramirez.github.io/telco-red-de-sistemas/21-s03-eficiencia-de-gastos.html)). Lo demás son **solicitudes** que no están en el registro: a T10, que los datos administrativos del cierre estén el día 2 hábil para que los libros cierren el día 3; a G07, proveedores creados con datos completos. Cada contrato fija un **acuerdo de nivel de servicio** (*SLA, Service Level Agreement*), un **escalamiento** (*escalation*) y una versión.

## Recursos: demanda, capacidad y presupuesto

Los **recursos** (`RESOURCES.md`) son lo que el sistema consume. La línea de G08 es de **US$300.000 al mes** en diciembre de 2026: personal de apoyo propio 190, sede 55, honorarios y auditoría 35, viajes y varios 20. A diciembre de 2027, bruto de 304 menos 7 de ahorro (arriendos y sede; 5 en septiembre) es **297**: US$2,57 por cliente frente a US$3,00. Es OPEX; no hay **CAPEX** (*capital expenditure*, inversión). El sueldo del personal de **TI** (*information technology*, tecnologías de la información) y los del equipo de G05 están en esta línea. Las horas de trabajo administrativo que mide G08 se valoran a US$30 la hora (costo cargado del personal operativo: US$4.800 al mes por persona de 160 horas); las dedicaciones al programa, en cambio, a US$6.000 por persona al mes.

La caída de US$3,00 a US$2,57 por cliente viene sobre todo del crecimiento (115.376 clientes en vez de 100.000) y de los US$7.000 de arriendos: no del cotejo automático, que aún no opera. El segundo laboratorio muestra el control más importante del gasto administrativo.

> **Laboratorio interactivo: Segregación de funciones**
>
> Asigna los seis permisos (P1 a P6) a las seis personas y mira qué combinaciones permiten un fraude: crear un proveedor y aprobar o pagar, registrar y aprobar, aprobar y pagar, pagar y conciliar, administrar usuarios y aprobar o pagar. Carga «Diciembre de 2026», «Diciembre de 2027» y «Diseño aprobado» y cuenta las combinaciones. Después prueba «Todo en una persona»: ¿cuántas hay? ¿Qué cambio mínimo arregla las dos que quedan?
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/37-g08-eficiencia-administrativa.html#37-lab-2

En diciembre de 2026 hay 4 combinaciones incompatibles en 3 personas (Olga 2, Esther 1, Mariela 1); en diciembre de 2027, 2 (Esther con P3 y P4, Mariela con P4 y P5). El diseño aprobado tiene cero: Joaquín P1; Olga P2 y P5; Norma P3 hasta US$5.000; Esther P3 por encima de ese monto; Mariela P4; Graciela P6. «Todo en una persona» da 7 combinaciones, las siete pares incompatibles posibles. La **segregación de funciones** (*separation of duties*; [resumen](https://en.wikipedia.org/wiki/Separation_of_duties)) es la idea de que ninguna persona controle un proceso completo.

## Decisiones y autonomía: qué decide quién

La **autonomía acotada** (*bounded autonomy*) dice qué puede hacer cada nivel sin pedir permiso (los cuatro niveles, en el [capítulo 12](https://aaramirez.github.io/telco-red-de-sistemas/12-gobierno-decisiones-y-autonomia.html)):

| Nivel | Quién | Qué decide |
|---|---|---|
| 1 Automático | `ag-g08-cotejador` | Marcar una factura que pasa el cotejo de tres vías; no paga ni aprueba |
| 2 Operativo | Olga Prieto | Registrar, rechazar por datos incompletos y pasar a revisión |
| 3 Dueña | Norma Ugarte | Aprobar hasta US$5.000; cambiar el proceso; excepciones de permisos por menos de 30 días |
| 4 Gobierno | D02, D01, D03 | Cambiar el diseño de segregación; pagos extraordinarios; cambiar la meta |

Están **prohibidas** las acciones que maquillan el resultado: reclasificar un error como «ajuste», quitar una aprobación para bajar el ciclo, dividir un pago para eludir un tope, o que un agente apruebe o pague. Si falta el dato, el estado es «desconocido», no verde.

## Observabilidad: ver el error antes del pago

La **observabilidad** (*observability*) es poder ver el estado del sistema con indicadores que llevan a una decisión:

| Indicador | Tipo | Fórmula y fuente | Alerta y acción |
|---|---|---|---|
| `KPI.G08.COSTO_POR_TRANSACCION` | Resultado (rezagado) | Horas × costo ÷ transacciones; ERP y tiempos, mensual | Informativo; sobre 15,00: revisión |
| `KPI.G08.REPROCESO` | Adelantado | Transacciones tocadas más de una vez ÷ total; ERP, diario | Sobre 10 %: revisar el proveedor y el paso |
| `KPI.G08.ERRORES_A_PAGO` | Límite | Pagos con error ÷ pagos; conciliación, mensual | Sobre 0,5 %: congelar la automatización |
| `KPI.G08.SEGREGACION` | Límite | Combinaciones incompatibles de permisos; ERP, semanal | Mayor que 0: decisión de Norma |

Un **indicador adelantado** (*leading indicator*) avisa antes (el reproceso anticipa el costo); uno **rezagado** (*lagging indicator*) confirma después. La práctica corre un cotejo de tres vías sobre ocho facturas.

### Práctica (en la terminal): Cotejo de tres vías de ocho facturas

Vas a correr un script de Python (solo la biblioteca estándar, sin instalar nada) que compara cada factura con su orden de compra y su recepción, detecta precio fuera de tolerancia, cantidad no recibida, facturas duplicadas y facturas sin recepción, y calcula el tiempo con y sin cotejo automático. Guárdalo como `cotejo.py`.

```
# Cotejo de tres vías: orden de compra, recepción y factura de 8 facturas de proveedores
TOLERANCIA = 0.02   # el precio puede diferir hasta un 2 %
# (factura, proveedor, orden: cantidad y precio, recibido: cantidad, factura: cantidad y precio, fecha)
FACTURAS = [
    ("F-9001", "Fibras del Norte", (100, 4.00), 100, (100, 4.00), "03"),
    ("F-9002", "Fibras del Norte", (50, 12.00), 50, (50, 12.30), "03"),   # precio +2,5 %
    ("F-9003", "Conectores Andes", (200, 1.10), 150, (200, 1.10), "04"),  # se recibió menos de lo facturado
    ("F-9004", "Servicios de Aseo", (1, 800.00), 1, (1, 800.00), "05"),
    ("F-9005", "Servicios de Aseo", (1, 800.00), 1, (1, 800.00), "05"),   # duplicada
    ("F-9006", "Cajas de Fibra del Sur", (40, 22.50), 40, (40, 22.50), "08"),
    ("F-9007", "Cajas de Fibra del Sur", (40, 22.50), 0, (40, 22.50), "09"),   # sin recepción
    ("F-9008", "Fibras del Norte", (100, 4.00), 100, (100, 4.00), "10"),
]
MINUTOS_MANUAL, MINUTOS_PASA, MINUTOS_REVISION = 24, 3, 12   # por factura: a mano; con cotejo automático si pasa; si va a revisión
vistas, problemas, ok = set(), [], 0   # una factura igual a otra del mismo día es sospechosa
for fac, prov, (cant_o, pre_o), recibido, (cant_f, pre_f), dia in FACTURAS:
    motivos = []
    if (prov, cant_f, pre_f, dia) in vistas:
        motivos.append("posible duplicada")
    vistas.add((prov, cant_f, pre_f, dia))
    if recibido == 0:
        motivos.append("sin recepción")
    elif recibido < cant_f:
        motivos.append(f"se recibieron {recibido} y se facturan {cant_f}")
    if abs(pre_f - pre_o) / pre_o > TOLERANCIA:
        motivos.append(f"precio {100 * (pre_f - pre_o) / pre_o:+.1f} %")
    if motivos:
        problemas.append((fac, motivos))
    else:
        ok += 1
print(f"{ok} de {len(FACTURAS)} facturas pasan solas; {len(problemas)} van a revisión:")
for fac, m in problemas:
    print(f"  {fac}: {', '.join(m)}")
manual = len(FACTURAS) * MINUTOS_MANUAL
auto = ok * MINUTOS_PASA + len(problemas) * MINUTOS_REVISION
print(f"Trabajo: {manual} min a mano contra {auto} min con cotejo automático ({100 * (1 - auto / manual):.0f} % menos)")
```

```
# Windows
python cotejo.py

# macOS y Linux
python3 cotejo.py
```

1. Corre el script. Debe decir que 4 de 8 facturas pasan solas y que 4 van a revisión (F-9002 precio +2,5 %, F-9003 se recibieron 150 y se facturan 200, F-9005 posible duplicada, F-9007 sin recepción), con 192 minutos a mano contra 60 con cotejo automático (69 % menos). Python escribe el punto decimal; en el caso se escribe con coma.
2. Cambia `TOLERANCIA` a `0.03`: ¿qué factura deja de ir a revisión? ¿Es buena idea?
3. Agrega una novena factura con precio 5 % menor que la orden: ¿la detecta? ¿Debería?

**Qué observar:** el cotejo no decide: separa lo que pasa solo de lo que necesita una persona. La muestra está cargada a propósito con cuatro problemas de ocho; en la realidad se espera que la gran mayoría pase sola, y el diseño de G08 apunta a bajar el tiempo de 24 a 16 minutos por factura (−33 %), no al −69 % de esta muestra. Si la tolerancia se sube para que pase la F-9002, el precio pagado de más es un riesgo que alguien eligió.

## Evaluación: cómo se prueba que una mejora funcionó

La **evaluación** (`EVALUATION.md`) responde si una intervención produjo el cambio. Que el costo por transacción baje un mes no prueba nada (el volumen lo mueve). G08 evalúa con comparaciones directas: el piloto de cotejo automático corre sobre las facturas de dos proveedores grandes durante 8 semanas, contra las facturas de los demás proveedores (**grupo de control**, *control group*), mirando minutos por factura y errores que llegan a pago.

- **Tamaño:** con 640 facturas al mes, el piloto cubre unas 250 facturas en 8 semanas por grupo; un error de 0,9 % son 2 facturas: no se distingue de 0,5 %. Por eso el error se evalúa en los seis meses, y el tiempo en las 8 semanas.
- **Regla escrita antes:** escalar si el tiempo baja al menos 6 minutos por factura sin que suban los errores a pago; pivotar entre 3 y 6; detener si los errores superan 0,5 % o aparece una combinación incompatible.
- **Limitación:** dos proveedores grandes tienen mejores datos que el resto; el resultado puede ser mejor que el real. El informe lo dirá.

La **atribución** (*attribution*) de ahorros de sede y arriendos es directa: cada contrato tiene su factura anterior y su factura nueva (regla de S03 de dos facturas consecutivas). La de tiempo no: ningún ahorro de horas se cuenta como caja mientras las personas sigan en la misma línea (la capacidad liberada que G05 registra, no como ahorro). Contarlo dos veces sería **doble conteo** (*double counting*).

## Aprendizaje y gobierno: qué cambia cuando se aprende

El **aprendizaje** (`LEARNING.md`) es lo que se cambia con lo que se midió. Cada hallazgo queda como `APR-G08-NNN` y pasa a T08 ([capítulo 45](https://aaramirez.github.io/telco-red-de-sistemas/45-t08-aprendizaje-y-mejora.html)). `APR-G08-001`: la factura que se pagó dos veces no la detectó nadie porque el control de duplicados era una revisión visual; ahora es una regla del cotejo. `APR-G08-002`: los permisos del ERP se acumularon por conveniencia: cada vez que alguien cubría una ausencia, se le daba un permiso y no se retiraba. La **retroalimentación** (*feedback*) cierra un ciclo mensual con S03 (gasto) y con T10 (cierre).

El **gobierno** (`GOVERNANCE.md`) fija quién cambia qué. `CR-G08` se versiona; cambiar la meta, un límite o el esquema de permisos exige a D02. Las **decisiones** quedan en el registro:

- `DEC-G08-001` (lunes 27 de septiembre de 2027): el costo por transacción es informativo y el avance se mide por tiempos por tipo y reproceso; ningún límite de control se recorta para bajarlo.
- `DEC-G08-002` (martes 26 de octubre de 2027): diseño de segregación con seis permisos y tope de aprobación de US$5.000 para Norma.
- `DEC-G08-003` (pendiente; propuesta del lunes 13 de diciembre de 2027): quitar a Esther el pago (P4) y a Mariela la conciliación (P5), con Olga a cargo de P5; decide D02.

Una vez al año D05 ([capítulo 52](https://aaramirez.github.io/telco-red-de-sistemas/52-d05-evaluacion-y-adaptacion.html)) revisa si G08 y G05 deben fusionarse y audita el esquema de segregación.

## Cómo se implementa, paso a paso: las ocho etapas

El método de ocho etapas (el [capítulo 10](https://aaramirez.github.io/telco-red-de-sistemas/10-como-se-implementa-un-sistema.html) es su dueño) se aplicó a G08 así. G08 es de la ola 3 (agosto a octubre de 2027):

| Etapa | Qué se hace y quién | Cuánto | Criterio que la cierra |
|---|---|---|---|
| 1 Definir | Dueña, línea base de US$17,43 y `CR-G08 v1` (Norma Ugarte, Alicia Ferrán) | 5 semanas | Contrato firmado con línea base, meta y límites |
| 2 Modelar | Mapa de procesos, permisos P1 a P6 y modelo causal | 6 semanas | Hipótesis con evidencia y lo que no se sabe |
| 3 Diseñar | Cuatro intervenciones, contrato con S03, diseño de segregación y matriz de decisiones | 8 semanas | Modelo operativo y contratos aprobados |
| 4 Instrumentar | Reproceso, ciclo y errores calculados solos; agente en sombra; alertas | 9 semanas | Indicadores calculados solos y alertas probadas |
| 5 Implementar | Procedimientos, reasignación de permisos, piloto de cotejo | 12 semanas | Piloto operando con reversión escrita |
| 6 Validar | Comparar tiempo y errores contra el grupo de control | 4 semanas | Decisión escalar, pivotar o detener |
| 7 Operar | Cadencia diaria, semanal y mensual; tres meses con reproceso en 6 % | Continuo y 3 meses | Meta sostenida sin combinaciones incompatibles |
| 8 Evolucionar | Lecciones y revisión anual con D05 | 1 mes y anual | Mejoras versionadas |

**Estado en diciembre de 2027:** las etapas 1 a 3 están cerradas (el modelo operativo se aprobó el lunes 22 de noviembre). La 4 está empezada: las alertas están definidas, pero el reproceso todavía se mide por muestreo y no solo. Faltan la 5 a la 8.

*Diagrama: **G08 en diciembre de 2027.** Las ocho etapas del método: tres cerradas (verde), una en curso (naranja) y cuatro sin empezar (discontinuas). Una etapa se cierra solo cuando todos sus pasos están cumplidos.* ([ver el diagrama](https://aaramirez.github.io/telco-red-de-sistemas/37-g08-eficiencia-administrativa.html#37-diagrama-4))

El **tercer laboratorio** es la lista de implantación: marca los pasos y mira qué etapa alcanza el sistema.

> **Laboratorio interactivo: La lista de implantación de G08**
>
> Marca los pasos cumplidos y mira en qué etapa está G08, qué falta y quién debe hacerlo. Empieza con «Diciembre de 2027» (tres etapas cerradas y la cuarta a medias) y desmarca el diseño de segregación de la etapa 3: ¿qué pasa con las etapas posteriores? Después marca solo el piloto de cotejo de la etapa 5 sin las anteriores y comprueba que no adelanta al sistema.
>
> Se usa en la página: https://aaramirez.github.io/telco-red-de-sistemas/37-g08-eficiencia-administrativa.html#37-lab-3

## La tecnología que lo sostiene

G08 se apoya en herramientas, que no son el sistema:

- **ERP:** SAP S/4HANA, Odoo u Oracle NetSuite, con cuentas por pagar, nómina, flujos de aprobación y roles (ejemplos públicos del mercado a diciembre de 2026).
- **Cotejo y captura de facturas:** el módulo del ERP o herramientas de lectura de documentos; las facturas electrónicas llegan en formato estructurado.
- **Gobierno de accesos:** el módulo de roles del ERP y un informe de combinaciones incompatibles (*segregation of duties report*).
- **Datos y tablero:** la plataforma de T01 con reproceso y tiempos por tipo.
- **Agentes:** la plataforma de T03, con registro de cada llamada.

Ninguna trae el diseño de segregación ni las llaves: eso lo pone G08. El [capítulo 55](https://aaramirez.github.io/telco-red-de-sistemas/55-la-plataforma-esm.html) reúne la lista completa. El marco de referencia del control interno es **COSO** (*Committee of Sponsoring Organizations of the Treadway Commission*, comité de organizaciones patrocinadoras de la Comisión Treadway; [sitio](https://www.coso.org/)).

## Traspaso: decisiones, pendientes y el expediente para descargar

**Decisiones tomadas:** `DEC-G08-001` y `DEC-G08-002`, arriba.

**Pendientes:** `DEC-G08-003` (quitar combinaciones incompatibles); reproceso calculado solo; agente de cotejo de sombra a recomendación; piloto de cotejo; entrega de datos al cierre el día 2.

**Supuestos:** las cifras son las del caso; los tiempos por tipo salen de un muestreo; el costo por hora (US$30) es el cargado del personal operativo.

**Solicitudes a otros sistemas:** a T10, el calendario del cierre y el aviso de cambios en la política; a G07, proveedores creados con datos completos; a S03, registrar el ahorro de sede con dos facturas; a T03, el agente de cotejo con registro de cada acción; a G05, que no cuente como ahorro las horas que libere el cotejo.

La idea clave: **la eficiencia administrativa buena quita pasos que nadie necesita y deja cada llave en manos de una persona distinta.**

### Pruébate

- **¿Por qué el costo por transacción baja solo cuando crece la empresa, y qué se hace con eso?**
  Respuesta: Porque el denominador crece; se usa solo como información y el avance real se mide por tiempos por tipo y reproceso.
- **Quitar todos los controles, sin automatizar, baja el cierre de 5,0 a 3,5 días pero sube el error de 0,90 % a 2,60 %. ¿Es una mejora?**
  Respuesta: No: se ganan 1,5 días y los errores a pago casi se triplican. La mejora buena es automatizar sin quitar controles (2,1 días y 0,50 %).
- **¿Qué dos permisos no puede tener una misma persona entre los de crear proveedor, registrar factura, aprobar pago, ejecutar pago, conciliar banco y administrar usuarios?**
  Respuesta: Entre otros pares, crear proveedor con aprobar o ejecutar el pago, aprobar con ejecutar, ejecutar con conciliar; son siete los pares incompatibles.
- **¿Por qué el cotejo de tres vías no «decide» el pago?**
  Respuesta: Porque separa lo que coincide de lo que no y deja la decisión a una persona; el agente nunca paga ni aprueba.

### Para investigar

*Estas preguntas no se responden en el capítulo: búscalas por tu cuenta.*

1. ¿Qué es una factura electrónica en formato estructurado y cómo reduce la captura manual?
   Pista: busca «structured e-invoice XML accounts payable».
2. ¿Cómo funciona la lectura inteligente de documentos (reconocimiento óptico de caracteres) y qué errores comete con una factura?
   Pista: busca «invoice OCR extraction accuracy».
3. ¿Cuáles son los cinco componentes del marco COSO de control interno?
   Pista: busca «COSO internal control five components».
4. ¿Cómo se calcula el costo por transacción en cuentas por pagar y por qué se compara entre empresas con cuidado?
   Pista: busca «cost per invoice processed benchmark».
5. ¿Cómo se calcula el costo cargado por hora de una persona (sueldo, prestaciones y cargas) y por qué difiere del sueldo?
   Pista: busca «fully loaded cost per hour employee».

### Para saber más

- [Separation of duties](https://en.wikipedia.org/wiki/Separation_of_duties) · artículo de referencia
- [COSO](https://www.coso.org/) · marco de control interno
- [Goodhart's law](https://en.wikipedia.org/wiki/Goodhart%27s_law) · artículo de referencia
- [Gestión por resultados con IA: el contrato de resultados](https://aaramirez.github.io/gestion-por-resultados/04-contrato-de-resultados.html) · curso
