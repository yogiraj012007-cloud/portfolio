"use client";

import { useInViewAnimation } from "@/hooks/useInViewAnimation";
import React from "react";

interface SectionHeadingProps {
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  headingColor?: string;
  subtitleColor?: string;
  style?: React.CSSProperties;
}

export default function SectionHeading({ title, subtitle, headingColor, subtitleColor, style }: SectionHeadingProps) {
  const titleRef = useInViewAnimation();
  const subtitleRef = useInViewAnimation();
  const barRef = useInViewAnimation();

  return (
    <div className="text-center mb-16">
      <h2
        ref={titleRef}
        className="section-heading text-4xl md:text-5xl font-heading font-bold mb-4 opacity-0"
        style={{ animationDelay: "0s", color: headingColor || '#FFFFFF', ...style }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          ref={subtitleRef}
          className="section-body text-lg max-w-lg mx-auto opacity-0"
          style={{ animationDelay: "0.15s", color: subtitleColor || '#AAAACC' }}
        >
          {subtitle}
        </p>
      )}
      <div
        ref={barRef}
        className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-accent-blue to-accent-purple opacity-0"
        style={{ animationDelay: "0.3s" }}
      />
    </div>
  );
}
