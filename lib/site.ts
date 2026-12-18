// Single source of truth for every business detail used on the site.
// Edit here and every page, schema and footer updates together.

export const SITE = {
  name: "Affection The DJ Academy",
  shortName: "Affection DJ Academy",
  tagline: "Learn. Mix. Perform.",
  url: "https://djacademy.djglory.in",
  description:
    "Professional DJ course in Ahmedabad: 3 months, 36 one-to-one sessions on Pioneer DJ CDJ-3000X, DJM-A9 and Denon DJ SC6000 Prime, with a Denon DJ certificate. Founded by DJ Glory.",
  address: {
    street: "4044, The Retail Park (TRP Mall), BRTS Road, Bopal",
    city: "Ahmedabad",
    region: "Gujarat",
    postalCode: "380058",
    country: "IN",
    full: "4044, The Retail Park (TRP Mall), BRTS Road, Bopal, Ahmedabad, Gujarat 380058",
  },
  phones: [
    { display: "+91 84607 16151", tel: "+918460716151" },
    { display: "+91 84889 00284", tel: "+918488900284" },
  ],
  whatsapp: "918488900284",
  email: "affectionthedjacademy203@gmail.com",
  hours: "Open 9 AM – 12 AM",
  instagram: "https://www.instagram.com/affectionthedjacademy/",
  instagramHandle: "@affectionthedjacademy",
  mapsQuery: "Affection The DJ Academy, TRP Mall, Bopal, Ahmedabad",
};

