import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import StatsBar from "./StatsBar.jsx";

describe("StatsBar", () => {
  it.each([
    [0, "Banished"],
    [20, "Displeased"],
    [25, "Indifferent"],
    [50, "Pleased"],
    [80, "Delighted"]
  ])("shows the %s%% favour tier and progress", (favour, mood) => {
    const { container } = render(
      <StatsBar
        nortonDollars={10}
        imperialFavour={favour}
        isBanished={false}
        isShopOpen={false}
        onToggleShop={vi.fn()}
        onOpenScroll={vi.fn()}
      />
    );

    expect(container.querySelector(".favour-display")).toHaveTextContent(
      `${mood} (${favour}%)`
    );
    expect(container.querySelector(".favour-bar-fill")).toHaveStyle({
      width: `${favour}%`
    });
  });

  it("shows Treasury state and triggers its controls", async () => {
    const user = userEvent.setup();
    const onToggleShop = vi.fn();
    const onOpenScroll = vi.fn();

    const { rerender, container } = render(
      <StatsBar
        nortonDollars={10}
        imperialFavour={50}
        isBanished={false}
        isShopOpen={false}
        onToggleShop={onToggleShop}
        onOpenScroll={onOpenScroll}
      />
    );

    await user.click(screen.getByRole("button", { name: "Treasury" }));
    expect(onToggleShop).toHaveBeenCalledOnce();

    rerender(
      <StatsBar
        nortonDollars={10}
        imperialFavour={50}
        isBanished={false}
        isShopOpen
        onToggleShop={onToggleShop}
        onOpenScroll={onOpenScroll}
      />
    );
    expect(container).toHaveTextContent("Hide Treasury");
    await user.click(screen.getByRole("button", { name: "Court Scroll" }));
    expect(onOpenScroll).toHaveBeenCalledOnce();
  });
});
