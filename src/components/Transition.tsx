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
  let opacity = 0;

  if (frame < duration) {
    const progress = frame / duration;
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    opacity = eased;
    if (type === "slide-left") {
      transform = `translateX(${100 * (1 - eased)}px)`;
    } else if (type === "slide-right") {
      transform = `translateX(${-100 * (1 - eased)}px)`;
    }
  } else {
    opacity = 1;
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