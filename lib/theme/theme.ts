import { createTheme, type PaletteMode } from "@mui/material/styles";

export function getTheme(mode: PaletteMode) {
  return createTheme({
    cssVariables: true,
    palette: {
      mode,
      primary: {
        main: "#4f46e5",
      },
      secondary: {
        main: "#0ea5e9",
      },
      background:
        mode === "dark"
          ? { default: "#0f172a", paper: "#111827" }
          : { default: "#f8fafc", paper: "#ffffff" },
    },
    shape: {
      borderRadius: 10,
    },
    typography: {
      fontFamily: "var(--font-geist-sans), Arial, Helvetica, sans-serif",
    },
  });
}
