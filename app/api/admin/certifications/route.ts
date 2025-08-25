import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';

async function auth(){ const s=await getServerSession(); if(!s) throw new Error('Unauthorized'); }

export async function POST(req: NextRequest){
  try { await auth(); const body = await req.json();
    const created = await prisma.certification.create({ data: {
      name: body.name, issuer: body.issuer, issueDate: body.issueDate? new Date(body.issueDate): null,
      expiryDate: body.expiryDate? new Date(body.expiryDate): null, credentialId: body.credentialId, credentialUrl: body.credentialUrl,
      description: body.description, order: body.order||0
    }});
    return NextResponse.json(created,{ status:201 });
  } catch(e:any){ return NextResponse.json({ error: e.message },{ status: e.message==='Unauthorized'?401:400 }); }
}
