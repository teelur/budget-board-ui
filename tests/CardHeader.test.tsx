import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Card, CardHeader } from "../src";

describe("CardHeader", () => {
  it("renders the title, decorative icon and extra content", () => {
    render(
      <Card>
        <CardHeader icon={<svg data-testid="icon" />} title="Net Worth">
          Last 3 months
        </CardHeader>
        Body
      </Card>,
    );

    expect(
      screen.getByRole("heading", { level: 4, name: "Net Worth" }),
    ).toBeInTheDocument();
    expect(screen.getByTestId("icon").parentElement).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(screen.getByText("Last 3 months")).toBeInTheDocument();
  });

  it("is treated as a section at the edge of its card", () => {
    render(
      <Card>
        <CardHeader data-testid="header" title="Accounts" />
        Body
      </Card>,
    );

    expect(screen.getByTestId("header")).toHaveAttribute("data-first-section");
  });
});
