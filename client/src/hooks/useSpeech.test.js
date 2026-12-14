import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useSpeech } from "./useSpeech.js";

describe("useSpeech", () => {
  it("speaks enabled replies at the selected volume", () => {
    class MockUtterance {
      constructor(text) {
        this.text = text;
      }
    }

    const speechSynthesis = {
      cancel: vi.fn(),
      speak: vi.fn()
    };
    vi.stubGlobal("SpeechSynthesisUtterance", MockUtterance);
    vi.stubGlobal("speechSynthesis", speechSynthesis);

    const { result } = renderHook(() => useSpeech(true, 0.4));
    act(() => result.current.speakReply("A royal decree."));

    expect(speechSynthesis.cancel).toHaveBeenCalledOnce();
    expect(speechSynthesis.speak).toHaveBeenCalledWith(
      expect.objectContaining({ text: "A royal decree.", volume: 0.4 })
    );
  });

  it("does not speak when narration is disabled", () => {
    const speechSynthesis = {
      cancel: vi.fn(),
      speak: vi.fn()
    };
    vi.stubGlobal("speechSynthesis", speechSynthesis);

    const { result } = renderHook(() => useSpeech(false));
    act(() => result.current.speakReply("A royal decree."));

    expect(speechSynthesis.cancel).not.toHaveBeenCalled();
    expect(speechSynthesis.speak).not.toHaveBeenCalled();
  });
});
