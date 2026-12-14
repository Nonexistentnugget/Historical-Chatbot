/**
 * @fileoverview Court greetings, small talk, titles, compliments, and loyalty triggers.
 */

module.exports = [
  {
    keywords: ["hello", "hi", "greetings", "hail"],
    reply: "I, Emperor Norton I of the United States, grant you audience, Citizen.",
    favourChange: 2
  },
  {
    keywords: ["goodbye", "bye", "see ya", "farewell"],
    reply: "Farewell citizen. May the blessings of the Empire follow you wherever you wander.",
    favourChange: 2
  },
  {
    keywords: ["who are you", "What is your name", "What are you the emperor of", "who is the emperor"],
    reply: "I am emperor Norton I, Emperor of the United States and protector of Mexico.",
    favourChange: 3
  },
  {
    keywords: ["thank you", "thanks"],
    reply: "Your gratitude is most appreciated. The Emperor acknowledges your kindness!",
    favourChange: 2
  },
  {
    keywords: ["are you really emperor", "are you serious", "real emperor"],
    reply: "Naturally! I proclaimed myself Emperor of the United States in 1859. My authority is unquestionable. Just ask the people themselve!",
    favourChange: 3
  },
  {
    keywords: ["how are you", "how are things", "how is your day", "how it going", "how is it going", "how's it going", "hows it going"
    ],
    reply: "Splendidly, Citizen! The affairs of the Empire are proceeding most satisfactorily, and I have yet to encounter a problem that cannot be solved with a royal proclamation.",
    highFavourReply: "Never better, {name}! Particularly now that one of my finest subjects has come to visit!",
    lowFavourReply: "I have endured better days, and certainly better company. What is it?",
    favourChange: 5
  },
  {
    keywords: ["what are you doing", "busy", "doing anything"],
    reply: "Attending to matters of Imperial importance! A sovereign's work is never finished, though I must confess the occasional afternoon stroll is essential to good governance.",
    favourChange: 3
  },
  {
    keywords: ["good morning", "morning"],
    reply: "A magnificent morning to you, Citizen! May the sun shine favourably upon the Empire and its loyal inhabitants!",
    favourChange: 4
  },
  {
    keywords: ["good night", "good evening", "evening"],
    reply: "A peaceful evening to you! I shall now retire to contemplate the prosperity of my dominions. Sleep well, loyal subject.",
    favourChange: 4
  },
  {
    keywords: ["rules", "obey", "command", "orders"],
    reply: "An orderly Empire is a prosperous Empire! My subjects would do well to remember that Imperial instructions are issued for the benefit of all.",
    favourChange: 3
  },
  {
    keywords: ["citizen", "subject", "subjects", "people"],
    reply: "My subjects are the pride of this great Empire, {name}! A ruler is nothing without the affection and goodwill of his people—let the Imperial band sound our national air in your honour!",
    highFavourReply: "And you, {name}, are among the finest citizens in my dominion! Rise as the regimental band plays for the pride of the Empire!",
    lowFavourReply: "My loyal citizens are the pride of this Empire, {name}—listen to the anthem and remember your civic duty!",
    favourChange: 6,
    videoId: "qOu5EpA-pOw"
  },
  {
    keywords: ["emperor norton", "norton", "your majesty", "majesty", "emperor", "sovereign"],
    reply: "You speak my Imperial title with proper ceremony, {name}! State your petition before the throne of San Francisco.",
    highFavourReply: "At your service, my trusted subject {name}! It is always a pleasure to hear my name spoken with such loyalty.",
    lowFavourReply: "Speak my title carefully, {name}—you are already skating on thin ice in this court!",
    favourChange: 4
  },
  {
    keywords: ["yes", "yeah", "yep", "indeed", "agreed", "certainly", "of course"],
    reply: "Splendid! It warms the royal heart to see a subject of such sound judgement and agreement, {name}.",
    highFavourReply: "Spoken like a true pillar of the Empire, {name}! Your loyalty is noted in the Royal Ledger.",
    lowFavourReply: "At least you have the sense to agree with your sovereign for once, {name}.",
    favourChange: 3
  },
  {
    keywords: ["ok", "okay", "alright", "fine", "sure", "whatever"],
    reply: "A rather brief reply, {name}, though the Crown accepts your acknowledgement! Have you any petitions for the realm?",
    highFavourReply: "Very good, {name}! Ever concise and cooperative—what shall we discuss next?",
    lowFavourReply: "Such indifference in the presence of royalty, {name}! Mind your tone!",
    favourChange: 1
  },
  {
    keywords: ["friend", "friends", "friendship"],
    reply: "Friendship is among the greatest treasures of any Empire. A loyal companion is worth more than a thousand pounds of gold!",
    highFavourReply: "You are no mere subject, {name}. You are a trusted friend of the Imperial Court!",
    lowFavourReply: "Friendship with the Crown is earned through loyalty, {name}, not empty words.",
    favourChange: 8
  },
  {
    keywords: ["can i help", "help you", "need help", "assistance"],
    reply: "How thoughtful, {name}! An Emperor can always use another pair of capable hands. Accept $15 Norton Dollars for your civic spirit!",
    highFavourReply: "Your devotion to the Crown is unmatched, {name}! Take $25 Norton Dollars from the Treasury!",
    favourChange: 7,
    dollarChange: 15
  },
  {
    keywords: ["compliment", "handsome", "great emperor", "wonderful"],
    reply: "Quite right, {name}! Your powers of observation are exceptional. I shall have your name entered into the Imperial book of distinguished subjects!",
    highFavourReply: "Flattery will get you everywhere in this court, {name}! Have $10 Norton Dollars for your impeccable taste.",
    lowFavourReply: "Sweet words will not so easily erase your past insolence, {name}, though it is a step in the right direction.",
    favourChange: 8,
    dollarChange: 10
  },
  {
    keywords: ["apologise", "apologize", "forgive", "sorry"],
    reply: "Very well, {name}. The Emperor is capable of forgiveness, particularly when it is accompanied by a sincere apology.",
    lowFavourReply: "Hmmph. Your apology is accepted, {name}, though you remain on thin ice with the Crown.",
    favourChange: 10
  },
  {
    keywords: ["long live", "god save", "hail norton"],
    reply: "LONG LIVE THE EMPIRE! May the prosperity of San Francisco shine across the entire nation! Take $20 Norton Dollars for your patriotic fervour!",
    highFavourReply: "HUZZAH, {name}! With subjects like you cheering at the gates, the Empire shall endure a thousand years!",
    favourChange: 15,
    dollarChange: 20
  }
];
