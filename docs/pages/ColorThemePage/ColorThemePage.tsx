import {
  budgetBoardColors,
  budgetBoardDataColors,
  getBudgetBoardDataColor,
} from "../../../src";
import { ColorCard } from "../../components/color/ColorCard/ColorCard";
import type { ColorMode } from "../../components/color/colorCardTypes";
import { RoleCard } from "../../components/color/RoleCard/RoleCard";
import { SemanticColorGroup } from "../../components/color/SemanticColorGroup/SemanticColorGroup";
import { SurfaceRoleCard } from "../../components/color/SurfaceRoleCard/SurfaceRoleCard";
import { TextRoleCard } from "../../components/color/TextRoleCard/TextRoleCard";
import pageStyles from "../Page.module.css";
import styles from "./ColorThemePage.module.css";
import { BodyText, HeadingText } from "../../../src";

const lightColors = [
  {
    name: "Canvas",
    token: "--bb-color-page",
    value: budgetBoardColors.light.page.toUpperCase(),
    description:
      "The main application background behind every page and layout region.",
    className: "color-light-canvas",
  },
  {
    name: "Primary surface",
    token: "--bb-color-surface",
    value: budgetBoardColors.light.surface.toUpperCase(),
    description:
      "The default surface for cards, content panels, and focused work areas.",
    className: "color-light-surface",
  },
  {
    name: "Elevated surface",
    token: "--bb-color-surface-elevated",
    value: budgetBoardColors.light.surfaceElevated.toUpperCase(),
    description:
      "A gently lifted layer for menus, controls, dialogs, and temporary focus.",
    className: "color-light-elevated",
  },
  {
    name: "Navigation",
    token: "--bb-color-navigation",
    value: budgetBoardColors.light.navigation.toUpperCase(),
    description:
      "A shared warm neutral surface used by documentation chrome and component examples.",
    className: "color-light-navigation",
  },
  {
    name: "App shell navigation",
    token: "--bb-color-app-shell-navigation",
    value: budgetBoardColors.light.appShellNavigation.toUpperCase(),
    description:
      "The forest-green light-mode sidebar used by the application shell.",
    className: "color-light-app-shell-navigation",
  },
  {
    name: "App shell header",
    token: "--bb-color-app-shell-header",
    value: budgetBoardColors.light.appShellHeader.toUpperCase(),
    description:
      "The warm light-mode header surface, lifted from the canvas with a subtle shadow.",
    className: "color-light-app-shell-header",
  },
] as const;

const darkColors = [
  {
    name: "Canvas",
    token: "--bb-color-page",
    value: budgetBoardColors.dark.page.toUpperCase(),
    description:
      "The main dark-mode background in a deep, muted walnut brown.",
    className: "color-dark-canvas",
  },
  {
    name: "Primary surface",
    token: "--bb-color-surface",
    value: budgetBoardColors.dark.surface.toUpperCase(),
    description:
      "A muted walnut surface for dark-mode cards and content panels.",
    className: "color-dark-surface",
  },
  {
    name: "Elevated surface",
    token: "--bb-color-surface-elevated",
    value: budgetBoardColors.dark.surfaceElevated.toUpperCase(),
    description:
      "A muted walnut layer for menus, controls, dialogs, and temporary focus.",
    className: "color-dark-elevated",
  },
  {
    name: "Navigation",
    token: "--bb-color-navigation",
    value: budgetBoardColors.dark.navigation.toUpperCase(),
    description:
      "A shared neutral surface used by documentation chrome and component examples.",
    className: "color-dark-navigation",
  },
  {
    name: "App shell navigation",
    token: "--bb-color-app-shell-navigation",
    value: budgetBoardColors.dark.appShellNavigation.toUpperCase(),
    description:
      "The deep green dark-mode sidebar used by the application shell.",
    className: "color-dark-app-shell-navigation",
  },
  {
    name: "App shell header",
    token: "--bb-color-app-shell-header",
    value: budgetBoardColors.dark.appShellHeader.toUpperCase(),
    description:
      "The muted walnut header surface used by the application shell.",
    className: "color-dark-app-shell-header",
  },
] as const;

