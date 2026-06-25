import { cn } from "@/lib/utils";

function Hero() {
  return (
    <>
      <p
        className={cn(
          "text-brand animate-fade-in-up opacity-0 delay-200",
          "desktop:delay-1000",
        )}
      >
        Hi, my name is
      </p>
      <h1
        className={cn(
          "text-heading animate-fade-in-up text-[clamp(40px,8vw,80px)] font-medium opacity-0 delay-400",
          "desktop:delay-1200",
        )}
      >
        Huy Nguyen.
      </h1>
      <h2
        className={cn(
          "animate-fade-in-up text-[clamp(40px,8vw,80px)] leading-[1.1] font-medium opacity-0 delay-600",
          "desktop:delay-1400",
        )}
      >
        I build things for the web.
      </h2>
      <p
        className={cn(
          "animate-fade-in-up mt-5 opacity-0 delay-800",
          "desktop:delay-1600",
        )}
      >
        I’m a software engineer specializing in building (and occasionally
        designing) exceptional digital experiences. Currently, I’m focused on
        building modern, accessible, and user-centered web applications.
      </p>
    </>
  );
}
export default Hero;
