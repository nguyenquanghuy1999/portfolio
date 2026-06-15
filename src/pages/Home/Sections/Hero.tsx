import { cn } from "@/lib/utils";

function Hero() {
  return (
    <div
      className={cn(
        "mt-12.5",
        "2xl:flex 2xl:h-full 2xl:flex-col 2xl:justify-center",
      )}
    >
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
          "text-heading animate-fade-in-up text-[40px] font-medium opacity-0 delay-400",
          "tablet:text-[61px]",
          "desktop:text-[80px] desktop:delay-1200",
        )}
      >
        Huy Nguyen.
      </h1>
      <h2
        className={cn(
          "animate-fade-in-up text-[40px] leading-[1.1] font-medium opacity-0 delay-600",
          "tablet:text-[61px]",
          "desktop:text-[80px] desktop:delay-1400",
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
    </div>
  );
}
export default Hero;
