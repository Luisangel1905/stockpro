const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

const productos = [
    { id: 1, nombre: "Mouse", precio: 25000, stock: 15 },
    { id: 2, nombre: "Teclado", precio: 45000, stock: 8 },
    { id: 3, nombre: "Monitor", precio: 350000, stock: 3 }
];

app.get("/", (req, res) => {
    res.json({
        mensaje: "Bienvenido a StockPro",
        estado: "Servidor funcionando"
    });
});
app.get("/api/productos", (req, res) => {
    res.status(200).json(productos);
});
app.get("/api/productos/:id", (req, res) => {
    const id = Number(req.params.id);
    const producto = productos.find(p => p.id === id);

    if (!producto) {
        return res.status(404).json({
            mensaje: "Producto no encontrado"
        });
    }

    res.status(200).json(producto);
});
let siguienteId = 4;

app.post("/api/productos", (req, res) => {

    const { nombre, precio, stock } = req.body;

    if (typeof nombre !== "string" || nombre.trim() === "") {
        return res.status(400).json({
            mensaje: "El nombre es obligatorio"
        });
    }

    if (!Number.isFinite(precio) || precio <= 0) {
        return res.status(400).json({
            mensaje: "Precio inválido"
        });
    }

    if (!Number.isInteger(stock) || stock < 0) {
        return res.status(400).json({
            mensaje: "Stock inválido"
        });
    }

    const nuevoProducto = {
        id: siguienteId++,
        nombre: nombre.trim(),
        precio,
        stock
    };

    productos.push(nuevoProducto);

    res.status(201).json(nuevoProducto);
});
app.put("/api/productos/:id", (req, res) => {

    const id = Number(req.params.id);

    const producto = productos.find(p => p.id === id);

    if (!producto) {
        return res.status(404).json({
            mensaje: "Producto no encontrado"
        });
    }

    const { nombre, precio, stock } = req.body;

    if (typeof nombre !== "string" || nombre.trim() === "") {
        return res.status(400).json({
            mensaje: "Nombre inválido"
        });
    }

    if (!Number.isFinite(precio) || precio <= 0) {
        return res.status(400).json({
            mensaje: "Precio inválido"
        });
    }

    if (!Number.isInteger(stock) || stock < 0) {
        return res.status(400).json({
            mensaje: "Stock inválido"
        });
    }

    producto.nombre = nombre.trim();
    producto.precio = precio;
    producto.stock = stock;

    res.status(200).json(producto);
});
app.delete("/api/productos/:id", (req, res) => {

    const id = Number(req.params.id);

    const indice = productos.findIndex(p => p.id === id);

    if (indice === -1) {
        return res.status(404).json({
            mensaje: "Producto no encontrado"
        });
    }

    productos.splice(indice, 1);

    res.status(200).json({
        mensaje: "Producto eliminado correctamente"
    });
});
app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
});