import About from "./Sections/About";
import Hero from "./Sections/Hero";
import Section from "./Sections/Section";

function Home() {
  return (
    <>
      <Section className="h-screen">
        <Hero />
      </Section>
      <Section className="max-w-225 pt-0!">
        <About />
      </Section>
    </>
  );
}
export default Home;
