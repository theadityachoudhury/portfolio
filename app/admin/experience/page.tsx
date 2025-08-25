import prisma from '@/lib/prisma';
import Link from 'next/link';
import AdminDeleteButton from '@/components/AdminDeleteButton';

export default async function AdminExperiencePage() {
  const items = await prisma.experience.findMany({ orderBy: { updatedAt: 'desc' } });
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Experience</h1>
        <Link href="/admin/experience/new" className="btn-accent">Add</Link>
      </div>
      <List items={items} />
    </div>
  );
}

function List({ items }: { items: any[] }) {
  if (!items.length) return <p className="text-sm text-dim">No entries yet.</p>;
  return (
    <div className="border border-base rounded overflow-hidden divide-y divide-base">
      {items.map(x => (
        <FadeRow key={x.id}>
          <div className="p-4 flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-medium">{x.role} <span className="text-dim font-normal">@ {x.company}</span></p>
              <p className="text-xs text-dim">{x.location}</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <Link href={`/admin/experience/${x.id}`} className="text-indigo-400 hover:underline">Edit</Link>
              <AdminDeleteButton endpoint={`/api/admin/experience/${x.id}`} confirmMessage="Delete entry?" />
            </div>
          </div>
        </FadeRow>
      ))}
    </div>
  );
}

function FadeRow({ children }: { children: React.ReactNode }) {
  return <div className="fade-in">{children}</div>;
}
