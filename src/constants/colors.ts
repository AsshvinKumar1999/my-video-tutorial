// Stripe brand colors
export const colors = {
  primary: "#635BFF",       // Stripe Indigo
  primaryDark: "#4040FF",  // Deep Indigo
  background: "#FFFFFF",    // White
  surface: "#F6F9FC",       // Light Gray
  textPrimary: "#1A1F36",    // Dark Slate
  textSecondary: "#697386",  // Muted Gray
  success: "#30D158",       // Green
  darkBg: "#1A1F36",         // Hook scene background
} as const;

// Timing (in frames @ 30fps)
export const TIMING = {
  fps: 30,
  totalDuration: 20,        // seconds
  totalFrames: 600,         // 20s * 30fps

  // Scene durations
  hook: { start: 0, end: 90, duration: 3 },      // 0-3s
  brand: { start: 90, end: 150, duration: 2 },   // 3-5s
  checkout: { start: 150, end: 270, duration: 4 }, // 5-9s
  payments: { start: 270, end: 390, duration: 4 }, // 9-13s
  payouts: { start: 390, end: 510, duration: 4 },   // 13-17s
  cta: { start: 510, end: 600, duration: 3 },      // 17-20s

  // Transition
  transitionDuration: 9, // 0.3s in frames
} as const;