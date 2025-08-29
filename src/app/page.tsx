'use client';

import { useState } from 'react';
import {
  Users,
  Swords,
  Clock,
  Dumbbell,
  BarChart,
  User,
  Upload,
  Trophy,
  Activity,
} from 'lucide-react';

// Home Component (main page)
export default function Home() {
  const [activeView, setActiveView] = useState('competencias');
  console.log(process.env.NEXT_PUBLIC_TEST_VARIABLE);

  return (
    <div className="bg-gray-900 min-h-screen text-gray-100 font-sans p-4 sm:p-8">
      {/* Header and Navigation */}
      <header className="flex flex-col sm:flex-row justify-between items-center mb-8 pb-4 border-b border-gray-700">
        <h1 className="text-3xl sm:text-4xl font-bold text-indigo-400 mb-4 sm:mb-0">
          Gym App
        </h1>
        <nav className="flex items-center space-x-4">
          <button
            onClick={() => setActiveView('competencias')}
            className={`flex items-center px-4 py-2 rounded-lg transition-all duration-300 ${
              activeView === 'competencias'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
            }`}
          >
            <Swords className="w-5 h-5 mr-2" />
            Competencias
          </button>
          <button
            onClick={() => setActiveView('entrenamientos')}
            className={`flex items-center px-4 py-2 rounded-lg transition-all duration-300 ${
              activeView === 'entrenamientos'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-gray-800 hover:bg-gray-700 text-gray-300'
            }`}
          >
            <Dumbbell className="w-5 h-5 mr-2" />
            Entrenamientos
          </button>
        </nav>
      </header>

      <main>
        {activeView === 'competencias' ? <CompetenciasPage /> : <EntrenamientosPage />}
      </main>
    </div>
  );
}

