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
  "contrastEmphasis",
  "primary",
  "primaryContent",
  "primaryEmphasis",
  "secondary",
  "secondaryContent",
  "secondaryEmphasis",
  "accent",
  "accentContent",
  "accentEmphasis",
  "muted",
  "mutedContent",
  "mutedEmphasis",
  "neutral",
  "neutralContent",
  "neutralEmphasis",
  "border",
  "borderSubtle",
  "borderStrong",
  "borderInput",
  "buttonHoverBorder",
  "focusRing",
  "selection",
  "info",
  "infoContent",
  "infoEmphasis",
  "success",
  "successContent",
  "successEmphasis",
  "warning",
  "warningContent",
  "warningEmphasis",
  "error",
  "errorContent",
  "errorEmphasis",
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
    expect(budgetBoardColors.light.surfaceElevated).toBe("#fff9f1");
    expect(budgetBoardColors.dark.surfaceElevated).toBe("#302b25");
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
    expect(budgetBoardColors.light.borderSubtle).toBe("#d6c6b4");
    expect(budgetBoardColors.light.borderStrong).toBe("#a99681");
    expect(budgetBoardColors.light.muted).toBe("#6e7378");
    expect(budgetBoardColors.light.mutedContent).toBe("#fffaf2");
    expect(budgetBoardColors.light.neutral).toBe("#e7e3da");
    expect(budgetBoardColors.light.neutralContent).toBe("#242321");
    expect(budgetBoardColors.light.buttonHoverBorder).toBe("#24493a");
    expect(budgetBoardColors.light.focusRing).toBe("#2f5d4a");
    expect(budgetBoardColors.light.surfaceHover).toBe("#e6d9c9");
    expect(budgetBoardColors.light.selection).toBe("#dcece2");
    expect(budgetBoardColors.light.info).toBe("#1971c2");
    expect(budgetBoardColors.light.infoContent).toBe("#e7f5ff");
    expect(budgetBoardColors.light.success).toBe("#27803d");
    expect(budgetBoardColors.light.successContent).toBe("#ebfbee");
    expect(budgetBoardColors.light.warning).toBe("#fcc419");
    expect(budgetBoardColors.light.warningContent).toBe("#5f3b00");
    expect(budgetBoardColors.light.error).toBe("#c92a2a");
    expect(budgetBoardColors.light.errorContent).toBe("#fff5f5");

    expect(budgetBoardColors.dark.borderSubtle).toBe("#514038");
    expect(budgetBoardColors.dark.borderStrong).toBe("#857368");
    expect(budgetBoardColors.dark.muted).toBe("#969aa2");
    expect(budgetBoardColors.dark.mutedContent).toBe("#242321");
    expect(budgetBoardColors.dark.neutral).toBe("#49372f");
    expect(budgetBoardColors.dark.neutralContent).toBe("#f2f0eb");
    expect(budgetBoardColors.dark.buttonHoverBorder).toBe("#9dccb3");
    expect(budgetBoardColors.dark.focusRing).toBe("#9dccb3");
    expect(budgetBoardColors.dark.surfaceHover).toBe("#35312b");
    expect(budgetBoardColors.dark.selection).toBe("#315345");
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
    expect(budgetBoardColors.light.secondary).toBe("#4d6591");
    expect(budgetBoardColors.light.secondaryContent).toBe("#fffaf2");
    expect(budgetBoardColors.light.accent).toBe("#9a6837");
    expect(budgetBoardColors.light.accentContent).toBe("#fffaf2");
    expect(budgetBoardColors.light.success).toBe("#27803d");

    expect(budgetBoardColors.dark.primary).toBe("#9dccb3");
    expect(budgetBoardColors.dark.secondary).toBe("#a9bde0");
    expect(budgetBoardColors.dark.secondaryContent).toBe("#25344c");
    expect(budgetBoardColors.dark.accent).toBe("#c9955e");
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

  it("keeps emphasis text readable on every raised surface in both modes", () => {
    for (const colors of [budgetBoardColors.light, budgetBoardColors.dark]) {
      for (const [baseKey] of buttonColorPairs) {
        for (const surface of [
          colors.page,
          colors.surface,
          colors.surfaceElevated,
          colors.surfaceOverlay,
        ]) {
          expect(
            contrastRatio(colors[`${baseKey}Emphasis`], surface),
          ).toBeGreaterThanOrEqual(4.5);
        }
      }
    }
  });

  it("keeps input borders visible against cards and their own fill", () => {
    for (const colors of [budgetBoardColors.light, budgetBoardColors.dark]) {
      for (const surface of [
        colors.surface,
        colors.surfaceOverlay,
        colors.surfaceInput,
      ]) {
        expect(contrastRatio(colors.borderInput, surface)).toBeGreaterThanOrEqual(3);
      }
    }
  });

  it("replaces Mantine's default blue and pure black", () => {
    for (const theme of [budgetBoardTheme, budgetBoardDarkTheme]) {
      expect(theme.primaryColor).toBe("budgetBoard");
      expect(theme.colors?.budgetBoard?.[7]).toBe(budgetBoardColors.light.primary);
      expect(theme.colors?.budgetBoard?.[3]).toBe(budgetBoardColors.dark.primary);
      expect(theme.black).toBe(budgetBoardColors.light.textPrimary);
    }
  });

  it("keeps navigation, selection, and focus colors accessible in both modes", () => {
    for (const colors of [budgetBoardColors.light, budgetBoardColors.dark]) {
      const readableTextColors = [
        colors.textHeading,
        colors.textPrimary,
        colors.textSecondary,
        colors.textMetadata,
        colors.textMuted,
      ];
      const readableSurfaces = [
        colors.page,
        colors.surface,
        colors.surfaceElevated,
        colors.surfaceSunken,
        colors.surfaceInput,
        colors.surfaceHover,
        colors.surfaceOverlay,
        colors.selection,
      ];

      for (const textColor of readableTextColors) {
        for (const surfaceColor of readableSurfaces) {
          expect(contrastRatio(textColor, surfaceColor)).toBeGreaterThanOrEqual(
            4.5,
          );
        }
      }

      expect(
        contrastRatio(colors.navigationTextPrimary, colors.appShellNavigation),
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrastRatio(colors.navigationTextSecondary, colors.appShellNavigation),
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrastRatio(colors.textPrimary, colors.selection),
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrastRatio(colors.textPrimary, colors.page),
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrastRatio(colors.textPrimary, colors.surface),
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrastRatio(colors.navigationTextPrimary, colors.navigationSelection),
      ).toBeGreaterThanOrEqual(4.5);
      expect(
        contrastRatio(colors.navigationTextPrimary, colors.navigationSurfaceHover),
      ).toBeGreaterThanOrEqual(4.5);
      expect(contrastRatio(colors.focusRing, colors.page)).toBeGreaterThanOrEqual(
        3,
      );
      expect(
        contrastRatio(colors.focusRing, colors.surface),
      ).toBeGreaterThanOrEqual(3);
      expect(
        contrastRatio(colors.focusRing, colors.surfaceHover),
      ).toBeGreaterThanOrEqual(3);
      expect(
        contrastRatio(colors.focusRing, colors.selection),
      ).toBeGreaterThanOrEqual(3);
      expect(
        contrastRatio(colors.navigationFocusRing, colors.appShellNavigation),
      ).toBeGreaterThanOrEqual(3);
      expect(
        contrastRatio(colors.navigationFocusRing, colors.navigationSelection),
      ).toBeGreaterThanOrEqual(3);
    }

    expect(budgetBoardColors.light.surfaceHover).not.toBe(
      budgetBoardColors.light.selection,
    );
    expect(budgetBoardColors.dark.surfaceHover).not.toBe(
      budgetBoardColors.dark.selection,
    );
    expect(budgetBoardColors.light.primary).not.toBe(
      budgetBoardColors.light.success,
    );
    expect(budgetBoardColors.dark.primary).not.toBe(
      budgetBoardColors.dark.success,
    );
  });

  it("maps the warm palette to existing semantic roles", () => {
    expect(budgetBoardColors.light.page).toBe("#e8dac9");
    expect(budgetBoardColors.light.surface).toBe("#f8f1e8");
    expect(budgetBoardColors.light.textPrimary).toBe("#242321");
    expect(budgetBoardColors.light.textMetadata).toBe("#585249");
    expect(budgetBoardColors.light.textMuted).toBe("#5e574f");
    expect(budgetBoardColors.light.primary).toBe("#2f5d4a");
    expect(budgetBoardColors.light.primaryContent).toBe("#f4f1e8");
    expect(budgetBoardColors.light.appShellNavigation).toBe("#1c3b2f");
    expect(budgetBoardColors.light.navigationTextPrimary).toBe("#f4f1e8");
    expect(budgetBoardColors.light.navigationSurfaceHover).toBe("#24493a");
    expect(budgetBoardColors.light.navigationSelection).toBe("#2f5d4a");
    expect(budgetBoardColors.light.selection).toBe("#dcece2");
    expect(budgetBoardColors.light.focusRing).toBe("#2f5d4a");
    expect(budgetBoardColors.light.navigationFocusRing).toBe("#f2c94c");
    expect(budgetBoardColors.light.appShellHeader).toBe("#f8f1e8");
    expect(budgetBoardColors.light.surfaceSunken).toBe("#e0d1c0");
    expect(budgetBoardColors.light.surfaceInput).toBe("#fffdf9");
    expect(budgetBoardColors.light.surfaceOverlay).toBe("#fff9f1");
    expect(budgetBoardColors.light.textHeading).toBe("#242321");
    expect(budgetBoardColors.light.contrast).toBe("#242321");
    expect(budgetBoardColors.light.contrastContent).toBe("#f8f1e8");
    expect(budgetBoardColors.light.border).toBe(
      "color-mix(in srgb, #242321 18%, transparent)",
    );
    expect(budgetBoardColors.dark.page).toBe("#1a1612");
    expect(budgetBoardColors.dark.surface).toBe("#24211d");
    expect(budgetBoardColors.dark.surfaceSunken).toBe("#211d18");
    expect(budgetBoardColors.dark.surfaceInput).toBe("#1d1a16");
    expect(budgetBoardColors.dark.surfaceOverlay).toBe("#302b25");
    expect(budgetBoardColors.dark.textPrimary).toBe("#f2f0eb");
    expect(budgetBoardColors.dark.textMetadata).toBe("#c9c1b6");
    expect(budgetBoardColors.dark.textMuted).toBe("#c5bdb2");
    expect(budgetBoardColors.dark.primary).toBe("#9dccb3");
    expect(budgetBoardColors.dark.primaryContent).toBe("#1c3b2f");
    expect(budgetBoardColors.dark.appShellNavigation).toBe("#192d24");
    expect(budgetBoardColors.dark.navigationTextPrimary).toBe("#e7e1d8");
    expect(budgetBoardColors.dark.navigationSelection).toBe("#315345");
    expect(budgetBoardColors.dark.selection).toBe("#315345");
    expect(budgetBoardColors.dark.focusRing).toBe("#9dccb3");
    expect(budgetBoardColors.dark.navigationFocusRing).toBe("#9dccb3");
    expect(budgetBoardColors.dark.appShellHeader).toBe("#24211d");
    expect(budgetBoardColors.dark.textHeading).toBe("#f2f0eb");
    expect(budgetBoardColors.dark.contrast).toBe("#f2f0eb");
    expect(budgetBoardColors.dark.contrastContent).toBe("#1a1612");
    expect(budgetBoardColors.light.success).toBe("#27803d");
    expect(budgetBoardColors.dark.success).toBe("#69db7c");
  });

  it("uses the matching mode colors in each theme", () => {
    expect(budgetBoardTheme.other.colors).toBe(budgetBoardColors.light);
    expect(budgetBoardDarkTheme.other.colors).toBe(budgetBoardColors.dark);
  });
});
