import prisma from '@/lib/prisma';
import Link from 'next/link';
import AdminDeleteButton from '@/components/AdminDeleteButton';

export default async function AdminEducationPage(){
  const items = await prisma.education.findMany({ orderBy:{ updatedAt:'desc' }});
  return <div className="space-y-6">
    <div className="flex items-center justify-between">
      <h1 className="text-2xl font-semibold">Education</h1>
      <Link href="/admin/education/new" className="btn-accent">Add</Link>
    </div>
    <List items={items} />
  </div>;
}

function List({ items }: { items:any[] }){
  if(!items.length) return <p className="text-sm text-dim">No entries yet.</p>;
  return <div className="border border-base rounded overflow-hidden divide-y divide-base">
    {items.map(x=> <div key={x.id} className="p-4 flex flex-col md:flex-row md:items-center md:justify-between gap-1 fade-in">
      <div>
        <p className="font-medium">{x.institution}</p>
        <p className="text-xs text-dim">{x.degree} {x.field && `· ${x.field}`}</p>
      </div>
      <div className="flex items-center gap-4 text-xs">
        <Link href={`/admin/education/${x.id}`} className="text-indigo-400 text-xs hover:underline">Edit</Link>
        <AdminDeleteButton endpoint={`/api/admin/education/${x.id}`} confirmMessage="Delete entry?" />
      </div>
    </div> )}
  </div>;
}
