const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors());
app.use(express.json());

// Base de datos temporal en memoria
let habits = [
  {
    id: 1,
    name: 'Tomar Agua (2L)',
    target: '8 vasos al día',
    completed: false,
    icon: '💧'
  },
  {
    id: 2,
    name: 'Dormir 8 Horas',
    target: 'Descanso nocturno diario',
    completed: true,
    icon: '😴'
  }
];

// Ruta principal
app.get('/', (req, res) => {
  res.json({
    message: 'Servidor HabitiX funcionando 🚀'
  });
});

// Obtener hábitos
app.get('/api/habits', (req, res) => {
  res.json(habits);
});

// Agregar hábito
app.post('/api/habits', (req, res) => {
  const { name, target, icon } = req.body;

  const newHabit = {
    id: Date.now(),
    name,
    target,
    completed: false,
    icon
  };

  habits.push(newHabit);

  res.status(201).json(newHabit);
});

// Actualizar hábito
app.put('/api/habits/:id', (req, res) => {
  const id = Number(req.params.id);

  habits = habits.map(habit => {
    if (habit.id === id) {
      return {
        ...habit,
        completed: !habit.completed
      };
    }

    return habit;
  });

  res.json({
    message: 'Hábito actualizado'
  });
});

// Eliminar hábito
app.delete('/api/habits/:id', (req, res) => {
  const id = Number(req.params.id);

  habits = habits.filter(habit => habit.id !== id);

  res.json({
    message: 'Hábito eliminado'
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});