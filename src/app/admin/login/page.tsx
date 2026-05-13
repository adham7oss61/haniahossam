import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin-login-form";
import { getAdminSession } from "@/lib/auth";

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) redirect("/admin");

  return (
    <main className="grid min-h-screen place-items-center px-5 py-12">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <p className="font-display text-5xl font-black">Hania CMS</p>
          <p className="mt-2 font-bold text-black/65">
            Manage projects, clients, reels, leads, and site settings.
          </p>
        </div>
        <AdminLoginForm />
      </div>
    </main>
  );
}
