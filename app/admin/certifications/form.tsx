"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, ArrowLeft, Award, Calendar, ExternalLink } from 'lucide-react';
import { 
  Field, 
  Input, 
  Textarea, 
  Button
} from '../components/FormComponents';

interface CertDoc { 
  id?: string; 
  name: string; 
  issuer?: string; 
  issueDate?: string; 
  expiryDate?: string; 
  credentialId?: string; 
  credentialUrl?: string; 
  description?: string; 
  order: number; 
}

export default function CertificationForm({ certification }: { certification?: CertDoc }) {
  const router = useRouter();
  const [form, setForm] = useState<CertDoc>(certification || { 
    name: '', 
    issuer: '', 
    issueDate: '', 
    expiryDate: '', 
    credentialId: '', 
    credentialUrl: '', 
    description: '', 
    order: 0 
  });
  const [saving, setSaving] = useState(false); 
  const [error, setError] = useState('');
  
  function update<K extends keyof CertDoc>(k: K, v: any) { 
    setForm(f => ({ ...f, [k]: v })); 
  }
  
  async function submit(e: React.FormEvent) { 
    e.preventDefault(); 
    setSaving(true); 
    setError('');
    try {
      const method = form.id ? 'PATCH' : 'POST';
      const url = '/api/admin/certifications' + (form.id ? '/' + form.id : '');
      const res = await fetch(url, { 
        method, 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify(form) 
      });
      if (!res.ok) throw new Error(await res.text());
      router.push('/admin/certifications'); 
      router.refresh();
    } catch (err: any) { 
      setError(err.message || 'Error'); 
    } finally { 
      setSaving(false); 
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold gradient-text-primary">
            {form.id ? 'Edit Certification' : 'Add New Certification'}
          </h1>
          <p className="text-[var(--color-text-dim)]">
            {form.id ? 'Update your certification details' : 'Add a new certification entry'}
          </p>
        </div>
        <Button
          type="button"
          onClick={() => router.back()}
          variant="ghost"
        >
          <ArrowLeft size={16} />
          Back
        </Button>
      </div>

      {/* Form */}
      <div className="card p-8">
        <form onSubmit={submit} className="space-y-8">
          {error && (
            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Basic Information */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Award className="w-5 h-5 text-[var(--color-accent)]" />
              Certification Details
            </h2>
            
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Certification Name">
                <Input 
                  value={form.name} 
                  onChange={e => update('name', e.target.value)} 
                  placeholder="AWS Certified Solutions Architect"
                  required 
                />
              </Field>
              
              <Field label="Issuing Organization">
                <Input 
                  value={form.issuer || ''} 
                  onChange={e => update('issuer', e.target.value)} 
                  placeholder="Amazon Web Services, Microsoft, etc."
                />
              </Field>
              
              <Field label="Credential ID">
                <Input 
                  value={form.credentialId || ''} 
                  onChange={e => update('credentialId', e.target.value)} 
                  placeholder="Certificate/Badge ID"
                />
              </Field>
              
              <Field label="Display Order">
                <Input 
                  type="number" 
                  value={form.order} 
                  onChange={e => update('order', Number(e.target.value))} 
                  min="0"
                  placeholder="0"
                />
              </Field>
            </div>
          </div>

          {/* Dates */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[var(--color-accent)]" />
              Validity Period
            </h2>
            
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Issue Date">
                <Input 
                  type="date" 
                  value={form.issueDate || ''} 
                  onChange={e => update('issueDate', e.target.value)} 
                />
              </Field>
              
              <Field label="Expiry Date">
                <Input 
                  type="date" 
                  value={form.expiryDate || ''} 
                  onChange={e => update('expiryDate', e.target.value)} 
                />
              </Field>
            </div>
          </div>

          {/* Links */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <ExternalLink className="w-5 h-5 text-[var(--color-accent)]" />
              Verification
            </h2>
            
            <Field label="Credential URL">
              <Input 
                type="url"
                value={form.credentialUrl || ''} 
                onChange={e => update('credentialUrl', e.target.value)} 
                placeholder="https://verify.certificate-provider.com/..."
              />
            </Field>
          </div>

          {/* Description */}
          <div className="space-y-6">
            <Field label="Description">
              <Textarea
                value={form.description || ''}
                onChange={e => update('description', e.target.value)}
                placeholder="Brief description of what this certification covers..."
                rows={4}
              />
            </Field>
          </div>

          {/* Submit */}
          <div className="flex gap-4 pt-6 border-t border-[var(--color-border)]/30">
            <Button
              type="submit"
              disabled={saving}
              size="lg"
            >
              {saving ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={16} />
                  {form.id ? 'Update Certification' : 'Add Certification'}
                </>
              )}
            </Button>
            
            <Button
              type="button"
              variant="secondary"
              onClick={() => router.back()}
              disabled={saving}
              size="lg"
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
