import React from "react";
import { useCurrentFrame } from "remotion";
import { StripeLogo } from "../assets/StripeLogo";
import { colors, TIMING } from "../constants/colors";

export const CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { cta } = TIMING;

  const buttonScale =
    frame < 510 ? 0.8 :
    frame < 519 ? 0.8 + ((frame - 510) / 9) * 0.2 :
    1;

  const pulseProgress = frame > 519 ? (frame - 519) / 30 : 0;
  const pulse = 1 + Math.sin(pulseProgress * 0.3) * 0.03;

  const fadeOut = frame > 594 ? Math.max(0, 1 - (frame - 594) / 6) : 1;

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative"
      style={{ backgroundColor: colors.background }}
    >
      <div
        className="rounded-full px-12 py-6 shadow-lg"
        style={{
          backgroundColor: colors.primary,
          transform: `scale(${buttonScale * pulse})`,
          opacity: fadeOut,
        }}
      >
        <span className="text-white font-semibold" style={{ fontSize: "28px" }}>
          Start accepting payments
        </span>
      </div>

      <p
        className="mt-6 text-center px-8"
        style={{
          fontSize: "20px",
          color: colors.textSecondary,
          opacity: fadeOut,
        }}
      >
        No code required. Free to start.
      </p>

      <div className="absolute bottom-16" style={{ opacity: fadeOut * 0.6 }}>
        <StripeLogo size={60} />
      </div>
    </div>
  );
};