/**
 * @fileoverview Starter and topic-contextual follow-up prompt definitions.
 */

const defaultSuggestions = [
  "What were your plans for the Bay Bridge?",
  "Why did you abolish Congress?",
  "Who were Bummer and Lazarus?"
];

const contextualSuggestions = [
  {
    keywords: ["bridge", "tunnel", "oakland", "bay"],
    prompts: [
      "Tell me about your Imperial currency and bonds!",
      "Who were Bummer and Lazarus?",
      "Show me your Imperial uniform portrait!"
    ]
  },
  {
    keywords: ["congress", "washington", "president", "politics", "government"],
    prompts: [
      "What was your plan for a bridge to Oakland?",
      "Did you propose a League of Nations?",
      "Why did you write to Queen Victoria?"
    ]
  },
  {
    keywords: ["dogs", "bummer", "lazarus", "dog"],
    prompts: [
      "Play a stirring Civil War march!",
      "What was your plan for a bridge to Oakland?",
      "Have you ever been arrested by the police?"
    ]
  },
  {
    keywords: ["queen", "victoria", "marriage", "wife", "britain", "british", "king"],
    prompts: [
      "Show me your Imperial uniform portrait!",
      "Why did you abolish Congress?",
      "Tell me about your Imperial currency and bonds!"
    ]
  },
  {
    keywords: [
      "born", "birth", "early life", "england", "english", "immigrant",
      "family", "parents", "father", "mother", "real name", "birth name",
      "joshua", "birthday", "age", "grave", "buried", "funeral"
    ],
    prompts: [
      "What did the San Francisco press report about your reign?",
      "How did you lose your rice fortune?",
      "Show me your Imperial uniform portrait!"
    ]
  },
  {
    keywords: [
      "opera", "theatre", "theater", "newspaper", "press", "journalist",
      "reporter", "music", "song", "anthem", "march", "band", "uniform",
      "hat", "sword", "sabre", "clothes", "regalia", "hotel", "room",
      "accommodation", "lodging", "weather", "rain", "fog", "cold", "portrait"
    ],
    prompts: [
      "Play a stirring Civil War march!",
      "What did you think of Queen Victoria?",
      "Who were Bummer and Lazarus?"
    ]
  },
  {
    keywords: [
      "tax", "taxes", "pay taxes", "gold", "gold rush", "fortune", "rich",
      "rice", "bankrupt", "merchant", "business", "past", "money", "currency",
      "dollars", "promissory", "bonds"
    ],
    prompts: [
      "What are your views on taxes?",
      "What was your plan for a bridge to Oakland?",
      "Can I help the Empire?"
    ]
  },
  {
    keywords: [
      "citizen", "subject", "subjects", "people", "friend", "friends",
      "friendship", "can i help", "help you", "need help", "assistance",
      "compliment", "handsome", "great emperor", "wonderful", "famous",
      "celebrity", "historical", "long live", "hail norton"
    ],
    prompts: [
      "Long live Emperor Norton!",
      "Tell me about your Imperial currency and bonds!",
      "Play a stirring Civil War march!"
    ]
  }
];

module.exports = { defaultSuggestions, contextualSuggestions };
