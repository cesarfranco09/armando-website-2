import ScrollScrub from "./ScrollScrub";
import { FRAME_COUNTS } from "../config/frames";

const framePath = (i) => `/frames/hero/frame_${String(i).padStart(4, "0")}.jpg`;

export default function Hero() {
  const lines = [
    {
      in: -0.5,
      out: 0.36,
      top: "14%",
      node: (
        <div>
          <p className="font-script text-[clamp(3.5rem,10vw,8rem)] leading-none text-cream drop-shadow-[0_4px_30px_rgba(61,6,12,0.8)]">
            Heaven Sweets
          </p>
          <p className="mt-3 text-[0.7rem] font-medium tracking-[0.5em] uppercase text-blush">
            Candy's for all occasions
          </p>
        </div>
      ),
    },
    {
      in: 0.38,
      out: 0.68,
      top: "68%",
      node: (
        <p className="mx-auto max-w-xl font-display text-[clamp(1.6rem,4vw,2.8rem)] font-medium italic text-cream drop-shadow-[0_4px_30px_rgba(61,6,12,0.8)]">
          Dulces enchilados, hechos en casa.
        </p>
      ),
    },
    {
      in: 0.72,
      out: 1.35,
      top: "50%",
      node: (
        <div>
          <p className="font-display text-[clamp(2rem,5.5vw,4rem)] font-semibold text-cream drop-shadow-[0_4px_30px_rgba(61,6,12,0.8)]">
            Made in Los Angeles.
          </p>
          <p className="mt-2 font-script text-[clamp(1.8rem,4vw,3rem)] text-blush">
            con mucho amor y chamoy
          </p>
        </div>
      ),
    },
  ];

  return (
    <div id="top">
      <ScrollScrub
        frameCount={FRAME_COUNTS.hero}
        framePath={framePath}
        lines={lines}
        scrollVh={820}
        bg="#3d060c"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-[6] h-2/5 bg-gradient-to-b from-chamoy-dark/55 to-transparent"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-1/4 bg-gradient-to-t from-chamoy-dark/45 to-transparent"
        />
        <div className="scroll-hint pointer-events-none absolute inset-x-0 bottom-8 z-10 flex flex-col items-center gap-1 text-cream/80">
          <span className="text-[0.65rem] tracking-[0.4em] uppercase">scroll</span>
          <span className="animate-bob text-xl">↓</span>
        </div>
      </ScrollScrub>
    </div>
  );
}
