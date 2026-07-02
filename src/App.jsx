import { useEffect } from "react";
import Lenis from "lenis";
import { CartProvider } from "./cart/CartContext";
import CartDrawer from "./cart/CartDrawer";
import AddToOrderDialog from "./cart/AddToOrderDialog";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Intro from "./components/Intro";
import FloatSection from "./components/FloatSection";
import MenuSection from "./components/MenuSection";
import PackagesSection from "./components/PackagesSection";
import HowToOrder from "./components/HowToOrder";
import Footer from "./components/Footer";

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
    window.__lenis = lenis;
    let rafId;
    const raf = (t) => {
      lenis.raf(t);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onScroll = ({ scroll }) => {
      document.querySelectorAll(".scroll-hint").forEach((h) => {
        h.style.opacity = scroll > 60 ? "0" : "1";
        h.style.transition = "opacity 0.4s";
      });
    };
    lenis.on("scroll", onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  return (
    <CartProvider>
      <Nav />
      <main>
        <Hero />
        <Intro />
        <FloatSection />
        <MenuSection />
        <PackagesSection />
        <HowToOrder />
      </main>
      <Footer />
      <CartDrawer />
      <AddToOrderDialog />
    </CartProvider>
  );
}
