import type { Metadata } from "next";
import { connection } from "next/server";

import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdminOrRedirect } from "@/lib/auth";
import { getStoreSettings } from "@/lib/data/public";

export const instant = false;

export const metadata: Metadata = {
  title: "অ্যাডমিন প্যানেল",
  robots: { index: false, follow: false },
};

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Admin data is per-session and must never be prerendered or cached.
  await connection();

  const user = await requireAdminOrRedirect();
  const settings = await getStoreSettings();

  return (
    <AdminShell
      userEmail={user.email ?? "Admin"}
      storeName={settings.storeName}
    >
      {children}
    </AdminShell>
  );
}
