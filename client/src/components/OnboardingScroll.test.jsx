import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import OnboardingScroll from "./OnboardingScroll.jsx";

describe("OnboardingScroll", () => {
  it("renders a labelled dialog and closes with Escape", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<OnboardingScroll isOpen onClose={onClose} />);

    expect(
      screen.getByRole("dialog", { name: "Welcome to the Court of Norton I" })
    ).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("does not render when closed", () => {
    render(<OnboardingScroll isOpen={false} onClose={vi.fn()} />);
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
