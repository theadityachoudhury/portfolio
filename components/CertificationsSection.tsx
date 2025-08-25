import prisma from '@/lib/prisma';
import { Award, ExternalLink, Calendar } from 'lucide-react';

export default async function CertificationsSection() {
  const items = await prisma.certification.findMany({ orderBy: { order: 'asc' } });
  
  if (!items.length) {
    return (
      <div>
        <div className="resume-header">
          <h2 className="resume-title">Certifications</h2>
        </div>
        <div className="text-center py-8">
          <p className="text-gray-600">Professional certifications will be listed here.</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="resume-header">
        <h2 className="resume-title">Certifications</h2>
      </div>
      
      <div className="space-y-4">
        {items.map((cert) => (
          <div key={cert.id} className="resume-subsection">
            <div className="resume-item-title">{cert.name}</div>
            <div className="resume-item-subtitle">{cert.issuer}</div>
            <div className="resume-item-meta">
              <div className="flex flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Calendar size={14} />
                  <span>{cert.issueDate ? new Date(cert.issueDate).getFullYear() : ''}</span>
                </div>
                {cert.credentialUrl && (
                  <div className="flex items-center gap-1">
                    <ExternalLink size={14} />
                    <a 
                      href={cert.credentialUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      View Certificate
                    </a>
                  </div>
                )}
              </div>
            </div>
            {cert.description && (
              <div className="resume-item-description">
                <p>{cert.description}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
