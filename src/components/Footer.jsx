import { PHONE_DISPLAY, PHONE_SMS, INSTAGRAM, IG_HANDLE } from "../data/menu";

export default function Footer() {
  return (
    <footer className="bg-chamoy-dark text-cream">
      <div className="mx-auto max-w-6xl px-6 py-16 text-center">
        <p className="font-script text-5xl">Heaven</p>
        <p className="mt-1 text-[0.6rem] font-medium tracking-[0.5em] uppercase text-blush">sweets</p>

        <div className="mx-auto mt-8 flex max-w-md flex-col items-center gap-2 text-sm text-cream/70">
          <p>🧸 Candy's for all occasions · Dulces para toda ocasión</p>
          <p>🏠 Home based · Los Angeles, CA 📍</p>
          <p>
            💌 <a className="underline-offset-4 hover:text-blush hover:underline" href={`sms:${PHONE_SMS}`}>Text {PHONE_DISPLAY}</a>
            {" · "}
            <a className="underline-offset-4 hover:text-blush hover:underline" href={INSTAGRAM} target="_blank" rel="noreferrer">
              {IG_HANDLE}
            </a>
          </p>
        </div>

        <div className="mt-10 flex items-center justify-center gap-3 text-xl">
          <span className="h-px w-14 bg-cream/20" />
          <span>🎀</span>
          <span className="h-px w-14 bg-cream/20" />
        </div>

        <p className="mt-8 text-xs text-cream/40">
          © {new Date().getFullYear()} Heaven Sweets · hecho con amor y chamoy
        </p>
      </div>
    </footer>
  );
}
