import 'server-only';
import { PrismaClient } from '@prisma/client';
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';

// 1. Configuración del Pool de conexiones
const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });

// 2. Configuración del Adaptador para PostgreSQL
const adapter = new PrismaPg(pool);

// 3. Singleton para evitar múltiples instancias de Prisma en desarrollo
const prismaClientSingleton = () => {
  return new PrismaClient({
    adapter,
    log: ['query', 'error', 'warn'],
  });
};

const globalForPrisma = global;

// Definimos prisma de forma única
const prisma = globalForPrisma.prisma ?? prismaClientSingleton();

export default prisma;

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;