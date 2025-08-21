 # Repertorio Musical con Express
 
 Una aplicación web simple para gestionar un repertorio de canciones, construida con Node.js y Express. Permite a los usuarios realizar operaciones CRUD (Crear, Leer, Actualizar, Eliminar) sobre una lista de canciones almacenada en un archivo JSON.
 
 ## ✨ Características
 
 - **Visualizar canciones**: Muestra una lista de todas las canciones del repertorio en una tabla.
 - **Agregar una nueva canción**: Permite añadir una nueva canción al repertorio a través de un formulario.
 - **Editar una canción existente**: Modifica los datos de una canción seleccionada.
 - **Eliminar una canción**: Borra una canción del repertorio.
 
 ## 🛠️ Tecnologías Utilizadas
 
 - **Backend**:
   - [Node.js](https://nodejs.org/)
   - [Express](https://expressjs.com/) para el servidor web.
   - [Nodemon](https://nodemon.io/) para el desarrollo con recarga automática.
   - [nanoid](https://www.npmjs.com/package/nanoid) para la generación de IDs únicos.
 - **Frontend**:
   - HTML5
   - CSS3
   - JavaScript (ES6+)
   - [Bootstrap](https://getbootstrap.com/) para el diseño responsivo.
   - [Axios](https://axios-http.com/) para las peticiones HTTP al backend.
 - **Base de Datos**:
   - Un archivo `repertorio.json` actúa como una base de datos simple.
 
 ## 🚀 Puesta en Marcha
 
 Sigue estos pasos para ejecutar el proyecto en tu entorno local.
 
 ### Prerrequisitos
 
 Asegúrate de tener instalado Node.js (que incluye npm).
 
 ### Instalación
 
 1. Clona el repositorio en tu máquina local:
    ```sh
    git clone <url-del-repositorio>
    ```
 2. Navega al directorio del proyecto:
    ```sh
    cd desafio_Express
    ```
 3. Instala las dependencias del proyecto:
    ```sh
    npm install
    ```
 
 ### Uso
 
 1. Para iniciar el servidor en **modo de desarrollo** (con recarga automática):
    ```sh
    npm run dev
    ```
 2. Para iniciar el servidor en **modo de producción**:
    ```sh
    npm start
    ```
 3. Abre tu navegador y visita `http://localhost:3000` (o el puerto que hayas configurado en `app.js`).
 
 ## 🔌 API Endpoints
 
 La aplicación expone los siguientes endpoints para ser consumidos por el frontend:
 
 - `GET /`: Sirve el archivo principal `index.html`.
 - `GET /canciones`: Devuelve un arreglo con todas las canciones del repertorio.
 - `POST /canciones`: Agrega una nueva canción al repertorio. Espera un cuerpo de solicitud con `titulo`, `artista` y `tono`.
 - `PUT /canciones/:id`: Actualiza una canción existente, identificada por su `id`.
 - `DELETE /canciones?id=:id`: Elimina una canción del repertorio, identificada por su `id` como parámetro de consulta.