// Competencias Page
function CompetenciasPage() {
  const [results, setResults] = useState([
    { id: 1, name: 'Juan Pérez', time: '12.34s', heat: 1, position: 1 },
    { id: 2, name: 'Ana Gómez', time: '13.12s', heat: 1, position: 2 },
    { id: 3, name: 'Pedro López', time: '12.98s', heat: 2, position: 1 },
    { id: 4, name: 'Laura Ruiz', time: '14.05s', heat: 2, position: 2 },
  ]);

  const handleManualTimeEntry = (id, newTime) => {
    setResults(results.map((r) => (r.id === id ? { ...r, time: newTime } : r)));
  };

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-semibold text-gray-200">Gestión de Competencias</h2>

      {/* Action Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Upload Participants */}
        <div className="bg-gray-800 rounded-xl p-6 shadow-lg flex flex-col items-center">
          <div className="bg-indigo-600 rounded-full p-4 mb-4">
            <Upload className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-medium mb-2 text-center">Subir Participantes</h3>
          <p className="text-gray-400 text-sm text-center mb-4">
            Sube la lista de competidores en formato CSV.
          </p>
          <button className="w-full bg-indigo-500 hover:bg-indigo-600 transition-colors duration-200 text-white font-bold py-2 px-4 rounded-lg">
            Subir CSV
          </button>
        </div>

        {/* Heat Config */}
        <div className="bg-gray-800 rounded-xl p-6 shadow-lg flex flex-col items-center">
          <div className="bg-indigo-600 rounded-full p-4 mb-4">
            <Clock className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-medium mb-2 text-center">Configurar Heats</h3>
          <p className="text-gray-400 text-sm text-center mb-4">
            Define los grupos y horarios de cada competencia.
          </p>
          <div className="flex flex-col items-center w-full">
            <div className="text-gray-300 mb-2">
              <span className="font-bold">Heats por hora:</span> 4
            </div>
            <div className="text-gray-300 mb-4">
              <span className="font-bold">Participantes por heat:</span> 5
            </div>
          </div>
          <button className="w-full bg-indigo-500 hover:bg-indigo-600 transition-colors duration-200 text-white font-bold py-2 px-4 rounded-lg">
            Ajustar Configuración
          </button>
        </div>

        {/* Live Results */}
        <div className="bg-gray-800 rounded-xl p-6 shadow-lg flex flex-col items-center">
          <div className="bg-indigo-600 rounded-full p-4 mb-4">
            <Activity className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-medium mb-2 text-center">Resultados en Vivo</h3>
          <p className="text-gray-400 text-sm text-center mb-4">
            Sigue el progreso de las competencias en tiempo real.
          </p>
          <div className="flex justify-center items-center w-full h-24 text-4xl text-indigo-400 font-extrabold bg-gray-700 rounded-lg">
            ¡HEAT 1 en curso!
          </div>
        </div>
      </div>

      {/* Results Table */}
      <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-medium text-gray-200 flex items-center">
            <Trophy className="w-5 h-5 mr-2 text-yellow-500" />
            Resultados de la Competencia
          </h3>
          <span className="text-gray-400 text-sm">Actualización en tiempo real</span>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto text-left">
            <thead>
              <tr className="border-b border-gray-700 text-gray-400 uppercase text-sm font-semibold">
                <th className="py-3 px-4">Posición</th>
                <th className="py-3 px-4">Participante</th>
                <th className="py-3 px-4">Tiempo Final</th>
                <th className="py-3 px-4">Heat</th>
                <th className="py-3 px-4">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {results.map((result) => (
                <tr
                  key={result.id}
                  className="border-b border-gray-700 last:border-b-0 hover:bg-gray-700 transition-colors duration-200"
                >
                  <td className="py-3 px-4 text-white font-medium">{result.position}</td>
                  <td className="py-3 px-4 text-white">{result.name}</td>
                  <td className="py-3 px-4 text-white">
                    <input
                      type="text"
                      value={result.time}
                      onChange={(e) => handleManualTimeEntry(result.id, e.target.value)}
                      className="bg-gray-700 text-white rounded-md px-2 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </td>
                  <td className="py-3 px-4 text-white">{result.heat}</td>
                  <td className="py-3 px-4">
                    <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-1 px-3 rounded-md text-sm">
                      Guardar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Entrenamientos Page
function EntrenamientosPage() {
  const users = [
    { id: 1, nickname: 'IronMan', exercises: 8, progress: 75, lastCheckup: '2024-03-15' },
    { id: 2, nickname: 'SuperWoman', exercises: 8, progress: 90, lastCheckup: '2024-04-20' },
  ];

  const userProgress = [
    { name: 'Sentadilla', value: 120 },
    { name: 'Press Banca', value: 95 },
    { name: 'Dominadas', value: 15 },
    { name: 'Peso Muerto', value: 150 },
    { name: 'Press Militar', value: 60 },
  ];

  return (
    <div className="space-y-8">
      <h2 className="text-2xl font-semibold text-gray-200">Seguimiento de Entrenamientos</h2>

      {/* User Profiles */}
      <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-medium text-gray-200 flex items-center">
            <Users className="w-5 h-5 mr-2 text-cyan-400" />
            Cuentas y Perfiles
          </h3>
          <button className="bg-cyan-600 hover:bg-cyan-700 transition-colors duration-200 text-white font-bold py-2 px-4 rounded-lg text-sm">
            Crear Nueva Cuenta
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <div
              key={user.id}
              className="bg-gray-900 rounded-xl p-4 flex flex-col items-center shadow-inner"
            >
              <div className="bg-gray-700 rounded-full p-3 mb-2">
                <User className="w-6 h-6 text-gray-300" />
              </div>
              <p className="text-lg font-bold text-cyan-400 mb-1">{user.nickname}</p>
              <p className="text-gray-400 text-sm mb-2">
                <span className="font-semibold">{user.exercises}</span> ejercicios trackeados
              </p>
              <div className="w-full bg-gray-700 rounded-full h-2.5 mb-2">
                <div
                  className="bg-cyan-500 h-2.5 rounded-full"
                  style={{ width: `${user.progress}%` }}
                ></div>
              </div>
              <p className="text-gray-400 text-xs">Última evaluación: {user.lastCheckup}</p>
              <button className="mt-4 w-full bg-cyan-500 hover:bg-cyan-600 transition-colors duration-200 text-white font-bold py-2 rounded-lg text-sm">
                Ver Perfil
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Progress Visualization */}
      <div className="bg-gray-800 rounded-xl p-6 shadow-lg">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-medium text-gray-200 flex items-center">
            <BarChart className="w-5 h-5 mr-2 text-lime-400" />
            Evaluación de Progreso
          </h3>
          <span className="text-gray-400 text-sm">Gráfico de Fuerza (Ejemplo)</span>
        </div>
        <div className="relative w-full aspect-video p-4 bg-gray-900 rounded-lg">
          <div className="w-full h-full flex items-end">
            {userProgress.map((item, index) => (
              <div
                key={index}
                className="flex-1 flex flex-col items-center mx-1 sm:mx-2 group"
              >
                <div
                  className="w-4 sm:w-6 bg-lime-500 rounded-t-lg transition-all duration-300 hover:bg-lime-400"
                  style={{ height: `${item.value / 2}%` }}
                ></div>
                <span className="mt-2 text-xs sm:text-sm text-gray-400 text-center group-hover:text-white transition-colors duration-200">
                  {item.name}
                </span>
                <span className="text-xs text-gray-500 group-hover:text-gray-300 transition-colors duration-200">
                  {item.value} kg
                </span>
              </div>
            ))}
          </div>
          <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-between p-4 pointer-events-none">
            <div className="w-full h-px bg-gray-700"></div>
            <div className="w-full h-px bg-gray-700"></div>
            <div className="w-full h-px bg-gray-700"></div>
            <div className="w-full h-px bg-gray-700"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
