class MockSpringBootService {
  constructor() {
    console.log("⚙️ Usando versión simulada de Spring Boot API");
  }

  async obtenerArbitros() {
    return [
      { id: 1, nombre: "Juan Pérez", categoria: "A" },
      { id: 2, nombre: "María Gómez", categoria: "B" }
    ];
  }

  async obtenerArbitroPorId(id) {
    return { id, nombre: "Árbitro de prueba", categoria: "A" };
  }

  async crearArbitro(arbitroData) {
    console.log("🧾 Árbitro creado:", arbitroData);
    return { success: true, arbitro: arbitroData };
  }

  async actualizarArbitro(id, arbitroData) {
    console.log(`✏️ Árbitro ${id} actualizado`);
    return { success: true, arbitro: { id, ...arbitroData } };
  }

  async obtenerAsignacionesArbitro(arbitroId) {
    return [
      { id: 1, partido: "CABA vs DIM", estado: "pendiente", arbitroId },
      { id: 2, partido: "Nacional vs Junior", estado: "aceptada", arbitroId }
    ];
  }

  async aceptarAsignacion(asignacionId, comentarios) {
    return { success: true, asignacionId, comentarios };
  }

  async rechazarAsignacion(asignacionId, motivo) {
    return { success: true, asignacionId, motivo };
  }

  async obtenerLiquidacionesArbitro(arbitroId) {
    return [
      { id: 1, arbitroId, monto: 500000, estado: "pagada" },
      { id: 2, arbitroId, monto: 300000, estado: "pendiente" }
    ];
  }
}

module.exports = new MockSpringBootService();
