"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Save, ArrowLeft, Eye, Code, ExternalLink } from 'lucide-react';
import { 
  Field, 
  Input, 
  Textarea, 
  Checkbox, 
  Button, 
  TagInput,
  ArrayInput
} from '../components/FormComponents';

interface ProjectDoc {
  id?: string;
  name: string;
  slug: string;
  type: string;
  techStack: string[];
  year: number;
  shortDescription: string;
  longDescription?: string | null;
  githubUrl?: string | null;
  liveUrl?: string | null;
  heroImage?: string | null;
  published: boolean;
  order: number;
  features: { title: string; details: string[] }[];
  tags: string[];
}

export default function ProjectForm({ project }: { project?: ProjectDoc }) {
  const router = useRouter();
  const [form, setForm] = useState<ProjectDoc>(project || {
    name: '', 
    slug: '', 
    type: 'full-stack', 
    techStack: [], 
    year: new Date().getFullYear(), 
    shortDescription: '', 
    longDescription: '', 
    githubUrl: '', 
    liveUrl: '', 
    heroImage: '', 
    published: true, 
    order: 0, 
    features: [], 
    tags: []
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // Feature form state
  const [featureTitle, setFeatureTitle] = useState('');
  const [featureDetails, setFeatureDetails] = useState('');

  function autoSlug(name: string) {
    return name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }

  function update<K extends keyof ProjectDoc>(key: K, value: ProjectDoc[K]) {
    setForm(f => ({ ...f, [key]: value }));
    if (key === 'name' && !project) {
      setForm(f => ({ ...f, slug: autoSlug(value as string) }));
    }
  }

  function addFeature() {
    if (!featureTitle.trim()) return;
    const detailsArr = featureDetails.split('\n').map(s => s.trim()).filter(Boolean);
    update('features', [...form.features, { title: featureTitle.trim(), details: detailsArr }]);
    setFeatureTitle('');
    setFeatureDetails('');
  }

  function removeFeature(index: number) {
    update('features', form.features.filter((_, i) => i !== index));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const res = await fetch('/api/admin/projects' + (form.id ? '/' + form.id : ''), {
        method: form.id ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      if (!res.ok) throw new Error(await res.text());
      router.push('/admin/projects');
      router.refresh();
    } catch (err: any) {
      setError(err.message || 'Error saving project');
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
            {form.id ? 'Edit Project' : 'Create New Project'}
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            {form.id ? 'Update your project details' : 'Add a new project to your portfolio'}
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
        <form onSubmit={handleSubmit} className="space-y-8">
          {error && (
            <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
              {error}
            </div>
          )}

          {/* Basic Information */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Code className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              Basic Information
            </h2>
            
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="Project Name">
                <Input
                  value={form.name}
                  onChange={e => update('name', e.target.value)}
                  placeholder="Enter project name"
                  required
                />
              </Field>
              
              <Field label="Slug">
                <Input
                  value={form.slug}
                  onChange={e => update('slug', e.target.value)}
                  placeholder="project-slug"
                  required
                />
              </Field>
              
              <Field label="Project Type">
                <Input
                  value={form.type}
                  onChange={e => update('type', e.target.value)}
                  placeholder="full-stack, frontend, backend, etc."
                />
              </Field>
              
              <Field label="Year">
                <Input
                  type="number"
                  value={form.year}
                  onChange={e => update('year', Number(e.target.value))}
                  min="2000"
                  max={new Date().getFullYear() + 1}
                  required
                />
              </Field>
            </div>
          </div>

          {/* URLs */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <ExternalLink className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              Links & Resources
            </h2>
            
            <div className="grid gap-6 md:grid-cols-2">
              <Field label="GitHub URL">
                <Input
                  type="url"
                  value={form.githubUrl || ''}
                  onChange={e => update('githubUrl', e.target.value)}
                  placeholder="https://github.com/username/repo"
                />
              </Field>
              
              <Field label="Live Demo URL">
                <Input
                  type="url"
                  value={form.liveUrl || ''}
                  onChange={e => update('liveUrl', e.target.value)}
                  placeholder="https://your-project.com"
                />
              </Field>
              
              <Field label="Hero Image URL">
                <Input
                  type="url"
                  value={form.heroImage || ''}
                  onChange={e => update('heroImage', e.target.value)}
                  placeholder="https://example.com/image.jpg"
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

          {/* Descriptions */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Eye className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              Content
            </h2>
            
            <Field label="Short Description">
              <Textarea
                value={form.shortDescription}
                onChange={e => update('shortDescription', e.target.value)}
                placeholder="Brief description for project cards..."
                rows={3}
                required
              />
            </Field>
            
            <Field label="Long Description">
              <Textarea
                value={form.longDescription || ''}
                onChange={e => update('longDescription', e.target.value)}
                placeholder="Detailed project description..."
                rows={6}
              />
            </Field>
          </div>

          {/* Tech Stack */}
          <div className="space-y-6">
            <Field label="Tech Stack">
              <TagInput
                tags={form.techStack}
                onAdd={tag => update('techStack', [...form.techStack, tag])}
                onRemove={tag => update('techStack', form.techStack.filter(t => t !== tag))}
                placeholder="Add technology (React, Node.js, etc.)"
              />
            </Field>
          </div>

          {/* Features */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Project Features</h2>
            
            <ArrayInput
              items={form.features}
              onAdd={addFeature}
              onRemove={removeFeature}
              itemRender={(feature, index) => (
                <div key={index}>
                  <h4 className="font-medium text-sm mb-2">{feature.title}</h4>
                  <ul className="list-disc ml-4 space-y-1 text-xs text-gray-600 dark:text-gray-400">
                    {feature.details.map((detail: string, i: number) => (
                      <li key={i}>{detail}</li>
                    ))}
                  </ul>
                </div>
              )}
            />
            
            {/* Add Feature Form */}
            <div className="grid gap-4 md:grid-cols-2 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg border border-gray-200 dark:border-gray-600/50">
              <Field label="Feature Title">
                <Input
                  value={featureTitle}
                  onChange={e => setFeatureTitle(e.target.value)}
                  placeholder="Feature name"
                />
              </Field>
              <div className="md:flex md:items-end">
                <Button
                  type="button"
                  onClick={addFeature}
                  disabled={!featureTitle.trim()}
                  variant="secondary"
                  size="md"
                  className="w-full md:w-auto"
                >
                  Add Feature
                </Button>
              </div>
              <div className="md:col-span-2">
                <Field label="Feature Details (one per line)">
                  <Textarea
                    value={featureDetails}
                    onChange={e => setFeatureDetails(e.target.value)}
                    placeholder="Feature detail 1&#10;Feature detail 2&#10;Feature detail 3"
                    rows={4}
                  />
                </Field>
              </div>
            </div>
          </div>

          {/* Tags */}
          <div className="space-y-6">
            <Field label="Project Tags">
              <TagInput
                tags={form.tags}
                onAdd={tag => update('tags', [...form.tags, tag])}
                onRemove={tag => update('tags', form.tags.filter(t => t !== tag))}
                placeholder="Add tag (featured, personal, etc.)"
              />
            </Field>
          </div>

          {/* Settings */}
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">Settings</h2>
            <Checkbox
              label="Publish this project"
              checked={form.published}
              onChange={e => update('published', e.target.checked)}
            />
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
                  {form.id ? 'Update Project' : 'Create Project'}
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

