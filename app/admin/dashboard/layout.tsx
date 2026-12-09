import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import AdminShell from "../../components/admin/AdminShell";
import { isAdmin } from "../../../lib/admin-auth";
import { getCategories } from "../../../lib/catalog";
import { countEnquiries } from "../../../lib/enquiries";
import { getFaqs } from "../../../lib/faqs";
import { getPosts } from "../../../lib/posts";

export const metadata: Metadata = {
  title: "Admin Dashboard — DEETC",
  robots: { index: false, follow: false },
};

async function AdminFrame({ children }: { children: React.ReactNode }) {
  if (!(await isAdmin())) {
    redirect("/admin");
  }

  const [categories, faqs, posts, enquiries] = await Promise.all([
    getCategories(),
    getFaqs(),
    getPosts(),
    countEnquiries(),
  ]);

  return (
    <AdminShell
      counts={{
        categories: categories.length,
        products: categories.reduce(
          (sum, category) => sum + category.products.length,
          0,
        ),
        faqs: faqs.length,
        blogs: posts.length,
        enquiries,
      }}
    >
      {children}
    </AdminShell>
  );
}

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#0d1010] font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">
          Loading admin…
        </div>
      }
    >
      <AdminFrame>{children}</AdminFrame>
    </Suspense>
  );
}
