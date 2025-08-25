import AboutMe from "@/components/AboutMe";
import ExperienceSection from "@/components/ExperienceSection";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import EducationSection from "@/components/EducationSection";
import CertificationsSection from "@/components/CertificationsSection";
import SocialLinks from "@/components/SocialLinks";

export default async function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-900">
      {/* Modern full width resume layout */}
      <div className="w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm shadow-2xl min-h-screen border-t-4 border-indigo-500 dark:border-purple-500">
        {/* Resume content */}
        <div className="px-6 py-12 md:px-12 md:py-16 lg:px-20 xl:px-24">
          {/* Header Section - Full Width */}
          <section className="resume-section">
            <AboutMe />
          </section>
          
          {/* Two Column Layout for Better Space Usage */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Left Column */}
            <div className="space-y-8">
              {/* Professional Experience */}
              <section className="resume-section">
                <ExperienceSection />
              </section>
              
              {/* Projects */}
              <section className="resume-section">
                <Projects />
              </section>
            </div>
            
            {/* Right Column */}
            <div className="space-y-8">
              {/* Technical Skills */}
              <section className="resume-section">
                <TechStack />
              </section>
              
              {/* Education */}
              <section className="resume-section">
                <EducationSection />
              </section>
              
              {/* Certifications */}
              <section className="resume-section">
                <CertificationsSection />
              </section>
            </div>
          </div>

          {/* Contact Information - Full Width */}
          <section className="resume-section">
            <SocialLinks />
          </section>
        </div>
      </div>
    </div>
  );
}
