import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';

async function ensureAuth(){ const s = await getServerSession(); if(!s) throw new Error('Unauthorized'); }

export async function GET(){
  try { await ensureAuth();
    const profile = await prisma.profile.findFirst();
    return NextResponse.json(profile, { status: 200 });
  } catch(e:any){ return NextResponse.json({ error: e.message }, { status: e.message==='Unauthorized'?401:500 }); }
}

export async function PATCH(req: NextRequest){
  try { await ensureAuth(); const body = await req.json();
    let profile = await prisma.profile.findFirst();
    const data = {
      name: body.name,
      headline: body.headline,
      roles: body.roles || [],
      aboutBullets: body.aboutBullets || [],
      currentCompany: body.currentCompany || null,
      location: body.location || null,
      avatar: body.avatar || null,
      resumeUrl: body.resumeUrl || null,
      contactEmail: body.contactEmail || null,
      socials: body.socials || []
    };
    if(!profile) profile = await prisma.profile.create({ data }); else profile = await prisma.profile.update({ where: { id: profile.id }, data });
    return NextResponse.json(profile);
  } catch(e:any){ return NextResponse.json({ error: e.message }, { status: e.message==='Unauthorized'?401:400 }); }
}
