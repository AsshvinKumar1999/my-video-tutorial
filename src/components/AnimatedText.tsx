import React from "react";
import { useCurrentFrame } from "remotion";

interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
  duration?: number;
  style?: React.CSSProperties;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  className = "",
  delay = 0,
  duration = 30,
  style = {},
}) => {
  const frame = useCurrentFrame();
  const progress = Math.max(0, Math.min(1, (frame - delay) / duration));
  const eased = 1 - Math.pow(1 - progress, 3);

  return (
    <span
      className={`inline-block ${className}`}
      style={{
        opacity: progress,
        transform: `scale(${0.8 + eased * 0.2})`,
        ...style,
      }}
    >
      {text}
    </span>
  );
};