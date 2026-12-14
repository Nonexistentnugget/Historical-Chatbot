import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import About from "./About.jsx";

describe("About", () => {
  it("renders the proclamation with key biographical details", () => {
    render(<About />);

    expect(
      screen.getByRole("heading", { name: "Imperial Proclamation" })
    ).toBeInTheDocument();
    const biography = screen.getByRole("article");
    expect(biography).toHaveTextContent("Joshua Abraham Norton");
    expect(biography).toHaveTextContent("September 17, 1859");
    expect(biography).toHaveTextContent("Eureka Lodgings");
    expect(biography).toHaveTextContent("January 8, 1880");
  });
});
