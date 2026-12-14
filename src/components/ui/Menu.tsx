"use client";
import { MENU_SECTIONS, END_PROPS } from "@/data/chapters";

/** Three cut-outs in the header band, between the title and the paragraph, clear of the columns below. */
const HEADER_PROPS = [END_PROPS[0], END_PROPS[1], END_PROPS[2]].map((f, i) => ({ ...f, x: [47, 57, 66][i], y: [2.2, 5.2, 1.4][i], w: [110, 84, 70][i] }));
import Props from "./Props";

const count = MENU_SECTIONS.reduce((n, s) => n + s.items.length, 0);

/** The rest of the menu: sections 02 to 11 of the workbook, set as a printed menu on paper, with the ingredient cut-outs drifting at the edges. */
export default function Menu() {
  return (
    <section id="more" data-scene data-room="after" data-fg="#16120f" className="relative overflow-hidden bg-paper text-ink" aria-label="The rest of the menu">
      <Props items={HEADER_PROPS} className="z-0 portrait:hidden" />
      <div className="relative z-10 px-5 pb-24 pt-[112px] sm:px-10 sm:pb-32 sm:pt-[128px]">
        <div className="flex flex-col gap-4 landscape:flex-row landscape:items-end landscape:justify-between">
          <div>
            <p className="eyebrow text-tomato">The rest of the menu</p>
            <h2 className="display mt-3" style={{ fontSize: "var(--t-h1)" }}>Beyond<br />the pizza.</h2>
          </div>
          <p className="max-w-[22rem] text-[14px] leading-6 text-ink-soft landscape:pb-2 landscape:text-right">{count} more things from the same kitchen, in {MENU_SECTIONS.length} sections: squares, calzoni, pasta, sides, sliders, sauces, oils, desserts and drinks.</p>
        </div>
        <div className="mt-14 gap-x-12 sm:columns-2 landscape:columns-3 sm:mt-16">
          {MENU_SECTIONS.map((s) => (
            <section key={s.no} className="mb-14 break-inside-avoid" aria-label={s.title}>
              <div className="flex items-baseline gap-3 border-b border-ink/15 pb-3">
                <span className="num text-[13px] text-tomato">{s.no}</span>
                <h3 className="display-soft text-[26px] leading-none sm:text-[30px]">{s.title}</h3>
              </div>
              {s.note ? <p className="mt-3 text-[12px] leading-5 text-ink-faint">{s.note}</p> : null}
              <ul className="mt-4">
                {s.items.map((it) => (
                  <li key={it.name} className="border-b border-ink/[0.08] py-3 last:border-0">
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="text-[15px] font-semibold leading-5">{it.name}</p>
                      {it.spice && it.spice !== "Low" ? <span className="eyebrow shrink-0 text-tomato">Spice {it.spice.toLowerCase()}</span> : null}
                    </div>
                    {it.description ? <p className="mt-1 text-[13px] leading-5 text-ink-soft">{it.description}</p> : null}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  );
}
