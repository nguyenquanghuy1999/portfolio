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
        "w-full flex-col text-center hover:cursor-pointer lg:mt-0 lg:flex lg:flex-row",
      )}
    >
      {navList.map((navItem, index) => (
        <li
          key={index}
          className={cn(
            "hover:text-green text-lightest-slate text-lg md:text-lg lg:text-sm",
            shouldAnimate &&
              "animate-fade-in-down opacity-0 transition duration-300 ease-in",
            navIndex === index && "text-green",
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
              className={cn("text-green block text-base lg:inline lg:text-sm")}
            >{`0${index + 1}. `}</span>
            {navItem}
          </a>
        </li>
      ))}
    </ul>
  );
}
export default Nav;
