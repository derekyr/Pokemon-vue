import { reactive } from "vue";

export const zonasStore = reactive({
  zonas: [
    { id: 1, nombre: "Bosque Verdoso", desbloqueado: true },
    { id: 2, nombre: "Cueva Ígnea", desbloqueado: false },
    { id: 3, nombre: "Costa Tormentosa", desbloqueado: false },
  ],
  desbloquearSiguiente(id) {
    const index = this.zonas.findIndex((z) => z.id == id);
    if (index + 1 < this.zonas.length) {
      this.zonas[index + 1].desbloqueado = true;
    }
  },
});
