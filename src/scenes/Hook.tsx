import React from "react";
import { useCurrentFrame } from "remotion";
import { colors, TIMING } from "../constants/colors";

export const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { hook } = TIMING;

  const fadeIn = Math.min(1, (frame - 15) / 15);
  const fadeOut = frame > 84 ? Math.max(0, 1 - (frame - 84) / 6) : 1;
  const opacity = fadeIn * fadeOut;

  const pulse = 1 + Math.sin((frame - 15) * 0.15) * 0.03;

  return (
    <div
      className="w-full h-full flex items-center justify-center"
      style={{
        background: `linear-gradient(180deg, ${colors.darkBg} 0%, #2d3555 100%)`,
        opacity,
      }}
    >
      <h1
        className="text-white font-bold text-center px-8"
        style={{
          fontSize: "48px",
          lineHeight: 1.3,
          transform: `scale(${pulse})`,
          textShadow: "0 4px 20px rgba(0,0,0,0.3)",
        }}
      >
        Getting paid shouldn't be this hard.
      </h1>
    </div>
  );
};