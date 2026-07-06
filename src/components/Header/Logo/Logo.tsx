import { IconLogo } from "../../Icons/IconLogo";

function Logo() {
  return (
    <div
      className="relative h-17 hover:cursor-pointer"
      onClick={() => (window.location.href = "/")}
    >
      <div className="absolute mt-2">
        <IconLogo fill="var(--color-green)" />
      </div>
      <div className="absolute mt-2 transition duration-300 hover:-translate-1">
        <IconLogo text="H" fill="var(--color-navy)" />
      </div>
    </div>
  );
}
export default Logo;
