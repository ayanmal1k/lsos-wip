import React from "react";

type Tag = "h1" | "h2" | "h3" | "p";

interface LinesProps {
  as?: Tag;
  lines: React.ReactNode[];
  className?: string;
  /** "intro" for the hero entrance timeline, "scroll" for scroll-triggered reveals */
  mode?: "intro" | "scroll";
  id?: string;
}

/** Headline split into masked lines that the motion controller reveals. */
export default function Lines({ as = "h2", lines, className = "", mode = "scroll", id }: LinesProps) {
  const Tag = as;
  return (
    <Tag id={id} className={className} data-reveal={mode === "scroll" ? "lines" : undefined}>
      {lines.map((line, i) => (
        <span
          key={i}
          className="reveal-line"
          {...(mode === "intro" ? { "data-intro-line": "" } : {})}
        >
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
