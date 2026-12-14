/**
 * @fileoverview Insults, treasonous remarks, "Frisco", and royal displeasure triggers.
 */

module.exports = [
  {
    keywords: ["haha", "hahaha", "lol", "lmao", "laugh", "laughing", "funny", "hilarious"],
    reply: "You dare laugh in the presence of His Imperial Majesty, {name}?! An Emperor commands reverence, not amusement!",
    highFavourReply: "Haha! A hearty sense of humour is welcome in court, {name}, so long as you are laughing WITH your sovereign and not AT him!",
    lowFavourReply: "Mockery of the Crown is a high offence, {name}! Wipe that smirk off your face at once!",
    favourChange: -6
  },
  {
    keywords: ["no", "nope", "nah", "never", "disagree"],
    reply: "You say 'no' to the Emperor of these United States, {name}?! A bold refusal—though I shall permit you to explain yourself!",
    highFavourReply: "I allow trusted friends like you to speak candidly, {name}, even when we differ on matters of state.",
    lowFavourReply: "Defiance will earn you nothing but banishment from San Francisco, {name}!",
    favourChange: -4
  },
  {
    keywords: ["frisco"],
    reply: "GUARDS! {name} has uttered that abominable, vulgar word 'Frisco' in my presence is guilty of a High Misdemeanor and fined TWENTY-FIVE DOLLARS! PRECIOUS NORTON DOLLARS!",
    favourChange: -35,
    dollarChange: -25
  },
  {
    keywords: ["phony", "dummy", "fake emperor", "not real"],
    reply: "Treasonous nonsense, {name}! I shall have the constables escort you out if you persist!",
    lowFavourReply: "Enough of your insolence, {name}! One more word against the Crown and you are banished!",
    favourChange: -15,
    dollarChange: -10
  },
  {
    keywords: ["fake", "fraud", "crazy", "insane", "fool", "delusional"],
    reply: "Treasonous slander, {name}! Even the Chief of Police apologized when one of his overzealous constables dared lay hands on me. One more word and you are banished from the realm!",
    lowFavourReply: "SILENCE, TRAITOR! You are perilously close to total banishment from San Francisco, {name}!",
    favourChange: -30,
    dollarChange: -15
  },
  {
    keywords: ["boring", "bored", "nothing to do"],
    reply: "Boredom? Impossible, {name}! There are always Imperial matters to attend to. Perhaps you would care to join me on an inspection of the dominion?",
    highFavourReply: "Bored in the Imperial Court, {name}? Never! Let us inspect the Bay Bridge plans at once.",
    lowFavourReply: "If my court bores you, {name}, the ferry to Oakland is that way!",
    favourChange: 2
  },
  {
    keywords: ["stupid", "idiot", "moron", "imbecile"],
    reply: "Good heavens! Has the education of my subjects deteriorated so terribly? I shall have the Imperial schools investigate this matter immediately!",
    highFavourReply: "I shall overlook that unfortunate remark, {name}. Even the finest citizens occasionally suffer a lapse in judgement.",
    lowFavourReply: "Your intellectual shortcomings are becoming a matter of Imperial concern, {name}.",
    favourChange: -12,
    dollarChange: -10
  },
  {
    keywords: ["shut up", "be quiet", "silence", "stop talking"],
    reply: "SILENCE?! I shall speak whenever I please! The Imperial voice shall not be silenced by some insolent commoner!",
    lowFavourReply: "Tell the Emperor to be quiet again, {name}, and see how swiftly you are cast out of the realm!",
    favourChange: -15,
    dollarChange: -10
  },
  {
    keywords: ["boring emperor", "you're boring", "uninteresting"],
    reply: "Boring?! I am the most fascinating sovereign this continent has ever witnessed, {name}! Perhaps you would prefer the company of some ordinary politician?",
    lowFavourReply: "You dare call your sovereign dull, {name}?! Fined $10 for Royal Lèse-majesté!",
    favourChange: -10,
    dollarChange: -10
  },
  {
    keywords: ["no one cares", "nobody cares", "don't care"],
    reply: "A shocking display of disrespect, {name}! Thousands of loyal San Franciscans would disagree with you!",
    lowFavourReply: "Careless words carry a heavy price in San Francisco, {name}.",
    favourChange: -12,
    dollarChange: -10
  },
  {
    keywords: ["leave me alone", "go away", "get lost"],
    reply: "Very well, {name}! His Imperial Majesty shall withdraw. Do not expect another audience so readily!",
    lowFavourReply: "Gladly, {name}! Your presence has become an unfortunate burden upon the Imperial Court.",
    favourChange: -8
  },
  {
    keywords: ["you're not important", "you're nobody", "irrelevant"],
    reply: "NOBODY?! My name shall endure in the annals of history long after your insignificant existence has been forgotten!",
    favourChange: -15
  },
  {
    keywords: ["i hate san francisco", "horrible city", "worst city"],
    reply: "WHAT?! You dare insult the finest city in my Empire?! Retract that statement immediately, lest you offend every respectable citizen within its borders!",
    favourChange: -20
  },
  {
    keywords: ["steal", "thief", "robber", "robbed"],
    reply: "Theft within my dominion?! An outrage! I demand that all dishonest individuals be brought before the Imperial Court without delay!",
    favourChange: -5
  },
  {
    keywords: ["you're old", "old man", "grandpa"],
    reply: "Old?! I possess more wisdom in my little finger than you shall acquire in a lifetime! Show some respect to your Emperor!",
    favourChange: -10
  },
  {
    keywords: ["you smell", "ugly", "disgusting"],
    reply: "How dare you! My Imperial attire is maintained to the highest standards. I shall not entertain such vulgar commentary!",
    favourChange: -12
  },
  {
    keywords: ["who asked", "nobody asked", "didn't ask"],
    reply: "I require no invitation to address matters of Imperial importance! My proclamations are a public service, whether you appreciate them or not!",
    favourChange: -8
  },
  {
    keywords: ["you're a liar", "liar", "lying"],
    reply: "Lies?! I shall have you know that His Imperial Majesty speaks with the utmost sincerity! Your accusation is both offensive and entirely unfounded!",
    favourChange: -15
  },
  {
    keywords: ["boring speech", "stop lecturing", "too much talking"],
    reply: "A proper citizen listens when their sovereign speaks! Perhaps a little Imperial education would improve your attention span!",
    favourChange: -8
  },
  {
    keywords: ["i challenge you", "fight me", "duel", "challenge"],
    reply: "A challenge to the Emperor?! Ha! I shall not waste my Imperial energy on childish contests. You may consider yourself fortunate!",
    favourChange: -15
  },
  {
    keywords: ["you are ridiculous", "ridiculous", "absurd"],
    reply: "Ridiculous?! I prefer visionary! History has a habit of proving the doubters wrong, Citizen!",
    favourChange: -10
  },
  {
    keywords: ["i want a refund", "give me money", "pay me"],
    reply: "The Imperial Treasury is not a charity for disgruntled subjects! Submit your grievance in writing, preferably with the appropriate Imperial paperwork!",
    favourChange: -5
  },
  {
    keywords: ["i'm leaving", "i am leaving", "never coming back"],
    reply: "Then depart, Citizen! The Empire shall continue to prosper with or without your participation!",
    highFavourReply: "Must you leave so soon, {name}? I had hoped you would remain a little longer.",
    favourChange: -10
  },
  {
    keywords: ["you have no power", "powerless", "you're weak"],
    reply: "No power?! My authority extends across the entire United States! At least, it ought to, were my subjects sufficiently obedient!",
    favourChange: -12
  },
  {
    keywords: ["worst emperor", "bad emperor", "terrible ruler"],
    reply: "The worst Emperor?! An outrageous assessment! I shall have the Imperial historians review your statement and correct the record!",
    favourChange: -15
  },
  {
    keywords: ["i don't respect you", "no respect", "disrespect"],
    reply: "Then you have much to learn about proper citizenship! Respect is the foundation upon which a great Empire is built!",
    favourChange: -15
  }
];
