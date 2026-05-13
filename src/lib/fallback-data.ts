import {
  clientLogos,
  extractedProfilePhotos,
  portfolioImageByNumber,
  projectImageMap,
  projectSourceSlideMap,
} from "@/lib/portfolio-assets";

export const CONTACT = {
  name: "Hania Hossam",
  title: "Content Strategist | Creative Content & Visual Storytelling",
  positioning:
    "Hania Hossam is a content strategist and creative content creator focused on visual storytelling, social media strategy, campaign ideation, moodboarding, presentation design, reels, short-form content, and brand storytelling.",
  shortBio:
    "Creative content strategist focused on visual storytelling, social media strategy, and presentation design. Passionate about trend-driven content and translating ideas into clear, engaging creative outputs.",
  location: "Alexandria, Egypt",
  email: "haniahossam2000@gmail.com",
  phone: "+201005518477",
  whatsapp: "https://wa.me/201005518477",
  linkedin:
    "https://www.linkedin.com/in/hania-hossam-8900011a5?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app",
  instagram:
    "https://www.instagram.com/haniahossam16?igsh=MTd0dG8yYW52cndkZw%3D%3D&utm_source=qr",
  instagramHandle: "@haniahossam16",
};

export const settings = {
  siteName: "Hania Hossam Portfolio",
  siteTitle: "Hania Hossam | Content Strategist & Creative Content Creator",
  siteDescription:
    "Portfolio of Hania Hossam, a content strategist and creative content creator specializing in visual storytelling, social media strategy, campaign ideation, reels, moodboards, presentation design, and brand storytelling.",
  seoDescription:
    "Explore the portfolio of Hania Hossam, a content strategist and creative content creator based in Alexandria, Egypt, specializing in visual storytelling, social media strategy, campaign ideation, reels, moodboards, presentation design, and brand storytelling.",
  contactEmail: CONTACT.email,
  phone: CONTACT.phone,
  location: CONTACT.location,
  instagramUrl: CONTACT.instagram,
  linkedinUrl: CONTACT.linkedin,
  whatsappUrl: CONTACT.whatsapp,
  heroHeadline: "Hania Hossam’s Creative Universe",
  heroSubheadline:
    "Content strategist and creative content creator focused on visual storytelling, social media strategy, campaign ideation, moodboarding, presentation design, and short-form content.",
  profileImageUrl: extractedProfilePhotos[0].src,
  heroImageUrl: extractedProfilePhotos[0].src,
  ogImageUrl: portfolioImageByNumber[1].src,
  sections: [] as Record<string, unknown>[],
  heroBadges: ["Content Creation", "Reels", "Campaigns", "Strategy", "Moodboards", "AI Visuals", "Layouts", "Coverage"] as string[],
  aboutBio: "Creative content strategist focused on visual storytelling, social media strategy, and presentation design. Passionate about trend-driven content and translating ideas into clear, engaging creative outputs.\n\nI’ve worked across content creation, social media strategy, editorial content, campaign concepts, and visual direction. I enjoy projects where I can shape the idea, build the visual direction, collaborate with creative teams, and turn concepts into clear, engaging content outputs.\n\nMy creative interests sit at the intersection of digital culture, social media trends, fashion, styling, brand storytelling, and emerging AI tools in creative work.",
  managerQuote: "Hania has shown significant professional development over the past year, particularly in acquiring new technical skills. She has become the team’s benchmark for visual presentation layouts, consistently delivering high quality work in this area. Her strengths in creative thinking and art direction are evident, and she has a sharp eye for identifying emerging trends, especially within Reels and short-form video content.",
  creatorStats: [["Name","Hania Hossam"],["Role","Mid-Level Content Creator"],["Content Creation","15+ Accounts"],["Active Hours","12:00 PM"],["Time in Field","3 Years"],["Target Rank","Senior Content Creator"]] as string[][],
  howIShowUpCards: [["What I Do","Content creator at heart."],["Known For","Clean visuals. Thoughtful styling. An eye for details that quietly stand out."],["How I Work","Generates ideas easily, executes with focus, thrives in collaboration, learns fast, and asks questions."],["Growth Signals","Bigger ownership. Faster learning curve. Stronger creative direction."],["Personality Patch","All in, always."]] as string[][],
  editableServices: ["Social media content creation","Reels ideation","Reels shooting support","Short-form editing direction","Content calendars","Campaign concepts","Layout design","Presentation layout support","Moodboard curation","AI-assisted visual creation","Brand coverage","Event/live stories coverage","Visual direction","Content writing","Visual storytelling"] as string[],
  editableSkills: ["Brand messaging and content communication","Social media content strategy","Creative campaign ideation","Presentation design","Moodboarding and visual direction","Collaborative teamwork","Strong communication skills","Curiosity and continuous learning","Ownership and initiative","Adaptability in fast-paced environments","Content writing","Reels and short-form content","AI-assisted creative ideation"] as string[],
  editableStrengths: ["Confident","Fast & focused execution","Smooth idea generation","Visual direction using AI tools","Strong editing & layout skills","Strong ownership","Collaborative energy","Learns fast","Detail-oriented","Sharp trend radar"] as string[],
  editableCourses: ["Client Success 101 - TAC UNIVERSE - February 2026","Art Direction for Ads - SYNC - November 2022","TV & Cinema Directing Workshop - MEDIATOPIA - December 2020"] as string[],
};

