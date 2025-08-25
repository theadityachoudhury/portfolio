import prisma from '@/lib/prisma';
import { Github, Linkedin, Twitter, Globe, Mail, ExternalLink } from 'lucide-react';

const platformIcons: Record<string, any> = {
  github: Github,
  linkedin: Linkedin,
  twitter: Twitter,
  website: Globe,
  email: Mail,
  default: ExternalLink,
};

export default async function SocialLinks() {
  const profile = await prisma.profile.findFirst();
  const socials = profile?.socials || [];
  
  return (
    <footer className="relative">
      {/* Decorative gradient line */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent mb-16"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="text-center space-y-12">
          {/* Main CTA */}
          <div className="space-y-6">
            <h2 className="text-3xl lg:text-4xl font-bold gradient-text-primary">
              Let's Connect & Build Something Amazing
            </h2>
            <p className="text-[var(--color-text-dim)] text-lg max-w-2xl mx-auto leading-relaxed">
              I'm always excited to collaborate on innovative projects and discuss new opportunities. 
              Let's turn ideas into reality together.
            </p>
          </div>

          {/* Contact buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`mailto:${profile?.contactEmail || 'aditya@example.com'}`}
              className="btn-primary group"
            >
              <Mail size={18} className="group-hover:rotate-12 transition-transform duration-300" />
              <span>Get In Touch</span>
            </a>
            <a
              href="/resume/Aditya_Narayana_Choudhury.pdf"
              target="_blank"
              className="btn-secondary"
            >
              <span>Download Resume</span>
              <ExternalLink size={16} />
            </a>
          </div>

          {/* Social links */}
          {socials.length > 0 && (
            <div className="space-y-6">
              <h3 className="text-lg font-semibold text-[var(--color-text)]">Find me on</h3>
              <div className="flex flex-wrap gap-4 justify-center">
                {socials.map((social, i) => {
                  const IconComponent = platformIcons[social.platform.toLowerCase()] || platformIcons.default;
                  return (
                    <a
                      key={i}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-3 px-6 py-3 rounded-lg bg-[var(--color-surface)]/50 border border-[var(--color-border)]/50 hover:border-[var(--color-accent)]/50 hover:bg-[var(--color-accent)]/10 transition-all duration-300"
                    >
                      <IconComponent size={20} className="text-[var(--color-text-dim)] group-hover:text-[var(--color-accent)] transition-colors duration-300" />
                      <span className="font-medium capitalize group-hover:text-[var(--color-text)] transition-colors duration-300">
                        {social.platform}
                      </span>
                      <ExternalLink size={14} className="text-[var(--color-text-dim)] group-hover:text-[var(--color-accent)] opacity-0 group-hover:opacity-100 transition-all duration-300" />
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {/* Footer note */}
          <div className="pt-12 border-t border-[var(--color-border)]/30 space-y-4">
            <p className="text-sm text-[var(--color-text-dim)]">
              Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
            </p>
            <p className="text-xs text-[var(--color-text-dim)]">
              © {new Date().getFullYear()} Aditya Choudhury. All rights reserved.
            </p>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-gradient-to-t from-blue-600/5 to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-gradient-to-t from-purple-600/5 to-transparent rounded-full blur-3xl"></div>
      </div>
    </footer>
  );
}
