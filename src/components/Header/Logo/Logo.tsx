import { IconLogo } from "../../Icons/IconLogo";

function Logo() {
  return (
    <div
      className="relative h-17 hover:cursor-pointer"
      onClick={() => (window.location.href = "/")}
    >
      <div className="absolute mt-2">
        <IconLogo className="fill-green" />
      </div>
      <div className="absolute mt-2 transition duration-300 hover:-translate-1">
        <IconLogo text="H" className="fill-navy" />
      </div>
    </div>
  );
}
export default Logo;
