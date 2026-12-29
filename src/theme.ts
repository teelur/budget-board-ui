import { createTheme } from "@mantine/core";
import type { MantineColorsTuple, MantineThemeOverride } from "@mantine/core";
import { budgetBoardColors } from "./colors";
import type {
  BudgetBoardColorKey,
  BudgetBoardColorMode,
  BudgetBoardColors,
  BudgetBoardContentColorKey,
} from "./colors";

declare module "@mantine/core" {
  export interface MantineThemeSizesOverride {
    fontSizes: "xxs";
  }
}

export { budgetBoardColors } from "./colors";
export { budgetBoardDataColors } from "./colors";
export { getBudgetBoardDataColor } from "./colors";
export type {
  BudgetBoardColorKey,
  BudgetBoardColorMode,
  BudgetBoardColors,
  BudgetBoardContentColorKey,
  BudgetBoardDataColors,
} from "./colors";

export const budgetBoardTypography = {
  body: '"IBM Plex Sans Variable", sans-serif',
  code: '"IBM Plex Mono", monospace',
  data: '"IBM Plex Sans Variable", sans-serif',
  display: '"Plus Jakarta Sans Variable", sans-serif',
} as const;

export type BudgetBoardFontKey = keyof typeof budgetBoardTypography;
export type BudgetBoardTypography = typeof budgetBoardTypography;

// Light mode uses shade 7 and dark mode uses shade 3, matching the primary role.
const primaryPalette: MantineColorsTuple = [
  "#eef6f1",
  "#dcece2",
  "#bfddcc",
  budgetBoardColors.dark.primary,
  "#79b296",
  "#58967a",
  "#417960",
  budgetBoardColors.light.primary,
  "#24493a",
  "#1c3b2f",
];

const lightShadows = {
  xs: "0 1px 2px rgb(36 35 33 / 8%)",
  sm: "0 2px 6px rgb(36 35 33 / 10%)",
  md: "0 8px 24px rgb(36 35 33 / 16%), 0 2px 6px rgb(36 35 33 / 8%)",
  lg: "0 12px 32px rgb(36 35 33 / 18%), 0 4px 10px rgb(36 35 33 / 8%)",
  xl: "0 20px 48px rgb(36 35 33 / 22%), 0 6px 16px rgb(36 35 33 / 10%)",
};

const darkShadows = {
  xs: "0 1px 2px rgb(0 0 0 / 30%)",
  sm: "0 2px 6px rgb(0 0 0 / 35%)",
  md: "0 8px 24px rgb(0 0 0 / 45%), 0 2px 6px rgb(0 0 0 / 30%)",
  lg: "0 12px 32px rgb(0 0 0 / 50%), 0 4px 10px rgb(0 0 0 / 30%)",
  xl: "0 20px 48px rgb(0 0 0 / 55%), 0 6px 16px rgb(0 0 0 / 35%)",
};

function createBudgetBoardTheme(
  colors: BudgetBoardColorMode,
  shadows: NonNullable<MantineThemeOverride["shadows"]>,
) {
  return createTheme({
    autoContrast: true,
    black: budgetBoardColors.light.textPrimary,
    colors: { budgetBoard: primaryPalette },
    primaryColor: "budgetBoard",
    primaryShade: { light: 7, dark: 3 },
    shadows,
    fontFamily: budgetBoardTypography.body,
    fontSizes: {
      xxs: "0.65rem",
    },
    headings: {
      fontFamily: budgetBoardTypography.display,
    },
    defaultRadius: "sm",
    other: {
      colors,
    },
  });
}

export const budgetBoardTheme = createBudgetBoardTheme(
  budgetBoardColors.light,
  lightShadows,
);

export const budgetBoardDarkTheme = createBudgetBoardTheme(
  budgetBoardColors.dark,
  darkShadows,
);
