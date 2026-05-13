import { AdminVisualEditor } from "@/components/admin-visual-editor";
import { getSettings } from "@/lib/content";

export default async function AdminVisualEditorPage() {
  const settings = await getSettings();
  return <AdminVisualEditor initialSettings={settings as Record<string, unknown>} />;
}
