import { describe, expect, it } from "vitest";
import {
  budgetBoardColors,
  budgetBoardDarkTheme,
  budgetBoardTheme,
  budgetBoardTypography,
} from "../src/theme";
import type {
  BudgetBoardColorKey,
  BudgetBoardContentColorKey,
  BudgetBoardFontKey,
} from "../src/theme";

const semanticColorKeys = [
  "page",
  "surface",
  "surfaceElevated",
  "navigation",
  "appShellNavigation",
  "appShellHeader",
  "navigationTextPrimary",
  "navigationTextSecondary",
  "navigationSurfaceHover",
  "navigationSelection",
  "navigationFocusRing",
  "navigationBorder",
  "surfaceSunken",
  "surfaceInput",
  "surfaceHover",
  "surfaceOverlay",
  "textHeading",
  "textPrimary",
  "textSecondary",
  "textMetadata",
  "textMuted",
  "textDisabled",
  "textInverse",
  "contrast",
  "contrastContent",
  "primary",
  "primaryContent",
  "secondary",
  "secondaryContent",
  "accent",
  "accentContent",
  "muted",
  "mutedContent",
  "neutral",
  "neutralContent",
  "border",
  "borderSubtle",
  "borderStrong",
  "buttonHoverBorder",
  "focusRing",
  "selection",
  "info",
  "infoContent",
  "success",
  "successContent",
  "warning",
  "warningContent",
  "error",
  "errorContent",
] as const satisfies readonly BudgetBoardColorKey[];

const fontKeys = [
  "body",
  "code",
  "data",
  "display",
] as const satisfies readonly BudgetBoardFontKey[];

const contentColorKeys = [
  "contrastContent",
  "primaryContent",
  "secondaryContent",
  "accentContent",
  "mutedContent",
  "neutralContent",
  "infoContent",
  "successContent",
  "warningContent",
  "errorContent",
] as const satisfies readonly BudgetBoardContentColorKey[];

const buttonColorPairs = [
  ["primary", "primaryContent"],
  ["secondary", "secondaryContent"],
  ["accent", "accentContent"],
  ["muted", "mutedContent"],
  ["neutral", "neutralContent"],
  ["contrast", "contrastContent"],
  ["info", "infoContent"],
  ["success", "successContent"],
  ["warning", "warningContent"],
  ["error", "errorContent"],
] as const satisfies readonly (readonly [
  BudgetBoardColorKey,
  BudgetBoardContentColorKey,
])[];

function contrastRatio(firstColor: string, secondColor: string) {
  const luminance = (color: string) =>
    [0.2126, 0.7152, 0.0722].reduce((total, weight, index) => {
      const channel =
        Number.parseInt(color.slice(1 + index * 2, 3 + index * 2), 16) / 255;
      const linearChannel =
        channel <= 0.04045
          ? channel / 12.92
          : ((channel + 0.055) / 1.055) ** 2.4;

      return total + weight * linearChannel;
    }, 0);
  const firstLuminance = luminance(firstColor);
  const secondLuminance = luminance(secondColor);

  return (
    (Math.max(firstLuminance, secondLuminance) + 0.05) /
    (Math.min(firstLuminance, secondLuminance) + 0.05)
  );
}

