import prisma from '@/lib/prisma';
import SettingsForm from './settings-form';

export const dynamic = 'force-dynamic';

export default async function SettingsAdminPage(){
  let settings = await prisma.setting.findFirst();
  if(!settings) settings = await prisma.setting.create({ data: {} });
  return <div className="space-y-6"><SettingsForm settings={settings as any} /></div>;
}
