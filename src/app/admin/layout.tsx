import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hania CMS",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="min-h-screen bg-[var(--cream)]">{children}</div>;
}
