"use client";
import { useState, useTransition } from 'react';

interface Props {
  endpoint: string; // API endpoint to DELETE
  confirmMessage?: string;
  children?: React.ReactNode;
  className?: string;
  onDeleted?: () => void;
}

export default function AdminDeleteButton({ endpoint, confirmMessage='Delete item?', children='Delete', className='', onDeleted }: Props){
  const [pending, startTransition] = useTransition();
  const [error,setError] = useState<string|undefined>();

  async function handle(){
    if(!confirm(confirmMessage)) return;
    setError(undefined);
    try {
      const res = await fetch(endpoint,{ method:'DELETE' });
      if(!res.ok) throw new Error('Delete failed');
      if(onDeleted) onDeleted(); else window.location.reload();
    } catch(e:any){ setError(e.message); }
  }

  return <span className="inline-flex flex-col items-start">
    <button type="button" onClick={()=>startTransition(handle)} disabled={pending} className={`text-red-400 hover:text-red-300 disabled:opacity-50 ${className}`}>{pending? 'Deleting...': children}</button>
    {error && <span className="text-[10px] text-red-500 mt-0.5">{error}</span>}
  </span>;
}
