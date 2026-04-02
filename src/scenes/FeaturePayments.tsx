import React from "react";
import { useCurrentFrame } from "remotion";
import { AnimatedText } from "../components/AnimatedText";
import { colors, TIMING } from "../constants/colors";

const paymentIcons = [
  { name: "Visa", color: "#1A1F36" },
  { name: "Mastercard", color: "#EB001B" },
  { name: "Amex", color: "#006FCF" },
  { name: "Apple Pay", color: "#000000" },
  { name: "Google Pay", color: "#4285F4" },
  { name: "PayPal", color: "#003087" },
  { name: "Bank", color: "#697386" },
  { name: "Alipay", color: "#00A1E9" },
  { name: "WeChat", color: "#07C160" },
];

export const FeaturePayments: React.FC = () => {
  const frame = useCurrentFrame();
  const { payments } = TIMING;

  const getIconOpacity = (index: number) => {
    const iconStart = 279 + index * 6;
    if (frame < iconStart) return 0;
    if (frame < iconStart + 6) return (frame - iconStart) / 6;
    return 1;
  };

  const fadeOut = frame > 384 ? Math.max(0, 1 - (frame - 384) / 6) : 1;

  return (
    <div
      className="w-full h-full flex flex-col items-center justify-center relative overflow-hidden"
      style={{ backgroundColor: colors.surface }}
    >
      <div
        className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10"
        style={{
          backgroundColor: colors.primary,
          transform: "translate(30%, -30%)",
        }}
      />

      <AnimatedText
        text="135+ ways to pay"
        className="text-center px-8 absolute top-16"
        style={{
          fontSize: "36px",
          fontWeight: 600,
          color: colors.textPrimary,
        }}
        delay={270}
        duration={9}
      />

      <div className="grid grid-cols-3 gap-4 px-8" style={{ opacity: fadeOut }}>
        {paymentIcons.map((icon, i) => (
          <div
            key={icon.name}
            className="flex items-center justify-center rounded-xl p-4"
            style={{
              backgroundColor: colors.background,
              boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
              opacity: getIconOpacity(i),
              transform: `scale(${getIconOpacity(i)})`,
            }}
          >
            <div
              className="w-12 h-8 rounded flex items-center justify-center text-white text-xs font-bold"
              style={{ backgroundColor: icon.color }}
            >
              {icon.name.slice(0, 3).toUpperCase()}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};