import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { getServerSession } from 'next-auth';

async function ensureAuth(){ const s=await getServerSession(); if(!s) throw new Error('Unauthorized'); }

export async function GET(){
  try { await ensureAuth();
    let s = await prisma.setting.findFirst();
    if(!s) s = await prisma.setting.create({ data: {} });
    return NextResponse.json(s);
  } catch(e:any){ return NextResponse.json({ error: e.message }, { status: e.message==='Unauthorized'?401:500 }); }
}

export async function PATCH(req: NextRequest){
  try { await ensureAuth(); const body = await req.json();
    let s = await prisma.setting.findFirst();
    if(!s) s = await prisma.setting.create({ data: { themeDefault: body.themeDefault || 'system', showUnpublished: !!body.showUnpublished } });
    else s = await prisma.setting.update({ where: { id: s.id }, data: { themeDefault: body.themeDefault || 'system', showUnpublished: !!body.showUnpublished } });
    return NextResponse.json(s);
  } catch(e:any){ return NextResponse.json({ error: e.message }, { status: e.message==='Unauthorized'?401:400 }); }
}
