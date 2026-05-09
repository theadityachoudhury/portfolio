import Navbar from "@/components/Navbar";
import AboutMe from "@/components/AboutMe";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <AboutMe />
      <ExperienceTimeline />
      <TechStack />
      <Projects />
      <ContactSection />
    </div>
  );
}
