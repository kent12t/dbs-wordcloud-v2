import { EventBrand, ThemeColors } from "../../shared/types";

const COLOR_VARS: Record<keyof ThemeColors, string> = {
  background: "--color-background",
  surface: "--color-surface",
  border: "--color-border",
  primary: "--color-primary",
  onPrimary: "--color-on-primary",
  text: "--color-text",
  muted: "--color-muted",
};

/** "#E2231A" -> "226 35 26", the format Tailwind's <alpha-value> needs. */
export function hexToChannels(hex: string): string {
  const value = hex.replace("#", "");
  const r = parseInt(value.slice(0, 2), 16);
  const g = parseInt(value.slice(2, 4), 16);
  const b = parseInt(value.slice(4, 6), 16);
  return `${r} ${g} ${b}`;
}

function setLink(rel: string, id: string, href: string): void {
  let link = document.getElementById(id) as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement("link");
    link.id = id;
    link.rel = rel;
    document.head.appendChild(link);
  }
  link.href = href;
}

/** Point the page's CSS variables, font, favicon and theme colour at a brand. */
export function applyBrand(brand: EventBrand): void {
  const root = document.documentElement;
  for (const [key, cssVar] of Object.entries(COLOR_VARS)) {
    root.style.setProperty(
      cssVar,
      hexToChannels(brand.colors[key as keyof ThemeColors]),
    );
  }
  root.style.setProperty("--font-sans", brand.fontFamily);

  if (brand.fontStylesheet) {
    setLink("stylesheet", "brand-font", brand.fontStylesheet);
  }
  setLink("icon", "brand-favicon", brand.logoMark.src);

  let themeColor = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"]',
  );
  if (!themeColor) {
    themeColor = document.createElement("meta");
    themeColor.name = "theme-color";
    document.head.appendChild(themeColor);
  }
  themeColor.content = brand.colors.background;
}
