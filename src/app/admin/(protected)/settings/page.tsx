import { AdminSettingsForm } from "@/components/admin-settings-form";
import { getSettings } from "@/lib/content";

export default async function AdminSettingsPage() {
  const settings = await getSettings();
  return <AdminSettingsForm settings={settings} />;
}
