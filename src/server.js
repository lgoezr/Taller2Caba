require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('=================================');
  console.log(`Servidor corriendo en puerto ${PORT}`);
  console.log(`Documentación: http://localhost:${PORT}/api-docs`);
  console.log(`Health Check: http://localhost:${PORT}/health`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`Container ID: ${process.env.HOSTNAME || 'N/A'}`);
  console.log('=================================');
});