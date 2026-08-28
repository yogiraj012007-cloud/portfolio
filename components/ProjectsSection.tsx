"use client";

import SectionHeading from "./SectionHeading";
import { projects, socialLinks } from "@/lib/data";
import { useInViewAnimation } from "@/hooks/useInViewAnimation";

export default function ProjectsSection() {
  const containerRef = useInViewAnimation();

  // Pre-allocate refs for static 3 items
  const projectRefs = [
    useInViewAnimation(),
    useInViewAnimation(),
    useInViewAnimation(),
  ];

  const moreRef = useInViewAnimation();

  return (
    <section id="projects" className="relative z-10 section-padding" style={{ background: '#001021', minHeight: '100vh', width: '100%' }}>
      <div className="max-w-4xl mx-auto">
        <div ref={containerRef} className="opacity-0" style={{ animationDelay: "0s" }}>
          <SectionHeading
            title={<>Things I&apos;ve <span className="font-mondwest font-normal">Built</span></>}
            subtitle="Projects and contributions"
            headingColor="#FFFFFF"
            subtitleColor="#AAAACC"
            style={{
              fontSize: 'clamp(3.3rem, 7.7vw, 6.6rem)',
              letterSpacing: '0.065em',
              fontWeight: 700,
              fontFamily: "'Times New Roman', Times, serif",
            }}
          />
        </div>

        <div
          className="mb-16"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '1.5rem',
          }}
        >
          {projects.map((project, i) => (
            <div
              key={project.id}
              ref={projectRefs[i]}
              className={`group transition-all duration-500 opacity-0 relative ${
                project.title === "Coming Soon"
                  ? "glass"
                  : "glass-card p-[2rem_2.5rem] flex flex-col"
              }`}
              style={
                project.title === "Coming Soon"
                  ? {
                      animationDelay: "0.1s",
                      border: '1.5px dashed rgba(255, 255, 255, 0.25)',
                      minHeight: '120px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: '16px',
                      padding: '2rem',
                      position: 'relative',
                      overflow: 'hidden',
                    }
                  : {
                      animationDelay: "0.1s",
                      position: 'relative',
                      overflow: 'hidden',
                    }
              }
            >
              {project.title === "Coming Soon" ? (
                <p
                  className="font-body"
                  style={{
                    fontSize: '1rem',
                    color: 'rgba(255, 255, 255, 0.35)',
                    fontStyle: 'italic',
                  }}
                >
                  Currently building something new.
                </p>
              ) : (
                <>
                  <div style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    color: '#4F8EF7',
                    letterSpacing: '0.1em',
                    marginBottom: '0.75rem',
                  }}>
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  {/* Project Header */}
                  <div className="flex flex-col md:flex-row md:items-baseline justify-between mb-6 gap-4 relative">
                    <div className="flex items-baseline gap-4">
                      <h3 className="text-3xl font-mondwest" style={{ color: '#FFFFFF' }}>
                        {project.title}
                      </h3>
                    </div>

                    {/* Links */}
                    <div className="flex gap-3">
                      {project.githubUrl && project.githubUrl !== "" && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 transition-colors"
                          style={{
                            padding: '0.5rem 1.25rem',
                            borderRadius: '999px',
                            border: '1px solid rgba(255, 255, 255, 0.2)',
                            background: 'rgba(255, 255, 255, 0.05)',
                            color: '#FFFFFF',
                            fontSize: '0.875rem',
                            backdropFilter: 'blur(12px)',
                            WebkitBackdropFilter: 'blur(12px)',
                          }}
                          aria-label={`GitHub repo for ${project.title}`}
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                          </svg>
                          GitHub
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="text-base leading-relaxed mb-6 font-body" style={{ color: '#AAAACC' }}>
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="font-body"
                        style={{
                          padding: '0.4rem 1.1rem',
                          borderRadius: '999px',
                          border: '1px solid rgba(255, 255, 255, 0.15)',
                          background: 'rgba(255, 255, 255, 0.05)',
                          color: '#FFFFFF',
                          fontSize: '0.875rem',
                          backdropFilter: 'blur(8px)',
                          WebkitBackdropFilter: 'blur(8px)',
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>

        <div className="text-center opacity-0" ref={moreRef} style={{ animationDelay: "0.1s" }}>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium transition-colors duration-300"
            style={{
              padding: '0.5rem 1.25rem',
              borderRadius: '999px',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              background: 'rgba(255, 255, 255, 0.05)',
              color: '#FFFFFF',
              fontSize: '0.875rem',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
            }}
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            More on GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
