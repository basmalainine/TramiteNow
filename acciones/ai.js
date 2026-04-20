"use server";

import prisma from "@/lib/prisma";
import { Groq } from "groq-sdk";

// Inicializamos Groq con la variable de entorno
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Acción 1: Crear o Actualizar Usuario
export async function upsertUserAction(datos) {
  const { id, email, nombre, dni, nacionalidad, provincia } = datos;
  
  try {
    const usuario = await prisma.user.upsert({
      where: { 
        id: id ? Number(id) : -1, // Si no hay ID, forzamos que busque por email
        ...(email && !id && { email: email }) 
      },
      update: { nombre, dni, nacionalidad, provincia },
      create: { 
        email: email || `temp_${Date.now()}@test.com`, // Email temporal si no se provee
        nombre, 
        dni, 
        nacionalidad, 
        provincia 
      },
    });
    return usuario;
  } catch (error) {
    console.error("Error en upsertUserAction:", error);
    throw new Error("No se pudo guardar el usuario en la base de datos.");
  }
}

// Acción 2: Consultar a Groq y devolver el JSON del Timeline
export async function ejecutarAnalisisIA(usuarioId, objetivo) {
  try {
    const usuario = await prisma.user.findUnique({
      where: { id: Number(usuarioId) },
    });

    if (!usuario) throw new Error("Usuario no encontrado.");

    // Prompt estructurado para forzar un JSON consistente
    const prompt = `
      Eres un experto en extranjería en España. Analiza el siguiente caso:
      - Nacionalidad: ${usuario.nacionalidad}
      - Provincia: ${usuario.provincia}
      - Objetivo: ${objetivo}
      
      Devuelve ÚNICAMENTE un objeto JSON con la siguiente estructura exacta:
      {
        "analisis": "Breve diagnóstico legal del caso.",
        "paso_inmediato": "La acción exacta que debe hacer hoy.",
        "documentos_faltantes": ["Doc 1", "Doc 2"],
        "steps": [
          { "label": "Paso 1", "status": "DONE" | "CURRENT" | "ACTION_REQUIRED" | "PENDING" }
        ]
      }
    `;

    // Usamos el modelo llama3 de Groq (muy rápido y bueno para JSON)
    const chatCompletion = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "openai/gpt-oss-120b", // O el modelo que prefieras usar en Groq
      response_format: { type: "json_object" }, // Forzamos JSON
      temperature: 0.2,
    });

    const respuestaJSON = JSON.parse(chatCompletion.choices[0]?.message?.content || "{}");

    // Opcional: Guardar el resultado en la tabla 'Ruta' (Prisma)
    await prisma.ruta.create({
      data: {
        userId: Number(usuarioId),
        objetivo: objetivo,
        datos: respuestaJSON,
      }
    });

    return respuestaJSON;
  } catch (error) {
    console.error("Error en ejecutarAnalisisIA:", error);
    throw new Error("La IA no pudo procesar la solicitud.");
  }
}