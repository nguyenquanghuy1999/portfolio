import { IconMenu } from "@/components/Icons/IconMenu";
import { Button } from "@/components/ui/button";
import { createPortal } from "react-dom";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import ButtonLink from "../../ButtonLink";
import Nav from "../Nav";
import Resume from "@/assets/files/resume.pdf";

export default function Menu() {
  const [open, setOpen] = useState(false);
  const [isMenuActive, setIsMenuActive] = useState(false);

  useEffect(() => {
    if (isMenuActive) {
      setTimeout(() => {
        setIsMenuActive(false);
      }, 400);
    }
  }, [isMenuActive]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");
    const closeDrawerOnDesktop = () => setOpen(false);
    media.addEventListener("change", closeDrawerOnDesktop);

    return () => {
      media.removeEventListener("change", closeDrawerOnDesktop);
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", open);
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [open]);

  const Overlay = () =>
    createPortal(
      <div
        className="fixed inset-0 z-40 bg-black/10 backdrop-blur-xs"
        onClick={() => setOpen(false)}
      />,
      document.body,
    );

  return (
    <>
      {open && <Overlay />}
      <Drawer
        open={open}
        onOpenChange={setOpen}
        direction="right"
        modal={false}
      >
        <DrawerTrigger>
          <IconMenu
            className={cn(
              "hover:cursor-pointer",
              isMenuActive && "animate-spin-reverse",
            )}
          />
        </DrawerTrigger>
        <DrawerContent className="bg-surface rounded-none! border-current">
          <DrawerHeader>
            <DrawerClose asChild>
              <Button
                variant="ghost"
                size="icon-lg"
                className="text-brand hover:bg-surface hover:text-brand relative right-1 ml-auto animate-[spin_400ms_ease-out] px-4 py-7 text-3xl duration-1000 hover:cursor-pointer"
                onClick={() => setIsMenuActive(true)}
              >
                X
              </Button>
            </DrawerClose>
          </DrawerHeader>
          <div className="my-12.5 flex h-full flex-col items-center justify-evenly">
            <Nav onItemClick={() => setOpen(false)} />
            <ButtonLink
              title="Resume"
              target="_blank"
              href={Resume}
              className="bg-surface h-12.5 min-w-38.25 text-lg"
            />
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
}
