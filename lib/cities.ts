// City pages: each one has its own, genuinely useful content (travel, local
// event scene, planning tips) so they help visitors rather than repeat keywords.
// All classes take place at the Bopal studio in Ahmedabad.

export type City = {
  slug: string;
  name: string;
  distance: string; // approximate road distance to Bopal
  travel: string;
  scene: string;
  focus: string[];
  areas?: string[];
  tip: string;
};

export const CITIES: City[] = [
  {
    slug: "ahmedabad",
    name: "Ahmedabad",
    distance: "Inside the city",
    travel:
      "Our studio is at TRP Mall on the BRTS Road in Bopal, easy to reach from SG Highway, South Bopal, Shela and Ghuma. BRTS, auto and ride-hailing all drop you at the mall.",
    scene:
      "Ahmedabad is Gujarat\u2019s biggest wedding and event market: grand weddings on SG Highway and Sindhu Bhavan Road, college fests, corporate shows and some of the country\u2019s largest Navratri nights. DJs here need to switch from Bollywood to Punjabi to Garba to house in a single evening.",
    focus: ["Wedding & sangeet DJing", "Navratri and Garba sets", "Corporate and college events", "Club and caf\u00e9 residencies"],
    areas: ["Bopal", "South Bopal", "Shela", "Ghuma", "SG Highway", "Thaltej", "Prahlad Nagar", "Satellite", "Vastrapur", "Bodakdev", "Gota", "Science City", "Naranpura", "Navrangpura", "Maninagar", "Chandkheda"],
    tip: "Most Ahmedabad students take 3 sessions a week and use the free practice slots on the days in between.",
  },
  {
    slug: "gandhinagar",
    name: "Gandhinagar",
    distance: "About 30 km",
    travel:
      "Roughly a 40\u201350 minute drive via SG Highway, depending on traffic. Many students combine a session with free practice time to make the trip count.",
    scene:
      "Gandhinagar has a fast-growing scene of weddings, GIFT City corporate events and university fests, and the capital\u2019s Navratri nights draw huge crowds.",
    focus: ["Corporate and GIFT City events", "University fests", "Wedding DJing", "Navratri sets"],
    tip: "Book sessions back-to-back with a practice block so one trip covers a full afternoon of learning.",
  },
  {
    slug: "vadodara",
    name: "Vadodara",
    distance: "About 110 km",
    travel:
      "Around 1.5\u20132 hours by the Ahmedabad\u2013Vadodara Expressway, with frequent buses and trains to Ahmedabad.",
    scene:
      "Vadodara is famous for its Navratri, one of the biggest Garba celebrations in the world, and has a strong wedding and student-event market. A DJ who understands Garba tempo flow and Bollywood mashups is always in demand here.",
    focus: ["Garba and Dandiya programming", "Wedding and sangeet sets", "College events", "BollyTech and Afro Bollywood"],
    tip: "Ask us to plan longer combined days, two sessions with practice in between, to cut down the number of trips.",
  },
  {
    slug: "surat",
    name: "Surat",
    distance: "About 265 km",
    travel:
      "Around 4\u20135 hours by road, or quicker by train to Ahmedabad. Students from Surat usually plan their schedule with us before joining.",
    scene:
      "Surat\u2019s wedding season is one of the busiest in Gujarat, with large destination-style weddings, sangeet nights and a growing club and lounge scene.",
    focus: ["Large wedding productions", "Sangeet performance tracks", "Lounge and club sets", "Punjabi and Bollywood energy"],
    tip: "Talk to us before enrolling so we can design a session timetable that suits travel from Surat.",
  },
  {
    slug: "rajkot",
    name: "Rajkot",
    distance: "About 215 km",
    travel:
      "Around 3.5\u20134 hours by road, with regular buses and trains to Ahmedabad.",
    scene:
      "Rajkot and Saurashtra love big, loud celebrations: Navratri, folk and Dayro-style nights, weddings and fairs. DJs who can blend Gujarati folk energy with modern club sounds stand out.",
    focus: ["Gujarati folk and Garba sets", "Wedding and baraat DJing", "Sufi & Folk House", "Open-format party sets"],
    tip: "Plan combined session days with us, and use the time in between for free practice on the CDJs.",
  },
  {
    slug: "bhavnagar",
    name: "Bhavnagar",
    distance: "About 170 km",
    travel:
      "Around 3\u20133.5 hours by road via Dholera or Bagodara, with buses running to Ahmedabad through the day.",
    scene:
      "Bhavnagar has a passionate Navratri culture. Our founder DJ Glory is the resident DJ for Bhavnagar\u2019s largest pre-Navratri event, so we know exactly what this crowd wants.",
    focus: ["Pre-Navratri and Garba nights", "Wedding DJing", "Gujarati Techno", "Crowd reading for big outdoor events"],
    tip: "Ask about learning the Garba-to-Techno sets that work at Bhavnagar\u2019s big events.",
  },
  {
    slug: "anand",
    name: "Anand & Nadiad",
    distance: "About 75\u201390 km",
    travel:
      "Around 1.5 hours via the Expressway, with good train and bus links to Ahmedabad.",
    scene:
      "With its large student population around Vallabh Vidyanagar, Anand has a lively college-fest scene, alongside weddings across Kheda district.",
    focus: ["College fest DJing", "EDM and big-room sets", "Wedding DJing", "Hip-hop and open format"],
    tip: "College students can plan sessions around their timetable, since every class is one-to-one.",
  },
  {
    slug: "mehsana",
    name: "Mehsana",
    distance: "About 75 km",
    travel:
      "Around 1.5 hours by road via the Ahmedabad\u2013Mehsana highway, with frequent buses.",
    scene:
      "North Gujarat celebrates big: weddings, community events and Navratri nights in Mehsana, Unjha and Visnagar keep good DJs busy through the season.",
    focus: ["Wedding and baraat DJing", "Navratri and Garba", "Community events", "Bollywood and Punjabi sets"],
    tip: "Weekday sessions are often easier to plan; call us to fix a regular slot.",
  },
];

export const getCity = (slug: string) => CITIES.find((c) => c.slug === slug);
