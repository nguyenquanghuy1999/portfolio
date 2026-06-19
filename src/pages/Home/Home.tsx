import { cn } from "@/lib/utils";
import About from "./Sections/About";
import Experience from "./Sections/Experience";
import Hero from "./Sections/Hero";
import Section from "./Sections/Section";
import Projects from "./Sections/Projects";

function Home() {
  return (
    <>
      <Section className="h-screen">
        <Hero />
      </Section>
      <Section className="max-w-225 pt-0!">
        <About />
      </Section>
      <Section
        className={cn(
          "max-w-175",
          "tablet:max-w-full",
          "desktop:px-0 desktop:max-w-175",
        )}
      >
        <Experience />
      </Section>
      <Section>
        <Projects />
      </Section>
    </>
  );
}
export default Home;
