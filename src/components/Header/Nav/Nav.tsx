import { cn } from "@/lib/utils";
import { useState } from "react";

const navList = ["About", "Experience", "Work", "Contact"];

function Nav() {
  const [navIndex, setNavIndex] = useState<number | null>();

  return (
    <ul
      className={cn(
        "mt-12.5 flex-col text-center hover:cursor-pointer",
        "desktop:flex desktop:flex-row desktop:mt-0",
      )}
    >
      {navList.map((navItem, index) => (
        <li
          key={index}
          className={cn(
            "hover:text-brand text-heading animate-fade-in-down text-lg opacity-0",
            "tablet:text-lg",
            "desktop:text-sm",
            navIndex === index && "text-brand",
          )}
          style={{
            animationDelay: `${index * 0.2}s`,
          }}
          onClick={() => setNavIndex(index)}
        >
          <a className="p-5" href={`#${navItem.toLocaleLowerCase()}`}>
            <span
              className={cn(
                "text-brand block text-base",
                "desktop:text-sm desktop:inline",
              )}
            >{`0${index + 1}. `}</span>
            {navItem}
          </a>
        </li>
      ))}
    </ul>
  );
}
export default Nav;
