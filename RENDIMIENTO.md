# Rendimiento del motor de analítica

## Alcance y método

El inventario incluye las funciones exportadas por `src/analitica.js`,
`generarVentas` de `src/generador.js` y las funciones principales del reporte.
Se excluye el arreglo de entrada al clasificar espacio, pero sí se cuentan los
arreglos, objetos y resultados que cada función crea.

Las mediciones principales se hicieron con 10.000 ventas generadas. Para cada
función se hizo una ejecución de calentamiento y se registró la mediana de cinco
ejecuciones sobre los mismos datos; la generación se cronometró aparte.
`valorVenta` se midió como 10.000 llamadas, una por venta. Las funciones de
clientes y ventanas también se midieron con los tamaños indicados en sus filas;
los combos usan el catálogo fijo de ocho productos. Los tiempos dependen del
equipo, Node.js y la carga del proceso. En las funciones con contador también
se anotan las operaciones que registra el modelo del proyecto.

## Funciones del motor

`n` es el número de ventas; `m` es el número de ventas de la ciudad consultada;
`c`, `p`, `u`, `r` y `q` son las cantidades de ciudades, productos, clientes
distintos, clientes recurrentes y pares ciudad-producto distintos,
respectivamente.

| Función | Qué hace | Complejidad temporal | Complejidad espacial | Justificación | Operaciones o tiempo medido con 10.000 ventas |
|---|---|---:|---:|---|---|
| `generarVentas` | Crea ventas aleatorias con el esquema del Día 1. | O(n) | O(n) | Una iteración y un objeto de salida por venta. | 1,159 ms; crea 10.000 objetos. |
| `valorVenta` | Multiplica cantidad por precio para una venta. | O(1) | O(1) | Una operación aritmética; no guarda colecciones. | 0,081 ms por 10.000 llamadas. |
| `registrarOperacion` (privada) | Incrementa el contador de visitas, comparaciones y operaciones. | O(1) por llamada | O(1) | Actualiza campos del contador recibido. | No se cronometró aislada; 10.000 llamadas desde `totalVendido` instrumentado. |
| `totalVendido` | Suma el valor de las ventas válidas. | O(n) | O(1) | Recorre una vez y conserva un acumulador. | 0,104 ms; 10.000 visitas registradas. |
| `unidadesVendidas` | Suma las unidades vendidas de ventas válidas. | O(n) | O(1) | Un ciclo y un acumulador escalar. | 0,159 ms; 10.000 iteraciones. |
| `ventaMayor` | Devuelve la venta válida de mayor valor. | O(n) | O(1) | Compara cada venta con el máximo actual. | 0,042 ms; 20.000 operaciones registradas. |
| `ticketPromedio` | Divide el total vendido entre la cantidad de ventas válidas. | O(n) | O(1) | Un ciclo con acumuladores de total y conteo. | 0,142 ms. |
| `promedio` | Divide el total vendido entre las unidades vendidas. | O(n) | O(1) | Llama a dos recorridos lineales secuenciales. | 0,162 ms; aproximadamente 20.000 visitas. |
| `ventasPorCiudad` | Suma ventas de una ciudad normalizada. | O(n) | O(1) | Revisa todas las ventas y mantiene una suma. | 0,362 ms; 10.000 visitas y hasta 10.000 comparaciones. |
| `totalCiudadCadena` | Normaliza, filtra, calcula valores y suma mediante `map`, `filter`, `map` y `reduce`. | O(n) | O(n) | Cuatro pasadas sobre el arreglo o su subconjunto; crea tres arreglos. | 0,460 ms; 24.882 callbacks (n=10.000, m=2.441), tres arreglos. |
| `totalCiudadUnaPasada` | Suma el valor de las ventas de una ciudad en un ciclo. | O(n) | O(1) | Un recorrido y un acumulador; no crea arreglos intermedios. | 0,305 ms; 10.000 visitas y comparaciones. |
| `totalVendidoM` | Suma el valor con `reduce`. | O(n) | O(1) | El acumulador es escalar y no se transforma el arreglo. | 0,066 ms; 10.000 llamadas al callback. |
| `unidadesVendidasM` | Suma unidades con `reduce`. | O(n) | O(1) | Un callback por venta y un acumulador escalar. | 0,083 ms; 10.000 llamadas al callback. |
| `ventasPorCiudadM` | Suma ventas coincidentes con una ciudad usando `filter` y `reduce`. | O(n) | O(n) | `filter` crea un arreglo intermedio y `reduce` lo recorre. | 0,253 ms; 10.000 callbacks y comparaciones. |
| `totalPorCiudad` | Agrupa el valor vendido por ciudad. | O(n) | O(c), peor caso O(n) | Recorre las ventas; el objeto de salida crece con las ciudades distintas. | 0,846 ms; 20.000 operaciones registradas. El generador usa cuatro ciudades. |
| `primeraVenta` | Devuelve el primer registro o `null`. | O(1) | O(1) | Solo revisa el tamaño y accede al índice cero. | Menos de 0,001 ms; 2 operaciones registradas. |
| `clientesRecurrentes` | Fuerza bruta: busca clientes que aparecen más de una vez. | O(n²) | O(r), peor caso O(n) | El ciclo anidado compara cada venta con todas las demás; `includes` añade búsquedas. | 721,675 ms; 100.000.000 comparaciones del ciclo anidado, más `includes`. |
| `clientesRecurrentesSet` | Devuelve clientes recurrentes con conjuntos de vistos y recurrentes. | O(n) esperado | O(u), peor caso O(n) | Un recorrido; consultas e inserciones promedio O(1) en los `Set`. | 0,985 ms. |
| `comprasPorCliente` | Cuenta compras por cliente en un `Map` y devuelve los clientes con más de una. | O(n) esperado | O(u), peor caso O(n) | Cuenta en un recorrido y filtra las `u` claves del mapa. | 0,692 ms. |
| `comboRegaloFuerzaBruta` | Prueba pares del catálogo para encontrar dos productos distintos que sumen el valor objetivo. | O(p²) | O(1) | Revisa pares con índices distintos hasta hallar coincidencia. | No depende de las ventas; con 8 artículos, hasta 28 pares. |
| `comboRegalo` | Busca el complemento del precio actual en un `Map` de precios vistos. | O(p) esperado | O(p) | Un recorrido y búsquedas promedio O(1) por precio. | No depende de las ventas; 8 productos y 3 consultas para 87.000. |
| `productoEstrellaPorCiudad` | Cuenta productos por ciudad y devuelve el más frecuente. | O(n) esperado | O(q), peor caso O(n) | Cuenta ventas en mapas anidados y luego revisa las frecuencias agrupadas. | 1,077 ms; 10.000 ventas, 20 pares ciudad-producto. |
| `primerClienteUnico` | Devuelve el primer cliente con una sola compra. | O(n) esperado | O(u), peor caso O(n) | Cuenta con `Map` y recorre las ventas en orden para buscar frecuencia uno. | 0,435 ms; 10.000 ventas. |
| `mejorSemanaBruta` | Recalcula la suma desde cero para cada ventana de `k` días. | O(nk), peor caso O(n²) | O(1) | Repite hasta `k` sumas en cada uno de los `n-k+1` inicios. | 1,008 ms en 100.000 días con `k=7`; 0,004 ms en septiembre (30 días). |
| `mejorSemana` | Mantiene la suma de una ventana y actualiza al entrar/salir un día. | O(n) | O(1) | Suma la primera ventana y hace una actualización constante por día restante. | 0,168 ms en 100.000 días con `k=7`; 0,003 ms en septiembre. |
| `parMasCercano` | Ordena una copia del catálogo y busca la mayor suma que no supera el presupuesto. | O(p log p) | O(p) | Ordenar cuesta O(p log p); los dos punteros recorren el arreglo en O(p). | Catálogo de 8 productos; sorting + hasta 7 movimientos de punteros. |
| `construirReporte` | Calcula indicadores, agrupaciones, secciones comerciales y la mejor semana para una entrada. | O(n + p log p) esperado; peor caso O(n log n) | O(n) | Combina varios recorridos lineales, agrupaciones y el ordenamiento del top de productos; `ventasValidas` conserva un arreglo temporal. | v1.0: 6,062 ms con 10.000 y 60,893 ms con 100.000 ventas en una ejecución local; ver comparación. |
| `seleccionarVentas` | Elige el Día 1 o genera la cantidad solicitada desde la línea de comandos. | O(1) en Día 1; O(n) con datos generados | O(1) en Día 1; O(n) con datos generados | La selección es constante; el modo sintético crea `n` ventas. | No se cronometró por separado; generación excluida de la comparación de reportes. |
| `imprimirReporte` | Muestra los resultados calculados sin volcar listas extensas. | O(c+p), peor caso O(n) | O(c+p) para formatear la salida | Imprime claves de ciudades/productos y muestras acotadas de ventas y clientes; el tiempo de I/O depende de la consola. | No se cronometró por separado; la salida en consola se excluye de la comparación. |
| `unidadesPorProducto` | Agrupa unidades por producto. | O(n) | O(p), peor caso O(n) | Un recorrido y un objeto con una clave por producto distinto. | 0,366 ms; 10.000 callbacks. El generador usa cinco productos. |
| `topProductosPorValor` | Agrupa importes, ordena y devuelve los primeros `k` productos. | O(n + p log p); peor caso O(n log n) | O(p), peor caso O(n) | Reduce las ventas y ordena las `p` claves agrupadas; crea arreglos de entradas y resultados. | 0,356 ms; 10.000 callbacks y ordenamiento de cinco productos. |
| `ventasValidas` | Devuelve ventas con cantidad positiva. | O(n) | O(n) | `filter` inspecciona todos los registros y crea un arreglo. | 0,115 ms; 10.000 comprobaciones. |
| `resumenVentas` | Filtra ventas válidas y crea registros resumidos. | O(n) | O(n) | Hace un filtrado y un mapeo, ambos lineales, con arreglos de salida. | 0,350 ms; 20.000 callbacks. |
| `ventasDelDia` | Filtra las ventas válidas de una fecha. | O(n) | O(n) | `filter` recorre las ventas y crea un arreglo con las coincidencias. | 0,115 ms; 10.000 comprobaciones. |

