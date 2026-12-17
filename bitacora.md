## Diccionario de datos

| Propiedad | Tipo de datos | Significado |
| :--- | :---: | ---: |
| id | int | Identificador único de cada registro de venta |
| fecha | string | Fecha de la venta en formato `AAAA-MM-DD` |
| cliente | string | Código del cliente asociado a la venta |
| producto | string | Nombre del producto vendido |
| ciudad | string | Ciudad registrada para la venta |
| cantidad | int | Cantidad de unidades registradas en la venta |
| precio | int | Precio unitario del producto, expresado en pesos colombianos |

## Plan de indicadores (pseudocódigo previo a la programación)

- **`valorVenta(venta)`**
  - Iniciar el resultado como `cantidad × precio`.
  - Devolver ese resultado. Es la función auxiliar de los indicadores monetarios.
- **`totalVendido(ventas)`**
  - Iniciar `total` en `0`.
  - Recorrer cada `venta` con `for...of`.
  - Si `cantidad > 0`, acumular `valorVenta(venta)` en `total`.
  - Devolver `total`.
- **`unidadesVendidas(ventas)`**
  - Iniciar `unidades` en `0`.
  - Recorrer cada `venta` con `for...of`.
  - Si `cantidad > 0`, acumular `cantidad` en `unidades`.
  - Devolver `unidades`.
- **`ventaMayor(ventas)`**
  - Iniciar `mayor` en `null`, porque todavía no hay un registro candidato.
  - Recorrer cada `venta` con `for...of`.
  - Si `cantidad > 0` y no hay candidato o `valorVenta(venta)` lo supera, guardar el registro completo en `mayor`.
  - Devolver `mayor`; para un arreglo vacío o sin ventas válidas se devuelve `null`.
- **`ticketPromedio(ventas)`**
  - Iniciar `total` y `cantidadValidas` en `0`.
  - Recorrer cada `venta` con `for...of`.
  - Si `cantidad > 0`, acumular `valorVenta(venta)` y aumentar `cantidadValidas` en `1`.
  - Si no hay ventas válidas, devolver `0`; en otro caso devolver `total / cantidadValidas`.
- **`ventasPorCiudad(ventas, ciudad)`**
  - Normalizar la ciudad solicitada quitando espacios al inicio/final y convirtiendo a minúsculas.
  - Iniciar `total` en `0` y recorrer cada `venta` con `for...of`.
  - Si la venta es válida (`cantidad > 0`) y su ciudad normalizada coincide, acumular `valorVenta(venta)`.
  - Devolver `total`.

**Decisiones para entradas vacías o sin ventas válidas:** los totales y unidades devuelven `0`; el ticket promedio devuelve `0` porque no hay divisor válido; `ventaMayor` devuelve `null`, ya que no existe un registro que pueda devolver. Una venta con cantidad igual a cero no suma unidades ni ingreso y no participa en el promedio ni en la búsqueda de la venta mayor.

## Pruebas de las funciones

Las funciones que reciben arreglos se probaron con `ventas` completo (12 registros), el arreglo de un registro `[ventas[0]]` y el arreglo vacío `[]`. Para `ventasPorCiudad` se usaron respectivamente `"  mEdElLíN "`, `"medellín"` y `"Medellín"` como ciudad solicitada. `valorVenta` recibe un registro, no un arreglo: se probó con el registro `id: 1` y el registro `id: 8` (cantidad cero).

| Función | Arreglo completo | Un registro (`id: 1`) | Arreglo vacío |
| :--- | ---: | ---: | ---: |
| `totalVendido` | `985000` | `84000` | `0` |
| `unidadesVendidas` | `21` | `2` | `0` |
| `ventaMayor` | Registro completo `id: 10` | Registro completo `id: 1` | `null` |
| `ticketPromedio` | `89545.45454545454` | `84000` | `0` |
| `ventasPorCiudad` | `476000` | `84000` | `0` |

Comprobaciones de `valorVenta`: para el registro `id: 1` devuelve `84000`, y para el registro `id: 8`, que tiene cantidad cero, devuelve `0`. Esta función recibe un registro y no un arreglo, por lo que las pruebas de arreglo completo, unitario y vacío no aplican. La prueba automatizada comparó los resultados con aserciones; todas pasaron.

## Trazas manuales

### Traza de `totalVendido(ventas)`

Se acumula el valor de cada venta válida (`cantidad > 0`); el registro `id: 8` se omite.

