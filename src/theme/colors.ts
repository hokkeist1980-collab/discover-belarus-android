export type ColorPalette = {
  name: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  primary: string;
  primaryText: string;
  text: string;
  mutedText: string;
  border: string;
  accent: string;
  danger: string;
};

// Soft screen palettes (Variant A colorways): each screen uses its own palette.
export const paletteSage: ColorPalette = {
  name: "sage",
  background: "#F5F6F1",
  surface: "#FCFCFA",
  surfaceAlt: "#EDF1E8",
  primary: "#5E7A63",
  primaryText: "#FFFFFF",
  text: "#2A2E28",
  mutedText: "#6D766C",
  border: "#DDE3D8",
  accent: "#E4EBDF",
  danger: "#C86A5E",
};

export const paletteDustyBlue: ColorPalette = {
  name: "dustyBlue",
  background: "#F3F6F8",
  surface: "#FAFCFD",
  surfaceAlt: "#EDF3F6",
  primary: "#6A8698",
  primaryText: "#FFFFFF",
  text: "#273036",
  mutedText: "#6E7A82",
  border: "#D8E3E8",
  accent: "#E6EEF2",
  danger: "#C86A5E",
};

export const paletteBlushSand: ColorPalette = {
  name: "blushSand",
  background: "#F8F4F1",
  surface: "#FFFCFA",
  surfaceAlt: "#F6F0EC",
  primary: "#A07C74",
  primaryText: "#FFFFFF",
  text: "#332C2A",
  mutedText: "#766D6A",
  border: "#E8DDD8",
  accent: "#F3EAE6",
  danger: "#C86A5E",
};

// Backward-compatible aliases
export const paletteForest = paletteSage;
export const paletteLake = paletteDustyBlue;
export const paletteSand = paletteBlushSand;

// Default/base palette (used by shared components). Screen-specific palettes override in screens.
export const colors: ColorPalette = paletteSage;
