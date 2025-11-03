const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'CABA Arbitros API',
      version: '1.0.0',
      description: 'API REST para gestión de árbitros del sistema CABA Pro',
      contact: {
        name: 'CABA Pro',
        email: 'admin@cabapro.com'
      }
    },
    servers: [
      {
        url: 'http://localhost:3000/api',
        description: 'Servidor de Desarrollo'
      },
      {
        url: 'http://production-url.com/api',
        description: 'Servidor de Producción'
      }
    ],
    components: {
      schemas: {
        Arbitro: {
          type: 'object',
          required: ['nombre', 'apellido', 'email', 'numeroLicencia'],
          properties: {
            id: {
              type: 'integer',
              description: 'ID del árbitro'
            },
            nombre: {
              type: 'string',
              description: 'Nombre del árbitro'
            },
            apellido: {
              type: 'string',
              description: 'Apellido del árbitro'
            },
            email: {
              type: 'string',
              format: 'email',
              description: 'Email del árbitro'
            },
            numeroLicencia: {
              type: 'string',
              description: 'Número de licencia'
            },
            especialidad: {
              type: 'string',
              enum: ['Principal', 'Auxiliar', 'Mesa'],
              description: 'Especialidad del árbitro'
            },
            escalafon: {
              type: 'string',
              enum: ['A', 'B', 'C'],
              description: 'Escalafón del árbitro'
            },
            fotoUrl: {
              type: 'string',
              format: 'uri',
              description: 'URL de la foto en S3'
            },
            disponible: {
              type: 'boolean',
              description: 'Disponibilidad del árbitro'
            }
          }
        },
        Error: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false
            },
            message: {
              type: 'string',
              description: 'Mensaje de error'
            },
            error: {
              type: 'string',
              description: 'Detalle del error'
            }
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.js']
};

const specs = swaggerJsdoc(options);

module.exports = { swaggerUi, specs };