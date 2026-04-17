import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Peluquería Premium | Sistema de Gestión",
  description: "Panel de administración moderna",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className="h-full bg-gray-50">
      <body className={`${geist.className} h-full antialiased text-slate-900`}>
        <main className="min-h-screen flex flex-col">{children}</main>
      </body>
    </html>
  );
}