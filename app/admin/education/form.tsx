"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, ArrowLeft, GraduationCap, Calendar, Award } from 'lucide-react';
import { 
  Field, 
  Input, 
  Textarea, 
  Checkbox, 
  Button, 
  TagInput
} from '../components/FormComponents';

interface EdDoc { 
  id?: string; 
  institution: string; 
  degree?: string; 
  field?: string; 
  startDate?: string; 
  endDate?: string; 
  current: boolean; 
  description?: string; 
  highlights: string[]; 
  order: number; 
}

export default function EducationForm({ education }: { education?: EdDoc }) {
  const router = useRouter();
  const [form, setForm] = useState<EdDoc>(education || { 
    institution: '', 
    degree: '', 
    field: '', 
    startDate: '', 
    endDate: '', 
    current: false, 
    description: '', 
    highlights: [], 
    order: 0 
  });
  const [saving, setSaving] = useState(false); 
  const [error, setError] = useState('');
  
  function update<K extends keyof EdDoc>(k: K, v: any) { 
    setForm(f => ({ ...f, [k]: v })); 
  }
  
  async function submit(e: React.FormEvent) { 
    e.preventDefault(); 
    setSaving(true); 
    setError('');
    try {
      const method = form.id ? 'PATCH' : 'POST';
      const url = '/api/admin/education' + (form.id ? '/' + form.id : '');
      const res = await fetch(url, { 
        method, 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify(form) 
      });
      if (!res.ok) throw new Error(await res.text());
      router.push('/admin/education'); 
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
            {form.id ? 'Edit Education' : 'Add New Education'}
          </h1>
          <p className="text-[var(--color-text-dim)]">
            {form.id ? 'Update your education details' : 'Add a new education entry'}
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
              <GraduationCap className="w-5 h-5 text-[var(--color-accent)]" />
              Education Details
            </h2>
            
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Institution">
                <Input 
                  value={form.institution} 
                  onChange={e => update('institution', e.target.value)} 
                  placeholder="University or school name"
                  required 
                />
              </Field>
              
              <Field label="Degree">
                <Input 
                  value={form.degree || ''} 
                  onChange={e => update('degree', e.target.value)} 
                  placeholder="Bachelor's, Master's, etc."
                />
              </Field>
              
              <Field label="Field of Study">
                <Input 
                  value={form.field || ''} 
                  onChange={e => update('field', e.target.value)} 
                  placeholder="Computer Science, Engineering, etc."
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

          {/* Timeline */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[var(--color-accent)]" />
              Timeline
            </h2>
            
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Start Date">
                <Input 
                  type="month" 
                  value={form.startDate || ''} 
                  onChange={e => update('startDate', e.target.value)} 
                />
              </Field>
              
              <Field label="End Date">
                <Input 
                  type="month" 
                  value={form.endDate || ''} 
                  onChange={e => update('endDate', e.target.value)} 
                  disabled={form.current}
                />
              </Field>
            </div>
            
            <Checkbox
              label="I currently study here"
              checked={form.current}
              onChange={e => update('current', e.target.checked)}
            />
          </div>

          {/* Description */}
          <div className="space-y-6">
            <Field label="Description">
              <Textarea
                value={form.description || ''}
                onChange={e => update('description', e.target.value)}
                placeholder="Brief description of your studies, achievements, etc..."
                rows={4}
              />
            </Field>
          </div>

          {/* Highlights */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Award className="w-5 h-5 text-[var(--color-accent)]" />
              Highlights & Achievements
            </h2>
            
            <Field label="Key Highlights">
              <TagInput
                tags={form.highlights}
                onAdd={highlight => update('highlights', [...form.highlights, highlight])}
                onRemove={highlight => update('highlights', form.highlights.filter(h => h !== highlight))}
                placeholder="Add an achievement or highlight"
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
                  {form.id ? 'Update Education' : 'Add Education'}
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
