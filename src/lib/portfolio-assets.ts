export type AssetType =
  | "source-slide"
  | "profile-photo"
  | "css-sticker"
  | "client-logo"
  | "project-visual"
  | "reel-visual"
  | "moodboard-visual"
  | "section-anchor";

export type PortfolioAsset = {
  key: string;
  src: string;
  alt: string;
  sourceImageNumber: number;
  extractedFrom: string;
  usage: string;
  type: AssetType;
  title?: string;
  projectSlug?: string;
  section?: string;
};

const sourceSlideTitles = [
  "Cover / Hania Hossam Portfolio",
  "Hello / Intro",
  "Creator Stats",
  "Best Known For",
  "How I Show Up",
  "Here's How Everything Unfolded",
  "Clients I've Worked With",
  "The Good Stuff",
  "Content Creation intro",
  "Content creation visual / project image",
  "Beauty Basket / BB's Men's Campaign / Content Calendar",
  "Beauty Basket visual continuation",
  "Content + coverage visual",
  "Project visual continuation",
  "Top Performing Reels / City Centre",
  "Reels/project visual continuation",
  "Elavie whole Instagram feed / AI image generation",
  "Strategies in Action intro",
  "Strategy visual continuation",
  "Talala case study",
  "Talala visual continuation",
  "Karrasi Karrasi case study",
  "Karrasi visual continuation",
  "True Mama's 2025 Strategy",
  "Sample of My Reels Creation intro",
  "Reels sample",
  "Reels sample",
  "Reels sample",
  "Side Quests intro",
  "CFC Live Stories Coverage",
  "CFCM Valentine's Campaign",
  "Ski Egypt Phone Coverage",
  "Moodboards intro",
  "Moodboards / styling moodboards / on-set assistance",
  "My Strength Points intro",
  "Strength Points details",
  "More Coming Soon",
  "Hania profile photos",
];

export const sourceSlides: PortfolioAsset[] = sourceSlideTitles.map(
  (title, index) => {
    const sourceImageNumber = index + 1;
    return {
      key: `sourceSlide${sourceImageNumber}`,
      src: `/images/${sourceImageNumber}.png`,
      alt: `${title} source board from Hania Hossam portfolio`,
      sourceImageNumber,
      extractedFrom: `image ${sourceImageNumber}`,
      usage:
        "Source board only; use as inspiration or small work-detail reference, not as a primary website section",
      type: "source-slide",
      title,
    };
  },
);

export const sourceSlideByNumber = Object.fromEntries(
  sourceSlides.map((asset) => [asset.sourceImageNumber, asset]),
) as Record<number, PortfolioAsset>;

export const extractedProfilePhotos: PortfolioAsset[] = [
  {
    key: "haniaPose1",
    src: "/images/profile/hania-pose-1.png",
    alt: "Hania Hossam standing profile pose",
    sourceImageNumber: 38,
    extractedFrom: "image 38 left photo crop",
    usage: "AnimatedHaniaPhotos component",
    type: "profile-photo",
    title: "Hania Pose 1",
  },
  {
    key: "haniaPose2",
    src: "/images/profile/hania-pose-2.png",
    alt: "Hania Hossam creative close-up with headphones",
    sourceImageNumber: 38,
    extractedFrom: "image 38 center photo crop",
    usage: "AnimatedHaniaPhotos component",
    type: "profile-photo",
    title: "Hania Pose 2",
  },
  {
    key: "haniaPose3",
    src: "/images/profile/hania-pose-3.png",
    alt: "Hania Hossam filming content behind the scenes",
    sourceImageNumber: 38,
    extractedFrom: "image 38 right photo crop",
    usage: "AnimatedHaniaPhotos component",
    type: "profile-photo",
    title: "Hania Pose 3",
  },
];

export const stickers: PortfolioAsset[] = [
  {
    key: "starSticker",
    src: "css:star",
    alt: "Recreated groovy star sticker",
    sourceImageNumber: 4,
    extractedFrom: "images 4, 9, 11, 15, 30, 31, 32",
    usage: "PortfolioSticker component",
    type: "css-sticker",
  },
  {
    key: "heartSticker",
    src: "css:heart",
    alt: "Recreated groovy heart sticker",
    sourceImageNumber: 25,
    extractedFrom: "images 25 and 29",
    usage: "PortfolioSticker component",
    type: "css-sticker",
  },
  {
    key: "flowerCharacter",
    src: "css:flower-character",
    alt: "Recreated flower character sticker",
    sourceImageNumber: 6,
    extractedFrom: "images 6 and 33",
    usage: "PortfolioSticker component",
    type: "css-sticker",
  },
  {
    key: "orangeArrow",
    src: "css:orange-arrow",
    alt: "Recreated orange arrow sticker",
    sourceImageNumber: 5,
    extractedFrom: "images 5, 6, 25, 37",
    usage: "GroovyArrow component",
    type: "css-sticker",
  },
];

