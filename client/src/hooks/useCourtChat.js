import { useState, useEffect } from "react";

const API_BASE_URL = "http://localhost:5001";
const BOT_RESPONSE_DELAY_MS = 1500;

const getTimestamp = () => new Date().toISOString();

/**
 * Manages court session state, backend communication, Treasury purchases, and pardons.
 */
export function useCourtChat({ settings, updateSetting, speakReply, inputRef }) {
  const [messages, setMessages] = useState(() => [
    { id: 1, sender: "bot", text: "Speak.", timestamp: getTimestamp() }
  ]);
  const [input, setInput] = useState("");
  const [userName, setUserName] = useState("");
  const [isNameSet, setIsNameSet] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [nortonDollars, setNortonDollars] = useState(0);
  const [imperialFavour, setImperialFavour] = useState(50);
  const [isServerOnline, setIsServerOnline] = useState(false);
  const [isBanished, setIsBanished] = useState(false);

  const displayName = userName.trim() || "Citizen";
  const courtTitle =
    settings.titleRank && settings.titleDomain
      ? `${settings.titleRank} ${settings.titleDomain}`
      : settings.titleRank || "";
  const titledSpeaker = courtTitle ? `${courtTitle} ${displayName}` : displayName;

  // Poll Express backend health
  useEffect(() => {
    const checkServer = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/`);
        setIsServerOnline(res.ok);
      } catch {
        setIsServerOnline(false);
      }
    };
    checkServer();
    const interval = setInterval(checkServer, 10000);
    return () => clearInterval(interval);
  }, []);

  // Load initial suggested prompts
  useEffect(() => {
    const loadSuggestions = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/api/suggestions`);
        if (!response.ok) throw new Error(`Suggestion request failed: ${response.status}`);

        const data = await response.json();
        if (!Array.isArray(data.suggestions)) {
          throw new Error("Suggestion response did not contain a suggestions array");
        }

        setMessages((prev) =>
          prev.map((message, index) =>
            index === 0 && message.sender === "bot"
              ? { ...message, suggestions: data.suggestions.slice(0, 3) }
              : message
          )
        );
      } catch (error) {
        console.error("Suggestion load error:", error);
      }
    };

    loadSuggestions();
  }, []);

  const handleNameSubmit = (e) => {
    e.preventDefault();
    if (!userName.trim()) return;
    setIsNameSet(true);
    inputRef.current?.focus();
  };

  const handleBuyPardon = () => {
    if (nortonDollars < 30) return;
    setNortonDollars((prev) => prev - 30);
    setImperialFavour(35);
    setIsBanished(false);
    const pardonText =
      "Your $30 tribute is accepted into the Royal Treasury. By Imperial Grace, your banishment is lifted—tread carefully!";
    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: "bot", text: pardonText, timestamp: getTimestamp() }
    ]);
    speakReply(pardonText);
  };

  const handlePurchase = (item) => {
    if (nortonDollars < item.cost) return;
    setNortonDollars((prev) => prev - item.cost);

    let decree = `Your $${item.cost} tribute is recorded in the Royal Ledger!`;

    if (item.id === "flattery") {
      setImperialFavour((f) => Math.min(100, f + 20));
      decree = "A most generous tribute! Your Imperial Favour rises by 20.";
    } else if (item.id === "hound_treat") {
      setImperialFavour((f) => Math.min(100, f + 15));
      decree = "Bummer and Lazarus wag their tails in approval! Favour rises by 15.";
    } else {
      const nextUnlocked = [...new Set([...(settings.unlockedItems || []), item.id])];
      updateSetting("unlockedItems", nextUnlocked);

      if (item.id === "title_alcatraz") {
        updateSetting("titleRank", "Grand Duke of Alcatraz");
        updateSetting("titleDomain", "");
        decree = "By Royal Decree, you are henceforth styled Grand Duke of Alcatraz!";
      } else if (item.id === "title_admiral") {
        updateSetting("titleRank", "Lord High Admiral of the Bay");
        updateSetting("titleDomain", "");
        decree = "By Royal Decree, you are named Lord High Admiral of the Bay!";
      } else if (item.id === "gold_theme") {
        updateSetting("goldTheme", true);
        decree = "The Imperial Court is now adorned in Royal Gold Regalia!";
      }
    }

    setMessages((prev) => [
      ...prev,
      { id: Date.now(), sender: "bot", text: decree, timestamp: getTimestamp() }
    ]);
    speakReply(decree);
  };

  const handleSend = async (e, messageOverride) => {
    e?.preventDefault();

    const currentInput = messageOverride ?? input;
    if (!currentInput.trim() || isTyping) return;

    if (!isNameSet && userName.trim()) {
      setIsNameSet(true);
    }

    const nextDollars = nortonDollars + 10;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        sender: "user",
        text: currentInput,
        timestamp: getTimestamp()
      }
    ]);
    setNortonDollars(nextDollars);
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: currentInput,
          userName: displayName,
          courtTitle,
          imperialFavour,
          nortonDollars: nextDollars
        })
      });

      if (!response.ok) throw new Error(`Server error: ${response.status}`);

      setIsServerOnline(true);
      const data = await response.json();

      await new Promise((resolve) => setTimeout(resolve, BOT_RESPONSE_DELAY_MS));

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "bot",
          text: data.reply,
          timestamp: getTimestamp(),
          suggestions: Array.isArray(data.suggestions)
            ? data.suggestions.slice(0, 3)
            : [],
          videoId: data.videoId || null,
          image: data.image || null
        }
      ]);
      speakReply(data.reply);

      if (data.imperialFavour !== undefined) setImperialFavour(data.imperialFavour);
      if (data.nortonDollars !== undefined) setNortonDollars(data.nortonDollars);
      if (data.banished !== undefined) setIsBanished(data.banished);
    } catch (error) {
      console.error("Chat error:", error);
      setIsServerOnline(false);

      const offlineText = "I beg your pardon? try again";
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "bot",
          text: offlineText,
          timestamp: getTimestamp()
        }
      ]);
      speakReply(offlineText);
    } finally {
      setIsTyping(false);
    }
  };

  const handleClear = () => {
    setMessages([
      { id: Date.now(), sender: "bot", text: "Speak.", timestamp: getTimestamp() }
    ]);
    setNortonDollars(0);
    setImperialFavour(50);
    setIsBanished(false);
    inputRef.current?.focus();
  };

  return {
    messages,
    input,
    setInput,
    userName,
    setUserName,
    isNameSet,
    setIsNameSet,
    isTyping,
    nortonDollars,
    imperialFavour,
    isServerOnline,
    isBanished,
    titledSpeaker,
    handleNameSubmit,
    handleBuyPardon,
    handlePurchase,
    handleSend,
    handleClear
  };
}
