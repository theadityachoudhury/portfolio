import Navbar from "@/components/Navbar";
import AboutMe from "@/components/AboutMe";
import Projects from "@/components/Projects";
import TechStack from "@/components/TechStack";
import ExperienceSection from "@/components/ExperienceSection";
import EducationSection from "@/components/EducationSection";
import CertificationsSection from "@/components/CertificationsSection";
import SocialLinks from "@/components/SocialLinks";

export default async function Home() {
  return (
    <div className="relative">
      {/* Background decorations */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-to-r from-green-600/15 to-blue-600/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-gradient-to-r from-purple-600/10 to-pink-600/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>
      
      {/* Main content */}
      <div className="relative z-10">
        <Navbar />
        
        {/* Hero section with better spacing */}
        <main className="space-y-2">
          <section className="min-h-[50vh] flex items-center">
            <AboutMe />
          </section>
          
          <section className="fade-in-up">
            <TechStack />
          </section>
          
          <section className="fade-in-up">
            <Projects />
          </section>
          
          <section className="fade-in-up">
            <ExperienceSection />
          </section>
          
          <section className="fade-in-up">
            <EducationSection />
          </section>
          
          <section className="fade-in-up">
            <CertificationsSection />
          </section>
          
          <section className="fade-in-up">
            <SocialLinks />
          </section>
        </main>
      </div>
    </div>
  );
}
