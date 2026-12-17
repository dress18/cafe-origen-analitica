import { pathToFileURL } from "node:url";
import { ventas as ventasDia1 } from "./datos.js";
import { catalogo } from "./catalogo.js";
import { ventasDiarias } from "./ventasDiarias.js";
import { generarVentas } from "./generador.js";
import {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    totalCiudadUnaPasada,
    ventasValidas,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    clientesRecurrentesSet,
    comboRegalo,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemana,
    parMasCercano,
} from "./analitica.js";

function construirReporte(ventas) {
    if (!Array.isArray(ventas) || ventas.length === 0) {
        throw new RangeError(
            "El reporte requiere un arreglo con al menos una venta"
        );
    }

    const validas = ventasValidas(ventas);
    const total = totalVendido(ventas);
    const unidades = unidadesVendidas(ventas);
    const recurrentes = clientesRecurrentesSet(ventas);

    return {
        exploracion: {
            cantidad: ventas.length,
            primeraVenta: ventas[0],
            ultimaVenta: ventas.at(-1),
        },
        indicadores: {
            valorPrimeraVenta: valorVenta(ventas[0]),
            totalVendido: total,
            totalUnidades: unidades,
            ventaMayor: ventaMayor(ventas),
            totalMedellin: totalCiudadUnaPasada(ventas, "Medellín"),
            clientesRecurrentes: {
                cantidad: recurrentes.length,
                muestra: recurrentes.slice(0, 10),
            },
            promedioPorUnidad: unidades === 0 ? 0 : total / unidades,
        },
        agrupaciones: {
            cantidadVentasValidas: validas.length,
            resumenMuestra: validas.slice(0, 3).map((venta) => ({
                id: venta.id,
                producto: venta.producto,
                ciudad: venta.ciudad.trim().toLowerCase(),
                total: valorVenta(venta),
            })),
            totalPorCiudad: totalPorCiudad(ventas),
            unidadesPorProducto: unidadesPorProducto(ventas),
            topProductosPorValor: topProductosPorValor(ventas, 3),
            ventasDelDia: {
                "2026-09-06": ventasDelDia(ventas, "2026-09-06"),
                "2026-09-09": ventasDelDia(ventas, "2026-09-09"),
            },
        },
        campana: {
            comboRegaloSugerido: comboRegalo(catalogo, 87000),
            productoEstrellaPorCiudad: Object.fromEntries(
                productoEstrellaPorCiudad(ventas)
            ),
            primerClienteParaCupon: primerClienteUnico(ventas),
            paresPorPresupuesto: {
                100000: parMasCercano(catalogo, 100000),
                140000: parMasCercano(catalogo, 140000),
                40000: parMasCercano(catalogo, 40000),
            },
        },
        mejorSemana: {
            fuente: "totales diarios de septiembre",
            ...mejorSemana(ventasDiarias, 7),
        },
    };
}

function seleccionarVentas(argumentos) {
    if (argumentos.length > 1) {
        return { error: "Usa un solo argumento: dia1 o un número de ventas." };
    }

    const argumento = argumentos[0];
    if (argumento === undefined || argumento.toLowerCase() === "dia1") {
        return { ventas: ventasDia1, fuente: "datos reales del Día 1" };
    }

    const cantidad = Number(argumento);
    if (!Number.isSafeInteger(cantidad) || cantidad < 1) {
        return { error: "La cantidad debe ser un entero positivo." };
    }

    return {
        ventas: generarVentas(cantidad),
        fuente: `${cantidad.toLocaleString("es-CO")} ventas generadas`,
    };
}

function imprimirReporte(reporte, fuente) {
    console.log("============================================================");
    console.log("          REPORTE DE ANALÍTICA - CAFÉ ORIGEN v1.0");
    console.log(`          Fuente: ${fuente}`);
    console.log("============================================================\n");

    console.log("--- INDICADORES Y CLIENTES RECURRENTES ---");
    console.log("Cantidad de ventas:", reporte.exploracion.cantidad);
    console.log("Primera venta:", reporte.exploracion.primeraVenta);
    console.log("Última venta:", reporte.exploracion.ultimaVenta);
    console.log(
        "Valor de la primera venta:",
        reporte.indicadores.valorPrimeraVenta
    );
    console.log("Total vendido:", reporte.indicadores.totalVendido);
    console.log("Unidades vendidas:", reporte.indicadores.totalUnidades);
    console.log("Venta de mayor valor:", reporte.indicadores.ventaMayor);
    console.log(
        "Total vendido en Medellín:",
        reporte.indicadores.totalMedellin
    );
    console.log(
        "Clientes recurrentes:",
        reporte.indicadores.clientesRecurrentes.cantidad
            ? `${reporte.indicadores.clientesRecurrentes.cantidad} en total; muestra: ` +
                  reporte.indicadores.clientesRecurrentes.muestra.join(", ")
            : "Ninguno"
    );
    console.log(
        "Valor promedio por unidad:",
        reporte.indicadores.promedioPorUnidad
    );
    console.log();

    console.log("--- AGRUPACIONES ---");
    console.log(
        "Ventas válidas:",
        reporte.agrupaciones.cantidadVentasValidas
    );
    console.log("Muestra de resúmenes:", reporte.agrupaciones.resumenMuestra);
    console.log(
        "Total por ciudad:",
        reporte.agrupaciones.totalPorCiudad
    );
    console.log(
        "Unidades por producto:",
        reporte.agrupaciones.unidadesPorProducto
    );
    console.log(
        "Top 3 productos por valor:",
        reporte.agrupaciones.topProductosPorValor
    );
    console.log(
        "Ventas del 6 y 9 de septiembre:",
        reporte.agrupaciones.ventasDelDia
    );
    console.log();

    console.log("--- CLIENTES Y CAMPAÑA ---");
    console.log(
        "Combo de regalo sugerido ($87.000):",
        reporte.campana.comboRegaloSugerido
    );
    console.log(
        "Producto estrella por ciudad:",
        reporte.campana.productoEstrellaPorCiudad
    );
    console.log(
        "Primer cliente para cupón de regreso:",
        reporte.campana.primerClienteParaCupon
    );
    console.log("Pares por presupuesto:", reporte.campana.paresPorPresupuesto);
    console.log();

    console.log("--- MEJOR SEMANA ---");
    console.log(
        `Día de inicio: ${reporte.mejorSemana.diaInicio}; total: ` +
            `${reporte.mejorSemana.total} miles de pesos ` +
            `(${reporte.mejorSemana.fuente}).`
    );
}

const esEjecutablePrincipal =
    process.argv[1] &&
    import.meta.url === pathToFileURL(process.argv[1]).href;

if (esEjecutablePrincipal) {
    const seleccion = seleccionarVentas(process.argv.slice(2));
    if (seleccion.error) {
        console.error(`${seleccion.error}\nUso: node src/reporte.js [dia1|n]`);
        process.exitCode = 1;
    } else {
        imprimirReporte(
            construirReporte(seleccion.ventas),
            seleccion.fuente
        );
    }
}

export { construirReporte };
