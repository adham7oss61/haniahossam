import { getPrisma } from "@/lib/db";
import {
  clients as fallbackClients,
  projects as fallbackProjects,
  reels as fallbackReels,
  settings as fallbackSettings,
} from "@/lib/fallback-data";
import { getDevLeads } from "@/lib/dev-store";

type DateishRecord = Record<string, unknown> & {
  createdAt?: Date | string;
  updatedAt?: Date | string;
};

function serialize<T extends DateishRecord>(item: T) {
  return {
    ...item,
    createdAt:
      item.createdAt instanceof Date
        ? item.createdAt.toISOString()
        : item.createdAt,
    updatedAt:
      item.updatedAt instanceof Date
        ? item.updatedAt.toISOString()
        : item.updatedAt,
  };
}

function logFallback(reason: unknown) {
  if (process.env.NODE_ENV !== "production") {
    console.warn("Using fallback portfolio content:", reason);
  }
}

export async function getPublicProjects() {
  const prisma = getPrisma();
  if (!prisma) return fallbackProjects;

  try {
    const records = await prisma.project.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    return records.map(serialize);
  } catch (error) {
    logFallback(error);
    return fallbackProjects;
  }
}

export async function getAllProjectsForAdmin() {
  const prisma = getPrisma();
  if (!prisma) return fallbackProjects;

  const records = await prisma.project.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return records.map(serialize);
}

export async function getProjectBySlug(slug: string) {
  const prisma = getPrisma();
  if (!prisma) return fallbackProjects.find((project) => project.slug === slug);

  try {
    const record = await prisma.project.findUnique({ where: { slug } });
    return record?.published ? serialize(record) : null;
  } catch (error) {
    logFallback(error);
    return fallbackProjects.find((project) => project.slug === slug);
  }
}

export async function getPublicClients() {
  const prisma = getPrisma();
  if (!prisma) return fallbackClients;

  try {
    const records = await prisma.client.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    return records.map(serialize);
  } catch (error) {
    logFallback(error);
    return fallbackClients;
  }
}

export async function getAllClientsForAdmin() {
  const prisma = getPrisma();
  if (!prisma) return fallbackClients;

  const records = await prisma.client.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return records.map(serialize);
}

export async function getPublicReels() {
  const prisma = getPrisma();
  if (!prisma) return fallbackReels;

  try {
    const records = await prisma.reel.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
    return records.map(serialize);
  } catch (error) {
    logFallback(error);
    return fallbackReels;
  }
}

export async function getAllReelsForAdmin() {
  const prisma = getPrisma();
  if (!prisma) return fallbackReels;

  const records = await prisma.reel.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return records.map(serialize);
}

export async function getSettings() {
  const prisma = getPrisma();
  if (!prisma) return fallbackSettings;

  try {
    const records = await prisma.siteSetting.findMany();
    return {
      ...fallbackSettings,
      ...Object.fromEntries(records.map((record) => [record.key, record.value])),
    } as typeof fallbackSettings;
  } catch (error) {
    logFallback(error);
    return fallbackSettings;
  }
}

export async function getLeadsForAdmin() {
  const prisma = getPrisma();
  if (!prisma) return getDevLeads();

  const records = await prisma.lead.findMany({
    orderBy: { createdAt: "desc" },
  });
  return records.map(serialize);
}

export async function getDashboardStats() {
  const prisma = getPrisma();
  if (!prisma) {
    const devLeads = getDevLeads();
    return {
      projects: fallbackProjects.length,
      clients: fallbackClients.length,
      reels: fallbackReels.length,
      newLeads: devLeads.filter((lead) => lead.status === "NEW").length,
      recentLeads: devLeads.slice(0, 5),
    };
  }

  const [projects, clients, reels, newLeads, recentLeads] = await Promise.all([
    prisma.project.count(),
    prisma.client.count(),
    prisma.reel.count(),
    prisma.lead.count({ where: { status: "NEW" } }),
    prisma.lead.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
  ]);

  return {
    projects,
    clients,
    reels,
    newLeads,
    recentLeads: recentLeads.map(serialize),
  };
}
