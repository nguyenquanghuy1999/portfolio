import { cn } from "@/lib/utils";
import {
  FaCodepen,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import { FiGithub } from "react-icons/fi";

const socialMedia = [
  { name: "GitHub", icon: FiGithub, href: "#" },
  { name: "Instagram", icon: FaInstagram, href: "#" },
  { name: "Twitter", icon: FaTwitter, href: "#" },
  { name: "LinkedinIn", icon: FaLinkedinIn, href: "#" },
  { name: "Codepen", icon: FaCodepen, href: "#" },
];

type SocialProps = {
  variant?: "sidebar" | "inline";
  animate?: boolean;
};

function Social({ variant, animate = true }: SocialProps) {
  const isInline = variant === "inline";

  return (
    <ul
      className={cn(
        "fixed bottom-0 left-10.75 hidden lg:block",
        animate && "animate-fade-in-up opacity-0 delay-1800",
        isInline &&
          "static flex animate-none justify-center opacity-100 lg:hidden",
      )}
    >
      {socialMedia.map(({ name, icon: Icon, href }, index) => {
        return (
          <li key={index}>
            <a
              href={href}
              title={name}
              className={cn(
                "hover:text-green block w-fit p-2.5 transition duration-150 ease-in hover:-translate-y-1 hover:cursor-pointer",
                isInline && "mb-2.5 p-3.75",
              )}
            >
              <Icon size={20} />
            </a>
          </li>
        );
      })}
      {!isInline && (
        <span className="bg-slate mt-5 ml-5 block h-22.5 w-px"></span>
      )}
    </ul>
  );
}
export default Social;