export const seoKeywords = [
  "Hania Hossam",
  "Hania Hossam portfolio",
  "Hania Hossam content creator",
  "Hania Hossam content strategist",
  "content strategist Egypt",
  "creative content creator Egypt",
  "social media content strategist",
  "visual storytelling",
  "campaign ideation",
  "reels creator",
  "moodboard curation",
  "presentation design",
  "brand storytelling",
  "Alexandria content creator",
];

export const skills = [
  "Brand messaging and content communication",
  "Social media content strategy",
  "Creative campaign ideation",
  "Presentation design",
  "Moodboarding and visual direction",
  "Collaborative teamwork",
  "Strong communication skills",
  "Curiosity and continuous learning",
  "Ownership and initiative",
  "Adaptability in fast-paced environments",
  "Content writing",
  "Reels and short-form content",
  "AI-assisted creative ideation",
];

export const passionPoints = [
  "Social media trends and digital culture",
  "Fashion, styling, and visual aesthetics",
  "Creative campaigns and brand storytelling",
  "Emerging AI tools in creative work",
];

export const experiences = [
  {
    title: "Mid-Level Content Creator",
    company: "TAC UNIVERSE, Egypt",
    dates: "July 2023 - Present",
    bullets: [
      "Develops creative social media content and campaign ideas for brand accounts.",
      "Collaborates with designers and creative teams to shape visual storytelling and content direction.",
      "Contributes to campaign ideation and creative strategy discussions.",
      "Translates concepts into structured presentations and engaging content outputs.",
    ],
  },
  {
    title: "Content Writing",
    company: "INSITE OOH, Cairo, Egypt",
    dates: "January 2022 - March 2026",
    bullets: [
      "Worked remotely on the popular billboards of Cairo and Dubai.",
      "Analyzed billboard campaigns and translated them into engaging editorial content.",
    ],
  },
  {
    title: "Social Media Specialist",
    company: "GOO Digital, Egypt",
    dates: "March 2023 - July 2023",
    bullets: [
      "Managed social media content for clients in the hospitality and medical sectors.",
    ],
  },
  {
    title: "Content Creator",
    company: "Three Circles, Cairo, Egypt",
    dates: "November 2022 - January 2023",
    type: "Freelance Project",
    bullets: [],
  },
  {
    title: "Marketing Internship",
    company: "Benefit Agency, Alexandria, Egypt",
    dates: "December 2022 - February 2024",
    bullets: [],
  },
];

export const education = [
  {
    title: "Arab Academy for Science, Technology and Maritime Transport",
    meta: [
      "College of Management and Technology",
      "Major: Media Management",
      "GPA: 3.92",
      "Years: 2018-2022",
    ],
  },
  {
    title: "Alexandria Language School",
    meta: ["Years: 2004-2017"],
  },
];

export const courses = [
  "Client Success 101 - TAC UNIVERSE - February 2026",
  "Art Direction for Ads - SYNC - November 2022",
  "TV & Cinema Directing Workshop - MEDIATOPIA - December 2020",
];

export const services = [
  "Social media content creation",
  "Reels ideation",
  "Reels shooting support",
  "Short-form editing direction",
  "Content calendars",
  "Campaign concepts",
  "Layout design",
  "Presentation layout support",
  "Moodboard curation",
  "AI-assisted visual creation",
  "Brand coverage",
  "Event/live stories coverage",
  "Visual direction",
  "Content writing",
  "Visual storytelling",
];

export const strengths = [
  "Confident",
  "Fast & focused execution",
  "Smooth idea generation",
  "Visual direction using AI tools",
  "Strong editing & layout skills",
  "Strong ownership",
  "Collaborative energy",
  "Learns fast",
  "Detail-oriented",
  "Sharp trend radar",
];

