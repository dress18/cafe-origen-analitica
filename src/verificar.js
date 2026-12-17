import { ventas } from "./datos.js";
import { generarVentas } from "./generador.js";
import { catalogo } from "./catalogo.js";
import { ventasDiarias } from "./ventasDiarias.js";
import {
    totalVendido,
    totalVendidoM,
    unidadesVendidas,
    unidadesVendidasM,
    ventasPorCiudad,
    ventasPorCiudadM,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    clientesRecurrentes,
    clientesRecurrentesSet,
    comprasPorCliente,
    comboRegaloFuerzaBruta,
    comboRegalo,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano,
} from "./analitica.js";

function mostrarComparacion(nombre, resultadoCiclo, resultadoMetodo) {
    const estado =
        JSON.stringify(resultadoCiclo) === JSON.stringify(resultadoMetodo)
            ? "OK"
            : "DIFERENTE";

    console.log(`${nombre}: ${estado}`);
}

mostrarComparacion(
    "totalVendido",
    totalVendido(ventas),
    totalVendidoM(ventas)
);
mostrarComparacion(
    "unidadesVendidas",
    unidadesVendidas(ventas),
    unidadesVendidasM(ventas)
);
mostrarComparacion(
    "ventasPorCiudad (Medellín)",
    ventasPorCiudad(ventas, "Medellín"),
    ventasPorCiudadM(ventas, "Medellín")
);

const clientesEsperados = ["C01", "C02", "C03"];
const clientesObtenidos = clientesRecurrentes(ventas).sort();
const veriClientes =
    JSON.stringify(clientesObtenidos) === JSON.stringify(clientesEsperados)
        ? "OK"
        : "DIFERENTE";

console.log("Clientes recurrentes:", clientesObtenidos);
console.log("Verificación clientes recurrentes:", veriClientes);

function comprobarVersionesClientes(ventasPrueba, etiqueta, esperados) {
    const versiones = [
        clientesRecurrentes(ventasPrueba),
        clientesRecurrentesSet(ventasPrueba),
        comprasPorCliente(ventasPrueba),
    ].map((clientes) => [...clientes].sort());

    const resultadosCoinciden = versiones.every(
        (clientes) => JSON.stringify(clientes) === JSON.stringify(versiones[0])
    );
    const resultadoEsperado =
        !esperados ||
        JSON.stringify(versiones[0]) === JSON.stringify([...esperados].sort());

    if (!resultadosCoinciden || !resultadoEsperado) {
        throw new Error(
            `Las versiones de clientes recurrentes no coinciden: ${etiqueta}`
        );
    }

    console.log(`Tres versiones de clientes recurrentes (${etiqueta}): OK`);
}

comprobarVersionesClientes(ventas, "Día 1", clientesEsperados);
comprobarVersionesClientes(generarVentas(5000), "5.000 ventas");
comprobarVersionesClientes([], "arreglo vacío", []);
comprobarVersionesClientes([{ cliente: "C01" }], "una compra", []);
comprobarVersionesClientes(
    [{ cliente: "C01" }, { cliente: "C01" }, { cliente: "C01" }],
    "un cliente repetido",
    ["C01"]
);
comprobarVersionesClientes(
    [{ cliente: "C01" }, { cliente: "C02" }, { cliente: "C03" }],
    "todos únicos",
    []
);

const ventasGeneradas = generarVentas(10000);
const ciudadesPrueba = ["Medellín", "Bogotá", "Cali", "Pereira"];
const totalesCoinciden = ciudadesPrueba.every(
    (ciudad) =>
        totalCiudadCadena(ventasGeneradas, ciudad) ===
        totalCiudadUnaPasada(ventasGeneradas, ciudad)
);

if (!totalesCoinciden) {
    throw new Error(
        "Las versiones de totalCiudad no coinciden con 10.000 ventas"
    );
}

console.log("Versiones de totalCiudad con 10.000 ventas: OK");

