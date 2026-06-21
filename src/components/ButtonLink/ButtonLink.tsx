import { cn } from "@/lib/utils";

type ButtonLinkProps = {
  title: string;
  href: string;
  className?: {
    root?: string;
    link?: string;
  };
  animate?: boolean;
};

function ButtonLink({ title, href, className, animate }: ButtonLinkProps) {
  return (
    <div
      className={cn(
        "relative m-auto rounded-md",
        animate && "animate-fade-in-down opacity-0 delay-800",
        className?.root,
      )}
    >
      <div className={cn("bg-brand absolute inset-0 rounded-sm")}></div>
      <a
        href={href}
        target="_blank"
        className={cn(
          "text-brand bg-surface absolute inset-0 flex items-center justify-center rounded-sm border border-current text-lg transition duration-300 hover:-translate-1",
          className?.link,
        )}
      >
        {title}
      </a>
    </div>
  );
}
export default ButtonLink;
