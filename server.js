// Importar la librería express
const express = require('express');

// Crear la aplicación
const app = express();

// Definir el puerto
const PORT = 3000;

// Permitir que el servidor reciba datos en formato JSON
app.use(express.json());

/*
  Simulación de base de datos
  (usuario registrado)
*/
const usuarioDB = {
  usuario: "admin",
  contraseña: "1234"
};

/*
  Ruta de REGISTRO
*/
app.post('/registro', (req, res) => {

  // Obtener datos del body
  const { usuario, contraseña } = req.body;

  // Validar campos
  if (!usuario || !contraseña) {
    return res.status(400).json({
      mensaje: "Datos incompletos"
    });
  }

  // Simulación de registro exitoso
  res.json({
    mensaje: "Usuario registrado correctamente"
  });

});

/*
  Ruta de LOGIN
*/
app.post('/login', (req, res) => {

  const { usuario, contraseña } = req.body;

  // Validar credenciales
  if (
    usuario === usuarioDB.usuario &&
    contraseña === usuarioDB.contraseña
  ) {
    return res.json({
      mensaje: "Autenticación satisfactoria"
    });
  } else {
    return res.status(401).json({
      mensaje: "Error en la autenticación"
    });
  }

});

/*
  Iniciar servidor
*/
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});


