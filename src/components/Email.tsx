import { email } from "@/data";
import { cn } from "@/lib/utils";

function Email({ animate = true }: { animate?: boolean }) {
  return (
    <div
      className={cn(
        "desktop:flex fixed right-10.75 bottom-0 hidden flex-col items-center",
        animate && "animate-fade-in-up opacity-0 delay-1800",
      )}
    >
      <a
        href={`mailto:${email}`}
        className="hover:text-brand p-2.5 text-[15px] transition duration-150 ease-in [writing-mode:vertical-rl] hover:-translate-y-1"
      >
        {email}
      </a>
      <span className="bg-text mt-6 block h-22.5 w-px"></span>
    </div>
  );
}
export default Email;