export const whatsappLink = (msg = "Hi! I would like to book a free DJ demo session at Affection The DJ Academy.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;

export const FOUNDER = {
  name: "DJ Glory",
  realName: "Dipak Upadhyay",
  site: "https://djglory.in",
  instagram: "https://www.instagram.com/djgloryindia/",
  facebook: "https://www.facebook.com/djglory203/",
  credits: [
    "Performing professionally since 2012",
    "Official T-Series remixer with Bollywood credits",
    "Denon DJ brand face for Gujarat and Rajasthan",
    "\u201CNumber 1 DJ Gujarat\u201D award: 2024, 2025 and 2026",
    "Resident DJ for Bhavnagar\u2019s largest pre-Navratri event",
    "Known for Gujarati Techno, Afro remixes and Bollywood mashups",
  ],
};

export const COURSE = {
  name: "Professional DJ Course",
  months: 3,
  sessions: 36,
  feeUpfront: 45000,
  feeInstalments: 50000,
  instalments: [
    { label: "At joining", amount: 20000 },
    { label: "1st month", amount: 15000 },
    { label: "2nd month", amount: 15000 },
  ],
  paymentModes: ["UPI", "Debit & credit cards", "Net banking", "Bank transfer", "Cash"],
};

export const WHY = [
  { n: "01", t: "Flagship gear only", d: "Pioneer DJ CDJ-3000X, DJM-A9 and Denon DJ SC6000 Prime from your first class to your last. Never a toy controller." },
  { n: "02", t: "Truly one-to-one", d: "All 36 sessions are personal. Your pace, your music, your goals, and the mentor\u2019s full attention." },
  { n: "03", t: "Free extra practice", d: "Come early or stay back whenever a console and the studio are free. No extra charge, ever." },
  { n: "04", t: "Denon DJ certificate", d: "Finish the course and receive a certificate from a global DJ brand to show clubs, planners and clients." },
  { n: "05", t: "Real paid gigs", d: "Selected graduates get a chance to play paid sets at our events and shows, and can earn their fee back." },
  { n: "06", t: "Every genre that pays", d: "Afro House and BollyTech to Bollywood, Punjabi, Garba and wedding sets. Trained for the Indian market." },
];

export const MODULES = [
  {
    n: "01", t: "Foundations", weeks: "Weeks 1\u20133",
    d: "How sound works, rhythm, BPM, bars and phrases. DJ players, mixers, cables and signal flow.",
    points: ["Hear kick, snare, bass, vocal and hi-hat", "Count bars and find bar 1", "Set up and pack down a full rig in 10 minutes"],
  },
  {
    n: "02", t: "Mixing technique", weeks: "Weeks 2\u20134",
    d: "Library building in Rekordbox, beat grids, gain staging, EQ and beatmatching, first by display and then by ear.",
    points: ["Clean 50-track library with cues and grids", "Bass swaps with no level jumps", "Hold a 32-bar beatmatch by ear"],
  },
  {
    n: "03", t: "Creative mixing", weeks: "Weeks 4\u20136",
    d: "Harmonic mixing with the Camelot Wheel, hot cues, loops, effects, mashups and 10 practical transition techniques.",
    points: ["Mix in key with only safe moves", "Our academy hot-cue colour system", "Perform all 10 transitions cleanly"],
  },
  {
    n: "04", t: "Genre mastery", weeks: "Weeks 6\u20138",
    d: "How each genre is built and mixed, bridge tracks, and smooth multi-genre sets for Indian crowds.",
    points: ["Bollywood, Punjabi, house and hip-hop in one set", "Bridge tracks between genres", "30-minute, 3-genre set (Level 2 test)"],
  },
  {
    n: "05", t: "Live performance", weeks: "Weeks 8\u201311",
    d: "Crowd reading, set planning, wedding segments, requests, microphone use and on-stage troubleshooting.",
    points: ["Plan a 60-minute energy curve", "Run a mock wedding with no dead air", "Fix a hidden fault in under 2 minutes"],
  },
  {
    n: "06", t: "Professional prep", weeks: "Weeks 11\u201313",
    d: "Track edits, DJ identity and branding, bookings and pricing, event preparation and a final performance showcase.",
    points: ["One finished edit or mashup", "Press kit and a sample quote", "30\u201345 minute final showcase set"],
  },
];

export const LEVELS = [
  { l: "Level 1", w: "Weeks 1\u20133", t: "Mix by ear", d: "Understand sound, rhythm, BPM and gear. Play a 10-minute, 4-track mix with clean EQ." },
  { l: "Level 2", w: "Weeks 4\u20136", t: "Mix with purpose", d: "Mix in key with cues, loops and FX. Play a 30-minute set across three genres." },
  { l: "Level 3", w: "Weeks 7\u201310", t: "Run the room", d: "Read a crowd, run a wedding and use the mic. Play a 60-minute live set marked by two mentors." },
  { l: "Showcase", w: "Weeks 11\u201313", t: "Get booking-ready", d: "Edits, branding and bookings, then a 30\u201345 minute public showcase set." },
];

export const GEAR = {
  pioneer: ["CDJ-3000X (flagship)", "CDJ-3000", "CDJ-2000NXS2", "DJM-A9 mixer"],
  denon: ["SC6000 Prime series", "The latest Denon DJ consoles, in-house", "Professional mixer setup"],
};

export const SOFTWARE = [
  { n: "Rekordbox", d: "Pioneer DJ\u2019s library software. Analyse BPM and key, set hot cues, build playlists and export to USB for CDJ-3000X club booths." },
  { n: "Engine DJ", d: "Denon DJ\u2019s platform. Prepare your library and perform standalone on SC6000 Prime players." },
  { n: "Serato DJ", d: "The open-format favourite for hip-hop, Bollywood and party sets, with quick cuts, samples and stems." },
  { n: "VirtualDJ", d: "Flexible software with real-time stems and video mixing, popular for weddings and events." },
  { n: "djay Pro", d: "Fast, intuitive DJing on laptop, iPad and iPhone, with built-in stem separation." },
  { n: "Traktor Pro", d: "Advanced decks, powerful effects and remix tools for creative club sets." },
];

export const PRODUCTION = [
  { n: "FL Studio", d: "Edits and mashups, loved by Indian producers" },
  { n: "Ableton Live", d: "Club edits and live production" },
  { n: "Logic Pro", d: "Studio-grade arranging and mixdowns" },
];

export const GENRES = [
  { tag: "Global #1", n: "Tech House", d: "The top-selling club genre worldwide", bpm: "124\u2013130" },
  { tag: "Fastest rising", n: "Afro House", d: "The breakout sound from Ibiza to Mumbai", bpm: "118\u2013126" },
  { tag: "Trending", n: "Melodic House & Techno", d: "Emotional builds and harmonic flow", bpm: "118\u2013128" },
  { tag: "India\u2019s hottest", n: "BollyTech", d: "Bollywood melodies on club beats", bpm: "120\u2013128" },
  { tag: "India\u2019s hottest", n: "Afro Bollywood", d: "Bollywood hooks on Afro rhythms", bpm: "110\u2013124" },
  { tag: "Trending", n: "Sufi & Folk House", d: "Indian vocals over deep house grooves", bpm: "118\u2013124" },
];

export const ESSENTIALS = [
  { n: "Bollywood / Mashups", d: "Edits, quick cuts and remixes" },
  { n: "Punjabi / Bhangra", d: "Dhol-driven wedding energy" },
  { n: "Garba / Dandiya", d: "Navratri and regional sets" },
  { n: "Hip-Hop / Trap", d: "Quick cuts and echo-outs" },
  { n: "Reggaeton / Latin", d: "Groove-based open-format sets" },
  { n: "Amapiano", d: "Log drums and soulful grooves" },
  { n: "EDM / Big Room", d: "Build-ups, drops, festival energy" },
  { n: "Techno / Hard Techno", d: "Long blends and driving energy" },
];

export const FAQ = [
  { q: "How long is the DJ course at Affection The DJ Academy?", a: "One complete course of 3 months with 36 one-to-one sessions, taking you from beginner to stage-ready. We do not run short crash courses, because DJing cannot be learned properly in a few weeks." },
  { q: "What is the DJ course fee in Ahmedabad?", a: "\u20B945,000 if you pay the full fee at joining (you save \u20B95,000), or \u20B950,000 in three instalments: \u20B920,000 at joining, \u20B915,000 in the first month and \u20B915,000 in the second month. All flagship gear, extra practice time, the Student Handbook and the Denon DJ certificate are included." },
  { q: "Do I need any DJ experience or my own equipment?", a: "No. The course starts from zero, and you train on the academy\u2019s Pioneer DJ CDJ-3000X, DJM-A9 and Denon DJ SC6000 Prime consoles at no extra cost. You only need headphones and your curiosity." },
  { q: "Is the training one-to-one or in a batch?", a: "Every one of the 36 sessions is one-to-one with your mentor, so the pace and the music follow your goals. That is also why seats are limited." },
  { q: "Will I get a certificate?", a: "Yes. On completing the course you receive a Denon DJ certificate. Denon DJ is a global professional DJ brand that is part of the US-based inMusic group. The certificate shows your training; bookings always depend on your skills and mixes." },
  { q: "Can I earn my course fee back?", a: "Selected graduates get a chance to recover their course fee within 6 months by playing paid sets at our events and shows. This depends on gig availability, student selection, performance requirements and agreed payment terms, so performances and fee recovery are not guaranteed." },
  { q: "Which genres will I learn?", a: "Tech House, Afro House, Melodic House & Techno, BollyTech, Afro Bollywood, Sufi & Folk House, plus event essentials like Bollywood mashups, Punjabi, Garba and Dandiya, Hip-Hop, Reggaeton, Amapiano, EDM and Techno." },
  { q: "Which DJ software will I learn?", a: "Rekordbox, Engine DJ, Serato DJ, VirtualDJ, djay Pro and Traktor Pro for performance, plus an introduction to FL Studio, Ableton Live and Logic Pro for edits, mashups and production." },
  { q: "I live outside Ahmedabad. Can I still join?", a: "Yes. You can join from anywhere in Gujarat; all classes happen at our Bopal studio in Ahmedabad. Because every session is one-to-one, we plan your timetable with you. Call or WhatsApp us to work out a schedule that suits your travel." },
  { q: "Can I try a class before I join?", a: "Yes. Book a free demo session, see the setups in person and talk to us about your goals before you enrol." },
];

export const ALSO_TAUGHT = ["Music production & song making", "Keyboard / piano", "Guitar", "Drums", "Conga & darbuka"];

export const NAV = [
  { href: "/dj-course", label: "DJ Course" },
  { href: "/studio", label: "Studio & Gear" },
  { href: "/fees", label: "Fees" },
  { href: "/dj-simulator", label: "DJ Simulator" },
  { href: "/dj-tools", label: "DJ Tools" },
  { href: "/learn", label: "Learn" },
  { href: "/about", label: "About" },
];

export const inr = (n: number) => "\u20B9" + n.toLocaleString("en-IN");
