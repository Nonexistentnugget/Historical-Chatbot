import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import TreasuryShop from "./TreasuryShop.jsx";

describe("TreasuryShop", () => {
  it("disables purchases that exceed the balance and purchases affordable items", async () => {
    const user = userEvent.setup();
    const onPurchase = vi.fn();

    const { rerender } = render(
      <TreasuryShop
        nortonDollars={34}
        onPurchase={onPurchase}
        onClose={vi.fn()}
      />
    );

    expect(screen.getByRole("button", { name: "Buy ($35)" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Buy ($20)" })).toBeEnabled();

    rerender(
      <TreasuryShop
        nortonDollars={35}
        onPurchase={onPurchase}
        onClose={vi.fn()}
      />
    );
    await user.click(screen.getByRole("button", { name: "Buy ($35)" }));

    expect(onPurchase).toHaveBeenCalledWith(
      expect.objectContaining({ id: "title_alcatraz", cost: 35 })
    );
  });

  it("marks a purchased permanent item as owned and prevents repurchasing", () => {
    render(
      <TreasuryShop
        nortonDollars={100}
        onPurchase={vi.fn()}
        unlockedItems={["gold_theme"]}
        onClose={vi.fn()}
      />
    );

    expect(screen.getByRole("button", { name: "Owned" })).toBeDisabled();
  });
});
