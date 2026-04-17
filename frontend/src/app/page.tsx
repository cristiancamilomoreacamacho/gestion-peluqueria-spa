'use client';
import React from 'react';
import Link from 'next/link';

export default function Dashboard() {
  return (
    <div className="flex h-screen bg-gray-50">
      {/* BARRA LATERAL (MENU) */}
      <aside className="w-64 bg-slate-900 text-white p-6 shadow-xl">
        <div className="flex items-center gap-3 mb-10">
          <div className="bg-white p-2 rounded-lg">
            <span className="text-xl">✂️</span>
          </div>
          <h1 className="text-xl font-bold tracking-tight">Peluquería Spa</h1>
        </div>
        
        <nav className="space-y-2">
          <Link href="/" className="flex items-center gap-3 py-3 px-4 rounded-lg bg-blue-600 text-white shadow-lg transition-all">
            <span>🏠</span> Dashboard
          </Link>
          
          <Link href="/clientes" className="flex items-center gap-3 py-3 px-4 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-all">
            <span>👤</span> Clientes
          </Link>
          
          <Link href="/citas" className="flex items-center gap-3 py-3 px-4 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-all">
            <span>📅</span> Citas
          </Link>
          
          <Link href="/estilistas" className="flex items-center gap-3 py-3 px-4 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white transition-all">
            <span>✂️</span> Estilistas
          </Link>
        </nav>
      </aside>

      {/* CONTENIDO PRINCIPAL */}
      <main className="flex-1 p-8 overflow-y-auto">
        {/* CABECERA CON NOMBRE PERSONALIZADO */}
        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-slate-800">Panel de Control</h2>
            <p className="text-slate-500">Resumen general de tu negocio</p>
          </div>
          
          <div className="flex items-center gap-4 bg-white px-5 py-2.5 rounded-2xl shadow-sm border border-slate-100">
            <div className="text-right">
              <p className="text-xs text-slate-400 font-medium">SESIÓN ACTIVA</p>
              <p className="text-sm font-bold text-slate-700">Bienvenido, <span className="text-blue-600">Cristian</span></p>
            </div>
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">
              C
            </div>
          </div>
        </header>

        {/* TARJETAS DE INDICADORES */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-white text-xl shadow-blue-200 shadow-lg">📅</div>
              <div>
                <p className="text-sm font-medium text-slate-500">Citas Hoy</p>
                <h3 className="text-2xl font-black text-slate-800">12</h3>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-white text-xl shadow-emerald-200 shadow-lg">👤</div>
              <div>
                <p className="text-sm font-medium text-slate-500">Clientes Nuevos</p>
                <h3 className="text-2xl font-black text-slate-800">4</h3>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center text-white text-xl shadow-purple-200 shadow-lg">✂️</div>
              <div>
                <p className="text-sm font-medium text-slate-500">Estilistas</p>
                <h3 className="text-2xl font-black text-slate-800">6</h3>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center text-white text-xl shadow-amber-200 shadow-lg">💰</div>
              <div>
                <p className="text-sm font-medium text-slate-500">Ganancias</p>
                <h3 className="text-2xl font-black text-slate-800">$450.000</h3>
              </div>
            </div>
          </div>
        </div>

        {/* TABLA O LISTA DE CITAS */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex justify-between items-center">
            <h3 className="font-bold text-slate-800">Próximas Citas</h3>
            <button className="text-blue-600 text-sm font-bold hover:underline">Ver todas</button>
          </div>
          <div className="p-10 text-center">
            <div className="text-4xl mb-4">✨</div>
            <p className="text-slate-500 font-medium">¡Todo listo por ahora!</p>
            <p className="text-slate-400 text-sm">Aquí verás las citas programadas para hoy.</p>
          </div>
        </div>
      </main>
    </div>
  );
}