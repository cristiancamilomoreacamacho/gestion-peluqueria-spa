'use client';
import React from 'react';
import Link from 'next/link';

export default function EstilistasPage() {
  const equipo = [
    { nombre: 'Ana García', cargo: 'Estilista Pro', status: 'Disponible' },
    { nombre: 'Andrés Barbero', cargo: 'Barbero', status: 'En cita' }
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-slate-900 text-white p-6">
        <div className="flex items-center gap-3 mb-10"><span className="text-xl">✂️</span><h1 className="text-xl font-bold">Peluquería Spa</h1></div>
        <nav className="space-y-2">
          <Link href="/" className="block py-3 px-4 rounded-lg text-slate-400 hover:bg-slate-800">🏠 Dashboard</Link>
          <Link href="/clientes" className="block py-3 px-4 rounded-lg text-slate-400 hover:bg-slate-800">👤 Clientes</Link>
          <Link href="/citas" className="block py-3 px-4 rounded-lg text-slate-400 hover:bg-slate-800">📅 Citas</Link>
          <Link href="/estilistas" className="block py-3 px-4 rounded-lg bg-blue-600 text-white font-bold">✂️ Estilistas</Link>
        </nav>
      </aside>

      <main className="flex-1 p-10">
        <h2 className="text-3xl font-bold text-slate-800 mb-6">Nuestro Equipo</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {equipo.map((st, i) => (
            <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <h3 className="text-lg font-bold">{st.nombre}</h3>
              <p className="text-slate-500 mb-4">{st.cargo}</p>
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${st.status === 'Disponible' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>{st.status}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}