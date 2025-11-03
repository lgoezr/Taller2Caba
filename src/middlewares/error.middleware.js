const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Error de multer (carga de archivos)
  if (err.name === 'MulterError') {
    return res.status(400).json({
      success: false,
      message: 'Error al cargar el archivo',
      error: err.message
    });
  }

  // Error de validación
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      message: 'Error de validación',
      error: err.message
    });
  }

  // Error de la API de SpringBoot
  if (err.status) {
    return res.status(err.status).json({
      success: false,
      message: err.message,
      error: err.data
    });
  }

  // Error genérico
  res.status(500).json({
    success: false,
    message: 'Error interno del servidor',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Error desconocido'
  });
};

module.exports = errorHandler;