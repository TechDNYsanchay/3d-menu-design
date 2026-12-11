"use client";
import type { BuildStage } from "@/data/chapters";

/**
 * The stage counter and caption over the build frames. The frames themselves live in the chapter stage.
 * Landscape: on the clean marble to the right of the board. Portrait: along the bottom, on a soft scrim.
 */
export default function BuildSequence({ stages, stage, visible, barRef }: { stages: BuildStage[]; stage: number; visible: boolean; barRef: React.RefObject<HTMLDivElement | null> }) {
  const s = stages[Math.max(0, Math.min(stages.length - 1, stage))];
  return (
    <div className={`pointer-events-none absolute inset-0 z-30 transition-opacity duration-300 ${visible ? "opacity-100" : "opacity-0"}`} aria-live="polite">
      <div className="absolute inset-x-0 bottom-0 h-[42svh] bg-gradient-to-t from-ink/70 to-transparent landscape:hidden" aria-hidden />
      <div className="absolute bottom-8 left-5 right-5 text-cream landscape:bottom-[12svh] landscape:left-auto landscape:right-10 landscape:w-[min(22vw,340px)] landscape:text-right landscape:text-ink">
        <div className="flex items-baseline gap-3 landscape:justify-end">
          <span className="num text-[15px]" style={{ color: "var(--accent)" }}>{String(stage + 1).padStart(2, "0")} / {String(stages.length).padStart(2, "0")}</span>
          <span className="eyebrow opacity-80">Built in front of you</span>
        </div>
        <p className="display mt-2" style={{ fontSize: "clamp(34px, 3.8vw, 58px)" }}>{s?.caption}</p>
        <div className="mt-4 flex h-[3px] w-full overflow-hidden rounded-full bg-current/20 landscape:ml-auto">
          <div ref={barRef} className="h-full rounded-full bg-current" style={{ width: "0%" }} />
        </div>
      </div>
    </div>
  );
}
