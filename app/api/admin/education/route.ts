import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';

async function auth(){ const s=await getServerSession(); if(!s) throw new Error('Unauthorized'); }

export async function POST(req: NextRequest){
  try { await auth(); const body = await req.json();
    const created = await prisma.education.create({ data: {
      institution: body.institution, degree: body.degree, field: body.field,
      startDate: body.startDate? new Date(body.startDate+'-01'): null,
      endDate: body.endDate? new Date(body.endDate+'-01'): null,
      current: body.current, description: body.description, highlights: body.highlights||[], order: body.order||0
    }});
    return NextResponse.json(created,{ status:201 });
  } catch(e:any){ return NextResponse.json({ error: e.message },{ status: e.message==='Unauthorized'?401:400 }); }
}
