import { cn } from "@/lib/utils";
import { useEffect, useRef, useState, type ReactNode } from "react";

function ScrollReveal({ children }: { children: ReactNode }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.unobserve(entry.target);
      }
    });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "translate-y-12.5 opacity-0 transition duration-500 ease-in",
        isVisible && "translate-y-0 opacity-100",
      )}
    >
      {children}
    </div>
  );
}
export default ScrollReveal;
