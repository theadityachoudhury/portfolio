import prisma from '@/lib/prisma';
import ProjectForm from '../project-form';
import { notFound } from 'next/navigation';

export default async function EditProjectPage({ params }: { params: { id: string } }) {
  const project = await prisma.project.findUnique({ where: { id: params.id } });
  if (!project) return notFound();
  return <ProjectForm project={project} />;
}
