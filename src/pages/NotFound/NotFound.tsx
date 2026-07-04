import ButtonLink from "@/components/ButtonLink";
import ScrollReveal from "../../components/ScrollReveal";
import { useEffect, useState } from "react";
import Social from "@/components/Social";
import Email from "@/components/Email";

function NotFound() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0 });
    setTimeout(() => setIsVisible(true), 100);
  });

  return (
    <>
      {isVisible && (
        <ScrollReveal>
          <div className="flex h-screen flex-col items-center justify-center">
            <h1 className="text-green text-[clamp(100px,25vw,200px)] leading-none">
              404
            </h1>
            <h2 className="text-lightest-slate mb-12.5 text-[clamp(30px,5vw,50px)]">
              Page Not Found
            </h2>
            <ButtonLink
              title="Go Home"
              href="/"
              className="h-13.75 w-29.5 text-[15px]"
            />
          </div>
        </ScrollReveal>
      )}
      <Social variant="sidebar" animate={false} />
      <Email animate={false} />
    </>
  );
}
export default NotFound;
