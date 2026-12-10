import { useState, useRef } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar.jsx";
import HowToPlay from "./pages/How_to_play.jsx";
import About from "./pages/About.jsx";
import Settings from "./pages/Settings.jsx";
import ChatHeader from "./components/ChatHeader.jsx";
import StatsBar from "./components/StatsBar.jsx";
import TreasuryShop from "./components/TreasuryShop.jsx";
import NameBar from "./components/NameBar.jsx";
import MessageList from "./components/MessageList.jsx";
import ChatInput from "./components/ChatInput.jsx";
import OnboardingScroll from "./components/OnboardingScroll.jsx";
import { useSettings } from "./hooks/useSettings.js";
import { useSpeech } from "./hooks/useSpeech.js";
import { useCourtChat } from "./hooks/useCourtChat.js";
import "./App.css";

/**
 * Root application shell managing routing, the onboarding proclamation modal,
 * and coordination between court chat state, settings, and speech narration.
 */

export default function App() {
  const [isShopOpen, setIsShopOpen] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(() => {
    try {
      return localStorage.getItem("norton_onboarding_seen") !== "true";
    } catch {
      return true;
    }
  });

  const inputRef = useRef(null);

  const { settings, updateSetting, resetSettings } = useSettings();
  const { speakReply } = useSpeech(settings.voiceNarration, settings.voiceVolume);

  const {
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
  } = useCourtChat({ settings, updateSetting, speakReply, inputRef });

  const handleCloseOnboarding = () => {
    setShowOnboarding(false);
    try {
      localStorage.setItem("norton_onboarding_seen", "true");
    } catch {
      // Ignore storage errors in private browsing
    }
    inputRef.current?.focus();
  };

  const chatPage = (
    <>
      <ChatHeader />

      <StatsBar
        nortonDollars={nortonDollars}
        imperialFavour={imperialFavour}
        isBanished={isBanished}
        isShopOpen={isShopOpen}
        onToggleShop={() => setIsShopOpen((prev) => !prev)}
        onOpenScroll={() => setShowOnboarding(true)}
      />

      {isShopOpen && (
        <TreasuryShop
          nortonDollars={nortonDollars}
          onPurchase={handlePurchase}
          unlockedItems={settings.unlockedItems || []}
          onClose={() => setIsShopOpen(false)}
        />
      )}

      <NameBar
        userName={userName}
        setUserName={setUserName}
        isNameSet={isNameSet}
        setIsNameSet={setIsNameSet}
        titledSpeaker={titledSpeaker}
        onSubmit={handleNameSubmit}
      />

      <MessageList
        messages={messages}
        isTyping={isTyping}
        isServerOnline={isServerOnline}
        isBanished={isBanished}
        darkMode={settings.darkMode}
        titledSpeaker={titledSpeaker}
        onSelectSuggestion={(prompt) => handleSend(undefined, prompt)}
      />

      <ChatInput
        input={input}
        setInput={setInput}
        inputRef={inputRef}
        isTyping={isTyping}
        isBanished={isBanished}
        nortonDollars={nortonDollars}
        onSend={handleSend}
        onBuyPardon={handleBuyPardon}
        onClear={handleClear}
      />
    </>
  );

  return (
    <div className="main_container">
      <div className="chat-container">
        <OnboardingScroll
          isOpen={showOnboarding}
          onClose={handleCloseOnboarding}
        />
        <Navbar />
        <Routes>
          <Route path="/" element={chatPage} />
          <Route path="/how-to-play" element={<HowToPlay />} />
          <Route path="/about" element={<About />} />
          <Route
            path="/settings"
            element={
              <Settings
                settings={settings}
                updateSetting={updateSetting}
                onResetSettings={resetSettings}
                messages={messages}
                onClearChat={handleClear}
              />
            }
          />
          <Route path="*" element={chatPage} />
        </Routes>
      </div>
    </div>
  );
}





