import { MemoryRouter } from "react-router-dom";
import {
  render,
  screen,
  waitFor
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import App from "./App.jsx";

function renderApp(initialEntry = "/") {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <App />
    </MemoryRouter>
  );
}

async function enterCourt(user) {
  const enterButton = screen.queryByRole("button", { name: /enter the court/i });
  if (enterButton) {
    await user.click(enterButton);
  }
}

describe("App", () => {
  it("shows the chat and enforces the name and message length limits", async () => {
    const user = userEvent.setup();
    renderApp();
    await enterCourt(user);

    expect(
      screen.getByRole("heading", { name: "Speak to Emperor Norton" })
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Your Name:")).toHaveProperty("maxLength", 24);
    expect(
      screen.getByPlaceholderText("Enter message to Norton...")
    ).toHaveProperty("maxLength", 300);
  });

  it("sends a chat message to the backend and displays its reply", async () => {
    const user = userEvent.setup();
    renderApp();
    await enterCourt(user);

    await user.type(screen.getByLabelText("Your Name:"), "Ada");
    await user.click(screen.getByRole("button", { name: "Set Name" }));
    await user.type(
      screen.getByPlaceholderText("Enter message to Norton..."),
      "What of Congress?"
    );
    await user.click(screen.getByRole("button", { name: "Send" }));

    expect(
      await screen.findByText(
        "Congress shall remain under imperial consideration.",
        {},
        { timeout: 5000 }
      )
    ).toBeInTheDocument();

    const chatRequest = vi
      .mocked(fetch)
      .mock.calls.find(([url]) => String(url).endsWith("/api/chat"));
    expect(chatRequest).toBeDefined();
    expect(JSON.parse(chatRequest[1].body)).toEqual(
      expect.objectContaining({
        message: "What of Congress?",
        userName: "Ada"
      })
    );
  });

  it("submits a selected suggestion as a chat message", async () => {
    vi.mocked(fetch).mockImplementation(async (url) => {
      if (String(url).endsWith("/api/suggestions")) {
        return {
          ok: true,
          json: async () => ({ suggestions: ["Ask about the Bay Bridge"] })
        };
      }

      if (String(url).endsWith("/api/chat")) {
        return {
          ok: true,
          json: async () => ({
            reply: "The bridge shall span the noble bay.",
            imperialFavour: 50,
            nortonDollars: 10,
            banished: false,
            suggestions: []
          })
        };
      }

      return { ok: true, json: async () => ({ status: "online" }) };
    });

    const user = userEvent.setup();
    renderApp();
    await enterCourt(user);
    await user.click(
      await screen.findByRole("button", { name: "Ask about the Bay Bridge" })
    );

    expect(await screen.findByText("The bridge shall span the noble bay.", {}, {
      timeout: 5000
    })).toBeInTheDocument();
    expect(
      vi.mocked(fetch).mock.calls.some(([url, options]) => {
        if (!String(url).endsWith("/api/chat")) return false;
        return JSON.parse(options.body).message === "Ask about the Bay Bridge";
      })
    ).toBe(true);
  });

  it("does not submit whitespace-only names or chat messages", async () => {
    const user = userEvent.setup();
    renderApp();
    await enterCourt(user);

    await user.type(screen.getByLabelText("Your Name:"), "   ");
    await user.click(screen.getByRole("button", { name: "Set Name" }));
    expect(screen.getByRole("button", { name: "Set Name" })).toBeInTheDocument();

    await user.clear(screen.getByLabelText("Your Name:"));
    await user.type(screen.getByLabelText("Your Name:"), "Ada");
    await user.click(screen.getByRole("button", { name: "Set Name" }));
    await user.type(
      screen.getByPlaceholderText("Enter message to Norton..."),
      "   "
    );
    await user.click(screen.getByRole("button", { name: "Send" }));

    expect(screen.queryByText("   ")).not.toBeInTheDocument();
    expect(
      vi.mocked(fetch).mock.calls.some(([url]) =>
        String(url).endsWith("/api/chat")
      )
    ).toBe(false);
  });

  it("shows a clear fallback when the chat request fails", async () => {
    vi.mocked(fetch).mockImplementation(async (url) => {
      if (String(url).endsWith("/api/chat")) {
        return { ok: false, status: 503, json: async () => ({}) };
      }
      if (String(url).endsWith("/api/suggestions")) {
        return { ok: true, json: async () => ({ suggestions: [] }) };
      }
      return { ok: true, json: async () => ({ status: "online" }) };
    });

    const user = userEvent.setup();
    renderApp();
    await enterCourt(user);
    await user.type(screen.getByLabelText("Your Name:"), "Ada");
    await user.click(screen.getByRole("button", { name: "Set Name" }));
    await user.type(
      screen.getByPlaceholderText("Enter message to Norton..."),
      "A question"
    );
    await user.click(screen.getByRole("button", { name: "Send" }));

    expect(
      await screen.findByText("I beg your pardon? try again")
    ).toBeInTheDocument();
    expect(screen.getAllByText("Offline").length).toBeGreaterThan(0);
  });

  it("navigates between the main frontend views", async () => {
    const user = userEvent.setup();
    renderApp();
    await enterCourt(user);

    await user.click(screen.getByRole("link", { name: "How to Play" }));
    expect(screen.getByRole("heading", { name: "How to Play" })).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "About" }));
    expect(screen.getByRole("heading", { name: "Imperial Proclamation" })).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Settings" }));
    expect(screen.getByRole("heading", { name: "Imperial Settings" })).toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Home" }));
    expect(screen.getByRole("heading", { name: "Speak to Emperor Norton" })).toBeInTheDocument();
  });

  it("completes a Treasury purchase and persists the unlock", async () => {
    vi.mocked(fetch).mockImplementation(async (url) => {
      if (String(url).endsWith("/api/suggestions")) {
        return { ok: true, json: async () => ({ suggestions: [] }) };
      }

      if (String(url).endsWith("/api/chat")) {
        return {
          ok: true,
          json: async () => ({
            reply: "A royal audience is granted.",
            imperialFavour: 50,
            nortonDollars: 60,
            banished: false,
            suggestions: []
          })
        };
      }

      return { ok: true, json: async () => ({ status: "online" }) };
    });

    const user = userEvent.setup();
    renderApp();
    await enterCourt(user);
    await user.type(screen.getByLabelText("Your Name:"), "Ada");
    await user.click(screen.getByRole("button", { name: "Set Name" }));
    await user.type(
      screen.getByPlaceholderText("Enter message to Norton..."),
      "Greetings"
    );
    await user.click(screen.getByRole("button", { name: "Send" }));
    await screen.findByText("A royal audience is granted.", {}, { timeout: 5000 });

    await user.click(screen.getByRole("button", { name: "Treasury" }));
    expect(screen.getByText("Royal Treasury ($60 available)")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Buy ($35)" }));

    expect(screen.getByRole("button", { name: "Owned" })).toBeDisabled();
    expect(screen.getByText("Royal Treasury ($25 available)")).toBeInTheDocument();
    await waitFor(() => {
      const savedSettings = JSON.parse(localStorage.getItem("norton_settings"));
      expect(savedSettings.unlockedItems).toContain("title_alcatraz");
      expect(savedSettings.titleRank).toBe("Grand Duke of Alcatraz");
    });
  });

  it("allows pardon after banishment and resets game state without clearing the name", async () => {
    vi.mocked(fetch).mockImplementation(async (url) => {
      if (String(url).endsWith("/api/suggestions")) {
        return { ok: true, json: async () => ({ suggestions: [] }) };
      }

      if (String(url).endsWith("/api/chat")) {
        return {
          ok: true,
          json: async () => ({
            reply: "You are hereby banished.",
            imperialFavour: 0,
            nortonDollars: 30,
            banished: true,
            suggestions: []
          })
        };
      }

      return { ok: true, json: async () => ({ status: "online" }) };
    });

    const user = userEvent.setup();
    renderApp();
    await enterCourt(user);
    await user.type(screen.getByLabelText("Your Name:"), "Ada");
    await user.click(screen.getByRole("button", { name: "Set Name" }));
    await user.type(
      screen.getByPlaceholderText("Enter message to Norton..."),
      "I dispute your rule."
    );
    await user.click(screen.getByRole("button", { name: "Send" }));

    expect(await screen.findByText("You are hereby banished.", {}, {
      timeout: 5000
    })).toBeInTheDocument();
    expect(screen.getByText(/Banished \(0%\)/)).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText(/Banished! Pay \$30/)
    ).toBeDisabled();

    await user.click(screen.getByRole("button", { name: "Pardon ($30)" }));
    expect(
      await screen.findByText(/Your \$30 tribute is accepted/)
    ).toBeInTheDocument();
    expect(screen.getByText(/Indifferent \(35%\)/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Reset" }));
    expect(screen.getByText(/Pleased \(50%\)/)).toBeInTheDocument();
    expect(screen.getByText("Speaking as:").parentElement).toHaveTextContent("Ada");
    expect(screen.getByPlaceholderText("Enter message to Norton...")).toBeEnabled();
    expect(screen.getByText("Speak.")).toBeInTheDocument();
  });

  it("resets the conversation from Settings while retaining the citizen name", async () => {
    const user = userEvent.setup();
    renderApp();
    await enterCourt(user);
    await user.type(screen.getByLabelText("Your Name:"), "Ada");
    await user.click(screen.getByRole("button", { name: "Set Name" }));
    await user.type(
      screen.getByPlaceholderText("Enter message to Norton..."),
      "A greeting"
    );
    await user.click(screen.getByRole("button", { name: "Send" }));
    await screen.findByText(
      "Congress shall remain under imperial consideration.",
      {},
      { timeout: 5000 }
    );

    await user.click(screen.getByRole("link", { name: "Settings" }));
    await user.click(
      screen.getByRole("button", { name: "Reset Imperial Favour" })
    );
    await user.click(screen.getByRole("link", { name: "Home" }));

    expect(screen.getByText("Speak.")).toBeInTheDocument();
    expect(screen.getByText(/Pleased \(50%\)/)).toBeInTheDocument();
    expect(screen.getByText("Speaking as:").parentElement).toHaveTextContent("Ada");
    expect(screen.getByText(/Norton Dollars:/).parentElement).toHaveTextContent(
      "$0"
    );
  });

  it("persists settings and applies them to the document", async () => {
    const user = userEvent.setup();
    const { unmount } = renderApp("/settings");
    await enterCourt(user);

    await user.click(screen.getAllByRole("checkbox")[0]);
    await user.selectOptions(screen.getAllByRole("combobox")[0], "xlarge");

    await waitFor(() => {
      const savedSettings = JSON.parse(localStorage.getItem("norton_settings"));
      expect(savedSettings.darkMode).toBe(true);
      expect(savedSettings.textScale).toBe("xlarge");
    });
    expect(document.body).toHaveClass("dark-mode");
    expect(document.documentElement).toHaveAttribute("data-text-scale", "xlarge");

    unmount();
    renderApp("/settings");

    expect(screen.getAllByRole("checkbox")[0]).toBeChecked();
    expect(screen.getAllByRole("combobox")[0]).toHaveValue("xlarge");
  });
});
