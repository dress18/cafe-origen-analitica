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

function promedio(ventas) {
    const unidades = unidadesVendidas(ventas);

    if (unidades === 0) {
        return 0;
    }

    return totalVendido(ventas) / unidades;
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

function comboRegaloFuerzaBruta(catalogo, valor) {
    for (let i = 0; i < catalogo.length; i++) {
        for (let j = i + 1; j < catalogo.length; j++) {
            const primero = catalogo[i];
            const segundo = catalogo[j];

            if (
                primero.producto !== segundo.producto &&
                primero.precio + segundo.precio === valor
            ) {
                return [primero.producto, segundo.producto];
            }
        }
    }

    return null;
}

function comboRegalo(catalogo, valor) {
    const productosPorPrecio = new Map();

    for (const producto of catalogo) {
        const complemento = valor - producto.precio;
        const candidatos = productosPorPrecio.get(complemento) ?? [];
        const pareja = candidatos.find(
            (candidato) => candidato.producto !== producto.producto
        );

        if (pareja) {
            return [pareja.producto, producto.producto];
        }

        const vistosPorPrecio = productosPorPrecio.get(producto.precio) ?? [];
        if (
            vistosPorPrecio.length < 2 &&
            !vistosPorPrecio.some(
                (visto) => visto.producto === producto.producto
            )
        ) {
            vistosPorPrecio.push(producto);
            productosPorPrecio.set(producto.precio, vistosPorPrecio);
        }
    }

    return null;
}

function productoEstrellaPorCiudad(ventas) {
    const frecuenciasPorCiudad = new Map();

    for (const venta of ventas) {
        const ciudad = venta.ciudad.trim().toLowerCase();
        let frecuenciasPorProducto = frecuenciasPorCiudad.get(ciudad);

        if (!frecuenciasPorProducto) {
            frecuenciasPorProducto = new Map();
            frecuenciasPorCiudad.set(ciudad, frecuenciasPorProducto);
        }

        frecuenciasPorProducto.set(
            venta.producto,
            (frecuenciasPorProducto.get(venta.producto) ?? 0) + 1
        );
    }

    const estrellas = new Map();

    for (const [ciudad, frecuenciasPorProducto] of frecuenciasPorCiudad) {
        let productoEstrella = null;
        let frecuenciaMaxima = 0;

        for (const [producto, frecuencia] of frecuenciasPorProducto) {
            if (frecuencia > frecuenciaMaxima) {
                productoEstrella = producto;
                frecuenciaMaxima = frecuencia;
            }
        }

        estrellas.set(ciudad, productoEstrella);
    }

    return estrellas;
}

function primerClienteUnico(ventas) {
    const comprasPorCliente = new Map();

    for (const venta of ventas) {
        comprasPorCliente.set(
            venta.cliente,
            (comprasPorCliente.get(venta.cliente) ?? 0) + 1
        );
    }

    for (const venta of ventas) {
        if (comprasPorCliente.get(venta.cliente) === 1) {
            return venta.cliente;
        }
    }

    return null;
}

function ventasValidas(ventas) {
    return ventas.filter((venta) => venta.cantidad > 0);
}

function resumenVentas(ventas) {
    return ventasValidas(ventas).map((venta) => ({
        id: venta.id,
        producto: venta.producto,
        ciudad: venta.ciudad.trim().toLowerCase(),
        total: valorVenta(venta),
    }));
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

function validarVentana(dias, k) {
    if (
        !Array.isArray(dias) ||
        !Number.isInteger(k) ||
        k < 1 ||
        k > dias.length
    ) {
        throw new RangeError(
            "k debe ser un entero entre 1 y la cantidad de días"
        );
    }
}

function mejorSemanaBruta(dias, k) {
    validarVentana(dias, k);

    let mejorTotal = -Infinity;
    let mejorInicio = 0;

    for (let inicio = 0; inicio <= dias.length - k; inicio++) {
        let total = 0;

        for (let dia = inicio; dia < inicio + k; dia++) {
            total += dias[dia];
        }

        if (total > mejorTotal) {
            mejorTotal = total;
            mejorInicio = inicio;
        }
    }

    return { total: mejorTotal, diaInicio: mejorInicio + 1 };
}

function mejorSemana(dias, k) {
    validarVentana(dias, k);

    let totalVentana = 0;
    for (let dia = 0; dia < k; dia++) {
        totalVentana += dias[dia];
    }

    let mejorTotal = totalVentana;
    let mejorInicio = 0;

    for (let dia = k; dia < dias.length; dia++) {
        totalVentana += dias[dia] - dias[dia - k];

        if (totalVentana > mejorTotal) {
            mejorTotal = totalVentana;
            mejorInicio = dia - k + 1;
        }
    }

    return { total: mejorTotal, diaInicio: mejorInicio + 1 };
}

function parMasCercano(precios, presupuesto) {
    const ordenados = [...precios].sort((a, b) => a.precio - b.precio);
    let izquierda = 0;
    let derecha = ordenados.length - 1;
    let mejorTotal = -Infinity;
    let mejorPar = null;

    while (izquierda < derecha) {
        const primero = ordenados[izquierda];
        const segundo = ordenados[derecha];
        const total = primero.precio + segundo.precio;

        if (total <= presupuesto) {
            if (total > mejorTotal) {
                mejorTotal = total;
                mejorPar = [primero.producto, segundo.producto];
            }
            izquierda += 1;
        } else {
            derecha -= 1;
        }
    }

    return mejorPar ? { productos: mejorPar, total: mejorTotal } : null;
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
    promedio,
    ventasPorCiudad,
    ventasPorCiudadM,
    totalPorCiudad,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    primeraVenta,
    clientesRecurrentes,
    clientesRecurrentesSet,
    comprasPorCliente,
    comboRegaloFuerzaBruta,
    comboRegalo,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    ventasValidas,
    resumenVentas,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
};