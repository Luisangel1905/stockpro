const modelo = require("../models/productos.model");

function validarProducto(nombre, precio, stock) {
    if (typeof nombre !== "string" || nombre.trim() === "") {
        return "Nombre inválido";
    }

    if (!Number.isFinite(precio) || precio <= 0) {
        return "Precio inválido";
    }

    if (!Number.isInteger(stock) || stock < 0) {
        return "Stock inválido";
    }

    return null;
}

function obtenerTodos(req, res) {
    const productos = modelo.obtenerTodos();

    res.status(200).json(productos);
}

function obtenerPorId(req, res) {
    const id = Number(req.params.id);
    const producto = modelo.obtenerPorId(id);

    if (!producto) {
        return res.status(404).json({
            mensaje: "Producto no encontrado"
        });
    }

    res.status(200).json(producto);
}

function crear(req, res) {
    const { nombre, precio, stock } = req.body ?? {};

    const error = validarProducto(nombre, precio, stock);

    if (error) {
        return res.status(400).json({ mensaje: error });
    }

    const producto = modelo.crear(nombre.trim(), precio, stock);

    res.status(201).json(producto);
}

function actualizar(req, res) {
    const id = Number(req.params.id);
    const { nombre, precio, stock } = req.body ?? {};

    const error = validarProducto(nombre, precio, stock);

    if (error) {
        return res.status(400).json({ mensaje: error });
    }

    const producto = modelo.actualizar(
        id, nombre.trim(), precio, stock
    );

    if (!producto) {
        return res.status(404).json({
            mensaje: "Producto no encontrado"
        });
    }

    res.status(200).json(producto);
}

function eliminar(req, res) {
    const id = Number(req.params.id);
    const eliminado = modelo.eliminar(id);

    if (!eliminado) {
        return res.status(404).json({
            mensaje: "Producto no encontrado"
        });
    }

    res.status(200).json({
        mensaje: "Producto eliminado correctamente"
    });
}

module.exports = {
    obtenerTodos,
    obtenerPorId,
    crear,
    actualizar,
    eliminar
};