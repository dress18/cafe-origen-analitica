import { performance } from "node:perf_hooks";
import { generarVentas } from "./generador.js";
import { ventasDiarias } from "./ventasDiarias.js";
import {
    totalVendido,
    ventaMayor,
    totalPorCiudad,
    primeraVenta,
    clientesRecurrentes,
    clientesRecurrentesSet,
    comprasPorCliente,
    mejorSemanaBruta,
    mejorSemana,
} from "./analitica.js";

const tamanos = [100, 1000, 10000, 100000];
const resultados = [];

for (const n of tamanos) {
    const ventas = generarVentas(n);
    const crearContador = () => ({
        visitas: 0,
        comparaciones: 0,
        operaciones: 0,
    });
    const contadorTotal = crearContador();
    const contadorMayor = crearContador();
    const contadorCiudad = crearContador();
    const contadorPrimera = crearContador();

    totalVendido(ventas, contadorTotal);
    ventaMayor(ventas, contadorMayor);
    totalPorCiudad(ventas, contadorCiudad);
    primeraVenta(ventas, contadorPrimera);

    resultados.push({
        n,
        totalVendido: contadorTotal.operaciones,
        ventaMayor: contadorMayor.operaciones,
        totalPorCiudad: contadorCiudad.operaciones,
        primeraVenta: contadorPrimera.operaciones,
    });
}

console.log("MEDICIÓN DE OPERACIONES");
console.table(resultados);

function medirMediana(funcion, ventas) {
    funcion(ventas);
    const muestras = [];

    for (let i = 0; i < 5; i++) {
        const inicio = performance.now();
        funcion(ventas);
        muestras.push(performance.now() - inicio);
    }

    muestras.sort((a, b) => a - b);
    return Number(muestras[2].toFixed(3));
}

// La fuerza bruta de clientes es O(n²): se limita a 10.000 ventas.
const tamanosClientes = [1000, 10000, 100000];
const medicionesClientes = [];
const limiteFuerzaBruta = 10000;

for (const n of tamanosClientes) {
    const ventas = generarVentas(n);
    const medirOriginal = n <= limiteFuerzaBruta;

    medicionesClientes.push({
        n,
        clientesRecurrentes: medirOriginal
            ? medirMediana(clientesRecurrentes, ventas)
            : "Omitida (O(n²))",
        clientesRecurrentesSet: medirMediana(clientesRecurrentesSet, ventas),
        comprasPorCliente: medirMediana(comprasPorCliente, ventas),
    });
}

console.log("TIEMPOS DE CLIENTES RECURRENTES (ms; mediana de 5 ejecuciones)");
console.log(
    "La versión original se limita a 10.000 ventas por su costo cuadrático."
);
console.table(medicionesClientes);

const diasAleatorios = Array.from(
    { length: 100000 },
    () => Math.floor(Math.random() * 1000)
);

const tiemposVentana = [ventasDiarias, diasAleatorios].map((dias) => ({
    n: dias.length,
    mejorSemanaBrutaMs: medirMediana(
        (datos) => mejorSemanaBruta(datos, 7),
        dias
    ),
    mejorSemanaMs: medirMediana((datos) => mejorSemana(datos, 7), dias),
}));

console.log("VENTANA DE 7 DÍAS (ms; mediana de 5 ejecuciones)");
console.table(tiemposVentana);
