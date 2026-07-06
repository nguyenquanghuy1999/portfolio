import { jobs } from "@/data";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import SectionTitle from "./SectionTitle";
import Section from "./Section";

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
    <Section
      id="experience"
      className="max-w-175 md:max-w-full lg:max-w-175 lg:px-0"
    >
      <SectionTitle number={"02"} title="Experience" />
      <div className={cn("flex flex-col md:flex-row")}>
        <ul
          className={cn(
            "relative flex overflow-auto md:flex-col md:overflow-visible",
          )}
        >
          <span
            className={cn(
              "bg-green absolute bottom-0 h-0.5 w-[50%] rounded-2xl transition-all duration-300 ease-out md:top-0 md:h-12.5 md:w-0.5",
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
                "hover:text-green hover:bg-light-navy flex h-12.5 min-w-[50%] cursor-pointer items-center justify-center border-b-2 border-b-[#233554] transition duration-300 ease-out",
                "md:w-34.5 md:justify-start md:border-b-0 md:border-l-2 md:border-l-[#233554] md:pl-4 md:text-left",
                tabItemCurrent === job.company && "bg-light-navy text-green",
              )}
              onClick={() => handleTabItemClick(job.company, index)}
            >
              {job.company}
            </li>
          ))}
        </ul>

        <div
          className={cn(
            "mt-7 md:mt-0 md:px-5",
            tabPaneActive && "animate-fade-in",
          )}
        >
          <h3 className="text-lightest-slate text-[21px]">
            {jobs[tabIndex].position}
          </h3>
          <p className="mt-1 text-sm text-[#A8B2D1]">{jobs[tabIndex].range}</p>
          <ul className="mt-6.25">
            {jobs[tabIndex].description.map((item, index) => (
              <li key={index} className="relative pb-2.75 pl-7">
                <span className="text-green absolute left-0">▹</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
export default Experience;
