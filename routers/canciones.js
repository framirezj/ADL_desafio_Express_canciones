import express from "express";
import { getCanciones, postCancion } from "../services.js";
const router = express.Router();

//● GET /canciones : Devuelve un JSON con las canciones registradas en el repertorio
router.get("/", async (req, res) => {
  try {
    res.json(await getCanciones());
  } catch (error) {
    console.error("Error al leer o parsear el archivo:", error);
    res.status(500).json({ error_message: "Error interno del servidor" });
  }
});

//● POST /canciones : Recibe los datos correspondientes a una canción y la agrega al
//repertorio.
router.post("/", async (req, res) => {
  try {
    const { cancion, artista, tono } = req.body;

    // Validación simple
    if (!cancion || !artista || !tono) {
      return res
        .status(400)
        .json({ error_message: "Faltan campos requeridos" });
    }
    res.json(await postCancion(req.body));
  } catch (error) {
    console.error("Error al agregar cancion:", error);
    res.status(500).json({ error_message: "No se pudo agregar la canción" });
  }
});

/*
El servidor deberá disponibilizar las siguientes rutas:


● PUT /canciones/:id : Recibe los datos de una canción que se desea editar y la
actualiza manipulando el JSON local.
● DELETE /canciones/:id : Recibe por queryString el id de una canción y la elimina del
repertorio.
*/

export default router;
