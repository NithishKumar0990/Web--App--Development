export interface DotMatrixBackgroundProps {
  backgroundColor?: string;
  dotColor?: string;
  spacing?: number;
  mobileSpacing?: number;
  dotSize?: number;
  mobileDotSize?: number;
  opacity?: number;
  interactionRadius?: number;
  interactionStrength?: number;
  maxOffset?: number;
  ease?: number;
  repel?: boolean;
  pulse?: boolean;
  pulseSpeed?: number;
  pulseAmount?: number;
  edgeFade?: boolean;
  edgeFadeDistance?: number;
  cursorBoost?: boolean;
  cursorBoostRadius?: number;
  cursorBoostOpacity?: number;
  cursorGlow?: boolean;
  cursorGlowColor?: string;
  disableOnTouch?: boolean;
  randomDrift?: boolean;
  driftSpeed?: number;
  driftAmount?: number;
  zIndex?: number;
  className?: string;
}

export default function DotMatrixBackground({
  className = "",
}: DotMatrixBackgroundProps) {
  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#FAFAF9] ${className}`}
    >
      {/* Soft Warm Studio Wash (top-center hero anchored) */}
      <div
        className="studio-wash-breathe absolute inset-0 origin-top"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% -10%, rgba(194, 65, 12, 0.16), rgba(217, 119, 6, 0.08) 45%, transparent 75%)",
        }}
      />

      {/* Subtle bottom-right warm ambient glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 90% 90%, rgba(194, 65, 12, 0.07), transparent 70%)",
        }}
      />

      {/* Fine Paper / Film Grain Overlay */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.055] mix-blend-multiply"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="warm-paper-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#warm-paper-grain)" />
      </svg>
    </div>
  );
}
