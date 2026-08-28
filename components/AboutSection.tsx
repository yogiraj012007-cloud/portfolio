"use client";

import { useEffect, useRef, useState, useCallback } from "react";

const DATA = [
  { val: "8.0", lbl: "CGPA" },
  { val: "2028", lbl: "Graduation" },
  { val: "KIT", lbl: "College" },
  { val: "kolhapur", lbl: "Location" },
  { val: "Open", lbl: "Status" },
];
const N = 5;

const R = 600;
const STEP = 0.32;
const SCROLL_SCALE = 0.003;

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export default function AboutSection() {
  const arcWrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const dotsRef = useRef<(HTMLDivElement | null)[]>([]);

  const smoothIdxRef = useRef(2);
  const targetIdxRef = useRef(2);
  const scrollAccRef = useRef(0);
  const rafIdRef = useRef<number | null>(null);
  const snapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartXRef = useRef(0);
  const startIdxRef = useRef(2);

  const place = useCallback(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const stageHeight = stage.offsetHeight;
    const centerX = stage.offsetWidth / 2;
    const circleY = stageHeight * 0.5 + R;
    const smoothIdx = smoothIdxRef.current;

    for (let i = 0; i < N; i++) {
      const card = cardsRef.current[i];
      if (!card) continue;

      const offset = i - smoothIdx;
      const angle = offset * STEP;
      const cardX = centerX + R * Math.sin(angle);
      const cardY = circleY - R * Math.cos(angle);
      const left = cardX - 160 / 2;
      const top = cardY - 160 / 2;
      const tilt = angle * (180 / Math.PI);

      const absOffset = Math.abs(offset);
      const isActive = absOffset < 0.5;
      const scale = isActive ? 1.08 : Math.max(0.82, 1 - absOffset * 0.06);
      const opacity = Math.max(0.28, 1 - absOffset * 0.22);
      const zIndex = Math.round(N + 2 - absOffset);

      card.style.left = `${left}px`;
      card.style.top = `${top}px`;
      card.style.transform = `rotate(${tilt}deg) scale(${scale})`;
      card.style.opacity = `${opacity}`;
      card.style.zIndex = `${zIndex}`;
      card.style.background = isActive
        ? "rgba(255,255,255,0.11)"
        : "rgba(255,255,255,0.06)";
      card.style.borderColor = isActive
        ? "rgba(255,255,255,0.3)"
        : "rgba(255,255,255,0.13)";
      card.style.boxShadow = isActive
        ? "0 8px 40px rgba(255,255,255,0.08)"
        : "none";
    }

    const roundedIdx = Math.round(smoothIdx);
    for (let i = 0; i < N; i++) {
      const dot = dotsRef.current[i];
      if (!dot) continue;
      if (i === roundedIdx) {
        dot.style.background = "#FFFFFF";
        dot.style.transform = "scale(1.4)";
      } else {
        dot.style.background = "rgba(255,255,255,0.2)";
        dot.style.transform = "scale(1)";
      }
    }
  }, []);

  const animate = useCallback(() => {
    smoothIdxRef.current = lerp(
      smoothIdxRef.current,
      targetIdxRef.current,
      0.1
    );
    place();

    if (Math.abs(smoothIdxRef.current - targetIdxRef.current) < 0.002) {
      smoothIdxRef.current = targetIdxRef.current;
      place();
      rafIdRef.current = null;
      return;
    }
    rafIdRef.current = requestAnimationFrame(animate);
  }, [place]);

  const startAnim = useCallback(() => {
    if (!rafIdRef.current) {
      rafIdRef.current = requestAnimationFrame(animate);
    }
  }, [animate]);

  const scheduleSnap = useCallback(() => {
    if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
    snapTimerRef.current = setTimeout(() => {
      targetIdxRef.current = Math.round(targetIdxRef.current);
      startAnim();
    }, 400);
  }, [startAnim]);

  const handleScroll = useCallback(
    (deltaY: number) => {
      const targetIdx = targetIdxRef.current;
      if (targetIdx <= 0 && deltaY < 0) {
        document.body.style.overflow = "auto";
        return;
      }
      if (targetIdx >= N - 1 && deltaY > 0) {
        document.body.style.overflow = "auto";
        return;
      }

      scrollAccRef.current += deltaY * SCROLL_SCALE;
      targetIdxRef.current = Math.max(
        0,
        Math.min(N - 1, 2 + scrollAccRef.current)
      );
      startAnim();
    },
    [startAnim]
  );

  useEffect(() => {
    // Initial placement
    place();

    const arcwrap = arcWrapRef.current;
    const stage = stageRef.current;

    // Wheel handler
    const onWheel = (e: WheelEvent) => {
      const targetIdx = targetIdxRef.current;
      if (targetIdx <= 0 && e.deltaY < 0) {
        document.body.style.overflow = "auto";
        return;
      }
      if (targetIdx >= N - 1 && e.deltaY > 0) {
        document.body.style.overflow = "auto";
        return;
      }

      e.preventDefault();
      e.stopPropagation();
      handleScroll(e.deltaY);
      scheduleSnap();
    };

    // Touch handlers
    const onTouchStart = (e: TouchEvent) => {
      touchStartXRef.current = e.touches[0].clientX;
      startIdxRef.current = targetIdxRef.current;
    };

    const onTouchMove = (e: TouchEvent) => {
      const diff =
        (touchStartXRef.current - e.touches[0].clientX) * 0.012;
      const nextIdx = Math.max(
        0,
        Math.min(N - 1, startIdxRef.current + diff)
      );
      
      // Allow touch scrolling behavior if already at boundary
      if (
        (targetIdxRef.current <= 0 && diff < 0) ||
        (targetIdxRef.current >= N - 1 && diff > 0)
      ) {
        document.body.style.overflow = "auto";
        return;
      }

      e.preventDefault();
      targetIdxRef.current = nextIdx;
      startAnim();
    };

    const onTouchEnd = () => {
      targetIdxRef.current = Math.round(targetIdxRef.current);
      startAnim();
    };

    // Keyboard handler
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        targetIdxRef.current = Math.min(
          N - 1,
          Math.round(targetIdxRef.current) + 1
        );
        scrollAccRef.current = targetIdxRef.current - 2;
        startAnim();
      }
      if (e.key === "ArrowLeft") {
        targetIdxRef.current = Math.max(
          0,
          Math.round(targetIdxRef.current) - 1
        );
        scrollAccRef.current = targetIdxRef.current - 2;
        startAnim();
      }
    };

    if (arcwrap) {
      arcwrap.addEventListener("wheel", onWheel, { passive: false });
    }
    if (stage) {
      stage.addEventListener("touchstart", onTouchStart, { passive: true });
      stage.addEventListener("touchmove", onTouchMove, { passive: false });
      stage.addEventListener("touchend", onTouchEnd);
    }
    document.addEventListener("keydown", onKeyDown);

    return () => {
      if (arcwrap) {
        arcwrap.removeEventListener("wheel", onWheel);
      }
      if (stage) {
        stage.removeEventListener("touchstart", onTouchStart);
        stage.removeEventListener("touchmove", onTouchMove);
        stage.removeEventListener("touchend", onTouchEnd);
      }
      document.removeEventListener("keydown", onKeyDown);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      if (snapTimerRef.current) clearTimeout(snapTimerRef.current);
    };
  }, [place, handleScroll, scheduleSnap, startAnim]);

  return (
    <section
      id="about"
      style={{
        background: "#001021",
        minHeight: "100vh",
        padding: "4rem 0",
        position: "relative",
        zIndex: 1,
      }}
    >
      {/* Section Heading */}
      <h2
        style={{
          fontFamily: "'Times New Roman', Times, serif",
          fontSize: "clamp(3.3rem, 7.7vw, 6.6rem)",
          fontWeight: 700,
          letterSpacing: "0.065em",
          color: "#F0F0FF",
          marginBottom: "2rem",
          padding: "0 1rem",
          textAlign: "center",
        }}
      >
        About{" "}
        <span style={{ fontWeight: 400, opacity: 0.4 }}>Me</span>
      </h2>

      {/* Part 1 — Bio Card */}
      <div
        style={{
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "20px",
          padding: "2rem 2.5rem",
          margin: "0 2rem 3rem",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
        }}
      >
        <span
          style={{
            fontSize: "0.7rem",
            letterSpacing: "0.14em",
            color: "rgba(255,255,255,0.35)",
            textTransform: "uppercase",
            display: "block",
            marginBottom: "0.75rem",
          }}
        >
          WHO I AM
        </span>
        <p
          style={{
            fontSize: "1rem",
            lineHeight: 1.85,
            color: "rgba(240,240,255,0.85)",
            margin: 0,
          }}
        >
          I&apos;m a Computer Science and Business Systems student who enjoys
          turning ideas into practical solutions. I&apos;ve worked on web-based
          projects, contributed to technical event operations, and taken
          responsibility for solving real-time technical issues during college
          events. As a former Technical Co-Head at CABSSA, I&apos;ve gained
          hands-on experience in coordination, troubleshooting, and managing
          technical workflows. I&apos;m now looking to take that experience
          further by contributing to the technical growth of the club and its
          members.
        </p>
      </div>

      {/* Part 2 — Arc Slider */}
      <div
        id="arcwrap7"
        ref={arcWrapRef}
        style={{
          position: "relative",
          height: "320px",
          margin: "0 0 2rem",
        }}
      >
        <div
          ref={stageRef}
          style={{
            position: "absolute",
            inset: 0,
            overflow: "visible",
          }}
        >
          {DATA.map((item, i) => (
            <div
              key={item.lbl}
              ref={(el) => {
                cardsRef.current[i] = el;
              }}
              style={{
                position: "absolute",
                width: "160px",
                height: "160px",
                borderRadius: "20px",
                padding: 0,
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.13)",
                backdropFilter: "blur(20px)",
                WebkitBackdropFilter: "blur(20px)",
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                transition: "none",
              }}
            >
              <span
                style={{
                  fontSize: "1.7rem",
                  fontWeight: 700,
                  color: "#F0F0FF",
                  lineHeight: 1,
                }}
              >
                {item.val}
              </span>
              <span
                style={{
                  fontSize: "0.6rem",
                  letterSpacing: "0.13em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.4)",
                }}
              >
                {item.lbl}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Dot Indicators */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          justifyContent: "center",
          paddingBottom: "1rem",
        }}
      >
        {DATA.map((item, i) => (
          <div
            key={item.lbl}
            ref={(el) => {
              dotsRef.current[i] = el;
            }}
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background:
                i === 2 ? "#FFFFFF" : "rgba(255,255,255,0.2)",
              transition: "all 0.3s",
              transform: i === 2 ? "scale(1.4)" : "scale(1)",
            }}
          />
        ))}
      </div>

      {/* Hint Text */}
      <p
        style={{
          textAlign: "center",
          fontSize: "0.72rem",
          color: "rgba(255,255,255,0.22)",
          letterSpacing: "0.08em",
          margin: 0,
        }}
      >
        ↔ scroll here to navigate
      </p>
    </section>
  );
}
