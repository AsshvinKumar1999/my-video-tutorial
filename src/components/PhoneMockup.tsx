import React from "react";

interface PhoneMockupProps {
  children: React.ReactNode;
  tilt?: number;
  floating?: boolean;
  className?: string;
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  children,
  tilt = 5,
  floating = true,
  className = "",
}) => {
  return (
    <div
      className={`relative ${floating ? "animate-float" : ""} ${className}`}
      style={{
        width: "280px",
        transform: `rotate(${tilt}deg)`,
        "--tilt": `${tilt}deg`,
      } as React.CSSProperties}
    >
      <div
        className="rounded-[40px] bg-black shadow-2xl overflow-hidden"
        style={{
          width: "280px",
          height: "580px",
          border: `12px solid #1A1F36`,
        }}
      >
        <div
          className="w-full h-full bg-white overflow-hidden"
          style={{ borderRadius: "28px" }}
        >
          {children}
        </div>
      </div>
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 bg-black"
        style={{
          width: "120px",
          height: "28px",
          borderRadius: "0 0 16px 16px",
        }}
      />
    </div>
  );
};