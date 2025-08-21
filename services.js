import { nanoid } from "nanoid";
import { readFile, writeFile } from "node:fs/promises";

const FILE = "./repertorio.json";

export async function getSongs() {
    const fsResponse = await readFile(FILE, "utf-8");
    return JSON.parse(fsResponse);
}

export async function createSong(payload) {
    /* formato: { cancion: 'A Dios le Pido', artista: 'Juanes', tono: 'Bm' } */
    const { cancion, artista, tono } = payload;

    const nuevo = { cancion, artista, tono, id: nanoid() };

    //obtengo las canciones para guardar la nueva
    let canciones = await getSongs();

    canciones.push(nuevo);

    //add al archivo como json
    await writeFile(FILE, JSON.stringify(canciones, null, 2));

    return nuevo;
}

export async function updateSong(id, payload) {

    let songs = await getSongs()

    const newSongs = songs.map(song => song.id === id ? { ...song, ...payload } : song)

    await writeFile(FILE, JSON.stringify(newSongs, null, 2))

    return newSongs.find(song => song.id === id)

}

export async function deleteSong(id) {
    
    const songs = await getSongs()

    const newSongs = songs.filter(song => song.id !== id)

    await writeFile(FILE, JSON.stringify(newSongs, null, 2))

}