import { Fragment, type CSSProperties } from "react";

import { cn } from "@/lib/utils";

type WordRevealProps = {
  lines: string[];
  start?: number;
  step?: number;
  className?: string;
  lineClassName?: string;
};

/**
 * Renders text already split into words. Each word carries its own stagger
 * delay, so the reveal runs as a pure CSS animation that cannot be delayed or
 * broken by client-side hydration.
 */
export function WordReveal({
  lines,
  start = 0,
  step = 0.06,
  className,
  lineClassName = "block",
}: WordRevealProps) {
  const lineOffsets = lines.map((_, lineIndex) =>
    lines
      .slice(0, lineIndex)
      .reduce((total, line) => total + line.trim().split(/\s+/).length, 0),
  );

  return (
    <span className={cn("words block", className)}>
      {lines.map((line, lineIndex) => {
        const words = line.trim().split(/\s+/);

        return (
          <span className={lineClassName} key={lineIndex}>
            {words.map((word, index) => {
              const delay = start + (lineOffsets[lineIndex] + index) * step;

              return (
                <Fragment key={`${lineIndex}-${index}`}>
                  <span className="word">
                    <span
                      className="word-inner"
                      style={{ "--d": `${delay.toFixed(3)}s` } as CSSProperties}
                    >
                      {word}
                    </span>
                  </span>
                  {index < words.length - 1 ? " " : null}
                </Fragment>
              );
            })}
          </span>
        );
      })}
    </span>
  );
}
