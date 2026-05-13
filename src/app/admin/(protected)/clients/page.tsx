import { AdminResourceManager } from "@/components/admin-resource-manager";
import { getAllClientsForAdmin } from "@/lib/content";

const fields = [
  { key: "name", label: "Client name" },
  { key: "logoUrl", label: "Logo image", type: "image" as const },
  { key: "websiteUrl", label: "Website URL" },
  { key: "sortOrder", label: "Sort order", type: "number" as const },
  { key: "published", label: "Published", type: "checkbox" as const },
];

export default async function AdminClientsPage() {
  const clients = await getAllClientsForAdmin();

  return (
    <AdminResourceManager
      title="Clients"
      endpoint="/api/admin/clients"
      fields={fields}
      items={clients}
      emptyItem={{
        name: "",
        logoUrl: "",
        websiteUrl: "",
        sortOrder: 0,
        published: true,
      }}
    />
  );
}
