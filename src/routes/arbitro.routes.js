const express = require('express');
const router = express.Router();
const arbitroController = require('../controllers/arbitro.controller');
const { upload } = require('../config/aws.config');

/**
 * @swagger
 * /arbitros:
 *   get:
 *     summary: Obtener todos los árbitros
 *     tags: [Arbitros]
 *     responses:
 *       200:
 *         description: Lista de árbitros
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 count:
 *                   type: integer
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Arbitro'
 */
router.get('/', arbitroController.getAll);

/**
 * @swagger
 * /arbitros/{id}/dashboard:
 *   get:
 *     summary: Obtener dashboard del árbitro
 *     tags: [Arbitros]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Dashboard del árbitro
 */
router.get('/:id/dashboard', arbitroController.getDashboard);

/**
 * @swagger
 * /arbitros/{id}/perfil:
 *   get:
 *     summary: Obtener perfil del árbitro
 *     tags: [Arbitros]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Perfil del árbitro
 */
router.get('/:id/perfil', arbitroController.getPerfil);

/**
 * @swagger
 * /arbitros/{id}/perfil:
 *   put:
 *     summary: Actualizar perfil del árbitro
 *     tags: [Arbitros]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               nombre:
 *                 type: string
 *               apellido:
 *                 type: string
 *               foto:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Perfil actualizado
 */
router.put('/:id/perfil', upload.single('foto'), arbitroController.updatePerfil);

/**
 * @swagger
 * /arbitros:
 *   post:
 *     summary: Crear nuevo árbitro
 *     tags: [Arbitros]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - apellido
 *               - email
 *               - numeroLicencia
 *             properties:
 *               nombre:
 *                 type: string
 *               apellido:
 *                 type: string
 *               email:
 *                 type: string
 *               numeroLicencia:
 *                 type: string
 *               especialidad:
 *                 type: string
 *               escalafon:
 *                 type: string
 *               foto:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: Árbitro creado exitosamente
 */
router.post('/', upload.single('foto'), arbitroController.create);

module.exports = router;