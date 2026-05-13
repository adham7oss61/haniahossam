import { AdminResourceManager } from "@/components/admin-resource-manager";
import { getAllReelsForAdmin } from "@/lib/content";

const fields = [
  { key: "title", label: "Reel title" },
  { key: "category", label: "Category" },
  { key: "description", label: "Description", type: "textarea" as const },
  { key: "labels", label: "Labels comma-separated", type: "list" as const },
  { key: "thumbnailUrl", label: "Thumbnail image", type: "image" as const },
  { key: "videoUrl", label: "Video / Reel file", type: "media" as const },
  { key: "sortOrder", label: "Sort order", type: "number" as const },
  { key: "published", label: "Published", type: "checkbox" as const },
];

export default async function AdminReelsPage() {
  const reels = await getAllReelsForAdmin();

  return (
    <AdminResourceManager
      title="Reels"
      endpoint="/api/admin/reels"
      fields={fields}
      items={reels}
      emptyItem={{
        title: "",
        category: "Short-form video",
        description: "",
        labels: "",
        thumbnailUrl: "",
        videoUrl: "",
        sortOrder: 0,
        published: true,
      }}
    />
  );
}
