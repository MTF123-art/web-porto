import { ContactFooter } from "@/components/ContactFooter";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { TopNav } from "@/components/TopNav";

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-x-clip">
      <TopNav />
      <HeroSection />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactFooter />
    </main>
  );
}
