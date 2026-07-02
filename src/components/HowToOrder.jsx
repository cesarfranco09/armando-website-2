import Reveal from "./Reveal";
import { PHONE_DISPLAY, PHONE_SMS, INSTAGRAM, IG_HANDLE } from "../data/menu";
import { useCart } from "../cart/CartContext";

const STEPS = [
  { n: "01", title: "What type of candy", desc: "Pick from the menu — gomitas, cacahuates, dulces tradicionales." },
  { n: "02", title: "How many containers", desc: "One 8oz for you, or a party tray for everyone." },
  { n: "03", title: "What size", desc: "Mini bags to party trays — every budget is covered." },
  { n: "04", title: "Regular or extra chamoy", desc: "Extra chamoy is +$1 🔥 — and gummy candies can come escarchadas ✨ (+$1, gomitas only)." },
];

export default function HowToOrder() {
  const { openDrawer } = useCart();

  return (
    <section id="order" className="bg-cream">
      <div className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
        <Reveal className="text-center">
          <p className="text-xs font-medium tracking-[0.45em] uppercase text-tajin">when ordering · para ordenar</p>
          <h2 className="mt-3 font-script text-6xl text-chamoy sm:text-7xl">How to order</h2>
        </Reveal>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 110}>
              <div className="h-full rounded-3xl border border-blush bg-white p-7">
                <p className="font-display text-5xl font-light text-blush">{s.n}</p>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={160}>
          <div className="mx-auto mt-16 max-w-3xl rounded-3xl bg-blush-light p-8 text-center sm:p-12">
            <p className="font-script text-4xl text-chamoy">ready when you are</p>
            <p className="mx-auto mt-4 max-w-lg text-ink/65">
              Build your order right here on the site, then send it by text or DM.
              A <strong>50% non-refundable deposit</strong> books your order for events. ❤️
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <button
                onClick={openDrawer}
                className="w-full rounded-full bg-chamoy px-8 py-4 font-medium text-cream shadow-xl shadow-chamoy/25 transition-transform hover:scale-105 sm:w-auto"
              >
                🎀 Review your order
              </button>
              <a
                href={`sms:${PHONE_SMS}`}
                className="w-full rounded-full border-2 border-chamoy px-8 py-[0.85rem] font-medium text-chamoy transition-colors hover:bg-chamoy hover:text-cream sm:w-auto"
              >
                Text {PHONE_DISPLAY}
              </a>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noreferrer"
                className="w-full rounded-full border-2 border-chamoy px-8 py-[0.85rem] font-medium text-chamoy transition-colors hover:bg-chamoy hover:text-cream sm:w-auto"
              >
                DM {IG_HANDLE}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
