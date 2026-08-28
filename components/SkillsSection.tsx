"use client";

import SectionHeading from "./SectionHeading";
import { skillCategories } from "@/lib/data";
import { useInViewAnimation } from "@/hooks/useInViewAnimation";

export default function SkillsSection() {
  const categoryRefs = [
    useInViewAnimation(),
    useInViewAnimation(),
    useInViewAnimation(),
    useInViewAnimation(),
  ];

  return (
    <section id="skills" className="relative z-10 section-padding" style={{ background: '#FFFFFF', minHeight: '100vh', width: '100%' }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title={<>Technical <span className="font-mondwest font-normal">Skills</span></>}
          subtitle="Technologies and domains I work with"
          headingColor="#000000"
          subtitleColor="#1A1A2E"
          style={{
            fontSize: 'clamp(3.3rem, 7.7vw, 6.6rem)',
            letterSpacing: '0.065em',
            fontWeight: 700,
            fontFamily: "'Times New Roman', Times, serif",
          }}
        />

        <div className="flex flex-col gap-4">
          {skillCategories.map((category, catIndex) => (
            <div
              key={category.category}
              ref={categoryRefs[catIndex]}
              className="p-8 opacity-0"
              style={{
                animationDelay: `${0.1 * (catIndex + 1)}s`,
                background: 'rgba(10,15,46,0.03)',
                border: '1px solid rgba(10,15,46,0.1)',
                borderRadius: '24px',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                boxShadow: '0 1px 2px rgba(10,15,46,0.06), 0 4px 16px rgba(10,15,46,0.08), 0 9px 32px rgba(10,15,46,0.04), inset 0 1px 0 rgba(255,255,255,0.8)',
              }}
            >
              <h3 className="text-xs font-semibold uppercase tracking-[0.15em] mb-6" style={{ color: '#3A7BD5' }}>
                {category.category}
              </h3>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className="inline-flex items-center transition-colors duration-300"
                    style={{
                      padding: '0.4rem 1.1rem',
                      borderRadius: '999px',
                      border: '1px solid rgba(0, 0, 0, 0.15)',
                      background: 'rgba(0, 0, 0, 0.04)',
                      color: '#000000',
                      fontSize: '0.875rem',
                      backdropFilter: 'blur(8px)',
                      WebkitBackdropFilter: 'blur(8px)',
                    }}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
