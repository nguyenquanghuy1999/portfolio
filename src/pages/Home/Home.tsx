import Email from "@/components/Email";
import Social from "@/components/Social";
import { useEffect } from "react";
import { useLocation } from "react-router";
import About from "./Sections/About";
import Contact from "./Sections/Contact";
import Experience from "./Sections/Experience";
import Hero from "./Sections/Hero";
import Projects from "./Sections/Projects";
import Section from "./Sections/Section";

function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const currentSection = document.querySelector(hash);
    currentSection?.scrollIntoView();
  }, []);

  return (
    <div className="min-[1023px]:px-25">
      <Section className="h-screen justify-center pt-0! pb-0!">
        <Hero />
      </Section>
      <Section id="about" className="max-w-225">
        <About />
      </Section>
      <Section
        id="experience"
        className="max-w-175 md:max-w-full lg:max-w-175 lg:px-0"
      >
        <Experience />
      </Section>
      <Section id="work" className="max-w-225">
        <Projects />
      </Section>
      <Section id="contact" className="max-w-150">
        <Contact />
      </Section>
      <Social />
      <Email />
    </div>
  );
}
export default Home;
