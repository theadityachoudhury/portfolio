import prisma from '@/lib/prisma';
import { GraduationCap, Calendar } from 'lucide-react';

export default async function EducationSection() {
  const items = await prisma.education.findMany({ orderBy: { order: 'asc' } });
  
  if (!items.length) {
    return (
      <div>
        <div className="resume-header">
          <h2 className="resume-title">Education</h2>
        </div>
        <div className="text-center py-8">
          <p className="text-gray-600">Education information will be updated soon.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="resume-header">
        <h2 className="resume-title">Education</h2>
      </div>
      
      <div className="space-y-4">
        {items.map((edu) => (
          <div key={edu.id} className="resume-subsection">
            <div className="resume-item-title">{edu.degree}</div>
            <div className="resume-item-subtitle">{edu.institution}</div>
            {edu.field && (
              <div className="text-gray-600 text-sm mb-2">{edu.field}</div>
            )}
            <div className="resume-item-meta">
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Calendar size={14} />
                  <span>
                    {edu.startDate ? new Date(edu.startDate).getFullYear() : ''} - {edu.endDate ? new Date(edu.endDate).getFullYear() : edu.current ? 'Present' : ''}
                  </span>
                </div>
              </div>
            </div>
            {edu.description && (
              <div className="resume-item-description">
                <p>{edu.description}</p>
              </div>
            )}
            {edu.highlights && edu.highlights.length > 0 && (
              <div className="resume-item-description">
                <ul className="space-y-1">
                  {edu.highlights.map((highlight, index) => (
                    <li key={index}>• {highlight}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
