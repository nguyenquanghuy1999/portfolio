import { cn } from "@/lib/utils";
import { useState, type MouseEvent } from "react";

const navList = ["About", "Experience", "Work", "Contact"];

type NavProps = { onItemClick?: () => void };

function Nav({ onItemClick }: NavProps) {
  const [navIndex, setNavIndex] = useState<number | null>();

  const handleNavItemClick = (
    e: MouseEvent<HTMLAnchorElement>,
    navItem: string,
    index: number,
  ) => {
    const currentNavItem = navItem.toLowerCase();
    e.currentTarget.href = `#${currentNavItem}`;
    onItemClick?.();
    setNavIndex(index);
    setTimeout(
      () =>
        document.getElementById(currentNavItem)?.scrollIntoView({
          behavior: "smooth",
        }),
      100,
    );
  };
  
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
            "hover:text-brand text-heading animate-fade-in-down text-lg opacity-0 transition duration-300 ease-in",
            "tablet:text-lg",
            "desktop:text-sm",
            navIndex === index && "text-brand",
          )}
          style={{
            animationDelay: `${index * 0.2}s`,
          }}
        >
          <a
            className="block p-5"
            onClick={(e) => handleNavItemClick(e, navItem, index)}
          >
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
