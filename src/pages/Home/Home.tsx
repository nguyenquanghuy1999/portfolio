import Email from "@/components/Email";
import Social from "@/components/Social";
import { useEffect } from "react";
import { useLocation } from "react-router";
import About from "./Sections/About";
import Contact from "./Sections/Contact";
import Experience from "./Sections/Experience";
import Hero from "./Sections/Hero";
import Projects from "./Sections/Projects";

function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const currentSection = document.querySelector(hash);
    currentSection?.scrollIntoView();
  }, []);

  return (
    <div className="min-[1023px]:px-25">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Contact />
      <Social />
      <Email />
    </div>
  );
}
export default Home;
