/** @type {import('next').NextConfig} */
const nextConfig = {
  // Le decimos a Turbopack que no intente empaquetar estas librerías de servidor
  serverExternalPackages: ['@prisma/client', 'pg'],
};

export default nextConfig;