describe("budgetBoardColors", () => {
  it("includes every semantic color key in both modes", () => {
    expect(Object.keys(budgetBoardColors.light)).toEqual(semanticColorKeys);
    expect(Object.keys(budgetBoardColors.dark)).toEqual(semanticColorKeys);
    expect(Object.keys(budgetBoardTypography)).toEqual(fontKeys);
  });

  it("uses the package elevated surface colors in both modes", () => {
    expect(budgetBoardColors.light.surfaceElevated).toBe("#F6F6F3");
    expect(budgetBoardColors.dark.surfaceElevated).toBe("#2A2D33");
  });

  it("uses the bundled variable font families", () => {
    expect(budgetBoardTypography).toEqual({
      body: '"IBM Plex Sans Variable", sans-serif',
      code: '"IBM Plex Mono", monospace',
      data: '"IBM Plex Sans Variable", sans-serif',
      display: '"Plus Jakarta Sans Variable", sans-serif',
    });
  });

  it("finalizes structural and feedback roles in both modes", () => {
    expect(budgetBoardColors.light.borderSubtle).toBe("#d8d5ce");
    expect(budgetBoardColors.light.borderStrong).toBe("#aaa69e");
    expect(budgetBoardColors.light.muted).toBe("#6e7378");
    expect(budgetBoardColors.light.mutedContent).toBe("#fffaf2");
    expect(budgetBoardColors.light.neutral).toBe("#e7e3da");
    expect(budgetBoardColors.light.neutralContent).toBe("#3a3834");
    expect(budgetBoardColors.light.buttonHoverBorder).toBe("#24493a");
    expect(budgetBoardColors.light.focusRing).toBe("#2f5d4a");
    expect(budgetBoardColors.light.surfaceHover).toBe("#d8d5ce");
    expect(budgetBoardColors.light.selection).toBe("#dcece2");
    expect(budgetBoardColors.light.info).toBe("#1971c2");
    expect(budgetBoardColors.light.infoContent).toBe("#e7f5ff");
    expect(budgetBoardColors.light.success).toBe("#27803d");
    expect(budgetBoardColors.light.successContent).toBe("#ebfbee");
    expect(budgetBoardColors.light.warning).toBe("#fcc419");
    expect(budgetBoardColors.light.warningContent).toBe("#5f3b00");
    expect(budgetBoardColors.light.error).toBe("#c92a2a");
    expect(budgetBoardColors.light.errorContent).toBe("#fff5f5");

    expect(budgetBoardColors.dark.borderSubtle).toBe("#3a3d42");
    expect(budgetBoardColors.dark.borderStrong).toBe("#686b70");
    expect(budgetBoardColors.dark.muted).toBe("#969aa2");
    expect(budgetBoardColors.dark.mutedContent).toBe("#242321");
    expect(budgetBoardColors.dark.neutral).toBe("#34373a");
    expect(budgetBoardColors.dark.neutralContent).toBe("#f2f0eb");
    expect(budgetBoardColors.dark.buttonHoverBorder).toBe("#9dccb3");
    expect(budgetBoardColors.dark.focusRing).toBe("#9dccb3");
    expect(budgetBoardColors.dark.surfaceHover).toBe("#34373a");
    expect(budgetBoardColors.dark.selection).toBe("#284c3d");
    expect(budgetBoardColors.dark.info).toBe("#74c0fc");
    expect(budgetBoardColors.dark.infoContent).toBe("#0b3d70");
    expect(budgetBoardColors.dark.success).toBe("#69db7c");
    expect(budgetBoardColors.dark.successContent).toBe("#174b24");
    expect(budgetBoardColors.dark.warning).toBe("#ffd43b");
    expect(budgetBoardColors.dark.warningContent).toBe("#5f3b00");
    expect(budgetBoardColors.dark.error).toBe("#ff6b6b");
    expect(budgetBoardColors.dark.errorContent).toBe("#4a0c0c");
  });

  it("keeps primary visually dominant over supporting theme roles", () => {
    expect(budgetBoardColors.light.primary).toBe("#2f5d4a");
    expect(budgetBoardColors.light.secondary).toBe("#6e5184");
    expect(budgetBoardColors.light.secondaryContent).toBe("#fffaf2");
    expect(budgetBoardColors.light.accent).toBe("#87543d");
    expect(budgetBoardColors.light.accentContent).toBe("#fffaf2");
    expect(budgetBoardColors.light.success).toBe("#27803d");

    expect(budgetBoardColors.dark.primary).toBe("#9dccb3");
    expect(budgetBoardColors.dark.secondary).toBe("#b69bcb");
    expect(budgetBoardColors.dark.secondaryContent).toBe("#30203f");
    expect(budgetBoardColors.dark.accent).toBe("#d0a07f");
    expect(budgetBoardColors.dark.accentContent).toBe("#38251a");
  });

  it("includes content color keys", () => {
    expect(semanticColorKeys.filter((key) => key.endsWith("Content"))).toEqual(
      contentColorKeys,
    );
  });

  it("meets WCAG AA contrast for button labels in both color modes", () => {
    for (const colors of [budgetBoardColors.light, budgetBoardColors.dark]) {
      for (const [backgroundKey, contentKey] of buttonColorPairs) {
        expect(
          contrastRatio(colors[backgroundKey], colors[contentKey]),
        ).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it("keeps navigation, selection, and focus colors accessible in both modes", () => {
    for (const colors of [budgetBoardColors.light, budgetBoardColors.dark]) {
      expect(
        contrastRatio(colors.navigationTextPrimary, colors.appShellNavigation),
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrastRatio(colors.navigationTextSecondary, colors.appShellNavigation),
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrastRatio(colors.textPrimary, colors.selection),
      ).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(colors.focusRing, colors.page)).toBeGreaterThanOrEqual(
        3,
      );
      expect(
        contrastRatio(colors.navigationFocusRing, colors.appShellNavigation),
      ).toBeGreaterThanOrEqual(3);
    }

    expect(budgetBoardColors.light.primary).not.toBe(
      budgetBoardColors.light.success,
    );
    expect(budgetBoardColors.dark.primary).not.toBe(
      budgetBoardColors.dark.success,
    );
  });

  it("preserves the finalized background and content values", () => {
    expect(budgetBoardColors.light.page).toBe("#f7f6f2");
    expect(budgetBoardColors.light.surface).toBe("#ffffff");
    expect(budgetBoardColors.light.appShellNavigation).toBe("#1c3b2f");
    expect(budgetBoardColors.light.navigationTextPrimary).toBe("#f4f1e8");
    expect(budgetBoardColors.light.navigationSurfaceHover).toBe("#24493a");
    expect(budgetBoardColors.light.navigationSelection).toBe("#2f5d4a");
    expect(budgetBoardColors.light.navigationFocusRing).toBe("#f2c94c");
    expect(budgetBoardColors.light.appShellHeader).toBe("#ffffff");
    expect(budgetBoardColors.light.surfaceSunken).toBe("#ebe8df");
    expect(budgetBoardColors.light.surfaceInput).toBe("#f2f3f1");
    expect(budgetBoardColors.light.surfaceOverlay).toBe("#fffaf2");
    expect(budgetBoardColors.light.textHeading).toBe("#242321");
    expect(budgetBoardColors.light.textPrimary).toBe("#3a3834");
    expect(budgetBoardColors.light.contrast).toBe("#242321");
    expect(budgetBoardColors.light.contrastContent).toBe("#fffaf2");
    expect(budgetBoardColors.light.border).toBe(
      "color-mix(in srgb, #3a3834 18%, transparent)",
    );
    expect(budgetBoardColors.dark.page).toBe("#111214");
    expect(budgetBoardColors.dark.surface).toBe("#191b1f");
    expect(budgetBoardColors.dark.appShellNavigation).toBe("#191b1f");
    expect(budgetBoardColors.dark.navigationSelection).toBe("#284c3d");
    expect(budgetBoardColors.dark.navigationFocusRing).toBe("#9dccb3");
    expect(budgetBoardColors.dark.appShellHeader).toBe("#0d0f12");
    expect(budgetBoardColors.dark.textHeading).toBe("#f2f0eb");
    expect(budgetBoardColors.dark.textPrimary).toBe("#d8d5ce");
    expect(budgetBoardColors.dark.contrast).toBe("#f2f0eb");
    expect(budgetBoardColors.dark.contrastContent).toBe("#242321");
  });

  it("uses the matching mode colors in each theme", () => {
    expect(budgetBoardTheme.other.colors).toBe(budgetBoardColors.light);
    expect(budgetBoardDarkTheme.other.colors).toBe(budgetBoardColors.dark);
  });
});