Para `topProductosPorValor`, el generador mantiene `p=5`; por eso esa medición
concreta es lineal. Si una entrada arbitraria contiene un número de productos
distintos proporcional a `n`, el ordenamiento puede hacer que el tiempo sea
O(n log n).

## Comparación de reportes

`src/medirReportes.js` compara la ruta de cálculos del reporte v0.1 (la versión
anterior a las secciones de mejor semana y presupuesto corporativo) con
`construirReporte`, que utiliza las versiones optimizadas del v1.0. Cada celda
es la mediana de cinco ejecuciones sobre los mismos datos, con calentamiento
previo. Se excluyen la generación de las ventas y la escritura en consola para
medir el trabajo de análisis; por eso estos valores no representan el tiempo de
inicio del proceso ni de imprimir el reporte.

| Ventas | Reporte v0.1 (ms) | Reporte v1.0 (ms) |
|------:|------------------:|------------------:|
| 10.000 | 7,159 | 6,062 |
| 100.000 | 65,337 | 60,893 |

El v1.0 evita calcular dos veces el total al obtener el promedio y limita los
resúmenes impresos a una muestra, en vez de construir y volcar toda la lista.
Aun cuando añade análisis comerciales, sus tiempos medidos fueron menores en
estas ejecuciones. La variación aleatoria de los datos y la carga del equipo
pueden cambiar las cifras; se pueden reproducir con `node src/medirReportes.js`.

