import React from "react";
import { useCurrentFrame } from "remotion";
import { PhoneMockup } from "../components/PhoneMockup";
import { AnimatedText } from "../components/AnimatedText";
import { colors, TIMING } from "../constants/colors";

export const FeaturePayouts: React.FC = () => {
  const frame = useCurrentFrame();
  const { payouts } = TIMING;

  const counterProgress = Math.min(1, Math.max(0, (frame - 405) / 45));
  const balance = (2847.5 * counterProgress).toFixed(2);

  const notifOpacity = frame < 450 ? 0 : Math.min(1, (frame - 450) / 9);
  const statsOpacity = frame < 465 ? 0 : Math.min(1, (frame - 465) / 15);
  const fadeOut = frame > 504 ? Math.max(0, 1 - (frame - 504) / 6) : 1;

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative"
      style={{
        background: `linear-gradient(180deg, ${colors.primary} 0%, ${colors.primaryDark} 100%)`,
        opacity: fadeOut,
      }}
    >
      <AnimatedText
        text="Money hits your account fast"
        className="text-center px-8 absolute top-16 text-white"
        style={{
          fontSize: "32px",
          fontWeight: 600,
        }}
        delay={390}
        duration={9}
      />

      <div className="text-center mt-8">
        <div className="text-white text-6xl font-bold">${balance}</div>
        <div className="text-white text-xl mt-2 opacity-80">Available balance</div>
      </div>

      <div
        className="absolute"
        style={{
          bottom: "120px",
          opacity: notifOpacity,
          transform: `translateY(${(1 - notifOpacity) * 50}px)`,
        }}
      >
        <PhoneMockup tilt={-5} floating={false}>
          <div className="p-3 bg-white h-full flex flex-col justify-center">
            <div
              className="p-3 rounded-xl"
              style={{ backgroundColor: colors.surface }}
            >
              <div className="text-xs mb-1" style={{ color: colors.success }}>
                Payment received
              </div>
              <div className="text-lg font-bold" style={{ color: colors.textPrimary }}>
                +$2,847.50
              </div>
              <div className="text-xs mt-1" style={{ color: colors.textSecondary }}>
                From Acme Corp
              </div>
            </div>
          </div>
        </PhoneMockup>
      </div>

      <div className="absolute bottom-12 flex gap-8" style={{ opacity: statsOpacity }}>
        <div className="text-center text-white">
          <div className="text-2xl font-bold">99.999%</div>
          <div className="text-sm opacity-70">Uptime</div>
        </div>
        <div className="text-center text-white">
          <div className="text-2xl font-bold">Instant</div>
          <div className="text-sm opacity-70">Payouts</div>
        </div>
      </div>
    </div>
  );
};