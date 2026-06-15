import { PrismaClient } from './src/generated/prisma/index.js';
import { PrismaLibSql } from '@prisma/adapter-libsql';
import dotenv from 'dotenv';
dotenv.config();

console.log('URL exists:', !!process.env.TURSO_DATABASE_URL);
console.log('TOKEN exists:', !!process.env.TURSO_AUTH_TOKEN);

const adapter = new PrismaLibSql({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN,
});

const prisma = new PrismaClient({ adapter });

try {
  const count = await prisma.user.count();
  console.log('SUCCESS - user count:', count);
} catch(e) {
  console.error('ERROR:', e.message);
}

process.exit(0);