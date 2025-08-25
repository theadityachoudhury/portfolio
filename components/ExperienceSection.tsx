import prisma from '@/lib/prisma';
import SectionName from './SectionName';
import { MapPin, Calendar, Building, Briefcase } from 'lucide-react';

export default async function ExperienceSection() {
  const items = await prisma.experience.findMany({ orderBy: { order: 'asc' } });
  
  if (!items.length) {
    return (
      <section className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <SectionName name="Experience" side="right" />
        <div className="text-center py-16">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-gray-500 to-gray-700 rounded-2xl flex items-center justify-center">
            <Briefcase className="w-12 h-12 text-white" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Experience coming soon</h3>
          <p className="text-[var(--color-text-dim)]">Currently building amazing projects and gaining experience!</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20">
      <SectionName name="Experience" side="right" />
      
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 lg:left-1/2 lg:-translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500"></div>
        
        <div className="space-y-12">
          {items.map((exp, index) => (
            <div 
              key={exp.id} 
              className={`relative flex ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center`}
            >
              {/* Timeline dot */}
              <div className="absolute left-4 lg:left-1/2 lg:-translate-x-1/2 w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full border-4 border-[var(--color-bg)] shadow-lg flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>

              {/* Experience card */}
              <div className={`ml-16 lg:ml-0 lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-16' : 'lg:pl-16'}`}>
                <div className="card p-8 group hover:scale-105 transition-all duration-500">
                  {/* Header */}
                  <div className="mb-6">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div>
                        <h3 className="text-xl lg:text-2xl font-bold gradient-text-primary group-hover:gradient-text-secondary transition-all duration-300">
                          {exp.role}
                        </h3>
                        <div className="flex items-center gap-2 mt-2">
                          <Building size={16} className="text-[var(--color-accent)]" />
                          <span className="text-[var(--color-text-dim)] font-medium">{exp.company}</span>
                        </div>
                      </div>
                      
                      <div className="text-right text-sm">
                        <div className="flex items-center gap-1 text-[var(--color-text-dim)] mb-1">
                          <Calendar size={12} />
                          <span>{formatRange(exp.startDate, exp.endDate, exp.current)}</span>
                        </div>
                        {exp.location && (
                          <div className="flex items-center gap-1 text-[var(--color-text-dim)]">
                            <MapPin size={12} />
                            <span>{exp.location}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Type badge */}
                    <div className="inline-flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-600/30 rounded-full text-sm">
                      <Briefcase size={12} />
                      <span>Professional Experience</span>
                    </div>
                  </div>

                  {/* Description */}
                  {exp.description && (
                    <p className="text-[var(--color-text-dim)] leading-relaxed mb-6">
                      {exp.description}
                    </p>
                  )}

                  {/* Highlights */}
                  {!!exp.highlights.length && (
                    <div className="mb-6">
                      <h4 className="text-sm font-semibold mb-3 text-[var(--color-text)]">Key Achievements</h4>
                      <ul className="space-y-2">
                        {exp.highlights.map((highlight, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-[var(--color-text-dim)] leading-relaxed">
                            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 mt-2 flex-shrink-0"></div>
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Technologies */}
                  {!!exp.tech.length && (
                    <div>
                      <h4 className="text-sm font-semibold mb-3 text-[var(--color-text)]">Technologies Used</h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.tech.map((tech, i) => (
                          <span 
                            key={i} 
                            className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-[var(--color-surface)]/50 border border-[var(--color-border)]/50 group-hover:border-[var(--color-accent)]/50 group-hover:bg-[var(--color-accent)]/10 transition-all duration-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function formatRange(start?: Date | null, end?: Date | null, current?: boolean) {
  const fmt = (d?: Date | null) => d ? new Date(d).toLocaleDateString(undefined, { month: 'short', year: 'numeric' }) : '—';
  return `${fmt(start)} – ${current ? 'Present' : fmt(end)}`;
}
