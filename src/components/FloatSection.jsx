import ScrollScrub from "./ScrollScrub";
import { FRAME_COUNTS } from "../config/frames";

const framePath = (i) => `/frames/float/frame_${String(i).padStart(4, "0")}.jpg`;

export default function FloatSection() {
  const lines = [
    {
      in: -0.4,
      out: 0.42,
      top: "16%",
      node: (
        <p className="font-display text-[clamp(1.8rem,4.5vw,3.4rem)] font-semibold text-cream drop-shadow-[0_4px_30px_rgba(61,6,12,0.8)]">
          Extra chamoy? <span className="font-script font-normal text-blush">Siempre.</span>
        </p>
      ),
    },
    {
      in: 0.46,
      out: 0.78,
      top: "70%",
      node: (
        <p className="mx-auto max-w-2xl font-display text-[clamp(1.4rem,3.5vw,2.4rem)] font-medium italic text-cream drop-shadow-[0_4px_30px_rgba(61,6,12,0.8)]">
          Pick your candies. Pick your size. We do the rest.
        </p>
      ),
    },
    {
      in: 0.82,
      out: 1.5,
      top: "48%",
      node: (
        <p className="font-script text-[clamp(2.5rem,7vw,5rem)] text-cream drop-shadow-[0_4px_30px_rgba(61,6,12,0.8)]">
          escoge tus favoritos ↓
        </p>
      ),
    },
  ];

  return (
    <ScrollScrub
      frameCount={FRAME_COUNTS.float}
      framePath={framePath}
      lines={lines}
      scrollVh={700}
      bg="#3d060c"
    />
  );
}
