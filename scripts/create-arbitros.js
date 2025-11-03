const axios = require('axios');
const FormData = require('form-data');
const fs = require('fs');
const path = require('path');

const API_URL = 'http://localhost:3000/api/arbitros';

const arbitros = [
  {
    nombre: 'Juan',
    apellido: 'Pérez',
    email: 'juan.perez@caba.com',
    numeroLicencia: 'LIC001',
    especialidad: 'Principal',
    escalafon: 'A',
    telefono: '3001234567'
  },
  {
    nombre: 'María',
    apellido: 'García',
    email: 'maria.garcia@caba.com',
    numeroLicencia: 'LIC002',
    especialidad: 'Auxiliar',
    escalafon: 'B',
    telefono: '3007654321'
  },
  // ... agregar 5-8 árbitros más
];

async function crearArbitros() {
  console.log('Creando árbitros de prueba...\n');
  
  for (const arbitro of arbitros) {
    try {
      const formData = new FormData();
      
      // Agregar datos del árbitro
      Object.keys(arbitro).forEach(key => {
        formData.append(key, arbitro[key]);
      });
      
      // Agregar foto de ejemplo (si existe)
      const fotoPath = path.join(__dirname, `../test-images/${arbitro.nombre}.jpg`);
      if (fs.existsSync(fotoPath)) {
        formData.append('foto', fs.createReadStream(fotoPath));
      }
      
      const response = await axios.post(API_URL, formData, {
        headers: formData.getHeaders()
      });
      
      console.log(`✅ Árbitro creado: ${arbitro.nombre} ${arbitro.apellido}`);
      console.log(`   Foto URL: ${response.data.data.fotoUrl}\n`);
      
    }catch (error) {
        console.error(`❌ Error creando ${arbitro.nombre}:`);
    if (error.response) {
        console.error('Status:', error.response.status);
        console.error('Data:', error.response.data);
    } else if (error.request) {
        console.error('No hubo respuesta del servidor:', error.request);
    } else {
        console.error('Error al configurar la solicitud:', error.message);
    }
    }
  }
  
  console.log('\n¡Proceso completado!');
}

crearArbitros();