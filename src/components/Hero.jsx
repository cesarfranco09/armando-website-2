import { useEffect, useRef } from "react";
import Reveal from "./Reveal";
import Logo from "./Logo";

export default function Hero() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      if (mq.matches) video.pause();
      else video.play().catch(() => {});
    };
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  return (
    <section id="top" className="grain relative h-svh overflow-hidden bg-chamoy-dark">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src="/video/hero-loop.mp4"
        poster="/video/hero-poster.jpg"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />

      {/* scrims for text legibility */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 z-[6] h-2/5 bg-gradient-to-b from-chamoy-dark/55 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-[6] h-1/3 bg-gradient-to-t from-chamoy-dark/50 to-transparent" />

      {/* static brand overlay */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center">
        <Reveal>
          <Logo className="w-[clamp(15rem,34vw,23rem)] text-cream drop-shadow-[0_4px_30px_rgba(61,6,12,0.85)]" />
        </Reveal>
        <Reveal delay={180}>
          <p className="mt-4 text-[0.7rem] font-medium tracking-[0.5em] uppercase text-blush">
            Candy's for all occasions
          </p>
        </Reveal>
        <Reveal delay={320}>
          <p className="mt-6 font-display text-lg italic text-cream/85 sm:text-xl">
            Dulces enchilados, hechos en casa en Los Angeles.
          </p>
        </Reveal>
      </div>

      <div className="scroll-hint pointer-events-none absolute inset-x-0 bottom-7 z-10 flex flex-col items-center gap-1 text-cream/80">
        <span className="text-[0.65rem] tracking-[0.4em] uppercase">scroll</span>
        <span className="animate-bob text-xl">↓</span>
      </div>
    </section>
  );
}