const graphColorNames = [
  "Forest",
  "Blue",
  "Orange",
  "Plum",
  "Gold",
  "Rose",
  "Teal",
  "Olive",
  "Violet",
  "Brown",
] as const;

const surfaceRoles = [
  {
    name: "Hover surface",
    token: "--bb-color-surface-hover",
    lightValue: budgetBoardColors.light.surfaceHover.toUpperCase(),
    darkValue: budgetBoardColors.dark.surfaceHover.toUpperCase(),
    description:
      "A neutral interaction surface for hover states, distinct from primary-tinted selection.",
    lightClassName: "color-light-hover",
    darkClassName: "color-dark-hover",
  },
  {
    name: "Sunken surface",
    token: "--bb-color-surface-sunken",
    lightValue: budgetBoardColors.light.surfaceSunken.toUpperCase(),
    darkValue: budgetBoardColors.dark.surfaceSunken.toUpperCase(),
    description: "A recessed layer for wells, inactive regions, and depth.",
    lightClassName: "color-light-sunken",
    darkClassName: "color-dark-sunken",
  },
  {
    name: "Overlay surface",
    token: "--bb-color-surface-overlay",
    lightValue: budgetBoardColors.light.surfaceOverlay.toUpperCase(),
    darkValue: budgetBoardColors.dark.surfaceOverlay.toUpperCase(),
    description: "A focused layer for overlays, popovers, and temporary work.",
    lightClassName: "color-light-overlay",
    darkClassName: "color-dark-overlay",
  },
] as const;

const textRoles = [
  {
    name: "Heading",
    token: "--bb-color-text-heading",
    lightValue: budgetBoardColors.light.textHeading.toUpperCase(),
    darkValue: budgetBoardColors.dark.textHeading.toUpperCase(),
    className: "text-role-heading",
    description:
      "Page, section, and card headings. Strongest neutral text role.",
  },
  {
    name: "Primary",
    token: "--bb-color-text-primary",
    lightValue: budgetBoardColors.light.textPrimary.toUpperCase(),
    darkValue: budgetBoardColors.dark.textPrimary.toUpperCase(),
    className: "text-role-primary",
    description: "Main transaction text, amounts, and important labels.",
  },
  {
    name: "Secondary",
    token: "--bb-color-text-secondary",
    lightValue: budgetBoardColors.light.textSecondary.toUpperCase(),
    darkValue: budgetBoardColors.dark.textSecondary.toUpperCase(),
    className: "text-role-secondary",
    description: "Supporting descriptions and helper copy.",
  },
  {
    name: "Metadata",
    token: "--bb-color-text-metadata",
    lightValue: budgetBoardColors.light.textMetadata.toUpperCase(),
    darkValue: budgetBoardColors.dark.textMetadata.toUpperCase(),
    className: "text-role-metadata",
    description:
      "Dates, categories, timestamps, and compact transaction details.",
  },
  {
    name: "Muted",
    token: "--bb-color-text-muted",
    lightValue: budgetBoardColors.light.textMuted.toUpperCase(),
    darkValue: budgetBoardColors.dark.textMuted.toUpperCase(),
    className: "text-role-muted",
    description: "Inactive navigation and low-priority labels.",
  },
  {
    name: "Disabled",
    token: "--bb-color-text-disabled",
    lightValue: budgetBoardColors.light.textDisabled.toUpperCase(),
    darkValue: budgetBoardColors.dark.textDisabled.toUpperCase(),
    className: "text-role-disabled",
    description: "Unavailable controls and disabled content.",
  },
  {
    name: "Inverse",
    token: "--bb-color-text-inverse",
    lightValue: budgetBoardColors.light.textInverse.toUpperCase(),
    darkValue: budgetBoardColors.dark.textInverse.toUpperCase(),
    className: "text-role-inverse",
    description:
      "High-contrast text for dark surfaces in light mode and light surfaces in dark mode.",
  },
] as const;

