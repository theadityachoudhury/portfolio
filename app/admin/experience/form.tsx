"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, ArrowLeft, Briefcase, MapPin, Calendar } from 'lucide-react';
import { 
  Field, 
  Input, 
  Textarea, 
  Checkbox, 
  Button, 
  TagInput
} from '../components/FormComponents';

interface ExpDoc { 
  id?: string; 
  company: string; 
  role: string; 
  employmentType?: string; 
  location?: string; 
  startDate?: string; 
  endDate?: string; 
  current: boolean; 
  description?: string; 
  highlights: string[]; 
  tech: string[]; 
  order: number; 
}

export default function ExperienceForm({ experience }: { experience?: ExpDoc }) {
  const router = useRouter();
  const [form, setForm] = useState<ExpDoc>(experience || { 
    company: '', 
    role: '', 
    employmentType: '', 
    location: '', 
    startDate: '', 
    endDate: '', 
    current: false, 
    description: '', 
    highlights: [], 
    tech: [], 
    order: 0 
  });
  const [saving, setSaving] = useState(false); 
  const [error, setError] = useState('');
  
  function update<K extends keyof ExpDoc>(k: K, v: any) { 
    setForm(f => ({ ...f, [k]: v })); 
  }
  
  async function submit(e: React.FormEvent) { 
    e.preventDefault(); 
    setSaving(true); 
    setError('');
    try {
      const method = form.id ? 'PATCH' : 'POST';
      const url = '/api/admin/experience' + (form.id ? '/' + form.id : '');
      const res = await fetch(url, { 
        method, 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify(form) 
      });
      if (!res.ok) throw new Error(await res.text());
      router.push('/admin/experience'); 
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
            {form.id ? 'Edit Experience' : 'Add New Experience'}
          </h1>
          <p className="text-[var(--color-text-dim)]">
            {form.id ? 'Update your work experience details' : 'Add a new work experience entry'}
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
              <Briefcase className="w-5 h-5 text-[var(--color-accent)]" />
              Job Information
            </h2>
            
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Company">
                <Input 
                  value={form.company} 
                  onChange={e => update('company', e.target.value)} 
                  placeholder="Company name"
                  required 
                />
              </Field>
              
              <Field label="Role">
                <Input 
                  value={form.role} 
                  onChange={e => update('role', e.target.value)} 
                  placeholder="Job title"
                  required 
                />
              </Field>
              
              <Field label="Employment Type">
                <Input 
                  value={form.employmentType || ''} 
                  onChange={e => update('employmentType', e.target.value)} 
                  placeholder="Full-time, Part-time, Contract, etc."
                />
              </Field>
              
              <Field label="Location">
                <Input 
                  value={form.location || ''} 
                  onChange={e => update('location', e.target.value)} 
                  placeholder="City, Country / Remote"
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
              label="I currently work here"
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
                placeholder="Brief overview of your role and responsibilities..."
                rows={4}
              />
            </Field>
          </div>

          {/* Highlights */}
          <div className="space-y-6">
            <Field label="Key Achievements & Highlights">
              <TagInput
                tags={form.highlights}
                onAdd={highlight => update('highlights', [...form.highlights, highlight])}
                onRemove={highlight => update('highlights', form.highlights.filter(h => h !== highlight))}
                placeholder="Add an achievement or highlight"
              />
            </Field>
          </div>

          {/* Tech Stack */}
          <div className="space-y-6">
            <Field label="Technologies Used">
              <TagInput
                tags={form.tech}
                onAdd={tech => update('tech', [...form.tech, tech])}
                onRemove={tech => update('tech', form.tech.filter(t => t !== tech))}
                placeholder="Add technology (React, Node.js, etc.)"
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
                  {form.id ? 'Update Experience' : 'Add Experience'}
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

