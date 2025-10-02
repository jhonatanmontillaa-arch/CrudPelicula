const mongoose = require('mongoose');

const PeliculaSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    año: { type: Number, required: true },
    tipo: { type: String, required: true, unique: true }
});

module.exports = mongoose.model('Pelicula', PeliculaSchema);
