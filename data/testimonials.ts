export type Review = {
  name: string;
  rating: number;
  text: string;
  avatar: string;
};

// TODO: Replace with real Google/Yelp reviews pulled from client's verified listings.
// New City Roofing Co — check Google Business Profile at 2825 Mariposa St, SF 94110.
// Avatar images: download and store in /public/images/ as avatar-1.png through avatar-5.png.
export const reviews: Review[] = [
  {
    name: "San Francisco Homeowner",
    rating: 5,
    text: "New City Roofing Co fixed a leak we'd been chasing for months. They found the problem immediately, explained what needed to be done, and finished the repair same day. Clean, professional, and priced fairly.",
    avatar: "/images/avatar-1.png",
  },
  {
    name: "Mission District Resident",
    rating: 5,
    text: "Called them after a storm knocked off several shingles. They were out the next morning, assessed everything thoroughly, and had it repaired before the next rain. Exactly what you want from a local roofer.",
    avatar: "/images/avatar-2.png",
  },
  {
    name: "SF Property Manager",
    rating: 5,
    text: "We use New City Roofing for all our buildings in the city. Reliable, licensed, and they always show up when they say they will. No surprises on the bill either.",
    avatar: "/images/avatar-3.png",
  },
  {
    name: "Noe Valley Homeowner",
    rating: 5,
    text: "They replaced our entire flat roof and the job was flawless. Cleaned up completely, walked us through everything before and after, and the price was very reasonable for San Francisco.",
    avatar: "/images/avatar-4.png",
  },
  {
    name: "Bernal Heights Resident",
    rating: 5,
    text: "These guys know their stuff. From the inspection to the final repair, they were transparent and thorough. I wouldn't trust my roof to anyone else in the city.",
    avatar: "/images/avatar-5.png",
  },
];
