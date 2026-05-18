import React from 'react';
import { Check, Flame, Trophy, Award } from 'lucide-react';

export default function Dashboard({ habits, toggleHabit, streak }) {
  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h2>Mis Hábitos de Hoy</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#27272a', padding: '0.5rem 1rem', borderRadius: '20px' }}>
          <Flame color="#ef4444" fill="#ef4444" size={20} />
          <span style={{ fontWeight: 'bold' }}>Racha: {streak} días</span>
        </div>
      </div>

      <div style={{ marginBottom: '1.5rem' }}>
        {habits.map((habit) => (
          <div key={habit.id} className="habit-item">
            <div className="habit-info">
              <div 
                className={`checkbox-custom ${habit.completed ? 'checked' : ''}`}
                onClick={() => toggleHabit(habit.id)}
              >
                {habit.completed && <Check size={16} color="white" />}
              </div>
              <div>
                <span style={{ textDecoration: habit.completed ? 'line-through' : 'none', color: habit.completed ? 'var(--text-secondary)' : 'white', fontWeight: '500' }}>
                  {habit.name}
                </span>
                <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  Meta: {habit.target}
                </span>
              </div>
            </div>
            <span style={{ fontSize: '1.5rem' }}>{habit.icon}</span>
          </div>
        ))}
      </div>

      <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <Award color="var(--accent)" />
        <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
          Completa todos tus hábitos de hoy para asegurar tu racha de mañana.
        </span>
      </div>
    </div>
  );
}