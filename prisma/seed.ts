import prisma from '../lib/prisma';
import bcrypt from 'bcryptjs';

async function main() {
  // Seed Admin User if not exists
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!';

  const existingAdmin = await prisma.adminUser.findUnique({ where: { email: adminEmail } });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    await prisma.adminUser.create({ data: { email: adminEmail, passwordHash } });
    console.log('Admin user created:', adminEmail);
  }

  // Seed Setting
  const settingsCount = await prisma.setting.count();
  if (settingsCount === 0) {
    await prisma.setting.create({ data: {} });
    console.log('Default settings created');
  }

  // Seed Profile minimal
  const profiles = await prisma.profile.count();
  if (profiles === 0) {
    await prisma.profile.create({
      data: {
        name: 'Aditya Choudhury',
        headline: 'Full Stack Developer',
        roles: ['Web Developer', 'Software Developer', 'Photographer'],
        aboutBullets: [
          'CS Undergrad at KIIT University',
          'Passionate about building scalable full-stack apps',
          'Enjoys real-time collaboration tools and developer experience'
        ],
        currentCompany: 'Celebal Technologies',
        contactEmail: 'aditya@adityachoudhury.com',
        socials: [
          { platform: 'GitHub', url: 'https://github.com/theadityachoudhury' },
          { platform: 'LinkedIn', url: 'https://www.linkedin.com/in/aditya-choudhury' }
        ]
      }
    });
    console.log('Profile created');
  }

  console.log('Seeding complete');
}

main().catch(e => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
