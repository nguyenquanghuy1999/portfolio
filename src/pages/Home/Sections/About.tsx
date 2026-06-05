import avatar from "@/assets/images/avatar.jpg";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import SectionTitle from "./SectionTitle";

const paragraphs = [
  "Hello! My name is Huy and I’m passionate about building digital experiences that blend thoughtful design with solid engineering.",
  `I enjoy creating products that feel clean, intuitive, and reliable — where every interaction is thoughtfully designed. 
  To me, great software isn’t just about functionality; it’s about crafting experiences that feel seamless, useful, and genuinely enjoyable to use.`,
  " Lately, I’ve been focused on modern web technologies, performance, and  building interfaces that balance aesthetics with usability.",
  "  Tools & technologies I use to bring ideas to life",
];

const skills = [
  "HTML5",
  "CSS3",
  "JavaScript (ES6+)",
  "TypeScript",
  "React",
  "Node.js",
];

function About() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setIsVisible(entry.isIntersecting),
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "translate-y-25 opacity-0 transition duration-1000 ease-in-out",
        isVisible && "translate-y-0 opacity-100",
      )}
    >
      <SectionTitle number={"01"} title="About Me" />
      <div className={cn("flex flex-col justify-between", "desktop:flex-row")}>
        <div className={cn("mr-0", "desktop:mr-10")}>
          {paragraphs.map((text, index) => (
            <p
              key={index}
              className={cn("mb-3.75 w-full", "desktop:max-w-125")}
            >
              {text}
            </p>
          ))}

          <ul className={cn("mt-5 flex w-full flex-wrap", "tablet:w-100")}>
            {skills.map((skill, index) => (
              <li
                key={index}
                className={cn("mb-1 w-[50%] text-sm", "tablet:w-42.5")}
              >
                <span className="text-brand">▹</span>
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <div
          className={cn(
            "group relative m-auto mt-13 size-75 *:transition *:duration-300 *:ease-in-out",
            "desktop:m-0",
          )}
        >
          <div
            className={cn(
              "absolute inset-0 translate-4 rounded-md border-2 border-(--color-brand) group-hover:translate-5",
            )}
          ></div>
          <img
            src={avatar}
            className={cn(
              "absolute size-full rounded-md object-cover group-hover:-translate-1",
            )}
          />
        </div>
      </div>
    </div>
  );
}
export default About;
