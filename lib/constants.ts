export const APP_NAME = "AI Sales Roleplay";

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/" },
  { label: "Start Roleplay", href: "/roleplay" },
  { label: "Past Sessions", href: "/sessions" },
  { label: "Personas", href: "/personas" },
  { label: "Analytics", href: "/analytics" },
  { label: "Settings", href: "/settings" },
];
