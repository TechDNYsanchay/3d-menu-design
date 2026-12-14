"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { SHARED } from "@/data/chapters";

const EASE = [0.22, 1, 0.36, 1] as const;
const [LW, LH] = SHARED.logo.size;
const CUT_Y = 462 / LH; // the blade line, as a fraction of the logo's height
// the fight: PATTY rams the cut, is thrown back, rams again, and forces in on the fourth go; the halves jolt on each hit
const T = [0, 0.14, 0.22, 0.36, 0.46, 0.6, 0.7, 0.86, 1];
const RAM = ["-75%", "-24%", "-36%", "-12%", "-28%", "-4%", "-18%", "3%", "0%"];
const TILT = [0, -4, 2, -3, 2, -2, 1, 0, 0];
const JOLT = ["-2.5%", "-4%", "-2.5%", "-5%", "-2.5%", "-6%", "-3%", "-7%", "-4%"];
const SHOVE = ["0%", "1.2%", "0%", "1.5%", "0%", "1.8%", "0%", "2.2%", "0%"];
const FIGHT = 1.2;

/**
 * The opening: SOBO stands whole, a pizza cutter rolls through it along the blade line, the halves part,
 * PATTY fights its way into the cut and the word closes on it. About three seconds. Pieces are cut from the supplied logo raster; nothing is redrawn.
 */