## Proyección

Las proyecciones toman las medianas medidas con 10.000 ventas y aplican el
crecimiento de cada complejidad: ×100 para O(n), ×10.000 para O(n²) y constante
para O(1). Son estimaciones del trabajo de las funciones, no del tiempo de
imprimir el reporte completo.

| Función | Proyección para 1.000.000 de ventas |
|---|---:|
| `generarVentas` | 115,9 ms |
| `valorVenta` | 8,1 ms para un millón de llamadas (una llamada individual es O(1)). |
| `registrarOperacion` | O(1) por llamada; el costo agregado depende de cuántas operaciones se registren. |
| `totalVendido` | 10,4 ms |
| `unidadesVendidas` | 15,9 ms |
| `ventaMayor` | 4,2 ms |
| `ticketPromedio` | 14,2 ms |
| `promedio` | 16,2 ms |
| `ventasPorCiudad` | 36,2 ms |
| `totalCiudadCadena` | 46,0 ms |
| `totalCiudadUnaPasada` | 30,5 ms |
| `totalVendidoM` | 6,6 ms |
| `unidadesVendidasM` | 8,3 ms |
| `ventasPorCiudadM` | 25,3 ms |
| `totalPorCiudad` | 84,6 ms con el conjunto fijo de cuatro ciudades. |
| `primeraVenta` | Menos de 0,001 ms; O(1). |
| `clientesRecurrentes` | Aproximadamente 2 h 0 min desde la mediana de 10.000; una medición previa sugiere hasta cerca de 2 h 42 min. |
| `clientesRecurrentesSet` | Aproximadamente 98,5 ms |
| `comprasPorCliente` | Aproximadamente 69,2 ms |
| `comboRegaloFuerzaBruta` | Hasta 28 pares para el catálogo fijo de 8 productos; no aumenta con las ventas. |
| `comboRegalo` | Hasta 8 consultas al `Map` para el catálogo fijo; no aumenta con las ventas. |
| `productoEstrellaPorCiudad` | Aproximadamente 107,7 ms |
| `primerClienteUnico` | Aproximadamente 43,5 ms |
| `mejorSemanaBruta` | Aproximadamente 10,08 ms para `n=1.000.000`, `k=7` fijo. |
| `mejorSemana` | Aproximadamente 1,68 ms para `n=1.000.000`. |
| `parMasCercano` | No depende de las ventas; para el catálogo fijo, ordena 8 productos y recorre como máximo 7 pares con los punteros. |
| `construirReporte` | Aproximadamente 608,9 ms de cálculo para un millón de ventas, extrapolando el resultado de 100.000; excluye generación e impresión. |
| `unidadesPorProducto` | 36,6 ms con el conjunto fijo de cinco productos. |
| `topProductosPorValor` | 35,6 ms con cinco productos fijos; podría crecer más si `p` aumenta junto con `n`. |
| `ventasValidas` | 11,5 ms |
| `resumenVentas` | 35,0 ms |
| `ventasDelDia` | 11,5 ms por llamada. |