| ID | Cantidad × precio | Condición | Total acumulado |
| ---: | ---: | :--- | ---: |
| 1 | 2 × 42000 = 84000 | válida | 84000 |
| 2 | 1 × 26000 = 26000 | válida | 110000 |
| 3 | 1 × 95000 = 95000 | válida | 205000 |
| 4 | 1 × 42000 = 42000 | válida | 247000 |
| 5 | 3 × 45000 = 135000 | válida | 382000 |
| 6 | 2 × 26000 = 52000 | válida | 434000 |
| 7 | 1 × 120000 = 120000 | válida | 554000 |
| 8 | 0 × 42000 = 0 | omitida | 554000 |
| 9 | 2 × 45000 = 90000 | válida | 644000 |
| 10 | 4 × 42000 = 168000 | válida | 812000 |
| 11 | 1 × 95000 = 95000 | válida | 907000 |
| 12 | 3 × 26000 = 78000 | válida | 985000 |

Resultado manual: `985000`. Resultado del programa para `totalVendido(ventas)`: `985000`. Coinciden.

### Traza de `ventasPorCiudad(ventas, "Medellín")`

La comparación normaliza mayúsculas/minúsculas y quita espacios sobrantes. Solo se acumulan las ventas válidas de Medellín; `id: 5` coincide aunque el dato original diga `medellín`.

| ID | Ciudad registrada | ¿Coincide y la cantidad es mayor que 0? | Total acumulado |
| ---: | :--- | :--- | ---: |
| 1 | Medellín | Sí | 84000 |
| 2 | Bogotá | No | 84000 |
| 3 | Cali | No | 84000 |
| 4 | Medellín | Sí | 126000 |
| 5 | medellín | Sí | 261000 |
| 6 | Bogotá | No | 261000 |
| 7 | Medellín | Sí | 381000 |
| 8 | Cali (cantidad 0) | No | 381000 |
| 9 | Cali | No | 381000 |
| 10 | Pereira | No | 381000 |
| 11 | Medellín | Sí | 476000 |
| 12 | Bogotá | No | 476000 |

Resultado manual: `476000`. Resultado del programa para `ventasPorCiudad(ventas, "  mEdElLíN ")`: `476000`. Coinciden.

## Ventas por fecha y reporte

`ventasDelDia(ventas, fecha)` recorre/filtra los registros por fecha exacta (`AAAA-MM-DD`) y devuelve solo las ventas válidas (`cantidad > 0`). Así, un día sin ventas válidas produce un arreglo vacío; el reporte calcula para cada día la cantidad de registros válidos, unidades y total vendido. En la muestra, el `2026-09-01` tiene 2 ventas válidas, 3 unidades y un total de `$ 110.000`; el `2026-09-07` no tiene ventas y muestra 0 registros, 0 unidades y `$ 0`.

El reporte presenta resumen general, totales por ciudad, unidades por producto, top 3 por valor y los dos resúmenes diarios. Los importes se muestran con `toLocaleString("es-CO")`. Para mostrar nombres de ciudad legibles sin duplicar grupos, el total se calcula con claves normalizadas y se presenta el primer nombre original recortado asociado a cada clave.

## Errores reportados: reproducción y corrección

### 1. Nombres de funciones incorrectos en el reporte

- **Síntoma:** el reporte heredado usa identificadores como `totalUnidades`, `ventaMayorValor`, `ventasDeCiudad` y `promedioPorVenta`; no corresponden a nombres exportados por `analitica.js` y fallan al importar o invocar esos indicadores.
- **Entrada que lo produce:** ejecutar un reporte que solicita esos nombres de la API analítica actual.
- **Hipótesis:** el reporte quedó con nombres de una versión anterior, mientras que los indicadores fueron renombrados.
- **Prueba realizada:** se inspeccionaron los exports del módulo; `unidadesVendidas`, `ventaMayor`, `ventasPorCiudad` y `ticketPromedio` sí existen. La prueba de regresión verificó también que no existen exports `totalUnidades`, `ventaMayorValor`, `ventasDeCiudad` ni `promedioPorVenta`. `node src/reporte.js` termina correctamente usando los nombres vigentes.
- **Causa:** desacuerdo entre los nombres importados y los nombres públicos exportados.
- **Corrección:** importar y llamar los nombres que exporta `analitica.js`; el reporte actual ejecuta y presenta valores, no `undefined`.

### 2. Ciudades duplicadas por formato inconsistente

- **Síntoma:** una misma ciudad puede aparecer como grupos separados, por ejemplo `"Bogotá"` y `" Bogotá "`.
- **Entrada que lo produce:** sumar registros válidos de una misma ciudad escritos con espacios iniciales/finales o diferencias entre mayúsculas y minúsculas.
- **Hipótesis:** la clave del agrupamiento usa el texto original sin normalizar.
- **Prueba realizada:** se llamó `totalPorCiudad` con los datos actuales más una copia válida de la venta de Bogotá cuyo campo ciudad era `" Bogotá "`. El resultado contiene una sola clave `bogotá` y suma `$ 182.000` entre las ventas originales de Bogotá y la copia agregada; no crea una clave aparte por los espacios. El reporte muestra una sola fila de Bogotá y una sola de Medellín, pese a la variante `medellín` en los datos.
- **Causa:** usar valores de ciudad sin recortar ni normalizar como claves de agrupación.
- **Corrección:** `totalPorCiudad` agrupa mediante `trim().toLowerCase()` y el reporte usa esas claves normalizadas para presentar una fila por ciudad.

