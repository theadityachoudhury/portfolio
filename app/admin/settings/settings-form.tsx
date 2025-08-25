"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, Settings, Monitor, Eye, Palette } from 'lucide-react';
import { 
  Field, 
  Input, 
  Checkbox, 
  Button
} from '../components/FormComponents';

interface Settings { 
  id?: string; 
  themeDefault: string; 
  showUnpublished: boolean; 
}

export default function SettingsForm({ settings }: { settings?: Settings }) {
  const router = useRouter();
  const [form, setForm] = useState<Settings>(settings || { 
    themeDefault: 'system', 
    showUnpublished: false 
  });
  const [saving, setSaving] = useState(false); 
  const [error, setError] = useState('');
  
  function update<K extends keyof Settings>(k: K, v: any) { 
    setForm(f => ({ ...f, [k]: v })); 
  }
  
  async function submit(e: React.FormEvent) { 
    e.preventDefault(); 
    setSaving(true); 
    setError('');
    try {
      const res = await fetch('/api/admin/settings', { 
        method: 'PATCH', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify(form) 
      });
      if (!res.ok) throw new Error(await res.text());
      router.refresh();
    } catch (err: any) { 
      setError(err.message || 'Error'); 
    } finally { 
      setSaving(false); 
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold gradient-text-primary">Portfolio Settings</h1>
        <p className="text-[var(--color-text-dim)]">
          Configure global settings for your portfolio
        </p>
      </div>

      {/* Form */}
      <div className="card p-8">
        <form onSubmit={submit} className="space-y-8">
          {error && (
            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Appearance Settings */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Palette className="w-5 h-5 text-[var(--color-accent)]" />
              Appearance
            </h2>
            
            <Field label="Default Theme">
              <div className="grid grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => update('themeDefault', 'light')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    form.themeDefault === 'light'
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/10'
                      : 'border-[var(--color-border)] hover:border-[var(--color-accent)]/50'
                  }`}
                >
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-8 h-8 rounded bg-white border-2 border-gray-200"></div>
                    <span className="text-sm font-medium">Light</span>
                  </div>
                </button>
                
                <button
                  type="button"
                  onClick={() => update('themeDefault', 'dark')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    form.themeDefault === 'dark'
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/10'
                      : 'border-[var(--color-border)] hover:border-[var(--color-accent)]/50'
                  }`}
                >
                  <div className="flex flex-col items-center gap-2">
                    <div className="w-8 h-8 rounded bg-gray-800 border-2 border-gray-600"></div>
                    <span className="text-sm font-medium">Dark</span>
                  </div>
                </button>
                
                <button
                  type="button"
                  onClick={() => update('themeDefault', 'system')}
                  className={`p-4 rounded-lg border-2 transition-all ${
                    form.themeDefault === 'system'
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/10'
                      : 'border-[var(--color-border)] hover:border-[var(--color-accent)]/50'
                  }`}
                >
                  <div className="flex flex-col items-center gap-2">
                    <Monitor className="w-8 h-8 text-[var(--color-text-dim)]" />
                    <span className="text-sm font-medium">System</span>
                  </div>
                </button>
              </div>
            </Field>
          </div>

          {/* Display Settings */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Eye className="w-5 h-5 text-[var(--color-accent)]" />
              Display Options
            </h2>
            
            <div className="p-4 rounded-lg bg-[var(--color-bg-alt)]/30 border border-[var(--color-border)]/30">
              <Checkbox
                label="Show unpublished items"
                checked={form.showUnpublished}
                onChange={e => update('showUnpublished', e.target.checked)}
              />
              <p className="text-xs text-[var(--color-text-dim)] mt-2 ml-6">
                Display projects, experiences, and other items that are marked as unpublished. 
                This is useful for previewing content before making it public.
              </p>
            </div>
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
                  Save Settings
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
