const productos = [
    { id: 1, nombre: "Mouse", precio: 25000, stock: 15 },
    { id: 2, nombre: "Teclado", precio: 45000, stock: 8 },
    { id: 3, nombre: "Monitor", precio: 350000, stock: 3 }
];

let siguienteId = 4;

function obtenerTodos() {
    return productos;
}

function obtenerPorId(id) {
    return productos.find(p => p.id === id);
}

function crear(nombre, precio, stock) {
    const producto = {
        id: siguienteId++,
        nombre,
        precio,
        stock
    };

    productos.push(producto);

    return producto;
}

function actualizar(id, nombre, precio, stock) {
    const producto = obtenerPorId(id);

    if (!producto) {
        return null;
    }

    producto.nombre = nombre;
    producto.precio = precio;
    producto.stock = stock;

    return producto;
}

function eliminar(id) {
    const indice = productos.findIndex(p => p.id === id);

    if (indice === -1) {
        return false;
    }

    productos.splice(indice, 1);

    return true;
}

module.exports = {
    obtenerTodos,
    obtenerPorId,
    crear,
    actualizar,
    eliminar
};