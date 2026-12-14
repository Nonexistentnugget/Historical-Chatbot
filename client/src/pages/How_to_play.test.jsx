import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import HowToPlay from "./How_to_play.jsx";

describe("HowToPlay", () => {
  it("updates the guide when each feature is selected", async () => {
    const user = userEvent.setup();
    render(<HowToPlay />);

    const features = [
      ["Court Scroll", "Reopen the welcome scroll"],
      ["Begin an audience", "Begin your audience"],
      ["Chat and prompts", "Continue the conversation"],
      ["Imperial Favour", "Mind the Emperor's favour"],
      ["Norton Dollars", "Earn and spend Norton Dollars"],
      ["Royal Treasury", "Shop at the Royal Treasury"],
      ["Banishment and pardon", "Return from banishment"],
      ["Personalize settings", "Personalize your court"],
      ["Transcript and reset", "Save or reset the conversation"]
    ];

    expect(screen.getAllByRole("button").map((button) => button.textContent)).toEqual(
      features.map(([label]) => label)
    );

    for (const [label, heading] of features) {
      const featureButton = screen.getByRole("button", { name: label });
      await user.click(featureButton);

      expect(featureButton).toHaveAttribute("aria-pressed", "true");
      expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument();
    }

    await user.click(screen.getByRole("button", { name: "Royal Treasury" }));
    expect(
      screen.getByText(/Favour boosts take effect immediately/)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Permanent items you already own are marked Owned/)
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Imperial Favour" }));
    expect(
      screen.getByText(/costs 35 Favour and \$25 Norton Dollars/)
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Court Scroll" }));
    expect(
      screen.getByText(/Select Court Scroll above the conversation/)
    ).toBeInTheDocument();
  });
});
