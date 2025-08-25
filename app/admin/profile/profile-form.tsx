"use client";
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, User, MapPin, Link, Mail, FileText } from 'lucide-react';
import { 
  Field, 
  Input, 
  Textarea, 
  Button, 
  ArrayInput
} from '../components/FormComponents';

interface SocialLink { 
  platform: string; 
  url: string; 
  handle?: string; 
}

interface ProfileDoc {
  id?: string;
  name: string;
  headline?: string;
  roles: string[];
  aboutBullets: string[];
  currentCompany?: string;
  location?: string;
  avatar?: string;
  resumeUrl?: string;
  contactEmail?: string;
  socials: SocialLink[];
}

export default function ProfileForm({ profile }: { profile?: ProfileDoc }) {
  const router = useRouter();
  const [form, setForm] = useState<ProfileDoc>(profile || { 
    name: '', 
    headline: '', 
    roles: [], 
    aboutBullets: [], 
    currentCompany: '', 
    location: '', 
    avatar: '', 
    resumeUrl: '', 
    contactEmail: '', 
    socials: [] 
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // Social form state
  const [socialPlatform, setSocialPlatform] = useState('');
  const [socialUrl, setSocialUrl] = useState('');
  const [socialHandle, setSocialHandle] = useState('');

  function update<K extends keyof ProfileDoc>(k: K, v: any) { 
    setForm(f => ({ ...f, [k]: v })); 
  }

  function updateArray(key: 'roles' | 'aboutBullets', value: string) {
    const arr = value.split('\n').map(s => s.trim()).filter(Boolean);
    update(key, arr);
  }

  function addSocial() { 
    if (!socialPlatform.trim() || !socialUrl.trim()) return;
    const newSocial = {
      platform: socialPlatform.trim(),
      url: socialUrl.trim(),
      handle: socialHandle.trim() || undefined
    };
    update('socials', [...form.socials, newSocial]); 
    setSocialPlatform('');
    setSocialUrl('');
    setSocialHandle('');
  }

  function removeSocial(i: number) { 
    update('socials', form.socials.filter((_, idx) => idx !== i)); 
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault(); 
    setSaving(true); 
    setError('');
    try {
      const res = await fetch('/api/admin/profile', { 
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

  useEffect(() => { 
    setForm(profile || form); 
  }, [profile]);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-3xl font-bold gradient-text-primary">Profile Settings</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Update your personal information and social links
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

          {/* Basic Information */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <User className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              Basic Information
            </h2>
            
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Full Name">
                <Input 
                  value={form.name} 
                  onChange={e => update('name', e.target.value)} 
                  placeholder="Your full name"
                  required 
                />
              </Field>
              
              <Field label="Professional Headline">
                <Input 
                  value={form.headline || ''} 
                  onChange={e => update('headline', e.target.value)} 
                  placeholder="Full Stack Developer, etc."
                />
              </Field>
              
              <Field label="Current Company">
                <Input 
                  value={form.currentCompany || ''} 
                  onChange={e => update('currentCompany', e.target.value)} 
                  placeholder="Company name"
                />
              </Field>
              
              <Field label="Location">
                <Input 
                  value={form.location || ''} 
                  onChange={e => update('location', e.target.value)} 
                  placeholder="City, Country"
                />
              </Field>
            </div>
          </div>

          {/* Contact & Links */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Mail className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              Contact & Resources
            </h2>
            
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Contact Email">
                <Input 
                  type="email"
                  value={form.contactEmail || ''} 
                  onChange={e => update('contactEmail', e.target.value)} 
                  placeholder="your@email.com"
                />
              </Field>
              
              <Field label="Resume URL">
                <Input 
                  type="url"
                  value={form.resumeUrl || ''} 
                  onChange={e => update('resumeUrl', e.target.value)} 
                  placeholder="https://example.com/resume.pdf"
                />
              </Field>
              
              <div className="md:col-span-2">
                <Field label="Avatar URL">
                  <Input 
                    type="url"
                    value={form.avatar || ''} 
                    onChange={e => update('avatar', e.target.value)} 
                    placeholder="https://example.com/avatar.jpg"
                  />
                </Field>
              </div>
            </div>
          </div>

          {/* About Content */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              About Content
            </h2>
            
            <Field label="Professional Roles (one per line)">
              <Textarea
                value={form.roles.join('\n')}
                onChange={e => updateArray('roles', e.target.value)}
                placeholder="Web Developer&#10;Software Developer&#10;UI/UX Designer"
                rows={4}
              />
            </Field>
            
            <Field label="About Bullets (one per line)">
              <Textarea
                value={form.aboutBullets.join('\n')}
                onChange={e => updateArray('aboutBullets', e.target.value)}
                placeholder="CS Student at University&#10;Building scalable applications&#10;Passionate about technology"
                rows={6}
              />
            </Field>
          </div>

          {/* Social Links */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Link className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              Social Links
            </h2>
            
            <ArrayInput
              items={form.socials}
              onAdd={addSocial}
              onRemove={removeSocial}
              itemRender={(social, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="font-medium text-sm">{social.platform}</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400 break-all">{social.url}</p>
                    {social.handle && (
                      <p className="text-xs text-gray-600 dark:text-gray-400">@{social.handle}</p>
                    )}
                  </div>
                </div>
              )}
            />
            
            {/* Add Social Form */}
            <div className="grid gap-4 md:grid-cols-3 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600/50">
              <Field label="Platform">
                <Input
                  value={socialPlatform}
                  onChange={e => setSocialPlatform(e.target.value)}
                  placeholder="GitHub, LinkedIn, etc."
                />
              </Field>
              <Field label="URL">
                <Input
                  value={socialUrl}
                  onChange={e => setSocialUrl(e.target.value)}
                  placeholder="https://..."
                />
              </Field>
              <Field label="Handle (Optional)">
                <Input
                  value={socialHandle}
                  onChange={e => setSocialHandle(e.target.value)}
                  placeholder="username"
                />
              </Field>
              <div className="md:col-span-3">
                <Button
                  type="button"
                  onClick={addSocial}
                  disabled={!socialPlatform.trim() || !socialUrl.trim()}
                  variant="secondary"
                  size="md"
                >
                  Add Social Link
                </Button>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex gap-4 pt-6 border-t border-gray-200 dark:border-gray-700/50">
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
                  Save Profile
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
