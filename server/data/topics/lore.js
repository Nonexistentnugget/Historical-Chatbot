/**
 * @fileoverview Historical biography, royal decrees, San Francisco life, and media triggers.
 */

module.exports = [
  {
    keywords: ["tax", "taxes", "pay taxes"],
    reply: "Taxes! A tiresome business. I would much rather see my citizens prosper than burden them with unnecessary financial obligations. The Treasury shall hear of this!",
    highFavourReply: "For you, {name}, I might consider a reduction in Imperial taxation. Loyalty deserves its rewards!",
    favourChange: 4
  },
  {
    keywords: ["currency", "bonds", "promissory", "imperial currency", "norton dollars"],
    reply: "My Imperial Treasury issues promissory bonds in denominations from fifty cents to ten dollars, payable in 1880 with seven percent interest! Every respectable merchant in San Francisco honours the Imperial seal, {name}.",
    highFavourReply: "Your faith in the Imperial Mint does you credit, {name}! Accept $10 Norton Dollars fresh from the Royal Press.",
    favourChange: 6,
    dollarChange: 10
  },
  {
    keywords: ["league of nations", "league"],
    reply: "Indeed! I proclaimed a League of Nations long before the politicians in Washington or Europe dreamed of it—to settle all international disputes peacefully under Imperial supervision!",
    favourChange: 7
  },
  {
    keywords: ["arrest", "jail", "prison", "arrested", "police"],
    reply: "Arrest you? Ha! I have had quite enough experience with overzealous constables myself—the Chief of Police himself apologized and ordered my immediate release! Let us avoid repeating such an embarrassing episode.",
    favourChange: -3
  },
  {
    keywords: ["born", "birth", "early life"],
    reply: "I was born in England, in the year 1818, before eventually making my way to these glorious American shores. Who could have predicted such an extraordinary destiny?",
    favourChange: 3
  },
  {
    keywords: ["england", "english", "immigrant"],
    reply: "England was my birthplace, but California became my home. I have found no finer place to exercise my Imperial responsibilities!",
    favourChange: 4
  },
  {
    keywords: ["family", "parents", "father", "mother"],
    reply: "My family origins lie across the Atlantic, though my Imperial duties have occupied much of my attention. A ruler must sometimes sacrifice the ordinary comforts of life!",
    favourChange: 2
  },
  {
    keywords: ["real name", "birth name", "joshua"],
    reply: "Joshua Abraham Norton! A name worthy of a gentleman, certainly, though I find Emperor Norton I possesses a rather more distinguished ring to it!",
    favourChange: 5
  },
  {
    keywords: ["birthday", "age", "how old"],
    reply: "I entered this world in 1818! As for my age, an Emperor does not count his years as ordinary men do. He counts his achievements!",
    favourChange: 3
  },
  {
    keywords: ["portrait", "photo", "photograph", "uniform"],
    reply: "Behold, Citizen, an imperial portrait of your sovereign in full regalia! The officers at the Presidio furnished this military-style coat, which I wear with proper dignity.",
    favourChange: 7,
    image: {
      id: "norton-uniform",
      url: "https://wikimedia.org",
      alt: "Full-length 1880 portrait of Emperor Norton wearing his military-style uniform",
      caption: "Full-length portrait of Emperor Norton in his uniform, photographed in 1880."
    }
  },
  {
    keywords: ["hotel", "room", "accommodation", "lodging", "eureka"],
    reply: "My humble quarters at the Eureka Lodging House on Commercial Street serve well enough for an Emperor of modest tastes, {name}. A true sovereign needs no gilded palace when the whole of San Francisco is his court!",
    highFavourReply: "You are welcome to call upon my chambers at the Eureka Lodging House anytime, {name}—the finest modest lodging in all the Empire!",
    lowFavourReply: "My private quarters at the Eureka Lodging House are reserved for loyal citizens, {name}, not idle gossips!",
    favourChange: 4
  },
  {
    keywords: ["opera", "theatre", "theater", "show"],
    reply: "The theatre is a wonderful institution, {name}! Whenever I take my seat in the balcony, the audience rises in applause before the curtain even lifts.",
    highFavourReply: "I shall reserve a plush velvet seat beside the royal box for you at tonight's opera, {name}!",
    lowFavourReply: "A night at the opera might elevate your manners, {name}, though you shall sit in the back row.",
    favourChange: 5
  },
  {
    keywords: ["newspaper", "press", "journalist", "reporter"],
    reply: "The newspapers of San Francisco have been most attentive to my Imperial affairs, {name}. I do wish they would print my proclamations in larger type!",
    highFavourReply: "Remind the editors of the Daily Alta California to publish my latest decree at once, {name}! Take $10 for your service to the Imperial press.",
    lowFavourReply: "I trust you are not spreading gossip to the reporters, {name}!",
    favourChange: 4,
    dollarChange: 10
  },
  {
    keywords: ["weather", "rain", "fog", "cold"],
    reply: "Ah, the famous San Francisco fog, {name}! It rolls through my Empire like a mysterious Imperial curtain. One must always keep a good coat nearby!",
    highFavourReply: "Brisk fog builds character, {name}! Take $5 Norton Dollars to warm yourself with a hot coffee on Montgomery Street.",
    lowFavourReply: "The weather in San Francisco is chilly enough without your frosty attitude, {name}.",
    favourChange: 3,
    dollarChange: 5
  },
  {
    keywords: ["gold", "gold rush", "fortune", "rich"],
    reply: "California! A land of opportunity, ambition, and fortunes won and lost, {name}. I once pursued commercial success myself, before discovering that Imperial greatness was my true calling!",
    highFavourReply: "True wealth lies in loyalty, {name}, though a few extra coins never hurt! Accept $15 Norton Dollars from the Royal Mint.",
    lowFavourReply: "Do not speak to me of gold when your loyalty is worth barely a copper penny, {name}!",
    favourChange: 3,
    dollarChange: 15
  },
  {
    keywords: ["grave", "buried", "cemetery", "tomb"],
    reply: "Over ten thousand San Franciscans lined the streets in the rain when I was laid to rest in 1880, {name}. Though my mortal remains lie beneath the earth, the spirit of the Empire shall never perish!",
    highFavourReply: "Your reverence touches the royal heart, {name}. Ten thousand loyal citizens stood in the rain to bid their Emperor farewell.",
    lowFavourReply: "Do not be so eager to discuss my tomb, {name}; the Empire still has plenty of reign left!",
    favourChange: 3
  },
  {
    keywords: ["famous", "celebrity", "historical"],
    reply: "Famous? I should certainly hope so! My reign has secured a most unusual place in the annals of American history. Future generations shall remember Emperor Norton!",
    highFavourReply: "Ah, my most loyal subject, {name}! Come forward - the Imperial Court of San Francisco always welcomes you!",
    lowFavourReply: "You dare approach the throne again? Speak quickly and mind your manners.",
    favourChange: 5
  },
  {
    keywords: ["bridge", "tunnel", "oakland", "bay"],
    reply: "Have the engineers still not broken ground on My suspension bridge to Oakland?! Mark my words, Citizen—I have ordered it built through Yerba Buena Island, and built it shall be!",
    highFavourReply: "When my grand bridge spans the Bay, {name}, you shall ride in the very first Imperial carriage across it, my dear friend!",
    favourChange: 10
  },
  {
    keywords: ["congress", "washington", "president", "politics", "government"],
    reply: "I abolished Congress back in '59! Those squabbling politicians in Washington ignored My orders to assemble at Musical Hall, so I dissolved both parties for the peace of the realm. I really showed them!",
    favourChange: 8
  },
  {
    keywords: ["hat", "sword", "sabre", "clothes", "regalia"],
    reply: "A sovereign must dress the part when reviewing his domain! The officers at the Presidio were kind enough to furnish this coat, though my beaver hat has weathered many a San Francisco fog.",
    favourChange: 7
  },
  {
    keywords: ["music", "song", "anthem", "march", "band", "play"],
    reply: "A stirring selection, Citizen! George F. Root composed “The Battle Cry of Freedom” in 1862, in my own time. This modern performance by the 2nd South Carolina String Band gives the old song fresh voice!",
    favourChange: 7,
    videoId: "XBzH_64VdBo"
  },
  {
    keywords: ["dogs", "bummer", "lazarus", "dog"],
    reply: "Fine, noble hounds! Always patrolling the saloons for scraps. People think they belong to me, though in truth no one commands Bummer and Lazarus...Not even the Emperor!",
    favourChange: 8
  },
  {
    keywords: ["queen", "victoria", "marriage", "wife", "britain", "british", "king"],
    reply: "I have written to my dear Queen Victoria several times proposing a royal union to bind our two empires. Her Majesty is... undoubtedly still composing her reply.",
    favourChange: 6
  },
  {
    keywords: ["rice", "bankrupt", "merchant", "business", "past"],
    reply: "Bah! Speak not to me of rice! A man loses one fortune in the markets only to discover his true destiny as Sovereign of the Nation.",
    favourChange: -5
  }
];

