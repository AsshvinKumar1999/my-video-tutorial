// ~/my-video/src/scenes/FeatureCheckout.tsx
import React from "react";
import { useCurrentFrame } from "remotion";
import { PhoneMockup } from "../components/PhoneMockup";
import { AnimatedText } from "../components/AnimatedText";
import { colors, TIMING } from "../constants/colors";

export const FeatureCheckout: React.FC = () => {
  const frame = useCurrentFrame();
  const { checkout } = TIMING;

  const phoneX = frame < 150 ? 400 : frame < 165 ? 400 - ((frame - 150) / 15) * 400 : 0;
  const showSuccess = frame >= 210;
  const fadeOut = frame > 264 ? Math.max(0, 1 - (frame - 264) / 6) : 1;

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative"
      style={{ backgroundColor: colors.surface }}
    >
      <AnimatedText
        text="Accept payments in minutes"
        className="text-center px-8 absolute top-20"
        style={{
          fontSize: "36px",
          fontWeight: 600,
          color: colors.textPrimary,
        }}
        delay={150}
        duration={9}
      />

      <AnimatedText
        text="Link, card, Apple Pay — all supported"
        className="text-center px-8 absolute top-32"
        style={{
          fontSize: "20px",
          color: colors.textSecondary,
        }}
        delay={165}
        duration={9}
      />

      <div
        className="absolute"
        style={{
          right: `${Math.max(0, phoneX)}px`,
          opacity: fadeOut,
          transform: `translateY(${Math.sin(frame * 0.05) * 5}px)`,
        }}
      >
        <PhoneMockup tilt={5} floating>
          <div className="p-4 bg-white h-full">
            <div className="text-sm mb-4" style={{ color: colors.textSecondary }}>
              Checkout
            </div>
            <div className="rounded mb-2 h-8" style={{ backgroundColor: colors.surface }}>
              <div
                className="text-xs pl-2 pt-1"
                style={{ color: showSuccess ? colors.success : colors.textSecondary }}
              >
                {showSuccess ? "✓ customer@email.com" : "Email"}
              </div>
            </div>
            <div className="rounded mb-2 h-8" style={{ backgroundColor: colors.surface }}>
              <div
                className="text-xs pl-2 pt-1"
                style={{ color: showSuccess ? colors.success : colors.textSecondary }}
              >
                {showSuccess ? "✓ •••• •••• •••• 4242" : "Card number"}
              </div>
            </div>
            {showSuccess && (
              <div
                className="mt-4 p-3 rounded-lg text-center text-white text-sm"
                style={{ backgroundColor: colors.success }}
              >
                Payment complete ✓
              </div>
            )}
          </div>
        </PhoneMockup>
      </div>
    </div>
  );
};