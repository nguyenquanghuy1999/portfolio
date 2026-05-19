import { IconLogo } from "../Icons/IconLogo";

function Loader() {
  return (
    <div className="bg-bg fixed inset-0 flex items-center justify-center transition-all duration-300 ease-linear">
      <IconLogo
        animate
        width="130"
        height="130"
        text="A"
        className="fill-(--color-bg)"
      />
    </div>
  );
}
export default Loader;
