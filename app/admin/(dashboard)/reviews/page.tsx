import type { Metadata } from "next";
import { connection } from "next/server";
import { MessageSquare, Star, UserCheck, Users } from "lucide-react";

import { ReviewRowActions } from "@/components/admin/ReviewRowActions";
import { ReviewVisibilitySwitch } from "@/components/admin/ReviewVisibilitySwitch";
import { getAdminCustomerReviews, getAdminSettings } from "@/lib/data/admin";
import { toStoreSettings } from "@/lib/data/public";
import { formatDate, translate } from "@/lib/i18n/dictionary";
import { getLocale } from "@/lib/i18n/server";

export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return {
    title: translate(locale, "adminReviews.title"),
    robots: { index: false, follow: false },
  };
}

export default async function AdminReviewsPage() {
  await connection();

  const [reviews, settingsRow, locale] = await Promise.all([
    getAdminCustomerReviews(),
    getAdminSettings(),
    getLocale(),
  ]);
  const settings = toStoreSettings(settingsRow);
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);

  const approvedCount = reviews.filter((r) => r.isApproved).length;
  const pendingCount = reviews.length - approvedCount;

  return (
    <div className="space-y-5">
      {/* Page Header with Visibility Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold-700">
            {t("admin.eyebrow")}
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold text-maroon-900 sm:text-3xl">
            {t("adminReviews.title")}
          </h1>
          <p className="mt-1 text-xs text-ink-soft">
            {t("adminReviews.subtitle")}
          </p>
        </div>

        <div className="rounded-2xl border border-gold-500/30 bg-cream-50 p-3 shadow-sm self-start sm:self-auto">
          <ReviewVisibilitySwitch initialShow={settings.showReviews !== false} />
        </div>
      </div>

      {/* Summary Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="admin-card p-4 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold-500/15 text-gold-700">
            <Users className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs text-ink-soft">{t("adminReviews.total")}</p>
            <p className="font-display text-xl font-bold text-maroon-950">
              {reviews.length}
            </p>
          </div>
        </div>

        <div className="admin-card p-4 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
            <UserCheck className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs text-ink-soft">{t("adminReviews.approved")}</p>
            <p className="font-display text-xl font-bold text-emerald-800">
              {approvedCount}
            </p>
          </div>
        </div>

        <div className="admin-card p-4 flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
            <MessageSquare className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs text-ink-soft">{t("adminReviews.pending")}</p>
            <p className="font-display text-xl font-bold text-amber-800">
              {pendingCount}
            </p>
          </div>
        </div>
      </div>

      {/* Reviews Table */}
      <section className="admin-card overflow-hidden">
        {reviews.length === 0 ? (
          <div className="p-8 text-center text-xs text-ink-soft">
            {t("adminReviews.empty")}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="table-lux">
              <thead>
                <tr>
                  <th>গ্রাহক ও এলাকা</th>
                  <th>রেটিং</th>
                  <th>গয়না</th>
                  <th>মতামত / মন্তব্য</th>
                  <th>তারিখ</th>
                  <th className="text-right">অ্যাকশন</th>
                </tr>
              </thead>
              <tbody>
                {reviews.map((r) => (
                  <tr key={r.id}>
                    <td>
                      <p className="font-semibold text-maroon-900">{r.name}</p>
                      {r.location && (
                        <p className="text-[11px] text-ink-soft">{r.location}</p>
                      )}
                    </td>
                    <td>
                      <div className="flex items-center gap-0.5 text-gold-500">
                        {[...Array(r.rating || 5)].map((_, i) => (
                          <Star
                            key={i}
                            className="h-3.5 w-3.5 fill-gold-500 text-gold-500"
                          />
                        ))}
                      </div>
                    </td>
                    <td className="text-xs font-medium text-maroon-800">
                      {r.purchase || "—"}
                    </td>
                    <td className="max-w-xs break-words text-xs text-ink leading-relaxed">
                      {r.comment}
                    </td>
                    <td className="text-xs text-ink-soft whitespace-nowrap">
                      {formatDate(r.createdAt, locale)}
                    </td>
                    <td className="text-right">
                      <ReviewRowActions review={r} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
