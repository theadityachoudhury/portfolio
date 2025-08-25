const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

function slugify(str){
  return str.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/(^-|-$)/g,'');
}

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || 'admin@example.com';
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe123!';

  const existingAdmin = await prisma.adminUser.findUnique({ where: { email: adminEmail } });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    await prisma.adminUser.create({ data: { email: adminEmail, passwordHash } });
    console.log('Admin user created:', adminEmail);
  }

  if (await prisma.setting.count() === 0) {
    await prisma.setting.create({ data: {} });
    console.log('Default settings created');
  }

  if (await prisma.profile.count() === 0) {
    await prisma.profile.create({
      data: {
        name: 'Aditya Choudhury',
        headline: 'Full Stack Developer',
        roles: ['Web Developer', 'Software Developer', 'Photographer'],
        aboutBullets: [
          'CS Undergrad at KIIT University',
          'Building scalable full-stack apps',
          'Real-time collaboration enthusiast'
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

  if (await prisma.project.count() === 0) {
    const rawProjects = [
      {
        projectImage: '/projects/CodeSync.png',
        projectName: 'CodeSync',
        projectType: 'full-stack',
        techStack: 'React, ExpressJS, MongoDB, AWS, WebSockets',
        year: 2024,
        description: 'CodeSync is a real-time collaborative code editor with chat, file management, and secure authentication. Organize projects in unique rooms for seamless teamwork.',
        githubLink: 'https://github.com/theadityachoudhury/realtime-code-editor',
        hostedLink: 'https://editor.adityachoudhury.com'
      },
      {
        projectImage: 'https://raw.githubusercontent.com/theadityachoudhury/Event-Manager-Frontend/main/public/assets/ss/01.png',
        projectName: 'Evently',
        projectType: 'full-stack',
        techStack: 'React, ExpressJS, MongoDB, AWS',
        year: 2024,
        description: 'Create event today and enjoy the hassle free management process of attendance or sharing pictures with the participants. Weather it be formal or informal events. We got you covered.',
        githubLink: 'https://github.com/theadityachoudhury/Event-Manager-Backend',
        hostedLink: 'https://evently.adityachoudhury.com'
      },
      {
        projectImage: 'https://raw.githubusercontent.com/theadityachoudhury/url-shortner/main/shortly.png',
        projectName: 'URL Shortener',
        projectType: 'full-stack',
        techStack: 'NextJS, MongoDB, Vercel',
        year: 2024,
        description: 'Shorten your URL with ease and share it with your friends. It\'s that simple.',
        githubLink: 'https://github.com/theadityachoudhury/url-shortner',
        hostedLink: 'https://shortly.adityachoudhury.com'
      }
    ];
    for (const [index,p] of rawProjects.entries()) {
      await prisma.project.create({
        data: {
          name: p.projectName,
          slug: slugify(p.projectName),
            type: p.projectType,
            techStack: p.techStack.split(',').map(s=>s.trim()),
            year: p.year,
            shortDescription: p.description.slice(0,140)+ (p.description.length>140 ? '…' : ''),
            longDescription: p.description,
            githubUrl: p.githubLink,
            liveUrl: p.hostedLink,
            heroImage: p.projectImage,
            gallery: [p.projectImage],
            features: [],
            tags: [],
            order: index
        }
      });
    }
    console.log('Sample projects created');
  }

  if (await prisma.techCategory.count() === 0) {
    const techData = {
      Languages: [
        { name: 'C', icon: 'icons/c.svg' },
        { name: 'C++', icon: 'icons/cpp.svg' },
        { name: 'Python', icon: 'icons/python.svg' },
        { name: 'JavaScript', icon: 'icons/javascript.svg' },
        { name: 'TypeScript', icon: 'icons/typescript.svg' },
        { name: 'PHP', icon: 'icons/php.svg' },
        { name: 'JAVA', icon: 'icons/java.svg' }
      ],
      Cloud: [ { name: 'AWS', icon: 'icons/aws.svg' } ],
      Frontend: [
        { name: 'React', icon: 'icons/react.svg' },
        { name: 'Next.js', icon: 'icons/nextjs.svg' },
        { name: 'Tailwind CSS', icon: 'icons/tailwindcss.svg' },
        { name: 'Bootstrap', icon: 'icons/bootstrap.svg' }
      ],
      Backend: [
        { name: 'Node.js', icon: 'icons/nodejs.svg' },
        { name: 'Express', icon: 'icons/express.svg' }
      ],
      Databases: [
        { name: 'MongoDB', icon: 'icons/mongodb.svg' },
        { name: 'MySQL', icon: 'icons/mysql.svg' }
      ],
      Tools: [
        { name: 'Git', icon: 'icons/git.svg' },
        { name: 'Docker', icon: 'icons/docker.svg' }
      ]
    };
    let order = 0;
    for (const [cat, skills] of Object.entries(techData)) {
      await prisma.techCategory.create({ data: { name: cat, order: order++, skills } });
    }
    console.log('Tech categories created');
  }

  console.log('Seeding complete');
}

main().catch(e => {
  console.error(e);
  process.exit(1);
}).finally(async () => {
  await prisma.$disconnect();
});