export const projectVisuals: PortfolioAsset[] = [
  {
    key: "beautyBasketPreview",
    src: "/images/projects/beauty-basket-preview.png",
    alt: "Beauty Basket campaign preview visual",
    sourceImageNumber: 11,
    extractedFrom: "image 11 laptop campaign crop",
    usage: "Beauty Basket project card and detail hero",
    type: "project-visual",
    projectSlug: "beauty-basket",
    title: "Beauty Basket Campaign Preview",
  },
  {
    key: "noorEyewearPreview",
    src: "/images/projects/noor-eyewear-preview.png",
    alt: "Noor Eyewear social content grid preview",
    sourceImageNumber: 13,
    extractedFrom: "image 13 right content grid crop",
    usage: "Noor Eyewear project card and detail hero",
    type: "project-visual",
    projectSlug: "noor-eyewear",
    title: "Noor Eyewear Content Grid",
  },
  {
    key: "cityCentreReels",
    src: "/images/projects/city-centre-reels.png",
    alt: "City Centre TikTok strategy preview",
    sourceImageNumber: 15,
    extractedFrom: "image 15 laptop preview crop",
    usage: "City Centre project card and detail hero",
    type: "project-visual",
    projectSlug: "city-centre",
    title: "City Centre Reels Strategy",
  },
  {
    key: "elavieFeed",
    src: "/images/projects/elavie-feed.png",
    alt: "Elavie launch strategy and Instagram feed preview",
    sourceImageNumber: 17,
    extractedFrom: "image 17 strategy/feed crop",
    usage: "Elavie project card and detail hero",
    type: "project-visual",
    projectSlug: "elavie",
    title: "Elavie Feed Preview",
  },
  {
    key: "talalaCaseStudy",
    src: "/images/projects/talala-case-study.png",
    alt: "Talala launch strategy case-study preview",
    sourceImageNumber: 20,
    extractedFrom: "image 20 laptop case-study crop",
    usage: "Talala project card and detail hero",
    type: "project-visual",
    projectSlug: "talala",
    title: "Talala Case Study Preview",
  },
  {
    key: "karrasiCaseStudy",
    src: "/images/projects/karrasi-case-study.png",
    alt: "Karrasi Karrasi strategy deck preview",
    sourceImageNumber: 22,
    extractedFrom: "image 22 laptop case-study crop",
    usage: "Karrasi Karrasi project card and detail hero",
    type: "project-visual",
    projectSlug: "karrasi-karrasi",
    title: "Karrasi Karrasi Case Study Preview",
  },
  {
    key: "trueMamaStrategy",
    src: "/images/projects/true-mama-strategy.png",
    alt: "True Mama 2025 strategy deck preview",
    sourceImageNumber: 24,
    extractedFrom: "image 24 laptop strategy crop",
    usage: "True Mama project card and detail hero",
    type: "project-visual",
    projectSlug: "true-mamas-2025-strategy",
    title: "True Mama 2025 Strategy Preview",
  },
  {
    key: "cfcLiveStories",
    src: "/images/projects/cfc-live-stories.png",
    alt: "CFC live stories phone coverage preview",
    sourceImageNumber: 30,
    extractedFrom: "image 30 phone story crop",
    usage: "CFC Live Stories project card and detail hero",
    type: "project-visual",
    projectSlug: "cfc-live-stories-coverage",
    title: "CFC Live Stories Preview",
  },
  {
    key: "cfcmValentines",
    src: "/images/projects/cfcm-valentines-campaign.png",
    alt: "CFCM Valentine's Day campaign deck preview",
    sourceImageNumber: 31,
    extractedFrom: "image 31 campaign deck crop",
    usage: "CFCM Valentine's project card and detail hero",
    type: "project-visual",
    projectSlug: "cfcm-valentines-campaign",
    title: "CFCM Valentine's Campaign Preview",
  },
  {
    key: "skiEgyptCoverage",
    src: "/images/projects/ski-egypt-phone-coverage.png",
    alt: "Ski Egypt phone coverage preview",
    sourceImageNumber: 32,
    extractedFrom: "image 32 mobile coverage crop",
    usage: "Ski Egypt project card and detail hero",
    type: "project-visual",
    projectSlug: "ski-egypt-phone-coverage",
    title: "Ski Egypt Phone Coverage Preview",
  },
  {
    key: "jwMarriottMoodboard",
    src: "/images/moodboards/jw-marriott-moodboard.png",
    alt: "JW Marriott styling moodboard preview",
    sourceImageNumber: 34,
    extractedFrom: "image 34 laptop moodboard crop",
    usage: "JW Marriott project card, moodboards section, and detail hero",
    type: "moodboard-visual",
    projectSlug: "jw-marriott-al-jazzi-development",
    title: "JW Marriott Styling Moodboard",
  },
];

