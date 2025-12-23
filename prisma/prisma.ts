import { PrismaPg } from '@prisma/adapter-pg';
import pg from 'pg';
import { PrismaClient } from './generated/prisma/client';

const prismaClientSingleton = () => {
  // 1. Create the native PG pool
  const pool = new pg.Pool({
    connectionString: process.env['DATABASE_URL'],
  });

  // 2. Wrap it in the Prisma Adapter
  const adapter = new PrismaPg(pool);

  // 3. Pass the adapter to the Client (The required argument!)
  return new PrismaClient({ adapter });
};

// Singleton logic stays the same
declare const globalThis: {
  prismaGlobal: ReturnType<typeof prismaClientSingleton> | undefined;
} & typeof global;

const prisma = globalThis.prismaGlobal ?? prismaClientSingleton();

export default prisma;

if (process.env.NODE_ENV !== 'production') globalThis.prismaGlobal = prisma;
