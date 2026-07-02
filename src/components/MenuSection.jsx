import Reveal from "./Reveal";
import { CANDIES, CATEGORIES } from "../data/menu";
import { useCart } from "../cart/CartContext";

function CandyCard({ candy, delay }) {
  const { openDialog } = useCart();

  return (
    <Reveal delay={delay}>
      <button
        onClick={() => openDialog("8oz-container", [candy.id])}
        className="group w-full text-left"
        aria-label={`Order ${candy.name} in an 8oz container`}
      >
        <div className="relative overflow-hidden rounded-2xl shadow-[0_18px_45px_-22px_rgba(163,22,33,0.45)]">
          <img
            src={candy.img}
            alt={candy.name}
            loading="lazy"
            className="aspect-square w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-chamoy-dark/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="absolute inset-x-3 bottom-3 translate-y-2 rounded-full bg-cream/95 px-3 py-2 text-center text-xs font-semibold tracking-wide text-chamoy opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            + 8oz container · $10
          </span>
        </div>
        <div className="mt-3 px-1">
          <p className="font-display font-semibold leading-tight text-ink">{candy.name}</p>
          <p className="mt-0.5 font-display text-sm italic leading-snug text-chamoy">{candy.note}</p>
        </div>
      </button>
    </Reveal>
  );
}

export default function MenuSection() {
  return (
    <section id="menu" className="relative bg-blush-light">
      {/* subtle repeating watermark, like their backdrop paper */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='190' height='110'%3E%3Ctext x='10' y='60' font-family='cursive' font-size='34' font-style='italic' fill='%231a1214'%3EHeaven%3C/text%3E%3C/svg%3E\")",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <Reveal className="text-center">
          <p className="text-xs font-medium tracking-[0.45em] uppercase text-tajin">the menu · el menú</p>
          <h2 className="mt-3 font-script text-6xl text-chamoy sm:text-7xl">Menu</h2>
          <p className="mx-auto mt-4 max-w-md text-ink/60">
            Every candy comes regular or <em className="text-chamoy">extra</em> chamoy — and
            gomitas can come <em className="text-chamoy">escarchadas</em> ✨. Tap one to grab
            it in an 8oz container, or build a tray below.
          </p>
        </Reveal>

        {CATEGORIES.map((cat) => {
          const candies = CANDIES.filter((c) => c.category === cat.id);
          return (
            <div key={cat.id} className="mt-20 first-of-type:mt-16">
              <Reveal>
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-chamoy/15 pb-4">
                  <div className="flex items-baseline gap-4">
                    <h3 className="font-display text-3xl font-semibold text-ink sm:text-4xl">{cat.label}</h3>
                    <p className="font-script text-2xl text-tajin">{cat.es}</p>
                  </div>
                  <p className="text-xs font-medium tracking-[0.3em] uppercase text-ink/40">
                    {candies.length} {candies.length === 1 ? "antojo" : "antojos"}
                  </p>
                </div>
              </Reveal>
              <div
                className={`mt-8 grid gap-x-5 gap-y-9 ${
                  candies.length > 6
                    ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
                    : "grid-cols-2 sm:grid-cols-3"
                }`}
              >
                {candies.map((c, i) => (
                  <CandyCard key={c.id} candy={c} delay={(i % 5) * 70} />
                ))}
              </div>
            </div>
          );
        })}

        <Reveal delay={150} className="mt-16 text-center">
          <p className="text-sm text-ink/50">
            Don't see your favorite? Ask — if we can chamoy it, we will. 🍭
          </p>
        </Reveal>
      </div>
    </section>
  );
}
