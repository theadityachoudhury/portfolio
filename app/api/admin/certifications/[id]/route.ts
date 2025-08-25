import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';

async function auth(){ const s=await getServerSession(); if(!s) throw new Error('Unauthorized'); }

export async function PATCH(req: NextRequest, { params }: { params: { id: string }} ){
  try { await auth(); const body = await req.json();
    const updated = await prisma.certification.update({ where:{ id: params.id }, data: {
      name: body.name, issuer: body.issuer, issueDate: body.issueDate? new Date(body.issueDate): null,
      expiryDate: body.expiryDate? new Date(body.expiryDate): null, credentialId: body.credentialId, credentialUrl: body.credentialUrl,
      description: body.description, order: body.order||0
    }});
    return NextResponse.json(updated);
  } catch(e:any){ return NextResponse.json({ error: e.message },{ status: e.message==='Unauthorized'?401:400 }); }
}

export async function DELETE(_: NextRequest, { params }: { params: { id: string }} ){
  try { await auth(); await prisma.certification.delete({ where:{ id: params.id }}); return NextResponse.json({ ok:true }); }
  catch(e:any){ return NextResponse.json({ error: e.message },{ status: e.message==='Unauthorized'?401:400 }); }
}