La corrida final del reporte también se revisó para confirmar que no contiene `NaN`, `undefined` ni grupos duplicados de ciudad.

## Indicadores con métodos de arreglo y agrupaciones

Para documentar cada función, respondo las preguntas de la sesión:

- **`totalVendidoM(ventas)`**
  - ¿Qué recorro? El arreglo `ventas` con `reduce`.
  - ¿Qué filtro? Solo ventas con `cantidad > 0`.
  - ¿Qué transformo? Cada venta válida a su importe mediante `valorVenta`.
  - ¿Qué acumulo? Los importes en un total iniciado en `0`.
  - ¿Cómo agrupo? No agrupa; produce un único total.
- **`unidadesVendidasM(ventas)`**
  - ¿Qué recorro? El arreglo `ventas` con `reduce`.
  - ¿Qué filtro? Solo ventas con `cantidad > 0`.
  - ¿Qué transformo? No transforma registros; toma el campo `cantidad`.
  - ¿Qué acumulo? Unidades en un contador iniciado en `0`.
  - ¿Cómo agrupo? No agrupa; produce un único total de unidades.
- **`ventasPorCiudadM(ventas, ciudad)`**
  - ¿Qué recorro? El arreglo `ventas`, primero con `filter` y luego con `reduce`.
  - ¿Qué filtro? Ventas válidas de la ciudad solicitada, comparando nombres sin espacios sobrantes y sin distinguir mayúsculas.
  - ¿Qué transformo? La ciudad solicitada para compararla en minúsculas; convierto las ventas coincidentes a importes con `valorVenta`.
  - ¿Qué acumulo? El importe de las ventas coincidentes, iniciando en `0`.
  - ¿Cómo agrupo? No crea varios grupos; selecciona una ciudad y devuelve su total.
- **`totalPorCiudad(ventas)`**
  - ¿Qué recorro? El arreglo `ventas` con `reduce`.
  - ¿Qué filtro? Solo ventas con `cantidad > 0`.
  - ¿Qué transformo? Normalizo la ciudad con `trim().toLowerCase()` y obtengo el importe con `valorVenta`.
  - ¿Qué acumulo? Importes vendidos en un objeto acumulador.
  - ¿Cómo agrupo? La clave es el nombre normalizado de la ciudad; por ejemplo, `"Bogotá"` y `"Bogotá "` se suman bajo `bogotá`.
- **`unidadesPorProducto(ventas)`**
  - ¿Qué recorro? El arreglo `ventas` con `reduce`.
  - ¿Qué filtro? Solo ventas con `cantidad > 0`.
  - ¿Qué transformo? Tomo el producto como clave y la cantidad como unidades a sumar.
  - ¿Qué acumulo? Cantidades por producto en un objeto iniciado en `{}`.
  - ¿Cómo agrupo? Por el nombre de producto, conservando el texto tal como aparece en los datos.
- **`topProductosPorValor(ventas, k)`**
  - ¿Qué recorro? El arreglo `ventas` con `reduce`; después recorro los pares producto-total.
  - ¿Qué filtro? Solo ventas con `cantidad > 0`; si `k` no es entero positivo, no se selecciona ningún producto.
  - ¿Qué transformo? Cada venta válida a su importe; después ordeno los pares de productos por valor descendente y extraigo sus nombres.
  - ¿Qué acumulo? El importe generado por cada producto en un objeto iniciado en `{}`.
  - ¿Cómo agrupo? Por nombre de producto antes de ordenar y tomar los primeros `k`. `Object.entries` crea un arreglo nuevo para ordenar, sin modificar `ventas`.
- **`verificar.js`**
  - ¿Qué recorro? Calcula los tres pares de indicadores sobre el mismo arreglo importado desde `datos.js`.
  - ¿Qué filtro y transformo? No filtra ni transforma los datos directamente; invoca cada versión con ciclo y con métodos usando los mismos argumentos.
  - ¿Qué acumulo? No acumula ventas; compara cada par de resultados.
  - ¿Cómo agrupo? Presenta una línea por indicador, con `OK` si ambos resultados coinciden o `DIFERENTE` si no.

La verificación se ejecuta con `node src/verificar.js`. Para la muestra actual los tres pares deben coincidir: total vendido, unidades vendidas y total vendido en Medellín.

## Casos borde detectados

