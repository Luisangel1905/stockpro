const express = require("express");
const productosRoutes = require("./src/routes/productos.routes");

const app = express();
const PORT = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        mensaje: "Bienvenido a StockPro",
        estado: "Servidor funcionando"
    });
});

app.use("/api/productos", productosRoutes);

app.listen(PORT, () => {
    console.log(`Servidor iniciado en http://localhost:${PORT}`);
});