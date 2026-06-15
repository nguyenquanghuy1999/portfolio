import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import SectionTitle from "./SectionTitle";
import ScrollReveal from "./ScrollReveal";
import { jobs } from "@/data";

function Experience() {
  const [tabItemCurrent, setTabItemCurrent] = useState(jobs[0].company);
  const [tabPaneActive, setTabPaneActive] = useState(false);
  const [tabIndex, setTabIndex] = useState(0);
  const [line, setLine] = useState<{ top?: number; left?: number }>({
    top: 0,
    left: 0,
  });

  const tabRefs = useRef<(HTMLLIElement | null)[]>([]);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => {
      setIsMobile(window.innerWidth < 768);
    };  
    checkScreen();

    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  useEffect(() => {
    const activeEl = tabRefs.current[tabIndex];

    if (!activeEl) return;

    if (isMobile) {
      setLine({ left: activeEl.offsetLeft });
    } else {
      setLine({ top: activeEl.offsetTop });
    }
  }, [isMobile, tabIndex]);

  const handleTabItemClick = (job: string, index: number) => {
    setTabPaneActive(true);
    setTabIndex(index);
    setTabItemCurrent(job);
    setTimeout(() => setTabPaneActive(false), 500);
  };

  return (
    <ScrollReveal>
      <SectionTitle number={"02"} title="Experience" />
      <div className={cn("flex flex-col", "tablet:flex-row")}>
        <ul
          className={cn(
            "relative flex overflow-auto",
            "tablet:flex-col tablet:overflow-visible",
          )}
        >
          <span
            className={cn(
              "bg-brand absolute bottom-0 h-0.5 w-[50%] rounded-2xl transition-all duration-300 ease-out",
              "tablet:h-12.5 tablet:top-0 tablet:w-0.5",
            )}
            style={isMobile ? { left: line.left } : { top: line.top }}
          ></span>
          {jobs.map((job, index) => (
            <li
              key={index}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              className={cn(
                "flex h-12.5 min-w-[50%] cursor-pointer items-center justify-center border-b-2 border-b-[#233554] transition duration-300 ease-out",
                "tablet:border-l-2 tablet:border-l-[#233554] tablet:border-b-0 tablet:text-left tablet:w-34.5 tablet:pl-4 tablet:justify-start",
                "hover:text-brand hover:bg-surface",
                tabItemCurrent === job.company && "bg-surface text-brand",
              )}
              onClick={() => handleTabItemClick(job.company, index)}
            >
              {job.company}
            </li>
          ))}
        </ul>

        <div
          className={cn(
            "mt-7",
            "tablet:px-5 tablet:mt-0",
            tabPaneActive && "animate-fade-in",
          )}
        >
          <h3 className="text-heading text-[21px]">
            {jobs[tabIndex].position}
          </h3>
          <p className="mt-1 text-sm text-[#A8B2D1]">{jobs[tabIndex].range}</p>
          <ul className="mt-6.25">
            {jobs[tabIndex].description.map((item, index) => (
              <li key={index} className="relative pb-2.75 pl-7">
                <span className="text-brand absolute left-0">▹</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </ScrollReveal>
  );
}
export default Experience;