- **Ciudad con mayúsculas inconsistentes:** en el registro `id: 5` aparece `medellín`, mientras que en otros registros aparece `Medellín`. **Decisión:** normalizar espacios y mayúsculas/minúsculas para el análisis y unificar ambas variantes como `medellin`, sin modificar el dato original.
- **Cantidad igual a cero:** el registro `id: 8` tiene `cantidad: 0`, aunque está incluido como venta. **Decisión:** marcarlo para revisión y no contabilizarlo como unidades vendidas ni como ingreso hasta confirmar si fue una venta sin unidades o un error de captura.
- **Códigos de cliente repetidos y sin catálogo de referencia:** `C01`, `C02` y `C03` aparecen en varios registros; esto puede representar compras distintas del mismo cliente, no necesariamente duplicados. **Decisión:** conservar cada registro como una transacción independiente, agrupar clientes por su código y no eliminar filas solo porque compartan cliente; validar los códigos contra un catálogo si está disponible.

## Preguntas guía del análisis

| Pregunta | Respuesta |
| :--- | :--- |
| ¿Qué recorro? | El arreglo `ventas` o, cuando aplica, el catálogo de productos y el arreglo de totales diarios. |
| ¿Qué filtro? | En los indicadores de ventas, los registros con `cantidad > 0`; en el catálogo, los productos que cumplen la regla de combinación o presupuesto. |
| ¿Qué transformo? | Cada venta válida a su valor con `valorVenta`, las ciudades con `trim().toLowerCase()` y los precios del catálogo a una copia ordenada cuando se requiere. |
| ¿Qué acumulo? | Totales, unidades, frecuencias por ciudad o por producto, precios vistos y sumas de ventanas de días. |
| ¿Cómo agrupo? | Con `reduce` u objetos para ciudades y productos, y con `Map` anidados o conjuntos (`Set`) para clientes, frecuencia por ciudad y complementos de precio. |

## Predicción y medición de operaciones

### Predicción previa

Antes de ejecutar `node src/medir.js`, se predice que al multiplicar `n` por 10:

| Función | Predicción |
| :--- | :--- |
| `totalVendido` | Las visitas crecen 10 veces; operaciones proporcionales a `n`. |
| `ventaMayor` | Las visitas y comparaciones crecen aproximadamente 10 veces; operaciones proporcionales a `n`. |
| `totalPorCiudad` | Las visitas y comparaciones crecen 10 veces; operaciones proporcionales a `n`. |
| `primeraVenta` | Las operaciones no crecen: solo consulta la primera venta. |

Para este conteo, una operación es una visita a un elemento o una comparación
explícita del algoritmo. El contador suma ambas categorías en `operaciones`; no
incluye asignaciones ni el control interno del bucle.

### Resultados

La tabla de `src/medir.js` muestra los siguientes conteos para las cuatro
entradas. Son deterministas porque los contadores dependen de `n`, no de los
valores aleatorios generados:

| `n` | `totalVendido` | `ventaMayor` | `totalPorCiudad` | `primeraVenta` |
|----:|---------------:|-------------:|-----------------:|---------------:|
| 100 | 100 | 200 | 200 | 2 |
| 1.000 | 1.000 | 2.000 | 2.000 | 2 |
| 10.000 | 10.000 | 20.000 | 20.000 | 2 |
| 100.000 | 100.000 | 200.000 | 200.000 | 2 |

Al pasar de 100 a 1.000 ventas, las tres primeras funciones multiplican por 10
sus operaciones, mientras `primeraVenta` permanece en 2. Esto coincide con la
predicción.

### Clasificación Big O

- **`totalVendido`: O(n).** Recorre todas las ventas una vez y suma su valor; el contador registra `n` visitas.
- **`ventaMayor`: O(n).** Visita las ventas y compara cada una con el máximo actual; sus operaciones son `2n` para entradas no vacías.
- **`totalPorCiudad`: O(n).** Recorre una vez las ventas y consulta/acumula el total de cada ciudad; registra una visita y una comparación por elemento.
- **`primeraVenta`: O(1).** Comprueba si el arreglo está vacío y, si no, lee solo su primer elemento; registra 2 operaciones para estos tamaños.
- **`generarVentas`: O(n).** Su bucle crea una venta por iteración hasta completar `n`.

Ninguna de las funciones medidas es `O(n²)`: no hay bucles anidados ni se
compara cada elemento con todos los demás.

## Clientes recurrentes: traza y tiempo de ejecución

La función `clientesRecurrentes` compara cada venta con todas las demás. Con los
12 registros de `src/datos.js`, devuelve `["C01", "C02", "C03"]`; `node
src/verificar.js` confirmó ese resultado.

### Traza para cinco ventas

Para contar se consideran las comparaciones de identificadores, la comprobación
`apariciones > 1` y las comparaciones que realiza `recurrentes.includes`. No se
cuentan las condiciones de control de los bucles.

Traza usada: clientes `[C01, C02, C01, C03, C02]`.

| Venta revisada | Igualdades del bucle interno | Apariciones | Comparaciones de `includes` | Comparaciones totales |
|---------------|-----------------------------:|------------:|---------------------------:|---------------------:|
| C01 | 5 | 2 | 0 | 6 |
| C02 | 5 | 2 | 1 | 7 |
| C01 | 5 | 2 | 1 | 7 |
| C03 | 5 | 1 | 0 | 6 |
| C02 | 5 | 2 | 2 | 8 |
| **Total** | **25** |  | **4** | **34** |

