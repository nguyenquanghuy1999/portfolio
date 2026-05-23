import { cn } from "@/lib/utils";
import resume from "../../../assets/files/resume.pdf";

function ResumeLink() {
  return (
    <div
      className={cn(
        "animate-fade-in-down relative m-auto h-12.5 w-38.25 rounded-md opacity-0 delay-800",
        "desktop:ml-5 desktop:h-10 desktop:w-20.25",
      )}
    >
      <div className={cn("bg-brand absolute inset-0 rounded-sm")}></div>
      <a
        href={resume}
        target="_blank"
        className={cn(
          "text-brand bg-surface absolute inset-0 flex items-center justify-center rounded-sm border border-current text-lg transition duration-300 hover:-translate-1",
          "desktop:bg-bg desktop:text-sm",
        )}
      >
        Resume
      </a>
    </div>
  );
}
export default ResumeLink;
