import { cn } from "@/lib/utils";

function SectionTitle({
  number,
  title,
}: {
  number: number | string;
  title: string;
}) {
  return (
    <div className="mb-10 flex items-center">
      <span className="text-green mt-1 mr-2 text-2xl">{number}. </span>
      <h2
        className={cn(
          "text-lightest-slate text-[26px] font-medium text-nowrap md:text-3xl",
        )}
      >
        {title}
      </h2>
      <span
        className={cn(
          "ml-5 inline-block h-px w-full bg-[#233554] md:w-full lg:w-75",
        )}
      ></span>
    </div>
  );
}
export default SectionTitle;