export const reelVisuals: PortfolioAsset[] = [
  {
    key: "reelPhoneSystem",
    src: "css:phone-reel-carousel",
    alt: "Recreated vertical phone reel carousel",
    sourceImageNumber: 25,
    extractedFrom: "images 25-28",
    usage: "ReelsCarousel component",
    type: "reel-visual",
    title: "Sample Reels Phone Cards",
  },
];

export const moodboardVisuals = projectVisuals.filter(
  (asset) => asset.type === "moodboard-visual",
);

export const sectionAnchors: PortfolioAsset[] = [
  {
    key: "contentCreationAnchor",
    src: "css:content-creation-star",
    alt: "Recreated Content Creation star anchor",
    sourceImageNumber: 9,
    extractedFrom: "image 9",
    usage: "Content Creation section header",
    type: "section-anchor",
  },
  {
    key: "strategiesAnchor",
    src: "css:strategies-frog-card",
    alt: "Recreated Strategies in Action anchor",
    sourceImageNumber: 18,
    extractedFrom: "image 18",
    usage: "Strategies section header",
    type: "section-anchor",
  },
  {
    key: "sideQuestsAnchor",
    src: "css:side-quests-heart",
    alt: "Recreated Side Quests anchor",
    sourceImageNumber: 29,
    extractedFrom: "image 29",
    usage: "Side Quests section header",
    type: "section-anchor",
  },
  {
    key: "moodboardsAnchor",
    src: "css:moodboards-flower",
    alt: "Recreated Moodboards anchor",
    sourceImageNumber: 33,
    extractedFrom: "image 33",
    usage: "Moodboards section header",
    type: "section-anchor",
  },
];

const logoNames = [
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
];

export const clientLogos = logoNames.map((name, index) => {
  const key = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  return {
    key,
    src: `/images/logos/${key}.png`,
    alt: `${name} client logo extracted from Hania Hossam portfolio source board`,
    sourceImageNumber: 7,
    extractedFrom: "image 7 logo source board",
    usage: "Client logo wall image asset",
    type: "client-logo" as const,
    title: name,
    section: "Clients",
    sortOrder: index + 1,
  };
});

export const projectVisualMap = Object.fromEntries(
  projectVisuals.map((asset) => [asset.projectSlug, asset]),
) as Record<string, PortfolioAsset>;

export const projectSourceSlideMap: Record<string, PortfolioAsset[]> = {
  "beauty-basket": [10, 11, 12].map((number) => sourceSlideByNumber[number]),
  "noor-eyewear": [13, 14].map((number) => sourceSlideByNumber[number]),
  "city-centre": [15, 16].map((number) => sourceSlideByNumber[number]),
  elavie: [17].map((number) => sourceSlideByNumber[number]),
  talala: [20, 21].map((number) => sourceSlideByNumber[number]),
  "karrasi-karrasi": [22, 23].map((number) => sourceSlideByNumber[number]),
  "true-mamas-2025-strategy": [24].map((number) => sourceSlideByNumber[number]),
  "cfc-live-stories-coverage": [30].map((number) => sourceSlideByNumber[number]),
  "cfcm-valentines-campaign": [31].map((number) => sourceSlideByNumber[number]),
  "ski-egypt-phone-coverage": [32].map((number) => sourceSlideByNumber[number]),
  "jw-marriott-al-jazzi-development": [33, 34].map(
    (number) => sourceSlideByNumber[number],
  ),
};

// Compatibility exports for older code paths and CMS seed data.
export const portfolioImages = sourceSlides;
export const portfolioImageByNumber = sourceSlideByNumber;
export const projectImages = projectVisuals;
export const projectImageMap = Object.fromEntries(
  projectVisuals.map((asset) => [asset.projectSlug, [asset]]),
) as Record<string, PortfolioAsset[]>;
export const reelImages = reelVisuals;
export const sectionImages = {
  hero: extractedProfilePhotos,
  creatorStats: [sourceSlideByNumber[3]],
  bestKnownFor: [sourceSlideByNumber[4]],
  howIShowUp: [sourceSlideByNumber[5], sourceSlideByNumber[6]],
  clients: [sourceSlideByNumber[7]],
  goodStuff: [sourceSlideByNumber[8]],
  contentCreation: [9, 10, 11, 12, 13, 14, 15, 16, 17].map(
    (number) => sourceSlideByNumber[number],
  ),
  strategies: [18, 19, 20, 21, 22, 23, 24].map(
    (number) => sourceSlideByNumber[number],
  ),
  reels: [25, 26, 27, 28].map((number) => sourceSlideByNumber[number]),
  sideQuests: [29, 30, 31, 32].map((number) => sourceSlideByNumber[number]),
  moodboards: [33, 34].map((number) => sourceSlideByNumber[number]),
  strengths: [35, 36].map((number) => sourceSlideByNumber[number]),
  finalCta: [37],
};
