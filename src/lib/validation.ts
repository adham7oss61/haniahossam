import { z } from "zod";
import { projectTypes } from "@/lib/fallback-data";

const stringList = z
  .union([z.string(), z.array(z.string())])
  .transform((value) =>
    Array.isArray(value)
      ? value
      : value
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
  );

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required."),
  email: z.email("Use a valid email address."),
  company: z.string().trim().optional().default(""),
  projectType: z.enum(projectTypes as [string, ...string[]], {
    error: "Choose a project type.",
  }),
  budgetRange: z.string().trim().optional().default(""),
  timeline: z.string().trim().optional().default(""),
  message: z.string().trim().min(10, "Message must be at least 10 characters."),
  website: z.string().optional().default(""),
});

export const loginSchema = z.object({
  email: z.email("Use a valid email address."),
  password: z.string().min(8, "Password is required."),
});

export const projectSchema = z.object({
  title: z.string().trim().min(2),
  slug: z.string().trim().min(2),
  category: z.string().trim().min(2),
  brand: z.string().trim().min(2),
  role: z.string().trim().min(2),
  description: z.string().trim().min(10),
  longDescription: z.string().trim().optional().default(""),
  tags: stringList.default([]),
  labels: stringList.default([]),
  imageUrl: z.string().trim().optional().default(""),
  galleryImages: stringList.default([]),
  altText: z.string().trim().optional().default(""),
  mockupType: z.string().trim().optional().default("phone"),
  featured: z.coerce.boolean().default(false),
  published: z.coerce.boolean().default(true),
  sortOrder: z.coerce.number().int().default(0),
});

export const clientSchema = z.object({
  name: z.string().trim().min(2),
  logoUrl: z.string().trim().optional().default(""),
  websiteUrl: z.string().trim().optional().default(""),
  published: z.coerce.boolean().default(true),
  sortOrder: z.coerce.number().int().default(0),
});

export const reelSchema = z.object({
  title: z.string().trim().min(2),
  category: z.string().trim().min(2),
  description: z.string().trim().min(10),
  labels: stringList.default([]),
  thumbnailUrl: z.string().trim().optional().default(""),
  videoUrl: z.string().trim().optional().default(""),
  published: z.coerce.boolean().default(true),
  sortOrder: z.coerce.number().int().default(0),
});

export const statusSchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "WON", "LOST", "ARCHIVED"]),
});

export const settingsSchema = z.object({
  siteTitle: z.string().trim().min(2),
  seoDescription: z.string().trim().min(20),
  contactEmail: z.email(),
  phone: z.string().trim().min(5),
  whatsappUrl: z.url(),
  instagramUrl: z.url(),
  linkedinUrl: z.url(),
  location: z.string().trim().min(2),
  heroHeadline: z.string().trim().min(2),
  heroSubheadline: z.string().trim().min(10),
  profileImageUrl: z.string().trim().optional().default(""),
  heroImageUrl: z.string().trim().optional().default(""),
  ogImageUrl: z.string().trim().optional().default(""),
  sections: z.array(z.unknown()).optional().default([]),
  heroBadges: z.array(z.string()).optional().default([]),
  aboutBio: z.string().optional().default(""),
  managerQuote: z.string().optional().default(""),
  creatorStats: z.array(z.array(z.string())).optional().default([]),
  howIShowUpCards: z.array(z.array(z.string())).optional().default([]),
  editableServices: z.array(z.string()).optional().default([]),
  editableSkills: z.array(z.string()).optional().default([]),
  editableStrengths: z.array(z.string()).optional().default([]),
  editableCourses: z.array(z.string()).optional().default([]),
});
