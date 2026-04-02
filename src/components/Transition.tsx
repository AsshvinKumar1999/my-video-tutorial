import React from "react";
import { useCurrentFrame } from "remotion";

interface TransitionProps {
  type: "fade-white" | "slide-left" | "slide-right";
  children: React.ReactNode;
}

export const Transition: React.FC<TransitionProps> = ({
  type,
  children,
}) => {
  const frame = useCurrentFrame();
  const duration = 9;

  let transform = "translateX(0)";
  let opacity = 1;

  if (frame < duration) {
    const progress = frame / duration;
    if (type === "fade-white") {
      opacity = progress < 0.5 ? 1 : 1 - (progress - 0.5) * 2;
    } else if (type === "slide-left") {
      transform = `translateX(${-100 * (1 - progress)}px)`;
      opacity = progress < 0.5 ? 1 : 1 - (progress - 0.5) * 2;
    } else if (type === "slide-right") {
      transform = `translateX(${100 * (1 - progress)}px)`;
      opacity = progress < 0.5 ? 1 : 1 - (progress - 0.5) * 2;
    }
  }

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        transform,
        opacity,
      }}
    >
      {children}
    </div>
  );
};