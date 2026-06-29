import { cn } from "@/lib/utils";
import { useState } from "react";
import { useNavigate } from "react-router";

const navList = ["About", "Experience", "Work", "Contact"];

type NavProps = {
  onItemClick?: () => void;
};

function Nav({ onItemClick }: NavProps) {
  const [navIndex, setNavIndex] = useState<number | null>(null);
  const navigate = useNavigate();
  
  const pathname = location.pathname;
  const shouldAnimate = pathname === "/";

  const handleNavItemClick = (index: number) => {
    if (pathname !== "/") {
      navigate("/");
    }
    setNavIndex(index);
    onItemClick?.();
  };

  return (
    <ul
      className={cn(
        "w-full flex-col text-center hover:cursor-pointer",
        "desktop:flex desktop:flex-row desktop:mt-0",
      )}
    >
      {navList.map((navItem, index) => (
        <li
          key={index}
          className={cn(
            "hover:text-brand text-heading text-lg",
            "tablet:text-lg",
            "desktop:text-sm",
            shouldAnimate &&
              "animate-fade-in-down opacity-0 transition duration-300 ease-in",
            navIndex === index && "text-brand",
          )}
          style={{
            animationDelay: shouldAnimate ? `${index * 0.2}s` : "",
          }}
        >
          <a
            className="block p-5"
            href={`#${navItem.toLowerCase()}`}
            onClick={() => handleNavItemClick(index)}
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
