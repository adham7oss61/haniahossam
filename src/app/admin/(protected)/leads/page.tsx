import { AdminLeadsManager } from "@/components/admin-leads-manager";
import { getLeadsForAdmin } from "@/lib/content";

export default async function AdminLeadsPage() {
  const leads = await getLeadsForAdmin();
  return <AdminLeadsManager leads={leads} />;
}
