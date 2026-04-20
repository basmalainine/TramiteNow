// components/DocumentUploader.js
'use client';
import { useState } from 'react';

export default function DocumentUploader() {
  const [files, setFiles] = useState([]);

  const handleFileChange = (e) => {
    const selectedFiles = Array.from(e.target.files);
    
    const newFiles = selectedFiles.map((file) => {
      // Lógica de renonmbrado simple
      const count = files.filter(f => f.name.startsWith(file.name.split('.')[0])).length;
      const fileName = count > 0 
        ? `${file.name.split('.')[0]}_${count + 1}.${file.name.split('.').pop()}`
        : file.name;
        
      return { file, displayName: fileName, id: Math.random() };
    });

    setFiles([...files, ...newFiles]);
  };

  const removeFile = (id) => {
    setFiles(files.filter(f => f.id !== id));
  };

  return (
    <div className="space-y-6 bg-white p-6 rounded-2xl border border-blue-100 shadow-sm">
      {/* Apartado NIE de Ejemplo */}
      <div className="bg-orange-50 p-4 rounded-xl border border-orange-100">
        <p className="text-xs font-bold text-orange-600 uppercase mb-2 text-center">Ejemplo de NIE</p>
        <div className="aspect-[1.5/1] bg-blue-100 rounded-lg flex items-center justify-center overflow-hidden italic text-blue-400 text-sm">
           {/* Aquí iría la imagen de ejemplo de public/assets/nie-sample.jpg */}
           [Imagen de una tarjeta de identidad NIE de España con marcas explicativas]
        </div>
      </div>

      {/* Input de Subida */}
      <div>
        <label className="block text-sm font-medium text-blue-900 mb-2">Sube tus documentos (PDF o Imagen)</label>
        <input 
          type="file" 
          multiple 
          onChange={handleFileChange}
          className="block w-full text-sm text-blue-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer"
        />
      </div>

      {/* Lista de archivos seleccionados */}
      <ul className="space-y-2">
        {files.map((f) => (
          <li key={f.id} className="flex justify-between items-center bg-blue-50/50 p-3 rounded-lg border border-blue-50">
            <span className="text-sm text-blue-800">{f.displayName}</span>
            <button 
              onClick={() => removeFile(f.id)}
              className="text-red-400 hover:text-red-600 text-xs font-bold"
            >
              Borrar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}