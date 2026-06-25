import Resume from "@/assets/files/resume.pdf";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import ButtonLink from "../ButtonLink";
import Logo from "./Logo";
import Nav from "./Nav";
import Sidebar from "./Sidebar";

function Header() {
  const [hidden, setHidden] = useState(false);
  const [isOnTop, setIsOnTop] = useState(true);

  useEffect(() => {
    let prevScrollY = 0;

    const handleScroll = () => {
      const TOP_OFFSET = 20;
      const currentScrollY = window.scrollY;

      if (currentScrollY <= TOP_OFFSET) {
        setHidden(false);
        setIsOnTop(true);
      } else {
        setHidden(currentScrollY > prevScrollY);
        setIsOnTop(false);
      }

      prevScrollY = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-0 z-1 flex items-center justify-between px-6.25 transition-all duration-300 ease-in-out",
        "desktop:px-12.5",
        "tablet:px-10",
        hidden && "-top-25",
        isOnTop
          ? "bg-bg h-25 shadow-none"
          : "bg-[rgba(10, 25, 47, 0.85)] h-17.5 shadow-lg backdrop-filter-[blur(10px)]",
      )}
    >
      <Logo />
      <div className="desktop:flex hidden items-center">
        <Nav />
        <ButtonLink
          title="Resume"
          href={Resume}
          className={{
            root: cn("ml-5 h-10 w-20.25"),
            link: cn("bg-bg text-sm"),
          }}
          animate
        />
      </div>
      <div className="desktop:hidden block">
        <Sidebar />
      </div>
    </div>
  );
}
export default Header;
