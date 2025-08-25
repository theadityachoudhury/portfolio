import prisma from '@/lib/prisma';
import ProfileForm from './profile-form';

export const dynamic = 'force-dynamic';

export default async function ProfileAdminPage(){
  const profile = await prisma.profile.findFirst();
  return <div className="space-y-6">
    <ProfileForm profile={profile as any} />
  </div>;
}