El bucle doble hace `n × n = n²` comparaciones de clientes (25 para cinco
ventas). La comprobación de apariciones agrega `n` comparaciones e `includes`
agrega más búsquedas; en el peor caso, su costo también puede ser cuadrático.
Por tanto, el total sigue siendo **O(n²)**.

### Tiempos medidos

`src/medir.js` mide la mediana de cinco ejecuciones luego de un calentamiento.
La generación de las ventas queda fuera del intervalo cronometrado. En una
ejecución local:

| Ventas (`n`) | Fuerza bruta `clientesRecurrentes` | `clientesRecurrentesSet` | `comprasPorCliente` |
|-------------:|-----------------------------------:|-------------------------:|--------------------:|
| 1.000 | 5,632 ms | 0,175 ms | 0,232 ms |
| 10.000 | 721,675 ms | 0,985 ms | 0,692 ms |
| 100.000 | Omitida (O(n²)) | 12,227 ms | 15,622 ms |

Al multiplicar `n` por diez, las versiones `Set` y `Map` crecen aproximadamente
en proporción a `n`; sus variaciones pequeñas se deben al ruido de ejecución. La
original aumenta aproximadamente cien veces, como predice O(n²).

### Costo oculto de `includes`

`recurrentes.includes(cliente)` busca el cliente recorriendo la lista de
recurrentes hasta encontrarlo o llegar al final. Como puede ejecutarse para
muchas ventas y la lista puede crecer con `n`, esas búsquedas pueden sumar O(n²)
comparaciones en el peor caso. Se suma al bucle doble: no cambia su
clasificación asintótica, pero sí aumenta el trabajo y el tiempo reales.

### Conclusión para la gerente

La versión de fuerza bruta se vuelve lenta porque, para revisar cada venta,
vuelve a buscar coincidencias en toda la lista; además, repite búsquedas en la
lista de clientes que ya encontró. El reporte actual evita ese costo usando
`clientesRecurrentesSet`.

## Comparación de `totalCiudad`

### Dos implementaciones

`totalCiudadCadena` normaliza con `map`, selecciona con `filter`, calcula cada
venta con otro `map` y suma con `reduce`. `totalCiudadUnaPasada` normaliza la
ciudad buscada una vez y compara/acumula cada venta dentro de un solo ciclo, sin
crear arreglos intermedios.

La verificación genera 10.000 ventas y compara ambas funciones para Medellín,
Bogotá, Cali y Pereira. En cada caso deben devolver el mismo total.

| Versión | Pasadas de métodos/ciclo | Visitas aproximadas | Arreglos nuevos | Tiempo | Espacio adicional |
| :--- | :--- | ---: | ---: | :--- | ---: |
| `totalCiudadCadena` | 4: `map`, `filter`, `map`, `reduce` | `2n + 2m`, con `m` coincidencias (`m ≤ n`) | 3 | O(n) | O(n) |
| `totalCiudadUnaPasada` | 1 ciclo | `n` | 0 | O(n) | O(1) |

En la versión encadenada, los dos primeros métodos recorren las `n` ventas. El
segundo `map` y `reduce` recorren las `m` ventas filtradas. Por eso el trabajo
es `2n + 2m`, que como máximo es `4n`. Aunque hace cuatro pasadas de métodos,
Big O elimina el factor constante: ambas versiones son **O(n)** en tiempo. La
diferencia importante es que la cadena conserva varios arreglos intermedios y
la versión de una pasada solo mantiene el acumulador.

### Complejidad espacial del motor

La tabla cuenta la memoria adicional y los resultados devueltos, pero no el
arreglo de entrada. `c` representa ciudades distintas, `p` productos distintos,
`u` clientes distintos, `r` clientes recurrentes y `q` pares ciudad-producto
distintos.

