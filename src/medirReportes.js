import { performance } from "node:perf_hooks";
import { generarVentas } from "./generador.js";
import { catalogo } from "./catalogo.js";
import { construirReporte } from "./reporte.js";
import {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ventasPorCiudad,
    totalCiudadUnaPasada,
    promedio,
    ventasValidas,
    resumenVentas,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    clientesRecurrentesSet,
    comboRegalo,
    productoEstrellaPorCiudad,
    primerClienteUnico,
} from "./analitica.js";

function calcularReporteV01(ventas) {
    return {
        exploracion: [ventas.length, ventas[0], ventas.at(-1)],
        indicadores: [
            valorVenta(ventas[0]),
            totalVendido(ventas),
            unidadesVendidas(ventas),
            ventaMayor(ventas),
            ventasPorCiudad(ventas, "Medellín"),
            totalCiudadUnaPasada(ventas, "Medellín"),
            clientesRecurrentesSet(ventas),
            promedio(ventas),
        ],
        agrupaciones: [
            ventasValidas(ventas),
            resumenVentas(ventas),
            totalPorCiudad(ventas),
            unidadesPorProducto(ventas),
            topProductosPorValor(ventas, 3),
            ventasDelDia(ventas, "2026-09-06"),
            ventasDelDia(ventas, "2026-09-09"),
        ],
        campana: [
            comboRegalo(catalogo, 87000),
            productoEstrellaPorCiudad(ventas),
            primerClienteUnico(ventas),
        ],
    };
}

function medir(funcion, ventas) {
    const inicio = performance.now();
    const resultado = funcion(ventas);
    const duracion = performance.now() - inicio;

    if (
        !resultado ||
        typeof resultado !== "object" ||
        !resultado.exploracion
    ) {
        throw new Error(
            "El cálculo del reporte no produjo un resultado válido"
        );
    }

    return duracion;
}

function mediana(valores) {
    valores.sort((a, b) => a - b);
    return Number(valores[Math.floor(valores.length / 2)].toFixed(3));
}

function medirVersiones(ventas) {
    const versiones = [
        { nombre: "v0.1", funcion: calcularReporteV01 },
        { nombre: "v1.0", funcion: construirReporte },
    ];

    for (const version of versiones) {
        version.funcion(ventas);
    }

    const muestras = { "v0.1": [], "v1.0": [] };
    for (let repeticion = 0; repeticion < 5; repeticion++) {
        const orden =
            repeticion % 2 === 0 ? versiones : [...versiones].reverse();
        for (const version of orden) {
            muestras[version.nombre].push(medir(version.funcion, ventas));
        }
    }

    return {
        n: ventas.length,
        "v0.1 (ms)": mediana(muestras["v0.1"]),
        "v1.0 (ms)": mediana(muestras["v1.0"]),
    };
}

const resultados = [10000, 100000].map((n) =>
    medirVersiones(generarVentas(n))
);

console.log(
    "Comparación del tiempo de cálculo total del reporte (mediana de 5, ms)"
);
console.log("Se excluyen la generación de los datos y la escritura en consola.");
console.table(resultados);
