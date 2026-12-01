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

export const paletteForest: ColorPalette = {
  name: "forest",
  background: "#F4F6F1",
  surface: "#FFFFFF",
  surfaceAlt: "#EAF1E6",
  primary: "#1F5B3B",
  primaryText: "#FFFFFF",
  text: "#1B2B22",
  mutedText: "#66756A",
  border: "#DCE5D8",
  accent: "#DCE9DE",
  danger: "#C65348",
};

export const paletteLake: ColorPalette = {
  name: "lake",
  background: "#F2F7FA",
  surface: "#FFFFFF",
  surfaceAlt: "#E3EEF5",
  primary: "#1E5E7A",
  primaryText: "#FFFFFF",
  text: "#182A33",
  mutedText: "#607784",
  border: "#D4E3EC",
  accent: "#D7EAF3",
  danger: "#C65348",
};

export const paletteSand: ColorPalette = {
  name: "sand",
  background: "#FAF7F1",
  surface: "#FFFFFF",
  surfaceAlt: "#F1E8D8",
  primary: "#8A5A2B",
  primaryText: "#FFFFFF",
  text: "#2E241A",
  mutedText: "#7A6B5D",
  border: "#E6DCCE",
  accent: "#EFE2CF",
  danger: "#C65348",
};

// Active palette: change this import/assignment to switch theme sample.
export const colors: ColorPalette = paletteForest;
