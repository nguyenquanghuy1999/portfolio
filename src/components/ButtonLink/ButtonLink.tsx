import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  title: string;
  href: string;
  className?: string;
  target?: "_blank" | "_self";
};

function ButtonLink({
  title,
  href,
  className,
  target = "_self",
}: ButtonLinkProps) {
  const shouldAnimate = location.pathname === "/";
  return (
    <div
      className={cn(
        "relative w-fit rounded-md",
        shouldAnimate && "animate-fade-in-down opacity-0 delay-800",
      )}
    >
      <div className={cn("bg-green absolute inset-0 rounded-sm")}></div>
      <a
        href={href}
        target={target}
        className={cn(
          "text-green bg-navy relative flex h-10 min-w-20.25 items-center justify-center rounded-sm border border-current px-2.5 text-sm text-nowrap transition duration-300 hover:-translate-1",
          className,
        )}
      >
        {title}
      </a>
    </div>
  );
}
3;
export default ButtonLink;
