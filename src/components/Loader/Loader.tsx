import { IconLogo } from "../Icons/IconLogo";

function Loader() {
  return (
    <div className="bg-dark-navy fixed inset-0 flex items-center justify-center transition-all duration-300 ease-linear">
      <IconLogo
        animate
        width="100"
        height="100"
        text="H"
        className="fill-dark-navy"
      />
    </div>
  );
}
export default Loader;
