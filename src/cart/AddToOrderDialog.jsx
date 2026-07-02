import { useEffect, useState } from "react";
import { CANDIES, PACKAGES } from "../data/menu";
import { useCart } from "./CartContext";
import useLockScroll from "../hooks/useLockScroll";

export const EXTRA_CHAMOY_PRICE = 1;

const SINGLE_IDS = ["8oz-container", "mini-bags"];
const PLATTER_IDS = ["party-tray", "pink-box", "mini-box", "jumbo-bag"];
const platterSizes = PACKAGES.filter((p) => PLATTER_IDS.includes(p.id));

export const ESCARCHADO_PRICE = 1;

function ChamoyPicker({ chamoy, setChamoy }) {
  return (
    <div className="mt-6">
      <p className="font-display text-sm font-semibold tracking-wide uppercase text-ink/70">Chamoy level</p>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <button
          onClick={() => setChamoy("regular")}
          className={`rounded-2xl border px-4 py-3 text-sm font-medium transition-all ${
            chamoy === "regular"
              ? "border-chamoy bg-chamoy text-cream shadow-md"
              : "border-blush bg-white text-ink/80 hover:border-chamoy/50"
          }`}
        >
          Regular chamoy
        </button>
        <button
          onClick={() => setChamoy("extra")}
          className={`rounded-2xl border px-4 py-3 text-sm font-medium transition-all ${
            chamoy === "extra"
              ? "border-chamoy bg-chamoy text-cream shadow-md"
              : "border-blush bg-white text-ink/80 hover:border-chamoy/50"
          }`}
        >
          Extra chamoy 🔥 <span className={chamoy === "extra" ? "text-blush" : "text-tajin"}>+$1</span>
        </button>
      </div>
    </div>
  );
}

function EscarchadoToggle({ escarchado, setEscarchado, hasGummies }) {
  return (
    <div className="mt-6">
      <p className="font-display text-sm font-semibold tracking-wide uppercase text-ink/70">Escarchado</p>
      <button
        disabled={!hasGummies}
        onClick={() => setEscarchado(!escarchado)}
        className={`mt-3 flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm font-medium transition-all ${
          escarchado
            ? "border-chamoy bg-chamoy text-cream shadow-md"
            : "border-blush bg-white text-ink/80 hover:border-chamoy/50"
        } disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:border-blush`}
      >
        <span>
          Make it escarchado ✨ <span className={escarchado ? "text-blush" : "text-tajin"}>+${ESCARCHADO_PRICE}</span>
        </span>
        <span
          className={`flex h-5 w-5 items-center justify-center rounded-full border text-xs ${
            escarchado ? "border-cream bg-cream text-chamoy" : "border-blush"
          }`}
        >
          {escarchado ? "✓" : ""}
        </span>
      </button>
      <p className="mt-2 text-xs leading-relaxed text-ink/50">
        {hasGummies
          ? "Frosted candy-sugar finish — solo para gomitas 🍬 (gummy candies only)."
          : "Escarchado is only available for gummy candies — pick a gomita to unlock it."}
      </p>
    </div>
  );
}

