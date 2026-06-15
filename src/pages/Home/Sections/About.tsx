import avatar from "@/assets/images/avatar.jpg";
import { cn } from "@/lib/utils";
import ScrollReveal from "./ScrollReveal";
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
  return (
    <ScrollReveal>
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
                className={cn(
                  "relative mb-1 w-[50%] pl-5 text-sm",
                  "tablet:w-42.5",
                )}
              >
                <span className="text-brand absolute left-0">▹</span>
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <div
          className={cn(
            "group relative m-auto mt-13 size-69 *:transition *:duration-300 *:ease-in-out",
            "tablet:size-75",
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
    </ScrollReveal>
  );
}
export default About;