export default function Intro({ onDone }: { onDone: () => void }) {
  const [step, setStep] = useState(0); // 0 appear, 1 cutting, 2 patty in, 3 hold, 4 leave
  const [cut, setCut] = useState(0); // 0..1 the cutter's position across the word
  const raf = useRef(0);
  const done = useRef(false);
  const finish = () => { if (done.current) return; done.current = true; setStep(4); setTimeout(onDone, 500); };

  useEffect(() => {
    // Plays under reduced motion too: it is the brand reveal, five seconds, and the cutter is the only thing that moves far.
    // Wait for the logo pieces before the cutter starts, so the cut is never made on an empty screen. At most 1.5 s.
    const timers: number[] = [];
    let cancelled = false;
    const pieces = [SHARED.logo.whole, SHARED.logo.top, SHARED.logo.bottom, SHARED.logo.blade, SHARED.logo.patty];
    const loaded = Promise.all(pieces.map((src) => new Promise<void>((res) => { const im = new window.Image(); im.onload = () => res(); im.onerror = () => res(); im.src = src; })));
    const cap = new Promise<void>((res) => { timers.push(window.setTimeout(res, 1500)); });
    Promise.race([loaded, cap]).then(() => {
      if (cancelled) return;
      timers.push(window.setTimeout(() => setStep(1), 200));
      timers.push(window.setTimeout(() => {
        const t0 = performance.now(), dur = 900;
        const tick = (now: number) => {
          const k = Math.min(1, (now - t0) / dur);
          setCut(1 - Math.pow(1 - k, 2.2));
          if (k < 1) raf.current = requestAnimationFrame(tick); else setStep(2);
        };
        raf.current = requestAnimationFrame(tick);
      }, 650));
      timers.push(window.setTimeout(() => setStep(3), 300 + 900 + FIGHT * 1000));
      timers.push(window.setTimeout(finish, 300 + 900 + FIGHT * 1000 + 900));
    });
    return () => { cancelled = true; timers.forEach(clearTimeout); cancelAnimationFrame(raf.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const cutX = cut * 1.12 - 0.06; // runs a little past both edges
  const leftPct = `${Math.max(0, Math.min(100, cutX * 100)).toFixed(2)}%`;
  const joined = { clipPath: `inset(0 0 0 ${leftPct})` }; // the uncut word, right of the cutter
  const split = { clipPath: `inset(0 ${(100 - Math.max(0, Math.min(100, cutX * 100))).toFixed(2)}% 0 0)` }; // the cut word, left of the cutter
  const piece = "absolute inset-0 h-full w-full";

  return (
    <AnimatePresence>
      {step < 5 && (
        <motion.div key="intro" className="fixed inset-0 z-[80] grid place-items-center bg-paper text-logo" initial={{ y: 0 }} animate={{ y: step === 4 ? "-100%" : 0 }} transition={{ duration: 0.5, ease: EASE }} aria-label="SoBo Patty" role="img" onClick={finish}>
          <motion.div className="relative w-[min(84vw,1000px)]" style={{ aspectRatio: `${LW} / ${LH}` }} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1, x: step === 2 ? SHOVE : "0%" }} transition={step === 2 ? { duration: FIGHT, ease: "easeOut", times: T } : { duration: 0.4, ease: EASE }}>
            {/* uncut word, as one piece */}
            <div className={piece} style={joined}>
              <Image src={SHARED.logo.whole} alt="" fill sizes="900px" priority className="object-contain" />
            </div>
            {/* cut word: halves in their true places, the blade line showing */}
            <div className={piece} style={split}>
              <motion.div className={piece} animate={{ y: step === 0 ? 0 : step === 2 ? JOLT : step >= 3 ? 0 : "-2.5%" }} transition={step === 2 ? { duration: FIGHT, ease: "easeOut", times: T } : { duration: step >= 3 ? 0.3 : 0.4, ease: EASE }}><Image src={SHARED.logo.top} alt="" fill sizes="900px" className="object-contain" /></motion.div>
              <Image src={SHARED.logo.blade} alt="" fill sizes="900px" className="object-contain" />
              <motion.div className={piece} animate={{ y: step === 0 ? 0 : step === 2 ? JOLT.map((v) => v.slice(1)) : step >= 3 ? 0 : "2.5%" }} transition={step === 2 ? { duration: FIGHT, ease: "easeOut", times: T } : { duration: step >= 3 ? 0.3 : 0.4, ease: EASE }}><Image src={SHARED.logo.bottom} alt="" fill sizes="900px" className="object-contain" /></motion.div>
            </div>
            {/* PATTY fights its way into the cut */}
            <div className={piece} style={{ clipPath: `inset(${(CUT_Y * 100 - 8).toFixed(1)}% 3% ${(100 - CUT_Y * 100 - 8).toFixed(1)}% 3%)` }}>
              <motion.div className={piece} initial={{ x: "-75%", rotate: 0 }} animate={step >= 2 ? { x: RAM, rotate: TILT } : { x: "-75%", rotate: 0 }} transition={{ duration: FIGHT, ease: "easeOut", times: T }}>
                <Image src={SHARED.logo.patty} alt="" fill sizes="900px" className="object-contain" />
              </motion.div>
            </div>
            {/* the cutter */}
            <motion.div className="absolute" style={{ left: `${(cutX * 100).toFixed(2)}%`, top: `${(CUT_Y * 100).toFixed(2)}%`, width: "15%", aspectRatio: "1" }} initial={{ opacity: 0 }} animate={{ opacity: step >= 1 && step < 2 ? 1 : 0 }} transition={{ duration: 0.25 }}>
              <svg viewBox="0 0 100 100" className="absolute left-[-50%] top-[-50%] h-full w-full overflow-visible" aria-hidden>
                <g transform={`rotate(${(cut * 1080).toFixed(1)} 50 50)`}>
                  <circle cx="50" cy="50" r="44" fill="#e6e1d4" stroke="#2b3e00" strokeWidth="3" />
                  <circle cx="50" cy="50" r="30" fill="none" stroke="#2b3e00" strokeWidth="1.5" opacity="0.5" />
                  {[0, 60, 120, 180, 240, 300].map((a) => <line key={a} x1="50" y1="50" x2={50 + 30 * Math.cos((a * Math.PI) / 180)} y2={50 + 30 * Math.sin((a * Math.PI) / 180)} stroke="#2b3e00" strokeWidth="1.5" opacity="0.5" />)}
                  <circle cx="50" cy="50" r="5" fill="#2b3e00" />
                </g>
                <path d="M68 32 L118 -20" stroke="#2b3e00" strokeWidth="9" strokeLinecap="round" />
                <path d="M96 10 L130 -24" stroke="#8a5a2b" strokeWidth="11" strokeLinecap="round" />
              </svg>
            </motion.div>
          </motion.div>
          <button className="textbtn absolute bottom-8 right-8 text-logo" onClick={finish}>Skip</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
