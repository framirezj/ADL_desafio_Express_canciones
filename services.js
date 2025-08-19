import { nanoid } from 'nanoid';
import { readFile, writeFile } from 'node:fs/promises';

const FILE = "./repertorio.json";

export async function getCanciones() {
    const fsResponse = await readFile(FILE, "utf-8")
    return JSON.parse(fsResponse)
    
}

export async function postCancion(payload) {
    /* formato: { cancion: 'A Dios le Pido', artista: 'Juanes', tono: 'Bm' } */

    const nuevo = {...payload, id: nanoid()}  

    //obtengo las canciones para guardar la nueva
    let canciones = await getCanciones()

    canciones.push(nuevo)

    //add al archivo como json
    await writeFile(FILE, JSON.stringify(canciones))
    
    return nuevo
}


