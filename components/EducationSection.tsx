import prisma from '@/lib/prisma';
import SectionName from './SectionName';
import { GraduationCap, Calendar, Award } from 'lucide-react';

export default async function EducationSection() {
  const items = await prisma.education.findMany({ orderBy: { order: 'asc' } });
  
  if (!items.length) {
    return (
      <section className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <SectionName name="Education" side="left" />
        <div className="text-center py-16">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-gray-500 to-gray-700 rounded-2xl flex items-center justify-center">
            <GraduationCap className="w-12 h-12 text-white" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Education details coming soon</h3>
          <p className="text-[var(--color-text-dim)]">Currently updating education information!</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20">
      <SectionName name="Education" side="left" />
      
      <div className="grid gap-8 md:grid-cols-2">
        {items.map((edu, index) => (
          <div 
            key={edu.id} 
            className="card p-8 group hover:scale-105 transition-all duration-500"
            style={{ animationDelay: `${index * 150}ms` }}
          >
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-xl font-bold gradient-text-primary group-hover:gradient-text-secondary transition-all duration-300">
                    {edu.institution}
                  </h3>
                  <p className="text-[var(--color-text-dim)] mt-1">
                    {edu.degree}
                    {edu.field && (
                      <span className="text-[var(--color-text)]"> · {edu.field}</span>
                    )}
                  </p>
                </div>
              </div>

              {/* Date */}
              <div className="flex items-center gap-1 text-sm text-[var(--color-text-dim)]">
                <Calendar size={14} />
                <span>{formatRange(edu.startDate, edu.endDate, edu.current)}</span>
              </div>
            </div>

            {/* Description */}
            {edu.description && (
              <p className="text-[var(--color-text-dim)] leading-relaxed mb-6">
                {edu.description}
              </p>
            )}

            {/* Highlights */}
            {!!edu.highlights.length && (
              <div className="space-y-3">
                <h4 className="text-sm font-semibold text-[var(--color-text)] flex items-center gap-2">
                  <Award size={14} className="text-[var(--color-accent)]" />
                  Achievements & Highlights
                </h4>
                <ul className="space-y-2">
                  {edu.highlights.map((highlight, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-[var(--color-text-dim)] leading-relaxed">
                      <div className="w-2 h-2 rounded-full bg-gradient-to-r from-green-500 to-blue-500 mt-2 flex-shrink-0"></div>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function formatRange(start?: Date | null, end?: Date | null, current?: boolean) {
  const fmt = (d?: Date | null) => d ? new Date(d).toLocaleDateString(undefined, { month: 'short', year: 'numeric' }) : '—';
  return `${fmt(start)} – ${current ? 'Present' : fmt(end)}`;
}
