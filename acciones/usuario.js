// /acciones/usuario.js
'use server'

import prisma from '@/lib/prisma';
import { writeFile } from 'fs/promises';
import { join } from 'path';
import { revalidatePath } from 'next/cache';

export async function guardarPerfil(formData) {
  try {
    const dni = formData.get('dni');
    const nombre = formData.get('nombre');
    const nacionalidad = formData.get('nacionalidad');
    const fechaLlegada = formData.get('fechaLlegada');
    
    // 1. Manejo del Archivo (Padrón)
    const archivo = formData.get('archivo_padron');
    let rutaRelativa = null;

    if (archivo && archivo.size > 0) {
      const bytes = await archivo.arrayBuffer();
      const buffer = Buffer.from(bytes);
      
      // Nombre: DNI_FECHA_nombreoriginal.ext
      const nombreArchivo = `${dni}_${Date.now()}_${archivo.name}`;
      const rutaAbsoluta = join(process.cwd(), 'uploads', nombreArchivo);
      rutaRelativa = `/uploads/${nombreArchivo}`;
      
      await writeFile(rutaAbsoluta, buffer);
    }

    // 2. Operación Atómica en Base de Datos
    // Usamos upsert para que si el usuario ya existe por DNI, lo actualice.
    const usuarioActualizado = await prisma.user.upsert({
      where: { dni: dni },
      update: {
        nombre,
        nacionalidad,
        fechaLlegada: new Date(fechaLlegada),
      },
      create: {
        dni,
        nombre,
        nacionalidad,
        fechaLlegada: new Date(fechaLlegada),
      },
    });

    // 3. Registrar el documento si existe
    if (rutaRelativa) {
      await prisma.documento.create({
        data: {
          nombre: "Certificado de Padrón",
          url: rutaRelativa,
          userId: usuarioActualizado.id
        }
      });
    }

    revalidatePath('/perfil');
    revalidatePath('/'); // Para que el Dashboard vea los cambios
    
    return { success: true, mensaje: "Perfil actualizado correctamente" };
    
  } catch (error) {
    console.error("Error en acciones/usuario:", error);
    return { success: false, mensaje: "Error al guardar los datos" };
  }
}