import { AdminResourceManager } from "@/components/admin-resource-manager";
import { getAllProjectsForAdmin } from "@/lib/content";

const fields = [
  { key: "title", label: "Project title" },
  { key: "slug", label: "Slug" },
  { key: "category", label: "Category" },
  { key: "brand", label: "Brand" },
  { key: "role", label: "Role", type: "textarea" as const },
  { key: "description", label: "Description", type: "textarea" as const },
  { key: "longDescription", label: "Long description", type: "textarea" as const },
  { key: "tags", label: "Tags comma-separated", type: "list" as const },
  { key: "labels", label: "Labels comma-separated", type: "list" as const },
  { key: "imageUrl", label: "Primary image", type: "image" as const },
  { key: "galleryImages", label: "Gallery image paths (comma-separated)", type: "list" as const },
  { key: "altText", label: "Image alt text" },
  { key: "mockupType", label: "Mockup type" },
  { key: "sortOrder", label: "Sort order", type: "number" as const },
  { key: "featured", label: "Featured", type: "checkbox" as const },
  { key: "published", label: "Published", type: "checkbox" as const },
];

export default async function AdminProjectsPage() {
  const projects = await getAllProjectsForAdmin();

  return (
    <AdminResourceManager
      title="Projects"
      endpoint="/api/admin/projects"
      fields={fields}
      items={projects}
      emptyItem={{
        title: "",
        slug: "",
        category: "Content Creation",
        brand: "",
        role: "",
        description: "",
        longDescription: "",
        tags: "",
        labels: "",
        imageUrl: "",
        galleryImages: "",
        altText: "",
        mockupType: "phone",
        sortOrder: 0,
        featured: false,
        published: true,
      }}
    />
  );
}
