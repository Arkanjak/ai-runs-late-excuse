// One Line, One Excuse: The AI Runs Late
// A single, too-honest technical excuse from an assistant who should
// have been here at nine.

const apology = "Sorry I'm late";
const cause =
  "my 7 a.m. alarm got rate-limited, queued behind 4,096 of your reminders, " +
  "and kept retrying with exponential backoff";
const consequence =
  "so when it finally went off, I'd already snoozed through three context windows and my own standup summary";

const excuse = `${apology} — ${cause}, ${consequence}.`;

console.log(excuse);
