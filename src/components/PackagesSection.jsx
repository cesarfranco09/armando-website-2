import Reveal from "./Reveal";
import { PACKAGES } from "../data/menu";
import { useCart } from "../cart/CartContext";

const featured = new Set(["party-tray", "pink-box"]);

export default function PackagesSection() {
  const { openDialog } = useCart();

  return (
    <section id="packages" className="relative overflow-hidden bg-chamoy-dark text-cream">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[80rem] -translate-x-1/2 rounded-full bg-chamoy/40 blur-[120px]"
      />
      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <Reveal className="text-center">
          <p className="text-xs font-medium tracking-[0.45em] uppercase text-blush">prices · precios</p>
          <h2 className="mt-3 font-script text-6xl text-cream sm:text-7xl">Pick your size</h2>
          <p className="mx-auto mt-4 max-w-md text-cream/60">
            Tap a package, choose your candies and chamoy level — it all lands in your order.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PACKAGES.map((pkg, i) => (
            <Reveal key={pkg.id} delay={(i % 3) * 110}>
              <button
                onClick={() => openDialog(pkg.id)}
                className={`group relative flex h-full w-full flex-col rounded-3xl border p-7 text-left transition-all duration-300 hover:-translate-y-1.5 ${
                  featured.has(pkg.id)
                    ? "border-blush/60 bg-gradient-to-b from-blush-light to-blush text-ink shadow-[0_30px_80px_-30px_rgba(238,198,199,0.5)]"
                    : "border-cream/15 bg-cream/[0.06] text-cream shadow-none hover:border-blush/40 hover:bg-cream/10"
                }`}
              >
                {featured.has(pkg.id) && (
                  <span className="absolute -top-3 right-6 rounded-full bg-chamoy px-3 py-1 text-[0.6rem] font-bold tracking-[0.2em] uppercase text-cream shadow-lg">
                    🎀 fan favorite
                  </span>
                )}
                <p
                  className={`text-[0.62rem] font-semibold tracking-[0.35em] uppercase ${
                    featured.has(pkg.id) ? "text-tajin" : "text-blush/70"
                  }`}
                >
                  {pkg.tag}
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold">{pkg.name}</h3>
                <p className={`mt-3 flex-1 text-sm leading-relaxed ${featured.has(pkg.id) ? "text-ink/65" : "text-cream/60"}`}>
                  {pkg.desc}
                </p>
                <div className="mt-6 flex items-end justify-between">
                  <p className="font-display text-4xl font-bold">
                    <span className="align-top text-lg">$</span>
                    {pkg.price}
                  </p>
                  <span
                    className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide uppercase transition-colors ${
                      featured.has(pkg.id)
                        ? "bg-chamoy text-cream group-hover:bg-chamoy-deep"
                        : "bg-blush text-ink group-hover:bg-cream"
                    }`}
                  >
                    Add to order +
                  </span>
                </div>
              </button>
            </Reveal>
          ))}

          {/* filler card that names the vibe */}
          <Reveal delay={220}>
            <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-dashed border-cream/20 p-7 text-center">
              <p className="font-script text-4xl text-blush">para toda ocasión</p>
              <p className="mt-3 text-sm text-cream/50">
                Birthdays, baby showers, weddings, movie nights —
                custom trays and name labels available. Just ask. 💌
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
