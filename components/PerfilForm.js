// components/PerfilForm.js
export default function PerfilForm({ usuario }) {
  return (
    <form className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Nombre completo</label>
        <input 
          type="text" 
          defaultValue={usuario.nombre}
          className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md text-black focus:outline-none focus:ring-blue-500 focus:border-blue-500" 
          // ^ fíjate en 'text-black'
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Nacionalidad</label>
        <input 
          type="text" 
          defaultValue={usuario.nacionalidad}
          className="mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-300 rounded-md text-black focus:outline-none focus:ring-blue-500"
        />
      </div>
      
      {/* Botón de guardado con estilo TramiteNow */}
      <button className="w-full bg-[#0055ff] text-white py-2 rounded-xl font-bold hover:bg-[#0044cc] transition-colors">
        Actualizar Perfil
      </button>
    </form>
  );
}