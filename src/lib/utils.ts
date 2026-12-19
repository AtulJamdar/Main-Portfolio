export function cn(...inputs: (string | undefined | null | false)[]) {
  return inputs.filter(Boolean).join(" ");
}

export const EASE_EXPO = [0.16, 1, 0.3, 1] as const;

export function pad(n: number, width = 2) {
  return String(n).padStart(width, "0");
}
