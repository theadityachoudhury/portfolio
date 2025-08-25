import prisma from '@/lib/prisma';
import ExperienceForm from '../form';
import { notFound } from 'next/navigation';

export default async function EditExperiencePage({ params }: { params: { id: string } }) {
  const item = await prisma.experience.findUnique({ where: { id: params.id } });
  if(!item) return notFound();
  return <ExperienceForm experience={item} />;
}
