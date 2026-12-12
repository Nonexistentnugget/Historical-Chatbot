
# Manual Test Log

| **Test No:** | What is being tested: | Expected result: | Actual result: | Action needed: |
| :---: | :---: | :---: | :---: | :---: |
| **1** | FR1.3 | Message sent appear on the right side for who messaging and in the right order, bubble, avatar and timestamp. | Messages appear on the correct side, right order, bubble, avatar and correct timestamp. | None |
| **2** | FR1.6 | Unmatched question with '?' Returns an AI reply when configured or falls back to a deterministic in-character reply if offline/timed out. | Deterministic fallback displays cleanly when API key is omitted or server is stopped. | None |
| **3** | FR1.7 | Submitting completely empty strings '(" ")' or spaces only in chat and name inputs is blocked. | Empty and whitespace-only submissions are ignored; no blank bubbles or names appear. | None |
| **4** | FR1.8 | Enabling the setting 'Speak Decrees Aloud' and adjusting volume speaks Norton's replies aloud at that volume. | Replies are spoken aloud via browser speech synthesis at the selected volume. | None |
| **5** | FR1.9 | Image and YouTube reply display alt text/titles, and chat remains usable if media fails to load. | Embedded media renders with titles; reply text stays readable when offline. | None |
| **6** | FR2.1 | Setting a name shows it beside user messages; clicking 'Change' allows it to be updated mid-session. | Name appears on user messages and updates immediately when changed mid-session. | None |
| **7** | FR3.2 | Buying Biscuits for Bummer & Lazarus ($15) or Royal Tribute ($20) deducts Norton Dollars and boosts Favour (+15/+20). | Balance decreases by exact cost and Imperial Favour increases immediately. | None |
| **8** | FR3.3 | Purchasing Grand Duke of Alcatraz, Lord High Admiral, or Gold Regalia (gold theme) marks them Owned and persists on reload. | Items switch to Owned and remain unlocked after refreshing the browser. | None |
| **9** | FR3.4 | Equipping Gold Regalia and a rank/domain in Settings updates the theme and user title in the main chat view. | Court switches to gold theme and user messages display the combined noble title. | None |
| **10** | FR4.2 | About page displays the complete historical bibliography legibly and matches documented dates/facts. | Proclamation and Royal Dossier render clearly with accurate historical dates (1818-1880). | None |
| **11** | FR5.1 | Clicking every top navigation link (Home, How to Play, About, Settings) from each view loads cleanly. | All routes load immediately from every page without broken links. | None |
| **12** | FR5.2 | Full browser reload (F5) keeps Settings and Treasury unlocks whilst resetting name, chat, Favour, and Norton Dollars. | All routes load immediately from every page without broken links. | None |
| **13** | FR5.4 | Reset controls on Home and Settings clear chat and restore 50% favour / $0 while keeping name and unlocks. | Chat resets to defaults while citizen/username, Settings, and owned items remain intact. | None |
| **14** | NFR1.1 | The chatbot maintains the character personality during different topics in the conversation | During the ten different topics uses in the test, the chatbot maintains the personality of Emperor Norton. | None |
| **15** | NFR1.2 | The chatbot topics should be historically accurate  | All topics are historically accurate and factually correct  | None |
| **16** | NFR2.1 | The chatbot predefine-response time should be done within five seconds while the AI fall back response should be within ten seconds | The predefine-responses are done on average two seconds while the AI fallback response are done on average three seconds. | None |
| **17** | NFR2.2 | Application loads and becomes interactive within 5 seconds on standard broadband. | Initial page load completes in < 2 seconds across three DevTools Network test runs. | None |
| **18** | NFR3.1 | Keyboard-only navigation (Tab, Enter, Escape), visible focus rings, screen reader labels, and contrast pass WCAG 2.2 AA | Focus outlines visible on all control; modal traps Tab; themes maintain readable contrast. | None |
| **19** | NFR4.1 | Royal Night Mode, Extra Large (130%) text scaling, and narration apply consistently across all pages. | Visual themes and 130% text scaling apply uniformly across every route. | None |
| **20** | NFR5.1 | All pages and Treasury render at 375px, 768px, and 1440px with 130% text without horizontal scroll or overlap. | Layouts adapt cleanly across mobile, tablet, and desktop widths with no clipping. | None |
| **21** | NFR5.2 | Core user flow works consistently across Chrome, Edge, and Firefox without crashing if speech is unsupported. | Consistent behaviour verified across Chrome, Edge, and Firefox | None |
| **22** | NFR6.1 | First-time users should understand the different features of the chatbot without needing extra assistances | First time users were able to fully understand the different features of the chatbot using the welcome scroll and how to play guide page | None |
| **23** | NFR6.2 | Stopping/restarting backend updates tatus to Offline and back within 10s; failed media/voice leaves chat usage. | Badge updates to Offline and recovers within 10s; chat remains functional throughout. | None |
