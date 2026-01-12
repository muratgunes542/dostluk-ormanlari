const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
});

const connectDB = async () => {
  try {
    await prisma.$connect();
    console.log('PostgreSQL (Prisma) bağlandı');
  } catch (error) {
    console.error('Veritabanı bağlantı hatası:', error.message);
    console.error('\nÇözüm önerileri:');
    console.error('1. .env dosyasındaki DATABASE_URL değerini kontrol edin');
    console.error('2. Supabase veya PostgreSQL veritabanının çalıştığından emin olun');
    console.error('3. Prisma migrate çalıştırın: npm run prisma:migrate');
    console.error('4. Prisma client oluşturun: npm run prisma:generate\n');
    process.exit(1);
  }
};

// Graceful shutdown
process.on('beforeExit', async () => {
  await prisma.$disconnect();
});

module.exports = { connectDB, prisma };
