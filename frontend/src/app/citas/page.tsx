'use client';
import React, { useState } from 'react';
import Link from 'next/link';

export default function CitasPage() {
  const [paso, setPaso] = useState(1);

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-slate-900 text-white p-6 shadow-xl">
        <div className="flex items-center gap-3 mb-10"><span className="text-xl">✂️</span><h1 className="text-xl font-bold">Peluquería Spa</h1></div>
        <nav className="space-y-2">
          <Link href="/" className="block py-3 px-4 rounded-lg text-slate-400 hover:bg-slate-800">🏠 Dashboard</Link>
          <Link href="/clientes" className="block py-3 px-4 rounded-lg text-slate-400 hover:bg-slate-800">👤 Clientes</Link>
          <Link href="/citas" className="block py-3 px-4 rounded-lg bg-blue-600 text-white font-bold">📅 Citas</Link>
          <Link href="/estilistas" className="block py-3 px-4 rounded-lg text-slate-400 hover:bg-slate-800">✂️ Estilistas</Link>
        </nav>
      </aside>

      <main className="flex-1 p-10">
        <h2 className="text-3xl font-bold text-slate-800 mb-6">Agendar Cita</h2>
        <div className="max-w-md bg-white p-8 rounded-2xl shadow-sm border">
          {paso === 1 ? (
            <div className="space-y-4">
              <h3 className="font-bold">¿Ya eres cliente?</h3>
              <input type="tel" placeholder="Tu número registrado" className="w-full p-3 border rounded-xl outline-none" />
              <button onClick={() => setPaso(2)} className="w-full bg-slate-800 text-white py-3 rounded-xl font-bold transition hover:bg-black">Validar Datos</button>
            </div>
          ) : (
            <div className="space-y-4">
              <h3 className="font-bold">Elige tu horario</h3>
              <input type="datetime-local" className="w-full p-3 border rounded-xl outline-none" />
              <button onClick={() => { alert("Cita agendada"); setPaso(1); }} className="w-full bg-emerald-500 text-white py-3 rounded-xl font-bold shadow-lg shadow-emerald-50">Confirmar Cita</button>
              <button onClick={() => setPaso(1)} className="w-full text-slate-400 text-sm">Volver</button>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}