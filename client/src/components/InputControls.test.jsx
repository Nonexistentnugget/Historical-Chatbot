import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import ChatInput from "./ChatInput.jsx";
import NameBar from "./NameBar.jsx";

describe("NameBar", () => {
  it("limits citizen names and lets the user change a declared name", async () => {
    const user = userEvent.setup();
    const setUserName = vi.fn();
    const setIsNameSet = vi.fn();
    const onSubmit = vi.fn((event) => event.preventDefault());

    const { rerender } = render(
      <NameBar
        userName=""
        setUserName={setUserName}
        isNameSet={false}
        setIsNameSet={setIsNameSet}
        titledSpeaker="Citizen"
        onSubmit={onSubmit}
      />
    );

    expect(screen.getByLabelText("Your Name:")).toHaveProperty("maxLength", 24);
    await user.click(screen.getByRole("button", { name: "Set Name" }));
    expect(onSubmit).toHaveBeenCalledOnce();

    rerender(
      <NameBar
        userName="Ada"
        setUserName={setUserName}
        isNameSet
        setIsNameSet={setIsNameSet}
        titledSpeaker="Ada"
        onSubmit={onSubmit}
      />
    );

    expect(screen.getByText("Speaking as:").parentElement).toHaveTextContent("Ada");
    await user.click(screen.getByRole("button", { name: "Change" }));
    expect(setIsNameSet).toHaveBeenCalledWith(false);
  });
});

describe("ChatInput", () => {
  const defaultProps = {
    input: "",
    setInput: vi.fn(),
    inputRef: { current: null },
    isTyping: false,
    isBanished: false,
    nortonDollars: 0,
    onSend: vi.fn((event) => event.preventDefault()),
    onBuyPardon: vi.fn(),
    onClear: vi.fn()
  };

  it("limits chat messages and disables submission while typing", () => {
    const { rerender } = render(<ChatInput {...defaultProps} />);

    expect(
      screen.getByPlaceholderText("Enter message to Norton...")
    ).toHaveProperty("maxLength", 300);
    expect(screen.getByRole("button", { name: "Send" })).toBeEnabled();

    rerender(<ChatInput {...defaultProps} isTyping />);
    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
    expect(
      screen.getByPlaceholderText("Enter message to Norton...")
    ).toBeDisabled();
  });

  it("shows a pardon action only when a banished user can afford it", async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <ChatInput {...defaultProps} isBanished nortonDollars={29} />
    );

    expect(screen.getByRole("button", { name: "Send" })).toBeDisabled();
    expect(
      screen.queryByRole("button", { name: "Pardon ($30)" })
    ).not.toBeInTheDocument();

    rerender(<ChatInput {...defaultProps} isBanished nortonDollars={30} />);
    await user.click(screen.getByRole("button", { name: "Pardon ($30)" }));
    expect(defaultProps.onBuyPardon).toHaveBeenCalledOnce();
  });

  it("calls the reset handler", async () => {
    const user = userEvent.setup();
    render(<ChatInput {...defaultProps} />);

    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(defaultProps.onClear).toHaveBeenCalledOnce();
  });
});