export const clients = [
  "Cocopalm",
  "Lakanto",
  "NATCO",
  "Farah Bahi",
  "Madinet Masr",
  "Faye",
  "Elavie",
  "Green Plaza",
  "Pringles",
  "JW Marriott",
  "City Centre",
  "Toshiba",
  "Bright Skies",
  "Eva Cosmetics",
  "Aiaz",
  "True Mama",
  "Karassi Karassi",
  "Parkville",
  "StrongVille",
  "StarVille",
  "Clary",
  "Sports Society",
  "Beauty Basket",
  "Noor Eyewear",
].map((name, index) => ({
  id: `client-${index + 1}`,
  name,
  logoUrl: clientLogos[index]?.src || null,
  websiteUrl: null,
  sortOrder: index + 1,
  published: true,
  createdAt: new Date(0).toISOString(),
  updatedAt: new Date(0).toISOString(),
}));

export const projects = [
  {
    title: "Beauty Basket",
    slug: "beauty-basket",
    category: "Content Creation",
    brand: "Beauty Basket",
    role: "Campaign concepts, content coverage, layout direction, and calendar work",
    description:
      "Campaign concepts, content coverage, layout direction, and calendar work for Beauty Basket.",
    longDescription:
      "Beauty Basket brings together content calendar work, campaign idea development, coverage, and layout direction with social-first storytelling.",
    labels: [
      "BB’s Men’s Campaign",
      "BB’s Content Calendar",
      "content + coverage",
      "concept + ideas + layout",
    ],
    tags: ["Content Creation", "Campaign Concepts", "Coverage"],
    mockupType: "mixed",
    featured: true,
  },
  {
    title: "Noor Eyewear",
    slug: "noor-eyewear",
    category: "Content Creation",
    brand: "Noor Eyewear",
    role: "Social media content coverage and visual content support",
    description:
      "Social media content coverage and visual content support for Noor Eyewear.",
    longDescription:
      "A visual-first content support project focused on coverage, social media assets, and clean lifestyle storytelling.",
    labels: ["content + coverage"],
    tags: ["Coverage", "Social Content"],
    mockupType: "phone",
    featured: true,
  },
  {
    title: "City Centre",
    slug: "city-centre",
    category: "Reels & Content Creation",
    brand: "City Centre",
    role: "Reels ideation, shooting support, editing direction, and content layouts",
    description:
      "Reels ideation, shooting support, editing direction, and content layouts for City Centre.",
    longDescription:
      "A high-energy reels and mall coverage body of work spanning ideation, shooting support, editing direction, and layouts.",
    labels: [
      "Top Performing Reels",
      "ideation + shooting + editing",
      "concept + ideas + layout",
    ],
    tags: ["Reels", "Shooting Support", "Editing Direction"],
    mockupType: "phone",
    featured: true,
  },
  {
    title: "Elavie",
    slug: "elavie",
    category: "Social Media Content",
    brand: "Elavie",
    role: "Full social media content support, AI-generated visuals, layout work, and concept curation",
    description:
      "Full social media content support, AI-generated visuals, layout work, and concept curation for Elavie.",
    longDescription:
      "Elavie included full Instagram feed support, concept curation, AI image generation, and layout development.",
    labels: [
      "whole Instagram feed",
      "AI image generation",
      "concept curation",
      "layout development",
    ],
    tags: ["AI Visuals", "Instagram Feed", "Layout"],
    mockupType: "laptop",
    featured: true,
  },
  {
    title: "Talala",
    slug: "talala",
    category: "Strategies in Action",
    brand: "Talala",
    role: "Concept leadership, ideation, activations, layout, and end-to-end execution",
    description:
      "Talala stands out as one of my strongest contributions. I led the concept from the beginning and was deeply involved across the full journey, from ideation and activations to layout and execution.",
    longDescription:
      "A strategy-led project where Hania contributed from the earliest concept stage through activations, layout, and execution.",
    labels: [
      "Concept leadership",
      "Ideation",
      "Activations",
      "Layout",
      "End-to-end execution",
    ],
    tags: ["Strategy", "Concept", "Activations"],
    mockupType: "laptop",
    featured: true,
  },
  {
    title: "Karrasi Karrasi",
    slug: "karrasi-karrasi",
    category: "Strategies in Action",
    brand: "Karrasi Karrasi",
    role: "Ideation, layout design, team collaboration, and campaign support",
    description:
      "One of the most interesting projects I was part of. I contributed heavily to the ideation phase, designed the full layout, and enjoyed the collaboration and energy within the team.",
    longDescription:
      "A collaboration-heavy strategy project with strong ideation, layout design, and campaign support.",
    labels: [
      "Ideation",
      "Layout design",
      "Team collaboration",
      "Campaign support",
    ],
    tags: ["Campaign Support", "Layout", "Teamwork"],
    mockupType: "laptop",
    featured: true,
  },
  {
    title: "True Mama’s 2025 Strategy",
    slug: "true-mamas-2025-strategy",
    category: "Strategy",
    brand: "True Mama",
    role: "First end-to-end campaign from concept to execution",
    description:
      "My first campaign built end-to-end. From concept to execution, every detail was considered.",
    longDescription:
      "A first end-to-end campaign strategy, shaped from concept through execution with detail-focused planning.",
    labels: [
      "First end-to-end campaign",
      "Strategy",
      "Concept",
      "Execution",
      "Detail-focused planning",
    ],
    tags: ["Strategy", "Campaign", "Execution"],
    mockupType: "laptop",
    featured: true,
  },
  {
    title: "CFC Live Stories Coverage",
    slug: "cfc-live-stories-coverage",
    category: "Side Quests",
    brand: "CFC",
    role: "Live stories coverage with short-form editing and posting on spot",
    description:
      "Live stories coverage with quick editing and posting support on the spot.",
    longDescription:
      "Fast-paced live stories coverage built around short-form editing and posting on the spot.",
    labels: ["editing short-form vids", "posting on spot"],
    tags: ["Live Coverage", "Short-form", "Posting"],
    mockupType: "phone",
    featured: false,
  },
  {
    title: "CFCM Valentine’s Campaign",
    slug: "cfcm-valentines-campaign",
    category: "Side Quests",
    brand: "CFCM",
    role: "Layout development and idea curation within a tight two-day timeline",
    description:
      "I was selected to support the project within a tight two-day timeline, developing the layout and curating ideas for the Valentine’s campaign.",
    longDescription:
      "A quick-turnaround campaign support project focused on layout development, idea curation, and sharp delivery.",
    labels: [
      "layout development",
      "idea curation",
      "two-day timeline",
      "campaign support",
    ],
    tags: ["Layout", "Idea Curation", "Campaign"],
    mockupType: "laptop",
    featured: false,
  },
  {
    title: "Ski Egypt Phone Coverage",
    slug: "ski-egypt-phone-coverage",
    category: "Side Quests",
    brand: "Ski Egypt",
    role: "Mobile coverage support, ideation, and content creation",
    description:
      "Mobile coverage support, ideation, and content creation for Ski Egypt.",
    longDescription:
      "Mobile-first coverage support with ideation and content creation for a playful experience-led brand.",
    labels: ["supported in mobile coverage", "ideation + content"],
    tags: ["Mobile Coverage", "Content", "Ideation"],
    mockupType: "phone",
    featured: false,
  },
  {
    title: "JW Marriott / Al Jazzi Development",
    slug: "jw-marriott-al-jazzi-development",
    category: "Moodboards",
    brand: "JW Marriott / Al Jazzi Development",
    role: "Styling moodboard and on-set styling assistance",
    description:
      "Developed a styling moodboard and assisted with on-set styling during the shoot.",
    longDescription:
      "A visual direction project focused on styling references, whole moodboard curation, and on-set assistance.",
    labels: [
      "Styling moodboards",
      "On-set assistance",
      "Whole moodboard curation",
      "Visual direction",
    ],
    tags: ["Moodboards", "Styling", "Visual Direction"],
    mockupType: "laptop",
    featured: true,
  },
].map((project, index) => {
  const gallery = projectImageMap[project.slug] || [];
  const sourceReferences = projectSourceSlideMap[project.slug] || [];
  const primaryImage = gallery[0];

  return {
    id: `project-${index + 1}`,
    sortOrder: index + 1,
    published: true,
    createdAt: new Date(0).toISOString(),
    updatedAt: new Date(0).toISOString(),
    ...project,
    imageUrl: primaryImage?.src || null,
    galleryImages: [
      ...gallery.map((asset) => asset.src),
      ...sourceReferences.map((asset) => asset.src),
    ],
    altText: primaryImage?.alt || `${project.title} portfolio visual`,
  };
});

export const reels = [
  "Sports Society Campers",
  "City Centre Reels",
  "Mall Coverage",
  "Lifestyle Reels",
  "F&B Reels",
  "Beauty/Fashion Reels",
  "Event Coverage",
  "Trend-Based Reels",
].map((title, index) => ({
  id: `reel-${index + 1}`,
  title,
  category: index % 2 === 0 ? "Content coverage" : "Short-form video",
  description:
    "A reels sample for ideation, shooting support, editing direction, hooks, and trend-led coverage.",
  labels: [
    "ideation",
    "shooting",
    "editing",
    "hook writing",
    "posting on spot",
    "content coverage",
    "short-form video",
  ],
  thumbnailUrl: null,
  videoUrl: null,
  sortOrder: index + 1,
  published: true,
  createdAt: new Date(0).toISOString(),
  updatedAt: new Date(0).toISOString(),
}));

export const projectTypes = [
  "Social media content creation",
  "Reels / short-form content",
  "Campaign concept",
  "Content calendar",
  "Moodboard / visual direction",
  "Presentation design",
  "Brand coverage",
  "Content writing",
  "Collaboration / other",
];
