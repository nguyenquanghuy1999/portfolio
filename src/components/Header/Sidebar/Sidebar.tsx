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
  const [isIconMenuActive, setIsIconMenuActive] = useState(false);

  useEffect(() => {
    if (isIconMenuActive) {
      setTimeout(() => {
        setIsIconMenuActive(false);
      }, 400);
    }
  }, [isIconMenuActive]);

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
        <IconMenu className={cn(isIconMenuActive && "animate-spin-reverse")} />
      </DrawerTrigger>
      <DrawerContent className="bg-surface rounded-none! border-current">
        <DrawerHeader>
          <DrawerClose asChild>
            <Button
              variant="ghost"
              size="icon-lg"
              className="text-brand relative top-3 right-1 ml-auto animate-[spin-reverse_350ms_linear] text-3xl duration-1000"
              onClick={() => setIsIconMenuActive(true)}
            >
              X
            </Button>
          </DrawerClose>
        </DrawerHeader>
        <Nav />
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
