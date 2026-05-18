import React from 'react';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, LineElement, PointElement } from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';
import { Download } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, PointElement, LineElement, Title, Tooltip, Legend);

export default function Analytics({ habits }) {
  // Datos simulados para el progreso semanal del gráfico de líneas
  const weeklyData = {
    labels: ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'],
    datasets: [
      {
        label: 'Hábitos Completados',
        data: [2, 3, 2, 3, 1, 2, habits.filter(h => h.completed).length],
        borderColor: '#6366f1',
        backgroundColor: 'rgba(99, 102, 241, 0.2)',
        tension: 0.3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { position: 'top', labels: { color: '#ffffff' } }
    },
    scales: {
      y: { ticks: { color: '#a1a1aa' }, grid: { color: '#2e2e33' } },
      x: { ticks: { color: '#a1a1aa' }, grid: { color: '#2e2e33' } }
    }
  };

  // Función para exportar datos en formato CSV
  const exportToCSV = () => {
    const headers = ['ID,Nombre,Meta,Completado_Hoy\n'];
    const rows = habits.map(h => `${h.id},"${h.name}","${h.target}",${h.completed ? 'Sí' : 'No'}`).join('\n');
    const blob = new Blob([headers + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `progreso_habitos.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="card">
      <h2>Estadísticas de Progreso</h2>
      <div style={{ height: '220px', marginBottom: '1.5rem' }}>
        <Line data={weeklyData} options={options} />
      </div>
      
      <button className="btn-export" onClick={exportToCSV} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: '100%', justifyContent: 'center' }}>
        <Download size={16} /> Exportar Datos a CSV
      </button>
    </div>
  );
}