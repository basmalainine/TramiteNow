"use client";

import { useState } from "react";
// CORRECCIÓN: Usamos la misma función que el resto del sistema
import { ejecutarAnalisisIA } from "@/acciones/ai"; 

export default function AiConsultantButton({ usuarioId, objetivo }) {
  const [loading, setLoading] = useState(false);
  const [resultado, setResultado] = useState(null);
  const [error, setError] = useState(null);

  const consultarIA = async () => {
    setLoading(true);
    setError(null);
    try {
      // Llamada corregida
      const data = await ejecutarAnalisisIA(usuarioId, objetivo);
      setResultado(data);
    } catch (err) {
      setError("Hubo un problema al consultar al experto legal.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 p-4 border rounded-lg bg-gray-50">
      <button
        onClick={consultarIA}
        disabled={loading}
        className={`${
          loading ? "bg-gray-400" : "bg-blue-600 hover:bg-blue-700"
        } text-white font-bold py-2 px-6 rounded-full transition-all flex items-center justify-center gap-2`}
      >
        {loading ? (
          <>
            <span className="animate-spin">⏳</span> Analizando tu caso...
          </>
        ) : (
          "Consultar Hoja de Ruta con IA"
        )}
      </button>

      {error && <p className="text-red-500 text-sm">{error}</p>}

      {resultado && (
        <div className="mt-4 p-4 bg-white border-l-4 border-blue-500 shadow-sm animate-fade-in">
          <h3 className="font-bold text-lg mb-2">📋 Análisis Legal</h3>
          <p className="text-gray-700 mb-4">{resultado.analisis}</p>
          
          <div className="mb-4">
            <span className="font-semibold text-blue-600 underline">Próximo paso inmediato:</span>
            <p className="mt-1 font-medium">{resultado.paso_inmediato}</p>
          </div>

          {resultado.documentos_faltantes?.length > 0 && (
            <div>
              <span className="font-semibold text-red-600">Documentos pendientes:</span>
              <ul className="list-disc ml-5 mt-2 text-gray-600">
                {resultado.documentos_faltantes.map((doc, i) => (
                  <li key={i}>{doc}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}