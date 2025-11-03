const express = require('express');
const cors = require('cors');
const { swaggerUi, specs } = require('./config/swagger.config');
const errorHandler = require('./middlewares/error.middleware');

// Importar rutas
const arbitroRoutes = require('./routes/arbitro.routes');
const asignacionRoutes = require('./routes/asignacion.routes');
const liquidacionRoutes = require('./routes/liquidacion.routes');

// Crear aplicación
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Ruta de salud
app.get('/health', (req, res) => {
  res.json({
    status: 'UP',
    timestamp: new Date().toISOString(),
    service: 'CABA Arbitros API',
    version: '1.0.0',
    containerID: process.env.HOSTNAME || 'N/A'
  });
});

// Ruta raíz con información del contenedor
app.get('/', (req, res) => {
  res.json({
    message: 'CABA Arbitros API - Express',
    version: '1.0.0',
    containerID: process.env.HOSTNAME || 'N/A',
    timestamp: new Date().toISOString(),
    endpoints: {
      health: '/health',
      swagger: '/api-docs',
      arbitros: '/api/arbitros',
      asignaciones: '/api/asignaciones',
      liquidaciones: '/api/liquidaciones'
    }
  });
});

// Swagger Documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// Rutas de la API
app.use('/api/arbitros', arbitroRoutes);
//app.use('/api/asignaciones', asignacionRoutes);
//app.use('/api/liquidaciones', liquidacionRoutes);

// Manejador de errores (debe ir al final)
app.use(errorHandler);

// Manejador de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Ruta no encontrada',
    path: req.originalUrl
  });
});


module.exports = app;