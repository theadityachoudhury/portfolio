import prisma from '@/lib/prisma';
import Link from 'next/link';
import AdminDeleteButton from '@/components/AdminDeleteButton';

export default async function AdminProjectsPage() {
  const projects = await prisma.project.findMany({ orderBy: { updatedAt: 'desc' } });
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Projects</h1>
        <Link href="/admin/projects/new" className="btn-accent">New Project</Link>
      </div>
      <div className="overflow-x-auto border border-base rounded-xl">
        <table className="w-full text-sm">
          <thead className="bg-surface/60">
            <tr className="text-left">
              <TH>Name</TH>
              <TH>Type</TH>
              <TH>Year</TH>
              <TH>Published</TH>
              <TH>Updated</TH>
              <TH children={null} />
            </tr>
          </thead>
          <tbody>
            {projects.map(p => (
              <tr key={p.id} className="border-t border-base hover:bg-surface/60">
                <TD>{p.name}</TD>
                <TD>{p.type}</TD>
                <TD>{p.year}</TD>
                <TD>{p.published ? 'Yes' : 'No'}</TD>
                <TD>{new Date(p.updatedAt).toLocaleDateString()}</TD>
                <TD className="space-x-3">
                  <Link href={`/admin/projects/${p.id}`} className="text-indigo-400 hover:underline">Edit</Link>
                  <AdminDeleteButton endpoint={`/api/admin/projects/${p.id}`} confirmMessage="Delete project?" />
                </TD>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TH({ children }: { children: React.ReactNode }) { return <th className="py-3 px-4 font-medium text-dim text-xs uppercase tracking-wide">{children}</th>; }
function TD({ children, className }: { children: React.ReactNode; className?: string }) { return <td className={`py-2 px-4 align-top whitespace-nowrap ${className||''}`}>{children}</td>; }
