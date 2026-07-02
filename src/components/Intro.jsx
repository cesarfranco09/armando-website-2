import Reveal from "./Reveal";

const MARQUEE_ITEMS = [
  "chamoy hecho con amor",
  "party trays",
  "dulces enchilados",
  "pink boxes",
  "extra chamoy siempre",
  "rimdips",
  "home based · Los Angeles",
];

export default function Intro() {
  return (
    <section className="relative overflow-hidden bg-cream">
      {/* chamoy marquee divider */}
      <div className="bg-chamoy py-3 text-cream">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="flex items-center gap-10 text-sm tracking-[0.25em] uppercase">
              {item} <span className="text-blush">✿</span>
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-24 text-center sm:py-32">
        <Reveal>
          <p className="font-script text-4xl text-chamoy sm:text-5xl">hecho en casa</p>
        </Reveal>
        <Reveal delay={120}>
          <h2 className="mx-auto mt-6 max-w-3xl font-display text-3xl font-medium leading-tight text-ink sm:text-5xl">
            Every tray, box and bag is made to order in our Los Angeles kitchen —
            candy drenched in our house chamoy, dusted, wrapped and tied with a bow.
          </h2>
        </Reveal>
        <Reveal delay={240}>
          <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-ink/60">
            From pescositas to cacahuates japoneses, cocadas con dulce de horchata
            to rellenitos de tamarindo — lo dulce, lo picosito, y todo lo que está en medio.
          </p>
        </Reveal>
        <Reveal delay={340}>
          <div className="mt-10 flex items-center justify-center gap-3 text-2xl">
            <span>🧸</span>
            <span className="h-px w-16 bg-blush" />
            <span>🎀</span>
            <span className="h-px w-16 bg-blush" />
            <span>🍬</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
