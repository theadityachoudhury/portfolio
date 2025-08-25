import prisma from '@/lib/prisma';
import SectionName from './SectionName';
import { Award, ExternalLink, Calendar, Building } from 'lucide-react';

export default async function CertificationsSection() {
  const items = await prisma.certification.findMany({ orderBy: { order: 'asc' } });
  
  if (!items.length) {
    return (
      <section className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <SectionName name="Certifications" side="right" />
        <div className="text-center py-16">
          <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-gray-500 to-gray-700 rounded-2xl flex items-center justify-center">
            <Award className="w-12 h-12 text-white" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Certifications coming soon</h3>
          <p className="text-[var(--color-text-dim)]">Currently working on obtaining professional certifications!</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20">
      <SectionName name="Certifications" side="right" />
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((cert, index) => (
          <div 
            key={cert.id} 
            className="card p-6 group hover:scale-105 transition-all duration-500"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Header */}
            <div className="mb-4">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-white" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-lg leading-tight gradient-text-primary group-hover:gradient-text-secondary transition-all duration-300 mb-1">
                    {cert.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-[var(--color-text-dim)]">
                    <Building size={14} />
                    <span>{cert.issuer}</span>
                  </div>
                </div>
              </div>

              {/* Issue date */}
              {cert.issueDate && (
                <div className="flex items-center gap-2 text-sm text-[var(--color-text-dim)] mb-3">
                  <Calendar size={14} />
                  <span>Issued {new Date(cert.issueDate).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</span>
                </div>
              )}
            </div>

            {/* Description */}
            {cert.description && (
              <p className="text-sm text-[var(--color-text-dim)] leading-relaxed mb-4">
                {cert.description}
              </p>
            )}

            {/* Credential link */}
            {cert.credentialUrl && (
              <div className="pt-4 border-t border-[var(--color-border)]/30">
                <a 
                  href={cert.credentialUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm text-[var(--color-accent)] hover:text-[var(--color-accent-hover)] transition-colors duration-300"
                >
                  <ExternalLink size={14} />
                  <span>View Credential</span>
                </a>
              </div>
            )}

            {/* Verification badge */}
            <div className="absolute top-4 right-4">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-sm"></div>
            </div>
          </div>
        ))}
      </div>
      
      {/* Stats or additional info */}
      <div className="text-center mt-12">
        <div className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-yellow-600/20 to-orange-600/20 border border-yellow-600/30 rounded-full text-sm text-[var(--color-text-dim)]">
          <Award size={16} className="text-yellow-500" />
          <span>{items.length} Professional Certification{items.length > 1 ? 's' : ''}</span>
        </div>
      </div>
    </section>
  );
}
