import prisma from '@/lib/prisma';
import CertificationForm from '../form';
import { notFound } from 'next/navigation';

export default async function EditCertificationPage({ params }: { params: { id: string } }) {
  const item = await prisma.certification.findUnique({ where: { id: params.id } });
  if(!item) return notFound();
  return <CertificationForm certification={item} />;
}
