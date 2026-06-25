import { IconMenu } from "@/components/Icons/IconMenu";
import { Button } from "@/components/ui/button";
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

export default function Sidebar() {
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

  return (
    <Drawer open={open} onOpenChange={setOpen} direction="right">
      <DrawerTrigger onClick={() => setOpen(true)}>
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
              className="text-brand hover:bg-surface hover:text-brand relative top-3 right-1 ml-auto animate-[spin_400ms_ease-out] text-3xl duration-1000 hover:cursor-pointer"
              onClick={() => setIsMenuActive(true)}
            >
              X
            </Button>
          </DrawerClose>
        </DrawerHeader>
        <Nav onItemClick={() => setOpen(false)} />
        <ButtonLink
          title="Resume"
          href={Resume}
          className={{
            root: "h-12.5 w-38.25",
          }}
          animate
        />
      </DrawerContent>
    </Drawer>
  );
}
