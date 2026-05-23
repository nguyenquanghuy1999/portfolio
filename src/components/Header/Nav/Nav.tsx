import { cn } from "@/lib/utils";

const navList = ["About", "Experience", "Work", "Contact"];

function Nav() {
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
            "hover:text-brand text-heading animate-fade-in-down p-5 text-lg opacity-0",
            "tablet:text-lg",
            "desktop:text-sm",
          )}
          style={{
            animationDelay: `${index * 0.2}s`,
          }}
        >
          <span
            className={cn(
              "text-brand block text-base",
              "desktop:text-sm desktop:inline",
            )}
          >{`0${index + 1}. `}</span>
          {navItem}
        </li>
      ))}
    </ul>
  );
}
export default Nav;