const pruebasRegalo = [
    {
        valor: 87000,
        esperado: ["Origen Huila 500 g", "Origen Sierra 500 g"],
    },
    {
        valor: 61000,
        esperado: ["Origen Nariño 250 g", "Taza de cerámica"],
    },
    { valor: 100000, esperado: null },
];
const catalogoOriginal = JSON.stringify(catalogo);

for (const { valor, esperado } of pruebasRegalo) {
    const resultadoBruto = comboRegaloFuerzaBruta(catalogo, valor);
    const resultadoMap = comboRegalo(catalogo, valor);
    const normalizar = (resultado) => (resultado ? [...resultado].sort() : null);
    const resultadoEsperado = esperado ? [...esperado].sort() : null;

    if (
        JSON.stringify(normalizar(resultadoBruto)) !==
            JSON.stringify(resultadoEsperado) ||
        JSON.stringify(normalizar(resultadoMap)) !==
            JSON.stringify(resultadoEsperado)
    ) {
        throw new Error(`Combinación de regalo incorrecta para ${valor}`);
    }
}

console.log("Combos de regalo por fuerza bruta y Map: OK");

const estrellasEsperadas = new Map([
    ["medellín", "Origen Huila 500 g"],
    ["bogotá", "Origen Nariño 250 g"],
    ["cali", "Prensa francesa"],
    ["pereira", "Origen Huila 500 g"],
]);

if (
    JSON.stringify([...productoEstrellaPorCiudad(ventas)]) !==
    JSON.stringify([...estrellasEsperadas])
) {
    throw new Error("Producto estrella por ciudad incorrecto");
}

if (
    primerClienteUnico(ventas) !== "C04" ||
    primerClienteUnico([]) !== null ||
    primerClienteUnico([{ cliente: "C01" }, { cliente: "C01" }]) !== null
) {
    throw new Error("La búsqueda del primer cliente único es incorrecta");
}

if (productoEstrellaPorCiudad([]).size !== 0) {
    throw new Error(
        "Una entrada vacía debe devolver un Map de estrellas vacío"
    );
}

console.log("Producto estrella y primer cliente único: OK");

const semanaBruta = mejorSemanaBruta(ventasDiarias, 7);
const semanaVentana = mejorSemana(ventasDiarias, 7);

if (
    JSON.stringify(semanaBruta) !== JSON.stringify(semanaVentana) ||
    JSON.stringify(semanaVentana) !==
        JSON.stringify({ total: 3670, diaInicio: 24 })
) {
    throw new Error("Las versiones de mejor semana no coinciden en septiembre");
}

const ventasAleatorias = Array.from(
    { length: 100000 },
    () => Math.floor(Math.random() * 1000)
);
const semanaBrutaAleatoria = mejorSemanaBruta(ventasAleatorias, 7);
const semanaVentanaAleatoria = mejorSemana(ventasAleatorias, 7);

if (
    JSON.stringify(semanaBrutaAleatoria) !==
    JSON.stringify(semanaVentanaAleatoria)
) {
    throw new Error(
        "Las versiones de mejor semana no coinciden con 100.000 días"
    );
}

console.log("Mejor semana en septiembre y 100.000 días aleatorios: OK");

const paresEsperados = [
    {
        presupuesto: 100000,
        resultado: {
            productos: ["Filtros de papel x100", "Origen Huila 1 kg"],
            total: 97000,
        },
    },
    {
        presupuesto: 140000,
        resultado: {
            productos: ["Origen Sierra 500 g", "Prensa francesa"],
            total: 140000,
        },
    },
    { presupuesto: 40000, resultado: null },
];

for (const { presupuesto, resultado } of paresEsperados) {
    if (
        JSON.stringify(parMasCercano(catalogo, presupuesto)) !==
        JSON.stringify(resultado)
    ) {
        throw new Error(`Par más cercano incorrecto para ${presupuesto}`);
    }
}

if (JSON.stringify(catalogo) !== catalogoOriginal) {
    throw new Error("parMasCercano no debe mutar el catálogo");
}

console.log("Pares más cercanos para los tres presupuestos: OK");
