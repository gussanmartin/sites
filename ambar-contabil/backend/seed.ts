import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import "dotenv/config";

const prisma = new PrismaClient({
  accelerateUrl: process.env.DATABASE_URL
});

async function seed() {
  try {
    const password_hash = await bcrypt.hash('123', 10);
    const user = await prisma.user.create({
      data: {
        name: 'Admin Âmbar',
        email: 'admin@ambar.com',
        password_hash,
        role: 'ADMIN'
      }
    });
    console.log('User created:', user);
  } catch (error) {
    console.error('Error creating user:', error);
  } finally {
    await prisma.$disconnect();
  }
}

seed();
