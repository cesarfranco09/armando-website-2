import { useEffect, useState } from "react";
import { useCart } from "../cart/CartContext";

const LINKS = [
  { label: "Menu", href: "#menu" },
  { label: "Prices", href: "#packages" },
  { label: "How to order", href: "#order" },
];

export default function Nav() {
  const { count, openDrawer } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(true);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const hero = document.getElementById("top");
      const limit = hero ? hero.offsetHeight - 90 : 600;
      setOverHero(window.scrollY < limit);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (e, href) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -70, duration: 1.4 });
    else el.scrollIntoView({ behavior: "smooth" });
  };

  const dark = overHero; // over the cinematic sections the bar sits on dark footage
  const barClass = !scrolled
    ? "bg-transparent"
    : dark
      ? "bg-chamoy-dark/40 backdrop-blur-md border-b border-cream/10"
      : "bg-cream/85 backdrop-blur-md border-b border-blush shadow-[0_10px_40px_-18px_rgba(163,22,33,0.25)]";
  const textClass = dark ? "text-cream" : "text-ink";

  return (
    <nav className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${barClass}`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <a
          href="#top"
          onClick={(e) => goTo(e, "#top")}
          className={`flex items-baseline gap-1.5 ${textClass}`}
        >
          <span className="font-script text-2xl leading-none">Heaven</span>
          <span className={`text-[0.58rem] font-medium tracking-[0.4em] uppercase ${dark ? "text-blush" : "text-ink/60"}`}>
            Sweets
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => goTo(e, l.href)}
              className={`group relative text-[0.72rem] font-semibold tracking-[0.22em] uppercase transition-colors ${textClass} ${
                dark ? "hover:text-blush" : "hover:text-chamoy"
              }`}
            >
              {l.label}
              <span
                className={`absolute -bottom-1.5 left-0 h-px w-0 transition-all duration-300 group-hover:w-full ${
                  dark ? "bg-blush" : "bg-chamoy"
                }`}
              />
            </a>
          ))}
        </div>

        <button
          onClick={openDrawer}
          className="relative flex items-center gap-2 rounded-full bg-chamoy px-4 py-2 text-sm font-medium text-cream shadow-lg shadow-chamoy/30 transition-transform hover:scale-105 sm:px-5 sm:py-2.5"
          aria-label="Open your order"
        >
          <span>🎀</span>
          <span className="hidden sm:inline">Your order</span>
          {count > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-cream px-1 text-xs font-bold text-chamoy">
              {count}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}
