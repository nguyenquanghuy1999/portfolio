import { IconLogo } from "../Icons/IconLogo";

function Loader({ finishLoading }: { finishLoading: () => void }) {
  return (
    <div
      className="bg-dark-navy animate-loading-fade-out fixed inset-0 flex items-center justify-center"
      onAnimationEnd={finishLoading}
    >
      <IconLogo
        animate
        width="100"
        height="100"
        text="H"
        fill="var(--color-dark-navy)"
      />
    </div>
  );
}
export default Loader;
