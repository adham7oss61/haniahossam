import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { BadgeCloud, ClayImageFrame, SourceReferenceFrame } from "@/components/visuals";
import { getProjectBySlug, getPublicProjects } from "@/lib/content";

export async function generateStaticParams() {
  const projects = await getPublicProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};

  return {
    title: `${project.title} | Hania Hossam Portfolio`,
    description: project.description,
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();
  const sourceReferences = (project.galleryImages || []).filter((image) =>
    /^\/images\/\d+\.png$/.test(image),
  );

  return (
    <section className="px-5 pb-16">
      <div className="mx-auto max-w-7xl">
        <Link
          href="/work"
          className="mb-6 inline-flex items-center gap-2 rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-black shadow-[0_4px_0_#161616]"
        >
          <ArrowLeft size={16} /> Back to work
        </Link>

        <div className="clay-card grid gap-8 bg-[var(--pink)] p-6 lg:grid-cols-[.9fr_1.1fr]">
          <div>
            <p className="w-fit rounded-full border-2 border-black bg-white px-4 py-2 text-sm font-black uppercase">
              {project.category}
            </p>
            <h1 className="mt-5 font-display text-5xl font-black leading-[.95] sm:text-6xl lg:text-7xl">
              {project.title}
            </h1>
            <p className="mt-5 text-xl font-black leading-8">{project.role}</p>
            <p className="mt-4 text-lg font-semibold leading-8">
              {project.longDescription || project.description}
            </p>
            <div className="mt-6">
              <BadgeCloud items={project.labels} />
            </div>
          </div>
          {project.imageUrl ? (
            <ClayImageFrame
              src={project.imageUrl}
              alt={project.altText || `${project.title} project preview`}
              label={project.brand}
            />
          ) : null}
        </div>
        {sourceReferences.length ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {sourceReferences.map((imageSrc, index) => (
              <SourceReferenceFrame
                key={imageSrc}
                src={imageSrc}
                alt={`${project.title} original portfolio reference ${index + 1}`}
                label={`Original portfolio reference ${index + 1}`}
              />
            ))}
          </div>
        ) : null}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/work" className="squishy-button bg-[var(--yellow)]">
            Back to work
          </Link>
          <Link href="/about#contact" className="squishy-button bg-[var(--mint)]">
            Contact Hania
          </Link>
        </div>
      </div>
    </section>
  );
}
