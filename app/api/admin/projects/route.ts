import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';

async function ensureAuth() {
  const session = await getServerSession();
  if (!session) throw new Error('Unauthorized');
}

export async function POST(req: NextRequest) {
  try {
    await ensureAuth();
    const body = await req.json();
    const project = await prisma.project.create({ data: {
      name: body.name,
      slug: body.slug,
      type: body.type,
      techStack: body.techStack,
      year: body.year,
      shortDescription: body.shortDescription,
      longDescription: body.longDescription,
      githubUrl: body.githubUrl,
      liveUrl: body.liveUrl,
      heroImage: body.heroImage,
      published: body.published,
      order: body.order,
      features: body.features || [],
      tags: body.tags || []
    }});
    return NextResponse.json(project, { status: 201 });
  } catch (e:any) {
    return NextResponse.json({ error: e.message }, { status: e.message === 'Unauthorized' ? 401 : 400 });
  }
}
