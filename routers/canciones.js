import express from "express";
import { readFile } from "node:fs/promises";
const router = express.Router();

const FILE = "./repertorio.json";

//● GET /canciones : Devuelve un JSON con las canciones registradas en el repertorio
router.get("/", async (req, res) => {
  try {
    const fsResponse = await readFile(FILE, "utf-8");

    const canciones = JSON.parse(fsResponse);

    res.json(canciones);
  } catch (error) {
    console.error("Error al leer o parsear el archivo:", error);
    res.status(500).json({ error_message: "Error interno del servidor" });
  }
});

export default router;

/*
El servidor deberá disponibilizar las siguientes rutas:
● POST /canciones : Recibe los datos correspondientes a una canción y la agrega al
repertorio.

● PUT /canciones/:id : Recibe los datos de una canción que se desea editar y la
actualiza manipulando el JSON local.
● DELETE /canciones/:id : Recibe por queryString el id de una canción y la elimina del
repertorio.
*/
