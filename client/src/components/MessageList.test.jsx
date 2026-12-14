import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import MessageList from "./MessageList.jsx";

describe("MessageList", () => {
  it("shows at most three suggestions and submits a selected prompt", async () => {
    const user = userEvent.setup();
    const onSelectSuggestion = vi.fn();
    const suggestions = ["Prompt one", "Prompt two", "Prompt three", "Prompt four"];

    render(
      <MessageList
        messages={[
          {
            id: 1,
            sender: "bot",
            text: "Welcome.",
            suggestions
          }
        ]}
        isTyping={false}
        isServerOnline
        isBanished={false}
        darkMode={false}
        titledSpeaker="Citizen"
        onSelectSuggestion={onSelectSuggestion}
      />
    );

    const promptGroup = screen.getByRole("group", { name: "Suggested replies" });
    expect(promptGroup.querySelectorAll("button")).toHaveLength(3);

    await user.click(screen.getByRole("button", { name: "Prompt two" }));
    expect(onSelectSuggestion).toHaveBeenCalledWith("Prompt two");
  });

  it("renders markup-like user messages as text", () => {
    const markup = "<img src=x onerror=alert(1)>";
    const { container } = render(
      <MessageList
        messages={[{ id: 2, sender: "user", text: markup }]}
        isTyping={false}
        isServerOnline
        isBanished={false}
        darkMode={false}
        titledSpeaker="Citizen"
        onSelectSuggestion={vi.fn()}
      />
    );

    expect(screen.getByText(markup)).toBeInTheDocument();
    expect(container.querySelector("img[onerror]")).toBeNull();
  });
});
