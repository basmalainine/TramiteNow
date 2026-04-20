// app/dev-sandbox/page.js
import prisma from "@/lib/prisma";
import SandboxContainer from "@/components/SandboxContainer";

export default async function DevSandboxPage() {
  // Carga inicial de un usuario de prueba desde Prisma
  const usuarioInicial = await prisma.user.findFirst({
    include: { documentos: true }
  }) || {
    id: "temp-id",
    nombre: "Usuario de Prueba",
    nacionalidad: "Argentina",
    dni: "12345678X",
    documentos: []
  };

  return (
    <div className="min-h-screen bg-slate-900 p-6">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <span className="bg-[#F97316] p-1 rounded">🏗️</span> 
          TramiteNow Dev Sandbox <span className="text-xs font-mono text-slate-400">v1.0</span>
        </h1>
      </header>

      {/* Pasamos los datos iniciales al contenedor interactivo */}
      <SandboxContainer usuarioInicial={usuarioInicial} />
    </div>
  );
}