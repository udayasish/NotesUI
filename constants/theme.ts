export type ThemeName = "light" | "dark";

export type Theme = {
  background: string;
  surface: string;
  card: string;
  cardBorder: string;
  text: string;
  subtext: string;
  muted: string;
  accent: string;
  searchBg: string;
  divider: string;
  switchTrackOff: string;
  switchTrackOn: string;
  switchThumb: string;
};

export const themes: Record<ThemeName, Theme> = {
  light: {
    background: "#FFFFFF",
    surface: "#F7F7F8",
    card: "#FFFFFF",
    cardBorder: "rgba(0, 0, 0, 0.08)",
    text: "#0A0A0F",
    subtext: "#5C5C66",
    muted: "#9A9AA3",
    accent: "#6C63FF",
    searchBg: "#F1F1F4",
    divider: "rgba(0, 0, 0, 0.06)",
    switchTrackOff: "#D6D6DC",
    switchTrackOn: "#6C63FF",
    switchThumb: "#FFFFFF",
  },
  dark: {
    background: "#0E0E12",
    surface: "#15151B",
    card: "#1A1A22",
    cardBorder: "rgba(255, 255, 255, 0.08)",
    text: "#F5F5F7",
    subtext: "#B0B0BA",
    muted: "#7A7A85",
    accent: "#9D97FF",
    searchBg: "#1E1E26",
    divider: "rgba(255, 255, 255, 0.06)",
    switchTrackOff: "#2C2C36",
    switchTrackOn: "#6C63FF",
    switchThumb: "#FFFFFF",
  },
};
