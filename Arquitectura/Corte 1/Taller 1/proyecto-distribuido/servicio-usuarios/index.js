// servicio-usuarios/index.js

// Importar el framework Express
const express = require('express');

// Crear una instancia de la aplicación Express
const app = express();
const port = 3001;

// Definir una ruta (endpoint) para peticiones GET a /usuarios
// Cuando se recibe una petición, se ejecuta la función de callback.
app.get('/usuarios', (req, res) => {
    // 'req' (request) contiene la información de la petición entrante.
    // 'res' (response) se usa para enviar la respuesta al cliente.
    // res.json() envía una respuesta en formato JSON.
    res.json([
        { id: 1, nombre: 'Juan Pérez' },
        { id: 2, nombre: 'Ana Gómez' }
    ]);
});

// Iniciar el servidor para que escuche peticiones en el puerto especificado.
app.listen(port, () => {
    console.log(`Servicio de usuarios ejecutándose en el puerto ${port}`);
});
