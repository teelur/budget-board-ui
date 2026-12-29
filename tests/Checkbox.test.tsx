import { MantineProvider } from "@mantine/core";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { expectInlineStyles } from "./styleAssertions";
import { Checkbox } from "../src/Checkbox/Checkbox";
import classes from "../src/Checkbox/Checkbox.module.css";
import { budgetBoardDarkTheme } from "../src/theme";

describe("Checkbox", () => {
  it("renders an accessible BBUI checkbox with its label", () => {
    render(<Checkbox label="Accept terms" name="terms" value="accepted" />);

    const checkbox = screen.getByRole("checkbox", { name: "Accept terms" });

    expect(checkbox).toHaveAttribute("name", "terms");
    expect(checkbox).toHaveAttribute("value", "accepted");
    expect(checkbox).toHaveClass(classes.input);
    expectInlineStyles(checkbox.closest(".mantine-Checkbox-root"), {
      "--checkbox-color": "var(--bb-color-primary, #2f5d4a)",
      "--checkbox-icon-color": "var(--bb-color-primary-content, #f4f1e8)",
      "--bbui-checkbox-surface-input":
        "var(--bb-color-surface-input, #fffdf9)",
      "--bbui-checkbox-border-subtle":
        "var(--bb-color-border-subtle, #d6c6b4)",
      "--bbui-checkbox-focus-ring":       "var(--bb-color-focus-ring, #2f5d4a)",
      "--bbui-checkbox-surface-sunken":
        "var(--bb-color-surface-sunken, #e0d1c0)",
      "--bbui-checkbox-text-primary":
        "var(--bb-color-text-primary, #242321)",
      "--bbui-checkbox-text-secondary":
        "var(--bb-color-text-secondary, #4f4a43)",
      "--bbui-checkbox-error": "var(--bb-color-error-emphasis, #a82020)",
    });
  });

  it("supports uncontrolled and controlled changes", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { rerender } = render(
      <Checkbox defaultChecked label="Uncontrolled" onChange={onChange} />,
    );

    const uncontrolled = screen.getByRole("checkbox", {
      name: "Uncontrolled",
    });
    expect(uncontrolled).toBeChecked();
    await user.click(uncontrolled);
    expect(uncontrolled).not.toBeChecked();
    expect(onChange).toHaveBeenCalled();

    rerender(<Checkbox checked label="Controlled" onChange={onChange} />);
    const controlled = screen.getByRole("checkbox", { name: "Controlled" });
    await user.click(controlled);

    expect(controlled).toBeChecked();
    expect(onChange).toHaveBeenCalledTimes(2);
  });

  it("forwards disabled and indeterminate states", () => {
    render(
      <>
        <Checkbox disabled label="Unavailable" />
        <Checkbox indeterminate label="Partially selected" />
      </>,
    );

    expect(
      screen.getByRole("checkbox", { name: "Unavailable" }),
    ).toBeDisabled();
    expect(
      screen.getByRole("checkbox", { name: "Partially selected" }),
    ).toHaveProperty("indeterminate", true);
  });

  it("preserves consumer classes and wrapper styles", () => {
    render(
      <Checkbox
        className="consumer-root"
        classNames={{ input: "consumer-input", label: "consumer-label" }}
        label="Styled checkbox"
        wrapperProps={{
          "data-testid": "checkbox-root",
          className: "consumer-wrapper",
          style: { marginTop: "1rem" },
        }}
      />,
    );

    const checkbox = screen.getByRole("checkbox", { name: "Styled checkbox" });
    const root = screen.getByTestId("checkbox-root");
    const label = screen.getByText("Styled checkbox");

    expect(checkbox).toHaveClass(classes.input, "consumer-input");
    expect(label).toHaveClass(classes.label, "consumer-label");
    expect(root).toHaveClass("consumer-root", "consumer-wrapper");
    expect(root.style.marginTop).toBe("1rem");
  });

  it("uses dark BBUI colors when rendered in the dark theme", () => {
    render(
      <MantineProvider forceColorScheme="dark" theme={budgetBoardDarkTheme}>
        <Checkbox label="Dark checkbox" />
      </MantineProvider>,
    );

    const checkbox = screen.getByRole("checkbox", { name: "Dark checkbox" });

    expect(checkbox.closest("[data-mantine-color-scheme='dark']")).toBeTruthy();
    expectInlineStyles(checkbox.closest(".mantine-Checkbox-root"), {
      "--checkbox-color": "var(--bb-color-primary, #9dccb3)",
      "--checkbox-icon-color": "var(--bb-color-primary-content, #1c3b2f)",
      "--bbui-checkbox-surface-input":
        "var(--bb-color-surface-input, #1d1a16)",
      "--bbui-checkbox-border-subtle":
        "var(--bb-color-border-subtle, #514038)",
      "--bbui-checkbox-focus-ring":       "var(--bb-color-focus-ring, #9dccb3)",
      "--bbui-checkbox-surface-sunken":
        "var(--bb-color-surface-sunken, #211d18)",
      "--bbui-checkbox-text-primary":
        "var(--bb-color-text-primary, #f2f0eb)",
      "--bbui-checkbox-text-secondary":
        "var(--bb-color-text-secondary, #cec7bc)",
      "--bbui-checkbox-error": "var(--bb-color-error-emphasis, var(--bb-color-error, #ff6b6b))",
    });
  });
});