const themeRoles = [
  {
    name: "Primary",
    token: "--bb-color-primary",
    lightValue: budgetBoardColors.light.primary.toUpperCase(),
    darkValue: budgetBoardColors.dark.primary.toUpperCase(),
    lightContent: budgetBoardColors.light.primaryContent.toUpperCase(),
    darkContent: budgetBoardColors.dark.primaryContent.toUpperCase(),
    description: "Primary actions and the clearest call to action.",
    lightClassName: "theme-role-light-primary",
    darkClassName: "theme-role-dark-primary",
  },
  {
    name: "Secondary",
    token: "--bb-color-secondary",
    lightValue: budgetBoardColors.light.secondary.toUpperCase(),
    darkValue: budgetBoardColors.dark.secondary.toUpperCase(),
    lightContent: budgetBoardColors.light.secondaryContent.toUpperCase(),
    darkContent: budgetBoardColors.dark.secondaryContent.toUpperCase(),
    description:
      "Steel-blue supporting actions provide a cool counterpoint to the forest-green primary.",
    lightClassName: "theme-role-light-secondary",
    darkClassName: "theme-role-dark-secondary",
  },
  {
    name: "Accent",
    token: "--bb-color-accent",
    lightValue: budgetBoardColors.light.accent.toUpperCase(),
    darkValue: budgetBoardColors.dark.accent.toUpperCase(),
    lightContent: budgetBoardColors.light.accentContent.toUpperCase(),
    darkContent: budgetBoardColors.dark.accentContent.toUpperCase(),
    description:
      "A warm wood tone drawn from the logo for restrained highlights, rather than everyday actions.",
    lightClassName: "theme-role-light-accent",
    darkClassName: "theme-role-dark-accent",
  },
  {
    name: "Muted",
    token: "--bb-color-muted",
    lightValue: budgetBoardColors.light.muted.toUpperCase(),
    darkValue: budgetBoardColors.dark.muted.toUpperCase(),
    lightContent: budgetBoardColors.light.mutedContent.toUpperCase(),
    darkContent: budgetBoardColors.dark.mutedContent.toUpperCase(),
    description: "Quiet secondary actions such as cancel and go back.",
    lightClassName: "theme-role-light-muted",
    darkClassName: "theme-role-dark-muted",
  },
  {
    name: "Neutral",
    token: "--bb-color-neutral",
    lightValue: budgetBoardColors.light.neutral.toUpperCase(),
    darkValue: budgetBoardColors.dark.neutral.toUpperCase(),
    lightContent: budgetBoardColors.light.neutralContent.toUpperCase(),
    darkContent: budgetBoardColors.dark.neutralContent.toUpperCase(),
    description: "Low-emphasis controls and quiet structural actions.",
    lightClassName: "theme-role-light-neutral",
    darkClassName: "theme-role-dark-neutral",
  },
  {
    name: "Contrast",
    token: "--bb-color-contrast",
    lightValue: budgetBoardColors.light.contrast.toUpperCase(),
    darkValue: budgetBoardColors.dark.contrast.toUpperCase(),
    lightContent: budgetBoardColors.light.contrastContent.toUpperCase(),
    darkContent: budgetBoardColors.dark.contrastContent.toUpperCase(),
    description: "High-contrast theme surfaces and their readable content.",
    lightClassName: "theme-role-light-contrast",
    darkClassName: "theme-role-dark-contrast",
  },
] as const;

