import { notFound } from "next/navigation";
import { ContactFooter } from "@/components/ContactFooter";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroSection } from "@/components/HeroSection";
import { NoticeProvider } from "@/components/NoticeContext";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { TopNav } from "@/components/TopNav";
import { PORTFOLIO_DATA, isLang } from "@/data/portfolio";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const content = PORTFOLIO_DATA[lang];

  return (
    <NoticeProvider content={content}>
      <main className="relative min-h-screen w-full overflow-x-clip">
        <a
          href={`/${lang}#projects`}
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[110] focus:bg-[#0b1623] focus:text-[#f2f1ed] focus:px-4 focus:py-2.5 focus:font-mono focus:text-[11px] focus:font-bold focus:uppercase focus:tracking-[0.18em]"
        >
          {content.meta.skipToContent}
        </a>
        <TopNav lang={lang} content={content} />
        <HeroSection lang={lang} content={content} />
        <ProjectsSection lang={lang} content={content} />
        <ExperienceSection content={content} />
        <SkillsSection content={content} />
        <ContactFooter lang={lang} content={content} />
      </main>
    </NoticeProvider>
  );
}
