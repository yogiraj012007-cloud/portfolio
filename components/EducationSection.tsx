"use client";

import SectionHeading from "./SectionHeading";
import { education } from "@/lib/data";
import { useInViewAnimation } from "@/hooks/useInViewAnimation";

export default function EducationSection() {
  const containerRef = useInViewAnimation();
  const cardRef = useInViewAnimation();
  
  // Pre-allocate refs for static 5 items
  const focusAreaRefs = [
    useInViewAnimation(),
    useInViewAnimation(),
    useInViewAnimation(),
    useInViewAnimation(),
    useInViewAnimation(),
  ];

  return (
    <section
      id="education"
      className="relative z-10"
      style={{
        padding: '5rem 2rem',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#FFFFFF',
        width: '100%',
      }}
    >
      <div className="max-w-4xl w-full mx-auto">
        <div ref={containerRef} className="opacity-0" style={{ animationDelay: "0s" }}>
          <SectionHeading
            title={<span className="font-mondwest font-normal">Education</span>}
            subtitle="My academic journey"
            headingColor="#000000"
            subtitleColor="#1A1A2E"
            style={{
              fontSize: 'clamp(3.3rem, 7.7vw, 6.6rem)',
              letterSpacing: '0.065em',
              fontWeight: 700,
              fontFamily: "'Times New Roman', Times, serif",
            }}
          />
        </div>

        <div className="relative">
          <div
            ref={cardRef}
            className="opacity-0 mx-auto"
            style={{
              animationDelay: '0.2s',
              background: 'rgba(10,15,46,0.03)',
              border: '1px solid rgba(10,15,46,0.1)',
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)',
              boxShadow: '0 1px 2px rgba(10,15,46,0.06), 0 4px 16px rgba(10,15,46,0.08), inset 0 1px 0 rgba(255,255,255,0.8)',
              width: '100%',
              maxWidth: '800px',
              padding: '3.5rem',
              borderRadius: '24px',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Degree */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
              <h3
                style={{
                  color: '#000000',
                  fontSize: '1.6rem',
                  fontWeight: 700,
                }}
              >
                {education.degree}
              </h3>
              <span
                className="font-mono text-accent-blue"
                style={{
                  fontSize: '1rem',
                }}
              >
                {education.duration}
              </span>
            </div>

            {/* Institution */}
            <p
              className="mb-1"
              style={{
                color: '#1A1A2E',
                fontSize: '1.1rem',
              }}
            >
              {education.institution}
            </p>
            <p className="text-sm mb-6" style={{ color: '#444466' }}>
              {education.location}
            </p>

            {/* CGPA */}
            <div className="mb-8">
              <span className="rounded-full px-4 py-2 text-sm inline-flex items-center gap-2" style={{ background: 'rgba(10,15,46,0.04)', border: '1px solid rgba(10,15,46,0.12)' }}>
                <span style={{ color: '#1A1A2E' }}>Current CGPA:</span>
                <span className="font-mono font-bold text-accent-blue">
                  {education.cgpa}
                </span>
              </span>
            </div>

            {/* Focus Areas */}
            <div>
              <p
                className="uppercase font-semibold mb-4"
                style={{
                  color: '#3A7BD5',
                  fontSize: '0.75rem',
                  letterSpacing: '0.12em',
                }}
              >
                Focus Areas
              </p>
              <div className="flex flex-wrap gap-3">
                {education.focusAreas.map((area, i) => (
                  <span
                    key={area}
                    ref={focusAreaRefs[i]}
                    className="opacity-0"
                    style={{
                      animationDelay: `${0.3 + i * 0.1}s`,
                      padding: '0.5rem 1.25rem',
                      borderRadius: '999px',
                      border: '1px solid rgba(0, 0, 0, 0.15)',
                      background: 'rgba(0, 0, 0, 0.04)',
                      color: '#000000',
                      fontSize: '0.9rem',
                      backdropFilter: 'blur(8px)',
                      WebkitBackdropFilter: 'blur(8px)',
                    }}
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
