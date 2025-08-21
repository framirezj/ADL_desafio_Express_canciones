import express from "express";
import { getSongs, createSong, updateSong, deleteSong } from "../services.js";
const router = express.Router();

//● GET /canciones : Devuelve un JSON con las canciones registradas en el repertorio
router.get("/", async (req, res) => {
  try {
    res.json(await getSongs());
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
    res.status(201).json(await createSong(req.body));
  } catch (error) {
    console.error("Error al agregar cancion:", error);
    res.status(500).json({ error_message: "No se pudo agregar la canción" });
  }
});

/*
● PUT /canciones/:id : Recibe los datos de una canción que se desea editar y la
actualiza manipulando el JSON local.
*/
router.put("/:id", async (req, res) => {
  try {
    const { cancion, artista, tono } = req.body
    const id = req.params.id

    // Validación simple
    if (!cancion || !artista || !tono) {
      return res
        .status(400)
        .json({ error_message: "Faltan campos requeridos" });
    }

    const songs = await getSongs()
    const song = songs.find(song => song.id === id)
    if (!song) {
      return res.status(404).json({ error_message: "No se encuentra el registro" })
    }

    //editar
    const payload = { cancion, artista, tono }
    const updatedSong = await updateSong(id, payload)

    res.status(200).json(updatedSong)

  } catch (error) {
    console.error("Error al editar canción:", error)
    res.status(500).json({ error_message: "Error interno del servidor." })
  }

})

/*
● DELETE /canciones/:id : Recibe por queryString el id de una canción y la elimina del
repertorio.
*/

router.delete("/", async (req, res) => {
  try {
    const id = req.query.id

    const songs = await getSongs()
    const song = songs.find(song => song.id === id)
    if (!song) {
      return res.status(404).json({ error_message: "No se encuentra el registro" })
    }

    await deleteSong(id)

    res.json(
      {
        message: `Registro con el id: ${id}, eliminado correctamente.`
      }
    )
  } catch (error) {
    console.error("Error al eliminar el registro", error)
    res.status(500).json({error_message: "Error interno del servidor."})
  }
})

export default router;
