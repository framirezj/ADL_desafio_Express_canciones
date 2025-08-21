import { nanoid } from "nanoid";
import { readFile, writeFile } from "node:fs/promises";

const FILE = "./repertorio.json";

export async function getSongs() {
    const fsResponse = await readFile(FILE, "utf-8");
    return JSON.parse(fsResponse);
}

export async function createSong(payload) {
    /* formato: { cancion: 'A Dios le Pido', artista: 'Juanes', tono: 'Bm' } */

    payload = await validaBody(payload)

    const nuevo = {...payload, id: nanoid()}

    //obtengo las canciones para guardar la nueva
    let canciones = await getSongs();

    canciones.push(nuevo);

    //add al archivo como json
    await writeFile(FILE, JSON.stringify(canciones, null, 2));

    return nuevo;
}

export async function updateSong(id, payload) {

    await validaId(id)
    const editedSong = await validaBody(payload)

    let songs = await getSongs()

    const newSongs = songs.map(song => song.id === id ? { ...song, ...editedSong } : song)

    await writeFile(FILE, JSON.stringify(newSongs, null, 2))

    return newSongs.find(song => song.id === id)

}

export async function deleteSong(id) {

    await validaId(id)

    const songs = await getSongs()

    const newSongs = songs.filter(song => song.id !== id)

    await writeFile(FILE, JSON.stringify(newSongs, null, 2))

}



async function validaId(id) {
    const songs = await getSongs()
    const song = songs.find(song => song.id === id)
    if (!song) {
        const error = new Error("No se encuentra el registro");
        error.statusCode = 404; // 👈 agregamos el código HTTP
        throw error;
    }
}

async function validaBody(payload) {
    const { cancion, artista, tono } = payload;

    // Validación simple
    if (!cancion || !artista || !tono) {
        const error = new Error("Faltan campos requeridos");
        error.statusCode = 400; // 👈 agregamos el código HTTP
        throw error;
    }

    return { cancion, artista, tono }
}