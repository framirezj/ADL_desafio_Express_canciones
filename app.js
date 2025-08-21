import express from "express";
import cancionesRouter from "./routers/canciones.js";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

//middlewares
app.use(express.json()); //req.body

//rutas
app.use("/canciones", cancionesRouter);

//bienvenida
app.get("/", (req, res) => {
res.sendFile(__dirname + "/index.html")
})

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
  console.log("http://localhost:5000")
});
