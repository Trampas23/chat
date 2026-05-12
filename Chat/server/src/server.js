const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

const DATA_FILE = path.join(__dirname, 'tutorias.json');

// Crear archivo si no existe
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, JSON.stringify([]));
}

// Obtener todas las tutorías
app.get('/api/tutorias', (req, res) => {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    const tutorias = JSON.parse(data);
    res.json(tutorias);
  } catch (error) {
    res.status(500).json({ error: 'Error al leer las tutorías' });
  }
});

// Obtener una tutoría por ID
app.get('/api/tutorias/:id', (req, res) => {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    const tutorias = JSON.parse(data);
    const tutoria = tutorias.find(t => t.id === req.params.id);
    
    if (!tutoria) {
      return res.status(404).json({ error: 'Tutoría no encontrada' });
    }
    
    res.json(tutoria);
  } catch (error) {
    res.status(500).json({ error: 'Error al buscar la tutoría' });
  }
});

// Crear nueva tutoría
app.post('/api/tutorias', (req, res) => {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    const tutorias = JSON.parse(data);
    
    const nuevaTutoria = {
      id: Date.now().toString(36) + Math.random().toString(36).substr(2),
      ...req.body,
      fechaRegistro: new Date().toISOString()
    };
    
    tutorias.push(nuevaTutoria);
    fs.writeFileSync(DATA_FILE, JSON.stringify(tutorias, null, 2));
    
    res.status(201).json(nuevaTutoria);
  } catch (error) {
    res.status(500).json({ error: 'Error al crear la tutoría' });
  }
});

// Actualizar tutoría
app.put('/api/tutorias/:id', (req, res) => {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    let tutorias = JSON.parse(data);
    
    const index = tutorias.findIndex(t => t.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Tutoría no encontrada' });
    }
    
    tutorias[index] = { ...tutorias[index], ...req.body };
    fs.writeFileSync(DATA_FILE, JSON.stringify(tutorias, null, 2));
    
    res.json(tutorias[index]);
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar la tutoría' });
  }
});

// Eliminar tutoría
app.delete('/api/tutorias/:id', (req, res) => {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    let tutorias = JSON.parse(data);
    
    const index = tutorias.findIndex(t => t.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Tutoría no encontrada' });
    }
    
    tutorias.splice(index, 1);
    fs.writeFileSync(DATA_FILE, JSON.stringify(tutorias, null, 2));
    
    res.json({ mensaje: 'Tutoría eliminada correctamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar la tutoría' });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`📁 Datos guardados en: ${DATA_FILE}`);
});