export type BlogPost = {
  slug: string;
  image: string;
  date: string;
  monthYear: string;
  category: string;
  categoryHref: string;
  title: string;
  excerpt: string;
};

// TODO: Replace with real blog posts if client has content, or remove BlogSection
// from app/page.tsx if no blog is planned.
export const blogPosts: BlogPost[] = [
  {
    slug: "/blog-unclogme/5-signs-your-roof-needs-replacement/",
    image: "/images/modern-home-slate-roof-mountain-valley.jpg",
    date: "10",
    monthYear: "Jun '26",
    category: "Roof Replacement",
    categoryHref: "/blog-unclogme/",
    title: "5 Signs Your San Francisco Roof Needs to Be Replaced — Not Just Repaired",
    excerpt:
      "Missing shingles and a small leak don't always mean a full replacement — but sometimes they do. Here's how to tell the difference before you spend money on a repair that won't hold.",
  },
  {
    slug: "/blog-unclogme/storm-damage-roof-what-to-do/",
    image: "/images/close-up-black-asphalt-roof-shingles-texture.jpg",
    date: "22",
    monthYear: "May '26",
    category: "Roof Repair",
    categoryHref: "/blog-unclogme/",
    title: "Storm Damaged Your Roof? Here's What To Do in the First 24 Hours",
    excerpt:
      "High winds, hail, and heavy rain can leave your roof vulnerable overnight. These are the steps to take immediately after a Bay Area storm to protect your home and document damage properly.",
  },
];
