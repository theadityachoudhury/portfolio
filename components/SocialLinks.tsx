import prisma from '@/lib/prisma';
import { Github, Linkedin, Twitter, Globe, Mail, Download } from 'lucide-react';

const platformIcons: Record<string, any> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  website: Globe,
  email: Mail,
};

export default async function SocialLinks() {
  const profile = await prisma.profile.findFirst();
  const socials = profile?.socials || [];
  
  return (
    <div>
      <div className="resume-header">
        <h2 className="resume-title">Contact & Links</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Contact Information */}
        <div className="resume-subsection">
          <div className="resume-item-title">Get in Touch</div>
          <div className="resume-contact-info">
            <div className="resume-contact-item">
              <Mail size={16} />
              <a href={`mailto:${profile?.contactEmail || 'contact@example.com'}`}>
                {profile?.contactEmail || 'contact@example.com'}
              </a>
            </div>
          </div>
        </div>

        {/* Social Links */}
        {socials.length > 0 && (
          <div className="resume-subsection">
            <div className="resume-item-title">Professional Profiles</div>
            <div className="resume-contact-info">
              {socials.map((social: any, index: number) => {
                const IconComponent = platformIcons[social.platform.toLowerCase()] || Globe;
                return (
                  <div key={index} className="resume-contact-item">
                    <IconComponent size={16} />
                    <a href={social.url} target="_blank" rel="noopener noreferrer">
                      {social.platform}
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Resume Download */}
        <div className="resume-subsection">
          <div className="resume-item-title">Resume</div>
          <div className="resume-contact-info">
            <div className="resume-contact-item">
              <Download size={16} />
              <a href="/resume/Aditya_Narayana_Choudhury.pdf" target="_blank" rel="noopener noreferrer">
                Download PDF Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
