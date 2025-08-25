import prisma from '@/lib/prisma';
import EducationForm from '../form';
import { notFound } from 'next/navigation';

export default async function EditEducationPage({ params }: { params: { id: string } }) {
  const item = await prisma.education.findUnique({ where: { id: params.id } });
  if(!item) return notFound();
  return <EducationForm education={item} />;
}
