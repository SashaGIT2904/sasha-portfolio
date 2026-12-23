import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Maker } from "./components/Maker";
import { Projects } from "./components/Projects";
import { Toolkit } from "./components/Toolkit";
import { useI18n } from "./i18n";

export default function App() {
  const { t } = useI18n();
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
        <a
          href="#main"
          className="fixed top-3 left-3 z-50 -translate-y-20 rounded-md bg-filament px-4 py-2 font-semibold text-ink focus:translate-y-0"
        >
          {t.skip}
        </a>
        <Header />
        <main id="main">
          <Hero />
          <Projects />
          <Experience />
          <About />
          <Toolkit />
          <Maker />
          <Contact />
        </main>
      </MotionConfig>
    </LazyMotion>
  );
}
