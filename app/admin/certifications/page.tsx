import prisma from '@/lib/prisma';
import Link from 'next/link';
import AdminDeleteButton from '@/components/AdminDeleteButton';

export default async function AdminCertificationsPage(){
  const items = await prisma.certification.findMany({ orderBy:{ updatedAt:'desc' }});
  return <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h1 className="text-2xl font-semibold">Certifications</h1>
      <Link href="/admin/certifications/new" className="btn-accent">Add</Link>
    </div>
    <List items={items} />
  </div>;
}

function List({ items }: { items:any[] }){
  if(!items.length) return <p className="text-sm text-dim">No certifications yet.</p>;
  return <div className="border border-base rounded overflow-hidden divide-y divide-base">
    {items.map(x=> <div key={x.id} className="p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-1 fade-in">
      <div>
        <p className="font-medium">{x.name}</p>
        <p className="text-xs text-dim">{x.issuer}</p>
      </div>
      <div className="flex items-center gap-4 text-xs">
        <Link href={`/admin/certifications/${x.id}`} className="text-indigo-400 text-xs hover:underline">Edit</Link>
        <AdminDeleteButton endpoint={`/api/admin/certifications/${x.id}`} confirmMessage="Delete certification?" />
      </div>
    </div> )}
  </div>;
}
