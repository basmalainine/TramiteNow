"use client";
import { useState } from "react";
import PerfilForm from "@/components/PerfilForm";
import AiConsultantButton from "@/components/AiConsultantButton";

export default function SandboxContainer({ usuarioInicial }) {
  const [user, setUser] = useState(usuarioInicial);
  const [rutaLegal, setRutaLegal] = useState(null); // Estado para el Dashboard de Ruta
  const [subiendo, setSubiendo] = useState(false);

  // Función para simular subida a la carpeta /uploads
  const handleUploadSimulado = async (e) => {
    setSubiendo(true);
    const file = e.target.files[0];
    if (!file) return;

    // Simulación de delay de red
    setTimeout(() => {
      const nuevoDoc = { id: Date.now(), nombre: file.name };
      setUser({ ...user, documentos: [...user.documentos, nuevoDoc] });
      setSubiendo(false);
      alert(`Archivo ${file.name} guardado en /uploads (simulado)`);
    }, 1500);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* PANEL LATERAL DE CONTROL (Omitido por brevedad, se mantiene igual) */}
      
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        
        {/* MÓVIL 1: PERFIL */}
        <MobileFrame title="Datos">
          <div className="p-4 bg-white h-full overflow-y-auto text-black">
            <PerfilForm usuario={user} />
          </div>
        </MobileFrame>

        {/* MÓVIL 2: DOCUMENTOS + SUBIDA */}
        <MobileFrame title="Uploads">
          <div className="p-4 bg-slate-50 h-full flex flex-col">
            <h3 className="text-[#003366] font-bold mb-4">Mis Documentos</h3>
            
            {/* Input de Subida Estilo TramiteNow */}
            <label className="mb-4 flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-blue-300 rounded-2xl cursor-pointer bg-blue-50 hover:bg-blue-100 transition-colors">
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <span className="text-2xl mb-2">{subiendo ? "⏳" : "📤"}</span>
                <p className="text-xs text-blue-800 font-semibold">Subir a /uploads</p>
              </div>
              <input type="file" className="hidden" onChange={handleUploadSimulado} disabled={subiendo} />
            </label>

            <div className="flex-1 overflow-y-auto space-y-2">
              {user.documentos.map(d => (
                <div key={d.id} className="p-3 bg-white border border-gray-200 rounded-xl text-black text-xs flex justify-between items-center shadow-sm">
                  <span>📄 {d.nombre}</span>
                  <span className="text-green-500 text-[10px] font-bold uppercase">Listo</span>
                </div>
              ))}
            </div>
          </div>
        </MobileFrame>

        {/* MÓVIL 3: IA + DASHBOARD DE RUTA */}
        <MobileFrame title="Ruta Legal">
          <div className="p-4 bg-[#003366] h-full overflow-y-auto">
            {/* Botón que ahora también actualiza la "Ruta Legal" */}
            <AiConsultantButton 
              usuario={user} 
              onResponse={(data) => setRutaLegal(data)} // La IA devuelve el JSON
            />

            {/* DASHBOARD DE RUTA (Visualización de los pasos) */}
            {rutaLegal && (
              <div className="mt-6 space-y-4 animate-in fade-in slide-in-from-bottom-4">
                <div className="flex justify-between items-end mb-2">
                  <h4 className="text-[#F97316] font-bold text-sm">Tu Camino al Éxito</h4>
                  <span className="text-white text-xs">{rutaLegal.progreso}%</span>
                </div>
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <div className="bg-[#F97316] h-full transition-all duration-1000" style={{ width: `${rutaLegal.progreso}%` }}></div>
                </div>

                <div className="space-y-3 mt-4">
                  {rutaLegal.pasos.map((paso) => (
                    <div key={paso.id} className={`p-3 rounded-xl border ${paso.completado ? 'bg-green-500/20 border-green-500/50' : 'bg-white/5 border-white/10'}`}>
                      <div className="flex gap-3">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${paso.completado ? 'bg-green-500' : 'bg-white/20'}`}>
                          {paso.completado ? "✓" : paso.id}
                        </div>
                        <div>
                          <p className="text-white text-xs font-bold">{paso.titulo}</p>
                          <p className="text-blue-100/60 text-[10px] mt-1">{paso.descripcion}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </MobileFrame>

      </div>
    </div>
  );
}

function MobileFrame({ children, title }) {
    return (
      <div className="flex flex-col items-center">
        <span className="text-slate-400 text-[10px] font-mono mb-2 uppercase tracking-widest">{title}</span>
        <div className="w-[300px] h-[550px] border-[8px] border-slate-800 rounded-[2.5rem] shadow-2xl overflow-hidden bg-black relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-5 bg-slate-800 rounded-b-xl z-20"></div>
          <div className="h-full pt-4">{children}</div>
        </div>
      </div>
    );
}