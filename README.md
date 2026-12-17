# Café Origen — analítica de ventas

Café Origen es una aplicación de consola en JavaScript y Node.js para explorar
ventas, calcular indicadores y responder preguntas comerciales. El reporte v1.0
acepta tanto los 12 registros reales del Día 1 como un conjunto sintético
generado para probar el comportamiento con más datos.

## Requisitos

- Node.js con soporte para módulos ECMAScript.
- No requiere dependencias externas.

## Cómo ejecutar

Desde la raíz del repositorio:

```bash
# Reporte con los datos reales del Día 1 (modo predeterminado)
node src/reporte.js

# Selección explícita de los datos del Día 1
node src/reporte.js dia1

# Reporte con 100.000 ventas generadas
node src/reporte.js 100000
```

La cantidad generada debe ser un entero positivo. El reporte muestra
indicadores, agrupaciones y resúmenes pequeños, sin volcar miles de ventas a la
consola. La sección de mejor semana siempre analiza los 30 totales diarios de
septiembre incluidos en el proyecto; las demás métricas de ventas usan la
fuente seleccionada.

Comandos de validación y medición:

```bash
node src/verificar.js
node src/medir.js
node src/medirReportes.js
```

`medirReportes.js` compara el tiempo de cálculo del conjunto de análisis de
v0.1 con el reporte v1.0 para 10.000 y 100.000 ventas. Excluye la generación de
los datos y la escritura en consola. Las mediciones y sus límites se describen
en [RENDIMIENTO.md](./RENDIMIENTO.md).

## Preguntas que responde

- ¿Cuánto se vendió, cuántas unidades se vendieron y cuál fue la venta de mayor
  valor?
- ¿Cuánto suman las ventas de Medellín y cómo se distribuyen los totales por
  ciudad, sin duplicar grupos por mayúsculas o espacios sobrantes?
- ¿Qué clientes son recurrentes y cuál es el primer cliente con una sola compra
  para enviarle un cupón?
- ¿Qué productos lideran en valor y en unidades? ¿Cuál es el más frecuente en
  cada ciudad?
- ¿Cuáles ventas son válidas y cómo se ve una muestra resumida?
- ¿Qué dos productos suman exactamente $87.000 para una tarjeta regalo?
- ¿Qué pareja de productos se acerca más a los presupuestos corporativos
  indicados?
- ¿Cuál fue la semana de siete días con mayor venta en los datos diarios de
  septiembre?

## Estructura del proyecto

```text
.
├── README.md
├── RENDIMIENTO.md
├── bitacora.md
└── src/
    ├── analitica.js       # Funciones de indicadores, agrupación y optimización
    ├── catalogo.js        # Productos y precios del catálogo
    ├── datos.js           # Las 12 ventas reales del Día 1
    ├── explorar.js        # Exploración inicial de la muestra
    ├── generador.js       # Generador de ventas sintéticas
    ├── medir.js           # Mediciones de operaciones, clientes y ventanas
    ├── medirReportes.js   # Comparación de tiempo total v0.1/v1.0
    ├── reporte.js         # Reporte v1.0 y selección de fuente por argumento
    ├── ventasDiarias.js   # Totales de los 30 días de septiembre
    └── verificar.js       # Verificaciones funcionales
```

## Complejidad y decisiones

Las búsquedas y agrupaciones principales usan recorridos lineales. Para
clientes recurrentes se eligió `Set` en lugar de la búsqueda cuadrática; para el
total por ciudad se usa una sola pasada; para la mejor semana, ventana
deslizante; y para la pareja bajo presupuesto, dos punteros sobre una copia
ordenada. El reporte prioriza esas variantes optimizadas.

Las ventas con cantidad igual a cero no se consideran válidas para los
indicadores. Las complejidades, mediciones, proyecciones y riesgos están
documentados en [RENDIMIENTO.md](./RENDIMIENTO.md). El proceso de análisis y las
trazas de los retos se registran en [bitacora.md](./bitacora.md).
