// ~/my-video/src/scenes/BrandReveal.tsx
import React from "react";
import { useCurrentFrame } from "remotion";
import { StripeLogo } from "../assets/StripeLogo";
import { colors, TIMING } from "../constants/colors";

export const BrandReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { brand } = TIMING;

  const logoScale =
    frame < 90 ? 0.8 :
    frame < 105 ? 0.8 + ((frame - 90) / 15) * 0.2 :
    frame < 144 ? 1 :
    Math.max(0, 1 - (frame - 144) / 6);

  const taglineOpacity = frame < 105 ? 0 : Math.min(1, (frame - 105) / 15);

  const fadeOut = frame > 144 ? Math.max(0, 1 - (frame - 144) / 6) : 1;

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center"
      style={{ backgroundColor: colors.surface }}
    >
      <div
        style={{
          opacity: fadeOut,
          transform: `scale(${logoScale})`,
        }}
      >
        <StripeLogo size={160} />
      </div>

      <p
        className="mt-6 text-center px-8"
        style={{
          fontSize: "24px",
          color: colors.textSecondary,
          opacity: taglineOpacity * fadeOut,
          transform: `translateY(${(1 - taglineOpacity) * 20}px)`,
        }}
      >
        Financial infrastructure to grow your revenue.
      </p>
    </div>
  );
};