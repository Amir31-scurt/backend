import { PrismaClient, Role } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  await prisma.user.upsert({
    where: { email: 'admin@lewrutailor.com' },
    update: {},
    create: {
      email: 'admin@lewrutailor.com',
      name: 'Admin',
      password: 'passer123', // TODO: Change to a secure password or hash
      role: Role.ADMIN,
      accessToken: '',
      refreshToken: '',
    },
  });
  console.log('✅ Admin user seeded');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
