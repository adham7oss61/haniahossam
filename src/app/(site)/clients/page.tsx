import type { Metadata } from "next";
import { AnimatedSection } from "@/components/animated-section";
import { LogoTile } from "@/components/visuals";
import { getPublicClients } from "@/lib/content";

export const metadata: Metadata = {
  title: "Clients | Hania Hossam",
  description:
    "Client and brand experience for Hania Hossam across content strategy, creative campaigns, reels, and visual storytelling.",
};

export default async function ClientsPage() {
  const clients = await getPublicClients();

  return (
    <AnimatedSection className="bg-[var(--orange)] px-5 pb-16">
      <div className="mx-auto max-w-7xl">
        <h1 className="font-display text-5xl font-black leading-[.95] text-white sm:text-6xl lg:text-7xl">
          Clients
        </h1>
        <p className="mt-5 max-w-3xl text-xl font-black leading-8">
          A clean logo wall treatment using cropped logo assets from Hania&apos;s
          client source board. Each brand appears once, without repeated labels.
        </p>
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {clients.map((client) => (
            <LogoTile key={client.id} name={client.name} logoUrl={client.logoUrl} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