| Función | Espacio adicional | Motivo |
| :--- | :--- | :--- |
| `valorVenta` | O(1) | Devuelve un número. |
| `registrarOperacion` | O(1) | Actualiza campos del contador recibido. |
| `totalVendido`, `unidadesVendidas`, `ventaMayor`, `ticketPromedio`, `promedio` | O(1) | Usan acumuladores/variables; no crean colecciones. |
| `ventasPorCiudad`, `ventasPorCiudadM`, `totalCiudadUnaPasada` | O(1) | Recorren con un acumulador escalar. |
| `totalCiudadCadena` | O(n) | Crea tres arreglos intermedios con `map`, `filter` y `map`. |
| `totalVendidoM`, `unidadesVendidasM`, `primeraVenta` | O(1) | `reduce` conserva un escalar; `primeraVenta` devuelve una referencia existente. |
| `totalPorCiudad` | O(c), peor caso O(n) | El objeto `totales` guarda una entrada por ciudad distinta. Con las cuatro ciudades fijas del generador, en esos datos el espacio es O(1); para ciudades arbitrarias puede crecer con `n`. |
| `unidadesPorProducto` | O(p), peor caso O(n) | El objeto de salida guarda una clave por producto distinto. |
| `topProductosPorValor` | O(p), peor caso O(n) | Crea un objeto por producto y arreglos de entradas/resultados para ordenar y seleccionar. |
| `ventasValidas`, `ventasDelDia` | O(n) | `filter` crea un arreglo de ventas válidas o coincidentes. |
| `resumenVentas` | O(n) | Filtra y crea un arreglo nuevo de resúmenes. |
| `clientesRecurrentes` | O(r), peor caso O(n) | El arreglo devuelto guarda clientes recurrentes; `includes` no crea otro arreglo. |
| `clientesRecurrentesSet` | O(u), peor caso O(n) | Guarda clientes vistos y recurrentes en dos `Set`. |
| `comprasPorCliente` | O(u), peor caso O(n) | Guarda conteos por cliente en un `Map`. |
| `comboRegaloFuerzaBruta` | O(1) | Solo recorre pares con índices y devuelve dos nombres. |
| `comboRegalo` | O(p) | Guarda en un `Map` los precios vistos y sus productos. |
| `productoEstrellaPorCiudad` | O(q), peor caso O(n) | Mapas anidados de ciudades a frecuencias por producto. |
| `primerClienteUnico` | O(u), peor caso O(n) | `Map` de compras por cliente. |
| `mejorSemanaBruta`, `mejorSemana` | O(1) | Solo mantienen totales, índices y el objeto de resultado. |
| `parMasCercano` | O(p) | Ordena una copia del catálogo y conserva dos punteros. |
| `generarVentas` | O(n) | El arreglo de salida contiene `n` ventas. |

Aunque el generador actual solo usa cinco productos, `topProductosPorValor` y
`unidadesPorProducto` se clasifican en general por la cantidad de productos
distintos: para entradas arbitrarias puede ser proporcional a `n`. Lo mismo
aplica a `totalPorCiudad` con ciudades no limitadas a las cuatro actuales.

### Decisión

Se conservan ambas funciones para comparar estilos, pero el reporte usa
`totalCiudadUnaPasada`. La cadena de métodos expresa bien los pasos y puede ser
más fácil de leer; la versión de una pasada mantiene la misma complejidad O(n),
evita tres arreglos temporales y requiere menos memoria. Para procesar ventas
en el motor, se prioriza ese menor uso de recursos.

## Campaña de fin de año: complementos y frecuencias

### Entender las entradas, salidas y restricciones

- `comboRegalo` recibe el catálogo de productos y precios, y un valor objetivo;
  devuelve dos nombres de productos distintos cuya suma es exacta, o `null`. No
  se reutiliza el mismo producto para completar una tarjeta.
- `productoEstrellaPorCiudad` recibe ventas y devuelve un `Map` de ciudad
  normalizada a producto con mayor número de registros. Cuenta apariciones, no
  unidades; en empate conserva el primer producto visto en esa ciudad.
- `primerClienteUnico` recibe ventas en orden de temporada y devuelve el
  identificador del primer cliente cuya frecuencia total sea uno, o `null`.
- Las funciones no mutan las entradas. El catálogo tiene ocho productos y los
  importes son enteros en pesos.

### Ejemplos y casos borde

| Entrada | Resultado esperado |
| :--- | :--- |
| Tarjeta de 87.000 | `Origen Huila 500 g` + `Origen Sierra 500 g` |
| Tarjeta de 61.000 | `Origen Nariño 250 g` + `Taza de cerámica` |
| Tarjeta de 100.000 | `null` |
| Sin ventas para producto estrella | `Map` vacío |
| Sin ventas o sin clientes únicos | `null` para el primer cliente único |
| Ventas con empate de productos en una ciudad | Gana el que apareció primero |

### Fuerza bruta para el combo

`comboRegaloFuerzaBruta` prueba todos los pares con índices `i < j`, comprueba
que sean productos distintos y compara la suma con el valor objetivo. Para `p`
productos realiza hasta `p(p-1)/2` pruebas: O(p²) tiempo y O(1) espacio
adicional. Con los ocho artículos del catálogo, el máximo son 28 pares.

### Optimización del combo con `Map`

`comboRegalo` recorre el catálogo una vez. Para cada precio consulta el
complemento `valor - precio` en un `Map` de precios vistos; si está, devuelve la
pareja, y si no, registra el producto actual. Su tiempo esperado es O(p) y su
espacio O(p). El `Map` conserva candidatos distintos por precio para no
emparejar un producto consigo mismo.

Traza para 87.000, siguiendo el orden de `src/catalogo.js`:

