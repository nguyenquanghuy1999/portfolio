import Sidebar from "./Sidebar";
import Logo from "./Logo";
import Nav from "./Nav";
import ButtonLink from "../ButtonLink";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import Resume from "@/assets/files/resume.pdf";

function Header() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY >= 119);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={cn(
        "bg-bg fixed inset-0 z-1 flex h-25 items-center justify-between px-6.25 transition-all duration-150 ease-out",
        "desktop:px-12.5",
        "tablet:px-10",
        show && "-top-25",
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
