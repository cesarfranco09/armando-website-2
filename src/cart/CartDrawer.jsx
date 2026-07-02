import { useState } from "react";
import { useCart } from "./CartContext";
import useLockScroll from "../hooks/useLockScroll";
import { buildOrderMessage, smsHref } from "./orderMessage";
import { CANDIES, INSTAGRAM, IG_HANDLE, PHONE_DISPLAY } from "../data/menu";

const candyName = (id) => CANDIES.find((c) => c.id === id)?.name ?? id;

export default function CartDrawer() {
  const { items, total, drawerOpen, closeDrawer, remove, setQty, clear } = useCart();
  const [copied, setCopied] = useState(false);

  useLockScroll(drawerOpen);

  if (!drawerOpen) return null;

  const message = buildOrderMessage(items, total);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — the textarea below still shows the message */
    }
  };

  return (
    <div className="fixed inset-0 z-50">
      <button
        aria-label="Close cart"
        className="absolute inset-0 bg-ink/50 backdrop-blur-sm animate-fade-in"
        onClick={closeDrawer}
      />
      <aside
        data-lenis-prevent
        className="animate-slide-in absolute right-0 top-0 flex h-full w-full flex-col overscroll-contain bg-cream shadow-2xl sm:max-w-md"
      >
        <header className="flex items-center justify-between border-b border-blush px-6 py-5">
          <div>
            <p className="font-script text-3xl text-chamoy">Your order</p>
            <p className="text-xs tracking-widest uppercase text-ink/50">Heaven Sweets · Los Angeles</p>
          </div>
          <button
            onClick={closeDrawer}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-blush text-lg hover:bg-blush-light"
            aria-label="Close"
          >
            ✕
          </button>
        </header>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
            <span className="text-4xl">🎀</span>
            <p className="font-display text-lg">Your tray is empty</p>
            <p className="text-sm text-ink/60">
              Pick a package below and load it with your favorite candies.
            </p>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              {items.map((it) => (
                <li key={it.id} className="rounded-2xl border border-blush bg-white p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-display font-semibold">{it.name}</p>
                      {it.candies.length > 0 && (
                        <p className="mt-0.5 text-sm text-ink/60">
                          {it.candies.map(candyName).join(", ")}
                        </p>
                      )}
                      {it.maxCandies !== 0 && (
                        <p className="mt-0.5 text-xs uppercase tracking-wide text-tajin">
                          {it.chamoy === "extra" ? "extra chamoy +$1 🔥" : "regular chamoy"}
                          {it.escarchado && " · escarchado +$1 ✨"}
                        </p>
                      )}
                    </div>
                    <p className="font-display font-semibold text-chamoy">${it.price * it.qty}</p>
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-2 rounded-full border border-blush px-2 py-0.5">
                      <button className="h-7 w-7 rounded-full hover:bg-blush-light" onClick={() => setQty(it.id, it.qty - 1)}>−</button>
                      <span className="min-w-5 text-center text-sm">{it.qty}</span>
                      <button className="h-7 w-7 rounded-full hover:bg-blush-light" onClick={() => setQty(it.id, it.qty + 1)}>+</button>
                    </div>
                    <button className="text-xs text-ink/40 underline-offset-2 hover:text-chamoy hover:underline" onClick={() => remove(it.id)}>
                      remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="border-t border-blush bg-blush-light/60 px-6 py-5">
              <div className="flex items-center justify-between">
                <p className="text-sm uppercase tracking-widest text-ink/60">Total</p>
                <p className="font-display text-2xl font-bold text-chamoy">${total}</p>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-ink/55">
                Orders are confirmed by text or DM — a 50% non-refundable deposit books your order. 💌
              </p>
              <div className="mt-4 grid gap-2">
                <a
                  href={smsHref(message)}
                  className="rounded-full bg-chamoy px-5 py-3 text-center font-medium text-cream shadow-lg shadow-chamoy/25 transition-colors hover:bg-chamoy-deep"
                >
                  Send order by text · {PHONE_DISPLAY}
                </a>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={copy}
                    className="rounded-full border border-chamoy px-4 py-2.5 text-sm font-medium text-chamoy transition-colors hover:bg-chamoy hover:text-cream"
                  >
                    {copied ? "Copied! ✓" : "Copy for DM"}
                  </button>
                  <a
                    href={INSTAGRAM}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-chamoy px-4 py-2.5 text-center text-sm font-medium text-chamoy transition-colors hover:bg-chamoy hover:text-cream"
                  >
                    DM {IG_HANDLE}
                  </a>
                </div>
                <button onClick={clear} className="mt-1 text-xs text-ink/40 underline-offset-2 hover:text-chamoy hover:underline">
                  clear order
                </button>
              </div>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
