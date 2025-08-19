import express from 'express'
const PORT = 5000

const app = express()

//middlewares
app.use(express.json())

//rutas

//bienvenida
app.get("/", (req, res) => {
    res.json(
        {
            message: "Bienvenido a API E-SUEÑO"
        }
    )
})



app.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`)
})