"use client";

import { useState } from "react";
import { upsertUserAction, ejecutarAnalisisIA } from "@/acciones/ai";

export default function PaginaPruebas() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [usuario, setUsuario] = useState(null);
  const [resultadoIA, setResultadoIA] = useState(null);

  const manejarUsuario = async () => {
    setLoading(true);
    try {
      const res = await upsertUserAction({ 
        email: "test@tramitenow.com", 
        nombre: "Usuario de Prueba" 
      });
      setUsuario(res);
      setStep(2);
    } catch (error) {
      console.error(error);
      alert("Error al conectar con la base de datos. Revisa Prisma y Docker.");
    } finally {
      setLoading(false);
    }
  };

  const procesarTramite = async (e) => {
    e.preventDefault();
    setStep(3); // Pantalla de carga animada
    
    const formData = new FormData(e.target);
    const datos = Object.fromEntries(formData);
    
    try {
      // 1. Actualizamos usuario en BDD
      const usuarioActualizado = await upsertUserAction({ ...datos, id: usuario.id });
      setUsuario(usuarioActualizado);
      
      // 2. Llamamos a Groq IA
      const resIA = await ejecutarAnalisisIA(usuarioActualizado.id, datos.objetivo);
      setResultadoIA(resIA);
      setStep(4); // Mostramos Timeline
    } catch (error) {
      console.error(error);
      alert("Hubo un fallo en el análisis IA: " + error.message);
      setStep(2);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8 flex flex-col items-center">
      <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl p-8">
        
        {step === 1 && (
          <div className="text-center space-y-6">
            <h1 className="text-4xl font-black text-blue-600">TramiteNow Lab</h1>
            <p className="text-gray-500 text-lg">Prueba la conexión entre Prisma, Docker y Groq.</p>
            <button 
              onClick={manejarUsuario}
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-2xl transition-all shadow-lg active:scale-95"
            >
              {loading ? "Conectando DB..." : "🚀 Iniciar Prueba"}
            </button>
          </div>
        )}

        {step === 2 && (
          <form onSubmit={procesarTramite} className="space-y-4 animate-fade-in">
            <h2 className="text-2xl font-bold mb-6">Ficha de Extranjería</h2>
            <div className="grid grid-cols-2 gap-4">
              <input name="nombre" placeholder="Nombre completo" defaultValue={usuario?.nombre} className="p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" required />
              <input name="dni" placeholder="DNI / NIE" className="p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" required />
              <input name="nacionalidad" placeholder="Nacionalidad" className="p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" required />
              <input name="provincia" placeholder="Provincia (ej: Madrid)" className="p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" required />
              <select name="objetivo" className="p-3 border rounded-xl col-span-2 bg-blue-50 font-medium">
                <option value="Cita NIE Primera Vez">Cita NIE Primera Vez</option>
                <option value="Arraigo Social">Arraigo Social</option>
                <option value="Renovación de Residencia">Renovación de Residencia</option>
              </select>
            </div>
            <button type="submit" className="w-full bg-black text-white font-bold py-4 rounded-xl mt-6 hover:bg-gray-800 transition-colors">
              Analizar mi situación con IA
            </button>
          </form>
        )}

        {step === 3 && (
          <div className="text-center py-20 space-y-4">
            <div className="text-5xl animate-bounce">🤖</div>
            <h2 className="text-2xl font-bold text-gray-800">Diseñando tu Hoja de Ruta...</h2>
            <p className="text-gray-500">Consultando requisitos legales en Groq...</p>
          </div>
        )}

        {step === 4 && resultadoIA && (
          <div className="space-y-6 animate-fade-in">
            <div className="bg-green-50 p-5 rounded-2xl border border-green-200">
              <h3 className="font-bold text-green-800 text-lg">✅ Diagnóstico IA</h3>
              <p className="text-sm text-green-700 mt-1">{resultadoIA.analisis}</p>
            </div>

            <div className="relative border-l-4 border-blue-100 ml-4 space-y-8 py-2">
              {resultadoIA.steps?.map((item, i) => (
                <div key={i} className="relative pl-8">
                  <div className={`absolute -left-[14px] w-6 h-6 rounded-full border-4 border-white shadow-sm ${
                    item.status === 'DONE' ? 'bg-green-500' : 
                    item.status === 'CURRENT' ? 'bg-blue-500 animate-pulse' : 
                    item.status === 'ACTION_REQUIRED' ? 'bg-red-500' : 'bg-gray-300'
                  }`} />
                  <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                    <p className="font-bold text-gray-800">{item.label}</p>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full mt-1 inline-block ${
                      item.status === 'DONE' ? 'bg-green-100 text-green-700' :
                      item.status === 'CURRENT' ? 'bg-blue-100 text-blue-700' :
                      'bg-gray-200 text-gray-600'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t">
               <p className="text-sm font-semibold text-gray-400 mb-2">PRÓXIMA ACCIÓN:</p>
               <p className="font-bold text-blue-600 bg-blue-50 p-3 rounded-lg border border-blue-100">
                 {resultadoIA.paso_inmediato}
               </p>
            </div>

            <button onClick={() => setStep(2)} className="w-full py-3 text-gray-400 text-sm hover:text-blue-600 font-medium transition-colors">
              ← Editar datos y volver a analizar
            </button>
          </div>
        )}

      </div>
    </div>
  );
}