| Producto revisado | Precio | Complemento buscado | Estado del `Map` / resultado |
|---|---:|---:|---|
| Origen Nariño 250 g | 26.000 | 61.000 | No está; se guarda 26.000. |
| Origen Huila 500 g | 42.000 | 45.000 | No está; se guarda 42.000. |
| Origen Sierra 500 g | 45.000 | 42.000 | Está: se devuelve Huila 500 g + Sierra 500 g. |

La búsqueda termina en la tercera revisión; las dos primeras dejan sus precios
disponibles para la consulta del complemento.

### Conteo por ciudad y primer cliente único

`productoEstrellaPorCiudad` usa un `Map` de ciudades a mapas de frecuencias por
producto. Cuenta cada venta y luego busca el máximo en los pares ciudad-producto
acumulados. Si hay `n` ventas y `q` pares distintos, el tiempo esperado es
O(n+q), que queda en O(n) porque `q ≤ n`; el espacio es O(q).

`primerClienteUnico` hace dos recorridos: el primero cuenta compras por cliente
en un `Map`; el segundo vuelve al orden original y devuelve el primer cliente
cuyo conteo sea uno. Su tiempo esperado es O(n) y el espacio es O(u), con `u`
clientes distintos.

### Verificación

`node src/verificar.js` confirma:

- Los combos de 87.000 y 61.000, y que 100.000 no tiene pareja.
- El producto estrella por ciudad y `C04` como primer cliente único en los 12
  datos del Día 1.
- Los casos vacíos y empates indicados.

### Complejidad

| Función | Tiempo | Espacio adicional |
| :--- | :--- | :--- |
| `comboRegaloFuerzaBruta` | O(p²) | O(1) |
| `comboRegalo` con `Map` | O(p) esperado | O(p) |
| `productoEstrellaPorCiudad` | O(n) esperado | O(q), hasta O(n) |
| `primerClienteUnico` | O(n) esperado | O(u), hasta O(n) |

## Mejor semana y par bajo presupuesto

### Ventana de tamaño fijo: entradas y salida

Las funciones reciben un arreglo de totales diarios (`dias`) y un tamaño de
ventana `k`. Devuelven `{ total, diaInicio }`, donde `diaInicio` es un número de
día basado en 1. Se requiere `1 ≤ k ≤ dias.length`; si no se cumple, ambas
funciones lanzan `RangeError`. Si hay varios máximos, se conserva la semana que
empieza primero.

La fuerza bruta `mejorSemanaBruta` suma desde cero cada bloque de `k` días. Hace
O((n-k+1)k) trabajo, O(nk), que se vuelve O(n²) si `k` crece con `n`; con el
tamaño fijo `k=7`, es O(n). Usa O(1) espacio adicional.

`mejorSemana` suma primero los siete días iniciales. Después, para avanzar una
posición, añade el día que entra y resta el que sale. Su tiempo es O(n) y su
espacio adicional O(1).

### Traza de las primeras posiciones de septiembre

| Inicio | Ventana de días | Cálculo del desplazamiento | Total (miles de pesos) |
|------:|---|---|---:|
| 1 | 1–7 | 320+410+280+390+510+620+700 | 3.230 |
| 2 | 2–8 | 3.230−320+300 | 3.210 |
| 3 | 3–9 | 3.210−410+290 | 3.090 |

La mejor semana completa es la que empieza el **día 24**, con total de **3.670**
miles de pesos.

### Verificación y tiempos

La fuerza bruta y la ventana deslizante coinciden en los 30 días de septiembre
y en 100.000 días generados al azar. `src/medir.js` compara medianas de cinco
ejecuciones después de una ejecución de calentamiento:

| Días | `mejorSemanaBruta` | `mejorSemana` |
|---:|---:|---:|
| 30 (septiembre) | 0,004 ms | 0,003 ms |
| 100.000 aleatorios, k=7 | 1,008 ms | 0,168 ms |

Para `k=7`, ambas crecen linealmente respecto de `n`, pero la ventana evita
volver a sumar los siete elementos en cada inicio. La fuerza bruta general es
O(nk); la optimizada es O(n).

### Par más cercano al presupuesto

`parMasCercano` recibe los objetos del catálogo con `producto` y `precio`,
ordena una copia por precio y usa dos punteros: si la suma excede el
presupuesto, baja el puntero derecho; si cabe, registra la mejor suma y avanza
el izquierdo. Devuelve `{ productos, total }` o `null`; el catálogo original no
cambia.

Traza para un presupuesto de 100.000 pesos, con precios ordenados:

