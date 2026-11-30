const mongoose = require('mongoose');

// Modelo de Habitación (utilizado por el repositorio de MongoDB).
// Las reglas de negocio se validan en services/habitacionService.js
// para que apliquen igual con cualquier proveedor de persistencia.
const habitacionSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true, trim: true },
    plazasDisponibles: { type: Number, required: true, min: 0 },
    fechaAlta: { type: String, required: true }, // ISO8601 (YYYY-MM-DD)
  },
  {
    versionKey: false,
    toJSON: {
      transform: (doc, ret) => {
        ret.id = ret._id.toString();
        delete ret._id;
        return { id: ret.id, nombre: ret.nombre, plazasDisponibles: ret.plazasDisponibles, fechaAlta: ret.fechaAlta };
      },
    },
  }
);

module.exports = mongoose.models.Habitacion || mongoose.model('Habitacion', habitacionSchema, 'habitaciones');
