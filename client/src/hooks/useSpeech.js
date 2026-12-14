import { useCallback } from "react";

/**
 * Provides a helper to read bot replies aloud when voice narration is enabled.
 * @param {boolean} enabled Whether voice narration is active.
 * @param {number} volume Speech volume (0 to 1).
 */
export function useSpeech(enabled, volume = 1) {
  const speakReply = useCallback(
    (text) => {
      if (!enabled || !("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.pitch = 0.92; // slightly deeper tone
      utterance.volume = volume ?? 1;
      window.speechSynthesis.speak(utterance);
    },
    [enabled, volume]
  );

  return { speakReply };
}