const semanticColorGroups = [
  {
    name: "Structural roles",
    roles: [
      {
        name: "Subtle border",
        token: "--bb-color-border-subtle",
        lightValue: budgetBoardColors.light.borderSubtle.toUpperCase(),
        darkValue: budgetBoardColors.dark.borderSubtle.toUpperCase(),
        lightContent: null,
        darkContent: null,
        lightClassName: "semantic-role-light-subtle-border",
        darkClassName: "semantic-role-dark-subtle-border",
        description:
          "Quiet dividers and low-contrast boundaries between related regions.",
      },
      {
        name: "Strong border",
        token: "--bb-color-border-strong",
        lightValue: budgetBoardColors.light.borderStrong.toUpperCase(),
        darkValue: budgetBoardColors.dark.borderStrong.toUpperCase(),
        lightContent: null,
        darkContent: null,
        lightClassName: "semantic-role-light-strong-border",
        darkClassName: "semantic-role-dark-strong-border",
        description:
          "Clear boundaries for cards, controls, and important separation.",
      },
      {
        name: "Input border",
        token: "--bb-color-border-input",
        lightValue: budgetBoardColors.light.borderInput.toUpperCase(),
        darkValue: budgetBoardColors.dark.borderInput.toUpperCase(),
        lightContent: null,
        darkContent: null,
        lightClassName: "semantic-role-light-input-border",
        darkClassName: "semantic-role-dark-input-border",
        description:
          "Input and checkbox outlines with at least 3:1 contrast against cards and the field fill.",
      },
    ],
  },
  {
    name: "Interaction states",
    roles: [
      {
        name: "Focus ring",
        token: "--bb-color-focus-ring",
        lightValue: budgetBoardColors.light.focusRing.toUpperCase(),
        darkValue: budgetBoardColors.dark.focusRing.toUpperCase(),
        lightContent: null,
        darkContent: null,
        lightClassName: "semantic-role-light-focus-ring",
        darkClassName: "semantic-role-dark-focus-ring",
        description:
          "Keyboard focus indicator with enough contrast to remain visible on every surface.",
      },
      {
        name: "Selection",
        token: "--bb-color-selection",
        lightValue: budgetBoardColors.light.selection.toUpperCase(),
        darkValue: budgetBoardColors.dark.selection.toUpperCase(),
        lightContent: null,
        darkContent: null,
        lightClassName: "semantic-role-light-selection",
        darkClassName: "semantic-role-dark-selection",
        description:
          "Primary-tinted selected surfaces for navigation, options, rows, and fields; distinct from neutral hover.",
      },
      {
        name: "Button hover border",
        token: "--bb-color-button-hover-border",
        lightValue: budgetBoardColors.light.buttonHoverBorder.toUpperCase(),
        darkValue: budgetBoardColors.dark.buttonHoverBorder.toUpperCase(),
        lightContent: null,
        darkContent: null,
        lightClassName: "semantic-role-light-button-hover-border",
        darkClassName: "semantic-role-dark-button-hover-border",
        description:
          "Interactive button border shown on hover while preserving each button's background treatment.",
      },
    ],
  },
  {
    name: "Feedback states",
    roles: [
      {
        name: "Info",
        token: "--bb-color-info",
        lightValue: budgetBoardColors.light.info.toUpperCase(),
        darkValue: budgetBoardColors.dark.info.toUpperCase(),
        lightContent: budgetBoardColors.light.infoContent.toUpperCase(),
        darkContent: budgetBoardColors.dark.infoContent.toUpperCase(),
        lightClassName: "semantic-role-light-info",
        darkClassName: "semantic-role-dark-info",
        description:
          "Neutral system messages, guidance, and informational status.",
      },
      {
        name: "Success",
        token: "--bb-color-success",
        lightValue: budgetBoardColors.light.success.toUpperCase(),
        darkValue: budgetBoardColors.dark.success.toUpperCase(),
        lightContent: budgetBoardColors.light.successContent.toUpperCase(),
        darkContent: budgetBoardColors.dark.successContent.toUpperCase(),
        lightClassName: "semantic-role-light-success",
        darkClassName: "semantic-role-dark-success",
        description:
          "Positive confirmation for completed actions and healthy states.",
      },
      {
        name: "Warning",
        token: "--bb-color-warning",
        lightValue: budgetBoardColors.light.warning.toUpperCase(),
        darkValue: budgetBoardColors.dark.warning.toUpperCase(),
        lightContent: budgetBoardColors.light.warningContent.toUpperCase(),
        darkContent: budgetBoardColors.dark.warningContent.toUpperCase(),
        lightClassName: "semantic-role-light-warning",
        darkClassName: "semantic-role-dark-warning",
        description: "Cautions that need attention without implying failure.",
      },
      {
        name: "Error",
        token: "--bb-color-error",
        lightValue: budgetBoardColors.light.error.toUpperCase(),
        darkValue: budgetBoardColors.dark.error.toUpperCase(),
        lightContent: budgetBoardColors.light.errorContent.toUpperCase(),
        darkContent: budgetBoardColors.dark.errorContent.toUpperCase(),
        lightClassName: "semantic-role-light-error",
        darkClassName: "semantic-role-dark-error",
        description:
          "Failures, destructive outcomes, and actions that need correction.",
      },
    ],
  },
  {
    name: "Emphasis text",
    roles: [
      {
        name: "Primary emphasis",
        token: "--bb-color-primary-emphasis",
        lightValue: budgetBoardColors.light.primaryEmphasis.toUpperCase(),
        darkValue: budgetBoardColors.dark.primaryEmphasis.toUpperCase(),
        lightContent: null,
        darkContent: null,
        lightClassName: "semantic-role-light-primary-emphasis",
        darkClassName: "semantic-role-dark-primary-emphasis",
        description:
          "Readable primary text, icons, and outlines on page and card surfaces.",
      },
      {
        name: "Secondary emphasis",
        token: "--bb-color-secondary-emphasis",
        lightValue: budgetBoardColors.light.secondaryEmphasis.toUpperCase(),
        darkValue: budgetBoardColors.dark.secondaryEmphasis.toUpperCase(),
        lightContent: null,
        darkContent: null,
        lightClassName: "semantic-role-light-secondary-emphasis",
        darkClassName: "semantic-role-dark-secondary-emphasis",
        description:
          "Readable secondary text, icons, and outlines on page and card surfaces.",
      },
      {
        name: "Accent emphasis",
        token: "--bb-color-accent-emphasis",
        lightValue: budgetBoardColors.light.accentEmphasis.toUpperCase(),
        darkValue: budgetBoardColors.dark.accentEmphasis.toUpperCase(),
        lightContent: null,
        darkContent: null,
        lightClassName: "semantic-role-light-accent-emphasis",
        darkClassName: "semantic-role-dark-accent-emphasis",
        description:
          "Readable accent text, icons, and outlines on page and card surfaces.",
      },
      {
        name: "Muted emphasis",
        token: "--bb-color-muted-emphasis",
        lightValue: budgetBoardColors.light.mutedEmphasis.toUpperCase(),
        darkValue: budgetBoardColors.dark.mutedEmphasis.toUpperCase(),
        lightContent: null,
        darkContent: null,
        lightClassName: "semantic-role-light-muted-emphasis",
        darkClassName: "semantic-role-dark-muted-emphasis",
        description:
          "Readable muted text, icons, and outlines on page and card surfaces.",
      },
      {
        name: "Neutral emphasis",
        token: "--bb-color-neutral-emphasis",
        lightValue: budgetBoardColors.light.neutralEmphasis.toUpperCase(),
        darkValue: budgetBoardColors.dark.neutralEmphasis.toUpperCase(),
        lightContent: null,
        darkContent: null,
        lightClassName: "semantic-role-light-neutral-emphasis",
        darkClassName: "semantic-role-dark-neutral-emphasis",
        description:
          "Readable neutral text, icons, and outlines on page and card surfaces.",
      },
      {
        name: "Contrast emphasis",
        token: "--bb-color-contrast-emphasis",
        lightValue: budgetBoardColors.light.contrastEmphasis.toUpperCase(),
        darkValue: budgetBoardColors.dark.contrastEmphasis.toUpperCase(),
        lightContent: null,
        darkContent: null,
        lightClassName: "semantic-role-light-contrast-emphasis",
        darkClassName: "semantic-role-dark-contrast-emphasis",
        description:
          "Readable contrast text, icons, and outlines on page and card surfaces.",
      },
      {
        name: "Info emphasis",
        token: "--bb-color-info-emphasis",
        lightValue: budgetBoardColors.light.infoEmphasis.toUpperCase(),
        darkValue: budgetBoardColors.dark.infoEmphasis.toUpperCase(),
        lightContent: null,
        darkContent: null,
        lightClassName: "semantic-role-light-info-emphasis",
        darkClassName: "semantic-role-dark-info-emphasis",
        description:
          "Readable info text, icons, and outlines on page and card surfaces.",
      },
      {
        name: "Success emphasis",
        token: "--bb-color-success-emphasis",
        lightValue: budgetBoardColors.light.successEmphasis.toUpperCase(),
        darkValue: budgetBoardColors.dark.successEmphasis.toUpperCase(),
        lightContent: null,
        darkContent: null,
        lightClassName: "semantic-role-light-success-emphasis",
        darkClassName: "semantic-role-dark-success-emphasis",
        description:
          "Readable success text, icons, and outlines on page and card surfaces.",
      },
      {
        name: "Warning emphasis",
        token: "--bb-color-warning-emphasis",
        lightValue: budgetBoardColors.light.warningEmphasis.toUpperCase(),
        darkValue: budgetBoardColors.dark.warningEmphasis.toUpperCase(),
        lightContent: null,
        darkContent: null,
        lightClassName: "semantic-role-light-warning-emphasis",
        darkClassName: "semantic-role-dark-warning-emphasis",
        description:
          "Readable warning text, icons, and outlines on page and card surfaces.",
      },
      {
        name: "Error emphasis",
        token: "--bb-color-error-emphasis",
        lightValue: budgetBoardColors.light.errorEmphasis.toUpperCase(),
        darkValue: budgetBoardColors.dark.errorEmphasis.toUpperCase(),
        lightContent: null,
        darkContent: null,
        lightClassName: "semantic-role-light-error-emphasis",
        darkClassName: "semantic-role-dark-error-emphasis",
        description:
          "Readable error text, icons, and outlines on page and card surfaces.",
      },
    ],
  },
] as const;

