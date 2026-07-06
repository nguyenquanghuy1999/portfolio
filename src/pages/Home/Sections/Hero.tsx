import { cn } from "@/lib/utils";
import Section from "./Section";

function Hero() {
  return (
    <Section className="h-screen justify-center pt-0! pb-0!">
      <p
        className={cn(
          "text-green animate-fade-in-up opacity-0 delay-200 lg:delay-1000",
        )}
      >
        Hi, my name is
      </p>
      <h1
        className={cn(
          "text-lightest-slate animate-fade-in-up text-[clamp(40px,8vw,80px)] font-medium opacity-0 delay-400 lg:delay-1200",
        )}
      >
        Huy Nguyen.
      </h1>
      <h2
        className={cn(
          "animate-fade-in-up text-[clamp(40px,8vw,80px)] leading-[1.1] font-medium opacity-0 delay-600 lg:delay-1400",
        )}
      >
        I build things for the web.
      </h2>
      <p
        className={cn(
          "animate-fade-in-up mt-5 opacity-0 delay-800 lg:delay-1600",
        )}
      >
        I’m a software engineer specializing in building (and occasionally
        designing) exceptional digital experiences. Currently, I’m focused on
        building modern, accessible, and user-centered web applications.
      </p>
    </Section>
  );
}
export default Hero;
