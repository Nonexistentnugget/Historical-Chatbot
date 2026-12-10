import { useState, useEffect } from "react";

export const DEFAULT_SETTINGS = {
  darkMode: false,
  voiceNarration: false,
  voiceVolume: 1,
  textScale: "normal",
  titleRank: "",
  titleDomain: "",
  unlockedItems: [],
  goldTheme: false
};

/**
 * Manages user preferences, localStorage persistence, and document theme attributes.
 */
export function useSettings() {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem("norton_settings");
      return saved ? { ...DEFAULT_SETTINGS, ...JSON.parse(saved) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  useEffect(() => {
    localStorage.setItem("norton_settings", JSON.stringify(settings));
    document.body.classList.toggle("dark-mode", settings.darkMode);
    document.body.classList.toggle("gold-theme", Boolean(settings.goldTheme));
    document.documentElement.setAttribute("data-text-scale", settings.textScale);
  }, [settings]);

  const updateSetting = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const resetSettings = () => {
    try {
      localStorage.removeItem("norton_settings");
      localStorage.removeItem("norton_onboarding_seen");
    } catch {
      //Ignore storage errors
    }
    setSettings(DEFAULT_SETTINGS);
  };

  return { settings, updateSetting, resetSettings };
}
