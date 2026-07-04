import Resume from "@/assets/files/resume.pdf";
import { IconMenu } from "@/components/Icons/IconMenu";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { RiCloseLargeFill } from "react-icons/ri";
import ButtonLink from "../../ButtonLink";
import Nav from "../Nav";

export default function Menu() {
  const [open, setOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isIconMenuActive, setIsIconMenuActive] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const closeMenuOnDesktop = () => setOpen(false);
    media.addEventListener("change", closeMenuOnDesktop);

    return () => {
      media.removeEventListener("change", closeMenuOnDesktop);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", open);
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleAnimationEnd = () => {
    if (!open) {
      setIsVisible(false);
    }
  };

  const openMenu = () => {
    setIsVisible(true);
    setOpen(true);
  };

  const closeMenu = () => {
    setOpen(false);
    setIsIconMenuActive(true);
  };

  const Overlay = () =>
    createPortal(
      <div
        className="fixed inset-0 backdrop-blur-[5px]"
        onClick={closeMenu}
      ></div>,
      document.body,
    );

  return (
    <>
      <div className="relative z-2">
        {open ? (
          <button
            className="text-green animate-half-spin absolute right-0 -mr-2.5 h-fit translate-y-[-50%] cursor-pointer p-2.5 text-[30px]"
            onClick={closeMenu}
          >
            <RiCloseLargeFill />
          </button>
        ) : (
          <button
            className="absolute right-0 -mr-2.5 translate-y-[-50%] cursor-pointer p-2.5"
            onClick={openMenu}
          >
            <IconMenu
              className={cn(isIconMenuActive && "animate-half-spin-reverse")}
              onAnimationEnd={() => setIsIconMenuActive(false)}
            />
          </button>
        )}
      </div>
      {open && <Overlay />}
      {isVisible && (
        <>
          <div className="fixed top-0 right-0 h-dvh w-[70%] md:w-[50%]">
            <div
              key={open ? "open" : "close"}
              className={cn(
                "bg-light-navy absolute right-0 h-full w-full",
                open ? "animate-slide-in-right" : "animate-slide-out-right",
              )}
              onAnimationEnd={handleAnimationEnd}
            >
              <div className="flex h-full flex-col items-center justify-evenly py-25 md:py-12.5">
                <Nav onItemClick={closeMenu} />
                <div className="p-5">
                  <ButtonLink
                    title="Resume"
                    target="_blank"
                    href={Resume}
                    className="bg-light-navy h-12.5 min-w-38.25 text-lg"
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
