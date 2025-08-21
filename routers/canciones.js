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
    //editar
    res.status(200).json(await updateSong(req.params.id, req.body))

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
    await deleteSong(req.query.id)

    res.json(
      {
        message: `Registro con el id: ${req.query.id}, eliminado correctamente.`
      }
    )
  } catch (error) {
    console.error("Error al eliminar el registro", error)
    res.status(500).json({ error_message: "Error interno del servidor." })
  }
})

export default router;
