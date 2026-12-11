import type { Metadata } from "next";
import Link from "next/link";
import { BRAND, COLLECTION, INGREDIENTS, PIZZAS } from "@/data/chapters";

export const metadata: Metadata = { title: "Menu — SoBo Patty", description: "The eight signature pizzas, crusts and sizes." };

/** Motion-free, WebGL-free version of the collection. Same data, semantic HTML. */
export default function MenuPage() {
  return (
    <main className="min-h-screen bg-paper px-6 py-16 text-ink sm:px-12">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="textbtn">← Back to the experience</Link>
        <p className="eyebrow mt-10 text-tomato">{COLLECTION.title} · {COLLECTION.subtitle}</p>
        <h1 className="display mt-3" style={{ fontSize: "var(--t-h1)" }}>{BRAND.name}</h1>
        <p className="display-soft text-tomato" style={{ fontSize: "var(--t-h2)" }}>{BRAND.tagline}</p>
        <p className="mt-4 text-ink-soft">{BRAND.strapline}</p>

        <section className="mt-10 grid gap-6 border-y border-[var(--line)] py-6 sm:grid-cols-3">
          <div><h2 className="text-[13px] font-medium text-tomato">Crust</h2><ul className="mt-2 text-[15px]">{COLLECTION.crusts.map((c) => <li key={c.id}><b>{c.name}</b> — {c.note}</li>)}</ul><p className="mt-2 text-[13px] text-ink-faint">{COLLECTION.crustPriceNote}</p></div>
          <div><h2 className="text-[13px] font-medium text-tomato">Sizes</h2><ul className="mt-2 text-[15px]">{COLLECTION.sizes.map((s) => <li key={s.id}><b>{s.name}</b> — {s.inches}&quot;</li>)}</ul></div>
          <div><h2 className="text-[13px] font-medium text-tomato">{COLLECTION.halfAndHalf.name}</h2><p className="mt-2 text-[15px]">{COLLECTION.halfAndHalf.note}, on the Large.</p></div>
        </section>

        <ol className="mt-10 space-y-10">
          {PIZZAS.map((p) => (
            <li key={p.slug} id={p.slug} className="grid gap-2 sm:grid-cols-[64px_1fr]">
              <span className="display text-gold" style={{ fontSize: "var(--t-h2)" }}>{String(p.chapter).padStart(2, "0")}</span>
              <div>
                <h2 className="display-soft" style={{ fontSize: "var(--t-h2)" }}>{p.name}</h2>
                <p className="mt-1 text-[14px] text-ink-faint">{p.theme}</p>
                <p className="mt-3">{p.description}</p>
                <p className="mt-2 text-[13px] text-ink-soft"><span className="veg mr-2 align-middle" aria-hidden />Vegetarian · Spice: {p.spice}</p>
                <p className="mt-2 text-[13px] text-ink-faint">Layers: {p.layers.map((id) => INGREDIENTS[id]?.name ?? id).join(" · ")}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mt-16 text-[14px] text-ink-faint">{BRAND.name} · {BRAND.location}</p>
      </div>
    </main>
  );
}
