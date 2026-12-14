import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Avatar from "./Norton_avatar.jsx";

describe("Avatar", () => {
  it("renders the portrait with alternative text", () => {
    render(<Avatar src="/norton.png" alt="Emperor Norton portrait" size={80} />);

    expect(screen.getByRole("img", { name: "Emperor Norton portrait" })).toHaveAttribute(
      "src",
      "/norton.png"
    );
  });

  it("falls back to the monogram when the portrait fails to load", () => {
    render(<Avatar src="/missing.png" />);
    fireEvent.error(screen.getByRole("img", { name: "Emperor Norton" }));

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
    expect(screen.getByText("N")).toBeInTheDocument();
  });
});
