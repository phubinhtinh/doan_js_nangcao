import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  // Tạo tài khoản Admin mặc định
  const adminEmail = 'admin@shopthoitrang.com';
  const adminPassword = 'Admin@123456';
  const hashedPassword = await bcrypt.hash(adminPassword, 10);

  const admin = await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},  // Nếu đã tồn tại thì không làm gì
    create: {
      fullName: 'Admin',
      email: adminEmail,
      password: hashedPassword,
      role: 'admin',
    },
  });

  console.log('✅ Tài khoản Admin mặc định đã được tạo:');
  console.log(`   Email: ${admin.email}`);
  console.log(`   Role: ${admin.role}`);
}

main()
  .catch((e) => {
    console.error('❌ Lỗi khi seed dữ liệu:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
