import express from "express";
import cancionesRouter from "./routers/canciones.js";

const app = express();

//middlewares
app.use(express.json()); //req.body

//rutas
app.use("/canciones", cancionesRouter);

//bienvenida
app.get("/", (req, res) => {
  res.json({
    message: "Bienvenido a API E-SUEÑO",
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
