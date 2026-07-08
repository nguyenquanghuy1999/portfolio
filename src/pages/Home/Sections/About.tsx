import avatar from "@/assets/images/avatar.jpg";
import { cn } from "@/lib/utils";
import SectionTitle from "./SectionTitle";
import Section from "./Section";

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
    <Section id="about" className="max-w-225">
      <SectionTitle number={"01"} title="About Me" />
      <div className={cn("flex flex-col justify-between lg:flex-row")}>
        <div className={cn("mr-0 lg:mr-10")}>
          {paragraphs.map((text, index) => (
            <p key={index} className={cn("mb-3.75 w-full lg:max-w-125")}>
              {text}
            </p>
          ))}

          <ul className={cn("mt-5 flex w-full flex-wrap md:w-100")}>
            {skills.map((skill, index) => (
              <li
                key={index}
                className={cn("relative mb-1 w-[50%] pl-5 text-sm md:w-42.5")}
              >
                <span className="text-green absolute left-0">▹</span>
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <div
          className={cn(
            "group relative m-auto mt-13 size-fit *:transition *:duration-300 *:ease-in-out lg:m-0",
          )}
        >
          <div
            className={cn(
              "border-green absolute inset-0 translate-4 rounded-md border-2 group-hover:translate-5",
            )}
          ></div>
          <img
            src={avatar}
            className={cn(
              "relative size-full max-h-75 max-w-75 rounded-md object-cover group-hover:-translate-1 md:size-75",
            )}
          />
        </div>
      </div>
    </Section>
  );
}
export default About;
