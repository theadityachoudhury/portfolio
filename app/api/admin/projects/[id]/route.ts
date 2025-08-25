import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';

async function ensureAuth() {
  const session = await getServerSession();
  if (!session) throw new Error('Unauthorized');
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await ensureAuth();
    const body = await req.json();
    const updated = await prisma.project.update({ where: { id: params.id }, data: {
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
    return NextResponse.json(updated);
  } catch (e:any) {
    return NextResponse.json({ error: e.message }, { status: e.message === 'Unauthorized' ? 401 : 400 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await ensureAuth();
    await prisma.project.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true });
  } catch (e:any) {
    return NextResponse.json({ error: e.message }, { status: e.message === 'Unauthorized' ? 401 : 400 });
  }
}
