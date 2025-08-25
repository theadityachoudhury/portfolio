import prisma from '@/lib/prisma';
import { MapPin, Calendar, Building } from 'lucide-react';

export default async function ExperienceSection() {
  const items = await prisma.experience.findMany({ orderBy: { order: 'asc' } });
  
  if (!items.length) {
    return (
      <div>
        <div className="resume-header">
          <h2 className="resume-title">Professional Experience</h2>
        </div>
        <div className="text-center py-8">
          <p className="text-gray-600">Experience information will be updated soon.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="resume-header">
        <h2 className="resume-title">Professional Experience</h2>
      </div>
      
      <div className="space-y-4">
        {items.map((exp) => (
          <div key={exp.id} className="resume-subsection">
            <div className="resume-item-title">{exp.role}</div>
            <div className="resume-item-subtitle">{exp.company}</div>
            <div className="resume-item-meta">
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Calendar size={14} />
                  <span>{exp.startDate ? new Date(exp.startDate).getFullYear() : ''} - {exp.endDate ? new Date(exp.endDate).getFullYear() : 'Present'}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin size={14} />
                  <span>{exp.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Building size={14} />
                  <span>{exp.employmentType}</span>
                </div>
              </div>
            </div>
            <div className="resume-item-description">
              {exp.description && <p className="mb-3">{exp.description}</p>}
              {exp.highlights && exp.highlights.length > 0 && (
                <ul className="space-y-1">
                  {exp.highlights.map((highlight, index) => (
                    <li key={index}>• {highlight}</li>
                  ))}
                </ul>
              )}
              {exp.tech && exp.tech.length > 0 && (
                <div className="resume-tech-stack mt-3">
                  {exp.tech.map((tech, index) => (
                    <span key={index} className="resume-tech-tag">{tech}</span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