El reporte actual usa `clientesRecurrentesSet`, no la versión cuadrática. Los
combos operan sobre el catálogo fijo, no sobre las ventas. La fuerza bruta de
clientes se conserva para comparar: extrapolar desde su mediana de 10.000 da
alrededor de 2 horas. Esas proyecciones varían con la ejecución.

## Riesgos

Criterio: primero el crecimiento temporal asintótico y el tiempo observado con
10.000 ventas; después, la memoria adicional que puede crecer con el tamaño de
entrada.

1. **`clientesRecurrentes` — riesgo muy alto si se usa.** Es O(n²), tarda
   alrededor de 720 ms con 10.000 ventas y no se mide a 100.000 en el benchmark
   actual. El reporte evita este costo usando `clientesRecurrentesSet`.
2. **`topProductosPorValor` — riesgo condicional.** Su ordenamiento es O(p log p).
   Con el generador, `p=5` y el comportamiento es lineal; si crece la cantidad de
   productos distintos, el ordenamiento puede acercarse a O(n log n).
3. **Funciones lineales que crean colecciones O(n).** `totalCiudadCadena`,
   `ventasValidas`, `resumenVentas`, `ventasPorCiudadM`, `ventasDelDia` y
   `generarVentas` pueden retener arreglos u objetos proporcionales a las
   ventas; el riesgo principal es la presión de memoria.
4. **Agrupaciones por clave.** `totalPorCiudad` y `unidadesPorProducto` usan
   memoria O(c) y O(p). Las listas fijas del generador acotan esos valores, pero
   datos con muchas claves distintas hacen crecer los objetos.
5. **`clientesRecurrentesSet` y `comprasPorCliente`.** Reducen el tiempo esperado
   a O(n), con memoria O(u); el costo adicional de memoria se mantiene
   proporcional a los clientes distintos.
6. **Recorridos lineales con memoria O(1).** Las demás funciones escalan en
   tiempo lineal o constante y conservan solo acumuladores; son las de menor
   riesgo relativo.

## Optimización aplicada

Se conservó `clientesRecurrentes` como referencia de fuerza bruta y se añadieron
`clientesRecurrentesSet` y `comprasPorCliente`. Ambas versiones optimizadas
verifican los clientes del Día 1 y coinciden con la original en pruebas
generadas. `src/reporte.js` utiliza `clientesRecurrentesSet`, que basta cuando
solo se necesita saber quién repite; `comprasPorCliente` es útil cuando también
se necesitan los conteos.
