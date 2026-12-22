// Edit this file to publish a new day. Change "number" every time.
const PUZZLE = {
  number: 1,
  rounds: [
    { name: "Latin at the Movies", icon: "🎬", q: "Which film is this?", big: "Domi Solus",
      answers: ["Home Alone"], hint: "A 1990 Christmas comedy.",
      story: "Domi means “at home” and solus means “alone”." },
    { name: "Lost Idioms", icon: "🌍", q: "A German says this. What do they mean?", big: "“I only understand train station”",
      options: ["I’m about to leave", "I don’t understand a thing", "I only care about one topic"], correct: 1,
      hint: "It’s about confusion.", story: "In German: Ich verstehe nur Bahnhof." },
    { name: "Posh Slogans", icon: "🎩", q: "Which famous slogan has gone upper class?", big: "“Simply perform the action”",
      answers: ["Just do it"], hint: "You might read it on your trainers.",
      story: "Nike launched “Just do it” in 1988." },
    { name: "Anagram Arcade", icon: "🔀", q: "Unscramble this multilingual actor.", big: "FLINCH RIOT",
      answers: ["Colin Firth"], hint: "First name: Colin.",
      story: "Firth’s wife of many years, Livia, is Italian.",
      bonus: { q: "Bonus: which language besides English has he learned?", options: ["Swedish", "Italian", "Japanese"], correct: 1 } },
    { name: "Real or Rubbish", icon: "🎰", q: "Which idiom did the machine invent?", big: "One of these is fake",
      options: ["Not my circus, not my monkeys", "To iron the pigeon", "To have the cockroach"], correct: 1,
      hint: "The circus one is Polish.", story: "“To have the cockroach” is French for feeling low." }
  ]
};