export function ColorThemePage({ colorMode }: { colorMode: ColorMode }) {
  const colors = colorMode === "light" ? lightColors : darkColors;
  const graphColors = Array.from(
    { length: budgetBoardDataColors[colorMode].length },
    (_, index) => getBudgetBoardDataColor(index, colorMode),
  );

  return (
    <section className={pageStyles.componentSection} id="color-theme">
      <div className={pageStyles.sectionHeading}>
        <div>
          <BodyText component="p" className={pageStyles.eyebrow} tone="muted" ff="var(--bb-font-data)" fz="0.68rem">Color foundations</BodyText>
          <HeadingText level={2} tone="heading" lh={1.5}>Color theme</HeadingText>
        </div>
        <code>{colorMode} mode</code>
      </div>
      <BodyText component="p" className={pageStyles.sectionCopy} tone="muted" m="1em 0">
        Warm paper surfaces and forest-green application chrome keep the canvas,
        working areas, and navigation distinct without relying on heavy shadows.
        Component colors use these semantic roles; feedback and chart palettes
        remain separate. Toggle the mode control in the header to preview both
        modes.
      </BodyText>
      <div className={styles.colorThemeSection}>
        <BodyText component="p" className={styles.themeSubheading} ff="var(--bb-font-data)" fz="0.72rem" m="2.5rem 0 1rem">Surfaces</BodyText>
        <BodyText component="p" className={styles.themeSubheadingCopy} tone="secondary" fz="0.82rem" lh={1.55} m="-0.3rem 0 1rem">
          Light and dark surfaces use a warm, grounded hierarchy while adapting
          their values to the surrounding mode. Small shifts in value and
          restrained elevation create depth without heavy shadows.
        </BodyText>
        <div className={styles.colorGrid}>
          {colors.map((color) => (
            <ColorCard color={color} key={color.token} />
          ))}
        </div>

        <div className={styles.surfaceRoleGrid}>
          {surfaceRoles.map((role) => (
            <SurfaceRoleCard
              colorMode={colorMode}
              key={role.token}
              role={role}
            />
          ))}
        </div>

        <BodyText component="p" className={styles.themeSubheading} ff="var(--bb-font-data)" fz="0.72rem" m="2.5rem 0 1rem">Text roles</BodyText>
        <BodyText component="p" className={styles.themeSubheadingCopy} tone="secondary" fz="0.82rem" lh={1.55} m="-0.3rem 0 1rem">
          Both modes use warm neutral text to keep financial information
          readable at a glance. Stronger values establish hierarchy while muted
          roles recede when attention should move elsewhere.
        </BodyText>
        <div className={styles.textRoleGrid}>
          {textRoles.map((role) => (
            <TextRoleCard colorMode={colorMode} key={role.token} role={role} />
          ))}
        </div>

        <BodyText component="p" className={styles.themeSubheading} ff="var(--bb-font-data)" fz="0.72rem" m="2.5rem 0 1rem">Theme roles</BodyText>
        <BodyText component="p" className={styles.themeSubheadingCopy} tone="secondary" fz="0.82rem" lh={1.55} m="-0.3rem 0 1rem">
          Forest green anchors primary actions, while steel-blue secondary actions
          and restrained brown accents remain supporting roles. Each light and
          dark value is paired with deliberate content colors for clear
          contrast.
        </BodyText>
        <div className={styles.themeRoleGrid}>
          {themeRoles.map((role) => (
            <RoleCard
              cardClassName="theme-role-card"
              colorMode={colorMode}
              contentClassName="color-role-content"
              contentValueClassName="color-role-content-value"
              key={role.token}
              role={role}
              swatchClassName="theme-role-swatch"
            />
          ))}
        </div>

        <BodyText component="p" className={styles.themeSubheading} ff="var(--bb-font-data)" fz="0.72rem" m="2.5rem 0 1rem">Graph data colors</BodyText>
        <BodyText component="p" className={styles.themeSubheadingCopy} tone="secondary" fz="0.82rem" lh={1.55} m="-0.3rem 0 1rem">
          All BBUI graphs share these ten categorical colors. Use{" "}
          <code>{`getBudgetBoardDataColor(index, "${colorMode}")`}</code> for
          stable indexed selection; hue identity is preserved across themes and
          indexes cycle after ten. The order
          keeps neighboring colors distinguishable, but pair them with labels
          or a legend rather than relying on color alone. Spending category subcategories use five
          tonal variations of their parent color and cycle after five siblings.
        </BodyText>
        <div className={styles.graphColorGrid}>
          {graphColors.map((color, index) => (
            <div className={styles.graphColorCard} key={color}>
              <span
                aria-hidden="true"
                className={styles.graphColorSwatch}
                style={{ backgroundColor: color }}
              />
              <div className={styles.graphColorInfo}>
                <BodyText className={styles.graphColorName} size="sm">
                  {`${index + 1}. ${graphColorNames[index]}`}
                </BodyText>
                <code>{color.toUpperCase()}</code>
              </div>
            </div>
          ))}
        </div>

        <BodyText component="p" className={styles.themeSubheading} ff="var(--bb-font-data)" fz="0.72rem" m="2.5rem 0 1rem">Semantic roles</BodyText>
        <BodyText component="p" className={styles.themeSubheadingCopy} tone="secondary" fz="0.82rem" lh={1.55} m="-0.3rem 0 1rem">
          Structural roles establish separation, interaction states guide
          attention and input, and feedback states retain their system meaning
          independently of the brand palette. Content pairings keep each role
          readable in both modes; status and financial meaning should never rely
          on color alone.
        </BodyText>
        <div className={styles.semanticColorGroups}>
          {semanticColorGroups.map((group) => (
            <SemanticColorGroup
              colorMode={colorMode}
              group={group}
              key={group.name}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
