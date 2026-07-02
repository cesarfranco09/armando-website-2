import { useEffect, useRef } from "react";

/**
 * Scroll-scrubbed canvas frame sequence.
 * Outer section is `scrollVh` tall; inner stage is sticky 100vh.
 * Scroll progress through the section picks the frame; overlay lines
 * fade over per-line [in,out] progress windows.
 */
export default function ScrollScrub({
  frameCount,
  framePath,
  lines = [],
  scrollVh = 500,
  bg = "#3d060c",
  children,
}) {
  const sectionRef = useRef(null);
  const canvasRef = useRef(null);
  const lineRefs = useRef([]);
  const frameRef = useRef(-1);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;
    const ctx = canvas.getContext("2d", { alpha: false });

    let firstDrawn = false;
    const images = [];
    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.src = framePath(i + 1);
      if (i === 0) {
        img.onload = () => {
          if (!firstDrawn) {
            firstDrawn = true;
            draw(0);
          }
        };
      }
      images[i] = img;
    }

    const draw = (index) => {
      const img = images[index];
      if (!img || !img.complete || !img.naturalWidth) return;
      const cw = canvas.clientWidth;
      const ch = canvas.clientHeight;
      const ir = img.naturalWidth / img.naturalHeight;
      const cr = cw / ch;
      let dw, dh, dx, dy;
      if (ir > cr) {
        dh = ch; dw = ch * ir; dx = (cw - dw) / 2; dy = 0;
      } else {
        dw = cw; dh = cw / ir; dx = 0; dy = (ch - dh) / 2;
      }
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, cw, ch);
      ctx.drawImage(img, dx, dy, dw, dh);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(Math.max(frameRef.current, 0));
    };

    let ticking = false;
    const render = () => {
      ticking = false;
      const rect = section.getBoundingClientRect();
      if (rect.bottom < -window.innerHeight || rect.top > window.innerHeight * 2) return;
      const scrollable = rect.height - window.innerHeight;
      const p = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      const idx = Math.min(frameCount - 1, Math.floor(p * (frameCount - 1)));
      if (idx !== frameRef.current) {
        frameRef.current = idx;
        draw(idx);
      }
      lineRefs.current.forEach((el, i) => {
        if (!el || !lines[i]) return;
        const { in: a, out: b } = lines[i];
        // trapezoid: quick fade in, long hold at full opacity, quick fade out
        const t = (p - a) / (b - a);
        const edge = 0.1;
        let o = t < 0 || t > 1 ? 0 : t < edge ? t / edge : t > 1 - edge ? (1 - t) / edge : 1;
        o = Math.max(0, Math.min(1, o));
        el.style.opacity = o.toFixed(3);
        el.style.transform = `translateY(${(1 - o) * 28}px)`;
      });
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(render);
      }
    };

    resize();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", resize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
    };
  }, [frameCount, framePath, lines, bg]);

  return (
    <section ref={sectionRef} className="relative" style={{ height: `${scrollVh}vh` }}>
      <div className="sticky top-0 h-screen overflow-hidden grain" style={{ background: bg }}>
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
        {lines.map((l, i) => (
          <div
            key={i}
            ref={(el) => (lineRefs.current[i] = el)}
            className="pointer-events-none absolute inset-x-0 z-10 px-6 text-center opacity-0"
            style={{ top: l.top ?? "50%" }}
          >
            {l.node}
          </div>
        ))}
        {children}
      </div>
    </section>
  );
}
