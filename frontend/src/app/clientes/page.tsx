'use client';
import React, { useState } from 'react';
import Link from 'next/link';

export default function ClientesPage() {
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');

  const manejarRegistro = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`¡Éxito! Cliente ${nombre} registrado.`);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Menu Lateral Reutilizado */}
      <aside className="w-64 bg-slate-900 text-white p-6 shadow-xl">
        <div className="flex items-center gap-3 mb-10"><span className="text-xl">✂️</span><h1 className="text-xl font-bold">Peluquería Spa</h1></div>
        <nav className="space-y-2">
          <Link href="/" className="block py-3 px-4 rounded-lg text-slate-400 hover:bg-slate-800">🏠 Dashboard</Link>
          <Link href="/clientes" className="block py-3 px-4 rounded-lg bg-blue-600 text-white font-bold">👤 Clientes</Link>
          <Link href="/citas" className="block py-3 px-4 rounded-lg text-slate-400 hover:bg-slate-800">📅 Citas</Link>
          <Link href="/estilistas" className="block py-3 px-4 rounded-lg text-slate-400 hover:bg-slate-800">✂️ Estilistas</Link>
        </nav>
      </aside>

      <main className="flex-1 p-10">
        <h2 className="text-3xl font-bold text-slate-800 mb-6">Nuevo Cliente</h2>
        <div className="bg-white p-8 rounded-2xl shadow-sm border max-w-lg">
          <form onSubmit={manejarRegistro} className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-slate-600 mb-2">Nombre Completo</label>
              <input type="text" className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500" placeholder="Ej. Juan Pérez" onChange={(e) => setNombre(e.target.value)} required />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-600 mb-2">Teléfono</label>
              <input type="tel" className="w-full p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500" placeholder="Ej. 3001234567" onChange={(e) => setTelefono(e.target.value)} required />
            </div>
            <button className="w-full bg-blue-600 text-white py-3.5 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-100">Registrar Cliente</button>
          </form>
        </div>
      </main>
    </div>
  );
}