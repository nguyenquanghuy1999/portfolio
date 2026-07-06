import { cn } from "@/lib/utils";

type IconLogoProps = {
  text?: string;
  width?: string;
  height?: string;
  className?: string;
  animate?: boolean;
  fill?: string;
};

export const IconLogo = ({
  text,
  width = "55",
  height = "55",
  fill,
  className,
  animate = false,
}: IconLogoProps) => {
  return (
    <svg
      className={cn("text-green", animate && "animate-scale-down", className)}
      width={width}
      height={height}
      viewBox="65 8 230 264"
      xmlns="http://www.w3.org/2000/svg"
    >
      <polygon
        points="180,15 72,77 72,202 180,265 288,202 288,77"
        fill={fill}
        strokeLinejoin="round"
        strokeLinecap="round"
        style={{
          stroke: "currentColor",
          strokeWidth: 13,
          strokeDasharray: animate ? "750" : 0,
          strokeDashoffset: animate ? "750" : 0,
        }}
      >
        {animate && (
          <animate
            attributeName="stroke-dashoffset"
            from="750"
            to="0"
            dur="0.7s"
            fill="freeze"
          />
        )}
      </polygon>
      {text && (
        <text
          x="180"
          y="145"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="currentColor"
          fontSize="110"
          fontWeight="500"
          opacity={animate ? 0 : 1}
        >
          {text}
          {animate && (
            <animate
              attributeName="opacity"
              from="0"
              to="1"
              begin="1.3s"
              dur="1s"
              fill="freeze"
            />
          )}
        </text>
      )}
    </svg>
  );
};
