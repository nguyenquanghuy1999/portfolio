import { cn } from "@/lib/utils";
import type { ReactNode } from "react";
import ScrollReveal from "@/components/ScrollReveal";

type SectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
};

function Section({ children, className, id }: SectionProps) {
  return (
    <div
      id={id}
      className={cn(
        "m-auto flex max-w-250 flex-col px-6.25 py-15",
        "tablet:px-12.5",
        "desktop:py-25",
        className,
      )}
    >
      <ScrollReveal>{children}</ScrollReveal>
    </div>
  );
}
export default Section;
