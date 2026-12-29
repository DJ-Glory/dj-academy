// Knowledge Hub articles, adapted from the Affection Student Handbook.
export type Block =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "list"; items: string[] }
  | { type: "tip"; label: string; text: string }
  | { type: "table"; head: string[]; rows: string[][] };

export type Article = {
  slug: string;
  title: string;
  seoTitle?: string; // only when title is over 60 characters
  description: string;
  kicker: string;
  minutes: number;
  body: Block[];
};

export const ARTICLES: Article[] = [
  {
    slug: "bpm-pitch-percentage-explained",
    title: "BPM and Pitch % Explained: The Maths Every DJ Needs",
    description: "Turn BPM into seconds, bars and pitch percentages. Formulas, worked examples and the Bollywood-to-Punjabi tempo gaps you\u2019ll meet at Indian events.",
    kicker: "Tempo",
    minutes: 6,
    body: [
      { type: "p", text: "BPM (beats per minute) is the speed of a track. Once you can turn BPM into seconds, bars and percentages, tempo stops being guesswork and you can plan every transition." },
      { type: "h", text: "From BPM to seconds" },
      { type: "list", items: ["One beat = 60 \u00f7 BPM seconds", "One bar (4 beats) = 240 \u00f7 BPM seconds", "So a 32-bar blend at 128 BPM lasts exactly 60 seconds"] },
      { type: "table", head: ["BPM", "1 beat", "1 bar", "16 bars", "32 bars"], rows: [["90", "0.67 s", "2.67 s", "42.7 s", "85.3 s"], ["100", "0.60 s", "2.40 s", "38.4 s", "76.8 s"], ["120", "0.50 s", "2.00 s", "32.0 s", "64.0 s"], ["128", "0.47 s", "1.88 s", "30.0 s", "60.0 s"], ["140", "0.43 s", "1.71 s", "27.4 s", "54.9 s"]] },
      { type: "h", text: "The pitch % formula" },
      { type: "p", text: "The tempo fader shows a percentage. Pitch % = (Target BPM \u2212 Original BPM) \u00f7 Original BPM \u00d7 100. For example, taking a 120 BPM track to 140 BPM needs +16.67%." },
      { type: "p", text: "Working backwards: Target BPM = Original BPM \u00d7 (1 + Pitch % \u00f7 100). A 120 BPM track at +8.33% plays at 130 BPM." },
      { type: "h", text: "Common gaps at Indian events" },
      { type: "table", head: ["Playing", "Mixing in", "Change", "Verdict"], rows: [["126", "128", "+1.59%", "Very easy"], ["120", "124", "+3.33%", "Easy"], ["100", "105", "+5.00%", "Fine for most tracks"], ["94", "100", "+6.38%", "Punjabi to Bollywood: check the vocal"], ["90", "100", "+11.11%", "Too big: cut, loop or half-time"]] },
      { type: "tip", label: "Watch out", text: "Without Key Lock, +6% raises the pitch by about one semitone, which changes the track\u2019s key. Use the smallest tempo range that covers the gap for finer control." },
      { type: "p", text: "Try these numbers live in our free BPM & Pitch calculator in DJ Tools." },
    ],
  },
  {
    slug: "camelot-wheel-harmonic-mixing",
    title: "Harmonic Mixing with the Camelot Wheel (Without Music Theory)",
    seoTitle: "Harmonic Mixing with the Camelot Wheel: A Simple Guide",
    description: "Mix in key using Camelot codes: the three safe moves, the energy boost, the full key chart and the limits every Bollywood DJ should know.",
    kicker: "Harmonic mixing",
    minutes: 5,
    body: [
      { type: "p", text: "Every melodic track has a musical key. When two keys clash, a long blend sounds out of tune. The Camelot Wheel gives each key a simple code, a number from 1 to 12 and a letter, so you can pick safe matches without studying theory." },
      { type: "list", items: ["A = minor key, B = major key", "Same code: 8A to 8A", "One number up or down: 8A to 9A or 7A", "Same number, other letter: 8A to 8B", "Energy boost: up two numbers (8A to 10A), used on purpose and rarely"] },
      { type: "table", head: ["Code", "Key", "Code", "Key"], rows: [["1A", "A\u266d minor", "1B", "B major"], ["2A", "E\u266d minor", "2B", "F\u266f major"], ["3A", "B\u266d minor", "3B", "D\u266d major"], ["4A", "F minor", "4B", "A\u266d major"], ["5A", "C minor", "5B", "E\u266d major"], ["6A", "G minor", "6B", "B\u266d major"], ["7A", "D minor", "7B", "F major"], ["8A", "A minor", "8B", "C major"], ["9A", "E minor", "9B", "G major"], ["10A", "B minor", "10B", "D major"], ["11A", "F\u266f minor", "11B", "A major"], ["12A", "D\u266d minor", "12B", "E major"]] },
      { type: "tip", label: "Be honest about the limits", text: "Key matching helps most on long blends of melodic tracks. It does not fix two vocals clashing. Bollywood and Punjabi tracks often have vocals throughout, so use short blends, cuts or instrumental sections." },
      { type: "h", text: "Practise it in this order" },
      { type: "list", items: ["Let Rekordbox analyse every track and show its Camelot code", "Learn the three safe moves until you can say them without looking", "Sort 10 tracks into a playlist where every step is safe", "Mix it, and say aloud why each transition works", "If a blend sounds wrong, trust your ears and re-check the key"] },
    ],
  },
  {
    slug: "wedding-dj-guide-india",
    title: "The Indian Wedding DJ Guide: 7 Segments, 7 Different Jobs",
    description: "Baraat, varmala, couple entry, sangeet, cocktails, dance floor and final dance: what music, volume and timing each wedding segment needs.",
    kicker: "Weddings",
    minutes: 5,
    body: [
      { type: "p", text: "A wedding is not one party. It is seven small events in a row, and each one needs different music, a different volume and different timing. Most of the night is the dance floor; the other six segments set it up or wind it down." },
      { type: "list", items: ["Baraat: loud, outdoor and moving. Dhol-heavy Punjabi and Bollywood anthems at a steady, high tempo.", "Varmala and ceremony: soft and emotional, with no announcements over key moments. Coordinate with the planner.", "Couple entry: usually a custom mashup. Test it beforehand; never play it for the first time live.", "Sangeet performances: label every track, check each file plays and keep a clean running order.", "Cocktails and dinner: low-volume lounge and soft Bollywood in the background.", "Dance floor: your main set. Mix eras, languages and energy, and read every age group.", "Final dance: big sing-along songs, and finish on time."] },
      { type: "tip", label: "Desi tip", text: "Requests are part of Indian events. Smile, say \u201Cgood choice, I\u2019ll fit it in\u201D, and play it when it suits the floor, not instantly. If it would empty the floor, offer a better alternative." },
      { type: "h", text: "What makes a wedding DJ valuable" },
      { type: "list", items: ["Brief the family and planner on the schedule before the event", "Play clean versions when the client asks for family-friendly music", "Stay calm when the sound, power or schedule changes", "Respect the venue, planner and sound team: that is where repeat work comes from"] },
    ],
  },
  {
    slug: "beatmatching-by-ear-ladder",
    title: "How to Beatmatch by Ear: The 8-Step Ladder We Teach",
    description: "Gain staging, the bass swap and an 8-step beatmatching ladder, from tapping the beat to a 10-minute continuous mix, with a pass test for each step.",
    kicker: "Technique",
    minutes: 6,
    body: [
      { type: "p", text: "Three habits make a mix sound professional: even levels, one bassline at a time, and two tracks that stay on the beat together. Sync is a useful tool, but beat grids are often wrong on Bollywood and live-drum tracks, so we teach you to beatmatch by ear first." },
      { type: "h", text: "The golden EQ rule" },
      { type: "p", text: "Only one bassline at a time. Bring the new track in with its low EQ down, then on a phrase change swap: new bass up, old bass down. That is the bass swap." },
      { type: "h", text: "The ladder" },
      { type: "table", head: ["Step", "Drill", "Pass test"], rows: [["1", "Tap the beat along with a track", "Stay in time for 1 minute"], ["2", "Start a track on beat 1 of bar 1", "8 clean starts out of 10"], ["3", "Match BPM with the display, Sync off", "Both decks show the same BPM"], ["4", "Fix the offset with the jog wheel", "Kicks together for 32 bars"], ["5", "Steps 3\u20134 with the display covered", "32 bars with no drift"], ["6", "Mix tracks 4\u20136 BPM apart", "32 bars with no drift"], ["7", "Mix a drifting old Bollywood track", "Hold 16 bars by riding the fader"], ["8", "4-track continuous, phrase-aligned mix", "10 minutes with no train-wrecks"]] },
      { type: "tip", label: "How to spot a drift", text: "A \u201Cflam\u201D, two kicks slightly apart, means the new track is off. Speed it up if it\u2019s behind, slow it down if it\u2019s ahead, and use small touches on the jog wheel." },
      { type: "p", text: "Practise the basics in our free browser DJ Simulator, then feel the difference on a real CDJ-3000X in a free demo session." },
    ],
  },
  {
    slug: "how-to-become-a-dj-in-gujarat",
    title: "How to Become a DJ in Gujarat: A Practical Career Guide",
    description: "The types of DJs, where the work is in Gujarat (weddings, Navratri, clubs, college fests), the skills you need and how to get your first bookings.",
    kicker: "Career",
    minutes: 7,
    body: [
      { type: "p", text: "A DJ does not just play songs. A DJ chooses the right track at the right moment and connects it smoothly to the last one, so the crowd never wants to leave the floor. That means doing four jobs at once: selector, mixer, performer and entertainer." },
      { type: "h", text: "Which kind of DJ do you want to be?" },
      { type: "table", head: ["Type", "Where they play", "What matters most"], rows: [["Wedding / event DJ", "Weddings, sangeet, parties", "Mixed-age crowds, schedule, mic"], ["Club DJ", "Clubs, lounges", "Smooth long mixes, genre knowledge"], ["Festival / college fest DJ", "Large stages", "Energy, drops, big moments"], ["Producer-DJ", "Clubs, festivals", "Own music plus mixing"]] },
      { type: "tip", label: "Desi tip", text: "In India most DJ income comes from weddings and events, then clubs and fests. In Gujarat, add Navratri: a DJ who can play Bollywood, Punjabi, Garba and house in one night is always in demand." },
      { type: "h", text: "The skills that get you booked" },
      { type: "list", items: ["Beatmatching by ear, not only with Sync", "Clean EQ and gain: one bassline at a time, master out of the red", "Phrasing and harmonic mixing", "Reading a crowd and planning an energy curve", "Running a wedding timeline and using the mic", "A tidy, backed-up music library"] },
      { type: "h", text: "Getting your first bookings" },
      { type: "list", items: ["Pick a DJ name that is easy to say, spell and search", "Keep one logo, one colour style and one bio everywhere", "Post short videos of the dance floor and your best transitions", "Build a press kit: short bio, 3–5 photos, a 30-minute mix, past events and contacts", "Quote clearly, confirm in writing and take an advance to lock the date", "Reply fast and politely: many clients book the first DJ who answers properly"] },
      { type: "p", text: "Music played in public is protected by copyright. In India, organisations such as IPRS and PPL license public performance, and venues or organisers often hold the licences. Check the current requirements before you sign any contract." },
    ],
  },
  {
    slug: "best-dj-software-for-beginners",
    title: "Which DJ Software Should a Beginner Learn First?",
    description: "Rekordbox, Engine DJ, Serato, VirtualDJ, djay Pro and Traktor compared for Indian club, wedding and party DJs, plus where FL Studio and Ableton fit.",
    kicker: "Software",
    minutes: 4,
    body: [
      { type: "p", text: "Start with the software that matches the gear you will meet in real booths. For most clubs that means Pioneer DJ CDJs, which read USB sticks prepared in Rekordbox. That is why Rekordbox is our main platform." },
      { type: "table", head: ["Software", "Best for"], rows: [["Rekordbox", "Library prep and USB export for CDJ-3000X club booths"], ["Engine DJ", "Standalone performance on Denon DJ SC6000 Prime"], ["Serato DJ", "Hip-hop, Bollywood and open-format party sets"], ["VirtualDJ", "Stems and video mixing for weddings and events"], ["djay Pro", "Quick DJing on laptop, iPad and iPhone"], ["Traktor Pro", "Effects-heavy, creative club sets"]] },
      { type: "h", text: "What to do with every new track" },
      { type: "list", items: ["Analyse it for BPM and key", "Tag artist, title, genre and year", "Check the beat grid, especially on Bollywood and live-drum songs", "Set cues: first beat, first vocal, drop, outro", "Rate its energy from 1 to 5", "File it in a playlist by genre or event type"] },
      { type: "tip", label: "Backups", text: "Follow 3-2-1: three copies of your library, on two different types of storage, with one copy away from home. Drives fail without warning, usually just before a big event." },
      { type: "p", text: "Once you can mix, a DAW lets you make your own edits: FL Studio is popular with Indian producers and Ableton Live with club producers. Start small: a longer intro, a clean version or a couple-entry mashup." },
    ],
  },
];

export const getArticle = (slug: string) => ARTICLES.find((a) => a.slug === slug);