| Izquierdo | Derecho | Suma | Acción |
|---|---|---:|---|
| Filtros 18.000 | Molino 120.000 | 138.000 | Excede; mover derecho. |
| Filtros 18.000 | Prensa 95.000 | 113.000 | Excede; mover derecho. |
| Filtros 18.000 | Huila 1 kg 79.000 | 97.000 | Mejor hasta ahora; mover izquierdo. |
| Nariño 26.000 | Huila 1 kg 79.000 | 105.000 | Excede; mover derecho. |
| Nariño 26.000 | Sierra 45.000 | 71.000 | Cabe, no mejora 97.000; mover izquierdo. |
| Taza 35.000 | Sierra 45.000 | 80.000 | Cabe, no mejora; mover izquierdo. |
| Huila 42.000 | Sierra 45.000 | 87.000 | Cabe, no mejora; los punteros se encuentran. |

La respuesta es Filtros de papel x100 + Origen Huila 1 kg, por 97.000 pesos.
Para 140.000 se obtiene Sierra 500 g + Prensa francesa, exactamente 140.000; con
40.000 no hay pareja porque los dos precios menores suman 44.000.

Si hay `p` productos, ordenar cuesta O(p log p), la búsqueda con dos punteros
O(p), y el total O(p log p). La copia ordenada usa O(p) espacio adicional. Si la
entrada ya estuviera ordenada y se evitara copiar/ordenar, la búsqueda sería
O(p) y O(1) espacio auxiliar.

## Reporte v1.0 y comparación de rendimiento

El reporte `src/reporte.js` acepta `dia1` o un número entero positivo de ventas
generadas. Integra indicadores, clientes recurrentes, agrupaciones, campaña y
mejor semana en una salida acotada. La sección de mejor semana siempre usa
`src/ventasDiarias.js`; el resto usa la fuente seleccionada.

`src/medirReportes.js` compara el cálculo de v0.1 con `construirReporte` de
v1.0, excluyendo la generación de datos y la impresión. En una ejecución local
de cinco repeticiones con calentamiento:

| Ventas | Reporte v0.1 (ms) | Reporte v1.0 (ms) |
|------:|------------------:|------------------:|
| 10.000 | 7,159 | 6,062 |
| 100.000 | 65,337 | 60,893 |

Las cifras varían con la máquina y la carga del proceso. El detalle de
complejidades, proyecciones y riesgos está en [RENDIMIENTO.md](./RENDIMIENTO.md).

## Cierre semanal: resumen de MiniRetos y estrategias

| MiniReto | Qué se construyó | Estrategia aplicada |
| :--- | :--- | :--- |
| Exploración del Día 1 | Se inspeccionaron los 12 registros, su estructura y casos de datos como cantidades cero y ciudades con mayúsculas distintas. | Se partió de ejemplos reales y se identificaron las entradas, salidas y restricciones antes de calcular. |
| Indicadores básicos | Se implementaron total, unidades, promedio, venta mayor y total por ciudad con ciclos. | Se eligió un recorrido lineal con acumuladores; el máximo conserva el mejor valor visto. |
| Agrupaciones y datos confiables | Se añadieron `filter`, `map`, `reduce`, rankings, resúmenes y verificaciones de que la entrada no se mute. | Se separaron transformación, selección y agregación, y se compararon resultados con los datos originales. |
| Generación, medición y Big O | Se creó `generarVentas`, contadores de operaciones y tablas para varios tamaños. | Se predijo el crecimiento antes de medir y se contrastó el conteo real con O(1), O(n) y O(n²). |
| Clientes recurrentes | Se mantuvo la búsqueda original y se añadieron versiones con `Set` y `Map`. | Se reemplazaron búsquedas anidadas por una estructura de claves: `Set` si solo se necesitan clientes repetidos, `Map` si también interesan sus frecuencias. |
| Total por ciudad y espacio | Se comparó la cadena `map`/`filter`/`map`/`reduce` con una sola pasada. | Se normalizó la ciudad buscada una vez y se acumuló en el mismo ciclo para evitar arreglos intermedios; se documentó el intercambio tiempo-memoria. |
| Campaña y frecuencias | Se resolvieron complementos de precios, producto más frecuente por ciudad y primer cliente único. | El `Map` guarda complementos y frecuencias, evitando probar repetidamente los mismos pares o volver a contar cada cliente. |
| Mejor semana y presupuesto | Se implementó fuerza bruta como referencia, ventana deslizante para semanas y dos punteros para pares bajo presupuesto. | La ventana reutiliza la suma anterior quitando el dato saliente y agregando el entrante; los punteros reducen el espacio de búsqueda sobre una copia ordenada. |
| Reporte v1.0 | Se integraron las variantes optimizadas, se añadió selección del Día 1 o de `n` ventas y se acotó la salida a muestras legibles. | Se reutilizaron resultados ya calculados, se evitó recalcular el total para el promedio y se comparó el tiempo de cálculo con v0.1. |

La estrategia común fue entender y probar primero, registrar una solución directa
como referencia, identificar el trabajo repetido, escoger la estructura o
técnica que lo evita y verificar que la versión optimizada conserva el
resultado. También se anotaron sus costos espaciales para no tratar una mejora
temporal como gratuita.
