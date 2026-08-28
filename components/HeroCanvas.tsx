"use client";

import { useState, useRef, useEffect, useCallback } from "react";


interface HeroCanvasProps {
  totalFrames: number;
  frameFiles: string[];
}

export default function HeroCanvas({ totalFrames, frameFiles }: HeroCanvasProps) {
  const [isLocked, setIsLocked] = useState(false);
  const [currentFrame, setCurrentFrame] = useState(0);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const frameIndexRef = useRef(0);
  const lockedRef = useRef(false);
  const accumulatorRef = useRef(0);
  const rafRef = useRef<number>(0);
  const hasUnlockedForwardRef = useRef(false);
  const isExitingRef = useRef(false);

  // Lock / unlock body scroll
  const lockScroll = useCallback(() => {
    if (!lockedRef.current) {
      lockedRef.current = true;
      setIsLocked(true);
      document.body.style.overflow = "hidden";
    }
  }, []);

  const unlockScroll = useCallback(() => {
    lockedRef.current = false
    setIsLocked(false)
    document.body.style.overflow = 'auto'
    document.documentElement.style.overflow = 'auto' // ADD THIS LINE
  }, [])

  const exitHero = useCallback(() => {
    if (isExitingRef.current) return;
    isExitingRef.current = true;
    setIsExiting(true);
    unlockScroll();
    setTimeout(() => {
      setIsComplete(true);
    }, 600);
  }, [unlockScroll]);

  useEffect(() => {
    let observer: IntersectionObserver;

    const timer = setTimeout(() => {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting && !isComplete) {
            exitHero();
          }
        },
        { threshold: 0 }
      );
      const heroEl = document.querySelector('#hero');
      if (heroEl) observer.observe(heroEl);
    }, 2000);

    return () => {
      clearTimeout(timer);
      observer?.disconnect();
    };
  }, [isComplete, exitHero]);

  useEffect(() => {
    const sentinel = document.querySelector('#hero-sentinel');
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Sentinel observer — only reset flags, not frameIndex
          setIsComplete(false);
          setIsExiting(false);
          isExitingRef.current = false;
          lockScroll();
        }
      },
      { threshold: 0.8 }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  const DELTA_PER_FRAME = 40;

  // Frame-synced overlay visibility
  const showItem1 = currentFrame >= 36;
  const showItem2 = currentFrame >= 84;
  const showPhoto = currentFrame >= 150;
  const showItem4 = currentFrame >= 210;

  // Preload all frames
  useEffect(() => {
    if (frameFiles.length === 0) return;

    const images: HTMLImageElement[] = [];
    let loaded = 0;
    const total = frameFiles.length;

    for (let i = 0; i < total; i++) {
      const img = new Image();
      img.src = `/frames/${frameFiles[i]}`;
      img.onload = () => {
        loaded++;
        if (loaded === total) setImagesLoaded(true);
      };
      img.onerror = () => {
        loaded++;
        if (loaded === total) setImagesLoaded(true);
      };
      images.push(img);
    }

    imagesRef.current = images;
  }, [frameFiles]);

  // Draw frame to canvas
  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const img = imagesRef.current[index];
    if (!canvas || !ctx || !img || !img.complete) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const scale = Math.max(
      canvas.width / img.naturalWidth,
      canvas.height / img.naturalHeight
    );
    const w = img.naturalWidth * scale;
    const h = img.naturalHeight * scale;
    const x = (canvas.width - w) / 2;
    const y = (canvas.height - h) / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, x, y, w, h);
  }, []);

  // Auto-lock on mount once images are loaded (hero is first section)
  useEffect(() => {
    if (!imagesLoaded) return;

    if (window.scrollY < 100) {
      frameIndexRef.current = 0;
      accumulatorRef.current = 0;
      setCurrentFrame(0);
      setIsExiting(false);
      setIsComplete(false);
      isExitingRef.current = false;
      lockScroll();
      drawFrame(0);
    }
  }, [imagesLoaded, lockScroll, drawFrame]);

  // Scroll listener for re-lock when scrolling back up
  useEffect(() => {
    if (!imagesLoaded) return;

    const onScroll = () => {
      if (lockedRef.current) return;

      const section = sectionRef.current;
      if (!section) return;
      const rect = section.getBoundingClientRect();

      if (
        hasUnlockedForwardRef.current &&
        rect.bottom >= window.innerHeight * 0.8 &&
        rect.top <= 0
      ) {
        frameIndexRef.current = totalFrames - 1;
        accumulatorRef.current = (totalFrames - 1) * DELTA_PER_FRAME;
        setCurrentFrame(totalFrames - 1);
        hasUnlockedForwardRef.current = false;
        setIsExiting(false);
        setIsComplete(false);
        isExitingRef.current = false;
        lockScroll();
        drawFrame(totalFrames - 1);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [imagesLoaded, totalFrames, lockScroll, drawFrame, DELTA_PER_FRAME]);

  // Wheel event handler — drives frame scrubbing
  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (!lockedRef.current || !imagesLoaded) return;

      if (!isComplete) e.preventDefault();
      e.stopPropagation();

      const delta = e.deltaY;
      accumulatorRef.current += delta;

      const maxAccum = (totalFrames - 1) * DELTA_PER_FRAME;
      accumulatorRef.current = Math.max(
        0,
        Math.min(accumulatorRef.current, maxAccum + DELTA_PER_FRAME)
      );

      const newFrame = Math.min(
        Math.floor(accumulatorRef.current / DELTA_PER_FRAME),
        totalFrames - 1
      );

      if (newFrame !== frameIndexRef.current) {
        frameIndexRef.current = newFrame;
        setCurrentFrame(newFrame);

        cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => drawFrame(newFrame));
      }

      // Instant exit: kill everything and jump to About
      if (newFrame >= totalFrames - 1 && delta > 0 && !isExitingRef.current) {
        exitHero();
      }

      if (newFrame <= 0 && delta < 0) {
        accumulatorRef.current = 0;
        frameIndexRef.current = 0;
        setCurrentFrame(0);
        hasUnlockedForwardRef.current = false;
      }
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    return () => window.removeEventListener("wheel", handleWheel);
  }, [imagesLoaded, totalFrames, drawFrame, unlockScroll, DELTA_PER_FRAME, isComplete]);

  // Resize handler
  useEffect(() => {
    const handleResize = () => {
      if (lockedRef.current) drawFrame(frameIndexRef.current);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawFrame]);



  return (
    <>
      <div id="hero" ref={sectionRef} style={{ minHeight: "100vh", position: "relative" }}>
        {/* Loading spinner */}
      {!imagesLoaded && (
        <div className="fixed inset-0 z-10 flex items-center justify-center bg-bg-primary">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-accent-blue/30 border-t-accent-blue rounded-full animate-spin mx-auto mb-4" />
            <p className="text-text-secondary text-sm font-mono">
              Loading experience...
            </p>
          </div>
        </div>
      )}

      {/* Canvas + overlay — single wrapper, fades together, never unmounts, just hides */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 10,
          opacity: isComplete ? 0 : 1,
          transform: isExiting || isComplete ? "translateY(-100vh)" : "translateY(0)",
          transition: "transform 0.6s cubic-bezier(0.4,0,0.2,1), opacity 0.6s cubic-bezier(0.4,0,0.2,1)",
          pointerEvents: isComplete ? "none" : "auto",
        }}
      >
          {/* Canvas */}
          <canvas
            ref={canvasRef}
            style={{
              position: "fixed",
              inset: 0,
              width: "100vw",
              height: "100vh",
              background: "#0A0A0F",
            }}
          />

          {/* Text overlay — exactly as originally designed on the left */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 20,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "flex-start",
              padding: "0 clamp(1.5rem, 6vw, 6rem)",
              pointerEvents: "none",
            }}
          >
            {/* Item 1 — Name — Hurricane handwritten */}
            <div
              style={{
                opacity: showItem1 ? 1 : 0,
                transform: showItem1 ? "translateY(0)" : "translateY(24px)",
                transition: "opacity 0.8s ease, transform 0.8s ease",
              }}
            >
              <h1
                style={{
                  fontFamily: "var(--font-hurricane), cursive",
                  fontSize: "clamp(4rem, 10vw, 9rem)",
                  fontWeight: 400,
                  color: "rgba(255, 255, 255, 0.93)",
                  lineHeight: 1.0,
                  letterSpacing: "0.03em",
                  margin: 0,
                  textShadow:
                    "0 0 12px rgba(255,255,255,0.12), 1px 2px 0px rgba(255,255,255,0.06), -1px -1px 0px rgba(255,255,255,0.04), 3px 3px 6px rgba(0,0,0,0.5)",
                  WebkitTextStroke: "0.3px rgba(255,255,255,0.25)",
                  filter: "contrast(1.08) brightness(0.96)",
                }}
              >
                Yogiraj Kulkarni
              </h1>
            </div>

            {/* Item 2 — Subtitle */}
            <div
              style={{
                opacity: showItem2 ? 1 : 0,
                transform: showItem2 ? "translateY(0)" : "translateY(24px)",
                transition: "opacity 0.6s ease, transform 0.6s ease",
                marginTop: "0.85rem",
              }}
            >
              <p
                style={{
                  fontFamily: "'Times New Roman', Times, serif",
                  fontSize: "clamp(0.9rem, 2vw, 1.25rem)",
                  fontWeight: 500,
                  color: "#FFFFFF",
                  letterSpacing: "0.04em",
                  margin: 0,
                  opacity: 0.88,
                }}
              >
                Computer Science &amp; Business Systems Student
              </p>
            </div>

            {/* Item 4 — Download Resume CTA */}
            <div
              style={{
                opacity: showItem4 ? 1 : 0,
                transform: showItem4 ? "translateY(0)" : "translateY(24px)",
                transition: "opacity 0.6s ease, transform 0.6s ease",
                marginTop: "2rem",
                display: "flex",
                pointerEvents: showItem4 ? "auto" : "none",
              }}
            >
              <a
                href="/resume.pdf"
                download="Yogiraj_Kulkarni_Resume.pdf"
                style={{
                  padding: "0.8rem 2rem",
                  background: "#FFFFFF",
                  color: "#0A0A0F",
                  fontFamily: "'Times New Roman', Times, serif",
                  fontWeight: 600,
                  fontSize: "0.95rem",
                  borderRadius: "6px",
                  textDecoration: "none",
                  letterSpacing: "0.02em",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 20px rgba(255, 255, 255, 0.15)",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                }}
              >
                Download Resume
              </a>
            </div>
          </div>

          {/* Right Floating Profile Photo — Contained ~280px circular floating crop */}
          <div
            className="hero-photo-floating"
            style={{
              position: "absolute",
              top: "50%",
              right: "clamp(3rem, 8vw, 9rem)",
              transform: showPhoto
                ? "translateY(-50%) scale(1)"
                : "translateY(calc(-50% + 16px)) scale(0.92)",
              opacity: showPhoto ? 1 : 0,
              transition: "opacity 0.7s ease, transform 0.7s ease",
              zIndex: 20,
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                width: "280px",
                height: "280px",
                borderRadius: "50%",
                padding: "3px",
                background:
                  "linear-gradient(135deg, rgba(255, 255, 255, 0.6), rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.45))",
                boxShadow:
                  "0 0 25px rgba(255, 255, 255, 0.25), 0 0 50px rgba(255, 255, 255, 0.12), 0 16px 40px rgba(0, 0, 0, 0.7)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img
                src="/profile.jpg"
                alt="Yogiraj Kulkarni"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "50%",
                  display: "block",
                }}
              />
            </div>
          </div>

          {/* Frame progress indicator */}
          <div
            style={{
              position: "absolute",
              bottom: "1.5rem",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 30,
              width: "8rem",
            }}
          >
            <div className="h-0.5 bg-border-subtle/30 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-100"
                style={{
                  width: `${(currentFrame / (totalFrames - 1)) * 100}%`,
                  background: "linear-gradient(90deg, #4F8EF7, #7C3AED)",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// Safety net — if component unmounts while locked
if (typeof window !== 'undefined') {
  window.addEventListener('beforeunload', () => {
    document.body.style.overflow = 'auto'
  })
}
