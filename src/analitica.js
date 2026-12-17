function valorVenta(venta) {
    return venta.cantidad * venta.precio;
}

function registrarOperacion(contador, tipo) {
    if (!contador) {
        return;
    }

    contador[tipo] = (contador[tipo] || 0) + 1;
    contador.operaciones = (contador.operaciones || 0) + 1;
}

function totalVendido(ventas, contador) {
    let total = 0;

    for (const venta of ventas) {
        registrarOperacion(contador, "visitas");

        if (venta.cantidad > 0) {
            total += valorVenta(venta);
        }
    }

    return total;
}

function totalVendidoM(ventas) {
    return ventas.reduce((total, venta) => {
        if (venta.cantidad > 0) {
            return total + valorVenta(venta);
        }

        return total;
    }, 0);
}

function unidadesVendidas(ventas) {
    let unidades = 0;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            unidades += venta.cantidad;
        }
    }

    return unidades;
}

function unidadesVendidasM(ventas) {
    return ventas.reduce((unidades, venta) => {
        if (venta.cantidad > 0) {
            return unidades + venta.cantidad;
        }

        return unidades;
    }, 0);
}

function ventaMayor(ventas, contador) {
    let mayor = null;

    for (const venta of ventas) {
        registrarOperacion(contador, "visitas");
        registrarOperacion(contador, "comparaciones");

        if (
            venta.cantidad > 0 &&
            (mayor === null || valorVenta(venta) > valorVenta(mayor))
        ) {
            mayor = venta;
        }
    }

    return mayor;
}

function ticketPromedio(ventas) {
    let total = 0;
    let cantidadValidas = 0;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            total += valorVenta(venta);
            cantidadValidas += 1;
        }
    }

    if (cantidadValidas === 0) {
        return 0;
    }

    return total / cantidadValidas;
}

function ventasPorCiudad(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLowerCase();
    let total = 0;

    for (const venta of ventas) {
        if (
            venta.cantidad > 0 &&
            venta.ciudad.trim().toLowerCase() === ciudadBuscada
        ) {
            total += valorVenta(venta);
        }
    }

    return total;
}

function ventasPorCiudadM(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLowerCase();

    return ventas
        .filter(
            (venta) =>
                venta.cantidad > 0 &&
                venta.ciudad.trim().toLowerCase() === ciudadBuscada
        )
        .reduce((total, venta) => total + valorVenta(venta), 0);
}

function totalPorCiudad(ventas, contador) {
    const totales = {};

    for (const venta of ventas) {
        registrarOperacion(contador, "visitas");
        registrarOperacion(contador, "comparaciones");

        if (venta.cantidad > 0) {
            const ciudad = venta.ciudad.trim().toLowerCase();
            totales[ciudad] = (totales[ciudad] || 0) + valorVenta(venta);
        }
    }

    return totales;
}

function totalCiudadCadena(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLowerCase();

    return ventas
        .map((venta) => ({
            ciudad: venta.ciudad.trim().toLowerCase(),
            cantidad: venta.cantidad,
            precio: venta.precio,
        }))
        .filter((venta) => venta.ciudad === ciudadBuscada)
        .map((venta) => venta.cantidad * venta.precio)
        .reduce((total, valor) => total + valor, 0);
}

function totalCiudadUnaPasada(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLowerCase();
    let total = 0;

    for (const venta of ventas) {
        if (venta.ciudad.trim().toLowerCase() === ciudadBuscada) {
            total += valorVenta(venta);
        }
    }

    return total;
}

function primeraVenta(ventas, contador) {
    registrarOperacion(contador, "comparaciones");
    if (ventas.length === 0) {
        return null;
    }

    registrarOperacion(contador, "visitas");
    return ventas[0];
}

function clientesRecurrentes(ventas) {
    const recurrentes = [];

    for (const venta of ventas) {
        let apariciones = 0;

        for (const otraVenta of ventas) {
            if (venta.cliente === otraVenta.cliente) {
                apariciones += 1;
            }
        }

        if (apariciones > 1 && !recurrentes.includes(venta.cliente)) {
            recurrentes.push(venta.cliente);
        }
    }

    return recurrentes;
}

function clientesRecurrentesSet(ventas) {
    const vistos = new Set();
    const recurrentes = new Set();

    for (const venta of ventas) {
        if (vistos.has(venta.cliente)) {
            recurrentes.add(venta.cliente);
        } else {
            vistos.add(venta.cliente);
        }
    }

    return [...recurrentes];
}

function comprasPorCliente(ventas) {
    const compras = new Map();

    for (const venta of ventas) {
        const cliente = venta.cliente;
        compras.set(cliente, (compras.get(cliente) ?? 0) + 1);
    }

    return [...compras]
        .filter(([, cantidad]) => cantidad > 1)
        .map(([cliente]) => cliente);
}

function unidadesPorProducto(ventas) {
    return ventas.reduce((totales, venta) => {
        if (venta.cantidad > 0) {
            totales[venta.producto] =
                (totales[venta.producto] || 0) + venta.cantidad;
        }

        return totales;
    }, {});
}

function topProductosPorValor(ventas, k) {
    if (!Number.isInteger(k) || k <= 0) {
        return [];
    }

    const totales = ventas.reduce((acumulados, venta) => {
        if (venta.cantidad > 0) {
            acumulados[venta.producto] =
                (acumulados[venta.producto] || 0) + valorVenta(venta);
        }

        return acumulados;
    }, {});

    return Object.entries(totales)
        .sort((a, b) => b[1] - a[1])
        .slice(0, k)
        .map(([producto]) => producto);
}

function ventasDelDia(ventas, fecha) {
    return ventas.filter(
        (venta) => venta.fecha === fecha && venta.cantidad > 0
    );
}

export {
    valorVenta,
    totalVendido,
    totalVendidoM,
    unidadesVendidas,
    unidadesVendidasM,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    ventasPorCiudadM,
    totalPorCiudad,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    primeraVenta,
    clientesRecurrentes,
    clientesRecurrentesSet,
    comprasPorCliente,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
};