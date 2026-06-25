import { cn } from "@/lib/utils";
import {
  FaCodepen,
  FaInstagram,
  FaLinkedinIn,
  FaTwitter,
} from "react-icons/fa";
import { FiGithub } from "react-icons/fi";

const socialMedia = [
  { name: "GitHub", icon: FiGithub },
  { name: "Instagram", icon: FaInstagram },
  { name: "Twitter", icon: FaTwitter },
  { name: "LinkedinIn", icon: FaLinkedinIn },
  { name: "Codepen", icon: FaCodepen },
];

type SocialProps = {
  variant?: "sidebar" | "inline";
};

function Social({ variant }: SocialProps) {
  const isInline = variant === "inline";

  return (
    <ul
      className={cn(
        "desktop:block animate-fade-in-up fixed bottom-0 left-10.75 hidden opacity-0 delay-1800",
        isInline &&
          "desktop:hidden static flex animate-none justify-center opacity-100",
      )}
    >
      {socialMedia.map(({ name, icon: Icon }, index) => {
        return (
          <li key={index}>
            <a
              title={name}
              className={cn(
                "hover:text-brand block w-fit p-2.5 transition duration-150 ease-in hover:-translate-y-1 hover:cursor-pointer",
                isInline && "mb-2.5 p-3.75",
              )}
            >
              <Icon size={20} />
            </a>
          </li>
        );
      })}
      {!isInline && (
        <span className="bg-text mt-5 ml-5 block h-22.5 w-px"></span>
      )}
    </ul>
  );
}
export default Social;
