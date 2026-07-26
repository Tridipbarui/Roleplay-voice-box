"use client";

import IconButton from "@mui/material/IconButton";
import Tooltip from "@mui/material/Tooltip";
import Brightness4OutlinedIcon from "@mui/icons-material/Brightness4Outlined";
import Brightness7OutlinedIcon from "@mui/icons-material/Brightness7Outlined";
import { useThemeStore } from "@/store";

export default function ThemeToggle() {
  const mode = useThemeStore((state) => state.mode);
  const toggleColorMode = useThemeStore((state) => state.toggleColorMode);
  const isDark = mode === "dark";

  return (
    <Tooltip title={isDark ? "Switch to light mode" : "Switch to dark mode"}>
      <IconButton onClick={toggleColorMode} aria-label="Toggle dark mode">
        {isDark ? <Brightness7OutlinedIcon /> : <Brightness4OutlinedIcon />}
      </IconButton>
    </Tooltip>
  );
}
