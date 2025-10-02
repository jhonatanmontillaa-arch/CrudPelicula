const Pelicula = require('../models/pelicula');

// Crear pelicula
exports.crearPelicula = (req, res) => {
    const pelicula = new Pelicula(req.body);
    pelicula.save()
    .then(data => res.status(201).json(data))
    .catch(err => res.status(400).json({ error: err.message }));
};

// Listar peliculas
exports.obtenerPeliculas = (req, res) => {
    Pelicula.find()
    .then(data => res.json(data))
    .catch(err => res.status(500).json({ error: err.message }));
};

// Obtener pelicula por ID
exports.obtenerPelicula = (req, res) => {
    Pelicula.findById(req.params.id)
    .then(data => data ? res.json(data) : res.status(404).json({ error: "No encontrada" }))
    .catch(err => res.status(500).json({ error: err.message }));
};

// Actualizar pelicula
exports.actualizarPelicula = (req, res) => {
    Pelicula.findByIdAndUpdate(req.params.id, req.body, { new: true })
    .then(data => data ? res.json(data) : res.status(404).json({ error: "No encontrada" }))
    .catch(err => res.status(400).json({ error: err.message }));
};

// Eliminar pelicula
exports.eliminarPelicula = (req, res) => {
    Pelicula.findByIdAndDelete(req.params.id)
    .then(data => data ? res.json({ mensaje: "Eliminada con éxito" }) : res.status(404).json({ error: "No encontrada" }))
    .catch(err => res.status(500).json({ error: err.message }));
};
