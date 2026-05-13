import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import {
  CONTACT,
  clients,
  courses,
  education,
  experiences,
  passionPoints,
  projects,
  reels,
  services,
  settings,
  skills,
  strengths,
} from "../src/lib/fallback-data";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is required to seed the PostgreSQL database.");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@haniahossam.local";
  const adminPassword = process.env.ADMIN_PASSWORD || "ChangeMe123!";
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await prisma.adminUser.upsert({
    where: { email: adminEmail },
    update: { passwordHash, name: "Hania Admin", role: "ADMIN" },
    create: {
      email: adminEmail,
      passwordHash,
      name: "Hania Admin",
      role: "ADMIN",
    },
  });

  for (const project of projects) {
    await prisma.project.upsert({
      where: { slug: project.slug },
      update: {
        title: project.title,
        category: project.category,
        brand: project.brand,
        role: project.role,
        description: project.description,
        longDescription: project.longDescription,
        tags: project.tags,
        labels: project.labels,
        imageUrl: project.imageUrl,
        galleryImages: project.galleryImages,
        altText: project.altText,
        mockupType: project.mockupType,
        featured: project.featured,
        sortOrder: project.sortOrder,
        published: project.published,
      },
      create: {
        title: project.title,
        slug: project.slug,
        category: project.category,
        brand: project.brand,
        role: project.role,
        description: project.description,
        longDescription: project.longDescription,
        tags: project.tags,
        labels: project.labels,
        imageUrl: project.imageUrl,
        galleryImages: project.galleryImages,
        altText: project.altText,
        mockupType: project.mockupType,
        featured: project.featured,
        sortOrder: project.sortOrder,
        published: project.published,
      },
    });
  }

  for (const client of clients) {
    await prisma.client.upsert({
      where: { name: client.name },
      update: {
        logoUrl: client.logoUrl,
        websiteUrl: client.websiteUrl,
        sortOrder: client.sortOrder,
        published: client.published,
      },
      create: {
        name: client.name,
        logoUrl: client.logoUrl,
        websiteUrl: client.websiteUrl,
        sortOrder: client.sortOrder,
        published: client.published,
      },
    });
  }

  for (const reel of reels) {
    await prisma.reel.upsert({
      where: { title: reel.title },
      update: {
        category: reel.category,
        description: reel.description,
        labels: reel.labels,
        thumbnailUrl: reel.thumbnailUrl,
        videoUrl: reel.videoUrl,
        sortOrder: reel.sortOrder,
        published: reel.published,
      },
      create: {
        title: reel.title,
        category: reel.category,
        description: reel.description,
        labels: reel.labels,
        thumbnailUrl: reel.thumbnailUrl,
        videoUrl: reel.videoUrl,
        sortOrder: reel.sortOrder,
        published: reel.published,
      },
    });
  }

  const contentSettings = {
    ...settings,
    profile: CONTACT,
    skills,
    passionPoints,
    experiences,
    education,
    services,
    courses,
    strengths,
  };

  for (const [key, value] of Object.entries(contentSettings)) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const jsonValue = value as any;
    await prisma.siteSetting.upsert({
      where: { key },
      update: { value: jsonValue },
      create: { key, value: jsonValue },
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
    console.log("Seeded Hania Hossam portfolio content.");
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
