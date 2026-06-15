const express = require('express');
const mongoose = require('mongoose');
const app = express();
const port = 3000;

app.use(express.json());

// ============================
// CONEXIÓN A MONGODB
// ============================
// Cambia la URL si usas MongoDB Atlas en la nube
mongoose.connect('mongodb://localhost:27017/miscontactos')
    .then(() => console.log('✅ Conectado a MongoDB'))
    .catch(err => console.error('❌ Error al conectar a MongoDB:', err));

// ============================
// MODELO DE DATOS
// ============================
const contactoSchema = new mongoose.Schema({
    nombre: String,
    apellido: String,
    telefono: String,
    correo: String,
    categoria: String
});

const Contacto = mongoose.model('Contacto', contactoSchema);

// ============================
// GET /contactos → obtener todos
// ============================
app.get('/contactos', async (req, res) => {
    try {
        const contactos = await Contacto.find(); // Busca todos en la BD
        res.json(contactos);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener los contactos' });
    }
});

// ============================
// GET /contactos/:id → obtener uno
// ============================
app.get('/contactos/:id', async (req, res) => {
    try {
        const contacto = await Contacto.findById(req.params.id); // Busca por ID
        if (!contacto) {
            return res.status(404).json({ error: 'Contacto no encontrado' });
        }
        res.json(contacto);
    } catch (error) {
        res.status(400).json({ error: 'ID no válido o error de base de datos' });
    }
});

// ============================
// POST /contactos → crear
// ============================
app.post('/contactos', async (req, res) => {
    try {
        const nuevoContacto = new Contacto({
            nombre: req.body.nombre,
            apellido: req.body.apellido,
            telefono: req.body.telefono,
            correo: req.body.correo,
            categoria: req.body.categoria
        });

        const guardado = await nuevoContacto.save(); // Guarda en la BD
        res.status(201).json(guardado);
    } catch (error) {
        res.status(500).json({ error: 'Error al guardar el contacto' });
    }
});

// ============================
// PUT /contactos/:id → actualizar
// ============================
app.put('/contactos/:id', async (req, res) => {
    try {
        // Busca por ID y lo actualiza con los datos del body. { new: true } devuelve el dato actualizado.
        const actualizado = await Contacto.findByIdAndUpdate(req.params.id, req.body, { new: true });
        
        if (!actualizado) {
            return res.status(404).json({ error: 'Contacto no encontrado' });
        }
        res.json(actualizado);
    } catch (error) {
        res.status(400).json({ error: 'ID no válido o error al actualizar' });
    }
});

// ============================
// DELETE /contactos/:id → eliminar
// ============================
app.delete('/contactos/:id', async (req, res) => {
    try {
        const eliminado = await Contacto.findByIdAndDelete(req.params.id); // Busca por ID y elimina
        
        if (!eliminado) {
            return res.status(404).json({ error: 'Contacto no encontrado' });
        }
        res.json(eliminado);
    } catch (error) {
        res.status(400).json({ error: 'ID no válido o error al eliminar' });
    }
});

// Iniciar servidor
app.listen(port, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
});