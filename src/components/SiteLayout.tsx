import { Outlet } from "react-router-dom";
import { Footer } from "./Footer";
import { FloatingActions } from "./FloatingActions";
import { Navbar } from "./Navbar";

export function SiteLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
