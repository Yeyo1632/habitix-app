import React, { useState, useEffect } from 'react';
import './App.css';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import Analytics from './components/Analytics';
import { LogOut, CheckSquare } from 'lucide-react';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [streak, setStreak] = useState(5);

  // Estado de hábitos obtenido desde el backend
  const [habits, setHabits] = useState([]);

  // Obtener hábitos desde el backend al cargar la app
  useEffect(() => {
    fetch('http://localhost:5000/api/habits')
      .then((res) => res.json())
      .then((data) => setHabits(data))
      .catch((err) => console.error('Error al obtener hábitos:', err));
  }, []);

  // Cambiar estado de hábito
  const handleToggleHabit = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/habits/${id}`, {
        method: 'PUT',
      });

      // Actualizar estado local después del cambio
      setHabits((prevHabits) =>
        prevHabits.map((habit) => {
          if (habit.id === id) {
            const updatedStatus = !habit.completed;

            // Actualizar racha
            const completedCount = prevHabits.filter(
              (h) => h.completed
            ).length;

            if (
              updatedStatus &&
              completedCount === prevHabits.length - 1
            ) {
              setStreak((prev) => prev + 1);
            }

            if (
              !updatedStatus &&
              completedCount === prevHabits.length
            ) {
              setStreak((prev) => prev - 1);
            }

            return {
              ...habit,
              completed: updatedStatus,
            };
          }

          return habit;
        })
      );
    } catch (error) {
      console.error('Error al actualizar hábito:', error);
    }
  };

  // Pantalla de login
  if (!isAuthenticated) {
    return (
      <div className="app-container">
        <header className="header">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <CheckSquare color="#6366f1" />
            <h1 style={{ fontSize: '1.25rem', margin: 0 }}>
              HabitiX
            </h1>
          </div>
        </header>

        <Login onLogin={() => setIsAuthenticated(true)} />
      </div>
    );
  }

  // Dashboard principal
  return (
    <div className="app-container">
      <header className="header">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <CheckSquare color="#6366f1" />
          <h1 style={{ fontSize: '1.25rem', margin: 0 }}>
            HabitiX
          </h1>
        </div>

        <button
          onClick={() => setIsAuthenticated(false)}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--text-secondary)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
            cursor: 'pointer',
          }}
        >
          <LogOut size={18} />
          Salir
        </button>
      </header>

      <main className="main-content">
        <Dashboard
          habits={habits}
          toggleHabit={handleToggleHabit}
          streak={streak}
        />

        <Analytics habits={habits} />
      </main>
    </div>
  );
}