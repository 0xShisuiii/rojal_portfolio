// Everything you are likely to edit lives in this file.
// Reel videos and posters are in public/assets (r1.mp4 + r1.jpg, r2.mp4 + r2.jpg, ...).

export const profile = {
  name: "Rojal",
  roles: ["Social Media Manager", "Content Creator"],
  headline: { before: "Short videos that feel ", a: "relatable", middle: ", simple and ", b: "audience-first", after: "." },
  lede: "I plan, script and caption Reels and YouTube videos for brands, and I keep every idea simple enough for the audience to follow.",
  industries: ["Healthcare", "Technology", "Gaming", "Education", "B2B", "Lifestyle"],
  about: [
    "I'm a Social Media Manager and Content Creator with experience across healthcare, technology, gaming, education, B2B and lifestyle brands.",
    "I enjoy making content that feels relatable, simple and audience-first, and I like testing new ideas and improving them with performance insights."
  ],
  traits: ["Creative", "Organised", "Adaptable"],
  photo: "/assets/profile.jpg",
  photoAlt: "Rojal in a light blue jacket and sunglasses, standing at a railing with mountains behind her"
};

// One entry per Reel. Every Reel currently links to the Instagram profile.
// Swap in a single Reel's address when you have it, for example "https://www.instagram.com/reel/XXXXXXXXXXX/".
export const reels = [
  { id: "r2", brand: "GameCheck", industry: "Gaming", title: "How GameCheck reviews a brand, shot on location", dur: "0:43", roles: ["Script", "Captions", "On-camera"], result: "Add result: views, reach, saves", link: "https://www.instagram.com/rojal__bothra" },
  { id: "r5", brand: "GameCheck", industry: "Gaming", title: "Fake-game check, shown on the app", dur: "1:01", roles: ["Script", "Screen demo", "Captions"], result: "Add result: views, reach, saves", link: "https://www.instagram.com/rojal__bothra" },
  { id: "r3", brand: "GameCheck", industry: "Technology", title: "Desk-side walkthrough of the platform", dur: "0:28", roles: ["Script", "Edit", "SEO"], result: "Add result: views, reach, saves", link: "https://www.instagram.com/rojal__bothra" },
  { id: "r4", brand: "Shehnai", industry: "Lifestyle", title: "Hook-first Reel for a matchmaking app", dur: "0:59", roles: ["Hook", "Hindi captions", "Edit"], result: "Add result: views, reach, saves", link: "https://www.instagram.com/rojal__bothra" },
  { id: "r1", brand: "Brand name", industry: "Add industry", title: "Talking-head explainer with bold captions", dur: "0:53", roles: ["Script", "Captions", "Edit"], result: "Add result: views, reach, saves", link: "https://www.instagram.com/rojal__bothra" }
];

export const heroReelIds = ["r4", "r2", "r5"];
export const caseReelId = "r2";

export const steps = [
  ["Strategy", "Audience, goal and brand voice written down before any idea."],
  ["Calendar", "A monthly plan that mixes formats, topics and posting days."],
  ["Scripts", "Hook-first Reel and YouTube scripts in the audience's own language."],
  ["Captions and SEO", "Captions, keywords and on-screen text that help people find it."],
  ["Engagement", "Prompts, replies and community ideas that keep comments alive."],
  ["Insights", "Performance numbers decide what to repeat, change or drop."]
];

export const services = ["Content strategy", "Content calendars", "Reel and YouTube scripts", "Captions and SEO", "Engagement ideas", "Brand storytelling"];

export const contact = [
  { label: "Email", value: "rojal.bothra98@gmail.com" },
  { label: "Instagram", value: "@rojal__bothra" }
];