function CandyChips({ picked, toggle, max }) {
  return (
    <div className="mt-5">
      <p className="font-display text-sm font-semibold tracking-wide uppercase text-ink/70">
        {max === 1 ? "Your candy" : "Your candies"}{" "}
        <span className="text-chamoy">({picked.length}/{max})</span>
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        {CANDIES.map((c) => {
          const on = picked.includes(c.id);
          return (
            <button
              key={c.id}
              onClick={() => toggle(c.id)}
              className={`rounded-full border px-3 py-1.5 text-sm transition-all ${
                on
                  ? "border-chamoy bg-chamoy text-cream shadow-md"
                  : "border-blush bg-white text-ink/80 hover:border-chamoy/50"
              }`}
            >
              {c.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function AddToOrderDialog() {
  const { dialogPackage: pkg, dialogPreselect, closeDialog, add, openDrawer } = useCart();
  const [mode, setMode] = useState("single");
  const [singleSize, setSingleSize] = useState("8oz-container");
  const [platterSize, setPlatterSize] = useState("party-tray");
  const [picked, setPicked] = useState([]);
  const [chamoy, setChamoy] = useState("regular");
  const [escarchado, setEscarchado] = useState(false);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    if (!pkg) return;
    if (PLATTER_IDS.includes(pkg.id)) {
      setMode("platter");
      setPlatterSize(pkg.id);
      setPicked(dialogPreselect.slice(0, pkg.maxCandies));
    } else {
      setMode("single");
      setSingleSize(SINGLE_IDS.includes(pkg.id) ? pkg.id : "8oz-container");
      setPicked(dialogPreselect.slice(0, 1));
    }
    setChamoy("regular");
    setEscarchado(false);
    setQty(1);
  }, [pkg, dialogPreselect]);

  useLockScroll(!!pkg);

  if (!pkg) return null;

  const isRimdip = pkg.id === "8oz-rimdip";
  const activePkg = isRimdip
    ? pkg
    : mode === "single"
      ? PACKAGES.find((p) => p.id === singleSize)
      : PACKAGES.find((p) => p.id === platterSize);
  const maxCandies = isRimdip ? 0 : mode === "single" ? 1 : activePkg.maxCandies;
  const hasGummies = picked.some((id) => CANDIES.find((c) => c.id === id)?.category === "gummies");
  const escarchadoOn = escarchado && hasGummies;
  const unitPrice =
    activePkg.price +
    (!isRimdip && chamoy === "extra" ? EXTRA_CHAMOY_PRICE : 0) +
    (!isRimdip && escarchadoOn ? ESCARCHADO_PRICE : 0);
  const canAdd = isRimdip || picked.length > 0;

  const toggle = (id) => {
    setPicked((cur) => {
      if (cur.includes(id)) return cur.filter((c) => c !== id);
      if (maxCandies === 1) return [id];
      return cur.length < maxCandies ? [...cur, id] : cur;
    });
  };

  const switchMode = (m) => {
    setMode(m);
    if (m === "single") setPicked((cur) => cur.slice(0, 1));
    else setPicked((cur) => cur.slice(0, PACKAGES.find((p) => p.id === platterSize).maxCandies));
  };

  const close = () => closeDialog();

  const submit = () => {
    add({
      packageId: activePkg.id,
      name: activePkg.name,
      price: unitPrice,
      maxCandies: isRimdip ? 0 : maxCandies,
      candies: isRimdip ? [] : picked,
      chamoy: isRimdip ? "regular" : chamoy,
      escarchado: !isRimdip && escarchadoOn,
      qty,
    });
    closeDialog();
    openDrawer();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center">
      <button
        aria-label="Close"
        className="absolute inset-0 bg-ink/50 backdrop-blur-sm animate-fade-in"
        onClick={close}
      />
      <div
        data-lenis-prevent
        className="animate-pop-in relative m-0 max-h-[88vh] w-full overflow-y-auto overscroll-contain rounded-t-3xl bg-cream p-6 shadow-2xl sm:m-6 sm:max-w-lg sm:rounded-3xl sm:p-8"
      >
        <button
          onClick={close}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-blush bg-white text-ink/70 shadow-sm transition-colors hover:bg-blush-light hover:text-chamoy"
        >
          ✕
        </button>

        {isRimdip ? (
          <>
            <p className="pr-10 font-script text-3xl text-chamoy">{pkg.name}</p>
            <p className="mt-1 text-sm text-ink/60">${pkg.price} · {pkg.desc}</p>
          </>
        ) : (
          <>
            {/* mode toggle */}
            <div className="mr-11 grid grid-cols-2 gap-2 rounded-2xl bg-blush-light p-1.5">
              <button
                onClick={() => switchMode("single")}
                className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
                  mode === "single" ? "bg-chamoy text-cream shadow-md" : "text-ink/60 hover:text-chamoy"
                }`}
              >
                🍬 Single item
              </button>
              <button
                onClick={() => switchMode("platter")}
                className={`rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
                  mode === "platter" ? "bg-chamoy text-cream shadow-md" : "text-ink/60 hover:text-chamoy"
                }`}
              >
                🎀 Build a platter
              </button>
            </div>

            {mode === "single" ? (
              <>
                <p className="mt-5 font-script text-3xl text-chamoy">{activePkg.name}</p>
                <p className="mt-1 text-sm text-ink/60">
                  ${activePkg.price} · one candy, fully loaded with chamoy
                </p>
                <CandyChips picked={picked} toggle={toggle} max={1} />
                <ChamoyPicker chamoy={chamoy} setChamoy={setChamoy} />
                <EscarchadoToggle escarchado={escarchadoOn} setEscarchado={setEscarchado} hasGummies={hasGummies} />
              </>
            ) : (
              <>
                <p className="mt-5 font-script text-3xl text-chamoy">Build your platter</p>
                <p className="mt-1 text-sm text-ink/60">Pick a size, then load it with your favorites.</p>

                {/* size selector */}
                <div className="mt-4 grid grid-cols-2 gap-2">
                  {platterSizes.map((s) => {
                    const on = platterSize === s.id;
                    return (
                      <button
                        key={s.id}
                        onClick={() => {
                          setPlatterSize(s.id);
                          setPicked((cur) => cur.slice(0, s.maxCandies));
                        }}
                        className={`rounded-2xl border p-3 text-left transition-all ${
                          on
                            ? "border-chamoy bg-chamoy text-cream shadow-md"
                            : "border-blush bg-white text-ink/80 hover:border-chamoy/50"
                        }`}
                      >
                        <p className="font-display text-sm font-semibold">{s.name}</p>
                        <p className={`text-xs ${on ? "text-blush" : "text-ink/50"}`}>
                          ${s.price} · up to {s.maxCandies} {s.maxCandies === 1 ? "candy" : "candies"}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <CandyChips picked={picked} toggle={toggle} max={maxCandies} />
                <ChamoyPicker chamoy={chamoy} setChamoy={setChamoy} />
                <EscarchadoToggle escarchado={escarchadoOn} setEscarchado={setEscarchado} hasGummies={hasGummies} />
              </>
            )}
          </>
        )}

        <div className="mt-6 flex items-center justify-between">
          <div className="flex items-center gap-3 rounded-full border border-blush bg-white px-2 py-1">
            <button className="h-8 w-8 rounded-full text-lg hover:bg-blush-light" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
            <span className="min-w-6 text-center font-medium">{qty}</span>
            <button className="h-8 w-8 rounded-full text-lg hover:bg-blush-light" onClick={() => setQty(qty + 1)}>+</button>
          </div>
          <button
            disabled={!canAdd}
            onClick={submit}
            className="rounded-full bg-chamoy px-6 py-3 font-medium text-cream shadow-lg shadow-chamoy/25 transition-all hover:bg-chamoy-deep disabled:cursor-not-allowed disabled:opacity-40"
          >
            Add to order · ${unitPrice * qty}
          </button>
        </div>
      </div>
    </div>
  );
}
