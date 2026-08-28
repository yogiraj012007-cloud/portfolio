import fs from "fs";
import path from "path";
import HeroCanvas from "@/components/HeroCanvas";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ScrollUnlocker from "@/components/ScrollUnlocker";

function getFrameFiles(): string[] {
  const framesDir = path.join(process.cwd(), "public", "frames");
  try {
    const files = fs.readdirSync(framesDir);
    return files
      .filter((f) => /\.(jpg|jpeg|png|webp)$/i.test(f))
      .sort();
  } catch {
    return [];
  }
}

export default function Home() {
  const frameFiles = getFrameFiles();
  const totalFrames = frameFiles.length;

  return (
    <>
      <ScrollUnlocker />
      <main>
        <div id="hero-sentinel" style={{ position: 'absolute', top: 0, height: '1px', width: '100%' }} />
        <HeroCanvas totalFrames={totalFrames} frameFiles={frameFiles} />
        <div style={{ height: '100vh', background: '#001021' }} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <EducationSection />
        <ContactSection />
        <Footer />
      </main>
    </>
  );
}

