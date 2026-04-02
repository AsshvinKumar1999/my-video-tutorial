import React from "react";
import { useCurrentFrame } from "remotion";
import { Hook } from "./scenes/Hook";
import { BrandReveal } from "./scenes/BrandReveal";
import { FeatureCheckout } from "./scenes/FeatureCheckout";
import { FeaturePayments } from "./scenes/FeaturePayments";
import { FeaturePayouts } from "./scenes/FeaturePayouts";
import { CTA } from "./scenes/CTA";

export const MyComposition: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <div
      className="relative overflow-hidden bg-white"
      style={{ width: 1080, height: 1920 }}
    >
      <div style={{ position: "absolute", inset: 0, opacity: frame >= 0 && frame < 90 ? 1 : 0, pointerEvents: "none" }}>
        <Hook />
      </div>

      <div style={{ position: "absolute", inset: 0, opacity: frame >= 90 && frame < 150 ? 1 : 0, pointerEvents: "none" }}>
        <BrandReveal />
      </div>

      <div style={{ position: "absolute", inset: 0, opacity: frame >= 150 && frame < 270 ? 1 : 0, pointerEvents: "none" }}>
        <FeatureCheckout />
      </div>

      <div style={{ position: "absolute", inset: 0, opacity: frame >= 270 && frame < 390 ? 1 : 0, pointerEvents: "none" }}>
        <FeaturePayments />
      </div>

      <div style={{ position: "absolute", inset: 0, opacity: frame >= 390 && frame < 510 ? 1 : 0, pointerEvents: "none" }}>
        <FeaturePayouts />
      </div>

      <div style={{ position: "absolute", inset: 0, opacity: frame >= 510 && frame < 600 ? 1 : 0, pointerEvents: "none" }}>
        <CTA />
      </div>
    </div>
  );
};