const springBootService = require('../services/springboot.service');

class ArbitroController {
  /**
   * Obtener dashboard del árbitro
   */
  async getDashboard(req, res, next) {
    try {
      const { id } = req.params;
      
      // Obtener datos del árbitro
      const arbitro = await springBootService.obtenerArbitroPorId(id);
      
      // Obtener asignaciones
      const asignaciones = await springBootService.obtenerAsignacionesArbitro(id);
      
      // Obtener liquidaciones
      const liquidaciones = await springBootService.obtenerLiquidacionesArbitro(id);
      
      // Calcular estadísticas
      const dashboard = {
        arbitro: arbitro,
        asignaciones: {
          total: asignaciones.length,
          pendientes: asignaciones.filter(a => a.estado === 'PENDIENTE').length,
          aceptadas: asignaciones.filter(a => a.estado === 'ACEPTADA').length,
          completadas: asignaciones.filter(a => a.estado === 'COMPLETADA').length
        },
        liquidaciones: {
          total: liquidaciones.length,
          pendientes: liquidaciones.filter(l => l.estado === 'PENDIENTE').length,
          pagadas: liquidaciones.filter(l => l.estado === 'PAGADA').length,
          montoTotal: liquidaciones
            .filter(l => l.estado === 'PAGADA')
            .reduce((sum, l) => sum + l.monto, 0)
        },
        proximasAsignaciones: asignaciones
          .filter(a => a.estado === 'ACEPTADA')
          .sort((a, b) => new Date(a.partido.fechaPartido) - new Date(b.partido.fechaPartido))
          .slice(0, 5)
      };
      
      res.json({
        success: true,
        data: dashboard
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtener perfil del árbitro
   */
  async getPerfil(req, res, next) {
    try {
      const { id } = req.params;
      const arbitro = await springBootService.obtenerArbitroPorId(id);
      
      res.json({
        success: true,
        data: arbitro
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Actualizar perfil del árbitro
   */
  async updatePerfil(req, res, next) {
    try {
      const { id } = req.params;
      const arbitroData = req.body;
      
      // Si hay imagen, agregar URL de S3
      if (req.file) {
        arbitroData.fotoUrl = req.file.location;
      }
      
      const arbitroActualizado = await springBootService.actualizarArbitro(id, arbitroData);
      
      res.json({
        success: true,
        message: 'Perfil actualizado exitosamente',
        data: arbitroActualizado
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Obtener todos los árbitros
   */
  async getAll(req, res, next) {
    try {
      const arbitros = await springBootService.obtenerArbitros();
      
      res.json({
        success: true,
        count: arbitros.length,
        data: arbitros
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Crear árbitro
   */
  async create(req, res, next) {
    try {
      const arbitroData = req.body;
      
      // Si hay imagen, agregar URL de S3
      if (req.file) {
        arbitroData.fotoUrl = req.file.location;
      }
      
      const nuevoArbitro = await springBootService.crearArbitro(arbitroData);
      
      res.status(201).json({
        success: true,
        message: 'Árbitro creado exitosamente',
        data: nuevoArbitro
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = new ArbitroController();