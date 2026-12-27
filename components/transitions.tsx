"use client";

// The page's transitions live here: scroll reveals, headings and the curtain
// that sweeps across when you click a menu link.

import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { sections } from "./content";

export const EASE = [0.2, 0.8, 0.2, 1] as const;
const CURTAIN = [0.76, 0, 0.24, 1] as const;

const offsets = {
  up: { y: 56 },
  left: { x: -48 },
  right: { x: 48 }
};

// Fades its content in from a soft blur the first time it scrolls into view.
export function Reveal({
  children,
  className,
  delay = 0,
  from = "up"
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  from?: keyof typeof offsets;
}) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, filter: "blur(10px)", ...offsets[from] }}
      whileInView={{ opacity: 1, filter: "blur(0px)", x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.85, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

// Uncovers a picture from left to right, like a curtain opening.
export function Unveil({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
      <motion.div
        data-reveal
        variants={{
          hidden: { clipPath: "inset(0% 100% 0% 0%)", scale: 1.08 },
          show: { clipPath: "inset(-8% -8% -8% -8%)", scale: 1 }
        }}
        transition={{ duration: 1.1, ease: CURTAIN }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

// A section title whose letters rise one after another, with a line that draws itself.
export function Heading({ eyebrow, title }: { eyebrow: string; title: string }) {
  const words = title.split(" ");

  return (
    <motion.div className="heading" initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.6 }}>
      <motion.span
        data-reveal
        className="eyebrow"
        variants={{ hidden: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0 } }}
        transition={{ duration: 0.6, ease: EASE }}
      >
        {eyebrow}
      </motion.span>
      <h2>
        <span className="sr-only">{title}</span>
        {words.map((word, w) => {
          const before = words.slice(0, w).join("").length;
          return (
            <span key={w} aria-hidden="true">
              <span className="word">
                {[...word].map((letter, i) => (
                  <motion.span
                    data-reveal
                    className="letter"
                    key={i}
                    custom={before + i}
                    variants={{
                      hidden: { y: "110%", rotate: 8 },
                      show: (n: number) => ({
                        y: "0%",
                        rotate: 0,
                        transition: { duration: 0.75, delay: 0.1 + n * 0.035, ease: EASE }
                      })
                    }}
                  >
                    {letter}
                  </motion.span>
                ))}
              </span>{" "}
            </span>
          );
        })}
      </h2>
      <motion.i
        data-reveal
        className="rule"
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }}
        transition={{ duration: 1.2, delay: 0.3, ease: CURTAIN }}
      />
    </motion.div>
  );
}

// Clicking a menu link sweeps a curtain up, jumps to the section, then lifts it away.
export function PageWipe() {
  const [target, setTarget] = useState<{ id: string; label: string } | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest('a[href^="#"]');
      if (!link || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const section = sections.find(s => `#${s.id}` === link.getAttribute("href"));
      if (!section) return;
      e.preventDefault();
      setTarget(section);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Runs while the screen is covered, so the jump is never seen.
  const jump = () => {
    if (!target) return;
    const element = document.getElementById(target.id);
    if (element) {
      element.scrollIntoView({ behavior: "instant" });
      window.history.pushState(null, "", `#${target.id}`);
      element.tabIndex = -1;
      element.focus({ preventScroll: true });
    }
    setTarget(null);
  };

  return (
    <AnimatePresence>
      {target && (
        <motion.div
          key="colour"
          className="wipe wipe-colour"
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%", transition: { duration: 0.55, delay: 0.1, ease: CURTAIN } }}
          transition={{ duration: 0.45, ease: CURTAIN }}
          aria-hidden="true"
        />
      )}
      {target && (
        <motion.div
          key="dark"
          className="wipe wipe-dark"
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%", transition: { duration: 0.55, ease: CURTAIN } }}
          transition={{ duration: 0.45, delay: 0.1, ease: CURTAIN }}
          onAnimationComplete={done => {
            if ((done as { y?: string }).y === "0%") jump();
          }}
          aria-hidden="true"
        >
          <motion.strong initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.35 }}>
            {target.label}
          </motion.strong>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
