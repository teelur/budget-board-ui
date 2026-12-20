const lightColors = {
  page: "#e8dac9",
  surface: "#f8f1e8",
  surfaceElevated: "#fff9f1",
  navigation: "#e1d2c0",
  appShellNavigation: "#1c3b2f",
  appShellHeader: "#f8f1e8",
  navigationTextPrimary: "#f4f1e8",
  navigationTextSecondary: "#d8ccbc",
  navigationSurfaceHover: "#24493a",
  navigationSelection: "#2f5d4a",
  navigationFocusRing: "#f2c94c",
  navigationBorder: "#52645a",
  surfaceSunken: "#e0d1c0",
  surfaceInput: "#f1e7db",
  surfaceHover: "#e6d9c9",
  surfaceOverlay: "#fff9f1",
  textHeading: "#242321",
  textPrimary: "#242321",
  textSecondary: "#4f4a43",
  textMetadata: "#585249",
  textMuted: "#5e574f",
  textDisabled: "#a69d92",
  textInverse: "#f8f1e8",
  contrast: "#242321",
  contrastContent: "#f8f1e8",
  primary: "#2f5d4a",
  primaryContent: "#f4f1e8",
  secondary: "#4d6591",
  secondaryContent: "#fffaf2",
  accent: "#9a6837",
  accentContent: "#fffaf2",
  muted: "#6e7378",
  mutedContent: "#fffaf2",
  neutral: "#e7e3da",
  neutralContent: "#242321",
  border: "color-mix(in srgb, #242321 18%, transparent)",
  borderSubtle: "#d6c6b4",
  borderStrong: "#a99681",
  buttonHoverBorder: "#24493a",
  focusRing: "#2f5d4a",
  selection: "#dcece2",
  info: "#1971c2",
  infoContent: "#e7f5ff",
  success: "#27803d",
  successContent: "#ebfbee",
  warning: "#fcc419",
  warningContent: "#5f3b00",
  error: "#c92a2a",
  errorContent: "#fff5f5",
} as const;

export type BudgetBoardColorKey = keyof typeof lightColors;
export type BudgetBoardContentColorKey = Extract<
  BudgetBoardColorKey,
  `${string}Content`
>;

const darkColors = {
  page: "#1a1612",
  surface: "#24211d",
  surfaceElevated: "#302b25",
  navigation: "#2f241f",
  appShellNavigation: "#192d24",
  appShellHeader: "#24211d",
  navigationTextPrimary: "#e7e1d8",
  navigationTextSecondary: "#c9c1b6",
  navigationSurfaceHover: "#254136",
  navigationSelection: "#315345",
  navigationFocusRing: "#9dccb3",
  navigationBorder: "#3e5548",
  surfaceSunken: "#211d18",
  surfaceInput: "#29251f",
  surfaceHover: "#35312b",
  surfaceOverlay: "#302b25",
  textHeading: "#f2f0eb",
  textPrimary: "#f2f0eb",
  textSecondary: "#cec7bc",
  textMetadata: "#c9c1b6",
  textMuted: "#c5bdb2",
  textDisabled: "#756b61",
  textInverse: "#242321",
  contrast: "#f2f0eb",
  contrastContent: "#1a1612",
  primary: "#9dccb3",
  primaryContent: "#1c3b2f",
  secondary: "#a9bde0",
  secondaryContent: "#25344c",
  accent: "#c9955e",
  accentContent: "#38251a",
  muted: "#969aa2",
  mutedContent: "#242321",
  neutral: "#49372f",
  neutralContent: "#f2f0eb",
  border: "color-mix(in srgb, #f2f0eb 18%, transparent)",
  borderSubtle: "#514038",
  borderStrong: "#857368",
  buttonHoverBorder: "#9dccb3",
  focusRing: "#9dccb3",
  selection: "#315345",
  info: "#74c0fc",
  infoContent: "#0b3d70",
  success: "#69db7c",
  successContent: "#174b24",
  warning: "#ffd43b",
  warningContent: "#5f3b00",
  error: "#ff6b6b",
  errorContent: "#4a0c0c",
} as const satisfies BudgetBoardColorMode;

export const budgetBoardColors = {
  light: lightColors,
  dark: darkColors,
} as const satisfies Record<"light" | "dark", BudgetBoardColorMode>;

export type BudgetBoardColors = typeof budgetBoardColors;

export const budgetBoardDataColors = {
  light: [
    "#4c6ef5",
    "#0b7285",
    "#2f9e44",
    "#5c940d",
    "#b08900",
    "#d9480f",
    "#b26a50",
    "#c92a2a",
    "#c2255c",
    "#7950f2",
  ],
  dark: [
    "#91a7ff",
    "#66d9e8",
    "#69db7c",
    "#a9e34b",
    "#ffe066",
    "#ffa94d",
    "#d58e72",
    "#ff6b6b",
    "#faa2c1",
    "#b197fc",
  ],
} as const;

export type BudgetBoardDataColors = typeof budgetBoardDataColors;

export function getBudgetBoardDataColor(
  index: number,
  colorScheme: "light" | "dark",
): string {
  if (!Number.isSafeInteger(index) || index < 0) {
    throw new RangeError("Graph color index must be a non-negative integer.");
  }

  const palette = budgetBoardDataColors[colorScheme];
  return palette[index % palette.length]!;
}
export type BudgetBoardColorMode = Record<BudgetBoardColorKey, string>;
