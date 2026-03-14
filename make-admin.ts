import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function makeAdmin(email: string, role: 'SYSTEM_ADMIN' | 'CLUB_ADMIN' = 'SYSTEM_ADMIN') {
  try {
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      console.log(`❌ User with email "${email}" not found.`);
      console.log('Please register this user first.');
      return;
    }

    const updated = await prisma.user.update({
      where: { email },
      data: { role },
    });

    console.log(`✅ Successfully updated ${email} to ${role}`);
    console.log(`User ID: ${updated.id}`);
    console.log('\nYou can now login and access the admin dashboard at /admin');
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await prisma.$disconnect();
  }
}

// Get email from command line argument
const email = process.argv[2];
const roleArg = process.argv[3];

if (!email) {
  console.log('Usage: bun make-admin.ts <email> [role]');
  console.log('Example: bun make-admin.ts admin@bazeuniversity.edu.ng SYSTEM_ADMIN');
  console.log('Roles: SYSTEM_ADMIN (default) or CLUB_ADMIN');
  process.exit(1);
}

const role = (roleArg === 'CLUB_ADMIN' ? 'CLUB_ADMIN' : 'SYSTEM_ADMIN') as 'SYSTEM_ADMIN' | 'CLUB_ADMIN';
makeAdmin(email, role);
