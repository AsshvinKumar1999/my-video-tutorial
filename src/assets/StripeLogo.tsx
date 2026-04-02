import React from "react";
import { colors } from "../constants/colors";

export const StripeLogo: React.FC<{ size?: number }> = ({ size = 120 }) => {
  return (
    <svg
      width={size}
      height={size * 0.42}
      viewBox="0 0 60 25"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M27.8 9.6c0-1.8 1.5-2.5 3.9-2.5 3.5 0 7.9 1.1 11.4 3V3.5C39.3 1.6 35.6 0.5 31.7 0.5c-6.4 0-10.8 3.4-10.8 9.1 0 9.1 12.4 7.6 12.4 11.5 0 2.1-1.8 2.8-4.4 2.8-3.8 0-8.6-1.6-12.4-4v6.7c4.1 2 8.4 2.9 12.4 2.9 6.5 0 11-3.3 11-9.3 0-9.6-12.4-8-12.5-11.6h0.2z"
        fill={colors.primary}
      />
      <path
        d="M19.3 2.1v4.9h-2v5.5h2v9.5c0 4.7 2.2 6.8 7.3 6.8 1.8 0 3.6-.2 5.2-.7v-5.3c-1.1.2-2.2.3-3.3.3-2.3 0-3.2-1-3.2-3.3v-7.3h5.4v-5.5H24v-5h-4.7z"
        fill={colors.primary}
      />
    </svg>
  );
};