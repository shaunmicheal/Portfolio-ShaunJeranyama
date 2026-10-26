import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import SmoothScroll from "./components/SmoothScroll";
import Home from "./pages/Home";
import WorksPage from "./pages/WorksPage";
import ProjectPage from "./pages/ProjectPage";
import NotFound from "./pages/NotFound";
import { ScrollTrigger } from "./lib/gsap";
import { scrollToTarget } from "./lib/scroll";


function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        if (window.location.hash) {
          scrollToTarget(window.location.hash);
        }
      });
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  return null;
}

function Shell() {
  return (
    <>
      <SmoothScroll />
      <RouteEffects />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/works" element={<WorksPage />} />
        <Route path="/works/:slug" element={<ProjectPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}

export default App;
