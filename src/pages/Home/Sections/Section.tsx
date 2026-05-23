import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

function Section({ children }: { children: ReactNode }) {
  return (
    <div
      className={cn(
        "m-auto flex max-w-250 flex-col px-6.25 py-15",
        "tablet:px-12.5",
        "desktop:py-25",
      )}
    >
      {children}
    </div>
  );
}
export default Section;
