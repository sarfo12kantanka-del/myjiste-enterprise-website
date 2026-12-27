import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { SiteLayout } from "./components/SiteLayout";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import Services from "./pages/Services";

const titles: Record<string, string> = {
  "/": "MYJISTE ENTERPRISE | Air Conditioning Services in Kumasi",
  "/about": "About Us | MYJISTE ENTERPRISE",
  "/services": "AC Services in Kumasi | MYJISTE ENTERPRISE",
  "/gallery": "Gallery | MYJISTE ENTERPRISE",
  "/contact": "Contact Us | MYJISTE ENTERPRISE",
};

function PageEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    document.title = titles[pathname] ?? "MYJISTE ENTERPRISE";
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    window.scrollTo({ top: 0, behavior });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <PageEffects />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </>
  );
}
