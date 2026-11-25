import type { Metadata } from "next";
import { connection } from "next/server";

import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdminOrRedirect } from "@/lib/auth";
import { getStoreSettings } from "@/lib/data/public";
import { translate } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();

  return {
    title: translate(locale, "admin.panel"),
    robots: { index: false, follow: false },
  };
}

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
      logoUrl={settings.logoUrl}
    >
      {children}
    </AdminShell>
  );
}
