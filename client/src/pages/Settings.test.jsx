import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import Settings from "./Settings.jsx";

const defaultSettings = {
  darkMode: false,
  goldTheme: false,
  voiceNarration: false,
  voiceVolume: 1,
  textScale: "normal",
  titleRank: "",
  titleDomain: "",
  unlockedItems: []
};

function renderSettings(settings = defaultSettings, updateSetting = vi.fn()) {
  const onClearChat = vi.fn();
  render(
    <Settings
      settings={settings}
      updateSetting={updateSetting}
      messages={[]}
      onClearChat={onClearChat}
    />
  );
  return { onClearChat, updateSetting };
}

describe("Settings", () => {
  it("updates voice narration and volume", async () => {
    const user = userEvent.setup();
    const updateSetting = vi.fn();
    renderSettings({ ...defaultSettings, voiceNarration: true }, updateSetting);

    await user.click(screen.getAllByRole("checkbox")[2]);
    expect(updateSetting).toHaveBeenCalledWith("voiceNarration", false);

    fireEvent.change(screen.getByRole("slider"), { target: { value: "0.4" } });
    expect(updateSetting).toHaveBeenCalledWith("voiceVolume", 0.4);
  });

  it("keeps locked theme and title options unavailable until unlocked", async () => {
    const user = userEvent.setup();
    const updateSetting = vi.fn();
    const { rerender } = render(
      <Settings
        settings={defaultSettings}
        updateSetting={updateSetting}
        messages={[]}
        onClearChat={vi.fn()}
      />
    );

    const [nightMode, goldTheme] = screen.getAllByRole("checkbox");
    expect(nightMode).toBeEnabled();
    expect(goldTheme).toBeDisabled();
    expect(
      screen.getByRole("option", { name: /Grand Duke of Alcatraz/ })
    ).toBeDisabled();

    rerender(
      <Settings
        settings={{
          ...defaultSettings,
          unlockedItems: ["gold_theme", "title_alcatraz"]
        }}
        updateSetting={updateSetting}
        messages={[]}
        onClearChat={vi.fn()}
      />
    );

    expect(screen.getAllByRole("checkbox")[1]).toBeEnabled();
    expect(
      screen.getByRole("option", { name: "Grand Duke of Alcatraz" })
    ).toBeEnabled();
    await user.click(screen.getAllByRole("checkbox")[1]);
    expect(updateSetting).toHaveBeenCalledWith("goldTheme", true);
  });

  it("updates both parts of the Imperial Title Builder", async () => {
    const user = userEvent.setup();
    const updateSetting = vi.fn();
    renderSettings(defaultSettings, updateSetting);

    const [textScale, titleRank, titleDomain] = screen.getAllByRole("combobox");
    expect(textScale).toHaveValue("normal");
    await user.selectOptions(titleRank, "Protector");
    await user.selectOptions(titleDomain, "of the Bay Bridge");

    expect(updateSetting).toHaveBeenCalledWith("titleRank", "Protector");
    expect(updateSetting).toHaveBeenCalledWith("titleDomain", "of the Bay Bridge");
  });

  it("calls the reset handler", async () => {
    const user = userEvent.setup();
    const { onClearChat } = renderSettings();

    await user.click(screen.getByRole("button", { name: "Reset Imperial Favour" }));
    expect(onClearChat).toHaveBeenCalledOnce();
  });

  it("downloads a plain-text transcript in message order", async () => {
    const user = userEvent.setup();
    const createObjectURL = vi.fn(() => "blob:transcript");
    const revokeObjectURL = vi.fn();
    let downloadName;
    vi.stubGlobal("URL", { createObjectURL, revokeObjectURL });
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function () {
      downloadName = this.download;
    });

    render(
      <Settings
        settings={defaultSettings}
        updateSetting={vi.fn()}
        messages={[
          { sender: "bot", text: "First decree", timestamp: "ignored" },
          { sender: "user", text: "My petition", timestamp: "also ignored" }
        ]}
        onClearChat={vi.fn()}
      />
    );

    await user.click(screen.getByRole("button", { name: "Save Transcript (.txt)" }));

    expect(createObjectURL).toHaveBeenCalledOnce();
    expect(downloadName).toBe("emperor-norton-transcript.txt");
    expect(revokeObjectURL).toHaveBeenCalledWith("blob:transcript");

    const [transcriptBlob] = createObjectURL.mock.calls[0];
    const reader = new FileReader();
    const transcript = new Promise((resolve, reject) => {
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsText(transcriptBlob);
    });
    expect(await transcript).toBe(
      "Emperor Norton I: First decree\n\nCitizen: My petition"
    );
  });
});
